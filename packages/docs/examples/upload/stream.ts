import { randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { App, defineCoreHandler } from 'routup';
import { readRequestChunks, upload } from '@routup/upload';

export const app = new App();

app.use(upload({ limits: { fileSize: '2gb', totalSize: '5gb' } }));

app.post('/videos', defineCoreHandler(async (event) => {
    const saved: { name: string, path: string }[] = [];

    try {
        for await (const chunk of readRequestChunks(event)) {
            if (chunk.type === 'field') {
                continue;
            }

            const path = join(tmpdir(), `${randomUUID()}.video`);

            saved.push({ name: chunk.fileName, path });
            // chunk by chunk: a slow disk slows down the client
            await pipeline(chunk.readable(), createWriteStream(path, { mode: 0o600 }));
        }
    } catch (e) {
        // a limit, a client that went away, a full disk
        await Promise.all(saved.map(({ path }) => rm(path, { force: true })));

        throw e;
    }

    return saved.map(({ name }) => name);
}));
