import { App, createError, defineCoreHandler } from 'routup';
import { readRequestChunks, upload } from '@routup/upload';

export const app = new App();

app.use(upload());

app.post('/compress', defineCoreHandler(async (event) => {
    // next(), not a loop: leaving a loop ends the upload
    const { value: chunk } = await readRequestChunks(event).next();

    if (chunk?.type !== 'file') {
        throw createError({ statusCode: 400, message: 'the first chunk must be a file' });
    }

    event.response.headers.set('content-type', 'application/gzip');

    return chunk.stream().pipeThrough(new CompressionStream('gzip'));
}));
