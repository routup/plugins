import busboy from 'busboy';
import type { Busboy } from 'busboy';
import type { IAppEvent } from 'routup';
import { assertRequestContentType, createError, hasRequestBody } from 'routup';
import { DEFAULT_LIMITS } from '../constants';
import type { Chunk } from '../types';
import type { CancelBody, NormalizedOptions } from '../utils';
import { createBodyCancel, noop, parseSize } from '../utils';
import { ParserFile } from './file';

/**
 * How much of a body is still read, without parsing it, after the upload was
 * refused or left. On a keep-alive connection behind the Node.js server, an
 * unread rest blocks the following request.
 */
const MAX_DISCARD_SIZE = parseSize(DEFAULT_LIMITS.totalSize);

function tooLarge(message: string) {
    return createError({ statusCode: 413, message });
}

function malformed(cause: unknown) {
    return createError({
        statusCode: 400,
        message: 'The multipart body is malformed or incomplete.',
        cause,
    });
}

/**
 * Splits the body of a request into its files and fields. The body is only read while a
 * consumer waits for a chunk or reads a file, so a slow consumer slows down
 * the client.
 */
export class Parser {
    readonly #options: NormalizedOptions;

    readonly #signal: AbortSignal;

    readonly #cancelBody: CancelBody;

    readonly #body: ReadableStream<Uint8Array>;

    readonly #busboy: Busboy;

    #reader: ReadableStreamDefaultReader<Uint8Array> | undefined;

    readonly #queue: Chunk[] = [];

    #current: ParserFile | undefined;

    #started = false;

    #finished = false;

    #error: Error | undefined;

    #wakeConsumer: () => void = noop;

    #wakePump: () => void = noop;

    #abandonWrite: () => void = noop;

    /**
     * Throws when the request is not a multipart request that can be read.
     */
    constructor(event: IAppEvent, options: NormalizedOptions) {
        assertRequestContentType(event, 'multipart/form-data');

        const encoding = event.headers.get('content-encoding');

        if (encoding && encoding.toLowerCase() !== 'identity') {
            throw createError({
                statusCode: 415,
                message: 'A compressed multipart body is not supported.',
            });
        }

        const { body } = event.request;

        if (!body || !hasRequestBody(event)) {
            throw createError({
                statusCode: 400,
                message: 'The request body is empty.',
            });
        }

        if (body.locked || event.request.bodyUsed) {
            throw createError({
                statusCode: 500,
                message: 'The request body has already been read.',
            });
        }

        if (Number(event.headers.get('content-length')) > options.limits.totalSize) {
            throw tooLarge('The request body is too large.');
        }

        this.#options = options;
        this.#signal = event.signal;
        this.#cancelBody = createBodyCancel(event.request);
        this.#body = body as ReadableStream<Uint8Array>;
        this.#busboy = this.#createBusboy(event.headers.get('content-type')!);
    }

    async* [Symbol.asyncIterator](): AsyncGenerator<Chunk, void, undefined> {
        try {
            for (;;) {
                const chunk = await this.#next();

                if (!chunk) {
                    return;
                }

                yield chunk;
            }
        } finally {
            this.stop();
        }
    }

