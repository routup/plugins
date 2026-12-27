import type { IAppEvent } from 'routup';
import type { CancelBody } from './types';

/**
 * How long a client may still read the answer after the connection was ended.
 * Destroying the socket at once resets it, which can discard the answer.
 */
const LINGER_TIME = 1000;

/**
 * Returns a function that gives up a body of which too much is left to read.
 *
 * Behind the Node.js HTTP/1 server that takes the whole connection: the rest
 * of the body is in front of the next request. Must be called before the
 * answer is sent, as Node.js then detaches the socket from the request.
 */
export function createBodyCancel(request: IAppEvent['request']): CancelBody {
    const { req, res } = request.runtime?.node ?? {};
    const socket = req?.httpVersionMajor === 1 ? req.socket : undefined;

    if (!res || !socket) {
        return (reader) => reader.cancel();
    }

    return async (reader) => {
        // Cancelling destroys a socket that is still in use for the answer.
        if (!res.writableFinished && !res.destroyed) {
            await new Promise<void>((resolve) => {
                res.once('close', () => resolve());
            });
        }

        // closed already when the client went away
        if (!socket.closed) {
            socket.end();

            await new Promise<void>((resolve) => {
                const timer = setTimeout(resolve, LINGER_TIME);

                timer.unref();
                socket.once('close', () => {
                    clearTimeout(timer);
                    resolve();
                });
            });
        }

        socket.destroy();
        await reader.cancel();
    };
}
