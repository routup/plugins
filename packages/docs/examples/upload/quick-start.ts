import { App, createError, defineCoreHandler } from 'routup';
import { upload, useRequestFields, useRequestFile } from '@routup/upload';

export const app = new App();

// up to 10 files of 10 MB, 20 MB per request, kept in memory
app.use(upload());

app.post('/avatars', defineCoreHandler(async (event) => {
    const file = await useRequestFile(event, 'avatar');

    if (!file) {
        throw createError({ statusCode: 400, message: 'the avatar is missing' });
    }

    const { user } = await useRequestFields(event);
    const bytes = await file.bytes();

    return {
        user,
        name: file.fileName,
        size: bytes.byteLength,
    };
}));
