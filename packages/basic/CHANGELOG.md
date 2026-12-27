# Change Log

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/query bumped from ^2.3.0 to ^2.3.1

## [3.3.2](https://github.com/routup/plugins/compare/basic-v3.3.1...basic-v3.3.2) (2026-12-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.4.1 to ^4.4.2

## [3.3.1](https://github.com/routup/plugins/compare/basic-v3.3.0...basic-v3.3.1) (2026-12-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.4.0 to ^4.4.1
    * @routup/query bumped from ^4.3.0 to ^4.3.1

## [3.3.0](https://github.com/routup/plugins/compare/basic-v3.2.0...basic-v3.3.0) (2026-11-30)


### Features

* adopt routup 6.6.0 and 6.7.0 request helpers ([#893](https://github.com/routup/plugins/issues/893)) ([546c3f6](https://github.com/routup/plugins/commit/546c3f61ffd3be4f0ae36a84e72bf671826b770d)), closes [#890](https://github.com/routup/plugins/issues/890)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.3.0 to ^4.4.0
    * @routup/cookie bumped from ^4.2.0 to ^4.3.0
    * @routup/query bumped from ^4.2.0 to ^4.3.0

## [3.2.0](https://github.com/routup/plugins/compare/basic-v3.1.0...basic-v3.2.0) (2026-11-25)


### Features

* fix bodiless DConsumes requests and adopt routup 6.5.0 features ([#889](https://github.com/routup/plugins/issues/889)) ([c836f8d](https://github.com/routup/plugins/commit/c836f8d14eca558d65306bb730dd2a1609540b70))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.2.0 to ^4.3.0
    * @routup/cookie bumped from ^4.1.0 to ^4.2.0
    * @routup/query bumped from ^4.1.0 to ^4.2.0

## [3.1.0](https://github.com/routup/plugins/compare/basic-v3.0.3...basic-v3.1.0) (2026-11-22)


### Features

* adopt routup 6.5.0 ([#884](https://github.com/routup/plugins/issues/884)) ([1553a5e](https://github.com/routup/plugins/commit/1553a5eebc26a0fbdc9358aa48ffd264f4de2a69))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.1.0 to ^4.2.0
    * @routup/cookie bumped from ^4.0.2 to ^4.1.0
    * @routup/query bumped from ^4.0.3 to ^4.1.0

## [3.0.3](https://github.com/routup/plugins/compare/basic-v3.0.2...basic-v3.0.3) (2026-11-15)


### Bug Fixes

* require routup ^6.3.0 and node &gt;=24 ([e3339a1](https://github.com/routup/plugins/commit/e3339a107396829e9cb32040d9b4367dd1be8b5f))
* ship README logo in package assets ([76aae10](https://github.com/routup/plugins/commit/76aae10d8636b92665e10ab84f3604343320754d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.0.1 to ^4.1.0
    * @routup/cookie bumped from ^4.0.1 to ^4.0.2
    * @routup/query bumped from ^4.0.2 to ^4.0.3

## [3.0.2](https://github.com/routup/plugins/compare/basic-v3.0.1...basic-v3.0.2) (2026-11-08)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 16 updates ([#851](https://github.com/routup/plugins/issues/851)) ([135bf8f](https://github.com/routup/plugins/commit/135bf8f14141992d7624654aa04fed7bdac70005))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^4.0.0 to ^4.0.1
    * @routup/cookie bumped from ^4.0.0 to ^4.0.1
    * @routup/query bumped from ^4.0.1 to ^4.0.2

## [3.0.1](https://github.com/routup/plugins/compare/basic-v3.0.0...basic-v3.0.1) (2026-10-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/query bumped from ^4.0.0 to ^4.0.1

## [3.0.0](https://github.com/routup/plugins/compare/basic-v2.2.0...basic-v3.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* plugins now require routup ^6.0.0. v5 is no longer supported.
* requires routup ^6.0.0-beta.0. Public APIs that previously typed against `Router` / `IRouter` (e.g. decorators `mountController(router: IRouter, ...)`) now type against `App` / `IApp`.

### Features

* migrate plugins to routup v6.0.0-beta.0 ([b1cbc45](https://github.com/routup/plugins/commit/b1cbc45673b38d27ab489f08efff46f90e81a17c))
* pin to routup ^6.0.0 GA and drop App.clone() usage ([1042d71](https://github.com/routup/plugins/commit/1042d7194c21e3a6d155804038245e4c7f62d0c1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^3.2.0 to ^4.0.0
    * @routup/cookie bumped from ^3.2.0 to ^4.0.0
    * @routup/query bumped from ^3.2.0 to ^4.0.0

## [2.2.0](https://github.com/routup/plugins/compare/basic-v2.1.0...basic-v2.2.0) (2026-05-12)


### Features

* **decorators:** support array of paths in @DController ([#801](https://github.com/routup/plugins/issues/801)) ([a45df32](https://github.com/routup/plugins/commit/a45df32e75512a1ef79b93a78cdd0b6fbf6505ba))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^3.1.0 to ^3.2.0
    * @routup/cookie bumped from ^3.1.0 to ^3.2.0
    * @routup/query bumped from ^3.1.0 to ^3.2.0

## [2.1.0](https://github.com/routup/plugins/compare/basic-v2.0.0...basic-v2.1.0) (2026-05-06)


### Features

* **logger:** release @routup/logger ([49c3cea](https://github.com/routup/plugins/commit/49c3cea36d93c0339a8a847a60ee35c6712bb3d2))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#788](https://github.com/routup/plugins/issues/788)) ([fab6c09](https://github.com/routup/plugins/commit/fab6c09e535a8833ccb37f375c67bf6858371d0b))


### Reverts

* "feat(logger): release @routup/logger" ([7ecddbc](https://github.com/routup/plugins/commit/7ecddbc9a545abc6e26a724739053c5f8d2d75f8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^3.0.0 to ^3.1.0
    * @routup/cookie bumped from ^3.0.0 to ^3.1.0
    * @routup/query bumped from ^3.0.0 to ^3.1.0

## [2.0.0](https://github.com/routup/plugins/compare/basic-v1.4.3...basic-v2.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* **decorators:** bump routup to ^5.0.0 and migrate preset to @trapi… ([#787](https://github.com/routup/plugins/issues/787))

### Features

* **basic:** update @routup/basic for routup v5 ([#763](https://github.com/routup/plugins/issues/763)) ([7a150d5](https://github.com/routup/plugins/commit/7a150d5f0112eae9f8ab4f4a97e572238e62095c))
* **decorators:** bump routup to ^5.0.0 and migrate preset to [@trapi](https://github.com/trapi)… ([#787](https://github.com/routup/plugins/issues/787)) ([1f5d0f6](https://github.com/routup/plugins/commit/1f5d0f6fab61ea50c55393d1e5c70d50281719f5))
* modernize monorepo ([a5965ba](https://github.com/routup/plugins/commit/a5965baa51025e34e4a8bca52825b638392263cc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^2.4.3 to ^3.0.0
    * @routup/cookie bumped from ^2.4.3 to ^3.0.0
    * @routup/query bumped from ^2.4.3 to ^3.0.0

## [1.4.3](https://github.com/routup/plugins/compare/basic-v1.4.2...basic-v1.4.3) (2025-11-26)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 11 updates ([#709](https://github.com/routup/plugins/issues/709)) ([3611994](https://github.com/routup/plugins/commit/361199428ec05ccea05f5a4da5e0615e5d933bdf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^2.4.2 to ^2.4.3
    * @routup/cookie bumped from ^2.4.2 to ^2.4.3
    * @routup/query bumped from ^2.4.2 to ^2.4.3

## [1.4.2](https://github.com/routup/plugins/compare/basic-v1.4.1...basic-v1.4.2) (2025-06-25)


### Bug Fixes

* **deps:** bump the minorandpatch group with 17 updates ([#699](https://github.com/routup/plugins/issues/699)) ([a2c0464](https://github.com/routup/plugins/commit/a2c046409faa89f3611f10b59369770c8ac6209f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^2.4.1 to ^2.4.2
    * @routup/cookie bumped from ^2.4.1 to ^2.4.2
    * @routup/query bumped from ^2.4.1 to ^2.4.2

## [1.4.1](https://github.com/routup/plugins/compare/basic-v1.4.0...basic-v1.4.1) (2024-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^2.4.0 to ^2.4.1
    * @routup/cookie bumped from ^2.4.0 to ^2.4.1
    * @routup/query bumped from ^2.4.0 to ^2.4.1

## [1.4.0](https://github.com/routup/plugins/compare/basic-v1.3.2...basic-v1.4.0) (2024-06-29)


### Features

* bump routup from 3.3.0 to 4.0.0 ([#492](https://github.com/routup/plugins/issues/492)) ([80abffb](https://github.com/routup/plugins/commit/80abffb9aeb2a55bcc54e9b8a0598527fc7e6d02))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/body bumped from ^2.3.0 to ^2.4.0
    * @routup/cookie bumped from ^2.3.1 to ^2.4.0
    * @routup/query bumped from ^2.3.2 to ^2.4.0

## [1.3.2](https://github.com/routup/plugins/compare/basic-v1.3.1...basic-v1.3.2) (2024-04-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @routup/cookie bumped from ^2.3.0 to ^2.3.1
    * @routup/query bumped from ^2.3.1 to ^2.3.2

## 1.3.0

### Minor Changes

- [`86a9719`](https://github.com/routup/plugins/commit/86a9719618349eee2fdcfbdb9a8ba30f37ad3a6a) Thanks [@tada5hi](https://github.com/tada5hi)! - bump

### Patch Changes

- Updated dependencies [[`86a9719`](https://github.com/routup/plugins/commit/86a9719618349eee2fdcfbdb9a8ba30f37ad3a6a)]:
  - @routup/body@2.3.0
  - @routup/cookie@2.3.0
  - @routup/query@2.3.0

## 1.2.0

### Minor Changes

- [`f1a6674`](https://github.com/routup/plugins/commit/f1a667403b032770bf2fe726ad85b3921d818245) Thanks [@tada5hi](https://github.com/tada5hi)! - bump minor version

### Patch Changes

- Updated dependencies [[`f1a6674`](https://github.com/routup/plugins/commit/f1a667403b032770bf2fe726ad85b3921d818245)]:
  - @routup/cookie@2.2.0
  - @routup/query@2.2.0
  - @routup/body@2.2.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.1.0](https://github.com/routup/plugins/compare/@routup/basic@1.0.0...@routup/basic@1.1.0) (2023-10-22)

### Features

- bump routup to v3.1.0 ([a9f991b](https://github.com/routup/plugins/commit/a9f991b6a404e3b485d171fca21b7f3cf7e63ff5))

# 1.0.0 (2023-10-04)

**Note:** Version bump only for package @routup/basic

# 1.0.0-alpha.5 (2023-10-04)

**Note:** Version bump only for package @routup/basic

# 1.0.0-alpha.4 (2023-10-04)

**Note:** Version bump only for package @routup/basic

# 1.0.0-alpha.3 (2023-10-04)

**Note:** Version bump only for package @routup/basic

# [1.0.0-alpha.2](https://github.com/routup/plugins/compare/@routup/basic@1.0.0-alpha.1...@routup/basic@1.0.0-alpha.2) (2023-10-01)

### Features

- individual export path for sub modules ([5be945c](https://github.com/routup/plugins/commit/5be945cf4c4d952a64bc54eb36d85e28fc66a099))

# [1.0.0-alpha.1](https://github.com/routup/plugins/compare/@routup/basic@1.0.0-alpha.0...@routup/basic@1.0.0-alpha.1) (2023-10-01)

### Bug Fixes

- default export & missing function exports ([01be8bf](https://github.com/routup/plugins/commit/01be8bfcec5039e4cd374ffc428b47651d7c9f97))

# 1.0.0-alpha.0 (2023-09-30)

### Features

- **basic:** initial release ([ebedb37](https://github.com/routup/plugins/commit/ebedb378b9c315223ba4ab60b97bf785ec0c269d))
