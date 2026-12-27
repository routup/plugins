import { Readable } from 'node:stream';
import type { FileInfo } from '../content';
import { BaseFileContent } from '../content';
import type { UploadFile } from '../types';

export class MemoryFile extends BaseFileContent implements UploadFile {
    readonly size: number;

    readonly #bytes: Uint8Array<ArrayBuffer>;

    constructor(info: FileInfo, bytes: Uint8Array<ArrayBuffer>) {
        super(info);

        this.size = bytes.byteLength;
        this.#bytes = bytes;
    }

    get path(): undefined {
        return undefined;
    }

    readable(): Readable {
        return Readable.from(this.size > 0 ? [this.#bytes] : []);
    }

    override async bytes(): Promise<Uint8Array<ArrayBuffer>> {
        return this.#bytes;
    }
}
