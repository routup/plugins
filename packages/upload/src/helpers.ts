import type { IAppEvent } from 'routup';
import { useUploadState } from './state';
import type {
    Chunk,
    Fields,
    UploadFile,
} from './types';

/**
 * Returns all uploaded files, in the order they were sent.
 *
 * The first call reads the whole body and stores the files; later calls and
 * the other `use` helpers share the result.
 *
 * @param event - The routup event.
 */
export async function useRequestFiles(event: IAppEvent): Promise<UploadFile[]> {
    const { files } = await useUploadState(event).form(event);

    return files;
}

/**
 * Returns the first uploaded file of a form field, `undefined` without one.
 *
 * @param event - The routup event.
 * @param field - Name of the form field.
 */
export async function useRequestFile(
    event: IAppEvent,
    field: string,
): Promise<UploadFile | undefined> {
    const files = await useRequestFiles(event);

    return files.find((file) => file.field === field);
}

/**
 * Returns the form fields that are not files. A repeated name has an array of
 * its values.
 *
 * @param event - The routup event.
 */
export async function useRequestFields(event: IAppEvent): Promise<Fields> {
    const { fields } = await useUploadState(event).form(event);

    return fields;
}

/**
 * Iterates over the files and fields of the body in the order they were sent, without
 * storing files: the body is read as fast as the file streams are consumed.
 *
 * Read a file before the next chunk is requested. An unread rest is dropped.
 * Needs the `upload()` plugin, which ends the upload after the handler.
 *
 * @param event - The routup event.
 */
export function readRequestChunks(event: IAppEvent): AsyncGenerator<Chunk, void, undefined> {
    return useUploadState(event).openChunks(event)[Symbol.asyncIterator]();
}
