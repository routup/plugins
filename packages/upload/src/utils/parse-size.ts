const SIZE_UNITS: Record<string, number> = {
    b: 1,
    kb: 1024,
    mb: 1024 * 1024,
    gb: 1024 * 1024 * 1024,
};

/**
 * Number of bytes of a size such as `1024` or `'10mb'`. Stricter than its
 * counterpart in `@routup/body`: a limit with a mistyped unit is an error,
 * not a number of bytes. `Infinity` is allowed.
 */
export function parseSize(input: number | string): number {
    if (typeof input === 'number') {
        if (Number.isNaN(input) || input < 0) {
            throw new TypeError(`invalid size value: ${input}`);
        }

        return Math.floor(input);
    }

    const match = /^(\d+(?:\.\d+)?)\s*(b|kb|mb|gb)?$/i.exec(input);

    if (!match) {
        throw new TypeError(`invalid size format: ${input}`);
    }

    const unit = (match[2] ?? 'b').toLowerCase();

    return Math.floor(Number.parseFloat(match[1]!) * SIZE_UNITS[unit]!);
}
