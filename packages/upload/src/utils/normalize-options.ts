import { statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { DEFAULT_LIMITS } from '../constants';
import type { Options } from '../types';
import { parseSize } from './parse-size';
import type { NormalizedLimits, NormalizedOptions } from './types';

function parseCount(name: string, input: number): number {
    if (input !== Infinity && (!Number.isSafeInteger(input) || input < 0)) {
        throw new TypeError(`invalid "${name}" limit: ${input}`);
    }

    return input;
}

/**
 * Applies the defaults. Throws a TypeError for an invalid option, so that a
 * mistake fails the start of the app and not the first upload.
 */
export function normalizeOptions(options: Options = {}): NormalizedOptions {
    const input = options.limits ?? {};
    const limits: NormalizedLimits = {
        fileSize: parseSize(input.fileSize ?? DEFAULT_LIMITS.fileSize),
        files: parseCount('files', input.files ?? DEFAULT_LIMITS.files),
        fields: parseCount('fields', input.fields ?? DEFAULT_LIMITS.fields),
        fieldSize: parseSize(input.fieldSize ?? DEFAULT_LIMITS.fieldSize),
        totalSize: parseSize(input.totalSize ?? DEFAULT_LIMITS.totalSize),
    };

    // Only for a fileSize set by the caller: lowering totalSize alone below
    // the default fileSize is fine.
    if (input.fileSize !== undefined && limits.fileSize > limits.totalSize) {
        throw new TypeError(`the "fileSize" limit (${limits.fileSize}) exceeds the "totalSize" limit (${limits.totalSize}): raise "totalSize" too`);
    }

    const storage = options.storage ?? 'memory';

    if (storage !== 'memory' && storage !== 'disk') {
        throw new TypeError(`invalid storage: ${storage}`);
    }

    const directory = options.directory ?? tmpdir();

    if (
        storage === 'disk' &&
        !statSync(directory, { throwIfNoEntry: false })?.isDirectory()
    ) {
        throw new TypeError(`the upload directory does not exist: ${directory}`);
    }

    return {
        limits,
        storage,
        directory,
        preservePath: options.preservePath ?? false,
    };
}
