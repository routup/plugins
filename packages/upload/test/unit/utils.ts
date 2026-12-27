import type { IAppEvent } from 'routup';
import { App, defineCoreHandler } from 'routup';
import type { Options } from '../../src';
import { upload } from '../../src';

export const BOUNDARY = 'routup-boundary';

type Chunk = string | Uint8Array;

export type Body = RequestInit['body'];

export type PartInput = {
    name?: string,
    fileName?: string,
    type?: string,
    content?: Chunk
};

export function partHeader(input: PartInput): string {
    let disposition = 'form-data';

    if (input.name !== undefined) {
        disposition += `; name="${input.name}"`;
    }

    if (input.fileName !== undefined) {
        disposition += `; filename="${input.fileName}"`;
    }

    return [
        `--${BOUNDARY}`,
        `Content-Disposition: ${disposition}`,
        ...(input.type ? [`Content-Type: ${input.type}`] : []),
        '',
        '',
    ].join('\r\n');
}

export function multipart(...parts: PartInput[]): Buffer {
    return Buffer.concat([
        ...parts.flatMap((part) => [
            Buffer.from(partHeader(part)),
            Buffer.from(part.content ?? ''),
            Buffer.from('\r\n'),
        ]),
        Buffer.from(`--${BOUNDARY}--\r\n`),
    ]);
}

export function post(
    body: Body,
    headers: Record<string, string> = {},
): Request {
    // `duplex` is required for a stream body but missing from the types
    const init: RequestInit & { duplex: 'half' } = {
        method: 'POST',
        headers: {
            // plain error messages instead of JSON
            accept: 'text/plain',
            ...(body instanceof FormData ? {} : { 'content-type': `multipart/form-data; boundary=${BOUNDARY}` }),
            ...headers,
        },
        body,
        duplex: 'half',
    };

    return new Request('http://localhost/', init);
}

export function create(options: Options | undefined, fn: (event: IAppEvent) => unknown): App {
    const app = new App();

    app.use(upload(options));
    app.post('/', defineCoreHandler(fn));

    return app;
}

/**
 * A body made of chunks that are created on demand, with a count of them.
 */
export function pullBody(chunks: Iterable<Chunk | Error>) {
    const iterator = chunks[Symbol.iterator]();
    const state = { pulled: 0, cancelled: false };

    const body = new ReadableStream<Uint8Array>({
        async pull(controller) {
            await new Promise((resolve) => {
                setImmediate(resolve);
            });

            const { done, value } = iterator.next();

            if (done) {
                controller.close();

                return;
            }

            if (value instanceof Error) {
                controller.error(value);

                return;
            }

            state.pulled++;
            controller.enqueue(typeof value === 'string' ? new TextEncoder().encode(value) : value);
        },
        cancel() {
            state.cancelled = true;
        },
    }, { highWaterMark: 0 });

    return { body, state };
}

export function* repeat(count: number, size: number): Generator<Uint8Array> {
    for (let i = 0; i < count; i++) {
        yield new Uint8Array(size).fill(97);
    }
}

export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
