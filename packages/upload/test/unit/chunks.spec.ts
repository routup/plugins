import { Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { IAppEvent } from 'routup';
import { App, createError, defineCoreHandler } from 'routup';
import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
} from 'vitest';
import type { FileChunk } from '../../src';
import { readRequestChunks, useRequestFiles } from '../../src';
import type { Body } from './utils';
import {
    BOUNDARY,
    create,
    multipart,
    partHeader,
    post,
    pullBody,
    repeat,
    sleep,
} from './utils';

const KB = 1024;
const MB = 1024 * KB;

const UNLIMITED = { limits: { fileSize: Infinity, totalSize: Infinity } };

const uncaught: unknown[] = [];
const listener = (e: unknown) => {
    uncaught.push(e);
};

beforeEach(() => {
    uncaught.length = 0;
    process.on('uncaughtException', listener);
    process.on('unhandledRejection', listener);
});

afterEach(async () => {
    await sleep(10);

    process.off('uncaughtException', listener);
    process.off('unhandledRejection', listener);

    expect(uncaught).toEqual([]);
});

async function send(app: App, body: Body) {
    const response = await app.fetch(post(body));

    return [response.status, await response.text()];
}

async function firstFile(event: IAppEvent): Promise<FileChunk> {
    const { value } = await readRequestChunks(event).next();

    if (value?.type !== 'file') {
        throw createError({ statusCode: 400, message: 'no file' });
    }

    return value;
}

