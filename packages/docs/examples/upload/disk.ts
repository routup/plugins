import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { rename } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { App, defineCoreHandler } from 'routup';
import { upload, useRequestFiles } from '@routup/upload';

export const root = join(tmpdir(), 'routup-documents');

const incoming = join(root, 'incoming');

mkdirSync(incoming, { recursive: true });

export const app = new App();

app.use(upload({
    storage: 'disk',
    // on the file system of the target, so that rename() works
    directory: incoming,
    limits: { fileSize: '500mb', totalSize: '1gb' },
}));

app.post('/documents', defineCoreHandler(async (event) => {
    const files = await useRequestFiles(event);

    return Promise.all(files.map(async (file) => {
        const id = randomUUID();

        // what is not moved is removed when the request is over
        await rename(file.path!, join(root, id));

        return {
            id,
            name: file.fileName,
            size: file.size,
        };
    }));
}));
