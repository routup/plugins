import type { CancelBody } from './types';

/**
 * How much of a refused body is still read, in decoded bytes, so that a
 * compressed body cannot expand without bounds.
 */
const MAX_DISCARD_SIZE = 20 * 1024 * 1024;

/**
 * Reads the rest of a body without keeping it, and gives the body up when
 * too much is left. Never rejects.
 *
 * Cancelling at once is not enough: behind the Node.js server it destroys the
 * request, the rest stays on the socket, and the next request of a keep-alive
 * connection is never answered.
 */
export async function discard(
    reader: ReadableStreamDefaultReader<Uint8Array>,
    cancel: CancelBody,
): Promise<void> {
    try {
        let size = 0;

        while (size < MAX_DISCARD_SIZE) {
            const { done, value } = await reader.read();

            if (done) {
                return;
            }

            size += value.byteLength;
        }

        await cancel(reader);
    } catch {
        // the body failed: nothing left to read
    }
}