describe('readRequestChunks()', () => {
    const FORM = multipart(
        { name: 'title', content: 'Holiday' },
        {
            name: 'a',
            fileName: 'a.txt',
            type: 'text/plain',
            content: 'first',
        },
        { name: 'between', content: 'x' },
        {
            name: 'b',
            fileName: 'b.txt',
            type: 'text/plain',
            content: 'second',
        },
        { name: 'last', content: 'y' },
    );

    const EXPECTED = [
        'title=Holiday',
        'a:a.txt:text/plain:first',
        'between=x',
        'b:b.txt:text/plain:second',
        'last=y',
    ];

    const readers: [string, (part: FileChunk) => Promise<string>][] = [
        ['text()', (part) => part.text()],
        ['bytes()', async (part) => new TextDecoder().decode(await part.bytes())],
        ['stream()', (part) => new Response(part.stream()).text()],
        ['readable()', async (part) => {
            const chunks: Buffer[] = [];

            await pipeline(part.readable(), new Writable({
                write(chunk, _, cb) {
                    chunks.push(chunk);
                    cb();
                },
            }));

            return Buffer.concat(chunks).toString();
        }],
    ];

    it.each(readers)('yields the parts in order, read with %s', async (_, read) => {
        const app = create(undefined, async (event) => {
            const output: string[] = [];

            for await (const part of readRequestChunks(event)) {
                output.push(part.type === 'field' ?
                    `${part.field}=${part.value}` :
                    `${part.field}:${part.fileName}:${part.mimeType}:${await read(part)}`);
            }

            return output;
        });

        expect(JSON.parse((await send(app, FORM))[1] as string)).toEqual(EXPECTED);

        // every chunk boundary inside delimiters, headers and contents
        const bytes = [...FORM].map((byte) => Uint8Array.of(byte));

        expect(JSON.parse((await send(app, pullBody(bytes).body))[1] as string)).toEqual(EXPECTED);
    });

    it('drops files that are not read', async () => {
        const app = create(undefined, async (event) => {
            const names: string[] = [];

            for await (const part of readRequestChunks(event)) {
                names.push(part.field);
            }

            return names;
        });
        const { body } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(20, 100 * KB),
            `\r\n${multipart({ name: 'b', fileName: 'b' }, { name: 'c' })}`,
        ]);

        expect(await send(app, body)).toEqual([200, '["a","b","c"]']);
    });

    it.each([
        ['stops reading', async (part: FileChunk) => {
            const iterator = part.stream()[Symbol.asyncIterator]();

            await iterator.next();
            await iterator.return?.();
        }],
        ['destroys the stream', async (part: FileChunk) => {
            part.readable().destroy();
        }],
        ['has a target that fails', async (part: FileChunk) => {
            await pipeline(part.readable(), new Writable({
                write(_chunk, _encoding, cb) {
                    cb(new Error('storage unavailable'));
                },
            })).catch(() => {});
        }],
        ['leaves a reader open', async (part: FileChunk) => {
            await part.stream().getReader().read();
        }],
        ['listens without end', async (part: FileChunk) => {
            part.readable().once('data', () => {});
        }],
    ])('goes on with the next chunk when a consumer %s', async (_, consume) => {
        const app = create(undefined, async (event) => {
            const names: string[] = [];

            for await (const part of readRequestChunks(event)) {
                names.push(part.field);

                if (part.type === 'file') {
                    await consume(part);
                }
            }

            return names;
        });
        const { body } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(20, 100 * KB),
            `\r\n${multipart({ name: 'b' })}`,
        ]);

        expect(await send(app, body)).toEqual([200, '["a","b"]']);
    });

    it('fails a file that is read after the next chunk was requested', async () => {
        const app = create(undefined, async (event) => {
            const files: FileChunk[] = [];

            for await (const part of readRequestChunks(event)) {
                if (part.type === 'file') {
                    files.push(part);
                }
            }

            return files[0]!.text();
        });

        expect(await send(app, FORM)).toEqual([500, 'A file chunk must be read before the next chunk is requested.']);
    });

    it('fails a second read of a file', async () => {
        const app = create(undefined, async (event) => {
            const file = await firstFile(event);

            await file.text();

            return file.text();
        });

        expect(await send(app, multipart({
            name: 'a',
            fileName: 'a',
            content: 'x',
        }))).toEqual([500, 'The content of a file chunk can be read only once.']);
    });

    it.each([
        ['on a field', 'field'],
        ['on an unread file', 'file'],
    ])('can be left early %s', async (_, type) => {
        const app = create(UNLIMITED, async (event) => {
            for await (const part of readRequestChunks(event)) {
                if (part.type === type) {
                    break;
                }
            }

            return 'left';
        });
        const { body, state } = pullBody([
            partHeader({ name: 'a' }),
            `x\r\n${partHeader({ name: 'b', fileName: 'b' })}`,
            ...repeat(100, MB),
        ]);

        expect(await send(app, body)).toEqual([200, 'left']);

        await sleep(100);
        expect(state.cancelled).toBe(true);
        expect(state.pulled).toBeLessThanOrEqual(25);
    });

    it('passes the error of a handler that throws in the loop', async () => {
        const app = create(undefined, async (event) => {
            for await (const part of readRequestChunks(event)) {
                if (part.type === 'file') {
                    throw createError({ statusCode: 422, message: 'refused' });
                }
            }

            return 'unreachable';
        });

        expect(await send(app, FORM)).toEqual([422, 'refused']);
    });

    it('ends an iterator that was left without return()', async () => {
        let file: FileChunk | undefined;
        let parts: ReturnType<typeof readRequestChunks> | undefined;

        const app = create(UNLIMITED, async (event) => {
            parts = readRequestChunks(event);
            file = (await parts.next()).value as FileChunk;

            return 'done';
        });
        const { body, state } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(100, MB),
        ]);

        expect(await send(app, body)).toEqual([200, 'done']);

        await sleep(100);
        expect(state.cancelled).toBe(true);
        await expect(file!.text()).rejects.toThrow('no longer read');
        await expect(parts!.next()).rejects.toThrow('no longer read');
    });

    it('enforces the limits inside a file stream', async () => {
        let inner: unknown;

        const app = create({ limits: { fileSize: '1mb', totalSize: Infinity } }, async (event) => {
            for await (const part of readRequestChunks(event)) {
                if (part.type === 'file') {
                    await part.bytes().catch((e) => {
                        inner = e;
                    });
                }
            }

            return 'unreachable';
        });
        const { body } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(100, 100 * KB),
        ]);

        expect(await send(app, body)).toEqual([413, 'A file is too large.']);
        expect(inner).toMatchObject({ status: 413 });
    });

    it.each([
        ['is truncated', []],
        ['fails', [new Error('aborted')]],
    ])('fails the open file stream when the body %s', async (_, end) => {
        const errors: unknown[] = [];

        const app = create(undefined, async (event) => {
            const file = await firstFile(event);

            await pipeline(file.readable(), new Writable({
                write(_chunk, _encoding, cb) {
                    cb();
                },
            })).catch((e) => {
                errors.push(e);

                throw e;
            });
        });
        const { body } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            'partial',
            ...end,
        ]);

        expect((await send(app, body))[0]).toBe(400);
        expect(errors).toHaveLength(1);
    });

    it('fails when the request is aborted while the client is silent', async () => {
        const controller = new AbortController();
        let error: unknown;

        const app = create(undefined, async (event) => {
            const file = await firstFile(event);

            setTimeout(() => controller.abort(), 10);

            await file.bytes().catch((e) => {
                error = e;
            });

            return 'over';
        });
        const body = new ReadableStream<Uint8Array>({
            start(c) {
                c.enqueue(new TextEncoder().encode(`${partHeader({ name: 'a', fileName: 'a' })}abc`));
            },
        });

        await app.fetch(new Request(post(body), { signal: controller.signal }));

        expect(error).toMatchObject({ status: 400, message: 'The request was aborted.' });
    });

    it('refuses to be mixed with the buffered helpers', async () => {
        const chunksFirst = create(undefined, async (event) => {
            await readRequestChunks(event).next();

            return useRequestFiles(event);
        });
        const formFirst = create(undefined, async (event) => {
            await useRequestFiles(event);

            for await (const _ of readRequestChunks(event)) {
                // unreachable
            }
        });
        const twice = create(undefined, async (event) => {
            await readRequestChunks(event).next();
            await readRequestChunks(event).next();
        });

        expect(await send(chunksFirst, FORM)).toEqual([500, expect.stringContaining('already read by readRequestChunks()')]);
        expect(await send(formFirst, FORM)).toEqual([500, expect.stringContaining('cannot be combined')]);
        expect(await send(twice, FORM)).toEqual([500, expect.stringContaining('only once per request')]);
    });

    // Nothing would end the upload of a handler that returns a file stream.
    it('needs the plugin', async () => {
        const app = new App();

        app.post('/', defineCoreHandler(async (event) => (await firstFile(event)).stream()));

        expect(await send(app, FORM)).toEqual([500, expect.stringContaining('needs the upload() plugin')]);
    });
});

