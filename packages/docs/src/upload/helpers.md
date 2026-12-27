---
title: Upload Helpers
description: Functions and types exported by @routup/upload for reading uploaded files, fields and parts.
relatedPlugins: [body]
---

# Helpers and API

Everything `@routup/upload` exports. Each helper takes the routup event first; options are on [Configuration](/upload/configuration).

## `upload()`

Creates the plugin. It is also the default export.

```typescript
declare function upload(options?: Options): Plugin;
```

## `readRequestParts()`

Iterates over the files and fields in the order the client sent them, while the body arrives. [Stream to the Destination](/upload/#stream-to-the-destination) shows it.

```typescript
declare function readRequestParts(
    event: IAppEvent,
): AsyncGenerator<Part, void, undefined>;
```

- `upload()` must be registered before the route: it ends the upload when the handler is done.
- The body is read only while you wait for a part or read a file. Behind the Node.js server, a few 64 kB chunks are buffered on the way.
- Read a file before you request the next part, and `await` the end of it: what is left of it then is dropped, and a stream you still hold fails.
- You may leave the loop at any time, stop reading a file or destroy its stream. None of these blocks the request.
- A limit, a truncated body or an aborted request fails the open file stream and the next step of the loop with the same error.
- Fields sent after a file are not known while you read it. A client that sends metadata should put it first.
- It can be called once per request, and not together with the `use` helpers.

## `useRequestFiles()`

Returns all files, in the order they were sent; an empty array when there are none.

```typescript
declare function useRequestFiles(
    event: IAppEvent,
): Promise<UploadFile[]>;
```

The first call of a `use` helper reads the whole body and keeps the files in the configured [`storage`](/upload/configuration#options). The result is cached, also for calls made at the same time. When reading fails, every call fails with the same error.

## `useRequestFile()`

Returns the first file of a form field, or `undefined`.

```typescript
declare function useRequestFile(
    event: IAppEvent,
    field: string,
): Promise<UploadFile | undefined>;
```

## `useRequestFields()`

Returns the fields that are not files. A name sent more than once has an array of its values; bracket names such as `user[name]` stay flat.

```typescript
declare function useRequestFields(
    event: IAppEvent,
): Promise<Fields>;
```

## Types

```typescript
type FileContent = {
    readonly field: string;
    readonly fileName: string;
    readonly mimeType: string;
    stream(): ReadableStream<Uint8Array<ArrayBuffer>>;
    readable(): Readable;
    bytes(): Promise<Uint8Array<ArrayBuffer>>;
    text(): Promise<string>;
};

type UploadFile = FileContent & {
    readonly size: number;
    readonly path: string | undefined;
};

type FilePart = FileContent & {
    readonly type: 'file';
};

type FieldPart = {
    readonly type: 'field';
    readonly field: string;
    readonly value: string;
};

type Part = FilePart | FieldPart;

type Fields = Record<string, string | string[]>;
```

| Type | Definition |
|------|------------|
| `FileContent` | What a complete file and a file part share. `readable()` is a Node.js stream, `stream()` a web stream; `text()` decodes UTF-8 |
| `UploadFile` | A complete file of `useRequestFiles()`; its content can be read any number of times. `path` is only set with the `disk` storage and is left out of its JSON |
| `FilePart` | A file of `readRequestParts()`; its content can be read once, with one of the four methods |
| `FieldPart` | A field of `readRequestParts()` |
| `Part` | `FilePart \| FieldPart`, told apart by `type` |
| `Fields` | The result of `useRequestFields()` |
| `Options` | The options of `upload()` ([Options](/upload/configuration#options)) |
| `Limits` | The `limits` option ([`limits`](/upload/configuration#limits)) |
| `Storage` | `'memory' \| 'disk'`, the `storage` option |
