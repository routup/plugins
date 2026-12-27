import { App, defineCoreHandler } from 'routup';
import { describe, expect, it } from 'vitest';
import uploadDefault, {
    upload,
    useRequestFields,
    useRequestFile,
    useRequestFiles,
} from '../../src';
import {
    BOUNDARY,
    create,
    multipart,
    partHeader,
    post,
    pullBody,
    repeat,
} from './utils';

async function status(app: App, request: Request) {
    const response = await app.fetch(request);

    return [response.status, await response.text()];
}

describe('buffered helpers', () => {
    it('exports the plugin as default', () => {
        expect(uploadDefault).toBe(upload);
        expect(upload().name).toBe('upload');
    });

    it('returns the files and fields of a FormData body', async () => {
        const app = create(undefined, async (event) => {
            const files = await useRequestFiles(event);
            const avatar = await useRequestFile(event, 'avatar');

            return {
                files: await Promise.all(files.map(async (file) => ({
                    ...file,
                    text: await file.text(),
                    bytes: (await file.bytes()).byteLength,
                    stream: await new Response(file.stream()).text(),
                    path: file.path ?? null,
                }))),
                avatar: avatar?.fileName,
                missing: await useRequestFile(event, 'nope') ?? null,
                fields: await useRequestFields(event),
            };
        });

        const form = new FormData();

        form.append('title', 'Holiday');
        form.append('tag', 'a');
        form.append('avatar', new File(['hello'], 'grüße.txt', { type: 'text/plain' }));
        form.append('tag', 'b');
        form.append('avatar', new File([], 'empty.bin'));

        const response = await app.fetch(post(form));

        expect(response.status).toBe(200);
        expect(await response.json()).toEqual({
            files: [
                {
                    field: 'avatar',
                    fileName: 'grüße.txt',
                    mimeType: 'text/plain',
                    size: 5,
                    text: 'hello',
                    bytes: 5,
                    stream: 'hello',
                    path: null,
                },
                {
                    field: 'avatar',
                    fileName: 'empty.bin',
                    mimeType: 'application/octet-stream',
                    size: 0,
                    text: '',
                    bytes: 0,
                    stream: '',
                    path: null,
                },
            ],
            avatar: 'grüße.txt',
            missing: null,
            fields: { title: 'Holiday', tag: ['a', 'b'] },
        });
    });

    it('works without the plugin, with the default options', async () => {
        const app = new App();

        app.post('/', defineCoreHandler(async (event) => (await useRequestFile(event, 'a'))?.text()));

        expect(await status(app, post(multipart({
            name: 'a',
            fileName: 'a.txt',
            content: 'x',
        })))).toEqual([200, 'x']);
    });

    it('parses once for concurrent calls', async () => {
        const app = create(undefined, async (event) => {
            const [first, second, fields] = await Promise.all([
                useRequestFiles(event),
                useRequestFiles(event),
                useRequestFields(event),
            ]);

            return { same: first === second && first[0] === second[0], fields };
        });

        const response = await app.fetch(post(multipart(
            {
                name: 'a',
                fileName: 'a.txt',
                content: 'x',
            },
            { name: 'b', content: 'y' },
        )));

        expect(await response.json()).toEqual({ same: true, fields: { b: 'y' } });
    });

    it('treats prototype names as plain fields', async () => {
        const app = create(undefined, async (event) => {
            const fields = await useRequestFields(event);

            return {
                keys: Object.keys(fields),
                proto: Object.getPrototypeOf(fields),
                polluted: ({} as Record<string, unknown>).polluted ?? null,
            };
        });

        const response = await app.fetch(post(multipart(
            { name: '__proto__', content: 'polluted' },
            { name: 'constructor', content: 'x' },
        )));

        expect(await response.json()).toEqual({
            keys: ['__proto__', 'constructor'],
            proto: null,
            polluted: null,
        });
    });

    it('drops the directories of a file name unless preservePath is set', async () => {
        const handler = async (event: Parameters<typeof useRequestFiles>[0]) => (await useRequestFiles(event)).map((file) => file.fileName);
        const body = multipart({
            name: 'a',
            fileName: 'src/lib/a.txt',
            content: 'x',
        });

        expect(await (await create({}, handler).fetch(post(body))).json()).toEqual(['a.txt']);
        expect(await (await create({ preservePath: true }, handler).fetch(post(body))).json()).toEqual(['src/lib/a.txt']);
    });

    it('skips a file input without a selected file', async () => {
        const app = create(undefined, async (event) => (await useRequestFiles(event)).length);

        expect(await status(app, post(multipart({
            name: 'a',
            fileName: '',
            type: 'application/octet-stream',
        })))).toEqual([200, '0']);
    });

    it('returns nothing for a form without parts', async () => {
        const app = create(undefined, async (event) => ({
            files: await useRequestFiles(event),
            fields: await useRequestFields(event),
        }));

        expect(await status(app, post(`--${BOUNDARY}--\r\n`))).toEqual([200, '{"files":[],"fields":{}}']);
    });

    it('returns bytes with a buffer of their own', async () => {
        const app = create(undefined, async (event) => {
            const file = await useRequestFile(event, 'a');

            return (await file!.bytes()).buffer.byteLength;
        });

        expect(await status(app, post(multipart({
            name: 'a',
            fileName: 'a',
            content: 'abc',
        })))).toEqual([200, '3']);
    });
});

