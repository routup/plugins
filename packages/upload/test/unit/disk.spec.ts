import {
    chmod,
    mkdtemp,
    readFile,
    readdir,
    rename,
    rm,
    stat,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import type { IAppEvent } from 'routup';
import { App, createError, defineCoreHandler } from 'routup';
import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
} from 'vitest';
import type { Options, UploadFile } from '../../src';
import {
    upload,
    useRequestFields,
    useRequestFile,
    useRequestFiles,
} from '../../src';
import {
    create,
    multipart,
    partHeader,
    post,
    pullBody,
    repeat,
    sleep,
} from './utils';

const FILE = {
    name: 'a',
    fileName: '../../evil.txt',
    type: 'text/plain',
    content: 'hello',
};

describe('disk storage', () => {
    let directory: string;

    beforeEach(async () => {
        directory = await mkdtemp(join(tmpdir(), 'routup-upload-spec-'));
    });

    afterEach(async () => {
        await rm(directory, { recursive: true, force: true });
    });

    function createDisk(fn: (event: IAppEvent) => unknown, options: Options = {}) {
        return create({
            ...options,
            storage: 'disk',
            directory,
        }, fn);
    }

    it('writes private files under names of its own and removes them', async () => {
        const app = createDisk(async (event) => {
            const [first, second] = await useRequestFiles(event) as [UploadFile, UploadFile];

            return {
                inside: dirname(dirname(first.path!)) === directory,
                named: /^[0-9a-f-]{36}$/.test(first.path!.slice(dirname(first.path!).length + 1)),
                distinct: first.path !== second.path,
                mode: ((await stat(first.path!)).mode & 0o777).toString(8),
                directoryMode: ((await stat(dirname(first.path!))).mode & 0o777).toString(8),
                content: await readFile(first.path!, 'utf8'),
                size: first.size,
                text: await first.text(),
                stream: await new Response(first.stream()).text(),
                fields: await useRequestFields(event),
                json: JSON.parse(JSON.stringify(first)),
            };
        });

        const response = await app.fetch(post(multipart(FILE, FILE, { name: 'b', content: 'x' })));

        expect(await response.json()).toEqual({
            inside: true,
            named: true,
            distinct: true,
            mode: '600',
            directoryMode: '700',
            content: 'hello',
            size: 5,
            text: 'hello',
            stream: 'hello',
            fields: { b: 'x' },
            // no path
            json: {
                field: 'a',
                fileName: 'evil.txt',
                mimeType: 'text/plain',
                size: 5,
            },
        });
        expect(await readdir(directory)).toEqual([]);
    });

    it('writes nothing for a form without files', async () => {
        let entries: string[] | undefined;
        const app = createDisk(async (event) => {
            await useRequestFields(event);
            entries = await readdir(directory);

            return 'ok';
        });

        await app.fetch(post(multipart({ name: 'b', content: 'x' })));

        expect(entries).toEqual([]);
    });

    it('removes the files when the handler throws', async () => {
        let entries: string[] | undefined;
        const app = createDisk(async (event) => {
            await useRequestFiles(event);
            entries = await readdir(directory);

            throw createError({ statusCode: 422, message: 'refused' });
        });

        expect((await app.fetch(post(multipart(FILE)))).status).toBe(422);
        expect(entries).toHaveLength(1);
        expect(await readdir(directory)).toEqual([]);
    });

    it.each([
        ['a limit is exceeded', () => multipart(FILE, { ...FILE, content: 'x'.repeat(100) }), 413],
        ['the body is truncated', () => multipart(FILE, FILE).subarray(0, -60), 400],
        ['the body fails', () => pullBody([
            partHeader(FILE),
            ...repeat(3, 10),
            new Error('aborted'),
        ]).body, 400],
    ])('removes the files at once when %s', async (_, body, expected) => {
        let entries: string[] | undefined;
        const app = createDisk(async (event) => {
            try {
                return (await useRequestFiles(event)).length;
            } catch (e) {
                entries = await readdir(directory);

                throw e;
            }
        }, { limits: { fileSize: 50 } });

        expect((await app.fetch(post(body()))).status).toBe(expected);
        expect(entries).toEqual([]);
        expect(await readdir(directory)).toEqual([]);
    });

    it('stops and cleans up an upload the handler did not wait for', async () => {
        const app = createDisk(async (event) => {
            useRequestFiles(event).catch(() => {});

            while ((await readdir(directory)).length === 0) {
                await sleep(1);
            }

            return 'ok';
        });
        const { body } = pullBody([partHeader(FILE), ...repeat(10_000, 10)]);

        expect((await app.fetch(post(body))).status).toBe(200);
        expect(await readdir(directory)).toEqual([]);
    });

    it('keeps a file the handler moved', async () => {
        const target = join(directory, 'kept.txt');
        const app = createDisk(async (event) => {
            const file = await useRequestFile(event, 'a');

            await rename(file!.path!, target);

            return 'ok';
        });

        expect((await app.fetch(post(multipart(FILE)))).status).toBe(200);
        expect(await readdir(directory)).toEqual(['kept.txt']);
        expect(await readFile(target, 'utf8')).toBe('hello');
    });

    it('serves a response that streams a removed file', async () => {
        const app = createDisk(async (event) => (await useRequestFile(event, 'a'))!.stream(), { limits: { fileSize: '10mb' } });
        const response = await app.fetch(post(multipart({ ...FILE, content: new Uint8Array(5_000_000) })));

        expect(await readdir(directory)).toEqual([]);
        expect((await response.arrayBuffer()).byteLength).toBe(5_000_000);
    });

    it('does not tell the path when a file is read after the request', async () => {
        let file: UploadFile | undefined;
        const app = createDisk(async (event) => {
            file = await useRequestFile(event, 'a');

            return 'ok';
        });

        await app.fetch(post(multipart(FILE)));

        await expect(file!.text()).rejects.toMatchObject({ status: 500, message: 'The uploaded file is no longer available.' });
        await expect(new Response(file!.stream()).text()).rejects.toMatchObject({ status: 500, message: 'The uploaded file is no longer available.' });
        await expect(file!.readable().toArray()).rejects.toMatchObject({ status: 500, message: 'The uploaded file is no longer available.' });
    });

    it('does not tell the path when a file cannot be stored', async () => {
        const app = createDisk(async (event) => useRequestFiles(event));

        await rm(directory, { recursive: true });

        const response = await app.fetch(post(multipart(FILE)));

        expect(response.status).toBe(500);
        expect(await response.text()).toBe('The uploaded file could not be stored.');
    });

    it.skipIf(process.platform === 'win32' || process.getuid?.() === 0)('answers and warns when the cleanup fails', async () => {
        const warnings: string[] = [];
        const listener = (e: Error) => {
            warnings.push(e.message);
        };

        process.on('warning', listener);

        try {
            const app = createDisk(async (event) => {
                await useRequestFiles(event);
                await chmod(directory, 0o500);

                return 'ok';
            });

            expect((await app.fetch(post(multipart(FILE)))).status).toBe(200);
            await sleep(10);
        } finally {
            process.off('warning', listener);
            await chmod(directory, 0o700);
        }

        expect(warnings).toEqual([expect.stringContaining('could not remove temporary files')]);
    });

    it('keeps the files for the outer registration of a nested one', async () => {
        let text: string | undefined;
        const app = new App();

        app.use(upload({ limits: { files: 0 } }));
        app.use(defineCoreHandler(async (event) => {
            const response = await event.next();

            text = await (await useRequestFile(event, 'a'))?.text();

            return response;
        }));
        app.use(upload({ storage: 'disk', directory }));
        app.post('/', defineCoreHandler(async (event) => (await useRequestFiles(event)).length));

        expect((await app.fetch(post(multipart(FILE)))).status).toBe(200);
        expect(text).toBe('hello');
        expect(await readdir(directory)).toEqual([]);
    });

    it('refuses a first read after the plugin is done', async () => {
        const app = new App();

        app.use(defineCoreHandler(async (event) => {
            await event.next();

            return (await useRequestFiles(event)).length;
        }));
        app.use(upload({ storage: 'disk', directory }));
        app.post('/', defineCoreHandler(() => 'ok'));

        const response = await app.fetch(post(multipart(FILE)));

        expect(response.status).toBe(500);
        expect(await response.text()).toContain('before the upload() plugin is done');
    });
});
