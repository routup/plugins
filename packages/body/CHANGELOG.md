# Change Log

## [4.4.2](https://github.com/routup/plugins/compare/body-v4.4.1...body-v4.4.2) (2026-12-27)


### Bug Fixes

* close the connection when too much of a refused body is left ([#915](https://github.com/routup/plugins/issues/915)) ([2aa8a40](https://github.com/routup/plugins/commit/2aa8a40d9a3bd25a07dd6e968b48ba36c9815dbf)), closes [#914](https://github.com/routup/plugins/issues/914)

## [4.4.1](https://github.com/routup/plugins/compare/body-v4.4.0...body-v4.4.1) (2026-12-27)


### Bug Fixes

* **body:** keep the connection usable after a body over the limit ([#913](https://github.com/routup/plugins/issues/913)) ([c31673c](https://github.com/routup/plugins/commit/c31673c39681f41ea8299f33b0c79a02bea13229))

## [4.4.0](https://github.com/routup/plugins/compare/body-v4.3.0...body-v4.4.0) (2026-11-30)


### Features

* adopt routup 6.6.0 and 6.7.0 request helpers ([#893](https://github.com/routup/plugins/issues/893)) ([546c3f6](https://github.com/routup/plugins/commit/546c3f61ffd3be4f0ae36a84e72bf671826b770d)), closes [#890](https://github.com/routup/plugins/issues/890)

## [4.3.0](https://github.com/routup/plugins/compare/body-v4.2.0...body-v4.3.0) (2026-11-25)


### Features

* fix bodiless DConsumes requests and adopt routup 6.5.0 features ([#889](https://github.com/routup/plugins/issues/889)) ([c836f8d](https://github.com/routup/plugins/commit/c836f8d14eca558d65306bb730dd2a1609540b70))

## [4.2.0](https://github.com/routup/plugins/compare/body-v4.1.0...body-v4.2.0) (2026-11-22)


### Features

* adopt routup 6.5.0 ([#884](https://github.com/routup/plugins/issues/884)) ([1553a5e](https://github.com/routup/plugins/commit/1553a5eebc26a0fbdc9358aa48ffd264f4de2a69))

## [4.1.0](https://github.com/routup/plugins/compare/body-v4.0.1...body-v4.1.0) (2026-11-15)


### Features

* **decorators:** add DStatus, DProduces and DReturns, export setRequestBody ([#859](https://github.com/routup/plugins/issues/859)) ([72560e5](https://github.com/routup/plugins/commit/72560e58d5ce596c940092fc829df4816f4927e0)), closes [#855](https://github.com/routup/plugins/issues/855)


### Bug Fixes

* require routup ^6.3.0 and node &gt;=24 ([e3339a1](https://github.com/routup/plugins/commit/e3339a107396829e9cb32040d9b4367dd1be8b5f))
* ship README logo in package assets ([76aae10](https://github.com/routup/plugins/commit/76aae10d8636b92665e10ab84f3604343320754d))

## [4.0.1](https://github.com/routup/plugins/compare/body-v4.0.0...body-v4.0.1) (2026-11-08)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 16 updates ([#851](https://github.com/routup/plugins/issues/851)) ([135bf8f](https://github.com/routup/plugins/commit/135bf8f14141992d7624654aa04fed7bdac70005))

## [4.0.0](https://github.com/routup/plugins/compare/body-v3.2.0...body-v4.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* plugins now require routup ^6.0.0. v5 is no longer supported.
* requires routup ^6.0.0-beta.0. Public APIs that previously typed against `Router` / `IRouter` (e.g. decorators `mountController(router: IRouter, ...)`) now type against `App` / `IApp`.

### Features

* migrate plugins to routup v6.0.0-beta.0 ([b1cbc45](https://github.com/routup/plugins/commit/b1cbc45673b38d27ab489f08efff46f90e81a17c))
* pin to routup ^6.0.0 GA and drop App.clone() usage ([1042d71](https://github.com/routup/plugins/commit/1042d7194c21e3a6d155804038245e4c7f62d0c1))

## [3.2.0](https://github.com/routup/plugins/compare/body-v3.1.0...body-v3.2.0) (2026-05-12)


### Features

* **decorators:** support array of paths in @DController ([#801](https://github.com/routup/plugins/issues/801)) ([a45df32](https://github.com/routup/plugins/commit/a45df32e75512a1ef79b93a78cdd0b6fbf6505ba))

## [3.1.0](https://github.com/routup/plugins/compare/body-v3.0.0...body-v3.1.0) (2026-05-06)


### Features

* **logger:** release @routup/logger ([49c3cea](https://github.com/routup/plugins/commit/49c3cea36d93c0339a8a847a60ee35c6712bb3d2))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#788](https://github.com/routup/plugins/issues/788)) ([fab6c09](https://github.com/routup/plugins/commit/fab6c09e535a8833ccb37f375c67bf6858371d0b))


### Reverts

* "feat(logger): release @routup/logger" ([7ecddbc](https://github.com/routup/plugins/commit/7ecddbc9a545abc6e26a724739053c5f8d2d75f8))

## [3.0.0](https://github.com/routup/plugins/compare/body-v2.4.3...body-v3.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* **decorators:** bump routup to ^5.0.0 and migrate preset to @trapi… ([#787](https://github.com/routup/plugins/issues/787))

### Features

* **body:** update @routup/body for routup v5 ([#761](https://github.com/routup/plugins/issues/761)) ([8e67086](https://github.com/routup/plugins/commit/8e6708674759bb0759ad1780396c8d513e20261b))
* **decorators:** bump routup to ^5.0.0 and migrate preset to [@trapi](https://github.com/trapi)… ([#787](https://github.com/routup/plugins/issues/787)) ([1f5d0f6](https://github.com/routup/plugins/commit/1f5d0f6fab61ea50c55393d1e5c70d50281719f5))
* **i18n:** update @routup/i18n for routup v5 ([#769](https://github.com/routup/plugins/issues/769)) ([872de6f](https://github.com/routup/plugins/commit/872de6fbdf7da268bb77d841d70e4192586c7766))
* modernize monorepo ([a5965ba](https://github.com/routup/plugins/commit/a5965baa51025e34e4a8bca52825b638392263cc))

## [2.4.3](https://github.com/routup/plugins/compare/body-v2.4.2...body-v2.4.3) (2025-11-26)


### Bug Fixes

* body-parser middlewares import ([c3f26be](https://github.com/routup/plugins/commit/c3f26be88c181e7d46ac4dd5b5b61973515358f8))
* **deps:** bump the minorandpatch group across 1 directory with 11 updates ([#709](https://github.com/routup/plugins/issues/709)) ([3611994](https://github.com/routup/plugins/commit/361199428ec05ccea05f5a4da5e0615e5d933bdf))

## [2.4.2](https://github.com/routup/plugins/compare/body-v2.4.1...body-v2.4.2) (2025-06-25)


### Bug Fixes

* **deps:** bump the minorandpatch group with 17 updates ([#699](https://github.com/routup/plugins/issues/699)) ([a2c0464](https://github.com/routup/plugins/commit/a2c046409faa89f3611f10b59369770c8ac6209f))

## [2.4.1](https://github.com/routup/plugins/compare/body-v2.4.0...body-v2.4.1) (2024-09-15)


### Bug Fixes

* **deps:** bump body-parser to v2.x ([9cd06b0](https://github.com/routup/plugins/commit/9cd06b0633aa369ce09646dfcda77ab442dbdf0c))

## [2.4.0](https://github.com/routup/plugins/compare/body-v2.3.0...body-v2.4.0) (2024-06-29)


### Features

* bump routup from 3.3.0 to 4.0.0 ([#492](https://github.com/routup/plugins/issues/492)) ([80abffb](https://github.com/routup/plugins/commit/80abffb9aeb2a55bcc54e9b8a0598527fc7e6d02))

## 2.3.0

### Minor Changes

- [`86a9719`](https://github.com/routup/plugins/commit/86a9719618349eee2fdcfbdb9a8ba30f37ad3a6a) Thanks [@tada5hi](https://github.com/tada5hi)! - bump

## 2.2.0

### Minor Changes

- [`f1a6674`](https://github.com/routup/plugins/commit/f1a667403b032770bf2fe726ad85b3921d818245) Thanks [@tada5hi](https://github.com/tada5hi)! - bump minor version

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.1.0](https://github.com/routup/plugins/compare/@routup/body@2.0.0...@routup/body@2.1.0) (2023-10-22)

### Bug Fixes

- **deps:** bump @types/body-parser from 1.19.3 to 1.19.4 ([#163](https://github.com/routup/plugins/issues/163)) ([3788332](https://github.com/routup/plugins/commit/37883329e56ffcc21b724240891dbab7a912fe84))

### Features

- bump routup to v3.1.0 ([a9f991b](https://github.com/routup/plugins/commit/a9f991b6a404e3b485d171fca21b7f3cf7e63ff5))

# 2.0.0 (2023-10-04)

**Note:** Version bump only for package @routup/body

# 2.0.0-alpha.3 (2023-10-04)

**Note:** Version bump only for package @routup/body

# 2.0.0-alpha.2 (2023-10-04)

**Note:** Version bump only for package @routup/body

# 2.0.0-alpha.1 (2023-10-04)

**Note:** Version bump only for package @routup/body

# [2.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/body@1.0.3...@routup/body@2.0.0-alpha.0) (2023-09-30)

### Bug Fixes

- **deps:** bump @types/body-parser from 1.19.2 to 1.19.3 ([#142](https://github.com/routup/plugins/issues/142)) ([e514024](https://github.com/routup/plugins/commit/e5140245c316cccbb533e7aa7d528997fb9b9525))

### Features

- define & export plugin ([948cb96](https://github.com/routup/plugins/commit/948cb96621f5177aa4ac6db7f45292f5a38bac6d))
- modified packages for v3 compatibility ([2d1b17a](https://github.com/routup/plugins/commit/2d1b17aed26b5b0951086813716feccf9739a93e))
- move global helpers to the respective plugin ([2f50438](https://github.com/routup/plugins/commit/2f50438cea7a1e9d6d1573f5d21b9cf53361ee7c))

### BREAKING CHANGES

- packages not compatible to v1 and v2 anymore

## [1.0.3](https://github.com/routup/plugins/compare/@routup/body@1.0.2...@routup/body@1.0.3) (2023-09-14)

### Bug Fixes

- peer-dependency reference ([a73612e](https://github.com/routup/plugins/commit/a73612efb9de1aade5b2f126a8951a5e96dca17e))

## [1.0.2](https://github.com/routup/plugins/compare/@routup/body@1.0.1...@routup/body@1.0.2) (2023-09-14)

### Bug Fixes

- **deps:** bump routup to v2.x ([b3be227](https://github.com/routup/plugins/commit/b3be227595d589153162d5f6dd7efb7a548675d0))

## [1.0.1](https://github.com/routup/plugins/compare/@routup/body@1.0.0...@routup/body@1.0.1) (2023-05-29)

### Bug Fixes

- **deps:** bump smob from 1.0.0 to 1.4.0 ([#22](https://github.com/routup/plugins/issues/22)) ([81800ef](https://github.com/routup/plugins/commit/81800ef603037c43eab98be1bc469d03f4609e9b))

# [1.0.0](https://github.com/routup/plugins/compare/@routup/body@1.0.0-alpha.0...@routup/body@1.0.0) (2023-05-15)

### Bug Fixes

- **deps:** bump routup to v1.0.0 ([5be242d](https://github.com/routup/plugins/commit/5be242d357918ca994b29236e285ea584a7a6ec8))

# [1.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/body@0.7.4...@routup/body@1.0.0-alpha.0) (2023-05-15)

### Bug Fixes

- bump routup + adjusted README.md of cookie, query and body plugin ([c2042c5](https://github.com/routup/plugins/commit/c2042c56e0ab64925a400e1b65177882d109f2c0))
- change dependency from core to routup package ([b3f203a](https://github.com/routup/plugins/commit/b3f203ac1a07190db6913620e620d8b930681e74))
- **deps,peer-deps:** bump routup dependencies ([f94914d](https://github.com/routup/plugins/commit/f94914d6926de73bed00c670e9447091e4144f35))

## [0.7.4](https://github.com/Tada5hi/routup/compare/@routup/body@0.7.3...@routup/body@0.7.4) (2023-05-11)

### Bug Fixes

- **deps:** bump smob from 0.1.0 to 1.0.0 ([#198](https://github.com/Tada5hi/routup/issues/198)) ([9a5ca76](https://github.com/Tada5hi/routup/commit/9a5ca760e917ebd94a6e5025b0fc9edb635346c5))

## [0.7.3](https://github.com/Tada5hi/routup/compare/@routup/body@0.7.2...@routup/body@0.7.3) (2023-03-13)

### Bug Fixes

- **deps:** bump body-parser from 1.20.1 to 1.20.2 ([#158](https://github.com/Tada5hi/routup/issues/158)) ([c23a434](https://github.com/Tada5hi/routup/commit/c23a434e75b6cf23ac94b80f05a41569f759ba65))

## [0.7.2](https://github.com/Tada5hi/routup/compare/@routup/body@0.7.1...@routup/body@0.7.2) (2023-03-01)

### Bug Fixes

- **deps:** bump peer-dependencies ([f353d3e](https://github.com/Tada5hi/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))

## [0.7.1](https://github.com/Tada5hi/routup/compare/@routup/body@0.7.0...@routup/body@0.7.1) (2023-02-18)

### Bug Fixes

- **deps:** bump smob from 0.0.7 to 0.1.0 ([#120](https://github.com/Tada5hi/routup/issues/120)) ([5a83923](https://github.com/Tada5hi/routup/commit/5a839236ac72232cf1bf0ba693f8d193830876e4))

# [0.7.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.6.0...@routup/body@0.7.0) (2023-01-24)

### Features

- use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/Tada5hi/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))

# [0.6.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.5.0...@routup/body@0.6.0) (2023-01-16)

### Features

- replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/Tada5hi/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))

# [0.5.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.4.0...@routup/body@0.5.0) (2023-01-16)

### Bug Fixes

- **deps:** bump smob from 0.0.6 to 0.0.7 ([ced5d39](https://github.com/Tada5hi/routup/commit/ced5d396edb9a242b037b895775e586ce946b134))

### Features

- create cjs & esm bundle ([5c13568](https://github.com/Tada5hi/routup/commit/5c135687d9dc6e7c38905d8e742029064454ab43))

# [0.4.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.8...@routup/body@0.4.0) (2023-01-08)

### Features

- bump version ([4d3fce2](https://github.com/Tada5hi/routup/commit/4d3fce2941ce56fa86dc789b81021fffb4a5424c))

## [0.3.8](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.7...@routup/body@0.3.8) (2023-01-05)

**Note:** Version bump only for package @routup/body

## [0.3.7](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.6...@routup/body@0.3.7) (2022-12-21)

**Note:** Version bump only for package @routup/body

## [0.3.6](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.5...@routup/body@0.3.6) (2022-12-20)

**Note:** Version bump only for package @routup/body

## [0.3.5](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.4...@routup/body@0.3.5) (2022-12-20)

**Note:** Version bump only for package @routup/body

## [0.3.4](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.3...@routup/body@0.3.4) (2022-12-09)

**Note:** Version bump only for package @routup/body

## [0.3.3](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.2...@routup/body@0.3.3) (2022-12-04)

**Note:** Version bump only for package @routup/body

## [0.3.2](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.1...@routup/body@0.3.2) (2022-11-26)

**Note:** Version bump only for package @routup/body

## [0.3.1](https://github.com/Tada5hi/routup/compare/@routup/body@0.3.0...@routup/body@0.3.1) (2022-11-21)

**Note:** Version bump only for package @routup/body

# [0.3.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.5...@routup/body@0.3.0) (2022-11-21)

### Features

- new decorator(s) package/plugin ([511524c](https://github.com/Tada5hi/routup/commit/511524c854f5cdb7222b4cdea2a252a57c2007d1))

## [0.2.5](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.4...@routup/body@0.2.5) (2022-11-18)

**Note:** Version bump only for package @routup/body

## [0.2.4](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.3...@routup/body@0.2.4) (2022-11-17)

### Bug Fixes

- add append-response-header helper ([dc0b501](https://github.com/Tada5hi/routup/commit/dc0b5016271d2e93f26ae644847b15795bc2cd00))

## [0.2.3](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.2...@routup/body@0.2.3) (2022-11-17)

**Note:** Version bump only for package @routup/body

## [0.2.2](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.1...@routup/body@0.2.2) (2022-11-15)

**Note:** Version bump only for package @routup/body

## [0.2.1](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.0...@routup/body@0.2.1) (2022-11-14)

**Note:** Version bump only for package @routup/body

# [0.2.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.2.0-alpha.0...@routup/body@0.2.0) (2022-11-14)

**Note:** Version bump only for package @routup/body

# [0.2.0-alpha.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.1.0...@routup/body@0.2.0-alpha.0) (2022-11-14)

### Features

- **body:** add expermintal decorator support ([accf1fd](https://github.com/Tada5hi/routup/commit/accf1fd518fd301705175545070c7a2a185b2b99))

# [0.1.0](https://github.com/Tada5hi/routup/compare/@routup/body@0.0.5...@routup/body@0.1.0) (2022-11-09)

### Features

- **body:** add body use & set helper ([a7017b7](https://github.com/Tada5hi/routup/commit/a7017b7118f5fe215641b0e7d6c841b5fa2b7b4f))

## [0.0.5](https://github.com/Tada5hi/routup/compare/@routup/body@0.0.4...@routup/body@0.0.5) (2022-11-09)

**Note:** Version bump only for package @routup/body

## [0.0.4](https://github.com/Tada5hi/routup/compare/@routup/body@0.0.3...@routup/body@0.0.4) (2022-11-08)

### Bug Fixes

- **body:** set @types/body-parser as dependency instead of dev ([b794926](https://github.com/Tada5hi/routup/commit/b7949263ff5cc8e613917e49592436b05e49802e))

## [0.0.3](https://github.com/Tada5hi/routup/compare/@routup/body@0.0.2...@routup/body@0.0.3) (2022-11-08)

**Note:** Version bump only for package @routup/body

## [0.0.2](https://github.com/Tada5hi/routup/compare/@routup/body@0.0.1...@routup/body@0.0.2) (2022-11-07)

**Note:** Version bump only for package @routup/body

## 0.0.1 (2022-11-07)

**Note:** Version bump only for package @routup/body
