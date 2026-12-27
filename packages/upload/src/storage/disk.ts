import { randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createError, isError } from 'routup';
import type { FileChunk, UploadFile } from '../types';
import { DiskFile } from './disk-file';
import type { IFileStorage } from './types';

/**
 * Keeps the files of one request in a directory of its own, which only the
 * user of the process can access. No name on disk comes from the client.
 */
export class DiskStorage implements IFileStorage {
    readonly #parent: string;

    readonly #opening = new Set<Promise<void>>();

    #directory: string | undefined;

    constructor(parent: string) {
        this.#parent = parent;
    }

    async save(chunk: FileChunk): Promise<UploadFile> {
        try {
            this.#directory ??= await mkdtemp(join(this.#parent, 'routup-upload-'));

            const path = join(this.#directory, randomUUID());
            const target = createWriteStream(path, { flags: 'wx', mode: 0o600 });

            await pipeline(chunk.readable(), target);

            return new DiskFile(chunk, {
                path,
                size: target.bytesWritten,
                opening: this.#opening,
            });
        } catch (e) {
            // the upload itself failed: a limit, a truncated body, an abort
            if (isError(e)) {
                throw e;
            }

            throw createError({
                statusCode: 500,
                message: 'The uploaded file could not be stored.',
                cause: e,
            });
        }
    }

    async cleanup(): Promise<void> {
        await Promise.all(this.#opening);

        if (!this.#directory) {
            return;
        }

        try {
            // `force`: the handler may have moved or removed the files
            await rm(this.#directory, {
                recursive: true,
                force: true,
                maxRetries: 3,
            });
        } catch (e) {
            // the response is already decided: report, do not replace it
            process.emitWarning(`@routup/upload could not remove temporary files: ${e instanceof Error ? e.message : e}`);
        }
    }
}
