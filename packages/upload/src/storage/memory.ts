import type { FilePart, UploadFile } from '../types';
import { MemoryFile } from './memory-file';
import type { IFileStorage } from './types';

export class MemoryStorage implements IFileStorage {
    async save(part: FilePart): Promise<UploadFile> {
        return new MemoryFile(part, await part.bytes());
    }

    async cleanup(): Promise<void> {
        // garbage collected with the event
    }
}