describe('error responses', () => {
    const app = create(undefined, async (event) => (await useRequestFiles(event)).length);

    it.each([
        ['another content type', { 'content-type': 'application/json' }, 415],
        ['a compressed body', { 'content-encoding': 'gzip' }, 415],
        ['no boundary', { 'content-type': 'multipart/form-data' }, 400],
    ])('answers %s', async (_, headers, expected) => {
        expect((await status(app, post('{}', headers)))[0]).toBe(expected);
    });

    it('answers a missing body with 400', async () => {
        expect(await status(app, post(null))).toEqual([400, 'The request body is empty.']);
    });

    it.each([
        ['garbage', 'garbage'],
        ['a body cut off in a file', `${partHeader({ name: 'a', fileName: 'a' })}abc`],
        ['a body cut off in a header', `--${BOUNDARY}\r\nContent-Disp`],
        ['a body cut off before the end', `${partHeader({ name: 'a' })}abc\r\n--${BOUNDARY}\r\n`],
        ['a malformed part header', `--${BOUNDARY}\r\nContent Disposition\r\n\r\nabc\r\n--${BOUNDARY}--\r\n`],
        ['a file chunk without a name', multipart({ fileName: 'a', content: 'x' })],
        ['a field part without a name', multipart({ content: 'x' })],
        ['a field with an unknown charset', multipart({
            name: 'a',
            type: 'text/plain; charset=nope',
            content: 'x',
        })],
    ])('answers %s with 400', async (_, body) => {
        expect(await status(app, post(body))).toEqual([400, 'The multipart body is malformed or incomplete.']);
    });

    it('answers a body that fails with 400', async () => {
        const { body } = pullBody([partHeader({ name: 'a', fileName: 'a' }), 'abc', new Error('/internal/detail')]);

        expect(await status(app, post(body))).toEqual([400, 'The request body could not be read.']);
    });

    it('answers a body that was already read with 500', async () => {
        const read = create(undefined, async (event) => {
            await event.request.text();

            return (await useRequestFiles(event)).length;
        });

        expect(await status(read, post(multipart()))).toEqual([500, 'The request body has already been read.']);
    });

    it('raises no unhandled rejection when the result is not awaited', async () => {
        const unhandled: unknown[] = [];
        const listener = (e: unknown) => {
            unhandled.push(e);
        };

        process.on('unhandledRejection', listener);

        try {
            const ignoring = create(undefined, (event) => {
                useRequestFiles(event).catch(() => {});

                return 'ok';
            });

            expect(await status(ignoring, post('garbage'))).toEqual([200, 'ok']);

            await new Promise((resolve) => {
                setTimeout(resolve, 20);
            });
        } finally {
            process.off('unhandledRejection', listener);
        }

        expect(unhandled).toEqual([]);
    });
});

