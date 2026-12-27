import type { Readable } from 'node:stream';

/**
 * Collects a stream. The result has a buffer of its own: `Buffer.concat()`
 * may return a view on the shared pool, whose `buffer` exposes other data.
 */
export async function readBytes(readable: Readable): Promise<Uint8Array<ArrayBuffer>> {
    const chunks: Uint8Array[] = [];
    let size = 0;

    for await (const chunk of readable as AsyncIterable<Uint8Array>) {
        chunks.push(chunk);
        size += chunk.byteLength;
    }

    const output = new Uint8Array(size);
    let offset = 0;

    for (const chunk of chunks) {
        output.set(chunk, offset);
        offset += chunk.byteLength;
    }

    return output;
}
