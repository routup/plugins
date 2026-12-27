import { App, defineCoreHandler } from 'routup';
import { upload, useRequestFiles } from '@routup/upload';

const count = defineCoreHandler(async (event) => {
    const files = await useRequestFiles(event);

    return { files: files.length };
});

export const app = new App();

app.use(upload({ limits: { files: 1, fileSize: '1mb' } }));
app.use('/gallery', upload({
    limits: {
        files: 20, 
        fileSize: '5mb', 
        totalSize: '50mb', 
    }, 
}));

app.post('/avatar', count);
app.post('/gallery', count);