describe('backpressure', () => {
    // buffers of the two file streams (64 KB each), one chunk in flight
    const BUFFERED_CHUNKS = 5;

    function source() {
        return pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(200, 64 * KB),
            `\r\n--${BOUNDARY}--\r\n`,
        ]);
    }

    it('does not read the body while a file is not consumed', async () => {
        const { body, state } = source();
        let pulled = 0;

        const app = create(undefined, async (event) => {
            await firstFile(event);
            await sleep(50);
            pulled = state.pulled;

            return 'ok';
        });

        expect(await send(app, body)).toEqual([200, 'ok']);
        expect(pulled).toBeLessThanOrEqual(1 + BUFFERED_CHUNKS);
    });

    it.each([
        ['web stream', async (part: FileChunk, consume: (chunk: Uint8Array) => Promise<void>) => {
            await part.stream().pipeTo(new WritableStream({ write: consume }));
        }],
        ['Node.js stream', async (part: FileChunk, consume: (chunk: Uint8Array) => Promise<void>) => {
            await pipeline(part.readable(), new Writable({
                highWaterMark: 1,
                write(chunk, _, cb) {
                    consume(chunk).then(() => cb(), cb);
                },
            }));
        }],
    ])('bounds what a slow consumer of a %s has pulled', async (_, pipe) => {
        const { body, state } = source();
        let consumed = 0;
        let ahead = 0;

        const app = create(UNLIMITED, async (event) => {
            await pipe(await firstFile(event), async (chunk) => {
                await sleep(1);
                consumed += chunk.byteLength;
                ahead = Math.max(ahead, (state.pulled - 1) * 64 * KB - consumed);
            });

            return consumed;
        });

        expect(await send(app, body)).toEqual([200, String(200 * 64 * KB)]);
        expect(ahead).toBeLessThanOrEqual(BUFFERED_CHUNKS * 64 * KB);
    });

    it('does not read ahead of a slow consumer of parts', async () => {
        const { body, state } = pullBody([
            ...Array.from({ length: 50 }, (_, i) => `${partHeader({ name: `f${i}` })}x\r\n`),
            `--${BOUNDARY}--\r\n`,
        ]);
        let ahead = 0;
        let seen = 0;

        const app = create(undefined, async (event) => {
            for await (const _ of readRequestChunks(event)) {
                await sleep(1);
                seen++;
                ahead = Math.max(ahead, state.pulled - seen);
            }

            return seen;
        });

        expect(await send(app, body)).toEqual([200, '50']);
        expect(ahead).toBeLessThanOrEqual(4);
    });
});

