import { defineCoreHandler } from 'routup';
import { StateSymbol } from './constants';
import { UploadState } from './state';
import type { Options } from './types';
import { normalizeOptions } from './utils';

export function createHandler(input: Options = {}) {
    const options = normalizeOptions(input);

    return defineCoreHandler(async (event) => {
        const existing = event.store[StateSymbol] as UploadState | undefined;

        // A nested registration changes the options; the outer one cleans up,
        // as handlers between the two may still use the files.
        if (existing) {
            existing.options = options;

            return event.next();
        }

        const state = new UploadState(options, true);

        event.store[StateSymbol] = state;

        let response: Response | undefined;

        try {
            response = await event.next();
        } catch (e) {
            await state.close();

            throw e;
        }

        return state.close(response);
    });
}
