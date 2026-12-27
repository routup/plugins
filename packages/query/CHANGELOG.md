# Change Log

## [4.3.1](https://github.com/routup/plugins/compare/query-v4.3.0...query-v4.3.1) (2026-12-27)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 14 updates ([#909](https://github.com/routup/plugins/issues/909)) ([4dcc926](https://github.com/routup/plugins/commit/4dcc926698a12bff5e106a3c43db8c03133189ed))

## [4.3.0](https://github.com/routup/plugins/compare/query-v4.2.0...query-v4.3.0) (2026-11-30)


### Features

* **logger:** render unanswered error status, bump dependencies ([#895](https://github.com/routup/plugins/issues/895)) ([29a8bc3](https://github.com/routup/plugins/commit/29a8bc3e5d687b99b928ff7e9ba29b2e6241ef9a))

## [4.2.0](https://github.com/routup/plugins/compare/query-v4.1.0...query-v4.2.0) (2026-11-25)


### Features

* fix bodiless DConsumes requests and adopt routup 6.5.0 features ([#889](https://github.com/routup/plugins/issues/889)) ([c836f8d](https://github.com/routup/plugins/commit/c836f8d14eca558d65306bb730dd2a1609540b70))

## [4.1.0](https://github.com/routup/plugins/compare/query-v4.0.3...query-v4.1.0) (2026-11-22)


### Features

* adopt routup 6.5.0 ([#884](https://github.com/routup/plugins/issues/884)) ([1553a5e](https://github.com/routup/plugins/commit/1553a5eebc26a0fbdc9358aa48ffd264f4de2a69))

## [4.0.3](https://github.com/routup/plugins/compare/query-v4.0.2...query-v4.0.3) (2026-11-15)


### Bug Fixes

* require routup ^6.3.0 and node &gt;=24 ([e3339a1](https://github.com/routup/plugins/commit/e3339a107396829e9cb32040d9b4367dd1be8b5f))
* ship README logo in package assets ([76aae10](https://github.com/routup/plugins/commit/76aae10d8636b92665e10ab84f3604343320754d))

## [4.0.2](https://github.com/routup/plugins/compare/query-v4.0.1...query-v4.0.2) (2026-11-08)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 16 updates ([#851](https://github.com/routup/plugins/issues/851)) ([135bf8f](https://github.com/routup/plugins/commit/135bf8f14141992d7624654aa04fed7bdac70005))

## [4.0.1](https://github.com/routup/plugins/compare/query-v4.0.0...query-v4.0.1) (2026-10-13)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 16 updates ([#828](https://github.com/routup/plugins/issues/828)) ([f737794](https://github.com/routup/plugins/commit/f7377946317099ad5915f8fb858525be780fff4c))

## [4.0.0](https://github.com/routup/plugins/compare/query-v3.2.0...query-v4.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* plugins now require routup ^6.0.0. v5 is no longer supported.
* requires routup ^6.0.0-beta.0. Public APIs that previously typed against `Router` / `IRouter` (e.g. decorators `mountController(router: IRouter, ...)`) now type against `App` / `IApp`.

### Features

* migrate plugins to routup v6.0.0-beta.0 ([b1cbc45](https://github.com/routup/plugins/commit/b1cbc45673b38d27ab489f08efff46f90e81a17c))
* pin to routup ^6.0.0 GA and drop App.clone() usage ([1042d71](https://github.com/routup/plugins/commit/1042d7194c21e3a6d155804038245e4c7f62d0c1))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 8 updates ([#811](https://github.com/routup/plugins/issues/811)) ([0393792](https://github.com/routup/plugins/commit/0393792b71c19ddfe58960e01c33910e002c3e2c))

## [3.2.0](https://github.com/routup/plugins/compare/query-v3.1.0...query-v3.2.0) (2026-05-12)


### Features

* **decorators:** support array of paths in @DController ([#801](https://github.com/routup/plugins/issues/801)) ([a45df32](https://github.com/routup/plugins/commit/a45df32e75512a1ef79b93a78cdd0b6fbf6505ba))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 8 updates ([#805](https://github.com/routup/plugins/issues/805)) ([392752f](https://github.com/routup/plugins/commit/392752f06d3b8499f7accc176aea965f41cf834d))

## [3.1.0](https://github.com/routup/plugins/compare/query-v3.0.0...query-v3.1.0) (2026-05-06)


### Features

* **logger:** release @routup/logger ([49c3cea](https://github.com/routup/plugins/commit/49c3cea36d93c0339a8a847a60ee35c6712bb3d2))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#788](https://github.com/routup/plugins/issues/788)) ([fab6c09](https://github.com/routup/plugins/commit/fab6c09e535a8833ccb37f375c67bf6858371d0b))


### Reverts

* "feat(logger): release @routup/logger" ([7ecddbc](https://github.com/routup/plugins/commit/7ecddbc9a545abc6e26a724739053c5f8d2d75f8))

## [3.0.0](https://github.com/routup/plugins/compare/query-v2.4.3...query-v3.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* **decorators:** bump routup to ^5.0.0 and migrate preset to @trapi… ([#787](https://github.com/routup/plugins/issues/787))

### Features

* **decorators:** bump routup to ^5.0.0 and migrate preset to [@trapi](https://github.com/trapi)… ([#787](https://github.com/routup/plugins/issues/787)) ([1f5d0f6](https://github.com/routup/plugins/commit/1f5d0f6fab61ea50c55393d1e5c70d50281719f5))
* modernize monorepo ([a5965ba](https://github.com/routup/plugins/commit/a5965baa51025e34e4a8bca52825b638392263cc))
* **query:** update @routup/query for routup v5 ([#762](https://github.com/routup/plugins/issues/762)) ([20635ed](https://github.com/routup/plugins/commit/20635eda7da5d3bda67926fcdc12500f084b3ca2))


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 4 updates ([#765](https://github.com/routup/plugins/issues/765)) ([4d6ee22](https://github.com/routup/plugins/commit/4d6ee22905fa4cef4c227c4669981cac8ca2f0ed))
* strip url fragment from query string ([0828d38](https://github.com/routup/plugins/commit/0828d38d85bd82900d4a27393256b8e6bc3d56bf))

## [2.4.3](https://github.com/routup/plugins/compare/query-v2.4.2...query-v2.4.3) (2025-11-26)


### Bug Fixes

* **deps:** bump the minorandpatch group across 1 directory with 11 updates ([#709](https://github.com/routup/plugins/issues/709)) ([3611994](https://github.com/routup/plugins/commit/361199428ec05ccea05f5a4da5e0615e5d933bdf))

## [2.4.2](https://github.com/routup/plugins/compare/query-v2.4.1...query-v2.4.2) (2025-06-25)


### Bug Fixes

* **deps:** bump the minorandpatch group with 17 updates ([#699](https://github.com/routup/plugins/issues/699)) ([a2c0464](https://github.com/routup/plugins/commit/a2c046409faa89f3611f10b59369770c8ac6209f))

## [2.4.1](https://github.com/routup/plugins/compare/query-v2.4.0...query-v2.4.1) (2024-09-15)


### Bug Fixes

* **deps:** bump @types/qs from 6.9.15 to 6.9.16 ([#595](https://github.com/routup/plugins/issues/595)) ([4dfe69e](https://github.com/routup/plugins/commit/4dfe69e1a3c71f85afd636775a79e42d5932dc45))
* **deps:** bump qs from 6.12.1 to 6.13.0 ([#541](https://github.com/routup/plugins/issues/541)) ([0bc6c63](https://github.com/routup/plugins/commit/0bc6c639d3eb8e2fd9a6012d1d7e637068802ce5))

## [2.4.0](https://github.com/routup/plugins/compare/query-v2.3.2...query-v2.4.0) (2024-06-29)


### Features

* bump routup from 3.3.0 to 4.0.0 ([#492](https://github.com/routup/plugins/issues/492)) ([80abffb](https://github.com/routup/plugins/commit/80abffb9aeb2a55bcc54e9b8a0598527fc7e6d02))


### Bug Fixes

* **deps:** bump @types/qs from 6.9.14 to 6.9.15 ([#493](https://github.com/routup/plugins/issues/493)) ([b3fa90d](https://github.com/routup/plugins/commit/b3fa90dfdfd62143b3d9cf90d180794ff95ee80c))
* **deps:** bump qs from 6.12.0 to 6.12.1 ([#397](https://github.com/routup/plugins/issues/397)) ([ae8acf0](https://github.com/routup/plugins/commit/ae8acf0f590ba47b73735fe2ed7a3e72ac48630f))

## [2.3.2](https://github.com/routup/plugins/compare/query-v2.3.1...query-v2.3.2) (2024-04-03)


### Bug Fixes

* **deps:** bump @types/qs from 6.9.13 to 6.9.14 ([#371](https://github.com/routup/plugins/issues/371)) ([790257b](https://github.com/routup/plugins/commit/790257bc587d547fa6025d33b82dfaedc22a19ab))
* **deps:** bump qs and @types/qs ([#350](https://github.com/routup/plugins/issues/350)) ([8d7f547](https://github.com/routup/plugins/commit/8d7f547b0bf0b60c9c7cac095a50677c9b29ae1d))

## [2.3.1](https://github.com/routup/plugins/compare/query-v2.3.0...query-v2.3.1) (2024-01-10)


### Bug Fixes

* **deps:** bump @types/qs from 6.9.10 to 6.9.11 ([#246](https://github.com/routup/plugins/issues/246)) ([aa100d1](https://github.com/routup/plugins/commit/aa100d1e81b1b1df50245c675c53b9555e4eb906))

## 2.3.0

### Minor Changes

- [`86a9719`](https://github.com/routup/plugins/commit/86a9719618349eee2fdcfbdb9a8ba30f37ad3a6a) Thanks [@tada5hi](https://github.com/tada5hi)! - bump

## 2.2.0

### Minor Changes

- [`f1a6674`](https://github.com/routup/plugins/commit/f1a667403b032770bf2fe726ad85b3921d818245) Thanks [@tada5hi](https://github.com/tada5hi)! - bump minor version

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.1.0](https://github.com/routup/plugins/compare/@routup/query@2.0.0...@routup/query@2.1.0) (2023-10-22)

### Bug Fixes

- **deps:** bump @types/qs from 6.9.8 to 6.9.9 ([#162](https://github.com/routup/plugins/issues/162)) ([35674c4](https://github.com/routup/plugins/commit/35674c4dc8d5808570fba8c8d4924b142a8f0e43))

### Features

- bump routup to v3.1.0 ([a9f991b](https://github.com/routup/plugins/commit/a9f991b6a404e3b485d171fca21b7f3cf7e63ff5))

# 2.0.0 (2023-10-04)

**Note:** Version bump only for package @routup/query

# 2.0.0-alpha.3 (2023-10-04)

**Note:** Version bump only for package @routup/query

# 2.0.0-alpha.2 (2023-10-04)

**Note:** Version bump only for package @routup/query

# 2.0.0-alpha.1 (2023-10-04)

**Note:** Version bump only for package @routup/query

# [2.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/query@1.0.2...@routup/query@2.0.0-alpha.0) (2023-09-30)

### Features

- **basic:** initial release ([ebedb37](https://github.com/routup/plugins/commit/ebedb378b9c315223ba4ab60b97bf785ec0c269d))
- define & export plugin ([948cb96](https://github.com/routup/plugins/commit/948cb96621f5177aa4ac6db7f45292f5a38bac6d))
- modified packages for v3 compatibility ([2d1b17a](https://github.com/routup/plugins/commit/2d1b17aed26b5b0951086813716feccf9739a93e))
- move global helpers to the respective plugin ([2f50438](https://github.com/routup/plugins/commit/2f50438cea7a1e9d6d1573f5d21b9cf53361ee7c))

### BREAKING CHANGES

- packages not compatible to v1 and v2 anymore

## [1.0.2](https://github.com/routup/plugins/compare/@routup/query@1.0.1...@routup/query@1.0.2) (2023-09-14)

### Bug Fixes

- **deps:** bump @types/qs from 6.9.7 to 6.9.8 ([#108](https://github.com/routup/plugins/issues/108)) ([f34a40e](https://github.com/routup/plugins/commit/f34a40ed6d2e00cc20f962e7d617cd471bc0b5c3))
- **deps:** bump routup to v2.x ([b3be227](https://github.com/routup/plugins/commit/b3be227595d589153162d5f6dd7efb7a548675d0))

## [1.0.1](https://github.com/routup/plugins/compare/@routup/query@1.0.0...@routup/query@1.0.1) (2023-05-29)

### Bug Fixes

- **deps:** bump qs from 6.11.1 to 6.11.2 ([#7](https://github.com/routup/plugins/issues/7)) ([25be695](https://github.com/routup/plugins/commit/25be6957ee454cf5b0cfb69b64ec8ef7bcac8ce1))

# [1.0.0](https://github.com/routup/plugins/compare/@routup/query@1.0.0-alpha.0...@routup/query@1.0.0) (2023-05-15)

### Bug Fixes

- **deps:** bump routup to v1.0.0 ([5be242d](https://github.com/routup/plugins/commit/5be242d357918ca994b29236e285ea584a7a6ec8))

# [1.0.0-alpha.0](https://github.com/routup/plugins/compare/@routup/query@0.7.4...@routup/query@1.0.0-alpha.0) (2023-05-15)

### Bug Fixes

- bump routup + adjusted README.md of cookie, query and body plugin ([c2042c5](https://github.com/routup/plugins/commit/c2042c56e0ab64925a400e1b65177882d109f2c0))
- change dependency from core to routup package ([b3f203a](https://github.com/routup/plugins/commit/b3f203ac1a07190db6913620e620d8b930681e74))
- **deps,peer-deps:** bump routup dependencies ([f94914d](https://github.com/routup/plugins/commit/f94914d6926de73bed00c670e9447091e4144f35))

## [0.7.4](https://github.com/Tada5hi/routup/compare/@routup/query@0.7.3...@routup/query@0.7.4) (2023-05-11)

**Note:** Version bump only for package @routup/query

## [0.7.3](https://github.com/Tada5hi/routup/compare/@routup/query@0.7.2...@routup/query@0.7.3) (2023-03-13)

### Bug Fixes

- **deps:** bump qs from 6.11.0 to 6.11.1 ([#177](https://github.com/Tada5hi/routup/issues/177)) ([778a74b](https://github.com/Tada5hi/routup/commit/778a74bf46b01e2d981e8a7c3cae3c45c6e4427d))

## [0.7.2](https://github.com/Tada5hi/routup/compare/@routup/query@0.7.1...@routup/query@0.7.2) (2023-03-01)

### Bug Fixes

- **deps:** bump peer-dependencies ([f353d3e](https://github.com/Tada5hi/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))

## [0.7.1](https://github.com/Tada5hi/routup/compare/@routup/query@0.7.0...@routup/query@0.7.1) (2023-02-18)

**Note:** Version bump only for package @routup/query

# [0.7.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.6.0...@routup/query@0.7.0) (2023-01-24)

### Features

- use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/Tada5hi/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))

# [0.6.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.5.0...@routup/query@0.6.0) (2023-01-16)

### Features

- replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/Tada5hi/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))

# [0.5.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.4.0...@routup/query@0.5.0) (2023-01-16)

### Features

- create cjs & esm bundle ([5c13568](https://github.com/Tada5hi/routup/commit/5c135687d9dc6e7c38905d8e742029064454ab43))

# [0.4.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.3.2...@routup/query@0.4.0) (2023-01-08)

### Features

- bump version ([4d3fce2](https://github.com/Tada5hi/routup/commit/4d3fce2941ce56fa86dc789b81021fffb4a5424c))

## [0.3.2](https://github.com/Tada5hi/routup/compare/@routup/query@0.3.1...@routup/query@0.3.2) (2023-01-05)

**Note:** Version bump only for package @routup/query

## [0.3.1](https://github.com/Tada5hi/routup/compare/@routup/query@0.3.0...@routup/query@0.3.1) (2022-12-21)

**Note:** Version bump only for package @routup/query

# [0.3.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.2.5...@routup/query@0.3.0) (2022-12-20)

### Features

- make request-handler optional for cookie- & query-plugin ([ac07d25](https://github.com/Tada5hi/routup/commit/ac07d2592a16de1dafaa5d78b9ba805e3a5d3da9))

## [0.2.5](https://github.com/Tada5hi/routup/compare/@routup/query@0.2.4...@routup/query@0.2.5) (2022-12-20)

**Note:** Version bump only for package @routup/query

## [0.2.4](https://github.com/Tada5hi/routup/compare/@routup/query@0.2.3...@routup/query@0.2.4) (2022-12-09)

**Note:** Version bump only for package @routup/query

## [0.2.3](https://github.com/Tada5hi/routup/compare/@routup/query@0.2.2...@routup/query@0.2.3) (2022-12-04)

**Note:** Version bump only for package @routup/query

## [0.2.2](https://github.com/Tada5hi/routup/compare/@routup/query@0.2.1...@routup/query@0.2.2) (2022-11-26)

**Note:** Version bump only for package @routup/query

## [0.2.1](https://github.com/Tada5hi/routup/compare/@routup/query@0.2.0...@routup/query@0.2.1) (2022-11-21)

**Note:** Version bump only for package @routup/query

# [0.2.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.5...@routup/query@0.2.0) (2022-11-21)

### Features

- new decorator(s) package/plugin ([511524c](https://github.com/Tada5hi/routup/commit/511524c854f5cdb7222b4cdea2a252a57c2007d1))

## [0.1.5](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.4...@routup/query@0.1.5) (2022-11-18)

**Note:** Version bump only for package @routup/query

## [0.1.4](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.3...@routup/query@0.1.4) (2022-11-17)

### Bug Fixes

- add append-response-header helper ([dc0b501](https://github.com/Tada5hi/routup/commit/dc0b5016271d2e93f26ae644847b15795bc2cd00))

## [0.1.3](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.2...@routup/query@0.1.3) (2022-11-17)

**Note:** Version bump only for package @routup/query

## [0.1.2](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.1...@routup/query@0.1.2) (2022-11-15)

**Note:** Version bump only for package @routup/query

## [0.1.1](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.0...@routup/query@0.1.1) (2022-11-14)

**Note:** Version bump only for package @routup/query

# [0.1.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.1.0-alpha.0...@routup/query@0.1.0) (2022-11-14)

**Note:** Version bump only for package @routup/query

# [0.1.0-alpha.0](https://github.com/Tada5hi/routup/compare/@routup/query@0.0.6...@routup/query@0.1.0-alpha.0) (2022-11-14)

### Features

- **query:** add expermintal decorator support ([776c78a](https://github.com/Tada5hi/routup/commit/776c78acc2e7166747bd4e4eb6a78b825dd798f1))

## [0.0.6](https://github.com/Tada5hi/routup/compare/@routup/query@0.0.5...@routup/query@0.0.6) (2022-11-09)

**Note:** Version bump only for package @routup/query

## [0.0.5](https://github.com/Tada5hi/routup/compare/@routup/query@0.0.4...@routup/query@0.0.5) (2022-11-09)

**Note:** Version bump only for package @routup/query

## [0.0.4](https://github.com/Tada5hi/routup/compare/@routup/query@0.0.3...@routup/query@0.0.4) (2022-11-08)

**Note:** Version bump only for package @routup/query

## [0.0.3](https://github.com/Tada5hi/routup/compare/@routup/query@0.0.2...@routup/query@0.0.3) (2022-11-07)

**Note:** Version bump only for package @routup/query

## [0.0.2](https://github.com/Tada5hi/routup/compare/@routup/query@0.0.1...@routup/query@0.0.2) (2022-11-07)

**Note:** Version bump only for package @routup/query

## 0.0.1 (2022-11-07)

### Bug Fixes

- allow regexp or string for routing path ([f86ccca](https://github.com/Tada5hi/routup/commit/f86ccca6918a4924e0682137b505eb6c36b2bce6))
