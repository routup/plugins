import { once } from 'node:events';
import {
    mkdtemp,
    readFile,
    readdir,
    rm,
} from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import type { App } from 'routup';
import {
    afterAll,
    beforeAll,
    describe,
    expect,
    it,
    vi,
} from 'vitest';
import type { Limits } from '@routup/upload';
import { upload } from '@routup/upload';
import { app as compress } from '../../../examples/upload/compress';
import { app as limitPerPath } from '../../../examples/upload/limit-per-path';
import { app as quickStart } from '../../../examples/upload/quick-start';
import { app as stream } from '../../../examples/upload/stream';

function send(app: App, path: string, entries: [string, string | File][]) {
    const body = new FormData();

    for (const [name, value] of entries) {
        body.append(name, value as string);
    }

    return app.fetch(new Request(`http://localhost${path}`, { method: 'POST', body }));
}

const file = (content: string, name = 'a.txt') => new File([content], name);

describe('quick-start', () => {
    it('returns the file and the field', async () => {
        const response = await send(quickStart, '/avatars', [['user', 'ada'], ['avatar', file('png', 'portrait.png')]]);

        expect(await response.json()).toEqual({
            user: 'ada',
            name: 'portrait.png',
            size: 3,
        });
    });

    it('answers 400 without the file', async () => {
        expect((await send(quickStart, '/avatars', [['user', 'ada']])).status).toBe(400);
    });
});

describe('stream', () => {
    it('writes every file and skips the fields', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'routup-videos-'));

        // read by os.tmpdir() in the handler
        vi.stubEnv('TMPDIR', directory);

        try {
            const response = await send(stream, '/videos', [['title', 'x'], ['a', file('1', 'a.mp4')], ['b', file('2', 'b.mp4')]]);

            expect(await response.json()).toEqual(['a.mp4', 'b.mp4']);
            expect(await readdir(directory)).toHaveLength(2);

            const refused = await stream.fetch(new Request('http://localhost/videos', {
                method: 'POST',
                headers: { 'content-type': 'multipart/form-data; boundary=x' },
                body: '--x\r\ncontent-disposition: form-data; name="a"; filename="a"\r\n\r\ncut off',
            }));

            expect(refused.status).toBe(400);
            expect(await readdir(directory)).toHaveLength(2);
        } finally {
            vi.unstubAllEnvs();
            await rm(directory, { recursive: true, force: true });
        }
    });
});

describe('forward', () => {
    it('sends each file to the storage service', async () => {
        const stored: [string | undefined, string][] = [];
        const server = createServer(async (req, res) => {
            let content = '';

            try {
                for await (const chunk of req) {
                    content += chunk;
                }
            } catch {
                // the upload failed
                return;
            }

            stored.push([req.method, content]);
            res.end();
        });

        server.listen(0, '127.0.0.1');
        await once(server, 'listening');
        vi.stubEnv('STORAGE_URL', `http://127.0.0.1:${(server.address() as AddressInfo).port}`);

        try {
            const { app } = await import('../../../examples/upload/forward');
            const response = await send(app, '/documents', [['a', file('first')], ['b', file('second')]]);

            expect(await response.json()).toHaveLength(2);
            expect(stored).toEqual([['PUT', 'first'], ['PUT', 'second']]);

            const refused = await app.fetch(new Request('http://localhost/documents', {
                method: 'POST',
                headers: { 'content-type': 'multipart/form-data; boundary=x' },
                body: '--x\r\ncontent-disposition: form-data; name="a"; filename="a"\r\n\r\ncut off',
            }));

            expect(refused.status).toBe(400);
        } finally {
            vi.unstubAllEnvs();
            server.closeAllConnections();
            server.close();
        }
    });
});

describe('compress', () => {
    it('streams the compressed file into the response', async () => {
        const content = 'line\n'.repeat(200_000);
        const response = await send(compress, '/compress', [['file', file(content)], ['after', 'x']]);

        expect(response.headers.get('content-type')).toBe('application/gzip');
        expect(gunzipSync(await response.arrayBuffer()).toString()).toBe(content);
    });

    it('answers 400 when the first chunk is a field', async () => {
        expect((await send(compress, '/compress', [['a', 'x']])).status).toBe(400);
    });
});

describe('disk', () => {
    let disk: App;
    let root: string;
    let directory: string;

    // The sample derives its directory from os.tmpdir() on import: give it one
    // of its own, as the teardown removes it.
    beforeAll(async () => {
        directory = await mkdtemp(join(tmpdir(), 'routup-documents-'));
        vi.stubEnv('TMPDIR', directory);

        try {
            ({ app: disk, root } = await import('../../../examples/upload/disk'));
        } finally {
            vi.unstubAllEnvs();
        }
    });

    afterAll(() => rm(directory, { recursive: true, force: true }));

    it('moves the files and leaves no temporary ones', async () => {
        const response = await send(disk, '/documents', [['a', file('report', 'report.pdf')]]);
        const [document] = await response.json() as { id: string }[];

        expect(document).toMatchObject({ name: 'report.pdf', size: 6 });
        expect(await readFile(join(root, document!.id), 'utf8')).toBe('report');
        expect(await readdir(join(root, 'incoming'))).toEqual([]);
    });
});

describe('limit-per-path', () => {
    it('accepts two files only under /gallery', async () => {
        const files: [string, File][] = [['a', file('1')], ['b', file('2')]];
        const refused = await send(limitPerPath, '/avatar', files);

        expect(refused.status).toBe(413);
        expect(await refused.json()).toEqual({ status: 413, message: 'Too many files.' });
        expect(await (await send(limitPerPath, '/gallery', files)).json()).toEqual({ files: 2 });
    });
});

describe('configuration page', () => {
    it('states the default limits', async () => {
        const source = await readFile(new URL('../../../../upload/src/constants.ts', import.meta.url), 'utf8');
        const page = await readFile(new URL('../../../src/upload/configuration.md', import.meta.url), 'utf8');
        const names: (keyof Limits)[] = ['fileSize', 'files', 'fields', 'fieldSize', 'totalSize'];

        for (const name of names) {
            const value = new RegExp(`${name}: (.+),`).exec(source)![1];
            const row = page.split('\n').find((line) => line.startsWith(`| \`${name}\` `));

            expect(row).toContain(`| \`${value}\` |`);
        }
    });

    it('states that a fileSize above totalSize throws', () => {
        expect(() => upload({ limits: { fileSize: '100mb' } })).toThrow(TypeError);
    });
});
