---
title: Upload Recipes
description: Task-oriented samples for streaming, forwarding and storing uploaded files with @routup/upload.
relatedPlugins: [body]
---

# Recipes

Writing a file to disk while it arrives is on the [Overview](/upload/#stream-to-the-destination).

## Forward to Another Service

`chunk.stream()` is a request body for `fetch()`. The file goes to the storage service while the client is still sending it, and a slow service slows down the client.

<<< @/../examples/upload/forward.ts

```bash
curl -X POST http://localhost:3000/documents -F file=@report.pdf
# ["0b0f6c0e-6d0a-4a57-9f0e-3f0c2f3a1f52"]
```

- When the client goes away or a limit is exceeded, the stream fails and with it the `fetch()`, so the service sees an incomplete request, not a complete file. `fetch()` wraps the error: rethrow its `cause` to answer with the status of the upload error.
- Files that were forwarded before the failure stay in the storage. Remove them, or let the client retry, when a request must be stored as a whole.
- A storage SDK that takes a Node.js stream gets `chunk.readable()`. The size is not known in advance: use the multipart upload of the SDK, such as `Upload` of `@aws-sdk/lib-storage` for S3.

## Stream Into the Response

A handler can return the stream of a file that is still being received, here compressed.

<<< @/../examples/upload/compress.ts

```bash
curl -X POST http://localhost:3000/compress -F file=@access.log -o access.log.gz
```

Take the chunk with `next()` and use `stream()`, not `readable()`. Leaving a `for await` loop, also with `return`, ends the upload and its streams. The chunks after the file are ignored.

The status is sent before the file is complete: when a limit is exceeded later, the response breaks off instead of answering `413`.

## Keep a File on Disk

With `storage: 'disk'` the file is complete and within the limits before the handler continues. Move the ones you keep; the others are removed when the request is over.

<<< @/../examples/upload/disk.ts

```bash
curl -X POST http://localhost:3000/documents -F file=@report.pdf
# [{"id":"5e0c0d0e-7f0b-4c43-8a52-6f1f1f0d2b11","name":"report.pdf","size":183422}]
```

`rename()` does not work across file systems, and `/tmp` often is one of its own. Set `directory` to a place next to the target, or copy the file.

## A Limit per Path

The last `upload()` that runs before the first helper decides. A second one under a path sets other limits for the routes below it.

<<< @/../examples/upload/limit-per-path.ts

Two files answer `413` (`Too many files.`) under `/avatar` and are accepted under `/gallery`.
