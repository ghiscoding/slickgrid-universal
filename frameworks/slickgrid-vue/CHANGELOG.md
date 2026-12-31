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

* **deps:** update all non-major dependencies ([#3014](https://github.com/ghiscoding/slickgrid-universal/issues/3014)) ([4fe04d3](https://github.com/ghiscoding/slickgrid-universal/commit/4fe04d3f5975c29a289a9d746067637877432e37)) - by @renovate-bot
* restore column dragging and clipboard behavior ([#3009](https://github.com/ghiscoding/slickgrid-universal/issues/3009)) ([e8d3024](https://github.com/ghiscoding/slickgrid-universal/commit/e8d30241ba649544e5ed112d35363cf0783770ee)) - by @ghiscoding

## [11.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.1.0...v11.2.0) (2026-12-09)

### Features

* create new Calculated Columns plugin ([#2963](https://github.com/ghiscoding/slickgrid-universal/issues/2963)) ([a014c84](https://github.com/ghiscoding/slickgrid-universal/commit/a014c84a145fe4caba7cf5545f43dda512ace55c)) - by @ghiscoding
* **formulas:** create new Formula Editor plugin ([#2716](https://github.com/ghiscoding/slickgrid-universal/issues/2716)) ([54c37b8](https://github.com/ghiscoding/slickgrid-universal/commit/54c37b8cac0a83a5ef6b1726955273a8256da12e)) - by @ghiscoding

### Bug Fixes

* allow menus to mount inside custom dialogs ([#2975](https://github.com/ghiscoding/slickgrid-universal/issues/2975)) ([3f33bff](https://github.com/ghiscoding/slickgrid-universal/commit/3f33bff625baf32291d38a7515bfb315f5fe2459)) - by @ghiscoding
* **common:** improve screen reader narration and keyboard a11y ([#2966](https://github.com/ghiscoding/slickgrid-universal/issues/2966)) ([a90b49d](https://github.com/ghiscoding/slickgrid-universal/commit/a90b49d7defa61e6ed1a50d625607e968fe7451a)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2973](https://github.com/ghiscoding/slickgrid-universal/issues/2973)) ([5d0f681](https://github.com/ghiscoding/slickgrid-universal/commit/5d0f68120a8549e6792448cd7c41d87f0ecbfda4)) - by @renovate-bot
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

* **deps:** update all non-major dependencies ([#2910](https://github.com/ghiscoding/slickgrid-universal/issues/2910)) ([5fadfe0](https://github.com/ghiscoding/slickgrid-universal/commit/5fadfe0f8791b76b5c298566f22d7f1bee1f2938)) - by @renovate-bot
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
* **deps:** update all non-major dependencies ([#2823](https://github.com/ghiscoding/slickgrid-universal/issues/2823)) ([19333e8](https://github.com/ghiscoding/slickgrid-universal/commit/19333e8c79bb8c0455afc6691a09bd8f4f72501b)) - by @renovate-bot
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

### Bug Fixes

* **deps:** update all non-major dependencies ([#2820](https://github.com/ghiscoding/slickgrid-universal/issues/2820)) ([2b58da6](https://github.com/ghiscoding/slickgrid-universal/commit/2b58da63c3a6c98be2b9b53b7feaaa4b2c0b90be)) - by @renovate-bot

## [10.11.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.1...v10.11.2) (2026-10-01)

**Note:** Version bump only for package slickgrid-vue

## [10.11.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.0...v10.11.1) (2026-09-30)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2812](https://github.com/ghiscoding/slickgrid-universal/issues/2812)) ([0b3a9f6](https://github.com/ghiscoding/slickgrid-universal/commit/0b3a9f68185833fe2c15d1fa887b23878253c3d3)) - by @renovate-bot

## [10.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.10.0...v10.11.0) (2026-09-15)

### Features

* **common:** add automatic height for multiline column headers ([#2780](https://github.com/ghiscoding/slickgrid-universal/issues/2780)) ([70ae771](https://github.com/ghiscoding/slickgrid-universal/commit/70ae771a38c43b12303b97f495172e2ad3cb98c0)) - by @ghiscoding

### Bug Fixes

* **common:** rename changeColumnsArrangement to applyColumnLayout ([#2779](https://github.com/ghiscoding/slickgrid-universal/issues/2779)) ([33bfbb1](https://github.com/ghiscoding/slickgrid-universal/commit/33bfbb1d2bf19e446d96a9fa85f7faca292c7310)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2790](https://github.com/ghiscoding/slickgrid-universal/issues/2790)) ([d380950](https://github.com/ghiscoding/slickgrid-universal/commit/d380950fc33e90e3ab438039c45e336d413dbdb5)) - by @renovate-bot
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
* **deps:** update all non-major dependencies ([#2731](https://github.com/ghiscoding/slickgrid-universal/issues/2731)) ([839eb01](https://github.com/ghiscoding/slickgrid-universal/commit/839eb011c855d2e871d489e140313e8e207051db)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2771](https://github.com/ghiscoding/slickgrid-universal/issues/2771)) ([aef1507](https://github.com/ghiscoding/slickgrid-universal/commit/aef15079213a77524fc3337d96e89b7b1fbb3c84)) - by @renovate-bot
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

* **deps:** update all non-major dependencies ([#2692](https://github.com/ghiscoding/slickgrid-universal/issues/2692)) ([cab9a82](https://github.com/ghiscoding/slickgrid-universal/commit/cab9a82ccb3eccd888f90336af2e30a844cdc61e)) - by @ghiscoding
* **exports:** add new variable row height to Excel/PDF Export Services ([#2677](https://github.com/ghiscoding/slickgrid-universal/issues/2677)) ([66d8876](https://github.com/ghiscoding/slickgrid-universal/commit/66d88767e5bfe706de2e08de61362a61e0ad1257)) - by @ghiscoding

## [10.8.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.2...v10.8.3) (2026-07-04)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2638](https://github.com/ghiscoding/slickgrid-universal/issues/2638)) ([a0954eb](https://github.com/ghiscoding/slickgrid-universal/commit/a0954eb0c9004e43e85dfc8fdcee4aad1c05ed55)) - by @renovate-bot

## [10.8.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.1...v10.8.2) (2026-06-20)

**Note:** Version bump only for package slickgrid-vue

## [10.8.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.0...v10.8.1) (2026-06-19)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2620](https://github.com/ghiscoding/slickgrid-universal/issues/2620)) ([9b212c3](https://github.com/ghiscoding/slickgrid-universal/commit/9b212c3b2c020a281bceedfea1f9a7448fbe9f30)) - by @renovate-bot

## [10.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.1...v10.8.0) (2026-06-13)

### Features

* **TreeData:** add maxVisibleDepth option + runtime API ([#2591](https://github.com/ghiscoding/slickgrid-universal/issues/2591)) ([fa2f5ef](https://github.com/ghiscoding/slickgrid-universal/commit/fa2f5ef0f07cd4c7c2e25aaed8139baa5b23f2e4)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2592](https://github.com/ghiscoding/slickgrid-universal/issues/2592)) ([b81fe8b](https://github.com/ghiscoding/slickgrid-universal/commit/b81fe8b896e5d0dcbb20a1dab4afd9e423aa5691)) - by @renovate-bot
* onBeforeSort should be cancellable from Header Menu ([#2610](https://github.com/ghiscoding/slickgrid-universal/issues/2610)) ([e524a14](https://github.com/ghiscoding/slickgrid-universal/commit/e524a1402c87e66092da7e426ab23626673968c2)) - by @ghiscoding
* updating columns should include internal plugin columns ([#2607](https://github.com/ghiscoding/slickgrid-universal/issues/2607)) ([968e643](https://github.com/ghiscoding/slickgrid-universal/commit/968e643552d5792b3ad19bf7a4bfc0b6ecb1b0f6)) - by @ghiscoding

## [10.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.0...v10.7.1) (2026-05-16)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2580](https://github.com/ghiscoding/slickgrid-universal/issues/2580)) ([b4e6897](https://github.com/ghiscoding/slickgrid-universal/commit/b4e6897025ed6e24f9f8859385c6123632c40374)) - by @renovate-bot
* **regression:** grouping with other hidden columns should still work ([#2585](https://github.com/ghiscoding/slickgrid-universal/issues/2585)) ([e69f68d](https://github.com/ghiscoding/slickgrid-universal/commit/e69f68ddc99234c3e6a1e11058583a34c4230ea9)) - by @ghiscoding

## [10.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.6.0...v10.7.0) (2026-05-09)

### Features

* **core:** add optional formatted data cache for large dataset exports and rendering ([#2563](https://github.com/ghiscoding/slickgrid-universal/issues/2563)) ([15e3ca0](https://github.com/ghiscoding/slickgrid-universal/commit/15e3ca0bf782d2c37f7eb8e08af93722cffbd530)) - by @ghiscoding
* provide default callbacks for Row Move plugin when null ([#2577](https://github.com/ghiscoding/slickgrid-universal/issues/2577)) ([6e866a2](https://github.com/ghiscoding/slickgrid-universal/commit/6e866a263cf2db8d368b7c0ee9b59f23939393ed)) - by @ghiscoding

### Bug Fixes

* respect `multiSelect` in checkbox and row keyboard selection ([#2573](https://github.com/ghiscoding/slickgrid-universal/issues/2573)) ([c684ea6](https://github.com/ghiscoding/slickgrid-universal/commit/c684ea6f59c2b1975057057338b92e09b0a76518)) - by @ghiscoding

### Reverts

* Revert "chore(deps): update dependency vite-plugin-dts to v5 (#2567)" (#2568) ([cd71cd7](https://github.com/ghiscoding/slickgrid-universal/commit/cd71cd7bed57a19ee2b106b0c90bc58f450c8147)), closes [#2567](https://github.com/ghiscoding/slickgrid-universal/issues/2567) [#2568](https://github.com/ghiscoding/slickgrid-universal/issues/2568) - by @ghiscoding

## [10.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.2...v10.6.0) (2026-05-02)

### Features

* add Grouping/TreeData option to `toggleOnNodeTitle` ([#2552](https://github.com/ghiscoding/slickgrid-universal/issues/2552)) ([3ab60f1](https://github.com/ghiscoding/slickgrid-universal/commit/3ab60f1b3002623a32a2a804190415debe1eac0e)) - by @ghiscoding
* onAfterDelete hook for rowBasedEditing ([#2557](https://github.com/ghiscoding/slickgrid-universal/issues/2557)) ([d9412ab](https://github.com/ghiscoding/slickgrid-universal/commit/d9412ab9e33e019475a98cf6b270276b27d0de0a)) - by @zewa666

## [10.5.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.1...v10.5.2) (2026-04-25)

**Note:** Version bump only for package slickgrid-vue

## [10.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.0...v10.5.1) (2026-04-22)

**Note:** Version bump only for package slickgrid-vue

## [10.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.2...v10.5.0) (2026-04-18)

**Note:** Version bump only for package slickgrid-vue

## [10.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.3.0...v10.4.0) (2026-04-02)

### Features

* create new optional SQL Backend Service package ([#2504](https://github.com/ghiscoding/slickgrid-universal/issues/2504)) ([b506522](https://github.com/ghiscoding/slickgrid-universal/commit/b50652267d335bb0fcd1deb635d1b5e05541705b)) - by @ghiscoding

## [10.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.2.0...v10.3.0) (2026-03-24)

### Features

* create new Ms Fluent UI Theme ([#2491](https://github.com/ghiscoding/slickgrid-universal/issues/2491)) ([31d185a](https://github.com/ghiscoding/slickgrid-universal/commit/31d185aa5c35d8ad4c1d3c479571c702c300a8b6)) - by @ghiscoding

### Bug Fixes

* allow opening Context Menu from anywhere in viewport ([#2485](https://github.com/ghiscoding/slickgrid-universal/issues/2485)) ([572005c](https://github.com/ghiscoding/slickgrid-universal/commit/572005cce3c72534299daafcb39416257dc88676)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2494](https://github.com/ghiscoding/slickgrid-universal/issues/2494)) ([cd8c6b2](https://github.com/ghiscoding/slickgrid-universal/commit/cd8c6b2f35d3265900ef1f21805b10c435b4ea18)) - by @renovate-bot
* rename internal icons from .mdi to .sgi class (to fix new Theme w/o MDI icon set) ([#2489](https://github.com/ghiscoding/slickgrid-universal/issues/2489)) ([d7222f6](https://github.com/ghiscoding/slickgrid-universal/commit/d7222f6a051fd01b71c108531c477335f4e65804)) - by @ghiscoding

## [10.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.1...v10.2.0) (2026-03-14)

### Features

* add `columnListBuilder` to ColumnPicker/GridMenu ([#2442](https://github.com/ghiscoding/slickgrid-universal/issues/2442)) ([0e439dc](https://github.com/ghiscoding/slickgrid-universal/commit/0e439dcf1c212bfbfa22eb6d93ddbd5b6b6c67d6)) - by @ghiscoding
* add Grid Menu option to `hideColumnPicker` ([#2445](https://github.com/ghiscoding/slickgrid-universal/issues/2445)) ([afc109f](https://github.com/ghiscoding/slickgrid-universal/commit/afc109fd5974af98eacd42130dd42492fb14389b)) - by @ghiscoding

## [10.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.0...v10.1.1) (2026-03-09)

**Note:** Version bump only for package slickgrid-vue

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
* **deps:** update all non-major dependencies ([#2221](https://github.com/ghiscoding/slickgrid-universal/issues/2221)) ([e9ed934](https://github.com/ghiscoding/slickgrid-universal/commit/e9ed93490303f5eaa85cf05402e26ef7b9ae60d8)) - by @renovate-bot

## [9.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.8.0...v9.9.0) (2025-09-20)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2151](https://github.com/ghiscoding/slickgrid-universal/issues/2151)) ([36e1b83](https://github.com/ghiscoding/slickgrid-universal/commit/36e1b834aa1c44682f314cea93205dc5b388f1a2)) - by @renovate-bot
* make Row Detail plugin work with Grouping ([#2165](https://github.com/ghiscoding/slickgrid-universal/issues/2165)) ([af51395](https://github.com/ghiscoding/slickgrid-universal/commit/af51395d3c73fab7afdcfc2abe0282847b442f71)) - by @ghiscoding
* validate allowed frozen column only when setting grid options ([#2139](https://github.com/ghiscoding/slickgrid-universal/issues/2139)) ([9d74f01](https://github.com/ghiscoding/slickgrid-universal/commit/9d74f0146cc0dbbea549d11a25325edb38fc40fb)) - by @ghiscoding
* validate allowed frozen column or alert when setting option ([#2145](https://github.com/ghiscoding/slickgrid-universal/issues/2145)) ([f550a99](https://github.com/ghiscoding/slickgrid-universal/commit/f550a99a40a5453c3c9a18e159720a1f6db6fb60)) - by @ghiscoding
* validate to always have 1 or more column on right freeze section ([#2154](https://github.com/ghiscoding/slickgrid-universal/issues/2154)) ([cacfb70](https://github.com/ghiscoding/slickgrid-universal/commit/cacfb704adbc16844ba9ce5564f0a4354054a749)) - by @ghiscoding
* **vue:** Row Detail in Vue shouldn't re-render same html twice ([#2166](https://github.com/ghiscoding/slickgrid-universal/issues/2166)) ([94a51c7](https://github.com/ghiscoding/slickgrid-universal/commit/94a51c7c94f3e17c9ae70bf945da2f716c515568)) - by @ghiscoding

## [9.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.7.0...v9.8.0) (2025-08-23)

### Bug Fixes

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

* **filter:** input filter empty values & save GridState/Preset ([#2041](https://github.com/ghiscoding/slickgrid-universal/issues/2041)) ([8c77f27](https://github.com/ghiscoding/slickgrid-universal/commit/8c77f27f8c60066173f43ef7a170b75e4393ebe2)) - by @ghiscoding

## [9.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.1.0...v9.2.0) (2025-06-14)

### Features

* **core:** add slick group totals formatter font weight style variable ([#2001](https://github.com/ghiscoding/slickgrid-universal/issues/2001)) ([3b33891](https://github.com/ghiscoding/slickgrid-universal/commit/3b338913992d0332cb20d4bd9088dd9490957679)) - by @anton-gustafsson

## [9.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.3...v9.1.0) (2025-05-31)

### Features

* Composite Editor should support cell selection ([#1990](https://github.com/ghiscoding/slickgrid-universal/issues/1990)) ([0a7ab6e](https://github.com/ghiscoding/slickgrid-universal/commit/0a7ab6e3b59176a3d4a6af67bdca8c31b681aad3)), closes [#1987](https://github.com/ghiscoding/slickgrid-universal/issues/1987) - by @wscherphof

## [9.0.3](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.2...v9.0.3) (2025-05-16)

**Note:** Version bump only for package slickgrid-vue

## [9.0.2](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.0...v9.0.2) (2025-05-16)

**Note:** Version bump only for package slickgrid-vue

## [9.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.14.0...v9.0.0) (2025-05-10)

> [!NOTE]
> #### Follow the [Migration to 9.0](https://ghiscoding.gitbook.io/slickgrid-vue/migrations/migration-to-9.x) for all the changes and take a look at the [v9.0.0](https://github.com/ghiscoding/slickgrid-universal/releases/tag/v9.0.0) release for the announcement and quick info.

### ⚠ BREAKING CHANGES

* remove Arrow pointer from Custom Tooltip (#1964)
* prepare next major release v9.0 (#1947)

### Features

* prepare next major release v9.0 ([#1947](https://github.com/ghiscoding/slickgrid-universal/issues/1947)) ([0bbc398](https://github.com/ghiscoding/slickgrid-universal/commit/0bbc39803c6956f74f6a6b46dc39eb3a97ec84a5)) - by @ghiscoding

### Bug Fixes

* **deps:** update vuejs dependencies ([#1967](https://github.com/ghiscoding/slickgrid-universal/issues/1967)) ([42d8cb1](https://github.com/ghiscoding/slickgrid-universal/commit/42d8cb127701045976d9feba0269e95809e295d7)) - by @renovate-bot
* remove Arrow pointer from Custom Tooltip ([#1964](https://github.com/ghiscoding/slickgrid-universal/issues/1964)) ([018169d](https://github.com/ghiscoding/slickgrid-universal/commit/018169df816441d0a8d780299ecabbc81163caba)) - by @ghiscoding
* Row Detail open/close multiple times should always re-render ([#1959](https://github.com/ghiscoding/slickgrid-universal/issues/1959)) ([8b1437c](https://github.com/ghiscoding/slickgrid-universal/commit/8b1437cab5c1a445406414157adacef78854862c)) - by @ghiscoding

# [1.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v1.1.4...v1.2.0) (2025-04-26)

### Features

* allow providing custom date format via base Date Formatter ([#1928](https://github.com/ghiscoding/slickgrid-universal/issues/1928)) ([d47a63d](https://github.com/ghiscoding/slickgrid-universal/commit/d47a63d50d296227aba0655e4035f7c3ce09beb5)) - by @ghiscoding
* **filter:** add `collectionLazy` callback to Column Filter ([#1923](https://github.com/ghiscoding/slickgrid-universal/issues/1923)) ([23bbbeb](https://github.com/ghiscoding/slickgrid-universal/commit/23bbbeb1cc90fcf10bc892749be20af5c5bb39a9)) - by @ghiscoding

## [1.1.4](https://github.com/ghiscoding/slickgrid-universal/compare/v1.1.2...v1.1.4) (2025-04-09)

### Bug Fixes

* error in CSS ([#1890](https://github.com/ghiscoding/slickgrid-universal/issues/1890)) ([6b23d5a](https://github.com/ghiscoding/slickgrid-universal/commit/6b23d5a079b367be9be57d778c543f9f0e86c324)) - by @wboevink

## [1.1.2](https://github.com/ghiscoding/slickgrid-universal/compare/v1.0.2...v1.1.2) (2025-03-29)

### Bug Fixes

* shift + a should not select all cells upwards ([#1880](https://github.com/ghiscoding/slickgrid-universal/issues/1880)) ([9e77821](https://github.com/ghiscoding/slickgrid-universal/commit/9e77821befb6fed4a05d9d3db1202b3cf3edcf73)) - by @zewa666

## <small>1.1.1 (2025-03-19)</small>

## 1.1.1 (2025-03-18)

### Bug Fixes

* **deps:** update vuejs dependencies ([#1874](https://github.com/ghiscoding/slickgrid-universal/issues/1874)) ([66e4814](https://github.com/ghiscoding/slickgrid-universal/commit/66e4814c274189b7914a5c98deb544ec0b220583)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1875](https://github.com/ghiscoding/slickgrid-universal/issues/1875)) ([81f4803](https://github.com/ghiscoding/slickgrid-universal/commit/81f480354993fee8e882f85dbb2c1823a406139c)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1876](https://github.com/ghiscoding/slickgrid-universal/issues/1876)) ([927a708](https://github.com/ghiscoding/slickgrid-universal/commit/927a7087e20af5d7d1e1335147382ca98d3c2389)) - by @renovate-bot
* Row Detail and filtering should work with vanilla grid ([#1867](https://github.com/ghiscoding/slickgrid-universal/issues/1867)) ([7f37965](https://github.com/ghiscoding/slickgrid-universal/commit/7f379657719db8b5800b016614a2f5544643510e)) - by @ghiscoding
* Row Detail should also work with fixed grid height or w/o autoHeight ([#1868](https://github.com/ghiscoding/slickgrid-universal/issues/1868)) ([1ccb36f](https://github.com/ghiscoding/slickgrid-universal/commit/1ccb36ff6bd12b75ef351bf5ec234fc66e004ac6)) - by @ghiscoding
* **vue:** don't rely on `i18next` interface since dep is optional ([#1872](https://github.com/ghiscoding/slickgrid-universal/issues/1872)) ([1527de0](https://github.com/ghiscoding/slickgrid-universal/commit/1527de03c6bccecac2a63f6b1244175c815b3206)) - by @ghiscoding
* **vue:** Row Detail redraw all should work as expected ([#1865](https://github.com/ghiscoding/slickgrid-universal/issues/1865)) ([b4254ca](https://github.com/ghiscoding/slickgrid-universal/commit/b4254caceca430f3ec48ec9339a4b8390b5acbd1)) - by @ghiscoding

## 1.1.0 (2025-03-01)

### Features

* Row Detail with inner grids ([#1853](https://github.com/ghiscoding/slickgrid-universal/issues/1853)) ([3c9d544](https://github.com/ghiscoding/slickgrid-universal/commit/3c9d54493ce670611a25a6cf4944fed9c2bfe280)) - by @ghiscoding

### Bug Fixes

* chore(deps): update all non-major dependencies (#1851) ([832a66c](https://github.com/ghiscoding/slickgrid-universal/commit/832a66c)), closes [#1851](https://github.com/ghiscoding/slickgrid-universal/issues/1851)

## [1.0.2](https://github.com/ghiscoding/slickgrid-universal/slickgrid-vue/compare/v1.0.1...v1.0.2) (2025-02-08)

* **vue:** Row Detail were not unmounted correctly before recreating them ([#1840](https://github.com/ghiscoding/slickgrid-universal/issues/1840)) ([080e815](https://github.com/ghiscoding/slickgrid-universal/commit/080e815b3b83f99d07bbd8e1c8e70ff75e90057f)) - by @ghiscoding

## [1.0.1](https://github.com/ghiscoding/slickgrid-universal/slickgrid-vue/compare/v1.0.0...v1.0.1) (2025-01-25)

# [1.0.0](https://github.com/ghiscoding/slickgrid-universal/slickgrid-vue/compare/v0.2.0...v1.0.0) (2025-01-21)

- **vue:** add `rowspan` to Slickgrid-Vue ([#1804](https://github.com/ghiscoding/slickgrid-universal/issues/1804)) ([a7e394d](https://github.com/ghiscoding/slickgrid-universal/commit/a7e394db31b98dbefd6dc7567cf14c031ef92215)) - by @ghiscoding

## [0.2.1](https://github.com/ghiscoding/slickgrid-universal/slickgrid-vue/compare/v0.2.0...v0.2.1) (2024-12-14)

### Bug Fixes

- **vue:** publish with pnpm to correctly replace `workspace:` protocol with real version - by @ghiscoding

# [0.2.0](https://github.com/ghiscoding/slickgrid-universal/slickgrid-vue/compare/v0.1.0...v0.2.0) (2024-12-14)

### ⚠ BREAKING CHANGES

- `i18next` is now totally optional and must be `provide`d separately.

### Features

- **vue:** allow using SlickgridVue component w/o grid options ([#1771](https://github.com/ghiscoding/slickgrid-universal/issues/1771)) ([2a24968](https://github.com/ghiscoding/slickgrid-universal/commit/2a249683fca9dda7785ffb4f99f2ff2e6270de2c)) - by @ghiscoding
- **vue:** dynamically create grid from imported CSV data ([#1773](https://github.com/ghiscoding/slickgrid-universal/issues/1773)) ([d67d339](https://github.com/ghiscoding/slickgrid-universal/commit/d67d339519299db070d0f693a0b51710c8e3896a)) - by @ghiscoding
- **vue:** make I18Next totally optional in Slickgrid-Vue ([#1765](https://github.com/ghiscoding/slickgrid-universal/issues/1765)) ([9a225c9](https://github.com/ghiscoding/slickgrid-universal/commit/9a225c99f09b62e1703909b4f90e581a42c7921e)) - by @ghiscoding

### Bug Fixes

- add missing collection observer in Vue grid implementation ([#1762](https://github.com/ghiscoding/slickgrid-universal/issues/1762)) ([a99d143](https://github.com/ghiscoding/slickgrid-universal/commit/a99d143a1bd0f13143ea8a40451e1c33569465c5)) - by @ghiscoding
- **deps:** update vue.js dependencies ([#1776](https://github.com/ghiscoding/slickgrid-universal/issues/1776)) ([6060d94](https://github.com/ghiscoding/slickgrid-universal/commit/6060d94d427dd34672921357f3c34f841b39b9c7)) - by @renovate-bot
- **vue:** use dts w/Rollup to fix types & pass "are the types wrong" ([#1766](https://github.com/ghiscoding/slickgrid-universal/issues/1766)) ([30fa904](https://github.com/ghiscoding/slickgrid-universal/commit/30fa9045175198324fc20bfa18219c9a1809fe55)) - by @ghiscoding

# [0.1.0](https://github.com/ghiscoding/slickgrid-universal/slickgrid-vue/compare/v0.1.0...v0.2.0) (2024-11-30)

### Features

- create new Slickgrid-Vue package to support VueJS framework ([#1753](https://github.com/ghiscoding/slickgrid-universal/issues/1753)) ([ec4323b](https://github.com/ghiscoding/slickgrid-universal/commit/ec4323bfd201012c767e2614f3c390c6479ce00e)) - by @ghiscoding
