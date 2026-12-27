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

/**
 * Passes a stream through and calls `fn` once when it ended, failed or was
 * cancelled.
 */
export function onStreamEnd(
    stream: ReadableStream<Uint8Array>,
    fn: () => void,
): ReadableStream<Uint8Array> {
    const reader = stream.getReader();

    return new ReadableStream<Uint8Array>({
        async pull(controller) {
            try {
                const { done, value } = await reader.read();

                if (done) {
                    fn();
                    controller.close();

                    return;
                }

                controller.enqueue(value);
            } catch (e) {
                fn();

                throw e;
            }
        },
        async cancel(reason) {
            fn();

            await reader.cancel(reason);
        },
    }, { highWaterMark: 0 });
}
