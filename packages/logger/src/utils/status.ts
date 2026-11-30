import type { IAppEvent } from 'routup';

/**
 * The status of the response, else of the error no error handler answered
 * (routup builds its response after the logger returned).
 */
export function getLogStatus(event: IAppEvent, response?: Response): number | undefined {
    if (response) {
        return response.status;
    }

    return event.error ? event.error.status || 500 : undefined;
}
