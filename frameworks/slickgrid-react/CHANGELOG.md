# Change Log
## All-in-One SlickGrid agnostic library, visit [Slickgrid-Universal](https://github.com/ghiscoding/slickgrid-universal) 📦🚀

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [11.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.2.0...v11.3.0) (2026-12-31)

### Features

* add isClick to grid selection events ([#3026](https://github.com/ghiscoding/slickgrid-universal/issues/3026)) ([19060bf](https://github.com/ghiscoding/slickgrid-universal/commit/19060bf8610fb5f5164fb829366320ad228d27ba)) - by @ghiscoding
* **core:** add disableHeaderSort() to pause header sorting ([#3023](https://github.com/ghiscoding/slickgrid-universal/issues/3023)) ([68bf9b4](https://github.com/ghiscoding/slickgrid-universal/commit/68bf9b46b7c044dc33c32cbe6d140db31491409c)) - by @ghiscoding
* **core:** add editorAllow for per-cell inline editing ([#3025](https://github.com/ghiscoding/slickgrid-universal/issues/3025)) ([604a6be](https://github.com/ghiscoding/slickgrid-universal/commit/604a6be5b3562e716e5d52440e5341881606af56)) - by @ghiscoding
* **grid:** support inline styles in formatter results ([#3022](https://github.com/ghiscoding/slickgrid-universal/issues/3022)) ([a419a6d](https://github.com/ghiscoding/slickgrid-universal/commit/a419a6dd9cfa5653839b50b8516ad8364f78a314)) - by @ghiscoding

### Bug Fixes

* restore column dragging and clipboard behavior ([#3009](https://github.com/ghiscoding/slickgrid-universal/issues/3009)) ([e8d3024](https://github.com/ghiscoding/slickgrid-universal/commit/e8d30241ba649544e5ed112d35363cf0783770ee)) - by @ghiscoding

## [11.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.1.0...v11.2.0) (2026-12-09)

### Features

* create new Calculated Columns plugin ([#2963](https://github.com/ghiscoding/slickgrid-universal/issues/2963)) ([a014c84](https://github.com/ghiscoding/slickgrid-universal/commit/a014c84a145fe4caba7cf5545f43dda512ace55c)) - by @ghiscoding
* **formulas:** create new Formula Editor plugin ([#2716](https://github.com/ghiscoding/slickgrid-universal/issues/2716)) ([54c37b8](https://github.com/ghiscoding/slickgrid-universal/commit/54c37b8cac0a83a5ef6b1726955273a8256da12e)) - by @ghiscoding

### Bug Fixes

* allow menus to mount inside custom dialogs ([#2975](https://github.com/ghiscoding/slickgrid-universal/issues/2975)) ([3f33bff](https://github.com/ghiscoding/slickgrid-universal/commit/3f33bff625baf32291d38a7515bfb315f5fe2459)) - by @ghiscoding
* **common:** improve screen reader narration and keyboard a11y ([#2966](https://github.com/ghiscoding/slickgrid-universal/issues/2966)) ([a90b49d](https://github.com/ghiscoding/slickgrid-universal/commit/a90b49d7defa61e6ed1a50d625607e968fe7451a)) - by @ghiscoding
* **tooltip:** fall back to grid container when observed selector is empty ([#2992](https://github.com/ghiscoding/slickgrid-universal/issues/2992)) ([1e96260](https://github.com/ghiscoding/slickgrid-universal/commit/1e962606692027e2630fa14771803c42a9766861)) - by @ghiscoding

## [11.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0...v11.1.0) (2026-11-28)

### Features

* **common:** add sticky headers to autoHeight grids ([#2934](https://github.com/ghiscoding/slickgrid-universal/issues/2934)) ([3cab0a5](https://github.com/ghiscoding/slickgrid-universal/commit/3cab0a5143dd9d11954e404cb580a558aa1ea862)) - by @ghiscoding
* **draggable-grouping:** allow custom chip sort comparers ([#2952](https://github.com/ghiscoding/slickgrid-universal/issues/2952)) ([453385f](https://github.com/ghiscoding/slickgrid-universal/commit/453385ffe7194278e753ab3efe53f83921f18d24)) - by @ghiscoding
* **react,vue:** add row detail hosts for provider access ([#2933](https://github.com/ghiscoding/slickgrid-universal/issues/2933)) ([eae22f6](https://github.com/ghiscoding/slickgrid-universal/commit/eae22f6d79930b5f69e9af3bac5f44de3de53764)) - by @ghiscoding

### Bug Fixes

* **grid-state:** preserve preset column widths on initial resize ([#2959](https://github.com/ghiscoding/slickgrid-universal/issues/2959)) ([f86a87c](https://github.com/ghiscoding/slickgrid-universal/commit/f86a87c43aeb5fa607b29b0854028df87a88a976)) - by @ghiscoding
* **resizer:** account for group totals and refreshed data ([#2930](https://github.com/ghiscoding/slickgrid-universal/issues/2930)) ([3ae2582](https://github.com/ghiscoding/slickgrid-universal/commit/3ae2582794d5a54971aeac07a5180b88840cab10)) - by @ghiscoding

## [11.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0-beta.0...v11.0.0) (2026-11-10)

> [!NOTE]
> ### Please visit the [v11.0.0](https://github.com/ghiscoding/slickgrid-universal/releases/tag/v11.0.0) GitHub release for more details about the migration.

### ⚠ BREAKING CHANGES

* consolidate container services with shared Map storage ([#2886](https://github.com/ghiscoding/slickgrid-universal/issues/2886))
* **resizer:** measure resize by content with canvas, drop width ratios ([#2884](https://github.com/ghiscoding/slickgrid-universal/issues/2884))
* simplify wrappers and scope dataset copying to Salesforce ([#2918](https://github.com/ghiscoding/slickgrid-universal/issues/2918))

### Features

* **resizer:** measure resize by content with canvas, drop width ratios ([#2884](https://github.com/ghiscoding/slickgrid-universal/issues/2884)) ([1394280](https://github.com/ghiscoding/slickgrid-universal/commit/139428040a76511d15a99b5ad77ff33a1dcdeb8a)) - by @ghiscoding
* **tree-data:** enable multi-column sorting ([#2917](https://github.com/ghiscoding/slickgrid-universal/issues/2917)) ([ca7e696](https://github.com/ghiscoding/slickgrid-universal/commit/ca7e696e11a387179f0cafdd6b2e629dec378144)) - by @ghiscoding

### Bug Fixes

* **export:** use exported column & row positions for Excel cell merges ([#2901](https://github.com/ghiscoding/slickgrid-universal/issues/2901)) ([c611a01](https://github.com/ghiscoding/slickgrid-universal/commit/c611a0173a315b048d3f5e89357e150851f24e24)) - by @ghiscoding
* **styles:** footer row 1px offset & single footer border variable ([#2882](https://github.com/ghiscoding/slickgrid-universal/issues/2882)) ([4525844](https://github.com/ghiscoding/slickgrid-universal/commit/45258442569be5070269760f8ffc4e6b6dda9d72)) - by @ghiscoding

### Performance Improvements

* **sorting:** reduce comparer overhead and fix tree multi-sort & tie handling ([#2880](https://github.com/ghiscoding/slickgrid-universal/issues/2880)) ([93ddc67](https://github.com/ghiscoding/slickgrid-universal/commit/93ddc671e31f32623768931cb90909f746e0ffaa)) - by @ghiscoding
* **tree-data:** index tree lookups and share tree dataset sorting ([#2881](https://github.com/ghiscoding/slickgrid-universal/issues/2881)) ([5b2a7f3](https://github.com/ghiscoding/slickgrid-universal/commit/5b2a7f349a955ee390893a6704ab676bae4032e5)) - by @ghiscoding

### Code Refactoring

* consolidate container services with shared Map storage ([#2886](https://github.com/ghiscoding/slickgrid-universal/issues/2886)) ([ed1fd00](https://github.com/ghiscoding/slickgrid-universal/commit/ed1fd0092376d6c8eb993de7601573063f5c9b87)) - by @ghiscoding
* simplify wrappers and scope dataset copying to Salesforce ([#2918](https://github.com/ghiscoding/slickgrid-universal/issues/2918)) ([1cc4c66](https://github.com/ghiscoding/slickgrid-universal/commit/1cc4c66d0be9900e0010cf0171cd93997a52276d)) - by @ghiscoding

## [11.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.3...v11.0.0-beta.0) (2026-10-27)

### ⚠ BREAKING CHANGES

* **state:** deduplicate pinning in Grid State and presets ([#2831](https://github.com/ghiscoding/slickgrid-universal/issues/2831))
* drop `rowTopOffsetRenderType` & Row Detail `renderMode` overlay ([#2834](https://github.com/ghiscoding/slickgrid-universal/issues/2834))
* **core:** drop SortableJS dependency ([#2634](https://github.com/ghiscoding/slickgrid-universal/issues/2634))
* **styles:** move optional package styles into their own packages ([#2817](https://github.com/ghiscoding/slickgrid-universal/issues/2817))
* omit excluded columns from Column Picker and Grid Menu DOM ([#2846](https://github.com/ghiscoding/slickgrid-universal/issues/2846))
* refactor!: drop `clipboardWriteOverride` use native Clipboard API ([#2855](https://github.com/ghiscoding/slickgrid-universal/issues/2855))
* remove columnSort in favor of columnListBuilder ([#2863](https://github.com/ghiscoding/slickgrid-universal/issues/2863))
* remove deprecated `positionOrder` option on all Menu plugins ([#2850](https://github.com/ghiscoding/slickgrid-universal/issues/2850))
* remove deprecated Cell and Context Menu option items ([#2848](https://github.com/ghiscoding/slickgrid-universal/issues/2848))
* **common:** remove deprecated DataView CSP APIs ([#2849](https://github.com/ghiscoding/slickgrid-universal/issues/2849))
* replace deprecated ExtensionName enum with type ([#2845](https://github.com/ghiscoding/slickgrid-universal/issues/2845))
* **common:** replace deprecated menu `hide...` flags with `hideCommands` ([#2847](https://github.com/ghiscoding/slickgrid-universal/issues/2847))
* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782))
* **row-detail:** simplify DOM containers and CSS classes ([#2835](https://github.com/ghiscoding/slickgrid-universal/issues/2835))
* **common:** speed up virtual scroll render, drop onBeforeAppendCell ([#2852](https://github.com/ghiscoding/slickgrid-universal/issues/2852))
* **deps:** upgrade i18next to v26 and react-i18next to v17 ([#2842](https://github.com/ghiscoding/slickgrid-universal/issues/2842))
* **angular:** upgrade to ngx-translate v18 ([#2840](https://github.com/ghiscoding/slickgrid-universal/issues/2840))

### Features

* **common:** add `iconSet` grid option to support Fluent menu icons ([#2843](https://github.com/ghiscoding/slickgrid-universal/issues/2843)) ([d845226](https://github.com/ghiscoding/slickgrid-universal/commit/d8452263b45ba92130ca48d4b17478a5984aa00e)) - by @ghiscoding
* **common:** replace deprecated menu `hide...` flags with `hideCommands` ([#2847](https://github.com/ghiscoding/slickgrid-universal/issues/2847)) ([3d6a4c5](https://github.com/ghiscoding/slickgrid-universal/commit/3d6a4c5d187798e4bf9ab4359c257831cf6d0cac)) - by @ghiscoding
* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782)) ([be036fb](https://github.com/ghiscoding/slickgrid-universal/commit/be036fbc31b0677d4a4d0d87b2499e531baf285e)) - by @ghiscoding
* **pinning:** show pinning commands by default ([#2832](https://github.com/ghiscoding/slickgrid-universal/issues/2832)) ([3ca6efc](https://github.com/ghiscoding/slickgrid-universal/commit/3ca6efc7adde4c35f188e520f026985e082b1f55)) - by @ghiscoding
* **pinning:** unify validation error callbacks ([#2833](https://github.com/ghiscoding/slickgrid-universal/issues/2833)) ([31412a0](https://github.com/ghiscoding/slickgrid-universal/commit/31412a001e800625993fe9e427528bf42fae6305)) - by @ghiscoding
* remove columnSort in favor of columnListBuilder ([#2863](https://github.com/ghiscoding/slickgrid-universal/issues/2863)) ([76a23e0](https://github.com/ghiscoding/slickgrid-universal/commit/76a23e033449f7e4619dfad8f48b82190fd35489)) - by @ghiscoding
* remove deprecated Cell and Context Menu option items ([#2848](https://github.com/ghiscoding/slickgrid-universal/issues/2848)) ([b5905ff](https://github.com/ghiscoding/slickgrid-universal/commit/b5905ff4e006e83c276c8f011830a06bf2775424)) - by @ghiscoding
* **styles:** move optional package styles into their own packages ([#2817](https://github.com/ghiscoding/slickgrid-universal/issues/2817)) ([50a52a0](https://github.com/ghiscoding/slickgrid-universal/commit/50a52a03ccfd1e04a8ba1b20c7a1812a8df67a94)) - by @ghiscoding

### Bug Fixes

* allow menu divider objects without a command ([#2864](https://github.com/ghiscoding/slickgrid-universal/issues/2864)) ([b324e06](https://github.com/ghiscoding/slickgrid-universal/commit/b324e06a97fcd3928275a8cb8729b3cff2bbfd2b)) - by @ghiscoding
* always show Grid Menu "Clear all Pinning" command ([#2844](https://github.com/ghiscoding/slickgrid-universal/issues/2844)) ([2b96f77](https://github.com/ghiscoding/slickgrid-universal/commit/2b96f77ad5fee38a3581d20e4cb7eef5c1a6b3f8)) - by @ghiscoding
* **deps:** upgrade i18next to v26 and react-i18next to v17 ([#2842](https://github.com/ghiscoding/slickgrid-universal/issues/2842)) ([421dbd6](https://github.com/ghiscoding/slickgrid-universal/commit/421dbd6295e043e96472ec55ac254b3109f55b1a)) - by @ghiscoding
* omit excluded columns from Column Picker and Grid Menu DOM ([#2846](https://github.com/ghiscoding/slickgrid-universal/issues/2846)) ([3000e55](https://github.com/ghiscoding/slickgrid-universal/commit/3000e55884df21d7088a944ffb01aa0530e2c6d3)) - by @ghiscoding
* **row-detail:** align panels with padding rows and prevent orphan rows ([#2837](https://github.com/ghiscoding/slickgrid-universal/issues/2837)) ([7ced46e](https://github.com/ghiscoding/slickgrid-universal/commit/7ced46e6c5731eb629f6a10fac5308f5b43b565a)) - by @ghiscoding
* **state:** deduplicate pinning in Grid State and presets ([#2831](https://github.com/ghiscoding/slickgrid-universal/issues/2831)) ([844dc75](https://github.com/ghiscoding/slickgrid-universal/commit/844dc754bc42eeb145ebe50663d17d782aa72d49)) - by @ghiscoding

### Performance Improvements

* **common:** speed up virtual scroll render, drop onBeforeAppendCell ([#2852](https://github.com/ghiscoding/slickgrid-universal/issues/2852)) ([a5c2e19](https://github.com/ghiscoding/slickgrid-universal/commit/a5c2e195668ae66dc31281dea31848fb590a0de0)) - by @ghiscoding
* **export:** reduce HTML decoding and Excel processing overhead ([#2868](https://github.com/ghiscoding/slickgrid-universal/issues/2868)) ([ac0d2a0](https://github.com/ghiscoding/slickgrid-universal/commit/ac0d2a093b413a771c4fa4533803e598fc447206)) - by @ghiscoding

### Code Refactoring

* **angular:** upgrade to ngx-translate v18 ([#2840](https://github.com/ghiscoding/slickgrid-universal/issues/2840)) ([66ff4cf](https://github.com/ghiscoding/slickgrid-universal/commit/66ff4cf11f409684c0e11f03b1a4d15ee6363801)) - by @ghiscoding
* **common:** remove deprecated DataView CSP APIs ([#2849](https://github.com/ghiscoding/slickgrid-universal/issues/2849)) ([3d5a388](https://github.com/ghiscoding/slickgrid-universal/commit/3d5a388f714536309896ea18c123b14021574857)) - by @ghiscoding
* **core:** drop SortableJS dependency ([#2634](https://github.com/ghiscoding/slickgrid-universal/issues/2634)) ([ba5ab74](https://github.com/ghiscoding/slickgrid-universal/commit/ba5ab743fb6518d8c528c7f40ace05062f1fd814)) - by @ghiscoding
* drop `rowTopOffsetRenderType` & Row Detail `renderMode` overlay ([#2834](https://github.com/ghiscoding/slickgrid-universal/issues/2834)) ([a98acb1](https://github.com/ghiscoding/slickgrid-universal/commit/a98acb101ac9d631a929489310ec1b0b63c908cb)) - by @ghiscoding
* refactor!: drop `clipboardWriteOverride` use native Clipboard API ([#2855](https://github.com/ghiscoding/slickgrid-universal/issues/2855)) ([46240e6](https://github.com/ghiscoding/slickgrid-universal/commit/46240e63f529be0edbc4f2bff82dcf1e11736304)) - by @ghiscoding
* remove deprecated `positionOrder` option on all Menu plugins ([#2850](https://github.com/ghiscoding/slickgrid-universal/issues/2850)) ([1bd9c6d](https://github.com/ghiscoding/slickgrid-universal/commit/1bd9c6dfb9afd9f36696e33901914138042e5bf1)) - by @ghiscoding
* replace deprecated ExtensionName enum with type ([#2845](https://github.com/ghiscoding/slickgrid-universal/issues/2845)) ([1c95066](https://github.com/ghiscoding/slickgrid-universal/commit/1c950666ba0f817ff099c7d1bc9eaa4d121e6b8f)) - by @ghiscoding
* **row-detail:** simplify DOM containers and CSS classes ([#2835](https://github.com/ghiscoding/slickgrid-universal/issues/2835)) ([fc98a1f](https://github.com/ghiscoding/slickgrid-universal/commit/fc98a1f672264bb7a9280f3f8204f05cd89b4734)) - by @ghiscoding

## [10.11.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.2...v10.11.3) (2026-10-07)

**Note:** Version bump only for package slickgrid-react

## [10.11.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.1...v10.11.2) (2026-10-01)

**Note:** Version bump only for package slickgrid-react

## [10.11.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.0...v10.11.1) (2026-09-30)

**Note:** Version bump only for package slickgrid-react

## [10.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.10.0...v10.11.0) (2026-09-15)

### Features

* **common:** add automatic height for multiline column headers ([#2780](https://github.com/ghiscoding/slickgrid-universal/issues/2780)) ([70ae771](https://github.com/ghiscoding/slickgrid-universal/commit/70ae771a38c43b12303b97f495172e2ad3cb98c0)) - by @ghiscoding

### Bug Fixes

* **common:** rename changeColumnsArrangement to applyColumnLayout ([#2779](https://github.com/ghiscoding/slickgrid-universal/issues/2779)) ([33bfbb1](https://github.com/ghiscoding/slickgrid-universal/commit/33bfbb1d2bf19e446d96a9fa85f7faca292c7310)) - by @ghiscoding
* **row-detail:** auto-select overlay for transformed rows ([#2776](https://github.com/ghiscoding/slickgrid-universal/issues/2776)) ([e757539](https://github.com/ghiscoding/slickgrid-universal/commit/e757539c2d8e11cf24d594963d883226b44767d4)) - by @ghiscoding

## [10.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.9.0...v10.10.0) (2026-08-28)

### Features

* add configurable cell selection drag handle visibility ([#2747](https://github.com/ghiscoding/slickgrid-universal/issues/2747)) ([5e90446](https://github.com/ghiscoding/slickgrid-universal/commit/5e9044623515893dcec58bce81e251e3e30beffa)) - by @ghiscoding
* **export:** add opt-in includeColumnWidth for Excel and PDF exports ([#2697](https://github.com/ghiscoding/slickgrid-universal/issues/2697)) ([9919580](https://github.com/ghiscoding/slickgrid-universal/commit/99195806bd970f016d418ba15be9c86e6e0c33cb)) - by @ghiscoding
* **selection:** add multi-range selection and drag handle options ([#2748](https://github.com/ghiscoding/slickgrid-universal/issues/2748)) ([88ffa93](https://github.com/ghiscoding/slickgrid-universal/commit/88ffa9332bd4b427f72c6e30d16e121c934ed9e9)), closes [#2752](https://github.com/ghiscoding/slickgrid-universal/issues/2752) - by @ghiscoding

### Bug Fixes

* **common:** expose programmatic Excel copy command ([#2760](https://github.com/ghiscoding/slickgrid-universal/issues/2760)) ([3ba474c](https://github.com/ghiscoding/slickgrid-universal/commit/3ba474c6aa334f36e3299e0bf1a5ae43ba650c61)) - by @ghiscoding
* **common:** support Shift-click cell range selection ([#2757](https://github.com/ghiscoding/slickgrid-universal/issues/2757)) ([797ff45](https://github.com/ghiscoding/slickgrid-universal/commit/797ff454b597896a670b2f6d61b28c8a7ce35c6a)) - by @ghiscoding
* **core:** sync plugin-added columns to Aurelia & Vue bindings ([#2725](https://github.com/ghiscoding/slickgrid-universal/issues/2725)) ([92cd645](https://github.com/ghiscoding/slickgrid-universal/commit/92cd6453d48848aff73fe2aacf5aa9c7087aa6ff)) - by @ghiscoding
* **events:** preserve CustomEvents in React and Vue wrappers ([#2762](https://github.com/ghiscoding/slickgrid-universal/issues/2762)) ([68cadaa](https://github.com/ghiscoding/slickgrid-universal/commit/68cadaa259822cc78cc54eb09ca3af4331ed9898)) - by @ghiscoding
* preserve caller-owned columns when disposing grids ([#2761](https://github.com/ghiscoding/slickgrid-universal/issues/2761)) ([4432e21](https://github.com/ghiscoding/slickgrid-universal/commit/4432e219f7eb2f66e425f8cc58915011aad65ecf)) - by @ghiscoding
* **row-detail:** support transform rows with overlay rendering ([#2738](https://github.com/ghiscoding/slickgrid-universal/issues/2738)) ([acd2e33](https://github.com/ghiscoding/slickgrid-universal/commit/acd2e33b011d7591d3f5d549c7dce895bb23cd4a)) - by @ghiscoding
* **rowspan:** support rowTopOffsetRenderType transform ([#2739](https://github.com/ghiscoding/slickgrid-universal/issues/2739)) ([12daf7f](https://github.com/ghiscoding/slickgrid-universal/commit/12daf7fa6a22fefe3d5bfb225c86fca8b35bcca2)) - by @ghiscoding
* **security:** prevent prototype pollution in dynamic lookups ([#2742](https://github.com/ghiscoding/slickgrid-universal/issues/2742)) ([a7bb92c](https://github.com/ghiscoding/slickgrid-universal/commit/a7bb92cac206948b1b3405ae04a43dee61922e6c)) - by @ghiscoding
* **selection:** sync active cell with selected range ([#2759](https://github.com/ghiscoding/slickgrid-universal/issues/2759)) ([c042e85](https://github.com/ghiscoding/slickgrid-universal/commit/c042e85727266ec8da60485de70d0c3ff03aca32)) - by @ghiscoding
* **utils:** allow empty arrays to override defaults ([#2758](https://github.com/ghiscoding/slickgrid-universal/issues/2758)) ([986464d](https://github.com/ghiscoding/slickgrid-universal/commit/986464dda1fd621967e84aa7b1083f09c5814077)) - by @ghiscoding

## [10.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.3...v10.9.0) (2026-08-03)

### Features

* add `keepComponentAlive` to all 4 framework Row Detail plugins ([#2653](https://github.com/ghiscoding/slickgrid-universal/issues/2653)) ([37d3238](https://github.com/ghiscoding/slickgrid-universal/commit/37d323801007f2f7f7a3536c2526f1ae0470c5ec)) - by @ghiscoding
* **core:** add variable row height support ([#2650](https://github.com/ghiscoding/slickgrid-universal/issues/2650)) ([fd5d3e2](https://github.com/ghiscoding/slickgrid-universal/commit/fd5d3e262a04db3a16b3750f2da417e19dc633a9)) - by @ghiscoding
* onBeforeCellEdit hook for RowBasedEditing plugin ([#2646](https://github.com/ghiscoding/slickgrid-universal/issues/2646)) ([a893dca](https://github.com/ghiscoding/slickgrid-universal/commit/a893dcaf6a8e024a21e235d6dbc8da27c5fa9a2b)) - by @zewa666

### Bug Fixes

* **exports:** add new variable row height to Excel/PDF Export Services ([#2677](https://github.com/ghiscoding/slickgrid-universal/issues/2677)) ([66d8876](https://github.com/ghiscoding/slickgrid-universal/commit/66d88767e5bfe706de2e08de61362a61e0ad1257)) - by @ghiscoding

## [10.8.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.2...v10.8.3) (2026-07-04)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2638](https://github.com/ghiscoding/slickgrid-universal/issues/2638)) ([a0954eb](https://github.com/ghiscoding/slickgrid-universal/commit/a0954eb0c9004e43e85dfc8fdcee4aad1c05ed55)) - by @renovate-bot

## [10.8.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.1...v10.8.2) (2026-06-20)

**Note:** Version bump only for package slickgrid-react

## [10.8.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.0...v10.8.1) (2026-06-19)

### Bug Fixes

* **React:** assign CustomDataView to SharedService, fixes [#2614](https://github.com/ghiscoding/slickgrid-universal/issues/2614) ([#2617](https://github.com/ghiscoding/slickgrid-universal/issues/2617)) ([03637e4](https://github.com/ghiscoding/slickgrid-universal/commit/03637e4ac4240f1183c1a0c790c5d8397fd67349)) - by @ghiscoding

## [10.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.1...v10.8.0) (2026-06-13)

### Features

* **TreeData:** add maxVisibleDepth option + runtime API ([#2591](https://github.com/ghiscoding/slickgrid-universal/issues/2591)) ([fa2f5ef](https://github.com/ghiscoding/slickgrid-universal/commit/fa2f5ef0f07cd4c7c2e25aaed8139baa5b23f2e4)) - by @ghiscoding
* **web-mcp:** add optional WebMCP resource/plugin, demo & tests ([#2599](https://github.com/ghiscoding/slickgrid-universal/issues/2599)) ([94d7183](https://github.com/ghiscoding/slickgrid-universal/commit/94d7183891fe74d69e96c0750f39eeafc0355fdb)) - by @ghiscoding

### Bug Fixes

* onBeforeSort should be cancellable from Header Menu ([#2610](https://github.com/ghiscoding/slickgrid-universal/issues/2610)) ([e524a14](https://github.com/ghiscoding/slickgrid-universal/commit/e524a1402c87e66092da7e426ab23626673968c2)) - by @ghiscoding
* updating columns should include internal plugin columns ([#2607](https://github.com/ghiscoding/slickgrid-universal/issues/2607)) ([968e643](https://github.com/ghiscoding/slickgrid-universal/commit/968e643552d5792b3ad19bf7a4bfc0b6ecb1b0f6)) - by @ghiscoding

## [10.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.0...v10.7.1) (2026-05-16)

### Bug Fixes

* **regression:** grouping with other hidden columns should still work ([#2585](https://github.com/ghiscoding/slickgrid-universal/issues/2585)) ([e69f68d](https://github.com/ghiscoding/slickgrid-universal/commit/e69f68ddc99234c3e6a1e11058583a34c4230ea9)) - by @ghiscoding

## [10.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.6.0...v10.7.0) (2026-05-09)

### Features

* **core:** add optional formatted data cache for large dataset exports and rendering ([#2563](https://github.com/ghiscoding/slickgrid-universal/issues/2563)) ([15e3ca0](https://github.com/ghiscoding/slickgrid-universal/commit/15e3ca0bf782d2c37f7eb8e08af93722cffbd530)) - by @ghiscoding
* provide default callbacks for Row Move plugin when null ([#2577](https://github.com/ghiscoding/slickgrid-universal/issues/2577)) ([6e866a2](https://github.com/ghiscoding/slickgrid-universal/commit/6e866a263cf2db8d368b7c0ee9b59f23939393ed)) - by @ghiscoding

### Bug Fixes

* respect `multiSelect` in checkbox and row keyboard selection ([#2573](https://github.com/ghiscoding/slickgrid-universal/issues/2573)) ([c684ea6](https://github.com/ghiscoding/slickgrid-universal/commit/c684ea6f59c2b1975057057338b92e09b0a76518)) - by @ghiscoding

## [10.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.2...v10.6.0) (2026-05-02)

### Features

* add Grouping/TreeData option to `toggleOnNodeTitle` ([#2552](https://github.com/ghiscoding/slickgrid-universal/issues/2552)) ([3ab60f1](https://github.com/ghiscoding/slickgrid-universal/commit/3ab60f1b3002623a32a2a804190415debe1eac0e)) - by @ghiscoding
* onAfterDelete hook for rowBasedEditing ([#2557](https://github.com/ghiscoding/slickgrid-universal/issues/2557)) ([d9412ab](https://github.com/ghiscoding/slickgrid-universal/commit/d9412ab9e33e019475a98cf6b270276b27d0de0a)) - by @zewa666

## [10.5.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.1...v10.5.2) (2026-04-25)

**Note:** Version bump only for package slickgrid-react

## [10.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.0...v10.5.1) (2026-04-22)

**Note:** Version bump only for package slickgrid-react

## [10.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.2...v10.5.0) (2026-04-18)

**Note:** Version bump only for package slickgrid-react

## [10.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.3.0...v10.4.0) (2026-04-02)

### Features

* create new optional SQL Backend Service package ([#2504](https://github.com/ghiscoding/slickgrid-universal/issues/2504)) ([b506522](https://github.com/ghiscoding/slickgrid-universal/commit/b50652267d335bb0fcd1deb635d1b5e05541705b)) - by @ghiscoding

## [10.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.2.0...v10.3.0) (2026-03-24)

### Features

* create new Ms Fluent UI Theme ([#2491](https://github.com/ghiscoding/slickgrid-universal/issues/2491)) ([31d185a](https://github.com/ghiscoding/slickgrid-universal/commit/31d185aa5c35d8ad4c1d3c479571c702c300a8b6)) - by @ghiscoding

### Bug Fixes

* allow opening Context Menu from anywhere in viewport ([#2485](https://github.com/ghiscoding/slickgrid-universal/issues/2485)) ([572005c](https://github.com/ghiscoding/slickgrid-universal/commit/572005cce3c72534299daafcb39416257dc88676)) - by @ghiscoding
* rename internal icons from .mdi to .sgi class (to fix new Theme w/o MDI icon set) ([#2489](https://github.com/ghiscoding/slickgrid-universal/issues/2489)) ([d7222f6](https://github.com/ghiscoding/slickgrid-universal/commit/d7222f6a051fd01b71c108531c477335f4e65804)) - by @ghiscoding

## [10.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.1...v10.2.0) (2026-03-14)

### Features

* add `columnListBuilder` to ColumnPicker/GridMenu ([#2442](https://github.com/ghiscoding/slickgrid-universal/issues/2442)) ([0e439dc](https://github.com/ghiscoding/slickgrid-universal/commit/0e439dcf1c212bfbfa22eb6d93ddbd5b6b6c67d6)) - by @ghiscoding
* add Grid Menu option to `hideColumnPicker` ([#2445](https://github.com/ghiscoding/slickgrid-universal/issues/2445)) ([afc109f](https://github.com/ghiscoding/slickgrid-universal/commit/afc109fd5974af98eacd42130dd42492fb14389b)) - by @ghiscoding

## [10.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.0...v10.1.1) (2026-03-09)

**Note:** Version bump only for package slickgrid-react

## [10.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.0.0...v10.1.0) (2026-03-07)

### Features

* **pdf-export:** add per-column styles, grouped column headers, configurable colors, document properties, and autoTableOptions callback ([#2413](https://github.com/ghiscoding/slickgrid-universal/issues/2413)) ([f4c86c0](https://github.com/ghiscoding/slickgrid-universal/commit/f4c86c06c493d5ad1dcf34e9ffab617c89c6ee52)) - by @jr01

### Bug Fixes

* better grid disposing to decrease detached elements ([#2436](https://github.com/ghiscoding/slickgrid-universal/issues/2436)) ([8cab898](https://github.com/ghiscoding/slickgrid-universal/commit/8cab898168281bf671a2317dcdc7e70c040c60ac)) - by @ghiscoding

## [10.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.13.0...v10.0.0) (2026-03-03)

> [!NOTE]
> ### Please visit the [v10.0.0](https://github.com/ghiscoding/slickgrid-universal/releases/tag/v10.0.0) GitHub release for more details about the migration.

### ⚠ BREAKING CHANGES
*pulled from v10.0.0-beta.0*

* **angular:** migrate Angular-Slickgrid to Zoneless (#2341)
* **angular:** migrate Angular-Slickgrid to Standalone Component (#2339)
* upgrade to Angular 21 (#2338)
* migrate Row/Hybrid Selection flag into a single `enableSelection` flag (#2331)
* drop Cell/Row Selection Models & keep only HybridSelectionModel (#2330)
* remove all Deprecated code (#2302)
* drop OperatorType enums and keep only type literal (#2301)
* replacing multiple TypeScript `enum` with `type` to decrease build size (#2300)
* drop FieldType enums and keep only field type literal (#2299)
* **vue:** rename `v-model:data` to `v-model:dataset` (#2298)
* make Row Detail plugin as optional in all framework wrappers (#2291)
* rewrite Grid Menu positioning using CSS flexbox instead of width and calc() (#2282)
* switch to column `hidden` property and always keep all columns (#2281)

### Features

* add AbortSignal support for Promise-based backend services ([#2358](https://github.com/ghiscoding/slickgrid-universal/issues/2358)) ([6f44a60](https://github.com/ghiscoding/slickgrid-universal/commit/6f44a6022e8eb69aeb93345f60839d7349679cf7)) - by @ghiscoding
* significant improvement to accessibility (a11y), fixes [#2376](https://github.com/ghiscoding/slickgrid-universal/issues/2376) ([#2393](https://github.com/ghiscoding/slickgrid-universal/issues/2393)) ([402c182](https://github.com/ghiscoding/slickgrid-universal/commit/402c18246de2bc181864eef30aeff0e3814ef29a)) - by @ghiscoding

### Bug Fixes

* **tooltip:** allow observing multiple containers with tooltips ([#2381](https://github.com/ghiscoding/slickgrid-universal/issues/2381)) ([5b2be3b](https://github.com/ghiscoding/slickgrid-universal/commit/5b2be3b19abb591673f00ffba77bec1aa36dd033)) - by @ghiscoding

## [10.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v10.0.0-beta.0) (2026-02-14)

### ⚠ BREAKING CHANGES

* **angular** upgrade to Angular 21 (#2338)
* migrate Row/Hybrid Selection flag into a single `enableSelection` flag (#2331)
* drop Cell/Row Selection Models & keep only HybridSelectionModel (#2330)
* remove all Deprecated code (#2302)
* drop OperatorType enums and keep only type literal (#2301)
* replacing multiple TypeScript `enum` with `type` to decrease build size (#2300)
* **vue** rename `v-model:data` to `v-model:dataset` (#2298)
* make Row Detail plugin as optional in all framework wrappers (#2291)
* rewrite Grid Menu using CSS flexbox instead of width and calc() (#2282)
* switch to column `hidden` property and always keep all columns (#2281)

### Features

* add custom menu slot renderers ([#2375](https://github.com/ghiscoding/slickgrid-universal/issues/2375)) ([7ebbda5](https://github.com/ghiscoding/slickgrid-universal/commit/7ebbda58233bb5ce94b81b5b2b578af0ea6a068d)) - by @ghiscoding
* auto-enabled external resources with their associated flags ([#2362](https://github.com/ghiscoding/slickgrid-universal/issues/2362)) ([16dd8a7](https://github.com/ghiscoding/slickgrid-universal/commit/16dd8a77dd5d136a5a99321f0fc4c50571fdb0c0)) - by @ghiscoding
* drop Cell/Row Selection Models & keep only HybridSelectionModel ([#2330](https://github.com/ghiscoding/slickgrid-universal/issues/2330)) ([4398cf4](https://github.com/ghiscoding/slickgrid-universal/commit/4398cf42e03f6971b81db8cea4ed11138c0aa452)) - by @ghiscoding
* make Row Detail plugin as optional in all framework wrappers ([#2291](https://github.com/ghiscoding/slickgrid-universal/issues/2291)) ([fa1a14c](https://github.com/ghiscoding/slickgrid-universal/commit/fa1a14c16c987bfaf7725c46e8114b20ea5a505d)) - by @ghiscoding
* migrate Row/Hybrid Selection flag into a single `enableSelection` flag ([#2331](https://github.com/ghiscoding/slickgrid-universal/issues/2331)) ([5be5e6a](https://github.com/ghiscoding/slickgrid-universal/commit/5be5e6a862ecd024cf43d404769d65c6c1dd335e)) - by @ghiscoding
* **vue** rename `v-model:data` to `v-model:dataset` ([#2298](https://github.com/ghiscoding/slickgrid-universal/issues/2298)) ([34f42f2](https://github.com/ghiscoding/slickgrid-universal/commit/34f42f2d14c9a1b39a2695c8a885ff2bee53d0b5)) - by @ghiscoding
* switch to column `hidden` property and always keep all columns ([#2281](https://github.com/ghiscoding/slickgrid-universal/issues/2281)) ([075c649](https://github.com/ghiscoding/slickgrid-universal/commit/075c64961cb7400500df46b792866d39fba2d9e0)) - by @ghiscoding
* **angular** upgrade to Angular 21 ([#2338](https://github.com/ghiscoding/slickgrid-universal/issues/2338)) ([012def2](https://github.com/ghiscoding/slickgrid-universal/commit/012def265a4e5cb0738ea211d073df129a2eecd9)) - by @ghiscoding

### Bug Fixes

* **plugin:** SlickCustomTooltip should work with parent+child tooltips ([#2374](https://github.com/ghiscoding/slickgrid-universal/issues/2374)) ([8af7f45](https://github.com/ghiscoding/slickgrid-universal/commit/8af7f45eb19f0a00da2f3de7c729504be7d043eb)) - by @ghiscoding
* remove all Deprecated code ([#2302](https://github.com/ghiscoding/slickgrid-universal/issues/2302)) ([f42c46c](https://github.com/ghiscoding/slickgrid-universal/commit/f42c46cd1f05b5c72c62f552f124b5bfe776f8b0)) - by @ghiscoding

### Code Refactoring

* drop OperatorType enums and keep only type literal ([#2301](https://github.com/ghiscoding/slickgrid-universal/issues/2301)) ([5dd0807](https://github.com/ghiscoding/slickgrid-universal/commit/5dd08079460dc9af798ab29527997a6d4b31abdd)) - by @ghiscoding
* replacing multiple TypeScript `enum` with `type` to decrease build size ([#2300](https://github.com/ghiscoding/slickgrid-universal/issues/2300)) ([ea79395](https://github.com/ghiscoding/slickgrid-universal/commit/ea79395cf663b3abce8e43cf27ba6ffea7cfe113)) - by @ghiscoding
* rewrite Grid Menu using CSS flexbox instead of width and calc() ([#2282](https://github.com/ghiscoding/slickgrid-universal/issues/2282)) ([2f5141a](https://github.com/ghiscoding/slickgrid-universal/commit/2f5141a12a765510e30a7155a7bf714e3462cfc1)) - by @ghiscoding

## [9.13.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v9.13.0) (2026-01-30)

### Features

* deprecate `rowSelectionOptions` and rename to `selectionOptions` ([#2325](https://github.com/ghiscoding/slickgrid-universal/issues/2325)) ([ec4d546](https://github.com/ghiscoding/slickgrid-universal/commit/ec4d546b3e0c76edcd12899b16a1f9403550cf0c)) - by @ghiscoding
* **export:** add new optional PDF Export package ([#2317](https://github.com/ghiscoding/slickgrid-universal/issues/2317)) ([42347f6](https://github.com/ghiscoding/slickgrid-universal/commit/42347f605388d3c080568d8bbe93dcf7c5ed1ff4)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2320](https://github.com/ghiscoding/slickgrid-universal/issues/2320)) ([9d9f7ad](https://github.com/ghiscoding/slickgrid-universal/commit/9d9f7ad9c0d2b7b3ee768b8061dfd646dc75bb81)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2342](https://github.com/ghiscoding/slickgrid-universal/issues/2342)) ([3b2a921](https://github.com/ghiscoding/slickgrid-universal/commit/3b2a921ff5cae8de5da78f36d7a625fa79eeb557)) - by @renovate-bot

## [9.12.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.11.0...v9.12.0) (2025-12-29)

### Features

* add `useArrowToSlide` and `filterWhileSliding` to Slider Filter ([#2257](https://github.com/ghiscoding/slickgrid-universal/issues/2257)) ([dc14f5c](https://github.com/ghiscoding/slickgrid-universal/commit/dc14f5ccbfaf5135981c7ebce43209a91c7edbfb)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2266](https://github.com/ghiscoding/slickgrid-universal/issues/2266)) ([6af2da6](https://github.com/ghiscoding/slickgrid-universal/commit/6af2da683bd8890d13eff73416105bf18617a8af)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2288](https://github.com/ghiscoding/slickgrid-universal/issues/2288)) ([67c0630](https://github.com/ghiscoding/slickgrid-universal/commit/67c0630e4a95a65954d841d9b2176352a65cf9ef)) - by @renovate-bot
* use the correct onBeforeSearchChange event interface ([#2264](https://github.com/ghiscoding/slickgrid-universal/issues/2264)) ([24460cc](https://github.com/ghiscoding/slickgrid-universal/commit/24460cc899322d8724b06448e48220a12f805ed2)) - by @ghiscoding

### Performance Improvements

* **export:** improve Excel export responsiveness with periodic yielding ([#2271](https://github.com/ghiscoding/slickgrid-universal/issues/2271)) ([76ae4a3](https://github.com/ghiscoding/slickgrid-universal/commit/76ae4a381c67a1d37fabbe3eec680079f283f8c0)) - by @ghiscoding

## [9.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.10.0...v9.11.0) (2025-11-24)

### Features

* add new `autoEditByKeypress` to open editor by typing a char, fix [#2185](https://github.com/ghiscoding/slickgrid-universal/issues/2185) ([#2236](https://github.com/ghiscoding/slickgrid-universal/issues/2236)) ([7e3b6e3](https://github.com/ghiscoding/slickgrid-universal/commit/7e3b6e35eed15bd37dc7d14d71f4b42bc82084dd)) - by @ghiscoding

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
* **react:** remove unnecessary dep `regenerator-runtime`, fixes [#2200](https://github.com/ghiscoding/slickgrid-universal/issues/2200) ([#2202](https://github.com/ghiscoding/slickgrid-universal/issues/2202)) ([e775108](https://github.com/ghiscoding/slickgrid-universal/commit/e7751084aa33cc5f6bb331676d580efeeac9dd51)) - by @ghiscoding

## [9.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.8.0...v9.9.0) (2025-09-20)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2151](https://github.com/ghiscoding/slickgrid-universal/issues/2151)) ([36e1b83](https://github.com/ghiscoding/slickgrid-universal/commit/36e1b834aa1c44682f314cea93205dc5b388f1a2)) - by @renovate-bot
* make Row Detail plugin work with Grouping ([#2165](https://github.com/ghiscoding/slickgrid-universal/issues/2165)) ([af51395](https://github.com/ghiscoding/slickgrid-universal/commit/af51395d3c73fab7afdcfc2abe0282847b442f71)) - by @ghiscoding
* validate allowed frozen column only when setting grid options ([#2139](https://github.com/ghiscoding/slickgrid-universal/issues/2139)) ([9d74f01](https://github.com/ghiscoding/slickgrid-universal/commit/9d74f0146cc0dbbea549d11a25325edb38fc40fb)) - by @ghiscoding
* validate allowed frozen column or alert when setting option ([#2145](https://github.com/ghiscoding/slickgrid-universal/issues/2145)) ([f550a99](https://github.com/ghiscoding/slickgrid-universal/commit/f550a99a40a5453c3c9a18e159720a1f6db6fb60)) - by @ghiscoding
* validate to always have 1 or more column on right freeze section ([#2154](https://github.com/ghiscoding/slickgrid-universal/issues/2154)) ([cacfb70](https://github.com/ghiscoding/slickgrid-universal/commit/cacfb704adbc16844ba9ce5564f0a4354054a749)) - by @ghiscoding

## [9.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.7.0...v9.8.0) (2025-08-23)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2108](https://github.com/ghiscoding/slickgrid-universal/issues/2108)) ([816e329](https://github.com/ghiscoding/slickgrid-universal/commit/816e329cda60c637fccac3e17707669559a8177b)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2122](https://github.com/ghiscoding/slickgrid-universal/issues/2122)) ([fe0a878](https://github.com/ghiscoding/slickgrid-universal/commit/fe0a8788ab8942edd19f33751baa952b22fa8154)) - by @renovate-bot
* hiding a column, freezing another column should keep freeze index ([#2114](https://github.com/ghiscoding/slickgrid-universal/issues/2114)) ([424a86b](https://github.com/ghiscoding/slickgrid-universal/commit/424a86b4677d6b66e622161693c5b151acb67f80)) - by @ghiscoding

## [9.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.6.1...v9.7.0) (2025-08-12)

### Features

* add Grouping to Grid State ([#2101](https://github.com/ghiscoding/slickgrid-universal/issues/2101)) ([df23257](https://github.com/ghiscoding/slickgrid-universal/commit/df23257d8435fa4f14a5bfec732fe00ad11a0606)) - by @ghiscoding
* add Tree Data Lazy Loading option ([#2090](https://github.com/ghiscoding/slickgrid-universal/issues/2090)) ([ae7bde8](https://github.com/ghiscoding/slickgrid-universal/commit/ae7bde8b6827fdb07839222cd97d8bcc33c77d49)) - by @ghiscoding

### Bug Fixes

* `initiallyCollapsed` should work with hierarchical tree dataset ([#2083](https://github.com/ghiscoding/slickgrid-universal/issues/2083)) ([e676246](https://github.com/ghiscoding/slickgrid-universal/commit/e676246d0f1305eb17b9ba6818cd81783eab8cce)) - by @ghiscoding
* deprecate `mdi-...px` (icon size) and `text-color-...` ([#2089](https://github.com/ghiscoding/slickgrid-universal/issues/2089)) ([3b24a18](https://github.com/ghiscoding/slickgrid-universal/commit/3b24a187503dfb0b71b3adf3faa9a4622bf2b962)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2102](https://github.com/ghiscoding/slickgrid-universal/issues/2102)) ([6c7559c](https://github.com/ghiscoding/slickgrid-universal/commit/6c7559c60889596d8a028d517cba2e73d773073e)) - by @renovate-bot

## [9.6.1](https://github.com/ghiscoding/slickgrid-universal/compare/v9.6.0...v9.6.1) (2025-07-27)

### Bug Fixes

* add missing "Unfreeze Columns" translations ([477e2c7](https://github.com/ghiscoding/slickgrid-universal/commit/477e2c7f1a9c248a46a69754eeba9f6b2aa1a2ff)) - by @ghiscoding

## [9.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.5.0...v9.6.0) (2025-07-27)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2072](https://github.com/ghiscoding/slickgrid-universal/issues/2072)) ([5c11fb9](https://github.com/ghiscoding/slickgrid-universal/commit/5c11fb9bea0dfcc4c2b9d04de4238aeb69f2e2c7)) - by @renovate-bot

## [9.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.4.0...v9.5.0) (2025-07-19)

### Features

* add unfreeze command to HeaderMenu, toggle command after calling ([#2058](https://github.com/ghiscoding/slickgrid-universal/issues/2058)) ([eb7cdd4](https://github.com/ghiscoding/slickgrid-universal/commit/eb7cdd40717a3e09d5d3961c54ab360c48c2d65b)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2060](https://github.com/ghiscoding/slickgrid-universal/issues/2060)) ([cb39ab2](https://github.com/ghiscoding/slickgrid-universal/commit/cb39ab2dbb9e2203f1c1d6615566b7922eb4aa3b)) - by @renovate-bot
* partial revert of PR [#1516](https://github.com/ghiscoding/slickgrid-universal/issues/1516) custom deepCopy() for array in SF/LWC ([#2056](https://github.com/ghiscoding/slickgrid-universal/issues/2056)) ([3703b31](https://github.com/ghiscoding/slickgrid-universal/commit/3703b314fb0dc396eacbee08dc660a2879fd0ceb)) - by @ghiscoding

## [9.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.3.0...v9.4.0) (2025-07-12)

### Bug Fixes

* **editor:** change console error to a console warning ([#2045](https://github.com/ghiscoding/slickgrid-universal/issues/2045)) ([8a40d3d](https://github.com/ghiscoding/slickgrid-universal/commit/8a40d3dd7d1ad35f104c3deefb6988086884a774)) - by @ghiscoding

## [9.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.2.0...v9.3.0) (2025-07-05)

### Features

* add `commandLabels` to ContextMenu & HeaderMenu ([#2035](https://github.com/ghiscoding/slickgrid-universal/issues/2035)) ([b8f7612](https://github.com/ghiscoding/slickgrid-universal/commit/b8f76122f5ab2e3c9d0453beed9b3efbffe18811)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2042](https://github.com/ghiscoding/slickgrid-universal/issues/2042)) ([7f183a8](https://github.com/ghiscoding/slickgrid-universal/commit/7f183a897789623b3568d6a3506e14141022d22a)) - by @renovate-bot
* **filter:** input filter empty values & save GridState/Preset ([#2041](https://github.com/ghiscoding/slickgrid-universal/issues/2041)) ([8c77f27](https://github.com/ghiscoding/slickgrid-universal/commit/8c77f27f8c60066173f43ef7a170b75e4393ebe2)) - by @ghiscoding

## [9.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.1.0...v9.2.0) (2025-06-14)

### Features

* **core:** add slick group totals formatter font weight style variable ([#2001](https://github.com/ghiscoding/slickgrid-universal/issues/2001)) ([3b33891](https://github.com/ghiscoding/slickgrid-universal/commit/3b338913992d0332cb20d4bd9088dd9490957679)) - by @anton-gustafsson

### Bug Fixes

* **deps:** update react and vuejs dependencies ([#2007](https://github.com/ghiscoding/slickgrid-universal/issues/2007)) ([d5aae1c](https://github.com/ghiscoding/slickgrid-universal/commit/d5aae1c520ade1ea22a05ec951df6b98c5f62922)) - by @renovate-bot

## [9.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.3...v9.1.0) (2025-05-31)

### Features

* Composite Editor should support cell selection ([#1990](https://github.com/ghiscoding/slickgrid-universal/issues/1990)) ([0a7ab6e](https://github.com/ghiscoding/slickgrid-universal/commit/0a7ab6e3b59176a3d4a6af67bdca8c31b681aad3)), closes [#1987](https://github.com/ghiscoding/slickgrid-universal/issues/1987) - by @wscherphof

### Bug Fixes

* **deps:** update react and vuejs dependencies ([#1989](https://github.com/ghiscoding/slickgrid-universal/issues/1989)) ([a74c8b0](https://github.com/ghiscoding/slickgrid-universal/commit/a74c8b0db48fa13d52c5f47f5ef10d5d90915cf8)) - by @renovate-bot

## [9.0.3](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.2...v9.0.3) (2025-05-16)

**Note:** Version bump only for package slickgrid-react

## [9.0.2](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.0...v9.0.2) (2025-05-16)

**Note:** Version bump only for package slickgrid-react

## [9.0.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.14.0...v9.0.0) (2025-05-10)

> [!NOTE]
> #### Follow the [Migration to 9.0](https://ghiscoding.gitbook.io/slickgrid-react/migrations/migration-to-9.x) for all the changes and take a look at the [v9.0.0](https://github.com/ghiscoding/slickgrid-universal/releases/tag/v9.0.0) release for the announcement and quick info.

### ⚠ BREAKING CHANGES

* remove Arrow pointer from Custom Tooltip (#1964)
* prepare next major release v9.0 (#1947)

### Features

* prepare next major release v9.0 ([#1947](https://github.com/ghiscoding/slickgrid-react/issues/1947)) ([0bbc398](https://github.com/ghiscoding/slickgrid-react/commit/0bbc39803c6956f74f6a6b46dc39eb3a97ec84a5)) - by @ghiscoding

### Bug Fixes

* remove Arrow pointer from Custom Tooltip ([#1964](https://github.com/ghiscoding/slickgrid-react/issues/1964)) ([018169d](https://github.com/ghiscoding/slickgrid-react/commit/018169df816441d0a8d780299ecabbc81163caba)) - by @ghiscoding
* Row Detail open/close multiple times should always re-render ([#1959](https://github.com/ghiscoding/slickgrid-react/issues/1959)) ([8b1437c](https://github.com/ghiscoding/slickgrid-react/commit/8b1437cab5c1a445406414157adacef78854862c)) - by @ghiscoding

## [5.14.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.14.0...v5.14.1) (2025-05-08)

### Bug Fixes

* Row Detail open/close multiple times should always re-render ([#499](https://github.com/ghiscoding/slickgrid-react/issues/499)) ([9f05208](https://github.com/ghiscoding/slickgrid-react/commit/9f052083444dfda8f2da5665449684eea31a5c70))

## [5.14.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.13.4...v5.14.0) (2025-04-26)

### Features

* allow providing custom date format via base Date Formatter ([#496](https://github.com/ghiscoding/slickgrid-react/issues/496)) ([50b95bd](https://github.com/ghiscoding/slickgrid-react/commit/50b95bd9e9e87af5573d2bda71815cc49fe973d1))
* **filter:** add `collectionLazy` callback to Column Filter ([#495](https://github.com/ghiscoding/slickgrid-react/issues/495)) ([c0960d4](https://github.com/ghiscoding/slickgrid-react/commit/c0960d42d61e4b8c8c4c74048f06e29c3b8ff80f))

## [5.13.4](https://github.com/ghiscoding/slickgrid-react/compare/v5.13.3...v5.13.4) (2025-04-10)

### Bug Fixes

* error in CSS file ([#491](https://github.com/ghiscoding/slickgrid-react/issues/491)) ([236de3c](https://github.com/ghiscoding/slickgrid-react/commit/236de3cb83d17bba9712fe98c67699f849a553ed))

## [5.13.3](https://github.com/ghiscoding/slickgrid-react/compare/v5.13.2...v5.13.3) (2025-04-02)

### Bug Fixes

* findItemInTreeStructure() shouldn't throw w/large dataset ([#488](https://github.com/ghiscoding/slickgrid-react/issues/488)) ([eedbfb6](https://github.com/ghiscoding/slickgrid-react/commit/eedbfb66dab39db71d82ab4da54fa15e8de7f94c))

## [5.13.2](https://github.com/ghiscoding/slickgrid-react/compare/v5.13.1...v5.13.2) (2025-03-29)

### Bug Fixes

* shift + a should not select all cells upwards ([#486](https://github.com/ghiscoding/slickgrid-react/issues/486)) ([c83734a](https://github.com/ghiscoding/slickgrid-react/commit/c83734a791e55481258a47b0dddef12797532445))

## [5.13.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.13.0...v5.13.1) (2025-03-19)

### Bug Fixes

* Row Detail redraw all should work as expected ([#472](https://github.com/ghiscoding/slickgrid-react/issues/472)) ([e3a7c0b](https://github.com/ghiscoding/slickgrid-react/commit/e3a7c0b2b4afdd86f15bfae95dc89ed4a7eb1ff1))
* Row Detail should also work with fixed grid height or w/o autoHeight ([#473](https://github.com/ghiscoding/slickgrid-react/issues/473)) ([c2a3c88](https://github.com/ghiscoding/slickgrid-react/commit/c2a3c88a12b3b4d4ce02aae1688833b588ab9df0))

## [5.13.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.12.2...v5.13.0) (2025-03-01)

### Features

* Row Detail with inner grids ([#467](https://github.com/ghiscoding/slickgrid-react/issues/467)) ([377a211](https://github.com/ghiscoding/slickgrid-react/commit/377a211a1b0703cfec958e8776f21d7109cc4f84))

### Bug Fixes

* **deps:** update all non-major dependencies ([#461](https://github.com/ghiscoding/slickgrid-react/issues/461)) ([041dd42](https://github.com/ghiscoding/slickgrid-react/commit/041dd4288a004d2c32d24d2e7cf7aa589deb827c))
* Row Detail could end up unmounting wrong panel index ([#465](https://github.com/ghiscoding/slickgrid-react/issues/465)) ([2edf4c2](https://github.com/ghiscoding/slickgrid-react/commit/2edf4c21aad83206ea06d524a5c7731bbcdcff71))
* Row Detail preload comp should call unmount lifecycle ([#464](https://github.com/ghiscoding/slickgrid-react/issues/464)) ([494bc92](https://github.com/ghiscoding/slickgrid-react/commit/494bc924c38d83386a887140b56b7577b05cbf54))

## [5.12.2](https://github.com/ghiscoding/slickgrid-react/compare/v5.12.1...v5.12.2) (2025-02-08)

### Bug Fixes

* update to latest Slickgrid-Universal 5.12.2 ([#460](https://github.com/ghiscoding/slickgrid-react/issues/460)) ([087a757](https://github.com/ghiscoding/slickgrid-react/commit/087a75790aa9d5488f315ab335f884045c7bbae6))

## [5.12.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.12.0...v5.12.1) (2025-01-25)

### Bug Fixes

* add `autoResize.autoHeight` to resize by dataset length ([#457](https://github.com/ghiscoding/slickgrid-react/issues/457)) ([9b91f6a](https://github.com/ghiscoding/slickgrid-react/commit/9b91f6a57c4ee34c861dfeaf620ed206766b304d))
* RowSpan should work with Excel Export and merge cells ([#456](https://github.com/ghiscoding/slickgrid-react/issues/456)) ([c68b606](https://github.com/ghiscoding/slickgrid-react/commit/c68b6068bed722e3f0ac36ffafcf3560404ee0fc))

## [5.12.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.11.0...v5.12.0) (2025-01-21)

### Features

* add `rowspan` implementation ([#454](https://github.com/ghiscoding/slickgrid-react/issues/454)) ([f5ef799](https://github.com/ghiscoding/slickgrid-react/commit/f5ef7992462197592c740a1121ca1ec64828c13f))

### Bug Fixes

* add all missing events to Slickgrid-React props def ([6abbc94](https://github.com/ghiscoding/slickgrid-react/commit/6abbc94c107f23a355da60546f9ef1f085bb2f1a))

## [5.11.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.10.2...v5.11.0) (2024-12-14)

### Features

* allow using SlickgridReact component w/o grid options ([#445](https://github.com/ghiscoding/slickgrid-react/issues/445)) ([0b2fb80](https://github.com/ghiscoding/slickgrid-react/commit/0b2fb80c5826792c89ceaec471b8f8e9ca977526))
* dynamically create grid from imported CSV data ([#447](https://github.com/ghiscoding/slickgrid-react/issues/447)) ([0068a33](https://github.com/ghiscoding/slickgrid-react/commit/0068a33c9948cecc41d71baaab43bcae3f480686))

### Bug Fixes

* add missing collection observer to watch changes ([#443](https://github.com/ghiscoding/slickgrid-react/issues/443)) ([ca9340d](https://github.com/ghiscoding/slickgrid-react/commit/ca9340ddbbf5dcb9cfdbe2744a54b02cd31e8d31))

## [5.10.2](https://github.com/ghiscoding/slickgrid-react/compare/v5.10.1...v5.10.2) (2024-11-30)

### Bug Fixes

* add missing peer dep on React ([#438](https://github.com/ghiscoding/slickgrid-react/issues/438)) ([d0b3de2](https://github.com/ghiscoding/slickgrid-react/commit/d0b3de2d07376761d34cc3916fd587bb9c4e2704))
* add missing peer dep on React ([#439](https://github.com/ghiscoding/slickgrid-react/issues/439)) ([d2e8583](https://github.com/ghiscoding/slickgrid-react/commit/d2e85833e2c01da2b53fad37500eb0bd980228dd))
* update Slickgrid-Universal to fix a few UI issues ([#440](https://github.com/ghiscoding/slickgrid-react/issues/440)) ([5717f82](https://github.com/ghiscoding/slickgrid-react/commit/5717f82b770c64c77eb58031401690d3bbf324ca))

## [5.10.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.10.0...v5.10.1) (2024-11-09)

### Bug Fixes

* few more Styling Theme fixes & Grid Service fixes ([#432](https://github.com/ghiscoding/slickgrid-react/issues/432)) ([345bf84](https://github.com/ghiscoding/slickgrid-react/commit/345bf84249ce5073a2df6b88a97f0a9119e56d6e))

## [5.10.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.9.0...v5.10.0) (2024-11-02)

### Features

* replace `@import` with `@use` to fix SASS 2.0 deprecations ([7aa4490](https://github.com/ghiscoding/slickgrid-react/commit/7aa4490f7004c23bbb865549e9eed32c4cb02bc8))
* switch to SASS `@use` and remove any `@import` to fix deprecations ([#422](https://github.com/ghiscoding/slickgrid-react/issues/422)) ([0ab3721](https://github.com/ghiscoding/slickgrid-react/commit/0ab37211a2654ebce30e58b91edfbb3af8a588e4))

### Bug Fixes

* issue with Example30 scss file, invalid rgb value, fixes [#427](https://github.com/ghiscoding/slickgrid-react/issues/427) ([#428](https://github.com/ghiscoding/slickgrid-react/issues/428)) ([28cad57](https://github.com/ghiscoding/slickgrid-react/commit/28cad572a805dc4ce7677191db9a6ffaf2e3fbf9))
* more styling fixes after switching to `@use` instead of `@import` ([#429](https://github.com/ghiscoding/slickgrid-react/issues/429)) ([ad503d0](https://github.com/ghiscoding/slickgrid-react/commit/ad503d09e81c7b36264584b5685d215d9aeaa751))

## [5.9.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.8.0...v5.9.0) (2024-10-19)

### Features

* add Row Detail feature with new example ([#421](https://github.com/ghiscoding/slickgrid-react/issues/421)) ([0816349](https://github.com/ghiscoding/slickgrid-react/commit/0816349aaed18a85eb3f0f620859912d554e85ee))
* allow providing a Custom Pagination Component ([#420](https://github.com/ghiscoding/slickgrid-react/issues/420)) ([58facc5](https://github.com/ghiscoding/slickgrid-react/commit/58facc56d55640f64b34455b6f484bc23916458b))

## [5.8.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.7.1...v5.8.0) (2024-09-29)

### Features

* option to improve Date Sorting by pre-parsing date items only once ([#412](https://github.com/ghiscoding/slickgrid-react/issues/412)) ([1a4b752](https://github.com/ghiscoding/slickgrid-react/commit/1a4b7527bff56262af733b9a4816a0d5cd5a1ba0))

## [5.7.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.7.0...v5.7.1) (2024-09-14)

### Performance Improvements

* don't invalidate grid rows more than once ([#409](https://github.com/ghiscoding/slickgrid-react/issues/409)) ([3ccdfb6](https://github.com/ghiscoding/slickgrid-react/commit/3ccdfb6f7a815944ab81b1e573c9c1a7cb8aefed))
* upgrade Slickgrid-Universal with perf improvements ([#410](https://github.com/ghiscoding/slickgrid-react/issues/410)) ([0ebe810](https://github.com/ghiscoding/slickgrid-react/commit/0ebe8102acd9f94d6b68d5b2adc86cba9a9c6acf))

## [5.7.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.6.0...v5.7.0) (2024-08-31)

### Features

* new Drag & Drop to Recycle Bin demo ([#402](https://github.com/ghiscoding/slickgrid-react/issues/402)) ([f6fd61c](https://github.com/ghiscoding/slickgrid-react/commit/f6fd61c293242fde6f4a9139157c08853aae55c8))

### Bug Fixes

* unflattening tree->flat array multiple times ([#403](https://github.com/ghiscoding/slickgrid-react/issues/403)) ([0797efa](https://github.com/ghiscoding/slickgrid-react/commit/0797efae7f72dd93166338370ade30b681e0429d))

### Performance Improvements

* provide PubSub to SlickGrid/DataView avoid looping all events ([#401](https://github.com/ghiscoding/slickgrid-react/issues/401)) ([474f4ba](https://github.com/ghiscoding/slickgrid-react/commit/474f4baa50e0ca53b4c2b025ce5535f70a260aaa))

## [5.6.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.5.2...v5.6.0) (2024-08-24)

### Features

* migrate back to Vanilla-Calendar-Pro ([1716f40](https://github.com/ghiscoding/slickgrid-react/commit/1716f40c8de94d52f2bacaea42993f4d1dd62236))

## [5.5.2](https://github.com/ghiscoding/slickgrid-react/compare/v5.5.1...v5.5.2) (2024-08-17)

### Bug Fixes

* use setTimeout/setInterval from window object with correct TS type ([#397](https://github.com/ghiscoding/slickgrid-react/issues/397)) ([badb990](https://github.com/ghiscoding/slickgrid-react/commit/badb99004117c2678fb5736707d74da7b9abcc52))

## [5.5.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.5.0...v5.5.1) (2024-08-17)

### Bug Fixes

* Tree Data should work without initial sort, fixes [#394](https://github.com/ghiscoding/slickgrid-react/issues/394) ([#395](https://github.com/ghiscoding/slickgrid-react/issues/395)) ([f7abf41](https://github.com/ghiscoding/slickgrid-react/commit/f7abf418ac04e1ff85c4106c504df342f0dd44df)), closes [#393](https://github.com/ghiscoding/slickgrid-react/issues/393)

## [5.5.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.4.0...v5.5.0) (2024-08-07)

### Features

* Infinite Scroll for Backend Services (OData/GraphQL) ([#386](https://github.com/ghiscoding/slickgrid-react/issues/386)) ([8dc8d7b](https://github.com/ghiscoding/slickgrid-react/commit/8dc8d7bbe277990e516196a2f41c4cc9b7932229))
* Infinite Scroll for JSON data ([#387](https://github.com/ghiscoding/slickgrid-react/issues/387)) ([2d06248](https://github.com/ghiscoding/slickgrid-react/commit/2d062486b0218289af794f482a2bef35359be2d5))

### Bug Fixes

* **deps:** upgrade `react-i18next` to v15 ([#388](https://github.com/ghiscoding/slickgrid-react/issues/388)) ([437bfac](https://github.com/ghiscoding/slickgrid-react/commit/437bfac292d79750c8ed5052300ed3d75d9f4e42))

## [5.4.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.3.2...v5.4.0) (2024-07-20)

### Features

* add `columnPickerLabel` for custom label ([#375](https://github.com/ghiscoding/slickgrid-react/issues/375)) ([0b86f12](https://github.com/ghiscoding/slickgrid-react/commit/0b86f122ea5f68c07f7657078935f7078d1a5dfa))

### Bug Fixes

* `filterQueryOverride` provide all search values ([#374](https://github.com/ghiscoding/slickgrid-react/issues/374)) ([d7825e7](https://github.com/ghiscoding/slickgrid-react/commit/d7825e7e62dbbf9f29e286d7f20a83cffb40a896))

## [5.3.2](https://github.com/ghiscoding/slickgrid-react/compare/v5.3.1...v5.3.2) (2024-07-13)

### Bug Fixes

* SASS warnings & other unit test fixes ([#372](https://github.com/ghiscoding/slickgrid-react/issues/372)) ([c526d2b](https://github.com/ghiscoding/slickgrid-react/commit/c526d2b6e89e86607d8620a39dfd52d87bd4434c))

## [5.3.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.3.0...v5.3.1) (2024-07-06)

### Bug Fixes

* Composite Editor should work with Cell Menu ([#370](https://github.com/ghiscoding/slickgrid-react/issues/370)) ([e4d90a0](https://github.com/ghiscoding/slickgrid-react/commit/e4d90a0b5c4418b9d7dcf1f816e20eb7e8f7b3c7))

## [5.3.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.2.0...v5.3.0) (2024-06-29)

### Features

* add onPreHeaderContextMenu for Column Picker usage ([#368](https://github.com/ghiscoding/slickgrid-react/issues/368)) ([c5d16e2](https://github.com/ghiscoding/slickgrid-react/commit/c5d16e246ad046781ff50c4e14ef7a2eae3d1510))

### Bug Fixes

* setting date picker should always work ([#369](https://github.com/ghiscoding/slickgrid-react/issues/369)) ([8f68f66](https://github.com/ghiscoding/slickgrid-react/commit/8f68f66a287ed1df39bf9905ba562a5a083e7bde))

## [5.2.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.1.0...v5.2.0) (2024-06-18)

### Features

* add Footer Totals Row and fix footer styling ([#366](https://github.com/ghiscoding/slickgrid-react/issues/366)) ([4f6226e](https://github.com/ghiscoding/slickgrid-react/commit/4f6226e623dbfc369c94ef70d5078adb6a58d335))
* add new optional `filterShortcuts` to Column Filter ([#365](https://github.com/ghiscoding/slickgrid-react/issues/365)) ([88b8e93](https://github.com/ghiscoding/slickgrid-react/commit/88b8e934591001a0f56d56c3490cf7d88863b704))
* paste multiline content as single cell ([d415a51](https://github.com/ghiscoding/slickgrid-react/commit/d415a510c43b499922390c798b1f3628aa6969ee))

## [5.1.0](https://github.com/ghiscoding/slickgrid-react/compare/v5.0.2...v5.1.0) (2024-06-08)

### Features

* add `filterQueryOverride` to GraphQL Service ([#353](https://github.com/ghiscoding/slickgrid-react/issues/353)) ([7157271](https://github.com/ghiscoding/slickgrid-react/commit/71572716fb9e1c9c5b3a88fd4c870fcc856d80a9))
* add `filterQueryOverride` to OData Service ([#354](https://github.com/ghiscoding/slickgrid-react/issues/354)) ([8e53c4b](https://github.com/ghiscoding/slickgrid-react/commit/8e53c4b2f0d31d6b355ad82da30a224861cff77e))
* add a `filterPredicate` option for user customization ([#352](https://github.com/ghiscoding/slickgrid-react/issues/352)) ([abd9356](https://github.com/ghiscoding/slickgrid-react/commit/abd93567c41f3574dc57fcf1c67d77ad7439d6cc))
* add local data StartsWith/EndsWith (`a*z`) filter combo ([#355](https://github.com/ghiscoding/slickgrid-react/issues/355)) ([23f3f9d](https://github.com/ghiscoding/slickgrid-react/commit/23f3f9de9505859bff2f18bf7640f603455ed10b))
* add optional Top-Header for Draggable Grouping & Header Grouping ([#358](https://github.com/ghiscoding/slickgrid-react/issues/358)) ([e4d1706](https://github.com/ghiscoding/slickgrid-react/commit/e4d1706271807f7aca7299cf8415b681ddab9cdb))
* add StartsWith/EndsWith (`a*z`) to OData/GraphQL ([#356](https://github.com/ghiscoding/slickgrid-react/issues/356)) ([643f8a8](https://github.com/ghiscoding/slickgrid-react/commit/643f8a85c0fef93910d1318464a4a78fb305724d))
* enhance Excel `valueParserCallback` with dataContext & new demo ([#350](https://github.com/ghiscoding/slickgrid-react/issues/350)) ([e1e6c0d](https://github.com/ghiscoding/slickgrid-react/commit/e1e6c0def7f458fdd3cb4563a62b6caea6558c23))

### Bug Fixes

* **demo:** out of boundaries page Grid Preset should be unset ([#347](https://github.com/ghiscoding/slickgrid-react/issues/347)) ([36a3a85](https://github.com/ghiscoding/slickgrid-react/commit/36a3a855c12933fbb29040e130094ec597bf981b))
* Draggable Grouping drop zone should always be 100% wide ([b15abe4](https://github.com/ghiscoding/slickgrid-react/commit/b15abe4808570b8ae1a88b5da52d5291c481f908))
* **TreeData:** addItem should keep current sorted column ([#359](https://github.com/ghiscoding/slickgrid-react/issues/359)) ([734a770](https://github.com/ghiscoding/slickgrid-react/commit/734a770292481af765589cf0ec134696213ad1f6))

## [5.0.2](https://github.com/ghiscoding/slickgrid-react/compare/v5.0.1...v5.0.2) (2024-05-12)

### Bug Fixes

* small styling issues & better primary color support w/Dark Mode ([#345](https://github.com/ghiscoding/slickgrid-react/issues/345)) ([bfaaf21](https://github.com/ghiscoding/slickgrid-react/commit/bfaaf211c496b862c06890fa13daea330b44d360))

## [5.0.1](https://github.com/ghiscoding/slickgrid-react/compare/v5.0.0...v5.0.1) (2024-05-10)

### Bug Fixes

* remove Font-Awesome dependency ([6463b5d](https://github.com/ghiscoding/slickgrid-react/commit/6463b5d828ac1e8d9530c0e429f942b646a1f913))

## [5.0.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.7.0...v5.0.0) (2024-05-10)

> [!NOTE]
> #### Follow the [Migration to 5.0](https://github.com/ghiscoding/slickgrid-react/wiki/Migration-to-5.x) for all the changes and take a look at the [v5.0.0](https://github.com/ghiscoding/Slickgrid-react/releases/tag/v5.0.1) release for the announcement and quick info.

### ⚠ BREAKING CHANGES

* pure SVG icons, Moment to Tempo, Flatpickr to Vanilla-Calendar (#343)
* make DOMPurify as optional (#335)
* migrate from Moment to Tempo (#334)
* remove Font-Awesome and use new SVG icons (#331)
* migrate from Flatpickr to Vanilla-Calendar (#333)

### Features

* migrate from Flatpickr to Vanilla-Calendar ([#333](https://github.com/ghiscoding/slickgrid-react/issues/333)) ([41254f2](https://github.com/ghiscoding/slickgrid-react/commit/41254f2b1bca83d1a7e31c2158bb03562dfbdadf))
* make DOMPurify as optional ([#335](https://github.com/ghiscoding/slickgrid-react/issues/335)) ([41c1c2f](https://github.com/ghiscoding/slickgrid-react/commit/41c1c2f5bd1b4164e40aea3ca9ce2336b9b5c1ec))
* migrate from Moment to Tempo ([#334](https://github.com/ghiscoding/slickgrid-react/issues/334)) ([da29dd1](https://github.com/ghiscoding/slickgrid-react/commit/da29dd1cf765c8004578d8740325fac49d66b0d2))
* pure SVG icons, Moment to Tempo, Flatpickr to Vanilla-Calendar ([#343](https://github.com/ghiscoding/slickgrid-react/issues/343)) ([a27125c](https://github.com/ghiscoding/slickgrid-react/commit/a27125ce55d6b1990e2f0a18654417cbdc475db5))
* remove Font-Awesome and use new SVG icons ([#331](https://github.com/ghiscoding/slickgrid-react/issues/331)) ([7cb3670](https://github.com/ghiscoding/slickgrid-react/commit/7cb3670d4d5dda616b3cda5de2529cb5693fd5f5))

### Bug Fixes

* we shouldn't always commit on focusout/blur ([#332](https://github.com/ghiscoding/slickgrid-react/issues/332)) ([aab435b](https://github.com/ghiscoding/slickgrid-react/commit/aab435bc9dc37770427a3fdcf1a5597bf96b611a))

# [4.7.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.6.3...v4.7.0) (2024-04-20)

### Features

* add global `defaultEditorOptions` & `defaultFilterOptions` ([#326](https://github.com/ghiscoding/slickgrid-react/issues/326)) ([317e4e0](https://github.com/ghiscoding/slickgrid-react/commit/317e4e0700694513190836248db5d439a7fe00b8))

## [4.6.3](https://github.com/ghiscoding/slickgrid-react/compare/v4.6.2...v4.6.3) (2024-04-01)

### Bug Fixes

* allow multiple tooltips per grid cell ([#318](https://github.com/ghiscoding/slickgrid-react/issues/318)) ([99d783a](https://github.com/ghiscoding/slickgrid-react/commit/99d783a25b95f1ad78e1e76021c6ae21e166d37e))
* revisit package `exports` to pass "are the types wrong" ([#314](https://github.com/ghiscoding/slickgrid-react/issues/314)) ([62ea969](https://github.com/ghiscoding/slickgrid-react/commit/62ea9690126ad22273d37522c3b026a16321aa3a))

## [4.6.2](https://github.com/ghiscoding/slickgrid-react/compare/v4.6.1...v4.6.2) (2024-03-23)

### Bug Fixes

* invalid types exports ([5ea0e19](https://github.com/ghiscoding/slickgrid-react/commit/5ea0e19935b58d49d81822ac4076191bac139c4a))

## [4.6.1](https://github.com/ghiscoding/slickgrid-react/compare/v4.6.0...v4.6.1) (2024-03-23)

### Bug Fixes

* rollback package exports ([5ae3b07](https://github.com/ghiscoding/slickgrid-react/commit/5ae3b071a299f055f8985519b182e5595948ecc1))

# [4.6.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.5.0...v4.6.0) (2024-03-23)

### Bug Fixes

* Filter `model` is now `FilterConstructor` and shouldn't be newed ([#310](https://github.com/ghiscoding/slickgrid-react/issues/310)) ([5f3f765](https://github.com/ghiscoding/slickgrid-react/commit/5f3f765c61531bfb1bc712f10d06f847516d89d7))
* hide Toggle Dark Mode from Grid Menu by default ([#308](https://github.com/ghiscoding/slickgrid-react/issues/308)) ([074f07e](https://github.com/ghiscoding/slickgrid-react/commit/074f07e9664998b0a968c8b39dcbc6ae578af070))

### Features

* rename SG `editorClass` & deprecate `internalColumnEditor` ([#309](https://github.com/ghiscoding/slickgrid-react/issues/309)) ([47ffd2f](https://github.com/ghiscoding/slickgrid-react/commit/47ffd2f2696258a7373d6d65cf55a4cb4e35f46c))

# [4.5.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.4.1...v4.5.0) (2024-03-05)

### Bug Fixes

* add extra conditions to help strict mode ([#302](https://github.com/ghiscoding/slickgrid-react/issues/302)) ([8b4d1f6](https://github.com/ghiscoding/slickgrid-react/commit/8b4d1f6e918c0359321bf324fc523a346eabee2a))
* remove width style on grid container for CSP safe ([#306](https://github.com/ghiscoding/slickgrid-react/issues/306)) ([529abab](https://github.com/ghiscoding/slickgrid-react/commit/529abab098079447b94f452e00bb6d7571193576))

### Features

* add Dark Mode grid option ([#305](https://github.com/ghiscoding/slickgrid-react/issues/305)) ([d4bfdd1](https://github.com/ghiscoding/slickgrid-react/commit/d4bfdd10dad8ccc29da53faa2970cc5bffc877f5))

## [4.4.1](https://github.com/ghiscoding/slickgrid-react/compare/v4.4.0...v4.4.1) (2024-02-13)

### Bug Fixes

* update to latest Slickgrid-Universal v4.4.1 ([e06f669](https://github.com/ghiscoding/slickgrid-react/commit/e06f669b7a2350a2e9204f3fb4a8ce76a2647526))

# [4.4.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.3.1...v4.4.0) (2024-02-13)

### Bug Fixes

* **demo:** change trading demo full screen z-index lower than ms-select ([7761265](https://github.com/ghiscoding/slickgrid-react/commit/77612652c3a2949a823c97986fdf2651e60c2047))

### Features

* **ExcelExport:** migrate to Excel-Builder-Vanilla (ESM) ([#297](https://github.com/ghiscoding/slickgrid-react/issues/297)) ([87226d0](https://github.com/ghiscoding/slickgrid-react/commit/87226d02dbcb71bac2bf769721a3f921767a44fb))

## [4.3.1](https://github.com/ghiscoding/slickgrid-react/compare/v4.3.0...v4.3.1) (2024-01-27)

### Performance Improvements

* decrease number of calls to translate all extensions only once ([#290](https://github.com/ghiscoding/slickgrid-react/issues/290)) ([89ddb41](https://github.com/ghiscoding/slickgrid-react/commit/89ddb4139145d54236e3787a6221e83a24fac065))

# [4.3.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.2.0...v4.3.0) (2024-01-21)

### Features

* **plugin:** new Row Based Editing ([#289](https://github.com/ghiscoding/slickgrid-react/issues/289)) ([ac3218d](https://github.com/ghiscoding/slickgrid-react/commit/ac3218daafd37a6df7ec3d7c74184b0b7d2f19e6))

### Performance Improvements

* **resizer:** `autosizeColumns` is called too many times on page load ([#283](https://github.com/ghiscoding/slickgrid-react/issues/283)) ([329555f](https://github.com/ghiscoding/slickgrid-react/commit/329555f33d0219ee01dbcac38167bf7007ea37ad))

# [4.2.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.1.0...v4.2.0) (2023-12-30)

### Features

* update Slickgrid-Universal with perf improvements ([#279](https://github.com/ghiscoding/slickgrid-react/issues/279)) ([a157905](https://github.com/ghiscoding/slickgrid-react/commit/a157905fb75bde0603158fcce527679c3e402521))

# [4.1.0](https://github.com/ghiscoding/slickgrid-react/compare/v4.0.2...v4.1.0) (2023-12-21)

### Bug Fixes

* publish src folder for source maps, fixes [#273](https://github.com/ghiscoding/slickgrid-react/issues/273) ([#274](https://github.com/ghiscoding/slickgrid-react/issues/274)) ([18a8909](https://github.com/ghiscoding/slickgrid-react/commit/18a8909b255b03c8a7d601e22e1525b29987eed2))

### Features

* reimplement highlight row, node-extend & fix few issues ([#275](https://github.com/ghiscoding/slickgrid-react/issues/275)) ([e29842a](https://github.com/ghiscoding/slickgrid-react/commit/e29842aedf213c956cc309378bdae4d92ca5f8cc))

## [4.0.2](https://github.com/ghiscoding/slickgrid-react/compare/v4.0.1...v4.0.2) (2023-12-16)

### Bug Fixes

* **deps:** update all Slickgrid-Universal dependencies ([0795026](https://github.com/ghiscoding/slickgrid-react/commit/0795026e32c0263c75e6d5f5920ce75d6f582d94))
* regression from PR [#262](https://github.com/ghiscoding/slickgrid-react/issues/262), read external resource when required ([dcf01e4](https://github.com/ghiscoding/slickgrid-react/commit/dcf01e42c7edcc84db53085df2a48ace9caefeb3))

## [4.0.1](https://github.com/ghiscoding/slickgrid-react/compare/v3.6.5...v4.0.1) (2023-12-15)
### Follow the [Migration 4.x Guide](https://ghiscoding.gitbook.io/slickgrid-react/migrations/migration-to-4.x)
### ⚠ BREAKING CHANGES
* migrate to Slickgrid-Universal v4.0 new major version PR (#269) ([e3b71e7](https://github.com/ghiscoding/slickgrid-react/commit/e3b71e75ea3036f78d8f8ff2c1937992575f3616))

## [3.6.5](https://github.com/ghiscoding/slickgrid-react/compare/v3.6.4...v3.6.5) (2023-12-15)

## [3.6.4](https://github.com/ghiscoding/slickgrid-react/compare/v3.6.3...v3.6.4) (2023-12-13)

### Bug Fixes

* `devMode` can be false/object & use `!important` on text CSS utils ([#270](https://github.com/ghiscoding/slickgrid-react/issues/270)) ([66576ee](https://github.com/ghiscoding/slickgrid-react/commit/66576ee17f5167ee15d4ada20ae752bffdaf8536))

## [3.6.3](https://github.com/ghiscoding/slickgrid-react/compare/v3.6.2...v3.6.3) (2023-12-08)

### Features

* introduce devMode to support nodejs based unit testing ([#267](https://github.com/ghiscoding/slickgrid-react/issues/267)) ([fff7e22](https://github.com/ghiscoding/slickgrid-react/commit/fff7e22412d87a434dd3cc82882b12dd9d08156f))

## [3.6.2](https://github.com/ghiscoding/slickgrid-react/compare/v3.6.1...v3.6.2) (2023-12-08)

### Bug Fixes

* registered external resouces should keep singleton ref ([#262](https://github.com/ghiscoding/slickgrid-react/issues/262)) ([14703df](https://github.com/ghiscoding/slickgrid-react/commit/14703dfd087560b779f157c98e288aa39943bc56))

## [3.6.1](https://github.com/ghiscoding/slickgrid-react/compare/v3.6.0...v3.6.1) (2023-11-26)

### Bug Fixes

* add npm publish with provenance support ([d190f05](https://github.com/ghiscoding/slickgrid-react/commit/d190f05c048e7b35c87a92ebc7632544200a88d9))

# Change Log

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.6.0](https://github.com/ghiscoding/slickgrid-react/compare/v3.5.1...v3.6.0) (2023-11-26)

### Features

* **GraphQL:** .excludeFieldFromQuery, exclude field but keep fields ([#261](https://github.com/ghiscoding/slickgrid-react/issues/261)) ([b0e67cf](https://github.com/ghiscoding/slickgrid-react/commit/b0e67cfaf8228e35e852a451cc850459c77fd50e))

## [3.5.1](https://github.com/ghiscoding/slickgrid-react/compare/v3.5.0...v3.5.1) (2023-11-13)

### Bug Fixes

* add ms-select-vanilla missing type & improve pkg exports ([#256](https://github.com/ghiscoding/slickgrid-react/issues/256)) ([dfd10b9](https://github.com/ghiscoding/slickgrid-react/commit/dfd10b9fe903e29050c5cbf4c2770d634a4bf66f)), closes [#1313](https://github.com/ghiscoding/slickgrid-react/issues/1313)
* improve build & types exports for all targets, Node, CJS/ESM ([#255](https://github.com/ghiscoding/slickgrid-react/issues/255)) ([d64d814](https://github.com/ghiscoding/slickgrid-react/commit/d64d8140402af4da85458c309fe5b8bf5fa36777))

# [3.5.0](https://github.com/ghiscoding/slickgrid-react/compare/v3.4.0...v3.5.0) (2023-11-11)

### Bug Fixes

* SlickCellRangeSelector stopped event bubbling in editor ([#252](https://github.com/ghiscoding/slickgrid-react/issues/252)) ([f3e64e8](https://github.com/ghiscoding/slickgrid-react/commit/f3e64e8da3a5d898a90496070dc93fa75a2d3c44))

# [3.4.0](https://github.com/ghiscoding/slickgrid-react/compare/v3.3.2...v3.4.0) (2023-11-03)

### Features

* add sub-menus to all Menu extensions/plugins ([#243](https://github.com/ghiscoding/slickgrid-react/issues/243)) ([63c60ed](https://github.com/ghiscoding/slickgrid-react/commit/63c60ede393e01218b063529dac002668553703a))
* update GraphQL demo with cursor pagination ([#245](https://github.com/ghiscoding/slickgrid-react/issues/245)) ([4fc6616](https://github.com/ghiscoding/slickgrid-react/commit/4fc6616b274f73e0b3978f089f8efc806e213ce1))

## [3.3.2](https://github.com/ghiscoding/slickgrid-react/compare/v3.3.0...v3.3.2) (2023-10-14)

### Bug Fixes

* **graphql:** column with complex object could throw null pointer exception ([#229](https://github.com/ghiscoding/slickgrid-react/issues/229)) ([2cbb717](https://github.com/ghiscoding/slickgrid-react/commit/2cbb7174eec1d775c1413b4b1e8958bfcbc208f1))
* remove unused code editor files from npm publish ([e913649](https://github.com/ghiscoding/slickgrid-react/commit/e913649b5985cf03e44d1c28b0242acf997d14a5))

# [3.3.0](https://github.com/ghiscoding/slickgrid-react/compare/v3.2.2...v3.3.0) (2023-10-05)

### Features

* add pageUp/pageDown/home/end to SlickCellSelection ([#226](https://github.com/ghiscoding/slickgrid-react/issues/226)) ([efc77fe](https://github.com/ghiscoding/slickgrid-react/commit/efc77feb9cfb509b2afaf48dc5285a84c07028d2))

## [3.2.2](https://github.com/ghiscoding/slickgrid-react/compare/v3.2.1...v3.2.2) (2023-09-24)

### Bug Fixes

* bump Slickgrid-Universal w/auto-resize w/o container ([#219](https://github.com/ghiscoding/slickgrid-react/issues/219)) ([4ce1f1f](https://github.com/ghiscoding/slickgrid-react/commit/4ce1f1f8461393e1be78d9218dcc14560449ecb2))

## [3.2.1](https://github.com/ghiscoding/slickgrid-react/compare/v3.2.0...v3.2.1) (2023-09-05)

### Bug Fixes

* **common:** Select Filter/Editor enableRenderHtml invalid displays ([#202](https://github.com/ghiscoding/slickgrid-react/issues/202)) ([a61c239](https://github.com/ghiscoding/slickgrid-react/commit/a61c2395cee6d98cb44837c85450d6292d92a7e0))

# [3.2.0](https://github.com/ghiscoding/slickgrid-react/compare/v3.1.0...v3.2.0) (2023-08-21)

### Features

* **TreeData:** add optional Aggregators for Tree Data totals calc ([#191](https://github.com/ghiscoding/slickgrid-react/issues/191)) ([26bfac5](https://github.com/ghiscoding/slickgrid-react/commit/26bfac59f0ade3dbaba62fb396e40d25461a0f29))

# [3.1.0](https://github.com/ghiscoding/slickgrid-react/compare/v3.0.2...v3.1.0) (2023-07-21)

### Features

* **common:** add optional `scrollIntoView` to GridService `addItems` ([#165](https://github.com/ghiscoding/slickgrid-react/issues/165)) ([2c4aa98](https://github.com/ghiscoding/slickgrid-react/commit/2c4aa98202fe037e07b2d1a52ef24a61e5e0af16))

## [3.0.2](https://github.com/ghiscoding/slickgrid-react/compare/v3.0.1...v3.0.2) (2023-07-01)

### Bug Fixes

* **grouping:** DraggableGrouping could throw when leaving page ([#144](https://github.com/ghiscoding/slickgrid-react/issues/144)) ([2c1c120](https://github.com/ghiscoding/slickgrid-react/commit/2c1c120dc400b081695c05134e8e5d45bb3a7cf5))

# Change Log

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.1](https://github.com/ghiscoding/slickgrid-react/compare/v3.0.0...v3.0.1) (2023-05-30)

### Bug Fixes

* prefer ESM module over CJS & prefer TS loaders ([#113](https://github.com/ghiscoding/slickgrid-react/issues/113)) ([3c1d510](https://github.com/ghiscoding/slickgrid-react/commit/3c1d510bcff82b331fbe0e4c47a7aa24fc6ff7e3))

# [3.0.0](https://github.com/ghiscoding/slickgrid-react/compare/v2.6.4...v3.0.0) (2023-05-29)

### Follow the [Migration 3.x Guide](https://github.com/ghiscoding/slickgrid-react/wiki/Migration-to-3.x)
### ⚠ BREAKING CHANGES

* drop jQuery requirement & use ms-select-vanilla dependency (#109)

## [2.6.4](https://github.com/ghiscoding/slickgrid-react/compare/v2.6.3...v2.6.4) (2023-05-20)

### Bug Fixes

* **export:** fix negative number exports to Excel ([#108](https://github.com/ghiscoding/slickgrid-react/issues/108)) ([c7f93b3](https://github.com/ghiscoding/slickgrid-react/commit/c7f93b3f9a5f49b4106b3eadd1e186112b348723))

## [2.6.3](https://github.com/ghiscoding/slickgrid-react/compare/v2.6.2...v2.6.3) (2023-03-23)

### Bug Fixes

* **deps:** update all non-major dependencies to ~2.6.3 ([#73](https://github.com/ghiscoding/slickgrid-react/issues/73)) ([f1b4c36](https://github.com/ghiscoding/slickgrid-react/commit/f1b4c36253baceef3740a20c2dcd817d1671c952))
* **presets:** dynamic columns should be auto-inserted with Grid Presets ([#74](https://github.com/ghiscoding/slickgrid-react/issues/74)) ([df7f777](https://github.com/ghiscoding/slickgrid-react/commit/df7f7770c533a0cf3119a094efbd5c26432e5e3d))

## [2.6.2](https://github.com/ghiscoding/slickgrid-react/compare/v2.6.1...v2.6.2) (2023-03-03)

### Bug Fixes

* draggable grouping shouldn't throw when dynamically changing cols ([#62](https://github.com/ghiscoding/slickgrid-react/issues/62)) ([b934d0a](https://github.com/ghiscoding/slickgrid-react/commit/b934d0a30c1331389f91550ec15bca3bbf8633a6))

## [2.6.1](https://github.com/ghiscoding/slickgrid-react/compare/v2.6.0...v2.6.1) (2023-02-24)

### Bug Fixes

* **common:** remove jQuery import to avoid duplicate jQuery load ([1b57443](https://github.com/ghiscoding/slickgrid-react/commit/1b574439670f92c63258b9c0b8150650ebde8046))

# [2.6.0](https://github.com/ghiscoding/slickgrid-react/compare/v2.5.0...v2.6.0) (2023-02-24)

### Bug Fixes

* regression Edit cell mouseout should save & excel copy should work ([#57](https://github.com/ghiscoding/slickgrid-react/issues/57)) ([152bc80](https://github.com/ghiscoding/slickgrid-react/commit/152bc8073f676544c0dbd133b51b4196b55b3665))

# [2.5.0](https://github.com/ghiscoding/slickgrid-react/compare/v2.4.0...v2.5.0) (2023-02-17)

### Bug Fixes

* **deps:** update all non-major dependencies ([#43](https://github.com/ghiscoding/slickgrid-react/issues/43)) ([a7c59ef](https://github.com/ghiscoding/slickgrid-react/commit/a7c59efa2b7a83c2b1e72be0686bf3058cac3daa))
* **deps:** update dependency dompurify to v3 ([#48](https://github.com/ghiscoding/slickgrid-react/issues/48)) ([9f8cb15](https://github.com/ghiscoding/slickgrid-react/commit/9f8cb15111d1db9ebd43fe6fc67ad440843e5160))
* excel copy buffer should work w/editable grid, fixes [#36](https://github.com/ghiscoding/slickgrid-react/issues/36) ([#52](https://github.com/ghiscoding/slickgrid-react/issues/52)) ([f3c642c](https://github.com/ghiscoding/slickgrid-react/commit/f3c642cfd7f87756e064a1927acefb87b17196fd))

# [2.4.0](https://github.com/ghiscoding/slickgrid-react/compare/v2.3.0...v2.4.0) (2023-02-04)

### Bug Fixes

* use DOMPurify correct namespace for dts file ([#45](https://github.com/ghiscoding/slickgrid-react/issues/45)) ([8f2d6c3](https://github.com/ghiscoding/slickgrid-react/commit/8f2d6c3e4374026985eb22062e3e5b86af78efc8))

# [2.3.0](https://github.com/ghiscoding/slickgrid-react/compare/v2.2.0...v2.3.0) (2023-02-04)

### Features

* **dataView:** add option to apply row selection to all pages ([#44](https://github.com/ghiscoding/slickgrid-react/issues/44)) ([d878e4f](https://github.com/ghiscoding/slickgrid-react/commit/d878e4f3401a1f095cbaa6ad24d17a0c33312fce))

# [2.2.0](https://github.com/ghiscoding/slickgrid-react/compare/v2.1.2...v2.2.0) (2023-01-22)

### Features

* **filters:** new flag to disable special chars input filter parsing ([#35](https://github.com/ghiscoding/slickgrid-react/issues/35)) ([aaf7936](https://github.com/ghiscoding/slickgrid-react/commit/aaf7936339bea00395de6300234e469bd989f969))

# Change Log

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.2](https://github.com/ghiscoding/slickgrid-react/compare/v2.1.1...v2.1.2) (2022-12-24)

### Bug Fixes

* **common:** cell selection in Firefox not working ([#28](https://github.com/ghiscoding/slickgrid-react/issues/28)) ([459c127](https://github.com/ghiscoding/slickgrid-react/commit/459c1272a45449003a628fdc5b406a3e3c211219))

## [2.1.1](https://github.com/ghiscoding/slickgrid-react/compare/v2.1.0...v2.1.1) (2022-12-22)

### Bug Fixes

* **styling:** make Grid Menu item full width instead of max-content ([#27](https://github.com/ghiscoding/slickgrid-react/issues/27)) ([530adc4](https://github.com/ghiscoding/slickgrid-react/commit/530adc4a792a897fc49adfab223dec18d120d151))

# Change Log

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.1.0](https://github.com/ghiscoding/slickgrid-react/compare/2.0.4...v2.1.0) (2022-12-22)

### Features

* **exports:** add auto-detect and Excel custom cell (column) styling ([#25](https://github.com/ghiscoding/slickgrid-react/issues/25)) ([14a8be1](https://github.com/ghiscoding/slickgrid-react/commit/14a8be14cc2075123c74c8a3cdc12f85aa4c1c77))

## [2.0.4](https://github.com/ghiscoding/slickgrid-react/compare/2.0.3...2.0.4) (2022-12-09)

## [2.0.3](https://github.com/ghiscoding/slickgrid-react/compare/2.0.2...2.0.3) (2022-12-09)

## [2.0.2](https://github.com/ghiscoding/slickgrid-react/compare/2.0.1...2.0.2) (2022-12-09)

## [2.0.1](https://github.com/ghiscoding/slickgrid-react/compare/2.0.0...2.0.1) (2022-12-09)

### Bug Fixes

* **build:** component should be <SlickgridReact/> ([#22](https://github.com/ghiscoding/slickgrid-react/issues/22)) ([f11a231](https://github.com/ghiscoding/slickgrid-react/commit/f11a23107f2ac408afc826c642778870f0bae932))

# [2.0.0](https://github.com/ghiscoding/slickgrid-react/compare/549862ffff59bac1ad2ad86aae0bfad23ed686b3...2.0.0) (2022-12-08)

### Bug Fixes

* add missing grid container for HeaderMenu plugin to work correctly ([ca9887e](https://github.com/ghiscoding/slickgrid-react/commit/ca9887e119e6d3d61acace26197e6e299d536c84))
* **comp:** switch to reusable Slickgrid-Universal Pagination ([549862f](https://github.com/ghiscoding/slickgrid-react/commit/549862ffff59bac1ad2ad86aae0bfad23ed686b3))
* Custom Events not working out of the box in React ([1a16ae3](https://github.com/ghiscoding/slickgrid-react/commit/1a16ae3491f4efa533a4b43c4aa8b7c137ca45a4))
* few more small examples fixes ([4ffc694](https://github.com/ghiscoding/slickgrid-react/commit/4ffc69457633e99aef71c7879087e4e2919af22e))
* fixing few small issues in Examples after adding Cypress E2E tests ([217bf9d](https://github.com/ghiscoding/slickgrid-react/commit/217bf9d7e72ae40f1a02974e681f26494ae51807))
* Grid Presets should load all presets including pinning ([3253148](https://github.com/ghiscoding/slickgrid-react/commit/32531486c617d16a8e8a01807438f3499c9d8c53))
* most Examples should now work with Custom Events and i18n ([d3100b2](https://github.com/ghiscoding/slickgrid-react/commit/d3100b21629369d12bc3446f674242be34496969))
* **pinning:** cols reorder & freezing shouldn't affect order ([#12](https://github.com/ghiscoding/slickgrid-react/issues/12)) ([b6c806b](https://github.com/ghiscoding/slickgrid-react/commit/b6c806b3a24327ad4c54b1e37f4cd7a31b5acc6a))
* **sorting:** update Slickgrid-Universal, fixes date sort shuffling ([#21](https://github.com/ghiscoding/slickgrid-react/issues/21)) ([2d35508](https://github.com/ghiscoding/slickgrid-react/commit/2d35508d58de82cbdfdefc25b1df67dbcb7bcfcf))
* **ui:** use correct grid container on Resizer to fix Pagination ([b00dc98](https://github.com/ghiscoding/slickgrid-react/commit/b00dc98153934922e77b9a113f36eb191ed5ab89))

### Features

* add locale support via react-i18next ([c7c86d0](https://github.com/ghiscoding/slickgrid-react/commit/c7c86d00ac7212aa40c25f6d9b998cbbf71e1c75))
* add new Example 33 (tooltip) and 34 (trading platform) ([aa4ad8b](https://github.com/ghiscoding/slickgrid-react/commit/aa4ad8bc8975a8c2e76b8bb2ef11a46e6c8f3149))
* add Slots and fix issue to hide header row when provided ([d9bcded](https://github.com/ghiscoding/slickgrid-react/commit/d9bcdedd993d4ccbbca8e1a1759372c89878e3c1))
* add Tree Data grid functionality ([6422ae0](https://github.com/ghiscoding/slickgrid-react/commit/6422ae0eca678c878ff4311187f78d3879f8b38c))
* **core:** BREAKING CHANGE replace jQueryUI by SortableJS ([e4052d6](https://github.com/ghiscoding/slickgrid-react/commit/e4052d62bba7f150b68c2e299fe074dd75729246))
* **OData:** add `$select` and `$expand` query options ([631434c](https://github.com/ghiscoding/slickgrid-react/commit/631434ccb8051ac7fcd896732b1e6ece3e8f23ef))
* upgrade to latest Slickgrid-Universal version 1.x ([3a12f0f](https://github.com/ghiscoding/slickgrid-react/commit/3a12f0f516dbeae84daec875914f31d2d223f8d0))

### [1.0.0] (2021-09-18)
