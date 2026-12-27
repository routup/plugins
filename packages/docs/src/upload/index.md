---
title: Upload
description: Receive multipart/form-data file uploads as streams, in memory or in temporary files, with safe limits.
relatedPlugins: [body]
plugin:
    package: '@routup/upload'
    summary: 'Receive file uploads, streamed or buffered.'
    group: 'Request & response'
    order: 5
---

# @routup/upload

Receives the files and fields of a `multipart/form-data` request, such as an HTML form with a file input. A file can be piped straight to its destination while it arrives, or collected for you in memory or in temporary files. Every request is held to size and count limits, which are on by default. The parsing is done by [busboy](https://github.com/mscdex/busboy).

## Requirements

- Node.js 24 or later, ESM only. The package uses Node.js streams and the file system, so it does not target other runtimes such as Cloudflare Workers
- `routup` `^6.7.0` (peer dependency)

## Installation

```bash
npm install @routup/upload
```

## Quick Start

<<< @/../examples/upload/quick-start.ts

`upload()` is a plugin: register it with `app.use()` before the routes that receive files ([Plugins](https://routup.dev/guide/plugins)). The file exports the app; [serve it](https://routup.dev/guide/quickstart) from your entry file.

```bash
curl -X POST http://localhost:3000/avatars -F user=ada -F avatar=@portrait.png
# {"user":"ada","name":"portrait.png","size":48213}
```

## Stream to the Destination

For large files, `readRequestChunks()` hands you each file and field while the request is still arriving. No file is collected: the body is read only as fast as you write it to a disk, an object storage or another service, so memory use does not grow with the size of the file.

<<< @/../examples/upload/stream.ts

`chunk.readable()` is a Node.js stream for `pipeline()` and storage SDKs, `chunk.stream()` a web `ReadableStream` for `fetch()` and `Response`. The [Recipes](/upload/recipes) forward a file to another service and into the response.

## Default Behaviour

| Way to read | Files are | Use it for |
|-------------|-----------|------------|
| `readRequestChunks()` | Streamed to you one after the other | Large files, a destination that takes a stream |
| `useRequestFiles()` with `storage: 'memory'` (default) | Complete, in memory | Small files such as avatars |
| `useRequestFiles()` with `storage: 'disk'` | Complete, in temporary files that are removed after the request | Large files that must be complete before you use them |

- `upload()` only stores the options on the request. The body is read when a helper is called for the first time, and `useRequestFiles()`, `useRequestFile()` and `useRequestFields()` share that one result.
- A request is read either with `readRequestChunks()` or with the `use` helpers. Mixing them answers `500` with a message that says so.
- A file input without a selected file is skipped, but counts towards the `files` limit.
- Without the plugin the `use` helpers work with the default options. `readRequestChunks()` needs the plugin, which ends the upload when the handler is done, and answers `500` without it.

### Untrusted Input

- `fileName` and `mimeType` are what the client claims. Choose the names of stored files yourself, and check the content before you rely on its type.
- Directories in a file name are removed (`../../etc/passwd` is `passwd`) unless [`preservePath`](/upload/configuration#options) is set. The `disk` storage never uses the file name.
- A field may have any name, also `__proto__`; the object of `useRequestFields()` has no prototype.

### Temporary Files

With `storage: 'disk'`, the files of a request are in a directory of their own that only the user of the process can access (mode `0700`, files `0600`), below `directory`.

- They are removed when the handler is done, whether it answered or threw, and at once when the upload fails or the client goes away while it is read.
- To keep a file, move it: [Keep a File on Disk](/upload/recipes#keep-a-file-on-disk).
- A response made of `file.stream()` is sent completely, although the file is already removed from the directory. Call `stream()` before the handler returns: a response that opens `file.path` later finds no file.
- A process that is killed leaves its files behind. Point `directory` to a place that is emptied on restart.

### Error Responses

| Status | When |
|--------|------|
| `400` | No body, no boundary in the `content-type`, a malformed or truncated body, a part without a name, a client that aborted |
| `413` | One of the [limits](/upload/configuration#limits) is exceeded |
| `415` | A `content-type` other than `multipart/form-data`, or a compressed body |
| `500` | A temporary file could not be written, or a helper is used in a way it does not support; the message names it |

The errors are thrown from the helper, or from the file stream that is being read, so an [error handler](https://routup.dev/guide/error-handling) can answer them. After an error while the body is read, or when you leave the loop early, up to 20 MB of the remaining body are read and thrown away, so that the connection can serve the next request. When more is left, the Node.js server closes an HTTP/1 connection after the answer.

## Next Steps

- [Configuration](/upload/configuration): the limits, the storage and the temporary directory
- [Helpers](/upload/helpers): `readRequestChunks()`, `useRequestFiles()`, `useRequestFields()` and the types
- [Recipes](/upload/recipes): forward to another service, stream into the response, keep files, a limit per path
- [Body](/body/): JSON, URL-encoded, text and raw bodies
