import { createReadStream } from 'node:fs';
import type { Readable } from 'node:stream';
import { createError } from 'routup';
import type { FileInfo } from '../content';
import { BaseFileContent } from '../content';
import type { UploadFile } from '../types';
import { noop } from '../utils';

export class DiskFile extends BaseFileContent implements UploadFile {
    readonly size: number;

    readonly #path: string;

    readonly #opening: Set<Promise<void>>;

    constructor(
        info: FileInfo,
        context: {
            path: string,
            size: number,
            opening: Set<Promise<void>>
        },
    ) {
        super(info);

        this.size = context.size;
        this.#path = context.path;
        this.#opening = context.opening;
    }

    // A getter, so a handler that returns the file as JSON does not tell the
    // client where it is.
    get path(): string {
        return this.#path;
    }

    readable(): Readable {
        const stream = createReadStream(this.#path);

        // Once open, the stream outlives the unlink of its file: this is what
        // lets a response stream a file that the cleanup removes.
        const opened = new Promise<void>((resolve) => {
            stream.once('open', () => resolve());
            stream.once('close', () => resolve());
        }).finally(() => this.#opening.delete(opened));

        this.#opening.add(opened);

        // A consumer still sees the error; without a listener it would be
        // an uncaught exception.
        stream.on('error', noop);

        return stream;
    }

    override async bytes(): Promise<Uint8Array<ArrayBuffer>> {
        try {
            return await super.bytes();
        } catch (e) {
            // the message of a file system error contains the path
            throw createError({
                statusCode: 500,
                message: 'The uploaded file is no longer available.',
                cause: e,
            });
        }
    }
}
