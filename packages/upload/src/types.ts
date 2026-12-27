import type { Readable } from 'node:stream';

export type Limits = {
    /**
     * Maximum size of one file, in bytes or as a string like `'10mb'`.
     *
     * @default '10mb'
     */
    fileSize?: number | string;

    /**
     * Maximum number of file parts, empty file inputs included.
     *
     * @default 10
     */
    files?: number;

    /**
     * Maximum number of field parts.
     *
     * @default 100
     */
    fields?: number;

    /**
     * Maximum size of one field value, in bytes or as a string like `'100kb'`.
     *
     * @default '100kb'
     */
    fieldSize?: number | string;

    /**
     * Maximum size of the whole request body, in bytes or as a string like
     * `'20mb'`. Must not be below `fileSize`.
     *
     * @default '20mb'
     */
    totalSize?: number | string;
};

export type Storage = 'memory' | 'disk';

export type Options = {
    /**
     * Limits of a request. Each one that is not set keeps its default;
     * `Infinity` turns one off.
     */
    limits?: Limits;

    /**
     * Where `useRequestFiles()` and `useRequestFile()` keep the files.
     *
     * @default 'memory'
     */
    storage?: Storage;

    /**
     * Existing directory for the temporary files of the `disk` storage.
     *
     * @default os.tmpdir()
     */
    directory?: string;

    /**
     * Keep the directories a client sends in a file name. Such a name is
     * untrusted input: never join it to a path unchecked.
     *
     * @default false
     */
    preservePath?: boolean;
};

export type FileContent = {
    /**
     * Name of the form field.
     */
    readonly field: string;

    /**
     * File name sent by the client. Untrusted: never use it as a path.
     */
    readonly fileName: string;

    /**
     * Media type sent by the client, not checked against the content.
     */
    readonly mimeType: string;

    /**
     * The content as a web stream.
     */
    stream(): ReadableStream<Uint8Array<ArrayBuffer>>;

    /**
     * The content as a Node.js stream.
     */
    readable(): Readable;

    /**
     * The whole content in memory.
     */
    bytes(): Promise<Uint8Array<ArrayBuffer>>;

    /**
     * The whole content decoded as UTF-8.
     */
    text(): Promise<string>;
};

/**
 * A completely received file.
 */
export type UploadFile = FileContent & {
    /**
     * Size in bytes.
     */
    readonly size: number;

    /**
     * Path of the temporary file; `undefined` with the `memory` storage.
     * Left out when the file is serialized to JSON.
     */
    readonly path: string | undefined;
};

/**
 * A file that is still being received. Its content can be read once, before
 * the next chunk is requested.
 */
export type FileChunk = FileContent & {
    readonly type: 'file';
};

export type FieldChunk = {
    readonly type: 'field';

    /**
     * Name of the form field.
     */
    readonly field: string;

    readonly value: string;
};

export type Chunk = FileChunk | FieldChunk;

export type Fields = Record<string, string | string[]>;
