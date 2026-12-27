import { App, createError, defineCoreHandler } from 'routup';
import { readRequestParts, upload } from '@routup/upload';

export const app = new App();

app.use(upload());

app.post('/compress', defineCoreHandler(async (event) => {
    // next(), not a loop: leaving a loop ends the upload
    const { value: part } = await readRequestParts(event).next();

    if (part?.type !== 'file') {
        throw createError({ statusCode: 400, message: 'the first part must be a file' });
    }

    event.response.headers.set('content-type', 'application/gzip');

    return part.stream().pipeThrough(new CompressionStream('gzip'));
}));
