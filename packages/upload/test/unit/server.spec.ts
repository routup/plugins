import { createHash, randomBytes } from 'node:crypto';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import type { Socket } from 'node:net';
import { connect } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { App, IAppEvent } from 'routup';
import { serve } from 'routup';
import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';
import { readRequestChunks, useRequestFiles } from '../../src';
import {
    BOUNDARY,
    create,
    multipart,
    partHeader,
} from './utils';

const MB = 1024 * 1024;

const cleanups: (() => unknown)[] = [];

afterEach(async () => {
    for (const cleanup of cleanups.splice(0).toReversed()) {
        await cleanup();
    }
});

/**
 * Waits until the discarding reached its cap, which then waits for the answer
 * to end. Rejects, so that the answer is a 500, when that does not happen.
 */
async function untilGivenUp(event: IAppEvent): Promise<void> {
    const { res } = event.request.runtime!.node!;
    const listeners = res!.listenerCount('close');

    await vi.waitFor(() => expect(res!.listenerCount('close')).toBeGreaterThan(listeners), { timeout: 4000 });
}

async function listen(app: App): Promise<string> {
    const server = serve(app, {
        port: 0,
        hostname: '127.0.0.1',
        silent: true,
    });

    await server.ready();
    cleanups.push(() => server.close(true));

    return server.url!;
}

async function openSocket(url: string): Promise<{ socket: Socket, received: () => string }> {
    const socket = connect(Number(new URL(url).port), '127.0.0.1');
    let output = '';

    socket.on('data', (chunk) => {
        output += chunk.toString();
    });
    socket.on('error', () => {});
    cleanups.push(() => socket.destroy());

    await new Promise((resolve) => {
        socket.once('connect', resolve);
    });

    return { socket, received: () => output };
}

function head(contentLength: number): string {
    return [
        'POST / HTTP/1.1',
        'Host: localhost',
        `Content-Type: multipart/form-data; boundary=${BOUNDARY}`,
        `Content-Length: ${contentLength}`,
        '',
        '',
    ].join('\r\n');
}

describe('behind the Node.js server', () => {
    it('streams a large file to a slow consumer', async () => {
        const content = randomBytes(48 * MB);
        const url = await listen(create({ limits: { fileSize: '50mb', totalSize: '50mb' } }, async (event) => {
            const output: string[] = [];

            for await (const part of readRequestChunks(event)) {
                if (part.type === 'field') {
                    output.push(part.value);

                    continue;
                }

                const hash = createHash('sha256');
                let writes = 0;

                await pipeline(part.readable(), new Writable({
                    write(chunk, _, cb) {
                        hash.update(chunk);
                        writes++;

                        if (writes % 50 === 0) {
                            setTimeout(cb, 1);
                        } else {
                            cb();
                        }
                    },
                }));

                output.push(hash.digest('hex'));
            }

            return output;
        }));

        const form = new FormData();

        form.append('file', new File([content], 'big.bin'));
        form.append('after', 'end');

        const response = await fetch(url, { method: 'POST', body: form });

        expect(await response.json()).toEqual([createHash('sha256').update(content).digest('hex'), 'end']);
    });

    it('streams a file into its own response', async () => {
        const content = randomBytes(4 * MB);
        const url = await listen(create(undefined, async (event) => {
            const { value } = await readRequestChunks(event).next();

            return value?.type === 'file' ? value.stream() : null;
        }));

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'content-type': `multipart/form-data; boundary=${BOUNDARY}` },
            body: multipart({
                name: 'a',
                fileName: 'a',
                content,
            }),
        });

        expect(Buffer.from(await response.arrayBuffer()).equals(content)).toBe(true);
    });

    it('fails the file stream when the client aborts', async () => {
        const failed = Promise.withResolvers<unknown>();
        const started = Promise.withResolvers<void>();

        const url = await listen(create(undefined, async (event) => {
            for await (const part of readRequestChunks(event)) {
                if (part.type === 'file') {
                    await pipeline(part.readable(), new Writable({
                        write(_chunk, _encoding, cb) {
                            started.resolve();
                            cb();
                        },
                    })).catch((e) => {
                        failed.resolve(e);

                        throw e;
                    });
                }
            }

            return 'unreachable';
        }));

        const { socket } = await openSocket(url);

        socket.write(`${head(10_000)}${partHeader({ name: 'a', fileName: 'a' })}partial`);
        await started.promise;
        socket.destroy();

        expect(await failed.promise).toMatchObject({ status: 400 });
    });

    it('removes the temporary files when the client aborts', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'routup-upload-spec-'));

        cleanups.push(() => rm(directory, { recursive: true, force: true }));

        const url = await listen(create({ storage: 'disk', directory }, async (event) => (await useRequestFiles(event)).length));
        const { socket } = await openSocket(url);

        socket.write(`${head(10_000)}${partHeader({ name: 'a', fileName: 'a' })}partial`);
        await vi.waitFor(async () => expect(await readdir(directory)).toHaveLength(1));
        socket.destroy();
        await vi.waitFor(async () => expect(await readdir(directory)).toEqual([]));
    });

    it.each([
        ['after a limit error', { limits: { fileSize: 100 } }, 413],
        ['after leaving the parts early', {}, 200],
    ])('answers the next request of the connection %s', async (_, options, status) => {
        const url = await listen(create(options, async (event) => {
            for await (const _part of readRequestChunks(event)) {
                if (status === 200) {
                    break;
                }
            }

            return 'left';
        }));
        const body = multipart({
            name: 'a',
            fileName: 'a',
            content: new Uint8Array(3 * MB),
        });
        const { socket, received } = await openSocket(url);

        socket.write(head(body.byteLength));
        socket.write(body);
        await vi.waitFor(() => expect(received()).toContain(`HTTP/1.1 ${status} `));

        socket.write('GET /next HTTP/1.1\r\nHost: localhost\r\n\r\n');
        await vi.waitFor(() => expect(received()).toContain('HTTP/1.1 404 '));
    });
    it.each([
        ['the answer', false],
        ['an answer that takes longer than the discarding', true],
    ])('closes the connection after %s when too much is left', async (_, slow) => {
        const url = await listen(create({ limits: { fileSize: 100 } }, async (event) => {
            await useRequestFiles(event).catch(() => undefined);

            if (slow) {
                await untilGivenUp(event);
            }

            return 'answer';
        }));
        const { socket, received } = await openSocket(url);
        // not once(): the client may still be sending and get an error first
        const closed = new Promise((resolve) => {
            socket.once('close', resolve);
        });
        const chunk = Buffer.alloc(MB, 'x');

        socket.write(head(0).replace('Content-Length: 0', 'Transfer-Encoding: chunked'));

        const start = partHeader({ name: 'a', fileName: 'a' });

        socket.write(`${start.length.toString(16)}\r\n${start}\r\n`);

        for (let i = 0; i < 40; i++) {
            socket.write(`${chunk.byteLength.toString(16)}\r\n`);
            socket.write(chunk);
            socket.write('\r\n');
        }

        await closed;

        expect(received()).toContain('answer');
    });
});
