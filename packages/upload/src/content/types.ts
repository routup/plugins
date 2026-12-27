import type { FileContent } from '../types';

export type FileInfo = Pick<FileContent, 'field' | 'fileName' | 'mimeType'>;
