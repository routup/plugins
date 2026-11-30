# Change Log

## [6.3.0](https://github.com/routup/plugins/compare/assets-v6.2.0...assets-v6.3.0) (2026-11-30)


### Features

* **logger:** render unanswered error status, bump dependencies ([#895](https://github.com/routup/plugins/issues/895)) ([29a8bc3](https://github.com/routup/plugins/commit/29a8bc3e5d687b99b928ff7e9ba29b2e6241ef9a))

## [6.2.0](https://github.com/routup/plugins/compare/assets-v6.1.0...assets-v6.2.0) (2026-11-25)


### Features

* fix bodiless DConsumes requests and adopt routup 6.5.0 features ([#889](https://github.com/routup/plugins/issues/889)) ([c836f8d](https://github.com/routup/plugins/commit/c836f8d14eca558d65306bb730dd2a1609540b70))

## [6.1.0](https://github.com/routup/plugins/compare/assets-v6.0.0...assets-v6.1.0) (2026-11-22)


### Features

* adopt routup 6.5.0 ([#884](https://github.com/routup/plugins/issues/884)) ([1553a5e](https://github.com/routup/plugins/commit/1553a5eebc26a0fbdc9358aa48ffd264f4de2a69))

## [6.0.0](https://github.com/routup/plugins/compare/assets-v5.0.1...assets-v6.0.0) (2026-11-15)


### ⚠ BREAKING CHANGES

* **rate-limit-redis:** @routup/rate-limit-redis requires redis-extension ^3 (ioredis ^6, Node.js >=24). redis-extension dropped its shared default client (setClient/useClient); pass the client to the RedisStore constructor instead.

### Features

* **rate-limit-redis:** adopt redis-extension 3 and bump dependencies ([4112fa6](https://github.com/routup/plugins/commit/4112fa6a1ab0227faded0abd81eb69d9e99926a3))


### Bug Fixes

* require routup ^6.3.0 and node &gt;=24 ([e3339a1](https://github.com/routup/plugins/commit/e3339a107396829e9cb32040d9b4367dd1be8b5f))
* ship README logo in package assets ([76aae10](https://github.com/routup/plugins/commit/76aae10d8636b92665e10ab84f3604343320754d))

## [5.0.1](https://github.com/routup/plugins/compare/assets-v5.0.0...assets-v5.0.1) (2026-11-08)


### Bug Fixes

* **assets:** await directory scan and harden unscanned lookups ([#852](https://github.com/routup/plugins/issues/852)) ([8a30891](https://github.com/routup/plugins/commit/8a308916873077d12092867b36fa7311f4de7ee9))
* **deps:** bump the minorandpatch group across 1 directory with 16 updates ([#851](https://github.com/routup/plugins/issues/851)) ([135bf8f](https://github.com/routup/plugins/commit/135bf8f14141992d7624654aa04fed7bdac70005))

## [5.0.0](https://github.com/routup/plugins/compare/assets-v4.2.0...assets-v5.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* plugins now require routup ^6.0.0. v5 is no longer supported.
* requires routup ^6.0.0-beta.0. Public APIs that previously typed against `Router` / `IRouter` (e.g. decorators `mountController(router: IRouter, ...)`) now type against `App` / `IApp`.

### Features

* migrate plugins to routup v6.0.0-beta.0 ([b1cbc45](https://github.com/routup/plugins/commit/b1cbc45673b38d27ab489f08efff46f90e81a17c))
* pin to routup ^6.0.0 GA and drop App.clone() usage ([1042d71](https://github.com/routup/plugins/commit/1042d7194c21e3a6d155804038245e4c7f62d0c1))

## [4.2.0](https://github.com/routup/plugins/compare/assets-v4.1.0...assets-v4.2.0) (2026-05-12)


### Features

* **decorators:** support array of paths in @DController ([#801](https://github.com/routup/plugins/issues/801)) ([a45df32](https://github.com/routup/plugins/commit/a45df32e75512a1ef79b93a78cdd0b6fbf6505ba))

## [4.1.0](https://github.com/routup/plugins/compare/assets-v4.0.0...assets-v4.1.0) (2026-05-06)


### Features

* **logger:** release @routup/logger ([49c3cea](https://github.com/routup/plugins/commit/49c3cea36d93c0339a8a847a60ee35c6712bb3d2))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#788](https://github.com/routup/plugins/issues/788)) ([fab6c09](https://github.com/routup/plugins/commit/fab6c09e535a8833ccb37f375c67bf6858371d0b))


### Reverts

* "feat(logger): release @routup/logger" ([7ecddbc](https://github.com/routup/plugins/commit/7ecddbc9a545abc6e26a724739053c5f8d2d75f8))

## [4.0.0](https://github.com/routup/plugins/compare/assets-v3.4.2...assets-v4.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* **decorators:** bump routup to ^5.0.0 and migrate preset to @trapi… ([#787](https://github.com/routup/plugins/issues/787))
* **swagger:** routup v5
* **assets:** routup v5

### Features

* **assets:** update @routup/assets for routup v5 ([#755](https://github.com/routup/plugins/issues/755)) ([821478e](https://github.com/routup/plugins/commit/821478e78c3ebaaaa1b293047ad526eccfdca85e))
* **cookie:** update @routup/cookie for routup v5 ([#759](https://github.com/routup/plugins/issues/759)) ([190178f](https://github.com/routup/plugins/commit/190178f4f0f2136969fd4819d5e96b68769989a4))
* **decorators:** bump routup to ^5.0.0 and migrate preset to [@trapi](https://github.com/trapi)… ([#787](https://github.com/routup/plugins/issues/787)) ([1f5d0f6](https://github.com/routup/plugins/commit/1f5d0f6fab61ea50c55393d1e5c70d50281719f5))
* modernize monorepo ([a5965ba](https://github.com/routup/plugins/commit/a5965baa51025e34e4a8bca52825b638392263cc))
* **swagger:** update @routup/swagger for routup v5 ([#756](https://github.com/routup/plugins/issues/756)) ([bc1b313](https://github.com/routup/plugins/commit/bc1b313f3ff69ae3995d5708c48e88800e503218))

## [3.4.2](https://github.com/routup/plugins/compare/assets-v3.4.1...assets-v3.4.2) (2025-11-26)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 11 updates ([#709](https://github.com/routup/plugins/issues/709)) ([3611994](https://github.com/routup/plugins/commit/361199428ec05ccea05f5a4da5e0615e5d933bdf))

## [3.4.1](https://github.com/routup/plugins/compare/assets-v3.4.0...assets-v3.4.1) (2025-06-25)


### Bug Fixes

* **deps:** bump the minorandpatch group with 17 updates ([#699](https://github.com/routup/plugins/issues/699)) ([a2c0464](https://github.com/routup/plugins/commit/a2c046409faa89f3611f10b59369770c8ac6209f))

## [3.4.0](https://github.com/routup/plugins/compare/assets-v3.3.0...assets-v3.4.0) (2024-06-29)


### Features

* bump routup from 3.3.0 to 4.0.0 ([#492](https://github.com/routup/plugins/issues/492)) ([80abffb](https://github.com/routup/plugins/commit/80abffb9aeb2a55bcc54e9b8a0598527fc7e6d02))

## 3.3.0

### Minor Changes

- [`86a9719`](https://github.com/routup/plugins/commit/86a9719618349eee2fdcfbdb9a8ba30f37ad3a6a) Thanks [@tada5hi](https://github.com/tada5hi)! - bump

## 3.2.0

### Minor Changes

- [`f1a6674`](https://github.com/routup/plugins/commit/f1a667403b032770bf2fe726ad85b3921d818245) Thanks [@tada5hi](https://github.com/tada5hi)! - bump minor version

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.1.0](https://github.com/routup/plugins/compare/@routup/assets@3.0.0...@routup/assets@3.1.0) (2023-10-22)

### Features

- bump routup to v3.1.0 ([a9f991b](https://github.com/routup/plugins/commit/a9f991b6a404e3b485d171fca21b7f3cf7e63ff5))

# 3.0.0 (2023-10-04)

**Note:** Version bump only for package @routup/assets

# 3.0.0-alpha.3 (2023-10-04)

**Note:** Version bump only for package @routup/assets

# 3.0.0-alpha.2 (2023-10-04)

**Note:** Version bump only for package @routup/assets

# 3.0.0-alpha.1 (2023-10-04)

**Note:** Version bump only for package @routup/assets

# 3.0.0-alpha.0 (2023-09-30)

### Features

- define & export plugin ([948cb96](https://github.com/routup/plugins/commit/948cb96621f5177aa4ac6db7f45292f5a38bac6d))
- move global helpers to the respective plugin ([2f50438](https://github.com/routup/plugins/commit/2f50438cea7a1e9d6d1573f5d21b9cf53361ee7c))

# [2.0.0](https://github.com/routup/plugins/compare/@routup/static@1.0.1...@routup/static@2.0.0) (2023-09-14)

### Bug Fixes

- **deps:** bump routup to v2.x ([b3be227](https://github.com/routup/plugins/commit/b3be227595d589153162d5f6dd7efb7a548675d0))

### Features

- adjusted handler generation ([b2b5d20](https://github.com/routup/plugins/commit/b2b5d205b13737129e3fde9a329b8b8ba494d2f5))
- adjusted middleware ([41c0615](https://github.com/routup/plugins/commit/41c06154810f26d4b1416beca5b247f01d4e6197))

### BREAKING CHANGES

- processHandlerExecutionOutput removed
- send-file api changed

## [1.0.1](https://github.com/routup/plugins/compare/@routup/static@1.0.0...@routup/static@1.0.1) (2023-05-29)

**Note:** Version bump only for package @routup/static

# [1.0.0](https://github.com/routup/plugins/compare/@routup/static@1.0.0-alpha.0...@routup/static@1.0.0) (2023-05-15)

### Bug Fixes

- **deps:** bump routup to v1.0.0 ([5be242d](https://github.com/routup/plugins/commit/5be242d357918ca994b29236e285ea584a7a6ec8))

# [1.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/static@0.7.4...@routup/static@1.0.0-alpha.0) (2023-05-15)

### Bug Fixes

- bump routup + adjusted README.md of cookie, query and body plugin ([c2042c5](https://github.com/routup/plugins/commit/c2042c56e0ab64925a400e1b65177882d109f2c0))
- change dependency from core to routup package ([b3f203a](https://github.com/routup/plugins/commit/b3f203ac1a07190db6913620e620d8b930681e74))
- **deps,peer-deps:** bump routup dependencies ([f94914d](https://github.com/routup/plugins/commit/f94914d6926de73bed00c670e9447091e4144f35))

## [0.7.4](https://github.com/Tada5hi/routup/compare/@routup/static@0.7.3...@routup/static@0.7.4) (2023-05-11)

**Note:** Version bump only for package @routup/static

## [0.7.3](https://github.com/Tada5hi/routup/compare/@routup/static@0.7.2...@routup/static@0.7.3) (2023-03-13)

**Note:** Version bump only for package @routup/static

## [0.7.2](https://github.com/Tada5hi/routup/compare/@routup/static@0.7.1...@routup/static@0.7.2) (2023-03-01)

### Bug Fixes

- **deps:** bump peer-dependencies ([f353d3e](https://github.com/Tada5hi/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))

## [0.7.1](https://github.com/Tada5hi/routup/compare/@routup/static@0.7.0...@routup/static@0.7.1) (2023-02-18)

**Note:** Version bump only for package @routup/static

# [0.7.0](https://github.com/Tada5hi/routup/compare/@routup/static@0.6.0...@routup/static@0.7.0) (2023-01-24)

### Bug Fixes

- prefix node modules imports with node: ([a45055a](https://github.com/Tada5hi/routup/commit/a45055a15d09e4e299c6772ff2d385f9f62468ad))

### Features

- use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/Tada5hi/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))

# [0.6.0](https://github.com/Tada5hi/routup/compare/@routup/static@0.5.0...@routup/static@0.6.0) (2023-01-16)

### Features

- replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/Tada5hi/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))

# [0.5.0](https://github.com/Tada5hi/routup/compare/@routup/static@0.4.0...@routup/static@0.5.0) (2023-01-16)

### Features

- create cjs & esm bundle ([5c13568](https://github.com/Tada5hi/routup/commit/5c135687d9dc6e7c38905d8e742029064454ab43))

# [0.4.0](https://github.com/Tada5hi/routup/compare/@routup/static@0.3.0...@routup/static@0.4.0) (2023-01-09)

### Features

- **static:** optimized file scanning ([dd55bbd](https://github.com/Tada5hi/routup/commit/dd55bbdee65d793c8cb71bfaed6e6b0f9b6263bd))

# [0.3.0](https://github.com/Tada5hi/routup/compare/@routup/static@0.2.1...@routup/static@0.3.0) (2023-01-08)

### Features

- bump version ([4d3fce2](https://github.com/Tada5hi/routup/commit/4d3fce2941ce56fa86dc789b81021fffb4a5424c))

## [0.2.1](https://github.com/Tada5hi/routup/compare/@routup/static@0.2.0...@routup/static@0.2.1) (2023-01-05)

**Note:** Version bump only for package @routup/static

# [0.2.0](https://github.com/Tada5hi/routup/compare/@routup/static@0.1.2...@routup/static@0.2.0) (2022-12-22)

### Bug Fixes

- **static:** minor pattern match issues + uri decoding ([f2d2fd2](https://github.com/Tada5hi/routup/commit/f2d2fd26c3da6ee8ac9f10e90ff170b5fb6ebbc5))

### Features

- **static:** ignore-pattern option to prevent serving specific files ([2d4ed0c](https://github.com/Tada5hi/routup/commit/2d4ed0ca6cdd82671e0d26a6ca33b2fb9ffaa9de))

## [0.1.2](https://github.com/Tada5hi/routup/compare/@routup/static@0.1.1...@routup/static@0.1.2) (2022-12-21)

### Bug Fixes

- **static:** add missing return statement ([85cfe01](https://github.com/Tada5hi/routup/commit/85cfe01a7f2f4c10199394cd5eb56839ab28cacb))

## [0.1.1](https://github.com/Tada5hi/routup/compare/@routup/static@0.1.0...@routup/static@0.1.1) (2022-12-21)

### Bug Fixes

- **static:** minor fix for etag check ([ce21ec2](https://github.com/Tada5hi/routup/commit/ce21ec2fd7264c116c99d773c73caeaf12bbdbae))

# 0.1.0 (2022-12-21)

### Features

- add static-middleware plugin ([ae633a1](https://github.com/Tada5hi/routup/commit/ae633a18530a236257780c0a4bffc926f93381a1))
