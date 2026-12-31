# Change Log
## All-in-One SlickGrid agnostic library, visit [Slickgrid-Universal](https://github.com/ghiscoding/slickgrid-universal) 📦🚀

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [11.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.2.0...v11.3.0) (2026-12-31)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [11.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.1.0...v11.2.0) (2026-12-09)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [11.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0...v11.1.0) (2026-11-28)

### Bug Fixes

* **packaging:** exclude tests from published packages ([4767434](https://github.com/ghiscoding/slickgrid-universal/commit/47674347584ef8c5bbba5ef6db76ca4459ce68b5)) - by @ghiscoding

## [11.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0-beta.0...v11.0.0) (2026-11-10)

### Bug Fixes

* **export:** skip width-0 columns in data rows & fix PDF row mapping ([#2897](https://github.com/ghiscoding/slickgrid-universal/issues/2897)) ([120bcab](https://github.com/ghiscoding/slickgrid-universal/commit/120bcabd7cebc455d8481a4cb8f7bd0c5c7306ce)) - by @ghiscoding
* **export:** use exported column & row positions for Excel cell merges ([#2901](https://github.com/ghiscoding/slickgrid-universal/issues/2901)) ([c611a01](https://github.com/ghiscoding/slickgrid-universal/commit/c611a0173a315b048d3f5e89357e150851f24e24)) - by @ghiscoding

### Performance Improvements

* **export:** speed up formatter utilities used by export services ([#2892](https://github.com/ghiscoding/slickgrid-universal/issues/2892)) ([e458460](https://github.com/ghiscoding/slickgrid-universal/commit/e45846091c97de84452f32e13ef3bba2b72d04eb)) - by @ghiscoding
* **pdf:** speed up PDF export fallback renderer & column styles setup ([#2896](https://github.com/ghiscoding/slickgrid-universal/issues/2896)) ([7b5fc40](https://github.com/ghiscoding/slickgrid-universal/commit/7b5fc40f7710174e7fa6b6b97017d206dd2eaade)) - by @ghiscoding

## [11.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.3...v11.0.0-beta.0) (2026-10-27)

### ⚠ BREAKING CHANGES

* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782))

### Features

* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782)) ([be036fb](https://github.com/ghiscoding/slickgrid-universal/commit/be036fbc31b0677d4a4d0d87b2499e531baf285e)) - by @ghiscoding

### Performance Improvements

* **export:** reduce HTML decoding and Excel processing overhead ([#2868](https://github.com/ghiscoding/slickgrid-universal/issues/2868)) ([ac0d2a0](https://github.com/ghiscoding/slickgrid-universal/commit/ac0d2a093b413a771c4fa4533803e598fc447206)) - by @ghiscoding

## [10.11.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.2...v10.11.3) (2026-10-07)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.11.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.1...v10.11.2) (2026-10-01)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.11.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.0...v10.11.1) (2026-09-30)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.10.0...v10.11.0) (2026-09-15)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.9.0...v10.10.0) (2026-08-28)

### Features

* **export:** add opt-in includeColumnWidth for Excel and PDF exports ([#2697](https://github.com/ghiscoding/slickgrid-universal/issues/2697)) ([9919580](https://github.com/ghiscoding/slickgrid-universal/commit/99195806bd970f016d418ba15be9c86e6e0c33cb)) - by @ghiscoding

### Bug Fixes

* **security:** prevent prototype pollution in dynamic lookups ([#2742](https://github.com/ghiscoding/slickgrid-universal/issues/2742)) ([a7bb92c](https://github.com/ghiscoding/slickgrid-universal/commit/a7bb92cac206948b1b3405ae04a43dee61922e6c)) - by @ghiscoding

## [10.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.3...v10.9.0) (2026-08-03)

### Bug Fixes

* **exports:** add new variable row height to Excel/PDF Export Services ([#2677](https://github.com/ghiscoding/slickgrid-universal/issues/2677)) ([66d8876](https://github.com/ghiscoding/slickgrid-universal/commit/66d88767e5bfe706de2e08de61362a61e0ad1257)) - by @ghiscoding

### Performance Improvements

* **export:** optimize Excel/PDF export variable row height handling ([#2681](https://github.com/ghiscoding/slickgrid-universal/issues/2681)) ([ebf49f2](https://github.com/ghiscoding/slickgrid-universal/commit/ebf49f2961632087bc480c27b9dc9344a8207a62)) - by @ghiscoding

## [10.8.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.2...v10.8.3) (2026-07-04)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.8.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.1...v10.8.2) (2026-06-20)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.8.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.0...v10.8.1) (2026-06-19)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.1...v10.8.0) (2026-06-13)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.0...v10.7.1) (2026-05-16)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.6.0...v10.7.0) (2026-05-09)

### Features

* **core:** add optional formatted data cache for large dataset exports and rendering ([#2563](https://github.com/ghiscoding/slickgrid-universal/issues/2563)) ([15e3ca0](https://github.com/ghiscoding/slickgrid-universal/commit/15e3ca0bf782d2c37f7eb8e08af93722cffbd530)) - by @ghiscoding

## [10.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.2...v10.6.0) (2026-05-02)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.5.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.1...v10.5.2) (2026-04-25)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.0...v10.5.1) (2026-04-22)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.2...v10.5.0) (2026-04-18)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.3.0...v10.4.0) (2026-04-02)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.2.0...v10.3.0) (2026-03-24)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.1...v10.2.0) (2026-03-14)

### Features

* **exports:** exclude hidden cols & add `includeHidden`, fix [#2453](https://github.com/ghiscoding/slickgrid-universal/issues/2453) ([#2455](https://github.com/ghiscoding/slickgrid-universal/issues/2455)) ([4ea7393](https://github.com/ghiscoding/slickgrid-universal/commit/4ea7393b7036c32afa28e7a53c701a30d55fd530)) - by @ghiscoding

## [10.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.0...v10.1.1) (2026-03-09)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.0.0...v10.1.0) (2026-03-07)

### Features

* **pdf-export:** add per-column styles, grouped column headers, configurable colors, document properties, and autoTableOptions callback ([#2413](https://github.com/ghiscoding/slickgrid-universal/issues/2413)) ([f4c86c0](https://github.com/ghiscoding/slickgrid-universal/commit/f4c86c06c493d5ad1dcf34e9ffab617c89c6ee52)) - by @jr01

## [10.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.13.0...v10.0.0) (2026-03-03)

**Note:** Version bump only for package @slickgrid-universal/pdf-export

## [10.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v10.0.0-beta.0) (2026-02-14)

### Features

* auto-enabled external resources with their associated flags ([#2362](https://github.com/ghiscoding/slickgrid-universal/issues/2362)) ([16dd8a7](https://github.com/ghiscoding/slickgrid-universal/commit/16dd8a77dd5d136a5a99321f0fc4c50571fdb0c0)) - by @ghiscoding

## [9.13.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v9.13.0) (2026-01-30)

### Features

* **export:** add new optional PDF Export package ([#2317](https://github.com/ghiscoding/slickgrid-universal/issues/2317)) ([42347f6](https://github.com/ghiscoding/slickgrid-universal/commit/42347f605388d3c080568d8bbe93dcf7c5ed1ff4)) - by @ghiscoding
