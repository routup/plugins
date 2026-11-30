import { describe, expect, it } from 'vitest';
import {
    App,
    defineCoreHandler,
} from 'routup';
import {
    body,
    readRequestBody,
    readRequestBodyBytes,
    readRequestBodyText,
    setRequestBody,
} from '../../src';

function createTestRequest(url: string, options?: RequestInit): Request {
    const fullUrl = url.startsWith('http') ? url : `http://localhost${url}`;

    return new Request(fullUrl, options);
}

describe('src/**', () => {
    it('should handle application/json', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => await readRequestBody(event)));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ foo: 'bar' });
    });

    it('should handle application/x-www-form-urlencoded', async () => {
        const router = new App();

        router.use(body({ urlEncoded: true }));

        router.post('/', defineCoreHandler(async (event) => await readRequestBody(event)));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/x-www-form-urlencoded' },
            body: 'foo=bar',
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ foo: 'bar' });
    });

    it('should handle raw to bytes', async () => {
        const router = new App();

        router.use(body({ raw: true }));

        router.post('/', defineCoreHandler(async (event) => {
            const bytes = await readRequestBodyBytes(event);

            return bytes instanceof Uint8Array;
        }));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/octet-stream' },
            body: 'foo',
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual(true);
    });

    it('should handle text/html to text', async () => {
        const router = new App();

        router.use(body({ text: { type: 'text/html' } }));

        router.post('/', defineCoreHandler(
            async (event) => await readRequestBodyText(event),
        ));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'text/html' },
            body: '<div>foo</div>',
        }));

        expect(response.status).toEqual(200);
        expect(await response.text()).toEqual('<div>foo</div>');
    });

    it('should parse application/json & application/x-www-form-urlencoded', async () => {
        const router = new App();

        router.use(body({
            json: true,
            urlEncoded: true,
        }));

        router.post('/multiple', defineCoreHandler(async (event) => await readRequestBody(event)));

        let response = await router.fetch(createTestRequest('/multiple', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ foo: 'bar' });

        response = await router.fetch(createTestRequest('/multiple', {
            method: 'POST',
            headers: { 'content-type': 'application/x-www-form-urlencoded' },
            body: 'foo=bar',
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ foo: 'bar' });
    });

    it('should parse a body without a content-type with an empty type list', async () => {
        const router = new App();

        router.use(body({ json: { type: [] } }));

        router.post('/', defineCoreHandler(async (event) => await readRequestBody(event)));

        // A byte body gets no content-type, unlike a string body.
        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            body: new TextEncoder().encode(JSON.stringify({ foo: 'bar' })),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ foo: 'bar' });
    });

    it('should use default options (json + urlEncoded)', async () => {
        const router = new App();

        router.use(body());

        router.post('/', defineCoreHandler(async (event) => await readRequestBody(event)));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ baz: 'qux' }),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ baz: 'qux' });
    });

    it('should work without plugin (accessor-only)', async () => {
        const router = new App();

        router.post('/', defineCoreHandler(async (event) => await readRequestBody(event)));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(response.status).toEqual(200);
        // Without plugin, no options are set, so readRequestBody returns {}
        expect(await response.json()).toEqual({});
    });

    it('should cache parsed body', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => {
            const first = await readRequestBody(event);
            const second = await readRequestBody(event);

            return { same: first === second, body: first };
        }));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ same: true, body: { foo: 'bar' } });
    });

    it('should return undefined for a keyed read of a null body', async () => {
        const router = new App();

        router.use(body({ json: true }));
        router.use(defineCoreHandler((event) => {
            event.store[Symbol.for('@routup/body:ReqBody')] = null;

            return event.next();
        }));

        router.post('/', defineCoreHandler(async (event) => ({ isUndefined: await readRequestBody(event, 'foo') === undefined })));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: 'null',
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ isUndefined: true });
    });

    it('should return undefined for a keyed read of a non-object body', async () => {
        const router = new App();

        router.use(body({ json: { strict: false } }));

        router.post('/', defineCoreHandler(async (event) => ({ isUndefined: await readRequestBody(event, 'length') === undefined })));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify('foo'),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ isUndefined: true });
    });

    it('should not resolve inherited members in a keyed read', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => ({ isUndefined: await readRequestBody(event, 'constructor') === undefined })));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(await response.json()).toEqual({ isUndefined: true });
    });

    it('should return a body provided with setRequestBody without reading the stream', async () => {
        const router = new App();

        router.use(body({ json: true }));
        router.use(defineCoreHandler((event) => {
            setRequestBody(event, { foo: 'baz' });

            return event.next();
        }));

        router.post('/', defineCoreHandler(async (event) => ({
            body: await readRequestBody(event),
            foo: await readRequestBody(event, 'foo'),
            bodyUsed: event.request.bodyUsed,
        })));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({
            body: { foo: 'baz' },
            foo: 'baz',
            bodyUsed: false,
        });
    });

    it('should let setRequestBody replace an already parsed body', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => {
            await readRequestBody(event);
            setRequestBody(event, { foo: 'baz' });

            return readRequestBody(event);
        }));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(await response.json()).toEqual({ foo: 'baz' });
    });
    it('should keep a body set with setRequestBody while a read is parsing', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => {
            const pending = readRequestBody(event);

            setRequestBody(event, { foo: 'baz' });

            return {
                body: await pending,
                after: await readRequestBody(event),
            };
        }));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(await response.json()).toEqual({
            body: { foo: 'baz' },
            after: { foo: 'baz' },
        });
    });

    it('should resolve a pending keyed read from a body set with setRequestBody', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => {
            const pending = readRequestBody(event, 'foo');

            setRequestBody(event, { foo: 'baz' });

            return { key: await pending };
        }));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ foo: 'bar' }),
        }));

        expect(await response.json()).toEqual({ key: 'baz' });
    });

    it('should resolve a pending read from a body set with setRequestBody when parsing fails', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => {
            const pending = readRequestBody(event);

            setRequestBody(event, { foo: 'baz' });

            return { body: await pending };
        }));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: '{bad',
        }));

        expect(response.status).toEqual(200);
        expect(await response.json()).toEqual({ body: { foo: 'baz' } });
    });

    it('should reject a read when parsing fails without a body set with setRequestBody', async () => {
        const router = new App();

        router.use(body({ json: true }));

        router.post('/', defineCoreHandler(async (event) => readRequestBody(event)));

        const response = await router.fetch(createTestRequest('/', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: '{bad',
        }));

        expect(response.status).toEqual(400);
    });
});
