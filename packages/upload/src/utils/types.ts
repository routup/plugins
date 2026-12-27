import type { Storage } from '../types';

export type NormalizedLimits = {
    fileSize: number;
    files: number;
    fields: number;
    fieldSize: number;
    totalSize: number;
};

export type NormalizedOptions = {
    limits: NormalizedLimits;
    storage: Storage;
    directory: string;
    preservePath: boolean;
};

export type CancelBody = (reader: ReadableStreamDefaultReader<Uint8Array>) => Promise<void>;