describe('streaming into the response', () => {
    it('sends a file that is still being received', async () => {
        const app = create(undefined, async (event) => (await firstFile(event)).stream());
        const { body, state } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(100, 64 * KB),
            `\r\n${multipart({ name: 'b' })}`,
        ]);

        const response = await app.fetch(post(body));

        expect(state.pulled).toBeLessThan(10);
        expect((await response.arrayBuffer()).byteLength).toBe(100 * 64 * KB);
    });

    it('ends the upload when the response is cancelled', async () => {
        const app = create(UNLIMITED, async (event) => (await firstFile(event)).stream());
        const { body, state } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(100, MB),
        ]);

        const response = await app.fetch(post(body));

        await response.body!.cancel();
        await sleep(100);

        expect(state.cancelled).toBe(true);
    });

    it.each([
        ['returns something else', () => 'ok', 200],
        ['throws', () => {
            throw createError({ statusCode: 409, message: 'conflict' });
        }, 409],
    ])('ends the upload when the handler takes a stream and %s', async (_, finish, status) => {
        const app = create(UNLIMITED, async (event) => {
            (await firstFile(event)).stream();

            return finish();
        });
        const { body, state } = pullBody([
            partHeader({ name: 'a', fileName: 'a' }),
            ...repeat(100, MB),
        ]);

        expect((await send(app, body))[0]).toBe(status);
        await sleep(100);

        expect(state.cancelled).toBe(true);
    });

    it('sends a file through a transform', async () => {
        const app = create(undefined, async (event) => (await firstFile(event)).stream()
            .pipeThrough(new CompressionStream('gzip')));
        const response = await app.fetch(post(multipart({
            name: 'a',
            fileName: 'a',
            content: new Uint8Array(MB),
        }, { name: 'b' })));
        const output = await new Response(response.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();

        expect(output.byteLength).toBe(MB);
    });
});

describe('an aborted request', () => {
    it('releases a body that sends nothing more', async () => {
        const controller = new AbortController();
        let cancelled = false;
        const body = new ReadableStream<Uint8Array>({
            start(stream) {
                stream.enqueue(new TextEncoder().encode(`${partHeader({ name: 'a', fileName: 'a' })}x`));
            },
            cancel() {
                cancelled = true;
            },
        });
        const app = create(undefined, async (event) => (await firstFile(event)).text());

        const request = new Request(post(body), { signal: controller.signal });
        let aborted = false;

        // The timer has to hold the request, as a socket does behind a server:
        // otherwise nothing does, and Node.js collects it with its signal.
        setTimeout(() => {
            controller.abort();
            aborted = request.signal.aborted;
        }, 20);

        await app.fetch(request).catch(() => undefined);
        await sleep(20);

        expect(aborted).toBe(true);
        expect(cancelled).toBe(true);
    });
});
