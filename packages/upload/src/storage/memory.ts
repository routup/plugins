import type { FileChunk, UploadFile } from '../types';
import { MemoryFile } from './memory-file';
import type { IFileStorage } from './types';

export class MemoryStorage implements IFileStorage {
    async save(chunk: FileChunk): Promise<UploadFile> {
        return new MemoryFile(chunk, await chunk.bytes());
    }

    async cleanup(): Promise<void> {
        // garbage collected with the event
    }
}
