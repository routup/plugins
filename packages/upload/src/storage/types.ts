import type { FileChunk, UploadFile } from '../types';

export interface IFileStorage {
    save(chunk: FileChunk): Promise<UploadFile>;

    /**
     * Removes everything that was saved. Never rejects.
     */
    cleanup(): Promise<void>;
}