describe('limits', () => {
    const file = (content: string, name = 'a') => ({
        name,
        fileName: 'a',
        content,
    });

    it.each([
        ['fileSize', { fileSize: 3 }, [file('abc')], [file('abcd')], 'A file is too large.'],
        ['fieldSize', { fieldSize: '3b' }, [{ name: 'a', content: 'abc' }], [{ name: 'a', content: 'abcd' }], 'A field is too large.'],
        ['files', { files: 1 }, [file('a')], [file('a'), file('b')], 'Too many files.'],
        ['fields', { fields: 1 }, [{ name: 'a' }], [{ name: 'a' }, { name: 'b' }], 'Too many fields.'],
        ['no files', { files: 0 }, [{ name: 'a' }], [file('a')], 'Too many files.'],
    ])('answers 413 above the %s limit, not at it', async (_, limits, allowed, refused, message) => {
        const app = create({ limits }, async (event) => {
            await useRequestFiles(event);

            return 'ok';
        });

        expect(await status(app, post(multipart(...allowed)))).toEqual([200, 'ok']);
        expect(await status(app, post(multipart(...refused)))).toEqual([413, message]);
    });

    it('counts the bytes of the body for totalSize', async () => {
        const body = multipart(file('abc'));
        const limited = (totalSize: number) => create({ limits: { totalSize } }, async (event) => {
            await useRequestFiles(event);

            return 'ok';
        });

        // no content-length header on either
        expect(await status(limited(body.byteLength), post(body))).toEqual([200, 'ok']);
        expect(await status(limited(body.byteLength - 1), post(body))).toEqual([413, 'The request body is too large.']);
        // the bytes after the end of the form count, too
        expect(await status(limited(body.byteLength), post(Buffer.concat([body, Buffer.from('x')]))))
            .toEqual([413, 'The request body is too large.']);
    });

    it('refuses a content-length above totalSize without reading the body', async () => {
        const app = create({ limits: { totalSize: 10 } }, async (event) => useRequestFiles(event));
        const { body, state } = pullBody(repeat(5, 5));

        expect(await status(app, post(body, { 'content-length': '11' }))).toEqual([413, 'The request body is too large.']);
        expect(state.pulled).toBe(0);
    });

    it('stops reading an oversized body', async () => {
        const app = create({ limits: { fileSize: '1mb' } }, async (event) => useRequestFiles(event));
        const { body, state } = pullBody([
            partHeader(file('')),
            ...repeat(100, 1024 * 1024),
        ]);

        expect((await status(app, post(body)))[0]).toBe(413);

        await new Promise((resolve) => {
            setTimeout(resolve, 100);
        });

        // the discarded rest is bounded, see MAX_DISCARD_SIZE
        expect(state.cancelled).toBe(true);
        expect(state.pulled).toBeLessThanOrEqual(25);
    });
});

describe('options', () => {
    it.each([
        ['a unit', { limits: { fileSize: '10mbs' } }],
        ['a negative size', { limits: { totalSize: -1 } }],
        ['a NaN size', { limits: { fieldSize: NaN } }],
        ['a fractional count', { limits: { files: 1.5 } }],
        ['a negative count', { limits: { fields: -1 } }],
        ['a fileSize above totalSize', { limits: { fileSize: '100mb' } }],
        ['a storage', { storage: 'cloud' as 'disk' }],
        ['a directory', { storage: 'disk' as const, directory: '/does/not/exist' }],
    ])('refuses %s when the plugin is created', (_, options) => {
        expect(() => upload(options)).toThrow(TypeError);
    });

    it('accepts Infinity for every limit', async () => {
        const app = create({
            limits: {
                fileSize: Infinity,
                files: Infinity,
                fields: Infinity,
                fieldSize: Infinity,
                totalSize: Infinity,
            },
        }, async (event) => (await useRequestFile(event, 'a'))?.size);

        expect(await status(app, post(multipart({
            name: 'a',
            fileName: 'a',
            content: new Uint8Array(100),
        })))).toEqual([200, '100']);
    });

    it('lets totalSize alone go below the default fileSize', () => {
        expect(() => upload({ limits: { totalSize: 100 } })).not.toThrow();
    });
});
