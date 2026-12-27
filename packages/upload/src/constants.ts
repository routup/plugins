import type { Limits } from './types';

export const StateSymbol = Symbol.for('@routup/upload:State');

export const DEFAULT_LIMITS = {
    fileSize: '10mb',
    files: 10,
    fields: 100,
    fieldSize: '100kb',
    totalSize: '20mb',
} satisfies Limits;
