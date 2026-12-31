# Change Log
## All-in-One SlickGrid agnostic library, visit [Slickgrid-Universal](https://github.com/ghiscoding/slickgrid-universal) 📦🚀

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [11.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.2.0...v11.3.0) (2026-12-31)

**Note:** Version bump only for package slickgrid-react-demo

## [11.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.1.0...v11.2.0) (2026-12-09)

### Features

* create new Calculated Columns plugin ([#2963](https://github.com/ghiscoding/slickgrid-universal/issues/2963)) ([a014c84](https://github.com/ghiscoding/slickgrid-universal/commit/a014c84a145fe4caba7cf5545f43dda512ace55c)) - by @ghiscoding
* **formulas:** create new Formula Editor plugin ([#2716](https://github.com/ghiscoding/slickgrid-universal/issues/2716)) ([54c37b8](https://github.com/ghiscoding/slickgrid-universal/commit/54c37b8cac0a83a5ef6b1726955273a8256da12e)) - by @ghiscoding

### Bug Fixes

* **common:** improve screen reader narration and keyboard a11y ([#2966](https://github.com/ghiscoding/slickgrid-universal/issues/2966)) ([a90b49d](https://github.com/ghiscoding/slickgrid-universal/commit/a90b49d7defa61e6ed1a50d625607e968fe7451a)) - by @ghiscoding

## [11.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0...v11.1.0) (2026-11-28)

### Features

* **common:** add sticky headers to autoHeight grids ([#2934](https://github.com/ghiscoding/slickgrid-universal/issues/2934)) ([3cab0a5](https://github.com/ghiscoding/slickgrid-universal/commit/3cab0a5143dd9d11954e404cb580a558aa1ea862)) - by @ghiscoding
* **react,vue:** add row detail hosts for provider access ([#2933](https://github.com/ghiscoding/slickgrid-universal/issues/2933)) ([eae22f6](https://github.com/ghiscoding/slickgrid-universal/commit/eae22f6d79930b5f69e9af3bac5f44de3de53764)) - by @ghiscoding

### Bug Fixes

* **grid-state:** preserve preset column widths on initial resize ([#2959](https://github.com/ghiscoding/slickgrid-universal/issues/2959)) ([f86a87c](https://github.com/ghiscoding/slickgrid-universal/commit/f86a87c43aeb5fa607b29b0854028df87a88a976)) - by @ghiscoding
* keep rowspan cells visible on click and hover ([#2931](https://github.com/ghiscoding/slickgrid-universal/issues/2931)) ([7b86d46](https://github.com/ghiscoding/slickgrid-universal/commit/7b86d46c051e878977852c1bf468e0951ccd6c35)) - by @ghiscoding
* preserve date editor behavior with Tempo v1.6.0 ([#2960](https://github.com/ghiscoding/slickgrid-universal/issues/2960)) ([49700a5](https://github.com/ghiscoding/slickgrid-universal/commit/49700a527b1232215d58ce38911c8bc4c293fda8)) - by @ghiscoding
* **row-detail:** prevent blank Aurelia views after scrolling ([#2955](https://github.com/ghiscoding/slickgrid-universal/issues/2955)) ([3fdd4a1](https://github.com/ghiscoding/slickgrid-universal/commit/3fdd4a14922d94f22cd7a54013d448945aefaa51)) - by @ghiscoding

### Performance Improvements

* reuse rowspan hosts during vertical scrolling ([#2932](https://github.com/ghiscoding/slickgrid-universal/issues/2932)) ([37b2438](https://github.com/ghiscoding/slickgrid-universal/commit/37b2438a37cf8a6538e40c96e7c263a2f5d4b8a3)) - by @ghiscoding

## [11.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0-beta.0...v11.0.0) (2026-11-10)

### ⚠ BREAKING CHANGES

* **resizer:** measure resize by content with canvas, drop width ratios ([#2884](https://github.com/ghiscoding/slickgrid-universal/issues/2884))

### Features

* **resizer:** measure resize by content with canvas, drop width ratios ([#2884](https://github.com/ghiscoding/slickgrid-universal/issues/2884)) ([1394280](https://github.com/ghiscoding/slickgrid-universal/commit/139428040a76511d15a99b5ad77ff33a1dcdeb8a)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2870](https://github.com/ghiscoding/slickgrid-universal/issues/2870)) ([ce529c7](https://github.com/ghiscoding/slickgrid-universal/commit/ce529c7219885bc80d0d13726e3967a0177866c4)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2910](https://github.com/ghiscoding/slickgrid-universal/issues/2910)) ([5fadfe0](https://github.com/ghiscoding/slickgrid-universal/commit/5fadfe0f8791b76b5c298566f22d7f1bee1f2938)) - by @renovate-bot

## [11.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.3...v11.0.0-beta.0) (2026-10-27)

### ⚠ BREAKING CHANGES

* drop `rowTopOffsetRenderType` & Row Detail `renderMode` overlay ([#2834](https://github.com/ghiscoding/slickgrid-universal/issues/2834))
* **core:** drop SortableJS dependency ([#2634](https://github.com/ghiscoding/slickgrid-universal/issues/2634))
* **styles:** move optional package styles into their own packages ([#2817](https://github.com/ghiscoding/slickgrid-universal/issues/2817))
* omit excluded columns from Column Picker and Grid Menu DOM ([#2846](https://github.com/ghiscoding/slickgrid-universal/issues/2846))
* remove deprecated `positionOrder` option on all Menu plugins ([#2850](https://github.com/ghiscoding/slickgrid-universal/issues/2850))
* remove deprecated Cell and Context Menu option items ([#2848](https://github.com/ghiscoding/slickgrid-universal/issues/2848))
* replace deprecated ExtensionName enum with type ([#2845](https://github.com/ghiscoding/slickgrid-universal/issues/2845))
* **common:** replace deprecated menu `hide...` flags with `hideCommands` ([#2847](https://github.com/ghiscoding/slickgrid-universal/issues/2847))
* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782))
* **row-detail:** simplify DOM containers and CSS classes ([#2835](https://github.com/ghiscoding/slickgrid-universal/issues/2835))
* **deps:** upgrade i18next to v26 and react-i18next to v17 ([#2842](https://github.com/ghiscoding/slickgrid-universal/issues/2842))

### Features

* **common:** replace deprecated menu `hide...` flags with `hideCommands` ([#2847](https://github.com/ghiscoding/slickgrid-universal/issues/2847)) ([3d6a4c5](https://github.com/ghiscoding/slickgrid-universal/commit/3d6a4c5d187798e4bf9ab4359c257831cf6d0cac)) - by @ghiscoding
* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782)) ([be036fb](https://github.com/ghiscoding/slickgrid-universal/commit/be036fbc31b0677d4a4d0d87b2499e531baf285e)) - by @ghiscoding
* **pinning:** show pinning commands by default ([#2832](https://github.com/ghiscoding/slickgrid-universal/issues/2832)) ([3ca6efc](https://github.com/ghiscoding/slickgrid-universal/commit/3ca6efc7adde4c35f188e520f026985e082b1f55)) - by @ghiscoding
* remove deprecated Cell and Context Menu option items ([#2848](https://github.com/ghiscoding/slickgrid-universal/issues/2848)) ([b5905ff](https://github.com/ghiscoding/slickgrid-universal/commit/b5905ff4e006e83c276c8f011830a06bf2775424)) - by @ghiscoding
* **styles:** move optional package styles into their own packages ([#2817](https://github.com/ghiscoding/slickgrid-universal/issues/2817)) ([50a52a0](https://github.com/ghiscoding/slickgrid-universal/commit/50a52a03ccfd1e04a8ba1b20c7a1812a8df67a94)) - by @ghiscoding

### Bug Fixes

* always show Grid Menu "Clear all Pinning" command ([#2844](https://github.com/ghiscoding/slickgrid-universal/issues/2844)) ([2b96f77](https://github.com/ghiscoding/slickgrid-universal/commit/2b96f77ad5fee38a3581d20e4cb7eef5c1a6b3f8)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2823](https://github.com/ghiscoding/slickgrid-universal/issues/2823)) ([19333e8](https://github.com/ghiscoding/slickgrid-universal/commit/19333e8c79bb8c0455afc6691a09bd8f4f72501b)) - by @renovate-bot
* **deps:** upgrade i18next to v26 and react-i18next to v17 ([#2842](https://github.com/ghiscoding/slickgrid-universal/issues/2842)) ([421dbd6](https://github.com/ghiscoding/slickgrid-universal/commit/421dbd6295e043e96472ec55ac254b3109f55b1a)) - by @ghiscoding
* omit excluded columns from Column Picker and Grid Menu DOM ([#2846](https://github.com/ghiscoding/slickgrid-universal/issues/2846)) ([3000e55](https://github.com/ghiscoding/slickgrid-universal/commit/3000e55884df21d7088a944ffb01aa0530e2c6d3)) - by @ghiscoding

### Code Refactoring

* **core:** drop SortableJS dependency ([#2634](https://github.com/ghiscoding/slickgrid-universal/issues/2634)) ([ba5ab74](https://github.com/ghiscoding/slickgrid-universal/commit/ba5ab743fb6518d8c528c7f40ace05062f1fd814)) - by @ghiscoding
* drop `rowTopOffsetRenderType` & Row Detail `renderMode` overlay ([#2834](https://github.com/ghiscoding/slickgrid-universal/issues/2834)) ([a98acb1](https://github.com/ghiscoding/slickgrid-universal/commit/a98acb101ac9d631a929489310ec1b0b63c908cb)) - by @ghiscoding
* remove deprecated `positionOrder` option on all Menu plugins ([#2850](https://github.com/ghiscoding/slickgrid-universal/issues/2850)) ([1bd9c6d](https://github.com/ghiscoding/slickgrid-universal/commit/1bd9c6dfb9afd9f36696e33901914138042e5bf1)) - by @ghiscoding
* replace deprecated ExtensionName enum with type ([#2845](https://github.com/ghiscoding/slickgrid-universal/issues/2845)) ([1c95066](https://github.com/ghiscoding/slickgrid-universal/commit/1c950666ba0f817ff099c7d1bc9eaa4d121e6b8f)) - by @ghiscoding
* **row-detail:** simplify DOM containers and CSS classes ([#2835](https://github.com/ghiscoding/slickgrid-universal/issues/2835)) ([fc98a1f](https://github.com/ghiscoding/slickgrid-universal/commit/fc98a1f672264bb7a9280f3f8204f05cd89b4734)) - by @ghiscoding

## [10.11.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.2...v10.11.3) (2026-10-07)

### Bug Fixes

* **row-detail:** remount detached detail views after row reflow ([#2814](https://github.com/ghiscoding/slickgrid-universal/issues/2814)) ([86723d5](https://github.com/ghiscoding/slickgrid-universal/commit/86723d5fe9de8a89dd7095ca29b18658b52be572)) - by @ghiscoding

## [10.11.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.1...v10.11.2) (2026-10-01)

**Note:** Version bump only for package slickgrid-react-demo

## [10.11.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.0...v10.11.1) (2026-09-30)

### Bug Fixes

* **plugin:** hide open Row Detail when parent row is filtered out ([#2804](https://github.com/ghiscoding/slickgrid-universal/issues/2804)) ([85d6b37](https://github.com/ghiscoding/slickgrid-universal/commit/85d6b37b8c08d3dccf30ea1299243a6ddff7bbe3)) - by @ghiscoding

## [10.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.10.0...v10.11.0) (2026-09-15)

### Features

* **common:** add automatic height for multiline column headers ([#2780](https://github.com/ghiscoding/slickgrid-universal/issues/2780)) ([70ae771](https://github.com/ghiscoding/slickgrid-universal/commit/70ae771a38c43b12303b97f495172e2ad3cb98c0)) - by @ghiscoding

### Bug Fixes

* **row-detail:** auto-select overlay for transformed rows ([#2776](https://github.com/ghiscoding/slickgrid-universal/issues/2776)) ([e757539](https://github.com/ghiscoding/slickgrid-universal/commit/e757539c2d8e11cf24d594963d883226b44767d4)) - by @ghiscoding
* **selection:** preserve live previews for multi-row drag selection ([#2777](https://github.com/ghiscoding/slickgrid-universal/issues/2777)) ([9556ba1](https://github.com/ghiscoding/slickgrid-universal/commit/9556ba157b8c84e377883377c5e39718aa6d53b6)) - by @ghiscoding

### Performance Improvements

* **common:** improve Select All row selections toggling on large dataset by 9x faster ([#2785](https://github.com/ghiscoding/slickgrid-universal/issues/2785)) ([0ab9f41](https://github.com/ghiscoding/slickgrid-universal/commit/0ab9f41941fc157e73ea7da96f2240d9b66ed469)) - by @ghiscoding

## [10.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.9.0...v10.10.0) (2026-08-28)

### Features

* add configurable cell selection drag handle visibility ([#2747](https://github.com/ghiscoding/slickgrid-universal/issues/2747)) ([5e90446](https://github.com/ghiscoding/slickgrid-universal/commit/5e9044623515893dcec58bce81e251e3e30beffa)) - by @ghiscoding
* add core RTL support for headers and column resizing ([#2714](https://github.com/ghiscoding/slickgrid-universal/issues/2714)) ([a4807b2](https://github.com/ghiscoding/slickgrid-universal/commit/a4807b212ae6c120d79d1683d1e4b2d699fcb362)) - by @ghiscoding
* **export:** add opt-in includeColumnWidth for Excel and PDF exports ([#2697](https://github.com/ghiscoding/slickgrid-universal/issues/2697)) ([9919580](https://github.com/ghiscoding/slickgrid-universal/commit/99195806bd970f016d418ba15be9c86e6e0c33cb)) - by @ghiscoding
* **grid:** improve column reorder auto-scroll ([#2772](https://github.com/ghiscoding/slickgrid-universal/issues/2772)) ([ed4046b](https://github.com/ghiscoding/slickgrid-universal/commit/ed4046beaed16179848fd4c921396eea93dcff26)) - by @ghiscoding
* **selection:** add multi-range selection and drag handle options ([#2748](https://github.com/ghiscoding/slickgrid-universal/issues/2748)) ([88ffa93](https://github.com/ghiscoding/slickgrid-universal/commit/88ffa9332bd4b427f72c6e30d16e121c934ed9e9)), closes [#2752](https://github.com/ghiscoding/slickgrid-universal/issues/2752) - by @ghiscoding

### Bug Fixes

* canonicalize the frozen-row boundary across all comparison sites ([#2706](https://github.com/ghiscoding/slickgrid-universal/issues/2706)) ([694a7fe](https://github.com/ghiscoding/slickgrid-universal/commit/694a7fe64b072058fd36e5ceb4c67d87f6d93b5a)) - by @ghiscoding
* **common:** ignore secondary-button cell range drags ([#2756](https://github.com/ghiscoding/slickgrid-universal/issues/2756)) ([612be0b](https://github.com/ghiscoding/slickgrid-universal/commit/612be0b1864d25d9303ba6d8a275f4e8ddfee6e6)) - by @ghiscoding
* **common:** support Shift-click cell range selection ([#2757](https://github.com/ghiscoding/slickgrid-universal/issues/2757)) ([797ff45](https://github.com/ghiscoding/slickgrid-universal/commit/797ff454b597896a670b2f6d61b28c8a7ce35c6a)) - by @ghiscoding
* **demos:** disable RTL column reordering with SortableJS ([#2769](https://github.com/ghiscoding/slickgrid-universal/issues/2769)) ([602c17c](https://github.com/ghiscoding/slickgrid-universal/commit/602c17cc2daecbec0d62491db24312dcd61c36e7)) - by @ghiscoding
* **pagination:** dedupe duplicate onPaginationChanged within reset cycle ([c8a400f](https://github.com/ghiscoding/slickgrid-universal/commit/c8a400f4a5d4d92357661b9d06cac32eb668edbe)) - by @ghiscoding
* preserve caller-owned columns when disposing grids ([#2761](https://github.com/ghiscoding/slickgrid-universal/issues/2761)) ([4432e21](https://github.com/ghiscoding/slickgrid-universal/commit/4432e219f7eb2f66e425f8cc58915011aad65ecf)) - by @ghiscoding
* **row-detail:** support transform rows with overlay rendering ([#2738](https://github.com/ghiscoding/slickgrid-universal/issues/2738)) ([acd2e33](https://github.com/ghiscoding/slickgrid-universal/commit/acd2e33b011d7591d3f5d549c7dce895bb23cd4a)) - by @ghiscoding
* **row-detail:** synchronize framework rendering without microtasks ([#2740](https://github.com/ghiscoding/slickgrid-universal/issues/2740)) ([bb111ed](https://github.com/ghiscoding/slickgrid-universal/commit/bb111ed75f04cc7a44b4136f20bc7f94403d698a)) - by @ghiscoding
* **rowspan:** support rowTopOffsetRenderType transform ([#2739](https://github.com/ghiscoding/slickgrid-universal/issues/2739)) ([12daf7f](https://github.com/ghiscoding/slickgrid-universal/commit/12daf7fa6a22fefe3d5bfb225c86fca8b35bcca2)) - by @ghiscoding
* **selection:** allow drag handle to shrink cell selection ([#2729](https://github.com/ghiscoding/slickgrid-universal/issues/2729)) ([55d0d46](https://github.com/ghiscoding/slickgrid-universal/commit/55d0d46cf2e3f4bcd6999885898298773bfb7591)) - by @ghiscoding
* **selection:** sync active cell with selected range ([#2759](https://github.com/ghiscoding/slickgrid-universal/issues/2759)) ([c042e85](https://github.com/ghiscoding/slickgrid-universal/commit/c042e85727266ec8da60485de70d0c3ff03aca32)) - by @ghiscoding
* **utils:** allow empty arrays to override defaults ([#2758](https://github.com/ghiscoding/slickgrid-universal/issues/2758)) ([986464d](https://github.com/ghiscoding/slickgrid-universal/commit/986464dda1fd621967e84aa7b1083f09c5814077)) - by @ghiscoding

## [10.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.3...v10.9.0) (2026-08-03)

### Features

* add `keepComponentAlive` to all 4 framework Row Detail plugins ([#2653](https://github.com/ghiscoding/slickgrid-universal/issues/2653)) ([37d3238](https://github.com/ghiscoding/slickgrid-universal/commit/37d323801007f2f7f7a3536c2526f1ae0470c5ec)) - by @ghiscoding
* **core:** add variable row height support ([#2650](https://github.com/ghiscoding/slickgrid-universal/issues/2650)) ([fd5d3e2](https://github.com/ghiscoding/slickgrid-universal/commit/fd5d3e262a04db3a16b3750f2da417e19dc633a9)) - by @ghiscoding

### Bug Fixes

* **exports:** add new variable row height to Excel/PDF Export Services ([#2677](https://github.com/ghiscoding/slickgrid-universal/issues/2677)) ([66d8876](https://github.com/ghiscoding/slickgrid-universal/commit/66d88767e5bfe706de2e08de61362a61e0ad1257)) - by @ghiscoding
* Row Detail `keepComponentAlive` duplicates and render race timing issue ([#2655](https://github.com/ghiscoding/slickgrid-universal/issues/2655)) ([4dff5d6](https://github.com/ghiscoding/slickgrid-universal/commit/4dff5d6935f86e0f5daef229344cdfd67c3532d6)) - by @ghiscoding

### Performance Improvements

* **export:** optimize Excel/PDF export variable row height handling ([#2681](https://github.com/ghiscoding/slickgrid-universal/issues/2681)) ([ebf49f2](https://github.com/ghiscoding/slickgrid-universal/commit/ebf49f2961632087bc480c27b9dc9344a8207a62)) - by @ghiscoding

## [10.8.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.2...v10.8.3) (2026-07-04)

**Note:** Version bump only for package slickgrid-react-demo

## [10.8.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.1...v10.8.2) (2026-06-20)

**Note:** Version bump only for package slickgrid-react-demo

## [10.8.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.0...v10.8.1) (2026-06-19)

**Note:** Version bump only for package slickgrid-react-demo

## [10.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.1...v10.8.0) (2026-06-13)

### Features

* **TreeData:** add maxVisibleDepth option + runtime API ([#2591](https://github.com/ghiscoding/slickgrid-universal/issues/2591)) ([fa2f5ef](https://github.com/ghiscoding/slickgrid-universal/commit/fa2f5ef0f07cd4c7c2e25aaed8139baa5b23f2e4)) - by @ghiscoding
* **web-mcp:** add optional WebMCP resource/plugin, demo & tests ([#2599](https://github.com/ghiscoding/slickgrid-universal/issues/2599)) ([94d7183](https://github.com/ghiscoding/slickgrid-universal/commit/94d7183891fe74d69e96c0750f39eeafc0355fdb)) - by @ghiscoding

### Bug Fixes

* updating columns should include internal plugin columns ([#2607](https://github.com/ghiscoding/slickgrid-universal/issues/2607)) ([968e643](https://github.com/ghiscoding/slickgrid-universal/commit/968e643552d5792b3ad19bf7a4bfc0b6ecb1b0f6)) - by @ghiscoding

### Performance Improvements

* drop `un-flatten-tree` dep & optimize Tree Data utils by ~3x perf ([#2601](https://github.com/ghiscoding/slickgrid-universal/issues/2601)) ([573c2c1](https://github.com/ghiscoding/slickgrid-universal/commit/573c2c12e203d0c504a83b4b6b5e7a6c51f46f52)) - by @ghiscoding

## [10.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.0...v10.7.1) (2026-05-16)

### Bug Fixes

* **regression:** grouping with other hidden columns should still work ([#2585](https://github.com/ghiscoding/slickgrid-universal/issues/2585)) ([e69f68d](https://github.com/ghiscoding/slickgrid-universal/commit/e69f68ddc99234c3e6a1e11058583a34c4230ea9)) - by @ghiscoding

## [10.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.6.0...v10.7.0) (2026-05-09)

### Features

* provide default callbacks for Row Move plugin when null ([#2577](https://github.com/ghiscoding/slickgrid-universal/issues/2577)) ([6e866a2](https://github.com/ghiscoding/slickgrid-universal/commit/6e866a263cf2db8d368b7c0ee9b59f23939393ed)) - by @ghiscoding

### Bug Fixes

* **regression:** Grid Presets should preserve column widths, fix [#2562](https://github.com/ghiscoding/slickgrid-universal/issues/2562) ([#2564](https://github.com/ghiscoding/slickgrid-universal/issues/2564)) ([90aab93](https://github.com/ghiscoding/slickgrid-universal/commit/90aab938af4cac4e54e2aa93844281a7aa4202ff)) - by @ghiscoding
* respect `multiSelect` in checkbox and row keyboard selection ([#2573](https://github.com/ghiscoding/slickgrid-universal/issues/2573)) ([c684ea6](https://github.com/ghiscoding/slickgrid-universal/commit/c684ea6f59c2b1975057057338b92e09b0a76518)) - by @ghiscoding

## [10.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.2...v10.6.0) (2026-05-02)

### Features

* add Grouping/TreeData option to `toggleOnNodeTitle` ([#2552](https://github.com/ghiscoding/slickgrid-universal/issues/2552)) ([3ab60f1](https://github.com/ghiscoding/slickgrid-universal/commit/3ab60f1b3002623a32a2a804190415debe1eac0e)) - by @ghiscoding

## [10.5.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.1...v10.5.2) (2026-04-25)

**Note:** Version bump only for package slickgrid-react-demo

## [10.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.0...v10.5.1) (2026-04-22)

**Note:** Version bump only for package slickgrid-react-demo

## [10.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.2...v10.5.0) (2026-04-18)

**Note:** Version bump only for package slickgrid-react-demo

## [10.4.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.0...v10.4.2) (2026-04-03)

**Note:** Version bump only for package slickgrid-react-demo

## [10.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.3.0...v10.4.0) (2026-04-02)

### Features

* create new optional SQL Backend Service package ([#2504](https://github.com/ghiscoding/slickgrid-universal/issues/2504)) ([b506522](https://github.com/ghiscoding/slickgrid-universal/commit/b50652267d335bb0fcd1deb635d1b5e05541705b)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2516](https://github.com/ghiscoding/slickgrid-universal/issues/2516)) ([2fbf34e](https://github.com/ghiscoding/slickgrid-universal/commit/2fbf34e280ff39976e239abe5b2ee81e248ca72f)) - by @renovate-bot

## [10.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.2.0...v10.3.0) (2026-03-24)

### Features

* create new Ms Fluent UI Theme ([#2491](https://github.com/ghiscoding/slickgrid-universal/issues/2491)) ([31d185a](https://github.com/ghiscoding/slickgrid-universal/commit/31d185aa5c35d8ad4c1d3c479571c702c300a8b6)) - by @ghiscoding

### Bug Fixes

* allow opening Context Menu from anywhere in viewport ([#2485](https://github.com/ghiscoding/slickgrid-universal/issues/2485)) ([572005c](https://github.com/ghiscoding/slickgrid-universal/commit/572005cce3c72534299daafcb39416257dc88676)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2494](https://github.com/ghiscoding/slickgrid-universal/issues/2494)) ([cd8c6b2](https://github.com/ghiscoding/slickgrid-universal/commit/cd8c6b2f35d3265900ef1f21805b10c435b4ea18)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2496](https://github.com/ghiscoding/slickgrid-universal/issues/2496)) ([123188f](https://github.com/ghiscoding/slickgrid-universal/commit/123188f160d28f0f2140b8d88727bde406f0be27)) - by @renovate-bot

## [10.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.1...v10.2.0) (2026-03-14)

### Features

* add Grid Menu option to `hideColumnPicker` ([#2445](https://github.com/ghiscoding/slickgrid-universal/issues/2445)) ([afc109f](https://github.com/ghiscoding/slickgrid-universal/commit/afc109fd5974af98eacd42130dd42492fb14389b)) - by @ghiscoding

### Bug Fixes

* **a11y:** use spacebar or arrow left/right to open/close Tree/Grouping ([#2448](https://github.com/ghiscoding/slickgrid-universal/issues/2448)) ([7e3b901](https://github.com/ghiscoding/slickgrid-universal/commit/7e3b90125c1514748a6e706ccfd89e35b158be82)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2468](https://github.com/ghiscoding/slickgrid-universal/issues/2468)) ([76c11d4](https://github.com/ghiscoding/slickgrid-universal/commit/76c11d422284b564fb6048552b3d32696cdffcb3)) - by @renovate-bot

## [10.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.0...v10.1.1) (2026-03-09)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2440](https://github.com/ghiscoding/slickgrid-universal/issues/2440)) ([e4aaa75](https://github.com/ghiscoding/slickgrid-universal/commit/e4aaa75a35111c403e7c7a2d24873186e1e774a5)) - by @renovate-bot

## [10.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.0.0...v10.1.0) (2026-03-07)

### Bug Fixes

* better grid disposing to decrease detached elements ([#2436](https://github.com/ghiscoding/slickgrid-universal/issues/2436)) ([8cab898](https://github.com/ghiscoding/slickgrid-universal/commit/8cab898168281bf671a2317dcdc7e70c040c60ac)) - by @ghiscoding
* column reordering shouldn't lose hidden columns, fixes [#2432](https://github.com/ghiscoding/slickgrid-universal/issues/2432) ([#2433](https://github.com/ghiscoding/slickgrid-universal/issues/2433)) ([f11662f](https://github.com/ghiscoding/slickgrid-universal/commit/f11662f066222707ce5040cdacdbd2382bdd7a73)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2437](https://github.com/ghiscoding/slickgrid-universal/issues/2437)) ([a168ac6](https://github.com/ghiscoding/slickgrid-universal/commit/a168ac6e9d148625d1d72ee6a75222fe8dc4e99e)) - by @renovate-bot

## [10.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.13.0...v10.0.0) (2026-03-03)

### Features

* significant improvement to accessibility (a11y), fixes [#2376](https://github.com/ghiscoding/slickgrid-universal/issues/2376) ([#2393](https://github.com/ghiscoding/slickgrid-universal/issues/2393)) ([402c182](https://github.com/ghiscoding/slickgrid-universal/commit/402c18246de2bc181864eef30aeff0e3814ef29a)) - by @ghiscoding

## [10.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v10.0.0-beta.0) (2026-02-14)

### ⚠ BREAKING CHANGES

* migrate Row/Hybrid Selection flag into a single `enableSelection` flag (#2331)
* drop Cell/Row Selection Models & keep only HybridSelectionModel (#2330)
* remove all Deprecated code (#2302)
* drop OperatorType enums and keep only type literal (#2301)
* replacing multiple TypeScript `enum` with `type` to decrease build size (#2300)
* make Row Detail plugin as optional in all framework wrappers (#2291)
* switch to column `hidden` property and always keep all columns (#2281)

### Features

* add custom menu slot renderers ([#2375](https://github.com/ghiscoding/slickgrid-universal/issues/2375)) ([7ebbda5](https://github.com/ghiscoding/slickgrid-universal/commit/7ebbda58233bb5ce94b81b5b2b578af0ea6a068d)) - by @ghiscoding
* auto-enabled external resources with their associated flags ([#2362](https://github.com/ghiscoding/slickgrid-universal/issues/2362)) ([16dd8a7](https://github.com/ghiscoding/slickgrid-universal/commit/16dd8a77dd5d136a5a99321f0fc4c50571fdb0c0)) - by @ghiscoding
* drop Cell/Row Selection Models & keep only HybridSelectionModel ([#2330](https://github.com/ghiscoding/slickgrid-universal/issues/2330)) ([4398cf4](https://github.com/ghiscoding/slickgrid-universal/commit/4398cf42e03f6971b81db8cea4ed11138c0aa452)) - by @ghiscoding
* make Row Detail plugin as optional in all framework wrappers ([#2291](https://github.com/ghiscoding/slickgrid-universal/issues/2291)) ([fa1a14c](https://github.com/ghiscoding/slickgrid-universal/commit/fa1a14c16c987bfaf7725c46e8114b20ea5a505d)) - by @ghiscoding
* migrate Row/Hybrid Selection flag into a single `enableSelection` flag ([#2331](https://github.com/ghiscoding/slickgrid-universal/issues/2331)) ([5be5e6a](https://github.com/ghiscoding/slickgrid-universal/commit/5be5e6a862ecd024cf43d404769d65c6c1dd335e)) - by @ghiscoding
* switch to column `hidden` property and always keep all columns ([#2281](https://github.com/ghiscoding/slickgrid-universal/issues/2281)) ([075c649](https://github.com/ghiscoding/slickgrid-universal/commit/075c64961cb7400500df46b792866d39fba2d9e0)) - by @ghiscoding
* **tooltip:** add global tooltip observation for non-grid elements ([#2371](https://github.com/ghiscoding/slickgrid-universal/issues/2371)) ([1bbc8de](https://github.com/ghiscoding/slickgrid-universal/commit/1bbc8de895e370843286eadd08574efc552ad8fd)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2292](https://github.com/ghiscoding/slickgrid-universal/issues/2292)) ([21da957](https://github.com/ghiscoding/slickgrid-universal/commit/21da95702f44739a9f1b226e305c18a1fa64000f)) - by @renovate-bot
* **plugin:** SlickCustomTooltip should work with parent+child tooltips ([#2374](https://github.com/ghiscoding/slickgrid-universal/issues/2374)) ([8af7f45](https://github.com/ghiscoding/slickgrid-universal/commit/8af7f45eb19f0a00da2f3de7c729504be7d043eb)) - by @ghiscoding
* remove all Deprecated code ([#2302](https://github.com/ghiscoding/slickgrid-universal/issues/2302)) ([f42c46c](https://github.com/ghiscoding/slickgrid-universal/commit/f42c46cd1f05b5c72c62f552f124b5bfe776f8b0)) - by @ghiscoding

### Code Refactoring

* drop OperatorType enums and keep only type literal ([#2301](https://github.com/ghiscoding/slickgrid-universal/issues/2301)) ([5dd0807](https://github.com/ghiscoding/slickgrid-universal/commit/5dd08079460dc9af798ab29527997a6d4b31abdd)) - by @ghiscoding
* replacing multiple TypeScript `enum` with `type` to decrease build size ([#2300](https://github.com/ghiscoding/slickgrid-universal/issues/2300)) ([ea79395](https://github.com/ghiscoding/slickgrid-universal/commit/ea79395cf663b3abce8e43cf27ba6ffea7cfe113)) - by @ghiscoding

## [9.13.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v9.13.0) (2026-01-30)

### Features

* **export:** add new optional PDF Export package ([#2317](https://github.com/ghiscoding/slickgrid-universal/issues/2317)) ([42347f6](https://github.com/ghiscoding/slickgrid-universal/commit/42347f605388d3c080568d8bbe93dcf7c5ed1ff4)) - by @ghiscoding

### Bug Fixes

* allow single row selection via click without checkbox column ([#2311](https://github.com/ghiscoding/slickgrid-universal/issues/2311)) ([b2c6594](https://github.com/ghiscoding/slickgrid-universal/commit/b2c659445c5c39b2b76613c113cef833bdd99f97)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2292](https://github.com/ghiscoding/slickgrid-universal/issues/2292)) ([21da957](https://github.com/ghiscoding/slickgrid-universal/commit/21da95702f44739a9f1b226e305c18a1fa64000f)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2320](https://github.com/ghiscoding/slickgrid-universal/issues/2320)) ([9d9f7ad](https://github.com/ghiscoding/slickgrid-universal/commit/9d9f7ad9c0d2b7b3ee768b8061dfd646dc75bb81)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2342](https://github.com/ghiscoding/slickgrid-universal/issues/2342)) ([3b2a921](https://github.com/ghiscoding/slickgrid-universal/commit/3b2a921ff5cae8de5da78f36d7a625fa79eeb557)) - by @renovate-bot
* only assign CellRangeSelector when Hybrid has `dragToSelect` set ([#2329](https://github.com/ghiscoding/slickgrid-universal/issues/2329)) ([a941819](https://github.com/ghiscoding/slickgrid-universal/commit/a941819649dfa1b54f7887603b930cab27d67c3a)) - by @ghiscoding

## [9.12.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.11.0...v9.12.0) (2025-12-29)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2266](https://github.com/ghiscoding/slickgrid-universal/issues/2266)) ([6af2da6](https://github.com/ghiscoding/slickgrid-universal/commit/6af2da683bd8890d13eff73416105bf18617a8af)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2288](https://github.com/ghiscoding/slickgrid-universal/issues/2288)) ([67c0630](https://github.com/ghiscoding/slickgrid-universal/commit/67c0630e4a95a65954d841d9b2176352a65cf9ef)) - by @renovate-bot

## [9.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.10.0...v9.11.0) (2025-11-24)

### Features

* add new `autoEditByKeypress` to open editor by typing a char, fix [#2185](https://github.com/ghiscoding/slickgrid-universal/issues/2185) ([#2236](https://github.com/ghiscoding/slickgrid-universal/issues/2236)) ([7e3b6e3](https://github.com/ghiscoding/slickgrid-universal/commit/7e3b6e35eed15bd37dc7d14d71f4b42bc82084dd)) - by @ghiscoding
* add new Cell/Row override to Hybrid Selection Model ([#2229](https://github.com/ghiscoding/slickgrid-universal/issues/2229)) ([1471ebb](https://github.com/ghiscoding/slickgrid-universal/commit/1471ebb361bd2d302db7c1cc5e4f14cd06ce6f0c)) - by @ghiscoding

### Bug Fixes

* add full event Types to Slickgrid-React/Vue ([4766128](https://github.com/ghiscoding/slickgrid-universal/commit/476612899f73f699531b6eef421e9fd055de2380)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2225](https://github.com/ghiscoding/slickgrid-universal/issues/2225)) ([095de1b](https://github.com/ghiscoding/slickgrid-universal/commit/095de1beeb9f906b0dcddf4819dfeb64bdae68d3)) - by @renovate-bot

## [9.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.9.0...v9.10.0) (2025-11-04)

### Features

* Drag-Fill capability and Hybrid SelectionModel plugin ([#2162](https://github.com/ghiscoding/slickgrid-universal/issues/2162)) ([bb8fb3e](https://github.com/ghiscoding/slickgrid-universal/commit/bb8fb3ee83210755b36713764972c02ad658c12c)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2182](https://github.com/ghiscoding/slickgrid-universal/issues/2182)) ([52525e7](https://github.com/ghiscoding/slickgrid-universal/commit/52525e781538c3bed6857f6b791b26cb43240d19)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2187](https://github.com/ghiscoding/slickgrid-universal/issues/2187)) ([cc7d86f](https://github.com/ghiscoding/slickgrid-universal/commit/cc7d86f96de613355f32fd987f6e4fccee96c549)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2218](https://github.com/ghiscoding/slickgrid-universal/issues/2218)) ([da0dfe3](https://github.com/ghiscoding/slickgrid-universal/commit/da0dfe37ccfabc3ac7d13c25e8615c0674363358)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2221](https://github.com/ghiscoding/slickgrid-universal/issues/2221)) ([e9ed934](https://github.com/ghiscoding/slickgrid-universal/commit/e9ed93490303f5eaa85cf05402e26ef7b9ae60d8)) - by @renovate-bot
* **deps:** update dependency react-i18next to v16 ([#2175](https://github.com/ghiscoding/slickgrid-universal/issues/2175)) ([bf03c42](https://github.com/ghiscoding/slickgrid-universal/commit/bf03c4278cd7c35b8dcd7c6335d900493d24c464)) - by @ghiscoding
* **react:** remove unnecessary dep `regenerator-runtime`, fixes [#2200](https://github.com/ghiscoding/slickgrid-universal/issues/2200) ([#2202](https://github.com/ghiscoding/slickgrid-universal/issues/2202)) ([e775108](https://github.com/ghiscoding/slickgrid-universal/commit/e7751084aa33cc5f6bb331676d580efeeac9dd51)) - by @ghiscoding
* toggling Row Detail under a Group should become out of viewport ([#2170](https://github.com/ghiscoding/slickgrid-universal/issues/2170)) ([d14f057](https://github.com/ghiscoding/slickgrid-universal/commit/d14f057c358b5fdf34252e83067c2747d57ce826)) - by @ghiscoding

## [9.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.8.0...v9.9.0) (2025-09-20)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2126](https://github.com/ghiscoding/slickgrid-universal/issues/2126)) ([3654051](https://github.com/ghiscoding/slickgrid-universal/commit/3654051fafe91e52e7943d836000f72f8d075c91)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2151](https://github.com/ghiscoding/slickgrid-universal/issues/2151)) ([36e1b83](https://github.com/ghiscoding/slickgrid-universal/commit/36e1b834aa1c44682f314cea93205dc5b388f1a2)) - by @renovate-bot
* make Row Detail plugin work with Grouping ([#2165](https://github.com/ghiscoding/slickgrid-universal/issues/2165)) ([af51395](https://github.com/ghiscoding/slickgrid-universal/commit/af51395d3c73fab7afdcfc2abe0282847b442f71)) - by @ghiscoding

## [9.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.7.0...v9.8.0) (2025-08-23)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2108](https://github.com/ghiscoding/slickgrid-universal/issues/2108)) ([816e329](https://github.com/ghiscoding/slickgrid-universal/commit/816e329cda60c637fccac3e17707669559a8177b)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2122](https://github.com/ghiscoding/slickgrid-universal/issues/2122)) ([fe0a878](https://github.com/ghiscoding/slickgrid-universal/commit/fe0a8788ab8942edd19f33751baa952b22fa8154)) - by @renovate-bot

## [9.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.6.1...v9.7.0) (2025-08-12)

### Features

* add Grouping to Grid State ([#2101](https://github.com/ghiscoding/slickgrid-universal/issues/2101)) ([df23257](https://github.com/ghiscoding/slickgrid-universal/commit/df23257d8435fa4f14a5bfec732fe00ad11a0606)) - by @ghiscoding
* add Tree Data Lazy Loading option ([#2090](https://github.com/ghiscoding/slickgrid-universal/issues/2090)) ([ae7bde8](https://github.com/ghiscoding/slickgrid-universal/commit/ae7bde8b6827fdb07839222cd97d8bcc33c77d49)) - by @ghiscoding

### Bug Fixes

* `initiallyCollapsed` should work with hierarchical tree dataset ([#2083](https://github.com/ghiscoding/slickgrid-universal/issues/2083)) ([e676246](https://github.com/ghiscoding/slickgrid-universal/commit/e676246d0f1305eb17b9ba6818cd81783eab8cce)) - by @ghiscoding
* deprecate `mdi-...px` (icon size) and `text-color-...` ([#2089](https://github.com/ghiscoding/slickgrid-universal/issues/2089)) ([3b24a18](https://github.com/ghiscoding/slickgrid-universal/commit/3b24a187503dfb0b71b3adf3faa9a4622bf2b962)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2102](https://github.com/ghiscoding/slickgrid-universal/issues/2102)) ([6c7559c](https://github.com/ghiscoding/slickgrid-universal/commit/6c7559c60889596d8a028d517cba2e73d773073e)) - by @renovate-bot

### Performance Improvements

* improve expand/collapse all tree data items ([#2098](https://github.com/ghiscoding/slickgrid-universal/issues/2098)) ([45c6ead](https://github.com/ghiscoding/slickgrid-universal/commit/45c6ead12b1bc638c10f14134ff1d268d480df75)) - by @ghiscoding

## [9.6.1](https://github.com/ghiscoding/slickgrid-universal/compare/v9.6.0...v9.6.1) (2025-07-27)

**Note:** Version bump only for package slickgrid-react-demo

## [9.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.5.0...v9.6.0) (2025-07-27)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2069](https://github.com/ghiscoding/slickgrid-universal/issues/2069)) ([f23a2e1](https://github.com/ghiscoding/slickgrid-universal/commit/f23a2e17b8d31b4ed10416f49bc5b12b13bf449d)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2072](https://github.com/ghiscoding/slickgrid-universal/issues/2072)) ([5c11fb9](https://github.com/ghiscoding/slickgrid-universal/commit/5c11fb9bea0dfcc4c2b9d04de4238aeb69f2e2c7)) - by @renovate-bot

## [9.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.4.0...v9.5.0) (2025-07-19)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2060](https://github.com/ghiscoding/slickgrid-universal/issues/2060)) ([cb39ab2](https://github.com/ghiscoding/slickgrid-universal/commit/cb39ab2dbb9e2203f1c1d6615566b7922eb4aa3b)) - by @renovate-bot

## [9.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.3.0...v9.4.0) (2025-07-12)

**Note:** Version bump only for package slickgrid-react-demo

## [9.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.2.0...v9.3.0) (2025-07-05)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2042](https://github.com/ghiscoding/slickgrid-universal/issues/2042)) ([7f183a8](https://github.com/ghiscoding/slickgrid-universal/commit/7f183a897789623b3568d6a3506e14141022d22a)) - by @renovate-bot
* **filters:** Grid State/Presets text filter w/operator+empty value ([#2012](https://github.com/ghiscoding/slickgrid-universal/issues/2012)) ([6af9737](https://github.com/ghiscoding/slickgrid-universal/commit/6af97370e6feae65d7efb5767df5a3f549673a9d)) - by @ghiscoding

## [9.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.1.0...v9.2.0) (2025-06-14)

### Bug Fixes

* **deps:** update react and vuejs dependencies ([#2007](https://github.com/ghiscoding/slickgrid-universal/issues/2007)) ([d5aae1c](https://github.com/ghiscoding/slickgrid-universal/commit/d5aae1c520ade1ea22a05ec951df6b98c5f62922)) - by @renovate-bot

## [9.1.0](https://github.com/ghiscoding/slickgrid-react/compare/v9.0.3...v9.1.0) (2025-05-31)

### Features

* Composite Editor should support cell selection ([#1990](https://github.com/ghiscoding/slickgrid-react/issues/1990)) ([0a7ab6e](https://github.com/ghiscoding/slickgrid-react/commit/0a7ab6e3b59176a3d4a6af67bdca8c31b681aad3)), closes [#1987](https://github.com/ghiscoding/slickgrid-react/issues/1987) - by @wscherphof

### Bug Fixes

* **deps:** update react and vuejs dependencies ([#1989](https://github.com/ghiscoding/slickgrid-react/issues/1989)) ([a74c8b0](https://github.com/ghiscoding/slickgrid-react/commit/a74c8b0db48fa13d52c5f47f5ef10d5d90915cf8)) - by @renovate-bot

## [9.0.3](https://github.com/ghiscoding/slickgrid-react/compare/v9.0.2...v9.0.3) (2025-05-16)

**Note:** Version bump only for package slickgrid-react-demo

## [9.0.2](https://github.com/ghiscoding/slickgrid-react/compare/v9.0.0...v9.0.2) (2025-05-16)

**Note:** Version bump only for package slickgrid-react-demo

## [9.0.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.14.0...v9.0.0) (2025-05-10)

### ⚠ BREAKING CHANGES

* remove Arrow pointer from Custom Tooltip (#1964)
* prepare next major release v9.0 (#1947)

### Features

* prepare next major release v9.0 ([#1947](https://github.com/ghiscoding/slickgrid-react/issues/1947)) ([0bbc398](https://github.com/ghiscoding/slickgrid-react/commit/0bbc39803c6956f74f6a6b46dc39eb3a97ec84a5)) - by @ghiscoding

### Bug Fixes

* incorrect grid container box size calculation border not showing ([#1961](https://github.com/ghiscoding/slickgrid-react/issues/1961)) ([237ae51](https://github.com/ghiscoding/slickgrid-react/commit/237ae51cbf406c3dd93078cd44f98f3f35d4bd58)) - by @ghiscoding
* remove Arrow pointer from Custom Tooltip ([#1964](https://github.com/ghiscoding/slickgrid-react/issues/1964)) ([018169d](https://github.com/ghiscoding/slickgrid-react/commit/018169df816441d0a8d780299ecabbc81163caba)) - by @ghiscoding
* Row Detail open/close multiple times should always re-render ([#1959](https://github.com/ghiscoding/slickgrid-react/issues/1959)) ([8b1437c](https://github.com/ghiscoding/slickgrid-react/commit/8b1437cab5c1a445406414157adacef78854862c)) - by @ghiscoding
