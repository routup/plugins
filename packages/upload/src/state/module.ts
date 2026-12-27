import type { IAppEvent } from 'routup';
import { createError } from 'routup';
import { StateSymbol } from '../constants';
import { Parser } from '../parser';
import type { IFileStorage } from '../storage';
import { DiskStorage, MemoryStorage } from '../storage';
import type { Fields, UploadFile } from '../types';
import type { NormalizedOptions } from '../utils';
import { noop, normalizeOptions, onStreamEnd } from '../utils';
import type { Form } from './types';

function addField(fields: Fields, name: string, value: string): void {
    const existing = fields[name];

    if (existing === undefined) {
        fields[name] = value;
    } else if (Array.isArray(existing)) {
        existing.push(value);
    } else {
        fields[name] = [existing, value];
    }
}

/**
 * The upload of one request: which options apply, who reads the body, and
 * what has to be removed afterwards.
 */
export class UploadState {
    options: NormalizedOptions;

    #parser: Parser | undefined;

    #storage: IFileStorage | undefined;

    #form: Promise<Form> | undefined;

    #closed = false;

    /**
     * Whether the plugin calls `close()` after the handler.
     */
    readonly #managed: boolean;

    constructor(options: NormalizedOptions, managed: boolean) {
        this.options = options;
        this.#managed = managed;
    }

    /**
     * Claims the body for `readRequestChunks()`.
     */
    openChunks(event: IAppEvent): Parser {
        // A handler may return the stream of a file and never ask for the next
        // chunk: only close() ends such an upload.
        if (!this.#managed) {
            throw createError({
                statusCode: 500,
                message: 'readRequestChunks() needs the upload() plugin.',
            });
        }

        if (this.#form) {
            throw createError({
                statusCode: 500,
                message: 'readRequestChunks() cannot be combined with useRequestFiles(), useRequestFile() or useRequestFields().',
            });
        }

        if (this.#parser) {
            throw createError({
                statusCode: 500,
                message: 'readRequestChunks() can be called only once per request.',
            });
        }

        return this.#openParser(event);
    }

    /**
     * The parsed form. The promise is cached, so concurrent calls share it.
     */
    form(event: IAppEvent): Promise<Form> {
        if (!this.#form) {
            this.#form = this.#readForm(event);
        }

        return this.#form;
    }

    /**
     * Removes temporary files and ends an upload that is still being read. A
     * response that may be made of the file being received ends it when its
     * body ends: the response to send is returned.
     */
    async close(response?: Response): Promise<Response | undefined> {
        const parser = this.#parser;
        let output = response;

        this.#closed = true;

        if (parser?.streaming && response?.body) {
            output = new Response(onStreamEnd(response.body, () => parser.stop()), response);
        } else {
            parser?.stop();
        }

        await this.#form?.catch(noop);
        await this.#storage?.cleanup();

        return output;
    }

    #openParser(event: IAppEvent): Parser {
        if (this.#closed) {
            throw createError({
                statusCode: 500,
                message: 'The upload must be read before the upload() plugin is done with the request.',
            });
        }

        this.#parser = new Parser(event, this.options);

        return this.#parser;
    }

    async #readForm(event: IAppEvent): Promise<Form> {
        if (this.#parser) {
            throw createError({
                statusCode: 500,
                message: 'The request body is already read by readRequestChunks().',
            });
        }

        const parser = this.#openParser(event);
        const { storage: type, directory } = this.options;
        const storage = type === 'disk' ? new DiskStorage(directory) : new MemoryStorage();

        this.#storage = storage;

        const files: UploadFile[] = [];
        // no prototype: a field may be named `__proto__`
        const fields: Fields = Object.create(null);

        try {
            for await (const chunk of parser) {
                if (chunk.type === 'file') {
                    files.push(await storage.save(chunk));
                } else {
                    addField(fields, chunk.field, chunk.value);
                }
            }
        } catch (e) {
            await storage.cleanup();

            throw e;
        }

        return { files, fields };
    }
}

let defaults: NormalizedOptions | undefined;

/**
 * The state of the request. Without the plugin it uses the default options and
 * only reads complete forms, which leave nothing to clean up.
 */
export function useUploadState(event: IAppEvent): UploadState {
    const existing = event.store[StateSymbol] as UploadState | undefined;

    if (existing) {
        return existing;
    }

    defaults ??= normalizeOptions();

    const state = new UploadState(defaults, false);

    event.store[StateSymbol] = state;

    return state;
}
