import { randomBytes } from 'node:crypto';
import type { Socket } from 'node:net';
import { connect } from 'node:net';
import { gzipSync } from 'node:zlib';
import type { IAppEvent } from 'routup';
import { App, defineCoreHandler, serve } from 'routup';
import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';
import { body, readRequestBody } from '../../src';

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

async function openConnection(): Promise<{ socket: Socket, received: () => string }> {
    const app = new App();

    app.use(body({ json: { limit: '100kb' } }));
    app.post('/slow', defineCoreHandler(async (event) => {
        await readRequestBody(event).catch(() => undefined);
        await untilGivenUp(event);

        return 'slow answer';
    }));
    app.post('/', defineCoreHandler((event) => readRequestBody(event)));
    app.get('/next', defineCoreHandler(() => 'next answer'));

    const server = serve(app, {
        port: 0,
        hostname: '127.0.0.1',
        silent: true,
    });

    await server.ready();
    cleanups.push(() => server.close(true));

    const socket = connect(Number(new URL(server.url!).port), '127.0.0.1');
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

function head(path: string, ...headers: string[]): string {
    return [
        `POST ${path} HTTP/1.1`,
        'Host: localhost',
        'Content-Type: application/json',
        ...headers,
        '',
        '',
    ].join('\r\n');
}

const LARGE = Buffer.from(JSON.stringify({ value: 'x'.repeat(3 * MB) }));
// random, so that the compressed body does not fit in the socket buffers either
const COMPRESSED = gzipSync(JSON.stringify({ value: randomBytes(3 * MB).toString('base64') }));

describe('a body above the limit', () => {
    it.each([
        ['a content-length above the limit', [head('/', `Content-Length: ${LARGE.byteLength}`), LARGE]],
        ['a chunked body above the limit', [
            head('/', 'Transfer-Encoding: chunked'),
            `${LARGE.byteLength.toString(16)}\r\n`,
            LARGE,
            '\r\n0\r\n\r\n',
        ]],
        ['a compressed body that expands above the limit', [
            head('/', 'Content-Encoding: gzip', 'Transfer-Encoding: chunked'),
            `${COMPRESSED.byteLength.toString(16)}\r\n`,
            COMPRESSED,
            '\r\n0\r\n\r\n',
        ]],
    ])('answers the next request of the connection after %s', async (_, chunks) => {
        const { socket, received } = await openConnection();

        for (const chunk of chunks) {
            socket.write(chunk);
        }

        await vi.waitFor(() => expect(received()).toContain('HTTP/1.1 413 '));

        socket.write('GET /next HTTP/1.1\r\nHost: localhost\r\n\r\n');
        await vi.waitFor(() => expect(received()).toContain('next answer'));
    });

    it.each([
        ['the answer', '/', 'HTTP/1.1 413 '],
        ['an answer that takes longer than the discarding', '/slow', 'slow answer'],
    ])('closes the connection after %s when too much is left', async (_, path, answer) => {
        const { socket, received } = await openConnection();
        // not once(): the client may still be sending and get an error first
        const closed = new Promise((resolve) => {
            socket.once('close', resolve);
        });
        const chunk = Buffer.alloc(MB, 'x');

        socket.write(head(path, 'Transfer-Encoding: chunked'));

        for (let i = 0; i < 40; i++) {
            socket.write(`${chunk.byteLength.toString(16)}\r\n`);
            socket.write(chunk);
            socket.write('\r\n');
        }

        await closed;

        expect(received()).toContain(answer);
    });

    it('stops reading a body that does not end', async () => {
        let pulled = 0;
        let cancelled = false;
        const app = new App();

        app.use(body({ json: { limit: '100kb' } }));
        app.post('/', defineCoreHandler((event) => readRequestBody(event)));

        const init: RequestInit & { duplex: 'half' } = {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: new ReadableStream({
                pull(controller) {
                    pulled += MB;
                    controller.enqueue(new Uint8Array(MB));
                },
                cancel() {
                    cancelled = true;
                },
            }),
            duplex: 'half',
        };
        const response = await app.fetch(new Request('http://localhost/', init));

        expect(response.status).toBe(413);
        await vi.waitFor(() => expect(cancelled).toBe(true));
        expect(pulled).toBeLessThan(25 * MB);
    });
});
