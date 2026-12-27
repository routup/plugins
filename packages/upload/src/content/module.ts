import type { Readable } from 'node:stream';
import type { FileContent } from '../types';
import { readBytes, toWebStream } from '../utils';
import type { FileInfo } from './types';

export abstract class BaseFileContent implements FileContent {
    readonly field: string;

    readonly fileName: string;

    readonly mimeType: string;

    constructor(info: FileInfo) {
        this.field = info.field;
        this.fileName = info.fileName;
        this.mimeType = info.mimeType;
    }

    abstract readable(): Readable;

    stream(): ReadableStream<Uint8Array<ArrayBuffer>> {
        return toWebStream(this.readable());
    }

    bytes(): Promise<Uint8Array<ArrayBuffer>> {
        return readBytes(this.readable());
    }

    async text(): Promise<string> {
        return new TextDecoder().decode(await this.bytes());
    }
}
