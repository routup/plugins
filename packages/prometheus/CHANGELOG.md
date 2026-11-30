# Change Log

## [4.4.0](https://github.com/routup/plugins/compare/prometheus-v4.3.0...prometheus-v4.4.0) (2026-11-30)


### Features

* adopt routup 6.6.0 and 6.7.0 request helpers ([#893](https://github.com/routup/plugins/issues/893)) ([546c3f6](https://github.com/routup/plugins/commit/546c3f61ffd3be4f0ae36a84e72bf671826b770d)), closes [#890](https://github.com/routup/plugins/issues/890)

## [4.3.0](https://github.com/routup/plugins/compare/prometheus-v4.2.0...prometheus-v4.3.0) (2026-11-25)


### Features

* fix bodiless DConsumes requests and adopt routup 6.5.0 features ([#889](https://github.com/routup/plugins/issues/889)) ([c836f8d](https://github.com/routup/plugins/commit/c836f8d14eca558d65306bb730dd2a1609540b70))

## [4.2.0](https://github.com/routup/plugins/compare/prometheus-v4.1.0...prometheus-v4.2.0) (2026-11-22)


### Features

* adopt routup 6.5.0 ([#884](https://github.com/routup/plugins/issues/884)) ([1553a5e](https://github.com/routup/plugins/commit/1553a5eebc26a0fbdc9358aa48ffd264f4de2a69))


### Bug Fixes

* **prometheus:** label a request no handler answered with 404 ([4e61b06](https://github.com/routup/plugins/commit/4e61b061c85896ecfcc52ad78c915b1b220acb68)), closes [#879](https://github.com/routup/plugins/issues/879)

## [4.1.0](https://github.com/routup/plugins/compare/prometheus-v4.0.2...prometheus-v4.1.0) (2026-11-16)


### Features

* **prometheus:** label requests by the dispatched route ([#872](https://github.com/routup/plugins/issues/872)) ([f748678](https://github.com/routup/plugins/commit/f748678d35ab989411acad582fd8d84de805ee40))

## [4.0.2](https://github.com/routup/plugins/compare/prometheus-v4.0.1...prometheus-v4.0.2) (2026-11-15)


### Bug Fixes

* require routup ^6.3.0 and node &gt;=24 ([e3339a1](https://github.com/routup/plugins/commit/e3339a107396829e9cb32040d9b4367dd1be8b5f))
* ship README logo in package assets ([76aae10](https://github.com/routup/plugins/commit/76aae10d8636b92665e10ab84f3604343320754d))

## [4.0.1](https://github.com/routup/plugins/compare/prometheus-v4.0.0...prometheus-v4.0.1) (2026-11-08)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 16 updates ([#851](https://github.com/routup/plugins/issues/851)) ([135bf8f](https://github.com/routup/plugins/commit/135bf8f14141992d7624654aa04fed7bdac70005))

## [4.0.0](https://github.com/routup/plugins/compare/prometheus-v3.2.0...prometheus-v4.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* plugins now require routup ^6.0.0. v5 is no longer supported.
* requires routup ^6.0.0-beta.0. Public APIs that previously typed against `Router` / `IRouter` (e.g. decorators `mountController(router: IRouter, ...)`) now type against `App` / `IApp`.

### Features

* migrate plugins to routup v6.0.0-beta.0 ([b1cbc45](https://github.com/routup/plugins/commit/b1cbc45673b38d27ab489f08efff46f90e81a17c))
* pin to routup ^6.0.0 GA and drop App.clone() usage ([1042d71](https://github.com/routup/plugins/commit/1042d7194c21e3a6d155804038245e4c7f62d0c1))

## [3.2.0](https://github.com/routup/plugins/compare/prometheus-v3.1.0...prometheus-v3.2.0) (2026-05-12)


### Features

* **decorators:** support array of paths in @DController ([#801](https://github.com/routup/plugins/issues/801)) ([a45df32](https://github.com/routup/plugins/commit/a45df32e75512a1ef79b93a78cdd0b6fbf6505ba))

## [3.1.0](https://github.com/routup/plugins/compare/prometheus-v3.0.0...prometheus-v3.1.0) (2026-05-06)


### Features

* **logger:** release @routup/logger ([49c3cea](https://github.com/routup/plugins/commit/49c3cea36d93c0339a8a847a60ee35c6712bb3d2))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#788](https://github.com/routup/plugins/issues/788)) ([fab6c09](https://github.com/routup/plugins/commit/fab6c09e535a8833ccb37f375c67bf6858371d0b))


### Reverts

* "feat(logger): release @routup/logger" ([7ecddbc](https://github.com/routup/plugins/commit/7ecddbc9a545abc6e26a724739053c5f8d2d75f8))

## [3.0.0](https://github.com/routup/plugins/compare/prometheus-v2.4.2...prometheus-v3.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* **decorators:** bump routup to ^5.0.0 and migrate preset to @trapi… ([#787](https://github.com/routup/plugins/issues/787))

### Features

* **decorators:** bump routup to ^5.0.0 and migrate preset to [@trapi](https://github.com/trapi)… ([#787](https://github.com/routup/plugins/issues/787)) ([1f5d0f6](https://github.com/routup/plugins/commit/1f5d0f6fab61ea50c55393d1e5c70d50281719f5))
* modernize monorepo ([a5965ba](https://github.com/routup/plugins/commit/a5965baa51025e34e4a8bca52825b638392263cc))
* **prometheus:** update @routup/prometheus for routup v5 ([#768](https://github.com/routup/plugins/issues/768)) ([bf2f693](https://github.com/routup/plugins/commit/bf2f693b73149f029e4c269b4212390f2238f807))

## [2.4.2](https://github.com/routup/plugins/compare/prometheus-v2.4.1...prometheus-v2.4.2) (2025-11-26)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 11 updates ([#709](https://github.com/routup/plugins/issues/709)) ([3611994](https://github.com/routup/plugins/commit/361199428ec05ccea05f5a4da5e0615e5d933bdf))

## [2.4.1](https://github.com/routup/plugins/compare/prometheus-v2.4.0...prometheus-v2.4.1) (2025-06-25)


### Bug Fixes

* **deps:** bump the minorandpatch group with 17 updates ([#699](https://github.com/routup/plugins/issues/699)) ([a2c0464](https://github.com/routup/plugins/commit/a2c046409faa89f3611f10b59369770c8ac6209f))
* **prometheus:** add generic argument for registry ([98d9659](https://github.com/routup/plugins/commit/98d9659ac9c73f65a29b53ee342cf0ef48cc0449))

## [2.4.0](https://github.com/routup/plugins/compare/prometheus-v2.3.0...prometheus-v2.4.0) (2024-06-29)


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

# [2.1.0](https://github.com/routup/plugins/compare/@routup/prometheus@2.0.0...@routup/prometheus@2.1.0) (2023-10-22)

### Features

- bump routup to v3.1.0 ([a9f991b](https://github.com/routup/plugins/commit/a9f991b6a404e3b485d171fca21b7f3cf7e63ff5))

# 2.0.0 (2023-10-04)

**Note:** Version bump only for package @routup/prometheus

# 2.0.0-alpha.4 (2023-10-04)

**Note:** Version bump only for package @routup/prometheus

# 2.0.0-alpha.3 (2023-10-04)

**Note:** Version bump only for package @routup/prometheus

# 2.0.0-alpha.2 (2023-10-04)

**Note:** Version bump only for package @routup/prometheus

# [2.0.0-alpha.1](https://github.com/routup/plugins/compare/@routup/prometheus@2.0.0-alpha.0...@routup/prometheus@2.0.0-alpha.1) (2023-10-01)

### Bug Fixes

- default export & missing function exports ([01be8bf](https://github.com/routup/plugins/commit/01be8bfcec5039e4cd374ffc428b47651d7c9f97))

# [2.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/prometheus@1.0.2...@routup/prometheus@2.0.0-alpha.0) (2023-09-30)

### Features

- define & export plugin ([948cb96](https://github.com/routup/plugins/commit/948cb96621f5177aa4ac6db7f45292f5a38bac6d))
- modified packages for v3 compatibility ([2d1b17a](https://github.com/routup/plugins/commit/2d1b17aed26b5b0951086813716feccf9739a93e))
- move global helpers to the respective plugin ([2f50438](https://github.com/routup/plugins/commit/2f50438cea7a1e9d6d1573f5d21b9cf53361ee7c))

### BREAKING CHANGES

- packages not compatible to v1 and v2 anymore

## [1.0.2](https://github.com/routup/plugins/compare/@routup/prometheus@1.0.1...@routup/prometheus@1.0.2) (2023-09-14)

### Bug Fixes

- **deps:** bump routup to v2.x ([b3be227](https://github.com/routup/plugins/commit/b3be227595d589153162d5f6dd7efb7a548675d0))

## [1.0.1](https://github.com/routup/plugins/compare/@routup/prometheus@1.0.0...@routup/prometheus@1.0.1) (2023-05-29)

**Note:** Version bump only for package @routup/prometheus

# [1.0.0](https://github.com/routup/plugins/compare/@routup/prometheus@1.0.0-alpha.0...@routup/prometheus@1.0.0) (2023-05-15)

### Bug Fixes

- **deps:** bump routup to v1.0.0 ([5be242d](https://github.com/routup/plugins/commit/5be242d357918ca994b29236e285ea584a7a6ec8))

# [1.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/prometheus@0.7.2...@routup/prometheus@1.0.0-alpha.0) (2023-05-15)

### Bug Fixes

- change dependency from core to routup package ([b3f203a](https://github.com/routup/plugins/commit/b3f203ac1a07190db6913620e620d8b930681e74))
- **deps,peer-deps:** bump routup dependencies ([f94914d](https://github.com/routup/plugins/commit/f94914d6926de73bed00c670e9447091e4144f35))

## [0.7.2](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.7.1...@routup/prometheus@0.7.2) (2023-05-11)

**Note:** Version bump only for package @routup/prometheus

## [0.7.1](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.7.0...@routup/prometheus@0.7.1) (2023-03-13)

**Note:** Version bump only for package @routup/prometheus

# [0.7.0](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.6.1...@routup/prometheus@0.7.0) (2023-03-01)

### Bug Fixes

- **deps:** bump peer-dependencies ([f353d3e](https://github.com/Tada5hi/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))

### Features

- minor internal api changes ([83b46e5](https://github.com/Tada5hi/routup/commit/83b46e5f2d09bf58ced2e9e8dc9a8637106746b7))

## [0.6.1](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.6.0...@routup/prometheus@0.6.1) (2023-02-18)

**Note:** Version bump only for package @routup/prometheus

# [0.6.0](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.5.0...@routup/prometheus@0.6.0) (2023-01-24)

### Features

- use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/Tada5hi/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))

# [0.5.0](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.4.0...@routup/prometheus@0.5.0) (2023-01-16)

### Features

- replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/Tada5hi/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))

# [0.4.0](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.3.1...@routup/prometheus@0.4.0) (2023-01-16)

### Features

- create cjs & esm bundle ([5c13568](https://github.com/Tada5hi/routup/commit/5c135687d9dc6e7c38905d8e742029064454ab43))

## [0.3.1](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.3.0...@routup/prometheus@0.3.1) (2023-01-08)

### Bug Fixes

- **prometheus:** capture duration for both metrics in sec ([8458cd3](https://github.com/Tada5hi/routup/commit/8458cd387cacc750119d84cff2be7645e171777f))

# [0.3.0](https://github.com/Tada5hi/routup/compare/@routup/prometheus@0.2.0...@routup/prometheus@0.3.0) (2023-01-08)

### Features

- bump version ([4d3fce2](https://github.com/Tada5hi/routup/commit/4d3fce2941ce56fa86dc789b81021fffb4a5424c))

# 0.2.0 (2023-01-08)

### Features

- **prometheus:** initialized new prometheus plugin ([d41c7ad](https://github.com/Tada5hi/routup/commit/d41c7ad82de422e6e6d07da3308cf53ca8078ea8))
