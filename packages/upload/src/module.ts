import type { Plugin } from 'routup';
import { createHandler } from './handler';
import type { Options } from './types';

/**
 * File upload plugin for routup.
 *
 * Registers a middleware that stores the options on the event, so that
 * `useRequestFiles()`, `useRequestFields()` and `readRequestChunks()` parse the
 * multipart body on first use, and that removes temporary files when the
 * request is over. Throws a TypeError for invalid options.
 *
 * @param options - Limits, storage and temporary directory.
 */
export function upload(options: Options = {}): Plugin {
    const handler = createHandler(options);

    return {
        name: 'upload',
        install: (router) => {
            router.use(handler);
        },
    };
}