    /**
     * Ends the parsing, whatever its state.
     */
    stop(): void {
        this.#fail(createError({
            statusCode: 500,
            message: 'The upload is no longer read.',
        }));
    }

    /**
     * Whether a web stream of the current file was handed out and is still
     * open, so that a response may be made of it.
     */
    get streaming(): boolean {
        return !this.#error && !!this.#current?.streaming;
    }

    async #next(): Promise<Chunk | undefined> {
        this.#current?.skip();
        this.#current = undefined;

        if (!this.#started && !this.#error) {
            this.#started = true;
            void this.#pump();
        }

        while (!this.#error && !this.#finished && this.#queue.length === 0) {
            await new Promise<void>((resolve) => {
                this.#wakeConsumer = resolve;
            });
        }

        if (this.#error) {
            throw this.#error;
        }

        const chunk = this.#queue.shift();

        if (chunk instanceof ParserFile) {
            this.#current = chunk;
        }

        this.#wakePump();

        return chunk;
    }

    #createBusboy(contentType: string): Busboy {
        const { limits, preservePath } = this.#options;

        let instance: Busboy;

        try {
            instance = busboy({
                headers: { 'content-type': contentType },
                // browsers send file names as raw UTF-8
                defParamCharset: 'utf8',
                preservePath,
                limits: {
                    // busboy cuts off at the limit without telling whether
                    // more followed: one byte more makes the difference
                    fileSize: limits.fileSize + 1,
                    fieldSize: limits.fieldSize + 1,
                    files: limits.files,
                    fields: limits.fields,
                },
            });
        } catch (e) {
            throw createError({
                statusCode: 400,
                message: 'The Content-Type header has no valid multipart boundary.',
                cause: e,
            });
        }

        instance.on('file', (field, source, info) => {
            source.on('error', noop);

            if (this.#error) {
                source.resume();

                return;
            }

            source.once('limit', () => this.#fail(tooLarge('A file is too large.')));

            // a file input without a selected file
            if (!info.filename) {
                source.resume();

                return;
            }

            if (!field) {
                this.#fail(malformed(new Error('A part has no name.')));

                return;
            }

            this.#push(new ParserFile({
                field,
                fileName: info.filename,
                mimeType: info.mimeType,
            }, source));
        });

        instance.on('field', (field, value, info) => {
            if (info.valueTruncated) {
                this.#fail(tooLarge('A field is too large.'));

                return;
            }

            // no value: a charset the decoder does not know
            if (!field || typeof value !== 'string') {
                this.#fail(malformed(new Error('A field has no name or an unknown charset.')));

                return;
            }

            this.#push({
                type: 'field',
                field,
                value,
            });
        });

        instance.on('filesLimit', () => this.#fail(tooLarge('Too many files.')));
        instance.on('fieldsLimit', () => this.#fail(tooLarge('Too many fields.')));
        instance.on('error', (e) => this.#fail(malformed(e)));
        instance.on('finish', () => {
            this.#signal.removeEventListener('abort', this.#onAbort);
            this.#finished = true;
            this.#wakeConsumer();
        });

        return instance;
    }

    #push(chunk: Chunk): void {
        if (this.#error) {
            return;
        }

        this.#queue.push(chunk);
        this.#wakeConsumer();
    }

    #onAbort = (): void => {
        this.#fail(createError({
            statusCode: 400,
            message: 'The request was aborted.',
            cause: this.#signal.reason,
        }));

        // The client is gone: there is nothing to drain, and a body that
        // stays silent would keep the pending read open.
        this.#reader?.cancel().catch(noop);
    };

    /**
     * Only the first error counts: everything after it is a consequence.
     */
    #fail(error: Error): void {
        if (this.#error) {
            return;
        }

        this.#error = error;
        this.#signal.removeEventListener('abort', this.#onAbort);

        for (const chunk of [this.#current, ...this.#queue]) {
            if (chunk instanceof ParserFile) {
                chunk.fail(error);
            }
        }

        this.#queue.length = 0;
        this.#busboy.destroy();
        this.#wakeConsumer();
        this.#wakePump();
        this.#abandonWrite();
    }

    async #pump(): Promise<void> {
        const reader = this.#body.getReader();

        this.#reader = reader;

        if (this.#signal.aborted) {
            this.#onAbort();
        } else {
            this.#signal.addEventListener('abort', this.#onAbort, { once: true });
        }

        let received = 0;

        try {
            while (!this.#error) {
                const { done, value } = await reader.read();

                if (this.#error) {
                    break;
                }

                if (done) {
                    this.#busboy.end();

                    return;
                }

                received += value.byteLength;

                if (received > this.#options.limits.totalSize) {
                    this.#fail(tooLarge('The request body is too large.'));

                    break;
                }

                await this.#write(value);
            }
        } catch (e) {
            this.#fail(createError({
                statusCode: 400,
                message: 'The request body could not be read.',
                cause: e,
            }));
        }

        await this.#discard(reader);
    }

    /**
     * Resolves once busboy took the bytes, which waits for the consumer of a
     * file, and every chunk in them was requested.
     */
    async #write(bytes: Uint8Array): Promise<void> {
        await new Promise<void>((resolve) => {
            // a destroyed busboy does not call back
            this.#abandonWrite = resolve;
            this.#busboy.write(bytes, () => resolve());
        });

        while (!this.#error && this.#queue.length > 0) {
            await new Promise<void>((resolve) => {
                this.#wakePump = resolve;
            });
        }
    }

    async #discard(reader: ReadableStreamDefaultReader<Uint8Array>): Promise<void> {
        try {
            let discarded = 0;

            while (discarded < MAX_DISCARD_SIZE) {
                const { done, value } = await reader.read();

                if (done) {
                    return;
                }

                discarded += value.byteLength;
            }

            await this.#cancelBody(reader);
        } catch {
            // the body failed: nothing left to read
        }
    }
}
