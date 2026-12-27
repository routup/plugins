import type { Fields, UploadFile } from '../types';

export type Form = {
    files: UploadFile[];
    fields: Fields;
};
