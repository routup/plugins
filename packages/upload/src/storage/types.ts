import type { FilePart, UploadFile } from '../types';

export interface IFileStorage {
    save(part: FilePart): Promise<UploadFile>;

    /**
     * Removes everything that was saved. Never rejects.
     */
    cleanup(): Promise<void>;
}
