<div align="center">

<img src="./assets/logo.svg" alt="@routup/upload logo: a file rising out of a tray" width="128" height="128" />

<h1>@routup/upload</h1>

</div>

[![npm version](https://img.shields.io/npm/v/@routup/upload)](https://www.npmjs.com/package/@routup/upload)
[![CI](https://github.com/routup/plugins/actions/workflows/main.yml/badge.svg)](https://github.com/routup/plugins/actions/workflows/main.yml)
[![Coverage](https://codecov.io/gh/routup/plugins/branch/master/graph/badge.svg)](https://codecov.io/gh/routup/plugins)
[![Known Vulnerabilities](https://snyk.io/test/github/routup/plugins/badge.svg)](https://snyk.io/test/github/routup/plugins)

**Receive multipart/form-data file uploads in a routup app: streamed, in memory or in temporary files, with safe limits.**

You pipe a file straight to its destination or get it complete; limits, aborted clients and temporary files are taken care of.

[Docs](https://plugins.routup.dev/upload/) · [Configuration](https://plugins.routup.dev/upload/configuration) · [Helpers](https://plugins.routup.dev/upload/helpers) · [Recipes](https://plugins.routup.dev/upload/recipes)

---

## Why @routup/upload?

`await event.request.formData()` reads the whole upload into memory, whatever its size. Wiring a multipart parser to the request yourself means bridging web and Node.js streams, and handling the client that aborts, the storage that fails halfway and the file nobody reads, each of which can hang the request.

| Concern | Without it | With @routup/upload |
|---------|------------|---------------------|
| Large files | `formData()` buffers everything | `readRequestChunks(event)` streams each file; the body is read only as fast as you write it |
| Limits | Count files, fields and bytes yourself | Finite defaults for file, field and total size and for the number of files and fields; 413 when exceeded |
| Complete files | Collect chunks, name and remove temporary files | `useRequestFiles(event)` keeps them in memory, or with `storage: 'disk'` in private files removed after the request |
| Broken uploads | A truncated body or an aborted client leaves a pending promise or an uncaught stream error | The open file stream and the helper fail with one error, 400 |
| File names | `../../etc/passwd` reaches your path | Directories are removed from `fileName`, and it is never used on disk |

To pipe files into a disk, an object storage or another service, start with [Stream to the Destination](https://plugins.routup.dev/upload/#stream-to-the-destination).

## Installation

```bash
npm install @routup/upload
```

ESM only, Node.js >=24. Peer dependency: `routup@^6.7.0`.

## Quick Start

```typescript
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
```

The sample exports the app; [serve it](https://routup.dev/guide/quickstart) from your entry file. `upload()` returns a plugin: register it with `app.use()` before the routes that receive files.

## Documentation

The full reference lives on [plugins.routup.dev](https://plugins.routup.dev/upload/):

- [Overview](https://plugins.routup.dev/upload/): streaming, temporary files, untrusted input and the error responses
- [Configuration](https://plugins.routup.dev/upload/configuration): the limits, the storage and the temporary directory
- [Helpers](https://plugins.routup.dev/upload/helpers): `readRequestChunks()`, `useRequestFiles()`, `useRequestFile()`, `useRequestFields()` and the types
- [Recipes](https://plugins.routup.dev/upload/recipes): forward to another service, stream into the response, keep files on disk, a limit per path

## License

Made with 💚

Published under [MIT License](https://github.com/routup/plugins/blob/master/LICENSE).
