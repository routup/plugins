import { Readable } from 'node:stream';
import { createError } from 'routup';
import type { FileInfo } from '../content';
import { BaseFileContent } from '../content';
import type { FileChunk } from '../types';
import { noop, toWebStream } from '../utils';

export class ParserFile extends BaseFileContent implements FileChunk {
    readonly type = 'file';

    readonly #source: Readable;

    readonly #output: Readable;

    #taken = false;

    #streamed = false;

    constructor(info: FileInfo, source: Readable) {
        super(info);

        this.#source = source;

        // A stream of our own, as busboy waits forever for a file stream that
        // a consumer destroyed.
        const output = new Readable({
            read: () => {
                source.resume();
            },
        });

        source.on('data', (chunk) => {
            if (!output.destroyed && !output.push(chunk)) {
                source.pause();
            }
        });
        source.once('end', () => {
            if (!output.destroyed) {
                output.push(null);
            }
        });

        // Failures reach the consumer through fail(). Without a listener a
        // file that nobody reads would raise an uncaught exception.
        source.on('error', noop);
        output.on('error', noop);

        this.#output = output;
    }

    readable(): Readable {
        if (this.#taken) {
            throw createError({
                statusCode: 500,
                message: 'The content of a file chunk can be read only once.',
            });
        }

        this.#taken = true;

        return this.#output;
    }

    override stream(): ReadableStream<Uint8Array<ArrayBuffer>> {
        const stream = toWebStream(this.readable());

        this.#streamed = true;

        return stream;
    }

    /**
     * Whether a web stream of the content was handed out and is still open.
     */
    get streaming(): boolean {
        return this.#streamed && !this.#output.destroyed;
    }

    onClose(fn: () => void): void {
        this.#output.once('close', fn);
    }

    fail(error: Error): void {
        this.#output.destroy(error);
    }

    /**
     * Drops what was not read, so that the parser gets to the next chunk.
     */
    skip(): void {
        if (!this.#output.readableEnded) {
            this.fail(createError({
                statusCode: 500,
                message: 'A file chunk must be read before the next chunk is requested.',
            }));
        }

        this.#source.resume();
    }
}
