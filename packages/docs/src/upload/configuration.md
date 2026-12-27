---
title: Upload Configuration
description: Limits, storage and temporary directory of @routup/upload.
relatedPlugins: [body]
---

# Configuration

`upload(options?)` takes the `Options` type. An invalid option throws a `TypeError` when the plugin is created, not on the first upload.

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `limits` | `Limits` | see [`limits`](#limits) | What a request may contain, for every helper |
| `storage` | `'memory' \| 'disk'` | `'memory'` | Where `useRequestFiles()` and `useRequestFile()` keep the files; `readRequestChunks()` stores nothing |
| `directory` | `string` | `os.tmpdir()` | Existing directory for the temporary files of the `disk` storage ([Temporary Files](/upload/#temporary-files)) |
| `preservePath` | `boolean` | `false` | Keep the directories in `fileName`, for a client that uploads a folder. Such a name can contain `..`: check it before you use it |

### `limits`

A request above a limit answers `413`, and its body is not parsed any further.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `fileSize` | `number \| string` | `'10mb'` | Size of one file |
| `files` | `number` | `10` | Number of files, empty file inputs included |
| `fields` | `number` | `100` | Number of fields that are not files |
| `fieldSize` | `number \| string` | `'100kb'` | Size of one field value |
| `totalSize` | `number \| string` | `'20mb'` | Size of the whole body, with the part headers |

- A size is a number of bytes or a string with the unit `b`, `kb`, `mb` or `gb` (1024-based, case-insensitive, such as `'1.5mb'`).
- `totalSize` is checked against the `content-length` header first, then against the bytes that arrive. With the `memory` storage it bounds how much file data a request can hold in memory.
- To allow larger files, raise `totalSize` as well: a `fileSize` above `totalSize` throws a `TypeError`.
- `Infinity` turns a limit off. Do this only for clients you trust, or with `readRequestChunks()` and a check of your own.

## Options per Path

Each `upload()` stores its options on the request, and the last one to run before the first helper wins. A second `upload()` mounted under a path changes the limits for the routes below it: [A Limit per Path](/upload/recipes#a-limit-per-path).
