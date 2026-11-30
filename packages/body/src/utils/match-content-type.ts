import type { IAppEvent } from 'routup';
import { matchRequestContentType } from 'routup';

/**
 * Whether the request content-type is one of the given types. A request
 * without a content-type matches. A type may be a pattern such as `text/*`
 * or `application/*+json`, or an extension such as `json`.
 */
export function matchContentType(
    event: IAppEvent,
    types: string | string[],
): boolean {
    // Also for an empty list, which `some()` would answer with false.
    if (!event.request.headers.get('content-type')) {
        return true;
    }

    const typeList = Array.isArray(types) ? types : [types];

    return typeList.some((type) => matchRequestContentType(event, type));
}
