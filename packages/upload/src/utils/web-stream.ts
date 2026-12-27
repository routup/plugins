import type { Readable } from 'node:stream';

/**
 * A web stream over a Node.js stream that reads a chunk only when one is
 * requested. `Readable.toWeb()` would buffer another chunk ahead.
 */
export function toWebStream(readable: Readable): ReadableStream<Uint8Array<ArrayBuffer>> {
    const iterator = readable[Symbol.asyncIterator]() as AsyncIterator<Uint8Array<ArrayBuffer>>;

    return new ReadableStream<Uint8Array<ArrayBuffer>>({
        async pull(controller) {
            const { done, value } = await iterator.next();

            if (done) {
                controller.close();

                return;
            }

            controller.enqueue(value);
        },
        cancel() {
            // Not iterator.return(): it does not destroy the stream when
            // nothing was read yet.
            readable.destroy();
        },
    }, { highWaterMark: 0 });
}
