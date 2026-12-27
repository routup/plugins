import { randomUUID } from 'node:crypto';
import { App, createError, defineCoreHandler } from 'routup';
import { readRequestChunks, upload } from '@routup/upload';

const STORAGE_URL = process.env.STORAGE_URL ?? 'http://localhost:9000/uploads';

export const app = new App();

app.use(upload({ limits: { fileSize: '1gb', totalSize: '2gb' } }));

app.post('/documents', defineCoreHandler(async (event) => {
    const keys: string[] = [];

    for await (const chunk of readRequestChunks(event)) {
        if (chunk.type === 'field') {
            continue;
        }

        const key = randomUUID();
        const response = await fetch(`${STORAGE_URL}/${key}`, {
            method: 'PUT',
            headers: { 'content-type': 'application/octet-stream' },
            body: chunk.stream(),
            // required for a body that is a stream
            duplex: 'half',
        });

        if (!response.ok) {
            throw createError({ statusCode: 502, message: 'the storage refused the file' });
        }

        keys.push(key);
    }

    return keys;
}));
