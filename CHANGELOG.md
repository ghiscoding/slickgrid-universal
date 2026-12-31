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

* **common:** dedupe caniuse-lite to restore CSS minification ([#2998](https://github.com/ghiscoding/slickgrid-universal/issues/2998)) ([b220edf](https://github.com/ghiscoding/slickgrid-universal/commit/b220edf5056f1d152f54185899c0af94fd97f1c0)) - by @ghiscoding
* **common:** preserve grid focus and labels, fix grouped Select All ([#3004](https://github.com/ghiscoding/slickgrid-universal/issues/3004)) ([ed274d7](https://github.com/ghiscoding/slickgrid-universal/commit/ed274d7ffdcbbd4f899ae38058530356e36212c9)) - by @ghiscoding
* **common:** propagate filter observer registration errors ([#3007](https://github.com/ghiscoding/slickgrid-universal/issues/3007)) ([0d8dfef](https://github.com/ghiscoding/slickgrid-universal/commit/0d8dfef8b7c5b85254c0b96f2bbfd42ec9e1abe8)) - by @ghiscoding
* **common:** skip whitespace-only values in numeric group totals ([#3030](https://github.com/ghiscoding/slickgrid-universal/issues/3030)) ([e63a83e](https://github.com/ghiscoding/slickgrid-universal/commit/e63a83ee2405c935cd000f9ca1d01af758dd2146)) - by @ghiscoding
* **copy-manager:** focus grid only for multi-cell selections ([#3020](https://github.com/ghiscoding/slickgrid-universal/issues/3020)) ([9f413ed](https://github.com/ghiscoding/slickgrid-universal/commit/9f413eddd9114bad24dc7bcb851528a3668ae549)) - by @ghiscoding
* **core:** close the editor on Enter in the last row with autoEdit ([#3019](https://github.com/ghiscoding/slickgrid-universal/issues/3019)) ([71b010d](https://github.com/ghiscoding/slickgrid-universal/commit/71b010d58bdfdf3ac1862f1f14a252325cf253ec)) - by @ghiscoding
* **core:** correct grid auto-height sizing and row positioning ([#3028](https://github.com/ghiscoding/slickgrid-universal/issues/3028)) ([f1d993e](https://github.com/ghiscoding/slickgrid-universal/commit/f1d993eb0d9517915a2a4af00488db73f3982f52)) - by @ghiscoding
* **core:** keep the grid inside its container padding ([#3027](https://github.com/ghiscoding/slickgrid-universal/issues/3027)) ([41c061c](https://github.com/ghiscoding/slickgrid-universal/commit/41c061c883904e556faa87c917c54518b4ee396b)) - by @ghiscoding
* **core:** preserve sort state when onBeforeSort vetoes a sort ([#3024](https://github.com/ghiscoding/slickgrid-universal/issues/3024)) ([8e9c5a9](https://github.com/ghiscoding/slickgrid-universal/commit/8e9c5a9b2f37a70d2dc214bb6acd7c647fef7fe0)) - by @ghiscoding
* **core:** support CSSStyleDeclaration in formatter styles ([#3031](https://github.com/ghiscoding/slickgrid-universal/issues/3031)) ([17e5e18](https://github.com/ghiscoding/slickgrid-universal/commit/17e5e18bd8615171d66194fc9e39c76ab93e163d)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#3014](https://github.com/ghiscoding/slickgrid-universal/issues/3014)) ([4fe04d3](https://github.com/ghiscoding/slickgrid-universal/commit/4fe04d3f5975c29a289a9d746067637877432e37)) - by @renovate-bot
* **deps:** update angular dependencies ([#3013](https://github.com/ghiscoding/slickgrid-universal/issues/3013)) ([f505649](https://github.com/ghiscoding/slickgrid-universal/commit/f505649b7057858819263184c3fbedda6ae74328)) - by @renovate-bot
* **deps:** update angular dependencies ([#3035](https://github.com/ghiscoding/slickgrid-universal/issues/3035)) ([5512d9c](https://github.com/ghiscoding/slickgrid-universal/commit/5512d9c4118c10e412da48f9964fdd6a3115628d)) - by @renovate-bot
* **filters:** EndsWith should not become StartsWith in GraphQL/SQL ([#3018](https://github.com/ghiscoding/slickgrid-universal/issues/3018)) ([eda6a57](https://github.com/ghiscoding/slickgrid-universal/commit/eda6a572858606f3354563690f18986118382379)) - by @youdie006
* **graphql:** keep search terms as typed when building the query ([#3029](https://github.com/ghiscoding/slickgrid-universal/issues/3029)) ([24f3bb0](https://github.com/ghiscoding/slickgrid-universal/commit/24f3bb04aa9441b97bd38432a45066c7b0bcdbf7)) - by @youdie006
* **graphql:** send apostrophes in search terms as typed ([#3033](https://github.com/ghiscoding/slickgrid-universal/issues/3033)) ([e8e346c](https://github.com/ghiscoding/slickgrid-universal/commit/e8e346c7007b1360d3720ce44a7414838cfb9d4c)) - by @youdie006
* **plugins:** restore cancelEditOnDrag for row moves ([#3021](https://github.com/ghiscoding/slickgrid-universal/issues/3021)) ([1add335](https://github.com/ghiscoding/slickgrid-universal/commit/1add33595c9ee02bff7479ef8d2ef0aa111f74bd)) - by @ghiscoding
* restore column dragging and clipboard behavior ([#3009](https://github.com/ghiscoding/slickgrid-universal/issues/3009)) ([e8d3024](https://github.com/ghiscoding/slickgrid-universal/commit/e8d30241ba649544e5ed112d35363cf0783770ee)) - by @ghiscoding
* **sql:** escape single quotes in search terms only once ([#3032](https://github.com/ghiscoding/slickgrid-universal/issues/3032)) ([ee1fa83](https://github.com/ghiscoding/slickgrid-universal/commit/ee1fa837a92077b8cc728e030007a1cf7f07887b)) - by @youdie006
* support grouping drag interactions in Shadow DOM ([#3010](https://github.com/ghiscoding/slickgrid-universal/issues/3010)) ([5d9121c](https://github.com/ghiscoding/slickgrid-universal/commit/5d9121c89bcc29ad68195e9f9224eb00668c154f)) - by @ghiscoding
* **svelte:** resolve example 59 reactivity warnings ([8733439](https://github.com/ghiscoding/slickgrid-universal/commit/8733439301c3a569f6a3f2ae91c04fccee4c671f)) - by @ghiscoding
* **svelte:** update package exports for @sveltejs/package v4 ([#3017](https://github.com/ghiscoding/slickgrid-universal/issues/3017)) ([dcc1ac5](https://github.com/ghiscoding/slickgrid-universal/commit/dcc1ac5d7891605ad7f7004f8a96f993cf7ecbc2)) - by @ghiscoding

### Performance Improvements

* **common:** improve column resize responsiveness during dragging ([#3006](https://github.com/ghiscoding/slickgrid-universal/issues/3006)) ([0fec926](https://github.com/ghiscoding/slickgrid-universal/commit/0fec9265f6669c8001c2f2fcddddfc62fe86302a)) - by @ghiscoding
* reduce header layout and add horizontal render buffer ([#3008](https://github.com/ghiscoding/slickgrid-universal/issues/3008)) ([c7e817b](https://github.com/ghiscoding/slickgrid-universal/commit/c7e817b3b4adb069f0f92213defe8f066fff2ca1)) - by @ghiscoding

## [11.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.1.0...v11.2.0) (2026-12-09)

### Features

* create new Calculated Columns plugin ([#2963](https://github.com/ghiscoding/slickgrid-universal/issues/2963)) ([a014c84](https://github.com/ghiscoding/slickgrid-universal/commit/a014c84a145fe4caba7cf5545f43dda512ace55c)) - by @ghiscoding
* **formulas:** create new Formula Editor plugin ([#2716](https://github.com/ghiscoding/slickgrid-universal/issues/2716)) ([54c37b8](https://github.com/ghiscoding/slickgrid-universal/commit/54c37b8cac0a83a5ef6b1726955273a8256da12e)) - by @ghiscoding

### Bug Fixes

* allow menus to mount inside custom dialogs ([#2975](https://github.com/ghiscoding/slickgrid-universal/issues/2975)) ([3f33bff](https://github.com/ghiscoding/slickgrid-universal/commit/3f33bff625baf32291d38a7515bfb315f5fe2459)) - by @ghiscoding
* **binding:** keep text content when setting other element attributes ([#2990](https://github.com/ghiscoding/slickgrid-universal/issues/2990)) ([c4d6d65](https://github.com/ghiscoding/slickgrid-universal/commit/c4d6d655995c75b93c907b9fe19f231c0eb089a8)) - by @ghiscoding
* **common:** ignore Ctrl/Cmd shortcuts for autoEditByKeypress ([#2971](https://github.com/ghiscoding/slickgrid-universal/issues/2971)) ([b32f097](https://github.com/ghiscoding/slickgrid-universal/commit/b32f0974916acd647bd98fe1c439567f3be3fb2a)), closes [#2970](https://github.com/ghiscoding/slickgrid-universal/issues/2970) - by @brendangooden
* **common:** improve screen reader narration and keyboard a11y ([#2966](https://github.com/ghiscoding/slickgrid-universal/issues/2966)) ([a90b49d](https://github.com/ghiscoding/slickgrid-universal/commit/a90b49d7defa61e6ed1a50d625607e968fe7451a)) - by @ghiscoding
* **common:** show menus inside a modal dialog ([#2948](https://github.com/ghiscoding/slickgrid-universal/issues/2948)) ([467ce93](https://github.com/ghiscoding/slickgrid-universal/commit/467ce93107c860cffebcb30d6ecfa95879c8e50e)) - by @Waguilar33
* **composite-editor:** keep nested form values on first change ([#2988](https://github.com/ghiscoding/slickgrid-universal/issues/2988)) ([f857019](https://github.com/ghiscoding/slickgrid-universal/commit/f857019a6a7e208b4e627ea613dbc1daa4202aa2)) - by @ghiscoding
* **composite-editor:** validate in the current grid's modal ([#2986](https://github.com/ghiscoding/slickgrid-universal/issues/2986)) ([460e935](https://github.com/ghiscoding/slickgrid-universal/commit/460e935da24aa39ffb3d1577918c31a5c08ae8d0)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2973](https://github.com/ghiscoding/slickgrid-universal/issues/2973)) ([5d0f681](https://github.com/ghiscoding/slickgrid-universal/commit/5d0f68120a8549e6792448cd7c41d87f0ecbfda4)) - by @renovate-bot
* **footer:** add missing metrics getter for initial footer render ([#2989](https://github.com/ghiscoding/slickgrid-universal/issues/2989)) ([a551686](https://github.com/ghiscoding/slickgrid-universal/commit/a55168655581fc88cb2d0be985c14d36f91d0a2d)) - by @ghiscoding
* **menu:** restore column picker item focus without losing key presses ([#2993](https://github.com/ghiscoding/slickgrid-universal/issues/2993)) ([115dccd](https://github.com/ghiscoding/slickgrid-universal/commit/115dccd17fe5b5f5155c20b0380d95ef91ba2389)) - by @ghiscoding
* **pubsub:** pass falsy published data to subscribers ([#2991](https://github.com/ghiscoding/slickgrid-universal/issues/2991)) ([89e4278](https://github.com/ghiscoding/slickgrid-universal/commit/89e42780e8012474ad9a99fef890a9291148a551)) - by @ghiscoding
* **row-detail:** deflake Vanilla inner grid lifecycle ([#2972](https://github.com/ghiscoding/slickgrid-universal/issues/2972)) ([01dd94c](https://github.com/ghiscoding/slickgrid-universal/commit/01dd94c092235bb9de9fd015c0779af7aba9b411)) - by @ghiscoding
* **svelte-row-detail-plugin:** add repository metadata for provenance ([8edce3c](https://github.com/ghiscoding/slickgrid-universal/commit/8edce3c68caa02e218c0884f610d65caeab946d5)) - by @ghiscoding
* **tooltip:** fall back to grid container when observed selector is empty ([#2992](https://github.com/ghiscoding/slickgrid-universal/issues/2992)) ([1e96260](https://github.com/ghiscoding/slickgrid-universal/commit/1e962606692027e2630fa14771803c42a9766861)) - by @ghiscoding
* **tooltip:** keep global listeners when hiding with persistOnHover off ([#2984](https://github.com/ghiscoding/slickgrid-universal/issues/2984)) ([5cba6dc](https://github.com/ghiscoding/slickgrid-universal/commit/5cba6dcb7109da4e91247168aa3f201dabad4106)) - by @ghiscoding

### Performance Improvements

* reduce redundant DOM work in composite editor & custom tooltip ([#2983](https://github.com/ghiscoding/slickgrid-universal/issues/2983)) ([40f03d6](https://github.com/ghiscoding/slickgrid-universal/commit/40f03d6f6202a5759fa72897de294fbbd237e1fb)) - by @ghiscoding
* **salesforce:** cache grid visibility check & DRY auto-fix resize constants ([#2995](https://github.com/ghiscoding/slickgrid-universal/issues/2995)) ([57ca3eb](https://github.com/ghiscoding/slickgrid-universal/commit/57ca3eb7ff23debfeae1290d6b460e34afe01ede)) - by @ghiscoding

## [11.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v11.0.0...v11.1.0) (2026-11-28)

### Features

* **common:** add sticky headers to autoHeight grids ([#2934](https://github.com/ghiscoding/slickgrid-universal/issues/2934)) ([3cab0a5](https://github.com/ghiscoding/slickgrid-universal/commit/3cab0a5143dd9d11954e404cb580a558aa1ea862)) - by @ghiscoding
* **draggable-grouping:** allow custom chip sort comparers ([#2952](https://github.com/ghiscoding/slickgrid-universal/issues/2952)) ([453385f](https://github.com/ghiscoding/slickgrid-universal/commit/453385ffe7194278e753ab3efe53f83921f18d24)) - by @ghiscoding
* **react,vue:** add row detail hosts for provider access ([#2933](https://github.com/ghiscoding/slickgrid-universal/issues/2933)) ([eae22f6](https://github.com/ghiscoding/slickgrid-universal/commit/eae22f6d79930b5f69e9af3bac5f44de3de53764)) - by @ghiscoding
* **svelte:** create Slickgrid-Svelte wrapper and add full demo ([#2942](https://github.com/ghiscoding/slickgrid-universal/issues/2942)) ([96bed30](https://github.com/ghiscoding/slickgrid-universal/commit/96bed3035d7989619c2d8cfdebdf18571715d97a)) - by @ghiscoding

### Bug Fixes

* **checkbox:** pass grid row index to selectableOverride ([#2947](https://github.com/ghiscoding/slickgrid-universal/issues/2947)) ([9f61c85](https://github.com/ghiscoding/slickgrid-universal/commit/9f61c85b78400264fb740a72e545019720e29dfb)) - by @ghiscoding
* **custom-tooltip:** prevent tooltip from blocking its trigger ([#2945](https://github.com/ghiscoding/slickgrid-universal/issues/2945)) ([2a6fe69](https://github.com/ghiscoding/slickgrid-universal/commit/2a6fe69c86d3ed63dbd53692dd73cd29aecd9385)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2956](https://github.com/ghiscoding/slickgrid-universal/issues/2956)) ([762a790](https://github.com/ghiscoding/slickgrid-universal/commit/762a79027932f80c3a4f86b89811fc60d6af1dc0)) - by @renovate-bot
* **grid-state:** preserve preset column widths on initial resize ([#2959](https://github.com/ghiscoding/slickgrid-universal/issues/2959)) ([f86a87c](https://github.com/ghiscoding/slickgrid-universal/commit/f86a87c43aeb5fa607b29b0854028df87a88a976)) - by @ghiscoding
* keep rowspan cells visible on click and hover ([#2931](https://github.com/ghiscoding/slickgrid-universal/issues/2931)) ([7b86d46](https://github.com/ghiscoding/slickgrid-universal/commit/7b86d46c051e878977852c1bf468e0951ccd6c35)) - by @ghiscoding
* **packaging:** exclude tests from published packages ([9362467](https://github.com/ghiscoding/slickgrid-universal/commit/9362467c805803eab3aea47a9a6114eba59a566d)) - by @ghiscoding
* **packaging:** exclude tests from published packages ([4767434](https://github.com/ghiscoding/slickgrid-universal/commit/47674347584ef8c5bbba5ef6db76ca4459ce68b5)) - by @ghiscoding
* preserve date editor behavior with Tempo v1.6.0 ([#2960](https://github.com/ghiscoding/slickgrid-universal/issues/2960)) ([49700a5](https://github.com/ghiscoding/slickgrid-universal/commit/49700a527b1232215d58ce38911c8bc4c293fda8)) - by @ghiscoding
* **resizer:** account for group totals and refreshed data ([#2930](https://github.com/ghiscoding/slickgrid-universal/issues/2930)) ([3ae2582](https://github.com/ghiscoding/slickgrid-universal/commit/3ae2582794d5a54971aeac07a5180b88840cab10)) - by @ghiscoding
* **row-detail:** prevent blank Aurelia views after scrolling ([#2955](https://github.com/ghiscoding/slickgrid-universal/issues/2955)) ([3fdd4a1](https://github.com/ghiscoding/slickgrid-universal/commit/3fdd4a14922d94f22cd7a54013d448945aefaa51)) - by @ghiscoding
* **vanilla-bundle:** remove unnecessary browser globals ([#2950](https://github.com/ghiscoding/slickgrid-universal/issues/2950)) ([560cc11](https://github.com/ghiscoding/slickgrid-universal/commit/560cc11fb8c90842a6c789050cf500ef13736e96)) - by @ghiscoding

### Performance Improvements

* reuse rowspan hosts during vertical scrolling ([#2932](https://github.com/ghiscoding/slickgrid-universal/issues/2932)) ([37b2438](https://github.com/ghiscoding/slickgrid-universal/commit/37b2438a37cf8a6538e40c96e7c263a2f5d4b8a3)) - by @ghiscoding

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

* **a11y:** improve grid keyboard and ARIA behavior ([#2906](https://github.com/ghiscoding/slickgrid-universal/issues/2906)) ([af3972b](https://github.com/ghiscoding/slickgrid-universal/commit/af3972bdb61eb4283051c952b841bcff41ce91fd)) - by @ghiscoding
* **binding:** reuse observers and optimize updates and cleanup ([#2887](https://github.com/ghiscoding/slickgrid-universal/issues/2887)) ([9aff42b](https://github.com/ghiscoding/slickgrid-universal/commit/9aff42ba52daaa630ea7c0bedfc59a20dd67eb66)) - by @ghiscoding
* **common:** hide empty warning when grid is detached from DOM ([#2874](https://github.com/ghiscoding/slickgrid-universal/issues/2874)) ([6fa98aa](https://github.com/ghiscoding/slickgrid-universal/commit/6fa98aa3e4cc1882bcec9f1ad5519054784b8a50)) - by @ghiscoding
* **common:** unsubscribe selection handler when replacing models ([#2919](https://github.com/ghiscoding/slickgrid-universal/issues/2919)) ([33cea14](https://github.com/ghiscoding/slickgrid-universal/commit/33cea1469cd70d31a175e96b54bf5b4ea311a461)) - by @ghiscoding
* **core:** clean up SlickEvent and DataView subscriptions ([#2921](https://github.com/ghiscoding/slickgrid-universal/issues/2921)) ([5e7eff3](https://github.com/ghiscoding/slickgrid-universal/commit/5e7eff3291012d36af090b1cf0bb9c376ecef5df)) - by @ghiscoding
* correct editor values, checkbox events and tooltip positioning ([#2927](https://github.com/ghiscoding/slickgrid-universal/issues/2927)) ([6e3d562](https://github.com/ghiscoding/slickgrid-universal/commit/6e3d562b979e87b52d59f5db78268942fbf207c2)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2870](https://github.com/ghiscoding/slickgrid-universal/issues/2870)) ([ce529c7](https://github.com/ghiscoding/slickgrid-universal/commit/ce529c7219885bc80d0d13726e3967a0177866c4)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2910](https://github.com/ghiscoding/slickgrid-universal/issues/2910)) ([5fadfe0](https://github.com/ghiscoding/slickgrid-universal/commit/5fadfe0f8791b76b5c298566f22d7f1bee1f2938)) - by @renovate-bot
* **deps:** update angular dependencies ([#2909](https://github.com/ghiscoding/slickgrid-universal/issues/2909)) ([71364f9](https://github.com/ghiscoding/slickgrid-universal/commit/71364f93b9dbbae6012aa64751682e5e295c5cc5)) - by @renovate-bot
* **export:** skip width-0 columns in data rows & fix PDF row mapping ([#2897](https://github.com/ghiscoding/slickgrid-universal/issues/2897)) ([120bcab](https://github.com/ghiscoding/slickgrid-universal/commit/120bcabd7cebc455d8481a4cb8f7bd0c5c7306ce)) - by @ghiscoding
* **export:** text export group totals should use same delimiter & sanitizer ([#2895](https://github.com/ghiscoding/slickgrid-universal/issues/2895)) ([2b69cd7](https://github.com/ghiscoding/slickgrid-universal/commit/2b69cd7557e8ebac47eeb9bca7bd3258ab47b87e)) - by @ghiscoding
* **export:** use exported column & row positions for Excel cell merges ([#2901](https://github.com/ghiscoding/slickgrid-universal/issues/2901)) ([c611a01](https://github.com/ghiscoding/slickgrid-universal/commit/c611a0173a315b048d3f5e89357e150851f24e24)) - by @ghiscoding
* **formatters:** apply `dateSeparator` option to built-in date formatters ([#2893](https://github.com/ghiscoding/slickgrid-universal/issues/2893)) ([f535c13](https://github.com/ghiscoding/slickgrid-universal/commit/f535c1331e9ec2f30eaa6f47425fde169624917c)) - by @ghiscoding
* **grid:** render the visible columns of wide right-to-left grids ([#2890](https://github.com/ghiscoding/slickgrid-universal/issues/2890)) ([b63d88f](https://github.com/ghiscoding/slickgrid-universal/commit/b63d88f64bf807d5dfb19ff59fed01fbb27ddfda)) - by @ghiscoding
* **pagination:** correct visibility toggle and simplify internals ([#2916](https://github.com/ghiscoding/slickgrid-universal/issues/2916)) ([cc2a255](https://github.com/ghiscoding/slickgrid-universal/commit/cc2a2557b6dd02ba08d5ab5e2148f7b58d3a6eb4)) - by @ghiscoding
* prevent repeated date picker teardown ([#2877](https://github.com/ghiscoding/slickgrid-universal/issues/2877)) ([c3c109e](https://github.com/ghiscoding/slickgrid-universal/commit/c3c109e86282e0b42e37de50624354eace6868f2)) - by @ghiscoding
* **resizer:** account for grid borders in automatic height ([#2920](https://github.com/ghiscoding/slickgrid-universal/issues/2920)) ([8ca1cee](https://github.com/ghiscoding/slickgrid-universal/commit/8ca1cee80b2dd4c3b1a479545900b872ffd1e846)) - by @ghiscoding
* **styles:** footer row 1px offset & single footer border variable ([#2882](https://github.com/ghiscoding/slickgrid-universal/issues/2882)) ([4525844](https://github.com/ghiscoding/slickgrid-universal/commit/45258442569be5070269760f8ffc4e6b6dda9d72)) - by @ghiscoding
* **styles:** keep column resize handle hit box stable on hover ([#2872](https://github.com/ghiscoding/slickgrid-universal/issues/2872)) ([458c133](https://github.com/ghiscoding/slickgrid-universal/commit/458c1337754ed7a36d0e9e7213feb7e04a5fa75e)) - by @ghiscoding
* **styling:** ms-select OK button border wrong color in Dark Mode ([dfacf08](https://github.com/ghiscoding/slickgrid-universal/commit/dfacf0806c9e42f564c82a56405bedcbe8dd8865)) - by @ghiscoding
* **utils:** simplify and secure setDeepValue traversal ([#2913](https://github.com/ghiscoding/slickgrid-universal/issues/2913)) ([e2dbdd7](https://github.com/ghiscoding/slickgrid-universal/commit/e2dbdd70791b82a5694dedbcb7a0e6ddedc7eac1)) - by @ghiscoding

### Performance Improvements

* **export:** speed up formatter utilities used by export services ([#2892](https://github.com/ghiscoding/slickgrid-universal/issues/2892)) ([e458460](https://github.com/ghiscoding/slickgrid-universal/commit/e45846091c97de84452f32e13ef3bba2b72d04eb)) - by @ghiscoding
* **filters:** skip per-row column lookups and cancel stale filter callbacks ([#2879](https://github.com/ghiscoding/slickgrid-universal/issues/2879)) ([598b427](https://github.com/ghiscoding/slickgrid-universal/commit/598b4278eb19c4f574684fc81aac99c2dbb5d379)) - by @ghiscoding
* **pdf:** speed up PDF export fallback renderer & column styles setup ([#2896](https://github.com/ghiscoding/slickgrid-universal/issues/2896)) ([7b5fc40](https://github.com/ghiscoding/slickgrid-universal/commit/7b5fc40f7710174e7fa6b6b97017d206dd2eaade)) - by @ghiscoding
* **sorting:** reduce comparer overhead and fix tree multi-sort & tie handling ([#2880](https://github.com/ghiscoding/slickgrid-universal/issues/2880)) ([93ddc67](https://github.com/ghiscoding/slickgrid-universal/commit/93ddc671e31f32623768931cb90909f746e0ffaa)) - by @ghiscoding
* **tree-data:** index tree lookups and share tree dataset sorting ([#2881](https://github.com/ghiscoding/slickgrid-universal/issues/2881)) ([5b2a7f3](https://github.com/ghiscoding/slickgrid-universal/commit/5b2a7f349a955ee390893a6704ab676bae4032e5)) - by @ghiscoding
* **utils:** simplify formatter utilities & speed up empty object checks in export paths ([#2891](https://github.com/ghiscoding/slickgrid-universal/issues/2891)) ([0e9f579](https://github.com/ghiscoding/slickgrid-universal/commit/0e9f579864b62693d84f2783e5b04b10f54e2a72)) - by @ghiscoding
* **utils:** streamline tag stripping and object merging ([#2889](https://github.com/ghiscoding/slickgrid-universal/issues/2889)) ([a73d990](https://github.com/ghiscoding/slickgrid-universal/commit/a73d990e6f73e2419add631b7c39d8d7ad0bb96e)) - by @ghiscoding

### Code Refactoring

* consolidate container services with shared Map storage ([#2886](https://github.com/ghiscoding/slickgrid-universal/issues/2886)) ([ed1fd00](https://github.com/ghiscoding/slickgrid-universal/commit/ed1fd0092376d6c8eb993de7601573063f5c9b87)) - by @ghiscoding
* simplify wrappers and scope dataset copying to Salesforce ([#2918](https://github.com/ghiscoding/slickgrid-universal/issues/2918)) ([1cc4c66](https://github.com/ghiscoding/slickgrid-universal/commit/1cc4c66d0be9900e0010cf0171cd93997a52276d)) - by @ghiscoding

## [11.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.3...v11.0.0-beta.0) (2026-10-27)

### ⚠ BREAKING CHANGES

* **state:** deduplicate pinning in Grid State and presets ([#2831](https://github.com/ghiscoding/slickgrid-universal/issues/2831))
* drop `rowTopOffsetRenderType` & Row Detail `renderMode` overlay ([#2834](https://github.com/ghiscoding/slickgrid-universal/issues/2834))
* drop queueMicrotaskPolyfill that is no longer required by ([#2853](https://github.com/ghiscoding/slickgrid-universal/issues/2853))
* **core:** drop SortableJS dependency ([#2634](https://github.com/ghiscoding/slickgrid-universal/issues/2634))
* **styles:** move optional package styles into their own packages ([#2817](https://github.com/ghiscoding/slickgrid-universal/issues/2817))
* omit excluded columns from Column Picker and Grid Menu DOM ([#2846](https://github.com/ghiscoding/slickgrid-universal/issues/2846))
* refactor!: drop `clipboardWriteOverride` use native Clipboard API ([#2855](https://github.com/ghiscoding/slickgrid-universal/issues/2855))
* remove columnSort in favor of columnListBuilder ([#2863](https://github.com/ghiscoding/slickgrid-universal/issues/2863))
* remove deprecated `positionOrder` option on all Menu plugins ([#2850](https://github.com/ghiscoding/slickgrid-universal/issues/2850))
* remove deprecated Cell and Context Menu option items ([#2848](https://github.com/ghiscoding/slickgrid-universal/issues/2848))
* **common:** remove deprecated DataView CSP APIs ([#2849](https://github.com/ghiscoding/slickgrid-universal/issues/2849))
* rename Shared Service `columnDefinitions` GETTER to `columns` ([#2859](https://github.com/ghiscoding/slickgrid-universal/issues/2859))
* replace deprecated ExtensionName enum with type ([#2845](https://github.com/ghiscoding/slickgrid-universal/issues/2845))
* **common:** replace deprecated menu `hide...` flags with `hideCommands` ([#2847](https://github.com/ghiscoding/slickgrid-universal/issues/2847))
* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782))
* **row-detail:** simplify DOM containers and CSS classes ([#2835](https://github.com/ghiscoding/slickgrid-universal/issues/2835))
* **common:** speed up virtual scroll render, drop onBeforeAppendCell ([#2852](https://github.com/ghiscoding/slickgrid-universal/issues/2852))
* **deps:** upgrade i18next to v26 and react-i18next to v17 ([#2842](https://github.com/ghiscoding/slickgrid-universal/issues/2842))
* upgrade to Angular 22 ([#2839](https://github.com/ghiscoding/slickgrid-universal/issues/2839))
* **angular:** upgrade to ngx-translate v18 ([#2840](https://github.com/ghiscoding/slickgrid-universal/issues/2840))
* **vanilla:** use simpler input attribute names ([#2856](https://github.com/ghiscoding/slickgrid-universal/issues/2856))
* use strictly <dialog> element for Composite Editor modal ([#2854](https://github.com/ghiscoding/slickgrid-universal/issues/2854))

### Features

* **common:** add `iconSet` grid option to support Fluent menu icons ([#2843](https://github.com/ghiscoding/slickgrid-universal/issues/2843)) ([d845226](https://github.com/ghiscoding/slickgrid-universal/commit/d8452263b45ba92130ca48d4b17478a5984aa00e)) - by @ghiscoding
* **common:** replace deprecated menu `hide...` flags with `hideCommands` ([#2847](https://github.com/ghiscoding/slickgrid-universal/issues/2847)) ([3d6a4c5](https://github.com/ghiscoding/slickgrid-universal/commit/3d6a4c5d187798e4bf9ab4359c257831cf6d0cac)) - by @ghiscoding
* **grid:** replace frozen panes with pinning and sticky docking ([#2782](https://github.com/ghiscoding/slickgrid-universal/issues/2782)) ([be036fb](https://github.com/ghiscoding/slickgrid-universal/commit/be036fbc31b0677d4a4d0d87b2499e531baf285e)) - by @ghiscoding
* **pinning:** show pinning commands by default ([#2832](https://github.com/ghiscoding/slickgrid-universal/issues/2832)) ([3ca6efc](https://github.com/ghiscoding/slickgrid-universal/commit/3ca6efc7adde4c35f188e520f026985e082b1f55)) - by @ghiscoding
* **pinning:** unify validation error callbacks ([#2833](https://github.com/ghiscoding/slickgrid-universal/issues/2833)) ([31412a0](https://github.com/ghiscoding/slickgrid-universal/commit/31412a001e800625993fe9e427528bf42fae6305)) - by @ghiscoding
* remove columnSort in favor of columnListBuilder ([#2863](https://github.com/ghiscoding/slickgrid-universal/issues/2863)) ([76a23e0](https://github.com/ghiscoding/slickgrid-universal/commit/76a23e033449f7e4619dfad8f48b82190fd35489)) - by @ghiscoding
* remove deprecated Cell and Context Menu option items ([#2848](https://github.com/ghiscoding/slickgrid-universal/issues/2848)) ([b5905ff](https://github.com/ghiscoding/slickgrid-universal/commit/b5905ff4e006e83c276c8f011830a06bf2775424)) - by @ghiscoding
* **styles:** move optional package styles into their own packages ([#2817](https://github.com/ghiscoding/slickgrid-universal/issues/2817)) ([50a52a0](https://github.com/ghiscoding/slickgrid-universal/commit/50a52a03ccfd1e04a8ba1b20c7a1812a8df67a94)) - by @ghiscoding
* **vanilla:** use simpler input attribute names ([#2856](https://github.com/ghiscoding/slickgrid-universal/issues/2856)) ([9c6e33e](https://github.com/ghiscoding/slickgrid-universal/commit/9c6e33e0aab21f0a9c5fc2cc6c6ae9362e8ee8de)) - by @ghiscoding

### Bug Fixes

* allow menu divider objects without a command ([#2864](https://github.com/ghiscoding/slickgrid-universal/issues/2864)) ([b324e06](https://github.com/ghiscoding/slickgrid-universal/commit/b324e06a97fcd3928275a8cb8729b3cff2bbfd2b)) - by @ghiscoding
* always show Grid Menu "Clear all Pinning" command ([#2844](https://github.com/ghiscoding/slickgrid-universal/issues/2844)) ([2b96f77](https://github.com/ghiscoding/slickgrid-universal/commit/2b96f77ad5fee38a3581d20e4cb7eef5c1a6b3f8)) - by @ghiscoding
* **common:** close DataView cache MessagePort to release grid memory ([#2858](https://github.com/ghiscoding/slickgrid-universal/issues/2858)) ([ef6f584](https://github.com/ghiscoding/slickgrid-universal/commit/ef6f58450f09a2f0bb0414ca5911a484c5b46805)) - by @ghiscoding
* **core:** hidden columns should not render in group totals rows ([#2857](https://github.com/ghiscoding/slickgrid-universal/issues/2857)) ([50b7cae](https://github.com/ghiscoding/slickgrid-universal/commit/50b7caecefb4d12f65def23d34d0a65f6c187169)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2823](https://github.com/ghiscoding/slickgrid-universal/issues/2823)) ([19333e8](https://github.com/ghiscoding/slickgrid-universal/commit/19333e8c79bb8c0455afc6691a09bd8f4f72501b)) - by @renovate-bot
* **deps:** upgrade i18next to v26 and react-i18next to v17 ([#2842](https://github.com/ghiscoding/slickgrid-universal/issues/2842)) ([421dbd6](https://github.com/ghiscoding/slickgrid-universal/commit/421dbd6295e043e96472ec55ac254b3109f55b1a)) - by @ghiscoding
* **header-menu:** respect hidden columns in bulk pinning commands ([#2871](https://github.com/ghiscoding/slickgrid-universal/issues/2871)) ([dd04c36](https://github.com/ghiscoding/slickgrid-universal/commit/dd04c36e1dc751933c104cd5b1b3e3a17e2c9518)) - by @ghiscoding
* omit excluded columns from Column Picker and Grid Menu DOM ([#2846](https://github.com/ghiscoding/slickgrid-universal/issues/2846)) ([3000e55](https://github.com/ghiscoding/slickgrid-universal/commit/3000e55884df21d7088a944ffb01aa0530e2c6d3)) - by @ghiscoding
* **row-detail:** align detail panels with pinned row positions ([#2836](https://github.com/ghiscoding/slickgrid-universal/issues/2836)) ([984bfa0](https://github.com/ghiscoding/slickgrid-universal/commit/984bfa0f99c54d4c2210caf118ee370cb3f68bd7)) - by @ghiscoding
* **row-detail:** align panels with padding rows and prevent orphan rows ([#2837](https://github.com/ghiscoding/slickgrid-universal/issues/2837)) ([7ced46e](https://github.com/ghiscoding/slickgrid-universal/commit/7ced46e6c5731eb629f6a10fac5308f5b43b565a)) - by @ghiscoding
* **state:** deduplicate pinning in Grid State and presets ([#2831](https://github.com/ghiscoding/slickgrid-universal/issues/2831)) ([844dc75](https://github.com/ghiscoding/slickgrid-universal/commit/844dc754bc42eeb145ebe50663d17d782aa72d49)) - by @ghiscoding
* **styling:** header group borders should be darker ([71bb587](https://github.com/ghiscoding/slickgrid-universal/commit/71bb58724e574573ad74bc08d3756aa09837a8dd)) - by @ghiscoding

### Performance Improvements

* **common:** speed up virtual scroll render, drop onBeforeAppendCell ([#2852](https://github.com/ghiscoding/slickgrid-universal/issues/2852)) ([a5c2e19](https://github.com/ghiscoding/slickgrid-universal/commit/a5c2e195668ae66dc31281dea31848fb590a0de0)) - by @ghiscoding
* **export:** reduce HTML decoding and Excel processing overhead ([#2868](https://github.com/ghiscoding/slickgrid-universal/issues/2868)) ([ac0d2a0](https://github.com/ghiscoding/slickgrid-universal/commit/ac0d2a093b413a771c4fa4533803e598fc447206)) - by @ghiscoding

### Code Refactoring

* **angular:** upgrade to ngx-translate v18 ([#2840](https://github.com/ghiscoding/slickgrid-universal/issues/2840)) ([66ff4cf](https://github.com/ghiscoding/slickgrid-universal/commit/66ff4cf11f409684c0e11f03b1a4d15ee6363801)) - by @ghiscoding
* **common:** remove deprecated DataView CSP APIs ([#2849](https://github.com/ghiscoding/slickgrid-universal/issues/2849)) ([3d5a388](https://github.com/ghiscoding/slickgrid-universal/commit/3d5a388f714536309896ea18c123b14021574857)) - by @ghiscoding
* **core:** drop SortableJS dependency ([#2634](https://github.com/ghiscoding/slickgrid-universal/issues/2634)) ([ba5ab74](https://github.com/ghiscoding/slickgrid-universal/commit/ba5ab743fb6518d8c528c7f40ace05062f1fd814)) - by @ghiscoding
* drop `rowTopOffsetRenderType` & Row Detail `renderMode` overlay ([#2834](https://github.com/ghiscoding/slickgrid-universal/issues/2834)) ([a98acb1](https://github.com/ghiscoding/slickgrid-universal/commit/a98acb101ac9d631a929489310ec1b0b63c908cb)) - by @ghiscoding
* drop queueMicrotaskPolyfill that is no longer required by ([#2853](https://github.com/ghiscoding/slickgrid-universal/issues/2853)) ([0a36bb4](https://github.com/ghiscoding/slickgrid-universal/commit/0a36bb4483a569508aa638892f809fc43a3837e6)) - by @ghiscoding
* refactor!: drop `clipboardWriteOverride` use native Clipboard API ([#2855](https://github.com/ghiscoding/slickgrid-universal/issues/2855)) ([46240e6](https://github.com/ghiscoding/slickgrid-universal/commit/46240e63f529be0edbc4f2bff82dcf1e11736304)) - by @ghiscoding
* remove deprecated `positionOrder` option on all Menu plugins ([#2850](https://github.com/ghiscoding/slickgrid-universal/issues/2850)) ([1bd9c6d](https://github.com/ghiscoding/slickgrid-universal/commit/1bd9c6dfb9afd9f36696e33901914138042e5bf1)) - by @ghiscoding
* rename Shared Service `columnDefinitions` GETTER to `columns` ([#2859](https://github.com/ghiscoding/slickgrid-universal/issues/2859)) ([163aaaf](https://github.com/ghiscoding/slickgrid-universal/commit/163aaaf34e1c3612931692379e859a19bce06c67)) - by @ghiscoding
* replace deprecated ExtensionName enum with type ([#2845](https://github.com/ghiscoding/slickgrid-universal/issues/2845)) ([1c95066](https://github.com/ghiscoding/slickgrid-universal/commit/1c950666ba0f817ff099c7d1bc9eaa4d121e6b8f)) - by @ghiscoding
* **row-detail:** simplify DOM containers and CSS classes ([#2835](https://github.com/ghiscoding/slickgrid-universal/issues/2835)) ([fc98a1f](https://github.com/ghiscoding/slickgrid-universal/commit/fc98a1f672264bb7a9280f3f8204f05cd89b4734)) - by @ghiscoding
* upgrade to Angular 22 ([#2839](https://github.com/ghiscoding/slickgrid-universal/issues/2839)) ([c54151e](https://github.com/ghiscoding/slickgrid-universal/commit/c54151e00193be701d23d62473137e0bdd2faf97)) - by @ghiscoding
* use strictly <dialog> element for Composite Editor modal ([#2854](https://github.com/ghiscoding/slickgrid-universal/issues/2854)) ([83f1631](https://github.com/ghiscoding/slickgrid-universal/commit/83f16314cdbaa2e700fbcb532c9508494154a5e3)) - by @ghiscoding

## [10.11.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.2...v10.11.3) (2026-10-07)

### Bug Fixes

* **CompositeEditors:** use keyboard `key` instead of `code` for ([#2815](https://github.com/ghiscoding/slickgrid-universal/issues/2815)) ([eb190bb](https://github.com/ghiscoding/slickgrid-universal/commit/eb190bb57757a85141360400cf08db5bf35e2520)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2820](https://github.com/ghiscoding/slickgrid-universal/issues/2820)) ([2b58da6](https://github.com/ghiscoding/slickgrid-universal/commit/2b58da63c3a6c98be2b9b53b7feaaa4b2c0b90be)) - by @renovate-bot
* **row-detail:** remount detached detail views after row reflow ([#2814](https://github.com/ghiscoding/slickgrid-universal/issues/2814)) ([86723d5](https://github.com/ghiscoding/slickgrid-universal/commit/86723d5fe9de8a89dd7095ca29b18658b52be572)) - by @ghiscoding
* **styling:** bundling styles with postcss shouldn't show calc warnings ([51e8233](https://github.com/ghiscoding/slickgrid-universal/commit/51e82338f1607ab63d927473d290e37212ca3156)) - by @ghiscoding

## [10.11.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.1...v10.11.2) (2026-10-01)

### Bug Fixes

* **angular:** use correct lifecycle to pre-publish when using OIDC retry ([4fb1e74](https://github.com/ghiscoding/slickgrid-universal/commit/4fb1e748311e28979f93f7143c3e4529a2f558f4)) - by @ghiscoding
* **angular:** use correct lifecycle to pre-publish when using OIDC retry ([6534e1b](https://github.com/ghiscoding/slickgrid-universal/commit/6534e1b13f4a1db6dd3759010f87cba77eadbf7f)) - by @ghiscoding

## [10.11.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.11.0...v10.11.1) (2026-09-30)

### Bug Fixes

* **a11y:** don't close date filter picker on Tab for a11y ([#2801](https://github.com/ghiscoding/slickgrid-universal/issues/2801)) ([75cfac7](https://github.com/ghiscoding/slickgrid-universal/commit/75cfac7db7c4b14dd924e1f0c70b5b1a5ffcdaa3)) - by @ghiscoding
* **angular:** restrict base tsconfig to source files & add Zed config ([#2797](https://github.com/ghiscoding/slickgrid-universal/issues/2797)) ([297c2b1](https://github.com/ghiscoding/slickgrid-universal/commit/297c2b1aca56c7b3da327e4d9798cd17134bae91)) - by @ghiscoding
* **binding:** remove capture listeners with matching options ([#2796](https://github.com/ghiscoding/slickgrid-universal/issues/2796)) ([bda18ab](https://github.com/ghiscoding/slickgrid-universal/commit/bda18abd3cf10c8dc6c07bcd112df3b274012487)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2812](https://github.com/ghiscoding/slickgrid-universal/issues/2812)) ([0b3a9f6](https://github.com/ghiscoding/slickgrid-universal/commit/0b3a9f68185833fe2c15d1fa887b23878253c3d3)) - by @renovate-bot
* **deps:** upgrade vanilla-calendar-pro to v3.4.0 w/optional extensions ([#2800](https://github.com/ghiscoding/slickgrid-universal/issues/2800)) ([bca8e4c](https://github.com/ghiscoding/slickgrid-universal/commit/bca8e4c882d041f2948478c2916a34abfbb80a3c)) - by @ghiscoding
* **plugin:** hide open Row Detail when parent row is filtered out ([#2804](https://github.com/ghiscoding/slickgrid-universal/issues/2804)) ([85d6b37](https://github.com/ghiscoding/slickgrid-universal/commit/85d6b37b8c08d3dccf30ea1299243a6ddff7bbe3)) - by @ghiscoding
* **selection:** preserve active cell when selecting all cells ([#2799](https://github.com/ghiscoding/slickgrid-universal/issues/2799)) ([a57a758](https://github.com/ghiscoding/slickgrid-universal/commit/a57a7583c8e2d96046e30df02b92f03cc149f33a)) - by @ghiscoding
* **styles:** load modular vanilla-calendar-pro CSS parts not full CSS ([#2802](https://github.com/ghiscoding/slickgrid-universal/issues/2802)) ([8993f69](https://github.com/ghiscoding/slickgrid-universal/commit/8993f69472f92164b0e902512b0055bc7162252c)) - by @ghiscoding

## [10.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.10.0...v10.11.0) (2026-09-15)

### Features

* **common:** add automatic height for multiline column headers ([#2780](https://github.com/ghiscoding/slickgrid-universal/issues/2780)) ([70ae771](https://github.com/ghiscoding/slickgrid-universal/commit/70ae771a38c43b12303b97f495172e2ad3cb98c0)) - by @ghiscoding
* **styling:** align calendar picker CSS variables for Dark Theme ([#2793](https://github.com/ghiscoding/slickgrid-universal/issues/2793)) ([277fa5c](https://github.com/ghiscoding/slickgrid-universal/commit/277fa5c1aa3dd1b42560135891896924b3d72fae)) - by @ghiscoding

### Bug Fixes

* **common:** rename changeColumnsArrangement to applyColumnLayout ([#2779](https://github.com/ghiscoding/slickgrid-universal/issues/2779)) ([33bfbb1](https://github.com/ghiscoding/slickgrid-universal/commit/33bfbb1d2bf19e446d96a9fa85f7faca292c7310)) - by @ghiscoding
* **common:** skip content resize when DataView has no items ([#2778](https://github.com/ghiscoding/slickgrid-universal/issues/2778)) ([2414a21](https://github.com/ghiscoding/slickgrid-universal/commit/2414a212514f7d7be28aee4d565e1401e1e5b99c)) - by @ghiscoding
* **common:** support multiple CSS classes in cell style updates ([#2794](https://github.com/ghiscoding/slickgrid-universal/issues/2794)) ([014db0c](https://github.com/ghiscoding/slickgrid-universal/commit/014db0cd04c4c4448d369b7dad24b5de243fb8c7)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2790](https://github.com/ghiscoding/slickgrid-universal/issues/2790)) ([d380950](https://github.com/ghiscoding/slickgrid-universal/commit/d380950fc33e90e3ab438039c45e336d413dbdb5)) - by @renovate-bot
* **row-detail:** auto-select overlay for transformed rows ([#2776](https://github.com/ghiscoding/slickgrid-universal/issues/2776)) ([e757539](https://github.com/ghiscoding/slickgrid-universal/commit/e757539c2d8e11cf24d594963d883226b44767d4)) - by @ghiscoding
* **selection:** preserve live previews for multi-row drag selection ([#2777](https://github.com/ghiscoding/slickgrid-universal/issues/2777)) ([9556ba1](https://github.com/ghiscoding/slickgrid-universal/commit/9556ba157b8c84e377883377c5e39718aa6d53b6)) - by @ghiscoding
* **styling:** ms-select used wrong light text color for Dark Theme ([10df611](https://github.com/ghiscoding/slickgrid-universal/commit/10df6115fcd855ae1a0002be7ef08cf418a72cb9)) - by @ghiscoding

### Performance Improvements

* **common:** improve Select All row selections toggling on large dataset by 9x faster ([#2785](https://github.com/ghiscoding/slickgrid-universal/issues/2785)) ([0ab9f41](https://github.com/ghiscoding/slickgrid-universal/commit/0ab9f41941fc157e73ea7da96f2240d9b66ed469)) - by @ghiscoding

## [10.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.9.0...v10.10.0) (2026-08-28)

### Features

* add configurable cell selection drag handle visibility ([#2747](https://github.com/ghiscoding/slickgrid-universal/issues/2747)) ([5e90446](https://github.com/ghiscoding/slickgrid-universal/commit/5e9044623515893dcec58bce81e251e3e30beffa)) - by @ghiscoding
* add core RTL support for headers and column resizing ([#2714](https://github.com/ghiscoding/slickgrid-universal/issues/2714)) ([a4807b2](https://github.com/ghiscoding/slickgrid-universal/commit/a4807b212ae6c120d79d1683d1e4b2d699fcb362)) - by @ghiscoding
* build the footer row lazily when createFooterRow is enabled at runtime ([#2707](https://github.com/ghiscoding/slickgrid-universal/issues/2707)) ([54eeab0](https://github.com/ghiscoding/slickgrid-universal/commit/54eeab039fbcca6fe3738a9a32e2ecbcab6e8da4)) - by @ghiscoding
* **export:** add opt-in includeColumnWidth for Excel and PDF exports ([#2697](https://github.com/ghiscoding/slickgrid-universal/issues/2697)) ([9919580](https://github.com/ghiscoding/slickgrid-universal/commit/99195806bd970f016d418ba15be9c86e6e0c33cb)) - by @ghiscoding
* **grid:** improve column reorder auto-scroll ([#2772](https://github.com/ghiscoding/slickgrid-universal/issues/2772)) ([ed4046b](https://github.com/ghiscoding/slickgrid-universal/commit/ed4046beaed16179848fd4c921396eea93dcff26)) - by @ghiscoding
* **selection:** add multi-range selection and drag handle options ([#2748](https://github.com/ghiscoding/slickgrid-universal/issues/2748)) ([88ffa93](https://github.com/ghiscoding/slickgrid-universal/commit/88ffa9332bd4b427f72c6e30d16e121c934ed9e9)), closes [#2752](https://github.com/ghiscoding/slickgrid-universal/issues/2752) - by @ghiscoding

### Bug Fixes

* **a11y:** add missing ARIA row/rowgroup structure to grid headers ([#2694](https://github.com/ghiscoding/slickgrid-universal/issues/2694)) ([8df454e](https://github.com/ghiscoding/slickgrid-universal/commit/8df454edb50590474b42969de688208e48032ec2)) - by @ghiscoding
* allow grid events through range overlays and readonly paste ([#2723](https://github.com/ghiscoding/slickgrid-universal/issues/2723)) ([894533d](https://github.com/ghiscoding/slickgrid-universal/commit/894533df942cd9a302ff886d53caaa2d8ed61e31)) - by @ghiscoding
* canonicalize the frozen-row boundary across all comparison sites ([#2706](https://github.com/ghiscoding/slickgrid-universal/issues/2706)) ([694a7fe](https://github.com/ghiscoding/slickgrid-universal/commit/694a7fe64b072058fd36e5ceb4c67d87f6d93b5a)) - by @ghiscoding
* **common:** expose programmatic Excel copy command ([#2760](https://github.com/ghiscoding/slickgrid-universal/issues/2760)) ([3ba474c](https://github.com/ghiscoding/slickgrid-universal/commit/3ba474c6aa334f36e3299e0bf1a5ae43ba650c61)) - by @ghiscoding
* **common:** handle dynamic scroll ancestors and cell CSS overlays ([#2735](https://github.com/ghiscoding/slickgrid-universal/issues/2735)) ([c575e05](https://github.com/ghiscoding/slickgrid-universal/commit/c575e0555025254180bb8aaf78cd25a471be25b1)) - by @ghiscoding
* **common:** ignore secondary-button cell range drags ([#2756](https://github.com/ghiscoding/slickgrid-universal/issues/2756)) ([612be0b](https://github.com/ghiscoding/slickgrid-universal/commit/612be0b1864d25d9303ba6d8a275f4e8ddfee6e6)) - by @ghiscoding
* **common:** keep Tree Data synchronized after deletions ([#2733](https://github.com/ghiscoding/slickgrid-universal/issues/2733)) ([442af0e](https://github.com/ghiscoding/slickgrid-universal/commit/442af0ec2797f851c838c048c076947289654bdb)) - by @ghiscoding
* **common:** support Shift-click cell range selection ([#2757](https://github.com/ghiscoding/slickgrid-universal/issues/2757)) ([797ff45](https://github.com/ghiscoding/slickgrid-universal/commit/797ff454b597896a670b2f6d61b28c8a7ce35c6a)) - by @ghiscoding
* **core:** sync plugin-added columns to Aurelia & Vue bindings ([#2725](https://github.com/ghiscoding/slickgrid-universal/issues/2725)) ([92cd645](https://github.com/ghiscoding/slickgrid-universal/commit/92cd6453d48848aff73fe2aacf5aa9c7087aa6ff)) - by @ghiscoding
* **demos:** disable RTL column reordering with SortableJS ([#2769](https://github.com/ghiscoding/slickgrid-universal/issues/2769)) ([602c17c](https://github.com/ghiscoding/slickgrid-universal/commit/602c17cc2daecbec0d62491db24312dcd61c36e7)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2731](https://github.com/ghiscoding/slickgrid-universal/issues/2731)) ([839eb01](https://github.com/ghiscoding/slickgrid-universal/commit/839eb011c855d2e871d489e140313e8e207051db)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2771](https://github.com/ghiscoding/slickgrid-universal/issues/2771)) ([aef1507](https://github.com/ghiscoding/slickgrid-universal/commit/aef15079213a77524fc3337d96e89b7b1fbb3c84)) - by @renovate-bot
* **deps:** update excel-builder-vanilla to ^5.2.3 ([#2713](https://github.com/ghiscoding/slickgrid-universal/issues/2713)) ([14b76ad](https://github.com/ghiscoding/slickgrid-universal/commit/14b76adfc3f7fc431267b35c10c634421f449c1b)) - by @renovate-bot
* **event-pub-sub:** align CustomEvent public types ([#2770](https://github.com/ghiscoding/slickgrid-universal/issues/2770)) ([8f8ce81](https://github.com/ghiscoding/slickgrid-universal/commit/8f8ce81efbf6f99cca6499844bca6f795899cbe9)) - by @ghiscoding
* **event-pub-sub:** fix listener leak, naming convention logic and subscribeEvent double-transformation ([#2734](https://github.com/ghiscoding/slickgrid-universal/issues/2734)) ([f5ef778](https://github.com/ghiscoding/slickgrid-universal/commit/f5ef77831ef6a1864a5a48411e2c5e2e72be6665)) - by @rlamtabbet
* **events:** preserve CustomEvents in React and Vue wrappers ([#2762](https://github.com/ghiscoding/slickgrid-universal/issues/2762)) ([68cadaa](https://github.com/ghiscoding/slickgrid-universal/commit/68cadaa259822cc78cc54eb09ca3af4331ed9898)) - by @ghiscoding
* **filters:** collection observer disconnect() broke array mutations ([#2726](https://github.com/ghiscoding/slickgrid-universal/issues/2726)) ([26379ce](https://github.com/ghiscoding/slickgrid-universal/commit/26379ceae303d916fc53a2ab243ff2a0009e624b)) - by @ghiscoding
* fractional grid height leaves the bottom rows unrendered ([#2700](https://github.com/ghiscoding/slickgrid-universal/issues/2700)) ([36a03d9](https://github.com/ghiscoding/slickgrid-universal/commit/36a03d93f250f01d6e29764c9da8b99ccd4ee0b9)) - by @ghiscoding
* **grid:** force top row offset for RowDetail in transform mode ([#2722](https://github.com/ghiscoding/slickgrid-universal/issues/2722)) ([9188ffc](https://github.com/ghiscoding/slickgrid-universal/commit/9188ffc6811e3d9b27e4ce365b3b278e89c8a544)) - by @ghiscoding
* **grid:** prevent column resize auto-scroll jumps ([#2773](https://github.com/ghiscoding/slickgrid-universal/issues/2773)) ([976f39e](https://github.com/ghiscoding/slickgrid-universal/commit/976f39e6ac19f6b0d5ca7c9e96c9cd2ad2238549)) - by @ghiscoding
* **pagination:** dedupe duplicate onPaginationChanged within reset cycle ([c8a400f](https://github.com/ghiscoding/slickgrid-universal/commit/c8a400f4a5d4d92357661b9d06cac32eb668edbe)) - by @ghiscoding
* preserve caller-owned columns when disposing grids ([#2761](https://github.com/ghiscoding/slickgrid-universal/issues/2761)) ([4432e21](https://github.com/ghiscoding/slickgrid-universal/commit/4432e219f7eb2f66e425f8cc58915011aad65ecf)) - by @ghiscoding
* route off-viewport alwaysRenderColumn cells to their own column band ([#2704](https://github.com/ghiscoding/slickgrid-universal/issues/2704)) ([c933fe8](https://github.com/ghiscoding/slickgrid-universal/commit/c933fe875af2df41087ef5b5fa0078f0ccb2f9a7)) - by @ghiscoding
* **row-detail:** support transform rows with overlay rendering ([#2738](https://github.com/ghiscoding/slickgrid-universal/issues/2738)) ([acd2e33](https://github.com/ghiscoding/slickgrid-universal/commit/acd2e33b011d7591d3f5d549c7dce895bb23cd4a)) - by @ghiscoding
* **row-detail:** synchronize framework rendering without microtasks ([#2740](https://github.com/ghiscoding/slickgrid-universal/issues/2740)) ([bb111ed](https://github.com/ghiscoding/slickgrid-universal/commit/bb111ed75f04cc7a44b4136f20bc7f94403d698a)) - by @ghiscoding
* **rowspan:** support rowTopOffsetRenderType transform ([#2739](https://github.com/ghiscoding/slickgrid-universal/issues/2739)) ([12daf7f](https://github.com/ghiscoding/slickgrid-universal/commit/12daf7fa6a22fefe3d5bfb225c86fca8b35bcca2)) - by @ghiscoding
* **security:** harden dynamic object maps against prototype pollution ([#2743](https://github.com/ghiscoding/slickgrid-universal/issues/2743)) ([5262f34](https://github.com/ghiscoding/slickgrid-universal/commit/5262f3433b00654e9ef29cfe1dc77b5345e9a43e)) - by @ghiscoding
* **security:** prevent prototype pollution in dynamic lookups ([#2742](https://github.com/ghiscoding/slickgrid-universal/issues/2742)) ([a7bb92c](https://github.com/ghiscoding/slickgrid-universal/commit/a7bb92cac206948b1b3405ae04a43dee61922e6c)) - by @ghiscoding
* **selection:** allow drag handle to shrink cell selection ([#2729](https://github.com/ghiscoding/slickgrid-universal/issues/2729)) ([55d0d46](https://github.com/ghiscoding/slickgrid-universal/commit/55d0d46cf2e3f4bcd6999885898298773bfb7591)) - by @ghiscoding
* **selection:** sync active cell with selected range ([#2759](https://github.com/ghiscoding/slickgrid-universal/issues/2759)) ([c042e85](https://github.com/ghiscoding/slickgrid-universal/commit/c042e85727266ec8da60485de70d0c3ff03aca32)) - by @ghiscoding
* **slickgrid:** prevent native wheel drift with frozen columns ([#2737](https://github.com/ghiscoding/slickgrid-universal/issues/2737)) ([4c4c4e9](https://github.com/ghiscoding/slickgrid-universal/commit/4c4c4e9e53cef4b6749fbea238a709fcd0d36ec5)) - by @ghiscoding
* treat frozenRow: 0 as no freeze (input clamp) ([#2702](https://github.com/ghiscoding/slickgrid-universal/issues/2702)) ([6787010](https://github.com/ghiscoding/slickgrid-universal/commit/6787010c21cd42c233f9aa142154765c21104572)) - by @ghiscoding
* **utils:** allow empty arrays to override defaults ([#2758](https://github.com/ghiscoding/slickgrid-universal/issues/2758)) ([986464d](https://github.com/ghiscoding/slickgrid-universal/commit/986464dda1fd621967e84aa7b1083f09c5814077)) - by @ghiscoding

### Performance Improvements

* **common:** skip off-screen columns during cell rendering ([#2736](https://github.com/ghiscoding/slickgrid-universal/issues/2736)) ([d4cd5f7](https://github.com/ghiscoding/slickgrid-universal/commit/d4cd5f7c7305421fa134343d2f3185195105db39)) - by @ghiscoding
* **slickgrid:** stabilize paged scrolling edges and clarify paging path ([#2721](https://github.com/ghiscoding/slickgrid-universal/issues/2721)) ([e509475](https://github.com/ghiscoding/slickgrid-universal/commit/e509475834eaf15f04833ea907935e6807ea5c50)) - by @ghiscoding

## [10.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.3...v10.9.0) (2026-08-03)

### Features

* add `keepComponentAlive` to all 4 framework Row Detail plugins ([#2653](https://github.com/ghiscoding/slickgrid-universal/issues/2653)) ([37d3238](https://github.com/ghiscoding/slickgrid-universal/commit/37d323801007f2f7f7a3536c2526f1ae0470c5ec)) - by @ghiscoding
* **core:** add variable row height support ([#2650](https://github.com/ghiscoding/slickgrid-universal/issues/2650)) ([fd5d3e2](https://github.com/ghiscoding/slickgrid-universal/commit/fd5d3e262a04db3a16b3750f2da417e19dc633a9)) - by @ghiscoding
* onBeforeCellEdit hook for RowBasedEditing plugin ([#2646](https://github.com/ghiscoding/slickgrid-universal/issues/2646)) ([a893dca](https://github.com/ghiscoding/slickgrid-universal/commit/a893dcaf6a8e024a21e235d6dbc8da27c5fa9a2b)) - by @zewa666

### Bug Fixes

* **a11y:** add `aria-expanded` to Row Detail ([#2656](https://github.com/ghiscoding/slickgrid-universal/issues/2656)) ([2eb9242](https://github.com/ghiscoding/slickgrid-universal/commit/2eb92427c9b5ab783a02dec3385a64d6574490a4)) - by @ghiscoding
* **core:** compute scrollTo page before deriving the paging offset ([#2644](https://github.com/ghiscoding/slickgrid-universal/issues/2644)) ([a944424](https://github.com/ghiscoding/slickgrid-universal/commit/a9444247d1e890f80625306f44937155c0ac3222)) - by @ghiscoding
* **core:** probe positioned-child limit in getMaxSupportedCssHeight ([#2645](https://github.com/ghiscoding/slickgrid-universal/issues/2645)) ([c03bf1f](https://github.com/ghiscoding/slickgrid-universal/commit/c03bf1f430be6b90b743961a0a700d391dd1c966)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2692](https://github.com/ghiscoding/slickgrid-universal/issues/2692)) ([cab9a82](https://github.com/ghiscoding/slickgrid-universal/commit/cab9a82ccb3eccd888f90336af2e30a844cdc61e)) - by @ghiscoding
* **deps:** update dependency autocompleter to v10 ([#2652](https://github.com/ghiscoding/slickgrid-universal/issues/2652)) ([b977768](https://github.com/ghiscoding/slickgrid-universal/commit/b977768660db23ce61f0cabebf8ce5fd0b016403)) - by @renovate-bot
* **exports:** add new variable row height to Excel/PDF Export Services ([#2677](https://github.com/ghiscoding/slickgrid-universal/issues/2677)) ([66d8876](https://github.com/ghiscoding/slickgrid-universal/commit/66d88767e5bfe706de2e08de61362a61e0ad1257)) - by @ghiscoding
* footer-row lifecycle - construction crash, inconsistent getFooterRow, double onFooterRowCellRendered ([#2672](https://github.com/ghiscoding/slickgrid-universal/issues/2672)) ([1dddad1](https://github.com/ghiscoding/slickgrid-universal/commit/1dddad1ab90944de7cdeb218e173ca9e20ecd86e)) - by @ghiscoding
* frozen-bottom grids never clean up off-screen row cells ([#2668](https://github.com/ghiscoding/slickgrid-universal/issues/2668)) ([a5720a4](https://github.com/ghiscoding/slickgrid-universal/commit/a5720a4bfa9165131529e4b85154cd1f52fe833d)) - by @ghiscoding
* frozen-bottom hit testing resolves the wrong row when data is shorter than the viewport ([#2673](https://github.com/ghiscoding/slickgrid-universal/issues/2673)) ([656fe48](https://github.com/ghiscoding/slickgrid-universal/commit/656fe4854634fe52319b06b608fe791bd45c24bb)) - by @ghiscoding
* **regression:** prevent row selection from being dropped when last column is hidden ([#2648](https://github.com/ghiscoding/slickgrid-universal/issues/2648)) ([f90a1de](https://github.com/ghiscoding/slickgrid-universal/commit/f90a1dec1f3cc40a69cc37ea450467ac0aaecf30)) - by @Heimo001
* Row Detail `keepComponentAlive` duplicates and render race timing issue ([#2655](https://github.com/ghiscoding/slickgrid-universal/issues/2655)) ([4dff5d6](https://github.com/ghiscoding/slickgrid-universal/commit/4dff5d6935f86e0f5daef229344cdfd67c3532d6)) - by @ghiscoding
* Row Detail newly expanded row shouldn't be re-rendered ([#2667](https://github.com/ghiscoding/slickgrid-universal/issues/2667)) ([daeaf31](https://github.com/ghiscoding/slickgrid-universal/commit/daeaf31f608fa247d523b6877a37c50345b62197)) - by @ghiscoding
* **styling:** change default column resize handle width to 2px ([6d7e990](https://github.com/ghiscoding/slickgrid-universal/commit/6d7e99084e8d729bd54a3aa577c44048e7599ca4)) - by @ghiscoding
* **styling:** Slider Editor must be aligned properly in Fluent Theme ([b018db8](https://github.com/ghiscoding/slickgrid-universal/commit/b018db854f3db40267dd1c8694efc400abccf72d)) - by @ghiscoding
* **styling:** use "system-ui" as font-family for better OS native ([046a25b](https://github.com/ghiscoding/slickgrid-universal/commit/046a25b3449f8512f2c0983c0b42f8d8a70d5547)) - by @ghiscoding
* updateRowPositions leaves right-pane row fragments at stale positions ([#2676](https://github.com/ghiscoding/slickgrid-universal/issues/2676)) ([bd98c6c](https://github.com/ghiscoding/slickgrid-universal/commit/bd98c6cad2c993146ec3ea5da98ddee1960d503e)) - by @ghiscoding

### Performance Improvements

* **export:** optimize Excel/PDF export variable row height handling ([#2681](https://github.com/ghiscoding/slickgrid-universal/issues/2681)) ([ebf49f2](https://github.com/ghiscoding/slickgrid-universal/commit/ebf49f2961632087bc480c27b9dc9344a8207a62)) - by @ghiscoding

## [10.8.3](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.2...v10.8.3) (2026-07-04)

### Bug Fixes

* **a11y:** improve Tooltip plugin accessility ([#2631](https://github.com/ghiscoding/slickgrid-universal/issues/2631)) ([7224e98](https://github.com/ghiscoding/slickgrid-universal/commit/7224e9864026c9e1b78122d79db8822e55aeedfb)) - by @ghiscoding
* **core:** column should auto-scroll when dragging outside browser view ([#2633](https://github.com/ghiscoding/slickgrid-universal/issues/2633)) ([e45cca1](https://github.com/ghiscoding/slickgrid-universal/commit/e45cca1e79fa1d6d8915eaba925e5c54ddb600fd)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2638](https://github.com/ghiscoding/slickgrid-universal/issues/2638)) ([a0954eb](https://github.com/ghiscoding/slickgrid-universal/commit/a0954eb0c9004e43e85dfc8fdcee4aad1c05ed55)) - by @renovate-bot
* left frozen columns & column resize interfere w/auto-scroll ([#2632](https://github.com/ghiscoding/slickgrid-universal/issues/2632)) ([6a020ef](https://github.com/ghiscoding/slickgrid-universal/commit/6a020ef491cb087db6ea61e07aba80071eaa4018)) - by @ghiscoding

## [10.8.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.1...v10.8.2) (2026-06-20)

### Bug Fixes

* **utils:** prevent prototype pollution in deepMerge ([#2630](https://github.com/ghiscoding/slickgrid-universal/issues/2630)) ([62071e8](https://github.com/ghiscoding/slickgrid-universal/commit/62071e87567ad0aef779c8e27c7502f7b0b56a45)) - by @Dremig

## [10.8.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.8.0...v10.8.1) (2026-06-19)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2620](https://github.com/ghiscoding/slickgrid-universal/issues/2620)) ([9b212c3](https://github.com/ghiscoding/slickgrid-universal/commit/9b212c3b2c020a281bceedfea1f9a7448fbe9f30)) - by @renovate-bot
* **React:** assign CustomDataView to SharedService, fixes [#2614](https://github.com/ghiscoding/slickgrid-universal/issues/2614) ([#2617](https://github.com/ghiscoding/slickgrid-universal/issues/2617)) ([03637e4](https://github.com/ghiscoding/slickgrid-universal/commit/03637e4ac4240f1183c1a0c790c5d8397fd67349)) - by @ghiscoding

## [10.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.1...v10.8.0) (2026-06-13)

### Features

* **TreeData:** add maxVisibleDepth option + runtime API ([#2591](https://github.com/ghiscoding/slickgrid-universal/issues/2591)) ([fa2f5ef](https://github.com/ghiscoding/slickgrid-universal/commit/fa2f5ef0f07cd4c7c2e25aaed8139baa5b23f2e4)) - by @ghiscoding
* **web-mcp:** add optional WebMCP resource/plugin, demo & tests ([#2599](https://github.com/ghiscoding/slickgrid-universal/issues/2599)) ([94d7183](https://github.com/ghiscoding/slickgrid-universal/commit/94d7183891fe74d69e96c0750f39eeafc0355fdb)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2592](https://github.com/ghiscoding/slickgrid-universal/issues/2592)) ([b81fe8b](https://github.com/ghiscoding/slickgrid-universal/commit/b81fe8b896e5d0dcbb20a1dab4afd9e423aa5691)) - by @renovate-bot
* onBeforeSort should be cancellable from Header Menu ([#2610](https://github.com/ghiscoding/slickgrid-universal/issues/2610)) ([e524a14](https://github.com/ghiscoding/slickgrid-universal/commit/e524a1402c87e66092da7e426ab23626673968c2)) - by @ghiscoding
* **regression:** Grid Presets should preserve resize by content column widths ([#2611](https://github.com/ghiscoding/slickgrid-universal/issues/2611)) ([1f0103a](https://github.com/ghiscoding/slickgrid-universal/commit/1f0103ab3e2a16f928cad6cb38b1b4cf6f2baac5)) - by @ghiscoding
* **styling:** Fluent Theme checkbox invalid color in Dark Mode ([bdc2636](https://github.com/ghiscoding/slickgrid-universal/commit/bdc2636bbc32c605dd9f99a1891c410e9cdd4196)) - by @ghiscoding
* updating columns should include internal plugin columns ([#2607](https://github.com/ghiscoding/slickgrid-universal/issues/2607)) ([968e643](https://github.com/ghiscoding/slickgrid-universal/commit/968e643552d5792b3ad19bf7a4bfc0b6ecb1b0f6)) - by @ghiscoding

### Performance Improvements

* drop `un-flatten-tree` dep & optimize Tree Data utils by ~3x perf ([#2601](https://github.com/ghiscoding/slickgrid-universal/issues/2601)) ([573c2c1](https://github.com/ghiscoding/slickgrid-universal/commit/573c2c12e203d0c504a83b4b6b5e7a6c51f46f52)) - by @ghiscoding

## [10.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.7.0...v10.7.1) (2026-05-16)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2580](https://github.com/ghiscoding/slickgrid-universal/issues/2580)) ([b4e6897](https://github.com/ghiscoding/slickgrid-universal/commit/b4e6897025ed6e24f9f8859385c6123632c40374)) - by @renovate-bot
* **regression:** grouping with other hidden columns should still work ([#2585](https://github.com/ghiscoding/slickgrid-universal/issues/2585)) ([e69f68d](https://github.com/ghiscoding/slickgrid-universal/commit/e69f68ddc99234c3e6a1e11058583a34c4230ea9)) - by @ghiscoding

## [10.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.6.0...v10.7.0) (2026-05-09)

### Features

* **core:** add optional formatted data cache for large dataset exports and rendering ([#2563](https://github.com/ghiscoding/slickgrid-universal/issues/2563)) ([15e3ca0](https://github.com/ghiscoding/slickgrid-universal/commit/15e3ca0bf782d2c37f7eb8e08af93722cffbd530)) - by @ghiscoding
* provide default callbacks for Row Move plugin when null ([#2577](https://github.com/ghiscoding/slickgrid-universal/issues/2577)) ([6e866a2](https://github.com/ghiscoding/slickgrid-universal/commit/6e866a263cf2db8d368b7c0ee9b59f23939393ed)) - by @ghiscoding

### Bug Fixes

* enable momentum scrolling on iOS to prevent scroll interruption at horizontal boundaries ([#2566](https://github.com/ghiscoding/slickgrid-universal/issues/2566)) ([70fddd8](https://github.com/ghiscoding/slickgrid-universal/commit/70fddd8b5410a8db9679d84b2ec3993e969e06b4)) - by @ghiscoding
* **regression:** Grid Presets should preserve column widths, fix [#2562](https://github.com/ghiscoding/slickgrid-universal/issues/2562) ([#2564](https://github.com/ghiscoding/slickgrid-universal/issues/2564)) ([90aab93](https://github.com/ghiscoding/slickgrid-universal/commit/90aab938af4cac4e54e2aa93844281a7aa4202ff)) - by @ghiscoding
* respect `multiSelect` in checkbox and row keyboard selection ([#2573](https://github.com/ghiscoding/slickgrid-universal/issues/2573)) ([c684ea6](https://github.com/ghiscoding/slickgrid-universal/commit/c684ea6f59c2b1975057057338b92e09b0a76518)) - by @ghiscoding
* restore individual cell values on undo for multi-cell paste ([#2570](https://github.com/ghiscoding/slickgrid-universal/issues/2570)) ([b3765cc](https://github.com/ghiscoding/slickgrid-universal/commit/b3765cc29fbc43a8b6f0f97363411447a86ed0c9)) - by @ghiscoding
* **styling:** Fluent Theme had sort arrows inversed ([#2569](https://github.com/ghiscoding/slickgrid-universal/issues/2569)) ([1518e49](https://github.com/ghiscoding/slickgrid-universal/commit/1518e497b67efbbe53b42c126b19e3b3fe2f3154)) - by @ghiscoding
* use dataItemColumnValueExtractor for grouping with nested objects ([#2571](https://github.com/ghiscoding/slickgrid-universal/issues/2571)) ([30774a1](https://github.com/ghiscoding/slickgrid-universal/commit/30774a12930f7c40da8ce345f73b119da84ca6f8)) - by @ghiscoding
* use numeric sort in deleteItems to prevent data loss ([#2574](https://github.com/ghiscoding/slickgrid-universal/issues/2574)) ([f96f598](https://github.com/ghiscoding/slickgrid-universal/commit/f96f5984bd66b17af0249acb32f27e5519054989)) - by @ghiscoding

## [10.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.2...v10.6.0) (2026-05-02)

### Features

* add Grouping/TreeData option to `toggleOnNodeTitle` ([#2552](https://github.com/ghiscoding/slickgrid-universal/issues/2552)) ([3ab60f1](https://github.com/ghiscoding/slickgrid-universal/commit/3ab60f1b3002623a32a2a804190415debe1eac0e)) - by @ghiscoding
* onAfterDelete hook for rowBasedEditing ([#2557](https://github.com/ghiscoding/slickgrid-universal/issues/2557)) ([d9412ab](https://github.com/ghiscoding/slickgrid-universal/commit/d9412ab9e33e019475a98cf6b270276b27d0de0a)) - by @zewa666

### Bug Fixes

* autoHeight should show horizontal scroll w/necessary, fixes [#2555](https://github.com/ghiscoding/slickgrid-universal/issues/2555) ([#2556](https://github.com/ghiscoding/slickgrid-universal/issues/2556)) ([69e6f15](https://github.com/ghiscoding/slickgrid-universal/commit/69e6f15930067fa5780416e2c3b6cf402084256b)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2560](https://github.com/ghiscoding/slickgrid-universal/issues/2560)) ([f234cbf](https://github.com/ghiscoding/slickgrid-universal/commit/f234cbf70e8386f2f68d09f605e44168a565525c)) - by @renovate-bot
* **styling:** operator select drop should use cross-platform mono font ([15874a9](https://github.com/ghiscoding/slickgrid-universal/commit/15874a9ac15f7204e666e7a82655cf111a5fbcce)) - by @ghiscoding
* **text-export:** replace text-encoder-utf8 with native code in Text Export Service ([#2553](https://github.com/ghiscoding/slickgrid-universal/issues/2553)) ([14d7ca0](https://github.com/ghiscoding/slickgrid-universal/commit/14d7ca0563871fb09985897c3700d7ec2745a712)) - by @ghiscoding

## [10.5.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.1...v10.5.2) (2026-04-25)

### Bug Fixes

* complex object not copyable from cell context menu ([#2545](https://github.com/ghiscoding/slickgrid-universal/issues/2545)) ([a1f0fdd](https://github.com/ghiscoding/slickgrid-universal/commit/a1f0fdd24d85b82f03d1aa27b0516e0fb7947476)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2546](https://github.com/ghiscoding/slickgrid-universal/issues/2546)) ([0cfd7f3](https://github.com/ghiscoding/slickgrid-universal/commit/0cfd7f392a8f5a8e433b38d98758cfe7ac47ef94)) - by @renovate-bot
* use absolute instead of running index ([#2544](https://github.com/ghiscoding/slickgrid-universal/issues/2544)) ([4e26c41](https://github.com/ghiscoding/slickgrid-universal/commit/4e26c416d1923ea4ba9f630c6c1b48fbc3eb9b77)) - by @zewa666

## [10.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.5.0...v10.5.1) (2026-04-22)

### Bug Fixes

* **core:** column resize auto-scroll should work outside browser webview ([#2538](https://github.com/ghiscoding/slickgrid-universal/issues/2538)) ([195bbe9](https://github.com/ghiscoding/slickgrid-universal/commit/195bbe92baa13baef9aa43791babeab2b1b44d68)) - by @ghiscoding
* **regression:** excelcopybuffer columnvisibility behavior changed in v10 ([#2542](https://github.com/ghiscoding/slickgrid-universal/issues/2542)) ([d626a13](https://github.com/ghiscoding/slickgrid-universal/commit/d626a1349b32aa1c887d15834ae84349c1c7f8af)) - by @zewa666

## [10.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.2...v10.5.0) (2026-04-18)

### Features

* add `autoScrollOnColumnResize` grid option (default true) ([#2531](https://github.com/ghiscoding/slickgrid-universal/issues/2531)) ([3a98ae7](https://github.com/ghiscoding/slickgrid-universal/commit/3a98ae7e705bd0c0f0683281ecf2bb2b659fa718)) - by @ghiscoding
* **styling:** add Fluent Theme icons ([1e719a7](https://github.com/ghiscoding/slickgrid-universal/commit/1e719a7e5db157dcf13132f56881841c1e0c759d)) - by @ghiscoding

### Bug Fixes

* column reorder requires  SortableJS fallback for Firefox/Linux ([#2535](https://github.com/ghiscoding/slickgrid-universal/issues/2535)) ([73c034e](https://github.com/ghiscoding/slickgrid-universal/commit/73c034eac055b6037ab134471f110b38048b17bf)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2537](https://github.com/ghiscoding/slickgrid-universal/issues/2537)) ([ed475a3](https://github.com/ghiscoding/slickgrid-universal/commit/ed475a34bd8432caca9f2858f0a48e6194dfc6c9)) - by @renovate-bot
* don't assign empty nonce unless provided as grid option ([#2526](https://github.com/ghiscoding/slickgrid-universal/issues/2526)) ([0ea70cf](https://github.com/ghiscoding/slickgrid-universal/commit/0ea70cf27e8b4f16668987de08f29512c8243794)) - by @ghiscoding
* **grid:** only apply last column header width compensation when needed ([#2532](https://github.com/ghiscoding/slickgrid-universal/issues/2532)) ([f5717a9](https://github.com/ghiscoding/slickgrid-universal/commit/f5717a9c0e1f7eeb0619d88ac07cdd983a233fce)) - by @ghiscoding
* properly update lastSearchValue to support presetted filter cleanup ([#2527](https://github.com/ghiscoding/slickgrid-universal/issues/2527)) ([305d0d6](https://github.com/ghiscoding/slickgrid-universal/commit/305d0d6dc27095721b7924e09876b08c98e252eb)) - by @zewa666
* **styling:** col header resize issue w/collapsable scrollbar Firefox ([#2530](https://github.com/ghiscoding/slickgrid-universal/issues/2530)) ([a69a63e](https://github.com/ghiscoding/slickgrid-universal/commit/a69a63ed55afd7e8a7f7a5099adbc647df59a69f)) - by @ghiscoding

### Performance Improvements

* **excel-export:** use caching to nearly halve export time ([#2520](https://github.com/ghiscoding/slickgrid-universal/issues/2520)) ([de3c733](https://github.com/ghiscoding/slickgrid-universal/commit/de3c733c332ee182dab4dbabe58ae1eaf00cd178)) - by @ghiscoding

## [10.4.2](https://github.com/ghiscoding/slickgrid-universal/compare/v10.4.0...v10.4.2) (2026-04-03)

**Note:** Version bump only for package slickgrid-universal

## [10.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.3.0...v10.4.0) (2026-04-02)

### Features

* create new optional SQL Backend Service package ([#2504](https://github.com/ghiscoding/slickgrid-universal/issues/2504)) ([b506522](https://github.com/ghiscoding/slickgrid-universal/commit/b50652267d335bb0fcd1deb635d1b5e05541705b)) - by @ghiscoding
* **editors:** add `useColumnWidth` for inline longText editor ([#2506](https://github.com/ghiscoding/slickgrid-universal/issues/2506)) ([3e563be](https://github.com/ghiscoding/slickgrid-universal/commit/3e563be7d63340c417f0dfa622ad10a41a18b695)) - by @zewa666

### Bug Fixes

* **deps:** update all non-major dependencies ([#2513](https://github.com/ghiscoding/slickgrid-universal/issues/2513)) ([bc22b52](https://github.com/ghiscoding/slickgrid-universal/commit/bc22b52c9cfc53df13074a621e1d95f4060adadf)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2516](https://github.com/ghiscoding/slickgrid-universal/issues/2516)) ([2fbf34e](https://github.com/ghiscoding/slickgrid-universal/commit/2fbf34e280ff39976e239abe5b2ee81e248ca72f)) - by @renovate-bot
* **styling:** add missing CSS for new Fluent Theme ([fd3630e](https://github.com/ghiscoding/slickgrid-universal/commit/fd3630ed0205997b6ad9fd769bc02ca91b611134)) - by @ghiscoding

## [10.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.2.0...v10.3.0) (2026-03-24)

### Features

* create new Ms Fluent UI Theme ([#2491](https://github.com/ghiscoding/slickgrid-universal/issues/2491)) ([31d185a](https://github.com/ghiscoding/slickgrid-universal/commit/31d185aa5c35d8ad4c1d3c479571c702c300a8b6)) - by @ghiscoding

### Bug Fixes

* allow opening Context Menu from anywhere in viewport ([#2485](https://github.com/ghiscoding/slickgrid-universal/issues/2485)) ([572005c](https://github.com/ghiscoding/slickgrid-universal/commit/572005cce3c72534299daafcb39416257dc88676)) - by @ghiscoding
* deprecate Menu Options (`optionItems` list) ([#2480](https://github.com/ghiscoding/slickgrid-universal/issues/2480)) ([b8ce0db](https://github.com/ghiscoding/slickgrid-universal/commit/b8ce0db8c0c887f77e4b05f83270a86277a68ee3)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2494](https://github.com/ghiscoding/slickgrid-universal/issues/2494)) ([cd8c6b2](https://github.com/ghiscoding/slickgrid-universal/commit/cd8c6b2f35d3265900ef1f21805b10c435b4ea18)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2496](https://github.com/ghiscoding/slickgrid-universal/issues/2496)) ([123188f](https://github.com/ghiscoding/slickgrid-universal/commit/123188f160d28f0f2140b8d88727bde406f0be27)) - by @renovate-bot
* error thrown when dragging from an editor inside a draggable row ([#2487](https://github.com/ghiscoding/slickgrid-universal/issues/2487)) ([0d9bdba](https://github.com/ghiscoding/slickgrid-universal/commit/0d9bdbae3e7c12d63ae2e1d198205512dc3a796a)) - by @ghiscoding
* **filters:** Slider Filter shouldn't add focus outline w/filter cleared ([#2492](https://github.com/ghiscoding/slickgrid-universal/issues/2492)) ([1cab711](https://github.com/ghiscoding/slickgrid-universal/commit/1cab711a8226a9835dd9ad2a5f72dfd000fd82e7)) - by @ghiscoding
* rename internal icons from .mdi to .sgi class (to fix new Theme w/o MDI icon set) ([#2489](https://github.com/ghiscoding/slickgrid-universal/issues/2489)) ([d7222f6](https://github.com/ghiscoding/slickgrid-universal/commit/d7222f6a051fd01b71c108531c477335f4e65804)) - by @ghiscoding
* **regression:** Row Selection (Select All) not showing in Bootstrap ([#2488](https://github.com/ghiscoding/slickgrid-universal/issues/2488)) ([965ead2](https://github.com/ghiscoding/slickgrid-universal/commit/965ead27fe813d731f9c3ea4ca8b179269c1e0bf)) - by @ghiscoding
* **regression:** Row Selection shouldn't do multi-select without `dragToSelect` ([#2483](https://github.com/ghiscoding/slickgrid-universal/issues/2483)) ([3307201](https://github.com/ghiscoding/slickgrid-universal/commit/3307201741e18ddc4df6b7969f88537ad1a8d1c2)) - by @ghiscoding
* **styling:** always use box-shadow for Active Cell ([#2477](https://github.com/ghiscoding/slickgrid-universal/issues/2477)) ([0952978](https://github.com/ghiscoding/slickgrid-universal/commit/09529787382efe7f4ce266a050a395cccb381e90)) - by @ghiscoding

## [10.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.1...v10.2.0) (2026-03-14)

### Features

* add `columnListBuilder` to ColumnPicker/GridMenu ([#2442](https://github.com/ghiscoding/slickgrid-universal/issues/2442)) ([0e439dc](https://github.com/ghiscoding/slickgrid-universal/commit/0e439dcf1c212bfbfa22eb6d93ddbd5b6b6c67d6)) - by @ghiscoding
* add Grid Menu option to `hideColumnPicker` ([#2445](https://github.com/ghiscoding/slickgrid-universal/issues/2445)) ([afc109f](https://github.com/ghiscoding/slickgrid-universal/commit/afc109fd5974af98eacd42130dd42492fb14389b)) - by @ghiscoding
* **exports:** exclude hidden cols & add `includeHidden`, fix [#2453](https://github.com/ghiscoding/slickgrid-universal/issues/2453) ([#2455](https://github.com/ghiscoding/slickgrid-universal/issues/2455)) ([4ea7393](https://github.com/ghiscoding/slickgrid-universal/commit/4ea7393b7036c32afa28e7a53c701a30d55fd530)) - by @ghiscoding

### Bug Fixes

* **a11y:** add keyboard Enter key support to open Cell Menu ([77da5b5](https://github.com/ghiscoding/slickgrid-universal/commit/77da5b59129c39ebb93f0c0e95d6830fd93437ea)) - by @ghiscoding
* **a11y:** add keyboard Enter key support to open Cell Menu ([#2458](https://github.com/ghiscoding/slickgrid-universal/issues/2458)) ([e7bfeaf](https://github.com/ghiscoding/slickgrid-universal/commit/e7bfeaffaca6979bb7aececc6b72ff17f6d185a8)) - by @ghiscoding
* **a11y:** refine focus sink behavior and explicit grid focus modes ([#2456](https://github.com/ghiscoding/slickgrid-universal/issues/2456)) ([8dadccf](https://github.com/ghiscoding/slickgrid-universal/commit/8dadccfa9c8af2f5c7b599e99b6e403974c77d05)) - by @ghiscoding
* **a11y:** restore menu focus and simplify keyboard navigation flow ([#2457](https://github.com/ghiscoding/slickgrid-universal/issues/2457)) ([8fe771f](https://github.com/ghiscoding/slickgrid-universal/commit/8fe771ff67a78c581be8ffffd68fd95fa90e13aa)) - by @ghiscoding
* **a11y:** use spacebar or arrow left/right to open/close Tree/Grouping ([#2448](https://github.com/ghiscoding/slickgrid-universal/issues/2448)) ([7e3b901](https://github.com/ghiscoding/slickgrid-universal/commit/7e3b90125c1514748a6e706ccfd89e35b158be82)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2468](https://github.com/ghiscoding/slickgrid-universal/issues/2468)) ([76c11d4](https://github.com/ghiscoding/slickgrid-universal/commit/76c11d422284b564fb6048552b3d32696cdffcb3)) - by @renovate-bot
* **editors:** prevent recursive focus loops in input editors ([#2459](https://github.com/ghiscoding/slickgrid-universal/issues/2459)) ([2b31157](https://github.com/ghiscoding/slickgrid-universal/commit/2b3115722e16e5be762cca55fde2da16162fbca9)) - by @ghiscoding
* **styling:** always keep active cell visible during row hover ([#2461](https://github.com/ghiscoding/slickgrid-universal/issues/2461)) ([5ed45aa](https://github.com/ghiscoding/slickgrid-universal/commit/5ed45aac0f512ca480178389a6d6bc7ee4b8ea1e)) - by @ghiscoding

## [10.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v10.1.0...v10.1.1) (2026-03-09)

### Bug Fixes

* **deps:** update all non-major dependencies ([#2440](https://github.com/ghiscoding/slickgrid-universal/issues/2440)) ([e4aaa75](https://github.com/ghiscoding/slickgrid-universal/commit/e4aaa75a35111c403e7c7a2d24873186e1e774a5)) - by @renovate-bot
* **styling:** regression caused by using style.setProperty with camelCase ([#2439](https://github.com/ghiscoding/slickgrid-universal/issues/2439)) ([b18291e](https://github.com/ghiscoding/slickgrid-universal/commit/b18291ef7b0dadfd7caf949aae397ac7b23f6002)) - by @ghiscoding

## [10.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v10.0.0...v10.1.0) (2026-03-07)

### Features

* **pdf-export:** add per-column styles, grouped column headers, configurable colors, document properties, and autoTableOptions callback ([#2413](https://github.com/ghiscoding/slickgrid-universal/issues/2413)) ([f4c86c0](https://github.com/ghiscoding/slickgrid-universal/commit/f4c86c06c493d5ad1dcf34e9ffab617c89c6ee52)) - by @jr01

### Bug Fixes

* **a11y:** add missing tabIndex on the autocomplete filter ([7e7d9c1](https://github.com/ghiscoding/slickgrid-universal/commit/7e7d9c1cc23ed3232bb9c6d318ae202b9b8cee79)) - by @ghiscoding
* **a11y:** align submenu arrow keys and Escape behavior with ARIA ([#2426](https://github.com/ghiscoding/slickgrid-universal/issues/2426)) ([d99675e](https://github.com/ghiscoding/slickgrid-universal/commit/d99675ef612f5d95d64403094282526289fbde00)) - by @ghiscoding
* **a11y:** align submenu keyboard navigation and ARIA with WAI-ARIA APG ([#2428](https://github.com/ghiscoding/slickgrid-universal/issues/2428)) ([3fe0881](https://github.com/ghiscoding/slickgrid-universal/commit/3fe088155023d3ce763584f961f43100dd316aa9)) - by @ghiscoding
* **a11y:** Tabbing on filter elements should work with Frozen Grid ([#2421](https://github.com/ghiscoding/slickgrid-universal/issues/2421)) ([e3c23c7](https://github.com/ghiscoding/slickgrid-universal/commit/e3c23c71d3f52ac05e5a981fb448140e2b1812e1)) - by @ghiscoding
* **a11y:** Tabbing on header columns should work with Frozen Grid ([#2423](https://github.com/ghiscoding/slickgrid-universal/issues/2423)) ([9d624c5](https://github.com/ghiscoding/slickgrid-universal/commit/9d624c5a06e9f56ab95ac2edfac314f47b5bb6e0)) - by @ghiscoding
* **aurelia:** update module declarations to ES module syntax for TS 7+ ([#2429](https://github.com/ghiscoding/slickgrid-universal/issues/2429)) ([0d37605](https://github.com/ghiscoding/slickgrid-universal/commit/0d37605974c4bfe6a9bc2b918600769d06dad987)) - by @ghiscoding
* better grid disposing to decrease detached elements ([#2436](https://github.com/ghiscoding/slickgrid-universal/issues/2436)) ([8cab898](https://github.com/ghiscoding/slickgrid-universal/commit/8cab898168281bf671a2317dcdc7e70c040c60ac)) - by @ghiscoding
* column reordering shouldn't lose hidden columns, fixes [#2432](https://github.com/ghiscoding/slickgrid-universal/issues/2432) ([#2433](https://github.com/ghiscoding/slickgrid-universal/issues/2433)) ([f11662f](https://github.com/ghiscoding/slickgrid-universal/commit/f11662f066222707ce5040cdacdbd2382bdd7a73)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2437](https://github.com/ghiscoding/slickgrid-universal/issues/2437)) ([a168ac6](https://github.com/ghiscoding/slickgrid-universal/commit/a168ac6e9d148625d1d72ee6a75222fe8dc4e99e)) - by @renovate-bot
* pipe symbol shouldn't be dropped when using Copy Cell, fixes [#2425](https://github.com/ghiscoding/slickgrid-universal/issues/2425) ([#2435](https://github.com/ghiscoding/slickgrid-universal/issues/2435)) ([2751ada](https://github.com/ghiscoding/slickgrid-universal/commit/2751ada0f1bfd423179c0015c9a5cef4fa10b597)) - by @ghiscoding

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
* **a11y:** significant improvement to accessibility, fixes [#2376](https://github.com/ghiscoding/slickgrid-universal/issues/2376) ([#2393](https://github.com/ghiscoding/slickgrid-universal/issues/2393)) ([402c182](https://github.com/ghiscoding/slickgrid-universal/commit/402c18246de2bc181864eef30aeff0e3814ef29a)) - by @ghiscoding

### Bug Fixes

* **a11y:** arrow navigation & focus should work on sub-menus ([#2415](https://github.com/ghiscoding/slickgrid-universal/issues/2415)) ([829e98c](https://github.com/ghiscoding/slickgrid-universal/commit/829e98cba500161ee3efe893b806a1d141e143ab)) - by @ghiscoding
* **a11y:** hidden & disabled menu items should be skipped ([#2411](https://github.com/ghiscoding/slickgrid-universal/issues/2411)) ([2f40ec7](https://github.com/ghiscoding/slickgrid-universal/commit/2f40ec7881ec08e808e88fec472db384b420278f)) - by @ghiscoding
* **a11y:** mouse hovering menu items should change current item focus ([#2412](https://github.com/ghiscoding/slickgrid-universal/issues/2412)) ([bbb5b70](https://github.com/ghiscoding/slickgrid-universal/commit/bbb5b70ca471908501deae25b70bb35dab63340f)) - by @ghiscoding
* **a11y:** add row/column counts ARIA attributes for grid accessibility ([#2404](https://github.com/ghiscoding/slickgrid-universal/issues/2404)) ([05d5ce8](https://github.com/ghiscoding/slickgrid-universal/commit/05d5ce89e10d3933d79f8717e1685110d1539f65)) - by @ghiscoding
* **angular:** `@Input() readonly` breaks `strictInputAccessModifiers` ([#2398](https://github.com/ghiscoding/slickgrid-universal/issues/2398)) ([cf2f7b6](https://github.com/ghiscoding/slickgrid-universal/commit/cf2f7b6fd6d646f6ab6885f16ea345f1a61dae49)) - by @ghiscoding
* calling Export services from Context/Grid Menu regressed ([#2397](https://github.com/ghiscoding/slickgrid-universal/issues/2397)) ([5ad6eae](https://github.com/ghiscoding/slickgrid-universal/commit/5ad6eaeebfad07764782def5c8d2bc1b6dbfa7c8)) - by @ghiscoding
* calling grid.updateColumns should recreate SelectAll checkbox ([#2383](https://github.com/ghiscoding/slickgrid-universal/issues/2383)) ([5fc7383](https://github.com/ghiscoding/slickgrid-universal/commit/5fc7383488a92e5c19e33fbdf9f9c6eef80634f3)) - by @ghiscoding
* **filter:** input filter blur shouldn't change Page 2 ([#2416](https://github.com/ghiscoding/slickgrid-universal/issues/2416)) ([b6e7b85](https://github.com/ghiscoding/slickgrid-universal/commit/b6e7b85c3d97b8fe1ebed942f98a6f42fa99c7d9)) - by @ghiscoding
* **filters:** open Date via Enter key not Tab for better accessibility ([#2384](https://github.com/ghiscoding/slickgrid-universal/issues/2384)) ([b441c90](https://github.com/ghiscoding/slickgrid-universal/commit/b441c9051935a54ad1a5c8c5e479f64a28e7424a)) - by @ghiscoding
* **filters:** should refocus on ms-select parent after closing ms-select ([#2386](https://github.com/ghiscoding/slickgrid-universal/issues/2386)) ([86508e0](https://github.com/ghiscoding/slickgrid-universal/commit/86508e076169511dd7d572bfe6b512322c920281)) - by @ghiscoding
* **styling:** Draggable Grouping dropzone should be full width ([#2409](https://github.com/ghiscoding/slickgrid-universal/issues/2409)) ([4f1b42d](https://github.com/ghiscoding/slickgrid-universal/commit/4f1b42d6a62f659bdab787d1ce570be3e64e2973)) - by @ghiscoding
* **styling:** Grid Menu icon should use transparent background color ([d5b5f90](https://github.com/ghiscoding/slickgrid-universal/commit/d5b5f901d34a39f0a7673b3fc3771477b9eb6290)) - by @ghiscoding
* **styling:** improve column resize handle & cursor ([#2405](https://github.com/ghiscoding/slickgrid-universal/issues/2405)) ([0f9379f](https://github.com/ghiscoding/slickgrid-universal/commit/0f9379f8cfab1477b4db3dd3430414bd17b8df8e)) - by @ghiscoding
* **styling:** ms-select in focus has too much outline highlight ([1d8edd2](https://github.com/ghiscoding/slickgrid-universal/commit/1d8edd226e43ec3ab4af683974bbf36408a0ac40)) - by @ghiscoding
* **styling:** problem to display resizable handle because of Grid Menu ([#2402](https://github.com/ghiscoding/slickgrid-universal/issues/2402)) ([3491cdc](https://github.com/ghiscoding/slickgrid-universal/commit/3491cdced56d03e1c8d652c734b93bc430736633)) - by @ghiscoding
* **tooltip:** allow observing multiple containers with tooltips ([#2381](https://github.com/ghiscoding/slickgrid-universal/issues/2381)) ([5b2be3b](https://github.com/ghiscoding/slickgrid-universal/commit/5b2be3b19abb591673f00ffba77bec1aa36dd033)) - by @ghiscoding

## [10.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v10.0.0-beta.0) (2026-02-14)

### ⚠ BREAKING CHANGES

* **angular:** migrate Angular-Slickgrid to Zoneless (#2341)
* **angular:** migrate Angular-Slickgrid to Standalone Component (#2339)
* **angular** upgrade to Angular 21 (#2338)
* migrate Row/Hybrid Selection flag into a single `enableSelection` flag (#2331)
* drop Cell/Row Selection Models & keep only HybridSelectionModel (#2330)
* remove all Deprecated code (#2302)
* drop OperatorType enums and keep only type literal (#2301)
* replacing multiple TypeScript `enum` with `type` to decrease build size (#2300)
* drop FieldType enums and keep only field type literal (#2299)
* **vue** rename `v-model:data` to `v-model:dataset` (#2298)
* make Row Detail plugin as optional in all framework wrappers (#2291)
* rewrite Grid Menu using CSS flexbox instead of width and calc() (#2282)
* switch to column `hidden` property and always keep all columns (#2281)

### Features

* add custom menu slot renderers ([#2375](https://github.com/ghiscoding/slickgrid-universal/issues/2375)) ([7ebbda5](https://github.com/ghiscoding/slickgrid-universal/commit/7ebbda58233bb5ce94b81b5b2b578af0ea6a068d)) - by @ghiscoding
* **angular:** migrate Angular-Slickgrid to Standalone Component ([#2339](https://github.com/ghiscoding/slickgrid-universal/issues/2339)) ([89e8e26](https://github.com/ghiscoding/slickgrid-universal/commit/89e8e261af4a747b9bfd274d3df0953b231edb97)) - by @ghiscoding
* **angular:** migrate Angular-Slickgrid to Zoneless ([#2341](https://github.com/ghiscoding/slickgrid-universal/issues/2341)) ([f55cbe2](https://github.com/ghiscoding/slickgrid-universal/commit/f55cbe28ce6999fb3933bc55372c22a84df99a15)) - by @ghiscoding
* auto-enabled external resources with their associated flags ([#2362](https://github.com/ghiscoding/slickgrid-universal/issues/2362)) ([16dd8a7](https://github.com/ghiscoding/slickgrid-universal/commit/16dd8a77dd5d136a5a99321f0fc4c50571fdb0c0)) - by @ghiscoding
* bind css classes to slickgrid container ([#2369](https://github.com/ghiscoding/slickgrid-universal/issues/2369)) ([a7cd4aa](https://github.com/ghiscoding/slickgrid-universal/commit/a7cd4aa6af3688ebf1ec09140856ea451a6789da)) - by @zewa666
* drop Cell/Row Selection Models & keep only HybridSelectionModel ([#2330](https://github.com/ghiscoding/slickgrid-universal/issues/2330)) ([4398cf4](https://github.com/ghiscoding/slickgrid-universal/commit/4398cf42e03f6971b81db8cea4ed11138c0aa452)) - by @ghiscoding
* F2 activates cell editor, closes [#2351](https://github.com/ghiscoding/slickgrid-universal/issues/2351) ([#2370](https://github.com/ghiscoding/slickgrid-universal/issues/2370)) ([6e06f9d](https://github.com/ghiscoding/slickgrid-universal/commit/6e06f9dd3e0ff78650683b0641191b94f2a2aa96)) - by @zewa666
* make Row Detail plugin as optional in all framework wrappers ([#2291](https://github.com/ghiscoding/slickgrid-universal/issues/2291)) ([fa1a14c](https://github.com/ghiscoding/slickgrid-universal/commit/fa1a14c16c987bfaf7725c46e8114b20ea5a505d)) - by @ghiscoding
* migrate Row/Hybrid Selection flag into a single `enableSelection` flag ([#2331](https://github.com/ghiscoding/slickgrid-universal/issues/2331)) ([5be5e6a](https://github.com/ghiscoding/slickgrid-universal/commit/5be5e6a862ecd024cf43d404769d65c6c1dd335e)) - by @ghiscoding
* **vue** rename `v-model:data` to `v-model:dataset` ([#2298](https://github.com/ghiscoding/slickgrid-universal/issues/2298)) ([34f42f2](https://github.com/ghiscoding/slickgrid-universal/commit/34f42f2d14c9a1b39a2695c8a885ff2bee53d0b5)) - by @ghiscoding
* **SlickCompositeEditor:** migrate modal from div to dialog ([#2283](https://github.com/ghiscoding/slickgrid-universal/issues/2283)) ([371c2c6](https://github.com/ghiscoding/slickgrid-universal/commit/371c2c675728f51785485280237572ef5a584eeb)) - by @ghiscoding
* switch to column `hidden` property and always keep all columns ([#2281](https://github.com/ghiscoding/slickgrid-universal/issues/2281)) ([075c649](https://github.com/ghiscoding/slickgrid-universal/commit/075c64961cb7400500df46b792866d39fba2d9e0)) - by @ghiscoding
* **tooltip:** add global tooltip observation for non-grid elements ([#2371](https://github.com/ghiscoding/slickgrid-universal/issues/2371)) ([1bbc8de](https://github.com/ghiscoding/slickgrid-universal/commit/1bbc8de895e370843286eadd08574efc552ad8fd)) - by @ghiscoding
* **angular** upgrade to Angular 21 ([#2338](https://github.com/ghiscoding/slickgrid-universal/issues/2338)) ([012def2](https://github.com/ghiscoding/slickgrid-universal/commit/012def265a4e5cb0738ea211d073df129a2eecd9)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#2292](https://github.com/ghiscoding/slickgrid-universal/issues/2292)) ([21da957](https://github.com/ghiscoding/slickgrid-universal/commit/21da95702f44739a9f1b226e305c18a1fa64000f)) - by @renovate-bot
* **filters:** prevent tooltip triggers on Slider programmatic updates ([#2372](https://github.com/ghiscoding/slickgrid-universal/issues/2372)) ([5734d59](https://github.com/ghiscoding/slickgrid-universal/commit/5734d59a4acfd5c32571ee2f0839561966b1ee2c)) - by @ghiscoding
* HybridSelectionModelOption should all be optional ([#2293](https://github.com/ghiscoding/slickgrid-universal/issues/2293)) ([1b8f760](https://github.com/ghiscoding/slickgrid-universal/commit/1b8f76060493c43a62e956fb9bf5e0e2feaf4a1f)) - by @ghiscoding
* **plugin:** SlickCustomTooltip should work with parent+child tooltips ([#2374](https://github.com/ghiscoding/slickgrid-universal/issues/2374)) ([8af7f45](https://github.com/ghiscoding/slickgrid-universal/commit/8af7f45eb19f0a00da2f3de7c729504be7d043eb)) - by @ghiscoding
* pre-set value for editor validation on paste ([#2368](https://github.com/ghiscoding/slickgrid-universal/issues/2368)) ([2df5cc5](https://github.com/ghiscoding/slickgrid-universal/commit/2df5cc5d529bff41513b05ecb322efc64d234d64)) - by @zewa666
* remove all Deprecated code ([#2302](https://github.com/ghiscoding/slickgrid-universal/issues/2302)) ([f42c46c](https://github.com/ghiscoding/slickgrid-universal/commit/f42c46cd1f05b5c72c62f552f124b5bfe776f8b0)) - by @ghiscoding
* **styling:** add missing row highlight assignment for Dark Mode ([6ae55de](https://github.com/ghiscoding/slickgrid-universal/commit/6ae55de071325e37123a4eb32bd57a0d00581a17)) - by @ghiscoding

### Code Refactoring

* drop FieldType enums and keep only field type literal ([#2299](https://github.com/ghiscoding/slickgrid-universal/issues/2299)) ([3858ed0](https://github.com/ghiscoding/slickgrid-universal/commit/3858ed06a9496ddfa94d769ce1d415b68e18c993)) - by @ghiscoding
* drop OperatorType enums and keep only type literal ([#2301](https://github.com/ghiscoding/slickgrid-universal/issues/2301)) ([5dd0807](https://github.com/ghiscoding/slickgrid-universal/commit/5dd08079460dc9af798ab29527997a6d4b31abdd)) - by @ghiscoding
* replacing multiple TypeScript `enum` with `type` to decrease build size ([#2300](https://github.com/ghiscoding/slickgrid-universal/issues/2300)) ([ea79395](https://github.com/ghiscoding/slickgrid-universal/commit/ea79395cf663b3abce8e43cf27ba6ffea7cfe113)) - by @ghiscoding
* rewrite Grid Menu using CSS flexbox instead of width and calc() ([#2282](https://github.com/ghiscoding/slickgrid-universal/issues/2282)) ([2f5141a](https://github.com/ghiscoding/slickgrid-universal/commit/2f5141a12a765510e30a7155a7bf714e3462cfc1)) - by @ghiscoding

## [9.13.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.12.0...v9.13.0) (2026-01-30)

### Features

* add minus icon for partial row selection ([#2322](https://github.com/ghiscoding/slickgrid-universal/issues/2322)) ([d3dc6e7](https://github.com/ghiscoding/slickgrid-universal/commit/d3dc6e7772243a3d0dd6961680698d05a834ae58)) - by @ghiscoding
* deprecate `rowSelectionOptions` and rename to `selectionOptions` ([#2325](https://github.com/ghiscoding/slickgrid-universal/issues/2325)) ([ec4d546](https://github.com/ghiscoding/slickgrid-universal/commit/ec4d546b3e0c76edcd12899b16a1f9403550cf0c)) - by @ghiscoding
* **export:** add new optional PDF Export package ([#2317](https://github.com/ghiscoding/slickgrid-universal/issues/2317)) ([42347f6](https://github.com/ghiscoding/slickgrid-universal/commit/42347f605388d3c080568d8bbe93dcf7c5ed1ff4)) - by @ghiscoding
* update to latest Aurelia 2 RC.0 ([#2315](https://github.com/ghiscoding/slickgrid-universal/issues/2315)) ([4ea46a6](https://github.com/ghiscoding/slickgrid-universal/commit/4ea46a619e214f5272c364d57d51336c37845035)) - by @ghiscoding

### Bug Fixes

* allow single row selection via click without checkbox column ([#2311](https://github.com/ghiscoding/slickgrid-universal/issues/2311)) ([b2c6594](https://github.com/ghiscoding/slickgrid-universal/commit/b2c659445c5c39b2b76613c113cef833bdd99f97)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2292](https://github.com/ghiscoding/slickgrid-universal/issues/2292)) ([21da957](https://github.com/ghiscoding/slickgrid-universal/commit/21da95702f44739a9f1b226e305c18a1fa64000f)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2320](https://github.com/ghiscoding/slickgrid-universal/issues/2320)) ([9d9f7ad](https://github.com/ghiscoding/slickgrid-universal/commit/9d9f7ad9c0d2b7b3ee768b8061dfd646dc75bb81)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2342](https://github.com/ghiscoding/slickgrid-universal/issues/2342)) ([3b2a921](https://github.com/ghiscoding/slickgrid-universal/commit/3b2a921ff5cae8de5da78f36d7a625fa79eeb557)) - by @renovate-bot
* double-clicking a checkmark icon should keep current cell selection ([#2312](https://github.com/ghiscoding/slickgrid-universal/issues/2312)) ([1046d2f](https://github.com/ghiscoding/slickgrid-universal/commit/1046d2f6451994ab8eeda7bb87e80297ac038247)) - by @ghiscoding
* Excel/Text Exports display top/preheader titles w/DraggableGrouping ([#2314](https://github.com/ghiscoding/slickgrid-universal/issues/2314)) ([28817e8](https://github.com/ghiscoding/slickgrid-universal/commit/28817e8055b81ee55c1b3bac17cd7514a3921ff0)) - by @ghiscoding
* HybridSelectionModelOption should all be optional ([#2293](https://github.com/ghiscoding/slickgrid-universal/issues/2293)) ([1b8f760](https://github.com/ghiscoding/slickgrid-universal/commit/1b8f76060493c43a62e956fb9bf5e0e2feaf4a1f)) - by @ghiscoding
* only assign CellRangeSelector when Hybrid has `dragToSelect` set ([#2329](https://github.com/ghiscoding/slickgrid-universal/issues/2329)) ([a941819](https://github.com/ghiscoding/slickgrid-universal/commit/a941819649dfa1b54f7887603b930cab27d67c3a)) - by @ghiscoding
* should stop Draggable service when setting hybrid 'row-click' ([#2313](https://github.com/ghiscoding/slickgrid-universal/issues/2313)) ([0082b2d](https://github.com/ghiscoding/slickgrid-universal/commit/0082b2d532223f03854f9c0a8766e6f2971f3333)) - by @ghiscoding
* this supports now multiple edge cases when copy pasting from excel to grid ([#2340](https://github.com/ghiscoding/slickgrid-universal/issues/2340)) ([2b4e2ba](https://github.com/ghiscoding/slickgrid-universal/commit/2b4e2baded436a89b9780563485af92bd60ea706)) - by @zewa666

## [9.12.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.11.0...v9.12.0) (2025-12-29)

### Features

* add `useArrowToSlide` and `filterWhileSliding` to Slider Filter ([#2257](https://github.com/ghiscoding/slickgrid-universal/issues/2257)) ([dc14f5c](https://github.com/ghiscoding/slickgrid-universal/commit/dc14f5ccbfaf5135981c7ebce43209a91c7edbfb)) - by @ghiscoding
* expose the OnSearchChangeEventArgs ([#2263](https://github.com/ghiscoding/slickgrid-universal/issues/2263)) ([e6edfb5](https://github.com/ghiscoding/slickgrid-universal/commit/e6edfb50d86b73e190862f20419d25d25eda27d1)) - by @zewa666

### Bug Fixes

* **deps:** update all non-major dependencies ([#2252](https://github.com/ghiscoding/slickgrid-universal/issues/2252)) ([a368bfd](https://github.com/ghiscoding/slickgrid-universal/commit/a368bfdeab6629a642fb187071ea6ccfda49fc8a)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2266](https://github.com/ghiscoding/slickgrid-universal/issues/2266)) ([6af2da6](https://github.com/ghiscoding/slickgrid-universal/commit/6af2da683bd8890d13eff73416105bf18617a8af)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2288](https://github.com/ghiscoding/slickgrid-universal/issues/2288)) ([67c0630](https://github.com/ghiscoding/slickgrid-universal/commit/67c0630e4a95a65954d841d9b2176352a65cf9ef)) - by @renovate-bot
* HeaderMenu/ColumnPicker hiding column need re-render Header Groups ([#2275](https://github.com/ghiscoding/slickgrid-universal/issues/2275)) ([4295827](https://github.com/ghiscoding/slickgrid-universal/commit/4295827551acff9a97fa8a15b785f0da2697c59c)) - by @ghiscoding
* SlickGrid rendering logic for column resizing ([#2258](https://github.com/ghiscoding/slickgrid-universal/issues/2258)) ([e33bf8d](https://github.com/ghiscoding/slickgrid-universal/commit/e33bf8d938e2a46c8e87ea2afceb888b79385417)) - by @ghiscoding
* stops custom tooltip from flickering when hovered, fixes [#2206](https://github.com/ghiscoding/slickgrid-universal/issues/2206) ([#2207](https://github.com/ghiscoding/slickgrid-universal/issues/2207)) ([0fd47cf](https://github.com/ghiscoding/slickgrid-universal/commit/0fd47cfa6642124106b344314359ef44bbb55f54)) - by @zewa666
* **styling:** use same Bootstrap inputs default bg-color on all filters ([bf0615f](https://github.com/ghiscoding/slickgrid-universal/commit/bf0615fde0553047f2d1ab8498a884e2b99df3f5)) - by @ghiscoding
* use the correct onBeforeSearchChange event interface ([#2264](https://github.com/ghiscoding/slickgrid-universal/issues/2264)) ([24460cc](https://github.com/ghiscoding/slickgrid-universal/commit/24460cc899322d8724b06448e48220a12f805ed2)) - by @ghiscoding

### Performance Improvements

* **export:** improve Excel export responsiveness with periodic yielding ([#2271](https://github.com/ghiscoding/slickgrid-universal/issues/2271)) ([76ae4a3](https://github.com/ghiscoding/slickgrid-universal/commit/76ae4a381c67a1d37fabbe3eec680079f283f8c0)) - by @ghiscoding

## [9.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.10.0...v9.11.0) (2025-11-24)

### Features

* add `useArrowToSlide` to Slider Editor ([#2238](https://github.com/ghiscoding/slickgrid-universal/issues/2238)) ([a11678b](https://github.com/ghiscoding/slickgrid-universal/commit/a11678be4869edac9b6eaf923280a361f82e7415)) - by @ghiscoding
* add new `autoEditByKeypress` to open editor by typing a char, fix [#2185](https://github.com/ghiscoding/slickgrid-universal/issues/2185) ([#2236](https://github.com/ghiscoding/slickgrid-universal/issues/2236)) ([7e3b6e3](https://github.com/ghiscoding/slickgrid-universal/commit/7e3b6e35eed15bd37dc7d14d71f4b42bc82084dd)) - by @ghiscoding
* add new Cell/Row override to Hybrid Selection Model ([#2229](https://github.com/ghiscoding/slickgrid-universal/issues/2229)) ([1471ebb](https://github.com/ghiscoding/slickgrid-universal/commit/1471ebb361bd2d302db7c1cc5e4f14cd06ce6f0c)) - by @ghiscoding
* **angular:** add all event Types to support Strict Templates ([#2243](https://github.com/ghiscoding/slickgrid-universal/issues/2243)) ([3330525](https://github.com/ghiscoding/slickgrid-universal/commit/3330525611989228d4a5fbef8b0f410ccbf45690)) - by @ghiscoding

### Bug Fixes

* add full event Types to Slickgrid-React/Vue ([4766128](https://github.com/ghiscoding/slickgrid-universal/commit/476612899f73f699531b6eef421e9fd055de2380)) - by @ghiscoding
* add missing .js extension which could fail in WebPack ([6a13020](https://github.com/ghiscoding/slickgrid-universal/commit/6a13020fe5f6e89c718ceca6a7560c0f40c488d4)) - by @ghiscoding
* Calendar picker focus should be on selected date/month when opening ([#2239](https://github.com/ghiscoding/slickgrid-universal/issues/2239)) ([fde21b1](https://github.com/ghiscoding/slickgrid-universal/commit/fde21b19def14d6814ed6e26ab185d9f9aa37d18)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2225](https://github.com/ghiscoding/slickgrid-universal/issues/2225)) ([095de1b](https://github.com/ghiscoding/slickgrid-universal/commit/095de1beeb9f906b0dcddf4819dfeb64bdae68d3)) - by @renovate-bot
* **editors:** clicking outside multiple select (body) call onCellChanged ([#2234](https://github.com/ghiscoding/slickgrid-universal/issues/2234)) ([deb2a13](https://github.com/ghiscoding/slickgrid-universal/commit/deb2a137a19b47aaa851744d4ee418240b3a8a1e)) - by @ghiscoding
* formatting blank date with Tempo shouldn't throw ([#2224](https://github.com/ghiscoding/slickgrid-universal/issues/2224)) ([284121c](https://github.com/ghiscoding/slickgrid-universal/commit/284121cbc7821fff047a98455113690692fb31ca)) - by @ghiscoding
* only show Cell Selection drag handle w/using mixed/cell selection ([#2242](https://github.com/ghiscoding/slickgrid-universal/issues/2242)) ([8a709e7](https://github.com/ghiscoding/slickgrid-universal/commit/8a709e7624a9339951a30fb70ca7d2a4e7aef713)) - by @ghiscoding
* text selection in grid cells ([#2231](https://github.com/ghiscoding/slickgrid-universal/issues/2231)) ([8794deb](https://github.com/ghiscoding/slickgrid-universal/commit/8794deb898cc876cd6a39a1aaefb91079eaefb0e)) - by @ghiscoding
* unable to drag row when the cell formatter renders html elements ([#2240](https://github.com/ghiscoding/slickgrid-universal/issues/2240)) ([36e9579](https://github.com/ghiscoding/slickgrid-universal/commit/36e9579e0978ec403074e48c64d4d00cc3cbaeef)) - by @ghiscoding

## [9.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.9.0...v9.10.0) (2025-11-04)

### Features

* add Grid Menu `autoResizeColumns` to disable resize w/closing menu ([#2216](https://github.com/ghiscoding/slickgrid-universal/issues/2216)) ([8eab765](https://github.com/ghiscoding/slickgrid-universal/commit/8eab7654b7f918f6ee9255b9dcb773e885ab4732)) - by @ghiscoding
* Drag-Fill capability and Hybrid SelectionModel plugin ([#2162](https://github.com/ghiscoding/slickgrid-universal/issues/2162)) ([bb8fb3e](https://github.com/ghiscoding/slickgrid-universal/commit/bb8fb3ee83210755b36713764972c02ad658c12c)) - by @ghiscoding
* remove multiple cellCssStyles using predicate ([#2192](https://github.com/ghiscoding/slickgrid-universal/issues/2192)) ([e826ebd](https://github.com/ghiscoding/slickgrid-universal/commit/e826ebdf6afbbe7d3f111f76fee8b39970e795c2)) - by @zewa666

### Bug Fixes

* add correct offset height/width margins ([#2208](https://github.com/ghiscoding/slickgrid-universal/issues/2208)) ([4e78410](https://github.com/ghiscoding/slickgrid-universal/commit/4e7841034572ac81cb90273d00c484f7ec98c84b)) - by @ghiscoding
* calculate grid's width using window.innerWidth only when parent-container autoresize is not enabled ([#2210](https://github.com/ghiscoding/slickgrid-universal/issues/2210)) ([345230f](https://github.com/ghiscoding/slickgrid-universal/commit/345230fce08450b12f4b080cf5413cef14717f18)) - by @carlosdelros
* column cannot be resized when column not orderable ([ef1ea2e](https://github.com/ghiscoding/slickgrid-universal/commit/ef1ea2e3387febd48dfd3a5ff9d3d556ffff26b2)) - by @ghiscoding
* column cannot be resized when column not orderable ([#2213](https://github.com/ghiscoding/slickgrid-universal/issues/2213)) ([f27fc41](https://github.com/ghiscoding/slickgrid-universal/commit/f27fc419220212db2a7c082e14e914ca677ac4d6)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2182](https://github.com/ghiscoding/slickgrid-universal/issues/2182)) ([52525e7](https://github.com/ghiscoding/slickgrid-universal/commit/52525e781538c3bed6857f6b791b26cb43240d19)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2187](https://github.com/ghiscoding/slickgrid-universal/issues/2187)) ([cc7d86f](https://github.com/ghiscoding/slickgrid-universal/commit/cc7d86f96de613355f32fd987f6e4fccee96c549)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2218](https://github.com/ghiscoding/slickgrid-universal/issues/2218)) ([da0dfe3](https://github.com/ghiscoding/slickgrid-universal/commit/da0dfe37ccfabc3ac7d13c25e8615c0674363358)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2221](https://github.com/ghiscoding/slickgrid-universal/issues/2221)) ([e9ed934](https://github.com/ghiscoding/slickgrid-universal/commit/e9ed93490303f5eaa85cf05402e26ef7b9ae60d8)) - by @renovate-bot
* **deps:** update dependency react-i18next to v16 ([#2175](https://github.com/ghiscoding/slickgrid-universal/issues/2175)) ([bf03c42](https://github.com/ghiscoding/slickgrid-universal/commit/bf03c4278cd7c35b8dcd7c6335d900493d24c464)) - by @ghiscoding
* hide column shouldn't cause header/data misalignments ([#2215](https://github.com/ghiscoding/slickgrid-universal/issues/2215)) ([ccd59d0](https://github.com/ghiscoding/slickgrid-universal/commit/ccd59d013f366f1c324642e4a7f1e83e7e00823f)) - by @ghiscoding
* Pre-edit Click mode (PreClick) should work with Checkbox Editor ([#2211](https://github.com/ghiscoding/slickgrid-universal/issues/2211)) ([54e62a4](https://github.com/ghiscoding/slickgrid-universal/commit/54e62a40de355edac0870a7fed1a36cadf110f04)) - by @ghiscoding
* **react:** remove unnecessary dep `regenerator-runtime`, fixes [#2200](https://github.com/ghiscoding/slickgrid-universal/issues/2200) ([#2202](https://github.com/ghiscoding/slickgrid-universal/issues/2202)) ([e775108](https://github.com/ghiscoding/slickgrid-universal/commit/e7751084aa33cc5f6bb331676d580efeeac9dd51)) - by @ghiscoding
* removing left column from picker w/only 1 col on right should be ok ([#2171](https://github.com/ghiscoding/slickgrid-universal/issues/2171)) ([6469ea3](https://github.com/ghiscoding/slickgrid-universal/commit/6469ea38aea13a0e36b7cb5730dea678fc2b2f7b)) - by @ghiscoding
* toggling Row Detail under a Group should become out of viewport ([#2170](https://github.com/ghiscoding/slickgrid-universal/issues/2170)) ([d14f057](https://github.com/ghiscoding/slickgrid-universal/commit/d14f057c358b5fdf34252e83067c2747d57ce826)) - by @ghiscoding
* **utils:** htmlDecode should decodes all multi-layered HTML entities ([#2204](https://github.com/ghiscoding/slickgrid-universal/issues/2204)) ([94e90b4](https://github.com/ghiscoding/slickgrid-universal/commit/94e90b42d9f05904acacdc7f7060c1cb7225e41c)) - by @ghiscoding

## [9.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.8.0...v9.9.0) (2025-09-20)

### Features

* add `htmlDecode` (true) to ExcelExportOption to HTML Decode data ([#2148](https://github.com/ghiscoding/slickgrid-universal/issues/2148)) ([0d6d10c](https://github.com/ghiscoding/slickgrid-universal/commit/0d6d10cd47f902e3047691fb76c6fee60d01568a)) - by @ghiscoding
* add second css property to RangeDecorator plugin ([#2133](https://github.com/ghiscoding/slickgrid-universal/issues/2133)) ([c7bfc16](https://github.com/ghiscoding/slickgrid-universal/commit/c7bfc16e549eed6c0862c45e9eda0468f85d3c79)) - by @ghiscoding

### Bug Fixes

* add missing grid option to `skipFreezeColumnValidation` ([#2147](https://github.com/ghiscoding/slickgrid-universal/issues/2147)) ([890a76c](https://github.com/ghiscoding/slickgrid-universal/commit/890a76cd2117ea8f8ad74de83e6d80f1421b1509)) - by @ghiscoding
* column header reorder should keep scroll position even frozen grid ([#2156](https://github.com/ghiscoding/slickgrid-universal/issues/2156)) ([d0464b0](https://github.com/ghiscoding/slickgrid-universal/commit/d0464b022c44d315a5b0093613c8d908e67a62f7)) - by @ghiscoding
* Compound Input Operator w/o SearchVal shouldn't start filtering ([#2164](https://github.com/ghiscoding/slickgrid-universal/issues/2164)) ([dd921de](https://github.com/ghiscoding/slickgrid-universal/commit/dd921de74a0e42dc69032b0e7022b9893fa2c77e)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2126](https://github.com/ghiscoding/slickgrid-universal/issues/2126)) ([3654051](https://github.com/ghiscoding/slickgrid-universal/commit/3654051fafe91e52e7943d836000f72f8d075c91)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2151](https://github.com/ghiscoding/slickgrid-universal/issues/2151)) ([36e1b83](https://github.com/ghiscoding/slickgrid-universal/commit/36e1b834aa1c44682f314cea93205dc5b388f1a2)) - by @renovate-bot
* LongText Editors should always show and also show gray w/disabled ([#2141](https://github.com/ghiscoding/slickgrid-universal/issues/2141)) ([7057911](https://github.com/ghiscoding/slickgrid-universal/commit/705791169d0e08c83f7af83bb4c94e01a428b3b0)) - by @ghiscoding
* make Row Detail plugin work with Grouping ([#2165](https://github.com/ghiscoding/slickgrid-universal/issues/2165)) ([af51395](https://github.com/ghiscoding/slickgrid-universal/commit/af51395d3c73fab7afdcfc2abe0282847b442f71)) - by @ghiscoding
* never hide `Editors.longText` in Composite Editor modal ([#2144](https://github.com/ghiscoding/slickgrid-universal/issues/2144)) ([43f0318](https://github.com/ghiscoding/slickgrid-universal/commit/43f0318da45de9d96e8ef3bc43749c1b12d0d460)) - by @ghiscoding
* never hide Editors.longText in Composite Editor modal ([9a31cf3](https://github.com/ghiscoding/slickgrid-universal/commit/9a31cf39acfa57239cbfeeb70edd042a1d3c63e0)) - by @ghiscoding
* rollback to previous column freeze when new freeze index is invalid ([#2130](https://github.com/ghiscoding/slickgrid-universal/issues/2130)) ([1af82fc](https://github.com/ghiscoding/slickgrid-universal/commit/1af82fcac662852b4acf5f13195ad07bb08cb579)) - by @ghiscoding
* Salesforce resize should only recalc when tab or window changed ([#2157](https://github.com/ghiscoding/slickgrid-universal/issues/2157)) ([e584b44](https://github.com/ghiscoding/slickgrid-universal/commit/e584b449204a4c5c50da63d00b286d2a28e8a30b)) - by @ghiscoding
* Salesforce resize should only recalc when window size changed ([#2155](https://github.com/ghiscoding/slickgrid-universal/issues/2155)) ([008e52b](https://github.com/ghiscoding/slickgrid-universal/commit/008e52bca3ee137d4c796ab5ac73da5bc0b426b3)) - by @ghiscoding
* show an alert to user when trying to freeze wider than viewport ([#2129](https://github.com/ghiscoding/slickgrid-universal/issues/2129)) ([077168a](https://github.com/ghiscoding/slickgrid-universal/commit/077168a6ee4ac1cc673dcaa5db662305a1520ed5)) - by @ghiscoding
* validate allowed frozen column only when setting grid options ([#2139](https://github.com/ghiscoding/slickgrid-universal/issues/2139)) ([9d74f01](https://github.com/ghiscoding/slickgrid-universal/commit/9d74f0146cc0dbbea549d11a25325edb38fc40fb)) - by @ghiscoding
* validate allowed frozen column or alert when setting option ([#2145](https://github.com/ghiscoding/slickgrid-universal/issues/2145)) ([f550a99](https://github.com/ghiscoding/slickgrid-universal/commit/f550a99a40a5453c3c9a18e159720a1f6db6fb60)) - by @ghiscoding
* validate to always have 1 or more column on right freeze section ([#2154](https://github.com/ghiscoding/slickgrid-universal/issues/2154)) ([cacfb70](https://github.com/ghiscoding/slickgrid-universal/commit/cacfb704adbc16844ba9ce5564f0a4354054a749)) - by @ghiscoding
* **vue:** Row Detail in Vue shouldn't re-render same html twice ([#2166](https://github.com/ghiscoding/slickgrid-universal/issues/2166)) ([94a51c7](https://github.com/ghiscoding/slickgrid-universal/commit/94a51c7c94f3e17c9ae70bf945da2f716c515568)) - by @ghiscoding

## [9.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.7.0...v9.8.0) (2025-08-23)

### Features

* use new Excel Export Streaming API ([#2110](https://github.com/ghiscoding/slickgrid-universal/issues/2110)) ([c05d400](https://github.com/ghiscoding/slickgrid-universal/commit/c05d4004f06e9eab61f56e4b845a9286f1472090)) - by @ghiscoding

### Bug Fixes

* changing preset views with hidden cols should render properly ([#2119](https://github.com/ghiscoding/slickgrid-universal/issues/2119)) ([a2a7653](https://github.com/ghiscoding/slickgrid-universal/commit/a2a7653ea3d9ad03459f9a469149d0de045dffc8)) - by @ghiscoding
* column freeze + reorder same order could cause columns misalignment ([#2118](https://github.com/ghiscoding/slickgrid-universal/issues/2118)) ([4c101e3](https://github.com/ghiscoding/slickgrid-universal/commit/4c101e3d9f83b230abaf2d335a515e2c32ab283b)) - by @ghiscoding
* delayed data with Pagination not showing, regressed in [#1363](https://github.com/ghiscoding/slickgrid-universal/issues/1363) ([#2104](https://github.com/ghiscoding/slickgrid-universal/issues/2104)) ([307a078](https://github.com/ghiscoding/slickgrid-universal/commit/307a0784995b3a3bcaa5869e687d311a7fae5fd9)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2108](https://github.com/ghiscoding/slickgrid-universal/issues/2108)) ([816e329](https://github.com/ghiscoding/slickgrid-universal/commit/816e329cda60c637fccac3e17707669559a8177b)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2122](https://github.com/ghiscoding/slickgrid-universal/issues/2122)) ([fe0a878](https://github.com/ghiscoding/slickgrid-universal/commit/fe0a8788ab8942edd19f33751baa952b22fa8154)) - by @renovate-bot
* hiding a column, freezing another column should keep freeze index ([#2114](https://github.com/ghiscoding/slickgrid-universal/issues/2114)) ([424a86b](https://github.com/ghiscoding/slickgrid-universal/commit/424a86b4677d6b66e622161693c5b151acb67f80)) - by @ghiscoding
* the Editors.longText wasn't always visible depending on scroll position ([#2113](https://github.com/ghiscoding/slickgrid-universal/issues/2113)) ([afa9073](https://github.com/ghiscoding/slickgrid-universal/commit/afa9073e8bb7b9077d0b403d49a35590b255ba72)) - by @ghiscoding

## [9.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.6.1...v9.7.0) (2025-08-12)

### Features

* add Grouping to Grid State ([#2101](https://github.com/ghiscoding/slickgrid-universal/issues/2101)) ([df23257](https://github.com/ghiscoding/slickgrid-universal/commit/df23257d8435fa4f14a5bfec732fe00ad11a0606)) - by @ghiscoding
* add Tree Data Lazy Loading option ([#2090](https://github.com/ghiscoding/slickgrid-universal/issues/2090)) ([ae7bde8](https://github.com/ghiscoding/slickgrid-universal/commit/ae7bde8b6827fdb07839222cd97d8bcc33c77d49)) - by @ghiscoding

### Bug Fixes

* `initiallyCollapsed` should work with hierarchical tree dataset ([#2083](https://github.com/ghiscoding/slickgrid-universal/issues/2083)) ([e676246](https://github.com/ghiscoding/slickgrid-universal/commit/e676246d0f1305eb17b9ba6818cd81783eab8cce)) - by @ghiscoding
* deprecate `mdi-...px` (icon size) and `text-color-...` ([#2089](https://github.com/ghiscoding/slickgrid-universal/issues/2089)) ([3b24a18](https://github.com/ghiscoding/slickgrid-universal/commit/3b24a187503dfb0b71b3adf3faa9a4622bf2b962)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2102](https://github.com/ghiscoding/slickgrid-universal/issues/2102)) ([6c7559c](https://github.com/ghiscoding/slickgrid-universal/commit/6c7559c60889596d8a028d517cba2e73d773073e)) - by @renovate-bot
* htmlDecode should be able to decode everything (entities/tags) ([#2100](https://github.com/ghiscoding/slickgrid-universal/issues/2100)) ([f6763e3](https://github.com/ghiscoding/slickgrid-universal/commit/f6763e3e64a2a3593c8a048bb1bd3f7d46e8c081)) - by @ghiscoding
* htmlDecode should work with number entities `é` is `&[#233](https://github.com/ghiscoding/slickgrid-universal/issues/233);` ([#2086](https://github.com/ghiscoding/slickgrid-universal/issues/2086)) ([757c327](https://github.com/ghiscoding/slickgrid-universal/commit/757c3270975582b2679590fad0c79b417f4b07d3)) - by @ghiscoding
* regression with copy to clipboard with native API ([#2088](https://github.com/ghiscoding/slickgrid-universal/issues/2088)) ([0871e97](https://github.com/ghiscoding/slickgrid-universal/commit/0871e9796274e7c388faa7b378e8cccbb3baf0a4)) - by @ghiscoding
* slider sliding fixes ([4e93f3b](https://github.com/ghiscoding/slickgrid-universal/commit/4e93f3b39866cecb4ba1a3d8f8290c21d1a7bac9)) - by @ghiscoding
* **styling:** icon with mdi-flip-h (or v) should work with mdi-spin ([f1d3aa1](https://github.com/ghiscoding/slickgrid-universal/commit/f1d3aa1979900644a97679e96792ec03a588de3f)) - by @ghiscoding

### Performance Improvements

* improve expand/collapse all tree data items ([#2098](https://github.com/ghiscoding/slickgrid-universal/issues/2098)) ([45c6ead](https://github.com/ghiscoding/slickgrid-universal/commit/45c6ead12b1bc638c10f14134ff1d268d480df75)) - by @ghiscoding
* remove any IE specific code ([#2082](https://github.com/ghiscoding/slickgrid-universal/issues/2082)) ([df942aa](https://github.com/ghiscoding/slickgrid-universal/commit/df942aad51c4ea8dacbe805242cd90d11aade3fe)) - by @ghiscoding

## [9.6.1](https://github.com/ghiscoding/slickgrid-universal/compare/v9.6.0...v9.6.1) (2025-07-27)

### Bug Fixes

* add missing "Unfreeze Columns" translations ([477e2c7](https://github.com/ghiscoding/slickgrid-universal/commit/477e2c7f1a9c248a46a69754eeba9f6b2aa1a2ff)) - by @ghiscoding

## [9.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.5.0...v9.6.0) (2025-07-27)

### Features

* add columnSort function as an option to ColumnPicker/GridMenu interfaces ([#2066](https://github.com/ghiscoding/slickgrid-universal/issues/2066)) ([5443113](https://github.com/ghiscoding/slickgrid-universal/commit/5443113803b7ed37778641d65d686ac33737c247)) - by @mcallegario
* **formatters:** add buit-in `Formatters.htmlDecode` ([#2063](https://github.com/ghiscoding/slickgrid-universal/issues/2063)) ([799fb88](https://github.com/ghiscoding/slickgrid-universal/commit/799fb88949e35d1fbfd168ba5c4235c17645c589)) - by @ghiscoding

### Bug Fixes

* add min/max width on RowMove icon for a constant width ([#2067](https://github.com/ghiscoding/slickgrid-universal/issues/2067)) ([401ebed](https://github.com/ghiscoding/slickgrid-universal/commit/401ebedcda5c9cc38740863985b0c72dfab49f64)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2069](https://github.com/ghiscoding/slickgrid-universal/issues/2069)) ([f23a2e1](https://github.com/ghiscoding/slickgrid-universal/commit/f23a2e17b8d31b4ed10416f49bc5b12b13bf449d)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#2072](https://github.com/ghiscoding/slickgrid-universal/issues/2072)) ([5c11fb9](https://github.com/ghiscoding/slickgrid-universal/commit/5c11fb9bea0dfcc4c2b9d04de4238aeb69f2e2c7)) - by @renovate-bot
* remove any extra margins on filters added by external UI frameworks ([ca941fd](https://github.com/ghiscoding/slickgrid-universal/commit/ca941fdb95eb578a93ce9605e993070e741e6e1f)) - by @ghiscoding
* **styling:** a few more styling fixes for light/dark themes ([#2073](https://github.com/ghiscoding/slickgrid-universal/issues/2073)) ([bd5892f](https://github.com/ghiscoding/slickgrid-universal/commit/bd5892f4a3d19d743f4913224b4b03a5b45f2965)) - by @ghiscoding
* **styling:** Dark Mode add bg-color to input checkbox Composite Modal ([64baa1d](https://github.com/ghiscoding/slickgrid-universal/commit/64baa1d61885893a7f20cf28d12d572db548097f)) - by @ghiscoding
* **styling:** Dark Mode missing focus border styling ([a0323b3](https://github.com/ghiscoding/slickgrid-universal/commit/a0323b3838f79bfbfb5329da5827e6f54468add9)) - by @ghiscoding

### Performance Improvements

* reconcile multiple `repositionMenu()` into single fn for all menus ([#2071](https://github.com/ghiscoding/slickgrid-universal/issues/2071)) ([39a2539](https://github.com/ghiscoding/slickgrid-universal/commit/39a25394e3b663a73373fa0dff04ca1167fa9905)) - by @ghiscoding

## [9.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.4.0...v9.5.0) (2025-07-19)

### Features

* add unfreeze command to HeaderMenu, toggle command after calling ([#2058](https://github.com/ghiscoding/slickgrid-universal/issues/2058)) ([eb7cdd4](https://github.com/ghiscoding/slickgrid-universal/commit/eb7cdd40717a3e09d5d3961c54ab360c48c2d65b)) - by @ghiscoding

### Bug Fixes

* auto-scroll outside the viewport should stop Row Move dragging ([#2053](https://github.com/ghiscoding/slickgrid-universal/issues/2053)) ([9ed10f7](https://github.com/ghiscoding/slickgrid-universal/commit/9ed10f7da0b111d54e82bf2e0284966bba16c886)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2060](https://github.com/ghiscoding/slickgrid-universal/issues/2060)) ([cb39ab2](https://github.com/ghiscoding/slickgrid-universal/commit/cb39ab2dbb9e2203f1c1d6615566b7922eb4aa3b)) - by @renovate-bot
* followup of PR [#2048](https://github.com/ghiscoding/slickgrid-universal/issues/2048) ms-select width/position/styling, fixes [#2044](https://github.com/ghiscoding/slickgrid-universal/issues/2044) ([#2057](https://github.com/ghiscoding/slickgrid-universal/issues/2057)) ([a2bc760](https://github.com/ghiscoding/slickgrid-universal/commit/a2bc760b6b6e11e80e9df34692dc537f65a931c5)) - by @ghiscoding
* partial revert of PR [#1516](https://github.com/ghiscoding/slickgrid-universal/issues/1516) custom deepCopy() for array in SF/LWC ([#2056](https://github.com/ghiscoding/slickgrid-universal/issues/2056)) ([3703b31](https://github.com/ghiscoding/slickgrid-universal/commit/3703b314fb0dc396eacbee08dc660a2879fd0ceb)) - by @ghiscoding
* update Vanilla-Calendar version & drop local pnpm patch ([#2055](https://github.com/ghiscoding/slickgrid-universal/issues/2055)) ([e23f52d](https://github.com/ghiscoding/slickgrid-universal/commit/e23f52db3f4f60b4d44f141db8de89cfe5493104)) - by @ghiscoding

## [9.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.3.0...v9.4.0) (2025-07-12)

### Features

* **deps:** update to latest Aurelia 2 Beta.25 ([#2046](https://github.com/ghiscoding/slickgrid-universal/issues/2046)) ([d07dd73](https://github.com/ghiscoding/slickgrid-universal/commit/d07dd73d402d7d0c4f85bbd9ec793519c6d704e2)) - by @ghiscoding

### Bug Fixes

* **editor:** change console error to a console warning ([#2045](https://github.com/ghiscoding/slickgrid-universal/issues/2045)) ([8a40d3d](https://github.com/ghiscoding/slickgrid-universal/commit/8a40d3dd7d1ad35f104c3deefb6988086884a774)) - by @ghiscoding
* **editor:** ms-select drop, full width in composite editor, fixes [#2044](https://github.com/ghiscoding/slickgrid-universal/issues/2044) ([#2048](https://github.com/ghiscoding/slickgrid-universal/issues/2048)) ([a20f52c](https://github.com/ghiscoding/slickgrid-universal/commit/a20f52c4af3b03931fb907031412e4319bb393dd)) - by @ghiscoding

## [9.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.2.0...v9.3.0) (2025-07-05)

### Features

* add `commandLabels` to ContextMenu & HeaderMenu ([#2035](https://github.com/ghiscoding/slickgrid-universal/issues/2035)) ([b8f7612](https://github.com/ghiscoding/slickgrid-universal/commit/b8f76122f5ab2e3c9d0453beed9b3efbffe18811)) - by @ghiscoding

### Bug Fixes

* avoid using SF unsupported `document.elementFromPoint()` ([#2020](https://github.com/ghiscoding/slickgrid-universal/issues/2020)) ([3e00bc1](https://github.com/ghiscoding/slickgrid-universal/commit/3e00bc12351003632726ab6a45768214285af264)) - by @ghiscoding
* **core:** stopPropagation to avoid browser scrolling, fixes [#2034](https://github.com/ghiscoding/slickgrid-universal/issues/2034) ([#2037](https://github.com/ghiscoding/slickgrid-universal/issues/2037)) ([ca3b86c](https://github.com/ghiscoding/slickgrid-universal/commit/ca3b86cb84727e80480a17ad69dc412526a7472d)) - by @ghiscoding
* custom command/column & menu titles should work, fixes [#2023](https://github.com/ghiscoding/slickgrid-universal/issues/2023) ([#2031](https://github.com/ghiscoding/slickgrid-universal/issues/2031)) ([417d6b8](https://github.com/ghiscoding/slickgrid-universal/commit/417d6b8aed0e78d877f1c79ed62b2a6eaa00e579)) - by @ghiscoding
* **deps:** add missing min Node version via engine field ([411c29a](https://github.com/ghiscoding/slickgrid-universal/commit/411c29a55d422c47825656f32a9392b153ffa96e)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#2042](https://github.com/ghiscoding/slickgrid-universal/issues/2042)) ([7f183a8](https://github.com/ghiscoding/slickgrid-universal/commit/7f183a897789623b3568d6a3506e14141022d22a)) - by @renovate-bot
* fallback to `setTimeout` when `queueMicrotask` fails in SF ([#2017](https://github.com/ghiscoding/slickgrid-universal/issues/2017)) ([5be3542](https://github.com/ghiscoding/slickgrid-universal/commit/5be354279de14c3840cd1264b239c9cd88bec79f)) - by @ghiscoding
* **filter:** input filter empty values & save GridState/Preset ([#2041](https://github.com/ghiscoding/slickgrid-universal/issues/2041)) ([8c77f27](https://github.com/ghiscoding/slickgrid-universal/commit/8c77f27f8c60066173f43ef7a170b75e4393ebe2)) - by @ghiscoding
* **filter:** input filter should only accept & use inline operator ([#2040](https://github.com/ghiscoding/slickgrid-universal/issues/2040)) ([a52e37c](https://github.com/ghiscoding/slickgrid-universal/commit/a52e37c37a2ae0928607848b6bcca9dd8037599d)) - by @ghiscoding
* **filters:** Grid Presets text filter should load operator w/empty val ([#2016](https://github.com/ghiscoding/slickgrid-universal/issues/2016)) ([3fd9f20](https://github.com/ghiscoding/slickgrid-universal/commit/3fd9f20ca78754ec724df25e604d66d013ca955c)) - by @ghiscoding
* **filters:** Grid State/Presets text filter w/operator+empty value ([#2012](https://github.com/ghiscoding/slickgrid-universal/issues/2012)) ([6af9737](https://github.com/ghiscoding/slickgrid-universal/commit/6af97370e6feae65d7efb5767df5a3f549673a9d)) - by @ghiscoding
* make sure Row Detail item exists before trying to access it ([#2026](https://github.com/ghiscoding/slickgrid-universal/issues/2026)) ([150757d](https://github.com/ghiscoding/slickgrid-universal/commit/150757d1bd07ef4843a7803af16015ddb061c9cb)) - by @carlosdelros
* only toggle title and data-slick-tooltip if value is defined ([#2029](https://github.com/ghiscoding/slickgrid-universal/issues/2029)) ([2960a1e](https://github.com/ghiscoding/slickgrid-universal/commit/2960a1eb98e113916aa627814c75dcd21b7f60b4)), closes [#2028](https://github.com/ghiscoding/slickgrid-universal/issues/2028) [#2028](https://github.com/ghiscoding/slickgrid-universal/issues/2028) - by @zewa666
* patch Vanilla-Calendar to open w/displayDateMin ([#2030](https://github.com/ghiscoding/slickgrid-universal/issues/2030)) ([95cf8b3](https://github.com/ghiscoding/slickgrid-universal/commit/95cf8b39157496eb92089885233e2a9b566973f0)) - by @ghiscoding
* **pubsub:** event naming convention incorrect in Salesforce ([#2027](https://github.com/ghiscoding/slickgrid-universal/issues/2027)) ([a355893](https://github.com/ghiscoding/slickgrid-universal/commit/a3558937ec7a986887767038589d2d079b9d1914)) - by @ghiscoding
* repatch vanilla calendar picker since it might have selected dates ([b842c52](https://github.com/ghiscoding/slickgrid-universal/commit/b842c52bf1340eda843b158834b0f2f6055308a9)), closes [#2030](https://github.com/ghiscoding/slickgrid-universal/issues/2030) - by @ghiscoding
* repatch vanilla calendar picker since it might have selected dates ([7af57cd](https://github.com/ghiscoding/slickgrid-universal/commit/7af57cd8c902c82f7ee5469266e80f8d8dfea21a)), closes [#2030](https://github.com/ghiscoding/slickgrid-universal/issues/2030) - by @ghiscoding
* use custom clipboard override when native API unsupported in SF ([#2032](https://github.com/ghiscoding/slickgrid-universal/issues/2032)) ([db513d0](https://github.com/ghiscoding/slickgrid-universal/commit/db513d0c33ea266b2751f90647ebaae5196efb6b)) - by @ghiscoding

## [9.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.1.0...v9.2.0) (2025-06-14)

### Features

* **core:** add slick group totals formatter font weight style variable ([#2001](https://github.com/ghiscoding/slickgrid-universal/issues/2001)) ([3b33891](https://github.com/ghiscoding/slickgrid-universal/commit/3b338913992d0332cb20d4bd9088dd9490957679)) - by @anton-gustafsson

### Bug Fixes

* **core:** the `editActiveCell()` first `editor` arg should be optional ([#1997](https://github.com/ghiscoding/slickgrid-universal/issues/1997)) ([25f340f](https://github.com/ghiscoding/slickgrid-universal/commit/25f340fafae2b504a5e323e4c854a80f997c782c)) - by @ghiscoding
* **deps:** update react and vuejs dependencies ([#2007](https://github.com/ghiscoding/slickgrid-universal/issues/2007)) ([d5aae1c](https://github.com/ghiscoding/slickgrid-universal/commit/d5aae1c520ade1ea22a05ec951df6b98c5f62922)) - by @renovate-bot
* **editors:** ms-select should close on Tab and focus on next edit cell ([#2004](https://github.com/ghiscoding/slickgrid-universal/issues/2004)) ([a6c89d6](https://github.com/ghiscoding/slickgrid-universal/commit/a6c89d62b54490cee42a812174138eed79ce1384)) - by @ghiscoding

## [9.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.3...v9.1.0) (2025-05-31)

### Features

* Composite Editor should support cell selection ([#1990](https://github.com/ghiscoding/slickgrid-universal/issues/1990)) ([0a7ab6e](https://github.com/ghiscoding/slickgrid-universal/commit/0a7ab6e3b59176a3d4a6af67bdca8c31b681aad3)), closes [#1987](https://github.com/ghiscoding/slickgrid-universal/issues/1987) - by @wscherphof

### Bug Fixes

* **angular:** Angular-Slickgrid npm publish should replace workspace: ([b216c26](https://github.com/ghiscoding/slickgrid-universal/commit/b216c2690d9d8f7818a477d238c5b8250ef7692a)) - by @ghiscoding
* **angular:** Angular-Slickgrid should use latest bumped version ([f76a615](https://github.com/ghiscoding/slickgrid-universal/commit/f76a6157cee18591ae079d8356561fecac37668c)) - by @ghiscoding
* **aurelia:** upgrade to Aurelia 2 Beta 24 ([#1985](https://github.com/ghiscoding/slickgrid-universal/issues/1985)) ([4b560e3](https://github.com/ghiscoding/slickgrid-universal/commit/4b560e3585dc67c9adfec8566bc69f7043401d8f)) - by @ghiscoding
* **deps:** update react and vuejs dependencies ([#1989](https://github.com/ghiscoding/slickgrid-universal/issues/1989)) ([a74c8b0](https://github.com/ghiscoding/slickgrid-universal/commit/a74c8b0db48fa13d52c5f47f5ef10d5d90915cf8)) - by @renovate-bot

## [9.0.3](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.3...v9.0.3) (2025-05-16)

### Bug Fixes

* **angular:** Angular-Slickgrid npm publish should replace workspace: ([b216c26](https://github.com/ghiscoding/slickgrid-universal/commit/b216c2690d9d8f7818a477d238c5b8250ef7692a)) - by @ghiscoding
* **angular:** Angular-Slickgrid npm publish should replace workspace: ([66dc808](https://github.com/ghiscoding/slickgrid-universal/commit/66dc80807ff90352c9f60aad2218bc5b16dd228a)) - by @ghiscoding
* **angular:** replace workspace version before release ([0108ede](https://github.com/ghiscoding/slickgrid-universal/commit/0108ede43733f1ff61b3cf058291edd1958ed201)) - by @ghiscoding

## [9.0.2](https://github.com/ghiscoding/slickgrid-universal/compare/v9.0.0...v9.0.2) (2025-05-16)

### Bug Fixes

* Chromium patch to avoid showing scrollbar too early ([#1978](https://github.com/ghiscoding/slickgrid-universal/issues/1978)) ([0744e75](https://github.com/ghiscoding/slickgrid-universal/commit/0744e750fd911dfbf56124d81e49600826717ab0)) - by @ghiscoding
* **core:** rollback slickgrid width UI change & drop `::ms` styling ([#1977](https://github.com/ghiscoding/slickgrid-universal/issues/1977)) ([32da143](https://github.com/ghiscoding/slickgrid-universal/commit/32da14367b748cd825640c91b26e8d8f08082799)) - by @ghiscoding
* **core:** small UI regression causing column width to be smaller ([#1973](https://github.com/ghiscoding/slickgrid-universal/issues/1973)) ([8bf8c3e](https://github.com/ghiscoding/slickgrid-universal/commit/8bf8c3e524d168f4a1faa22e6ac9ac713620a344)), closes [#1961](https://github.com/ghiscoding/slickgrid-universal/issues/1961) - by @ghiscoding

## [9.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.14.0...v9.0.0) (2025-05-10)

> [!NOTE]
> ### Please visit the [v9.0.0](https://github.com/ghiscoding/slickgrid-universal/releases/tag/v9.0.0) GitHub release for more details about the migration.

### ⚠ BREAKING CHANGES

* remove Arrow pointer from Custom Tooltip (#1964)
* prepare next major release v9.0 (#1947)

### Features

* prepare next major release v9.0 ([#1947](https://github.com/ghiscoding/slickgrid-universal/issues/1947)) ([0bbc398](https://github.com/ghiscoding/slickgrid-universal/commit/0bbc39803c6956f74f6a6b46dc39eb3a97ec84a5)) - by @ghiscoding

### Bug Fixes

* autoHeight should add preHeader height when enabled ([#1960](https://github.com/ghiscoding/slickgrid-universal/issues/1960)) ([cbe2f32](https://github.com/ghiscoding/slickgrid-universal/commit/cbe2f32d3476e29285603698ab697bc61e98505e)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1952](https://github.com/ghiscoding/slickgrid-universal/issues/1952)) ([65b89aa](https://github.com/ghiscoding/slickgrid-universal/commit/65b89aa80f20131b43f1d1d64e6272b9bc1d3038)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1967](https://github.com/ghiscoding/slickgrid-universal/issues/1967)) ([42d8cb1](https://github.com/ghiscoding/slickgrid-universal/commit/42d8cb127701045976d9feba0269e95809e295d7)) - by @renovate-bot
* incorrect grid container box size calculation border not showing ([#1961](https://github.com/ghiscoding/slickgrid-universal/issues/1961)) ([237ae51](https://github.com/ghiscoding/slickgrid-universal/commit/237ae51cbf406c3dd93078cd44f98f3f35d4bd58)) - by @ghiscoding
* remove Arrow pointer from Custom Tooltip ([#1964](https://github.com/ghiscoding/slickgrid-universal/issues/1964)) ([018169d](https://github.com/ghiscoding/slickgrid-universal/commit/018169df816441d0a8d780299ecabbc81163caba)) - by @ghiscoding
* Row Detail open/close multiple times should always re-render ([#1959](https://github.com/ghiscoding/slickgrid-universal/issues/1959)) ([8b1437c](https://github.com/ghiscoding/slickgrid-universal/commit/8b1437cab5c1a445406414157adacef78854862c)) - by @ghiscoding

## [5.14.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.13.4...v5.14.0) (2025-04-26)

### Features

* add `onInstantiated` on all Editor/Filter with 3rd party lib ([#1925](https://github.com/ghiscoding/slickgrid-universal/issues/1925)) ([5709587](https://github.com/ghiscoding/slickgrid-universal/commit/57095875e06535ababbc90bc423331ece5771889)) - by @ghiscoding
* allow providing custom date format via base Date Formatter ([#1928](https://github.com/ghiscoding/slickgrid-universal/issues/1928)) ([d47a63d](https://github.com/ghiscoding/slickgrid-universal/commit/d47a63d50d296227aba0655e4035f7c3ce09beb5)) - by @ghiscoding
* **filter:** add `collectionLazy` callback to Column Filter ([#1923](https://github.com/ghiscoding/slickgrid-universal/issues/1923)) ([23bbbeb](https://github.com/ghiscoding/slickgrid-universal/commit/23bbbeb1cc90fcf10bc892749be20af5c5bb39a9)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#1930](https://github.com/ghiscoding/slickgrid-universal/issues/1930)) ([a2ef902](https://github.com/ghiscoding/slickgrid-universal/commit/a2ef9024d9fa59f926bf5eaae3f7d12f44ff0ad2)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1929](https://github.com/ghiscoding/slickgrid-universal/issues/1929)) ([dff5391](https://github.com/ghiscoding/slickgrid-universal/commit/dff539141a53031420fb7e9fd87d89ee0a922d45)) - by @renovate-bot

### Performance Improvements

* build date Formatters/Sorters dynamically to decrease build size ([#1935](https://github.com/ghiscoding/slickgrid-universal/issues/1935)) ([57fef2c](https://github.com/ghiscoding/slickgrid-universal/commit/57fef2cbb84580f989a57c5b6af84744b04fa965)) - by @ghiscoding

### Reverts

* Revert "chore: enable pnpm `shellEmulator` & remove `cross-env` (#1924)" (#1926) ([1352f2e](https://github.com/ghiscoding/slickgrid-universal/commit/1352f2ea8e66aeebbb94e11c415bf6314c34fc00)), closes [#1924](https://github.com/ghiscoding/slickgrid-universal/issues/1924) [#1926](https://github.com/ghiscoding/slickgrid-universal/issues/1926) - by @ghiscoding

## [5.13.4](https://github.com/ghiscoding/slickgrid-universal/compare/v5.13.3...v5.13.4) (2025-04-09)

### Bug Fixes

* error in CSS ([#1890](https://github.com/ghiscoding/slickgrid-universal/issues/1890)) ([6b23d5a](https://github.com/ghiscoding/slickgrid-universal/commit/6b23d5a079b367be9be57d778c543f9f0e86c324)) - by @wboevink

## [5.13.3](https://github.com/ghiscoding/slickgrid-universal/compare/v5.13.2...v5.13.3) (2025-04-02)

### Bug Fixes

* **tree:** findItemInTreeStructure() shouldn't throw w/large dataset, fix [#1885](https://github.com/ghiscoding/slickgrid-universal/issues/1885) ([#1887](https://github.com/ghiscoding/slickgrid-universal/issues/1887)) ([2276574](https://github.com/ghiscoding/slickgrid-universal/commit/22765745867d1273f43a2a27d400a3756368d3ac)) - by @ghiscoding

## [5.13.2](https://github.com/ghiscoding/slickgrid-universal/compare/v5.13.1...v5.13.2) (2025-03-29)

### Bug Fixes

* shift + a should not select all cells upwards ([#1880](https://github.com/ghiscoding/slickgrid-universal/issues/1880)) ([9e77821](https://github.com/ghiscoding/slickgrid-universal/commit/9e77821befb6fed4a05d9d3db1202b3cf3edcf73)) - by @zewa666

## [5.13.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.13.0...v5.13.1) (2025-03-19)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1870](https://github.com/ghiscoding/slickgrid-universal/issues/1870)) ([a48c98c](https://github.com/ghiscoding/slickgrid-universal/commit/a48c98c31a547b884efd8203d8a4a97cbf11021f)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1874](https://github.com/ghiscoding/slickgrid-universal/issues/1874)) ([66e4814](https://github.com/ghiscoding/slickgrid-universal/commit/66e4814c274189b7914a5c98deb544ec0b220583)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1875](https://github.com/ghiscoding/slickgrid-universal/issues/1875)) ([81f4803](https://github.com/ghiscoding/slickgrid-universal/commit/81f480354993fee8e882f85dbb2c1823a406139c)) - by @renovate-bot
* **deps:** update vuejs dependencies ([#1876](https://github.com/ghiscoding/slickgrid-universal/issues/1876)) ([927a708](https://github.com/ghiscoding/slickgrid-universal/commit/927a7087e20af5d7d1e1335147382ca98d3c2389)) - by @renovate-bot
* Row Detail and filtering should work with vanilla grid ([#1867](https://github.com/ghiscoding/slickgrid-universal/issues/1867)) ([7f37965](https://github.com/ghiscoding/slickgrid-universal/commit/7f379657719db8b5800b016614a2f5544643510e)) - by @ghiscoding
* Row Detail should also work with fixed grid height or w/o autoHeight ([#1868](https://github.com/ghiscoding/slickgrid-universal/issues/1868)) ([1ccb36f](https://github.com/ghiscoding/slickgrid-universal/commit/1ccb36ff6bd12b75ef351bf5ec234fc66e004ac6)) - by @ghiscoding
* **vue:** don't rely on `i18next` interface since dep is optional ([#1872](https://github.com/ghiscoding/slickgrid-universal/issues/1872)) ([1527de0](https://github.com/ghiscoding/slickgrid-universal/commit/1527de03c6bccecac2a63f6b1244175c815b3206)) - by @ghiscoding
* **vue:** Row Detail redraw all should work as expected ([#1865](https://github.com/ghiscoding/slickgrid-universal/issues/1865)) ([b4254ca](https://github.com/ghiscoding/slickgrid-universal/commit/b4254caceca430f3ec48ec9339a4b8390b5acbd1)) - by @ghiscoding

## [5.13.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.12.2...v5.13.0) (2025-03-01)

### Features

* allow overriding the position of the textarea savebutton ([#1849](https://github.com/ghiscoding/slickgrid-universal/issues/1849)) ([d9f1c0a](https://github.com/ghiscoding/slickgrid-universal/commit/d9f1c0aaa771878e04ef897afab78d3132f10b70)) - by @zewa666
* Row Detail with inner grids ([#1853](https://github.com/ghiscoding/slickgrid-universal/issues/1853)) ([3c9d544](https://github.com/ghiscoding/slickgrid-universal/commit/3c9d54493ce670611a25a6cf4944fed9c2bfe280)) - by @ghiscoding

### Bug Fixes

* auto-resize with autoHeight should use all grid section heights ([#1842](https://github.com/ghiscoding/slickgrid-universal/issues/1842)) ([3feef30](https://github.com/ghiscoding/slickgrid-universal/commit/3feef30cb94cf6920fcc01afcace8f353ad19dbb)) - by @ghiscoding
* **deps:** update vue.js dependencies ([#1852](https://github.com/ghiscoding/slickgrid-universal/issues/1852)) ([82343bc](https://github.com/ghiscoding/slickgrid-universal/commit/82343bc34d60e516c8ac36c4f91cdb636e783bfb)) - by @renovate-bot
* frozen lines overflowing outside the grid ([#1858](https://github.com/ghiscoding/slickgrid-universal/issues/1858)) ([db22b41](https://github.com/ghiscoding/slickgrid-universal/commit/db22b418598b9b81798ca484a92c8362274d4c33)) - by @ghiscoding
* Header Menu should reposition correct even with row detail grids ([#1859](https://github.com/ghiscoding/slickgrid-universal/issues/1859)) ([13c5599](https://github.com/ghiscoding/slickgrid-universal/commit/13c5599ddab0f43fe5db46d6aecf63c314d069ef)) - by @ghiscoding
* internal PubSub Service shouldn't need event bubbling ([#1841](https://github.com/ghiscoding/slickgrid-universal/issues/1841)) ([b93114b](https://github.com/ghiscoding/slickgrid-universal/commit/b93114bff4922996ad43030fa652bc53ccbc8960)) - by @ghiscoding
* Row Detail could end up unmounting wrong panel index ([#1846](https://github.com/ghiscoding/slickgrid-universal/issues/1846)) ([5f25dac](https://github.com/ghiscoding/slickgrid-universal/commit/5f25dacf0d0e4a008178bb61d46357d90688c30a)) - by @ghiscoding
* Row Detail preload comp should call unmount lifecycle ([#1845](https://github.com/ghiscoding/slickgrid-universal/issues/1845)) ([1980438](https://github.com/ghiscoding/slickgrid-universal/commit/198043829fd25ac20de7d59ed7c59225f5453c18)) - by @ghiscoding

## [5.12.2](https://github.com/ghiscoding/slickgrid-universal/compare/v5.12.1...v5.12.2) (2025-02-08)

### Bug Fixes

* add an explicit check to bound element to work around monkey patching issues ([#1839](https://github.com/ghiscoding/slickgrid-universal/issues/1839)) ([7ccede6](https://github.com/ghiscoding/slickgrid-universal/commit/7ccede67bf92e0f168fd48eab248020426e12798)), closes [#1835](https://github.com/ghiscoding/slickgrid-universal/issues/1835) - by @zewa666
* resize grid height even dataset is empty ([#1832](https://github.com/ghiscoding/slickgrid-universal/issues/1832)) ([0ba1160](https://github.com/ghiscoding/slickgrid-universal/commit/0ba11601e06e868b266d422ccbbccf05d1d057a7)) - by @ghiscoding
* **vue:** Row Detail were not unmounted correctly before recreating them ([#1840](https://github.com/ghiscoding/slickgrid-universal/issues/1840)) ([080e815](https://github.com/ghiscoding/slickgrid-universal/commit/080e815b3b83f99d07bbd8e1c8e70ff75e90057f)) - by @ghiscoding

## [5.12.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.12.0...v5.12.1) (2025-01-25)

### Bug Fixes

* add missing slick-filter class ([a82535e](https://github.com/ghiscoding/slickgrid-universal/commit/a82535efb4082b40d80b5ec8056374d2a82b0ee9)) - by @ghiscoding
* **core:** using SlickGrid `setOptions()` was overriding object prop ([#1821](https://github.com/ghiscoding/slickgrid-universal/issues/1821)) ([0c5210f](https://github.com/ghiscoding/slickgrid-universal/commit/0c5210f79c23394c9d623ad899619d129f077407)) - by @ghiscoding
* Header Menu was offset when header/footer slots provided ([#1812](https://github.com/ghiscoding/slickgrid-universal/issues/1812)) ([320db40](https://github.com/ghiscoding/slickgrid-universal/commit/320db40219a8a0c07b0ea2bd09ce2c547570bd93)) - by @ghiscoding
* inherit color for icon colors on Default Theme ([a528da3](https://github.com/ghiscoding/slickgrid-universal/commit/a528da310eb56b2e0d6d543b3bac2a98577314b1)) - by @ghiscoding
* **resizer:** add `autoResize.autoHeight` to resize by dataset length ([#1820](https://github.com/ghiscoding/slickgrid-universal/issues/1820)) ([f278140](https://github.com/ghiscoding/slickgrid-universal/commit/f2781402e5cbb5351beeaf10c22afc663cbc9296)) - by @ghiscoding
* RowSpan should work with Excel Export and merge cells ([#1819](https://github.com/ghiscoding/slickgrid-universal/issues/1819)) ([8b0d4a3](https://github.com/ghiscoding/slickgrid-universal/commit/8b0d4a37a86eab9e91d4ff3d00ede23e6cc1296f)) - by @ghiscoding
* **styling:** slick filters should always be full width in flex ([8f4c35d](https://github.com/ghiscoding/slickgrid-universal/commit/8f4c35df805516fc09ef35ba64604d1e93cf3328)) - by @ghiscoding
* **vue:** prefer `Ref<Column[]>` to avoid template type mismatch ([#1816](https://github.com/ghiscoding/slickgrid-universal/issues/1816)) ([0351a18](https://github.com/ghiscoding/slickgrid-universal/commit/0351a18fbf745a1c7084e308c8adea6c60a4e7f6)) - by @ghiscoding
* **vue:** remove column definition defineModel type ([#1815](https://github.com/ghiscoding/slickgrid-universal/issues/1815)) ([475baf7](https://github.com/ghiscoding/slickgrid-universal/commit/475baf778170be1a75cdd9a49fb0d735486f8a87)) - by @ghiscoding
* **vue:** show how to use Vue Component in a  Formatter ([#1817](https://github.com/ghiscoding/slickgrid-universal/issues/1817)) ([5533913](https://github.com/ghiscoding/slickgrid-universal/commit/553391302542677671b337e632f3893aa4009d66)) - by @ghiscoding

## [5.12.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.11.0...v5.12.0) (2025-01-21)

### Features

* add `initialGroupBy` to Draggable Grouping ([#1800](https://github.com/ghiscoding/slickgrid-universal/issues/1800)) ([27ec3d1](https://github.com/ghiscoding/slickgrid-universal/commit/27ec3d139961a016d7d809073d7b829cf9534e74)) - by @ghiscoding
* add a Default Theme to avoid requiring certain Bootstrap styling ([#1806](https://github.com/ghiscoding/slickgrid-universal/issues/1806)) ([f9b2164](https://github.com/ghiscoding/slickgrid-universal/commit/f9b216443b0a7e611da16b9cf874f9810de4d15c)) - by @ghiscoding
* add Custom Global Item Data Provider ([#1794](https://github.com/ghiscoding/slickgrid-universal/issues/1794)) ([8b78201](https://github.com/ghiscoding/slickgrid-universal/commit/8b78201b8119eda300d81dbaf5ba6fe5d36c7b5a)) - by @ghiscoding
* add final rowspan implementation ([#1798](https://github.com/ghiscoding/slickgrid-universal/issues/1798)) ([5d0f58e](https://github.com/ghiscoding/slickgrid-universal/commit/5d0f58e0b914cc1eee2925c37b347822d9d24ff0)) - by @ghiscoding
* **vue:** add rowspan to Slickgrid-Vue ([#1804](https://github.com/ghiscoding/slickgrid-universal/issues/1804)) ([e58c0cb](https://github.com/ghiscoding/slickgrid-universal/commit/e58c0cb9904f8c630b0de4116ebcbeecc40658bb)) - by @ghiscoding

### Bug Fixes

* add missing slick-filter class & flex align header filters ([78478ab](https://github.com/ghiscoding/slickgrid-universal/commit/78478ab2a4e05443cd7d5de260e639092a41162f)) - by @ghiscoding
* **core:** add missing key shortcuts for navigation & cell selections ([#1788](https://github.com/ghiscoding/slickgrid-universal/issues/1788)) ([972783e](https://github.com/ghiscoding/slickgrid-universal/commit/972783e11085780264a0d33a5a7f8e7bd7756d65)) - by @ghiscoding
* **deps:** update vue.js dependencies ([#1781](https://github.com/ghiscoding/slickgrid-universal/issues/1781)) ([eeed5f7](https://github.com/ghiscoding/slickgrid-universal/commit/eeed5f7842b8f14dc75e4b3dd3bf32e9a4e28f31)) - by @renovate-bot
* **deps:** update vue.js dependencies ([#1801](https://github.com/ghiscoding/slickgrid-universal/issues/1801)) ([5a4c3f7](https://github.com/ghiscoding/slickgrid-universal/commit/5a4c3f7398abaf6a4e3f42d04dc8b48c06a53bf9)) - by @renovate-bot
* Group Titles should be aligned in center ([b359fa3](https://github.com/ghiscoding/slickgrid-universal/commit/b359fa32daf80edad4dd670d202c9aa3bc385892)) - by @ghiscoding
* never activate more than 1 cell, clear any previous active CSS class ([#1797](https://github.com/ghiscoding/slickgrid-universal/issues/1797)) ([8b02e06](https://github.com/ghiscoding/slickgrid-universal/commit/8b02e068e00b5bf60c8b52d48ab501f408545895)) - by @ghiscoding
* opening Header Menu shouldn't add Active Header Cell ([#1807](https://github.com/ghiscoding/slickgrid-universal/issues/1807)) ([a7364bb](https://github.com/ghiscoding/slickgrid-universal/commit/a7364bbbbea10acfc9efbdd29bad8fb3775a9a0c)) - by @ghiscoding
* remove "active" CSS classes before navigating to another cell ([#1791](https://github.com/ghiscoding/slickgrid-universal/issues/1791)) ([38a7f81](https://github.com/ghiscoding/slickgrid-universal/commit/38a7f81b831626fa40fc970a3ac8b981b8f36816)) - by @ghiscoding
* shift+mousewheel should scroll horizontally ([#1792](https://github.com/ghiscoding/slickgrid-universal/issues/1792)) ([a04fb21](https://github.com/ghiscoding/slickgrid-universal/commit/a04fb2133577450ad51ed5eb0c713302df373f85)) - by @ghiscoding
* **vue:** add all missing events to Slickgrid-Vue props def ([cbd9e6c](https://github.com/ghiscoding/slickgrid-universal/commit/cbd9e6c138ca792fcad36ea97d89f1a5e44a7f95)) - by @ghiscoding

## [5.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.10.2...v5.11.0) (2024-12-14)

### Features

* create new Slickgrid-Vue package to support VueJS framework ([#1753](https://github.com/ghiscoding/slickgrid-universal/issues/1753)) ([ec4323b](https://github.com/ghiscoding/slickgrid-universal/commit/ec4323bfd201012c767e2614f3c390c6479ce00e)) - by @ghiscoding
* dynamically create grid from imported CSV data ([#1772](https://github.com/ghiscoding/slickgrid-universal/issues/1772)) ([2c32450](https://github.com/ghiscoding/slickgrid-universal/commit/2c32450ace636e77cbccf2f7cec972f357edbceb)) - by @ghiscoding
* **vanilla:** allow using component w/o grid options ([#1770](https://github.com/ghiscoding/slickgrid-universal/issues/1770)) ([f61bf18](https://github.com/ghiscoding/slickgrid-universal/commit/f61bf18edb1978a3937b2f654fa5d991ff0d19bb)) - by @ghiscoding
* **vue:** allow using SlickgridVue component w/o grid options ([#1771](https://github.com/ghiscoding/slickgrid-universal/issues/1771)) ([2a24968](https://github.com/ghiscoding/slickgrid-universal/commit/2a249683fca9dda7785ffb4f99f2ff2e6270de2c)) - by @ghiscoding
* **vue:** dynamically create grid from imported CSV data ([#1773](https://github.com/ghiscoding/slickgrid-universal/issues/1773)) ([d67d339](https://github.com/ghiscoding/slickgrid-universal/commit/d67d339519299db070d0f693a0b51710c8e3896a)) - by @ghiscoding
* **vue:** make I18Next totally optional in Slickgrid-Vue ([#1765](https://github.com/ghiscoding/slickgrid-universal/issues/1765)) ([9a225c9](https://github.com/ghiscoding/slickgrid-universal/commit/9a225c99f09b62e1703909b4f90e581a42c7921e)) - by @ghiscoding

### Bug Fixes

* add missing Collection Observer disconnect method ([#1761](https://github.com/ghiscoding/slickgrid-universal/issues/1761)) ([68a2110](https://github.com/ghiscoding/slickgrid-universal/commit/68a21109376358f2f0241445f02c46b297d66c80)) - by @ghiscoding
* add missing collection observer in Vue grid implementation ([#1762](https://github.com/ghiscoding/slickgrid-universal/issues/1762)) ([a99d143](https://github.com/ghiscoding/slickgrid-universal/commit/a99d143a1bd0f13143ea8a40451e1c33569465c5)) - by @ghiscoding
* **deps:** update vue.js dependencies ([#1776](https://github.com/ghiscoding/slickgrid-universal/issues/1776)) ([6060d94](https://github.com/ghiscoding/slickgrid-universal/commit/6060d94d427dd34672921357f3c34f841b39b9c7)) - by @renovate-bot
* **vue:** use dts w/Rollup to fix types & pass "are the types wrong" ([#1766](https://github.com/ghiscoding/slickgrid-universal/issues/1766)) ([30fa904](https://github.com/ghiscoding/slickgrid-universal/commit/30fa9045175198324fc20bfa18219c9a1809fe55)) - by @ghiscoding

## [5.10.2](https://github.com/ghiscoding/slickgrid-universal/compare/v5.10.1...v5.10.2) (2024-11-30)

### Bug Fixes

* add "frozen" class to all slick-pane for easier styling ([#1752](https://github.com/ghiscoding/slickgrid-universal/issues/1752)) ([33a8a38](https://github.com/ghiscoding/slickgrid-universal/commit/33a8a3842bdf2957743f9016614319569cbb414e)) - by @ghiscoding
* Composite Editor should reapply original when exist & form is reset ([#1739](https://github.com/ghiscoding/slickgrid-universal/issues/1739)) ([f709b56](https://github.com/ghiscoding/slickgrid-universal/commit/f709b56ded62bbe9cf4f034b5d84735495439fce)) - by @ghiscoding
* ensure DOM alterations during initialization are always cleaned up ([#1751](https://github.com/ghiscoding/slickgrid-universal/issues/1751)) ([c65466f](https://github.com/ghiscoding/slickgrid-universal/commit/c65466f84f13efac2cf17275a51fffc5ccb325bc)) - by @ghiscoding
* ExternalCopyManager shouldn't change body scroll pos, fixes [#1078](https://github.com/ghiscoding/slickgrid-universal/issues/1078) ([#1741](https://github.com/ghiscoding/slickgrid-universal/issues/1741)) ([5bf633c](https://github.com/ghiscoding/slickgrid-universal/commit/5bf633c5d7b0e2b4ca98c489c7da906286c2c0c8)) - by @ghiscoding
* icons should have default black color instead of inherit ([af9f5db](https://github.com/ghiscoding/slickgrid-universal/commit/af9f5db4bb0bf75215537193472a1c34f292e0e9)) - by @ghiscoding
* input filter loses focus after edit+filtering with `enableExcelCopyBuffer` ([#1750](https://github.com/ghiscoding/slickgrid-universal/issues/1750)) ([b2f4f52](https://github.com/ghiscoding/slickgrid-universal/commit/b2f4f52777b39e6935f2cc2bad5517e6b19590c1)) - by @ghiscoding
* setting filter dynamically shouldn't make body taller ([#1748](https://github.com/ghiscoding/slickgrid-universal/issues/1748)) ([41e4317](https://github.com/ghiscoding/slickgrid-universal/commit/41e4317fe15498ed26cca40ad52f80e560a392d3)) - by @ghiscoding

## [5.10.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.10.0...v5.10.1) (2024-11-09)

### Bug Fixes

* date editor clear/reset not working in composite editor ([#1735](https://github.com/ghiscoding/slickgrid-universal/issues/1735)) ([976bd23](https://github.com/ghiscoding/slickgrid-universal/commit/976bd232c42170230ca367dd667bad37b33aea09)) - by @ghiscoding
* **editor:** add missing `changeEditorOption()` for Composite Editor ([#1733](https://github.com/ghiscoding/slickgrid-universal/issues/1733)) ([b43b53b](https://github.com/ghiscoding/slickgrid-universal/commit/b43b53b04ead731816cdc40f8df53a6c9c0b0f6b)) - by @ghiscoding
* hideColumnByIds wasn't hiding columns properly ([#1738](https://github.com/ghiscoding/slickgrid-universal/issues/1738)) ([da89db4](https://github.com/ghiscoding/slickgrid-universal/commit/da89db4e25b2be9e50f27ead290b998059a3b069)) - by @ghiscoding
* hideColumnByIds() should call setColumn() only once ([#1736](https://github.com/ghiscoding/slickgrid-universal/issues/1736)) ([0ba1a93](https://github.com/ghiscoding/slickgrid-universal/commit/0ba1a93c833b3fb36e9b8926d13de58471b37c23)) - by @ghiscoding
* hiding column(s) returned incorrect Grid State changes data ([#1737](https://github.com/ghiscoding/slickgrid-universal/issues/1737)) ([59a47b8](https://github.com/ghiscoding/slickgrid-universal/commit/59a47b8067c6015a221de459d3e0fb99a5113f04)) - by @ghiscoding
* Material Theme primary color should be reassigned & forwarded ([a786038](https://github.com/ghiscoding/slickgrid-universal/commit/a786038e7e5dc95ba7114889cffda9422fc966bf)) - by @ghiscoding
* Material Theme primary color should be reassigned & forwarded ([b3f4a23](https://github.com/ghiscoding/slickgrid-universal/commit/b3f4a232b679df9aabcf6e26351b139879ea85f7)) - by @ghiscoding
* more ms-select Dark Mode styling fixes ([810ce40](https://github.com/ghiscoding/slickgrid-universal/commit/810ce40eaa0b40c2576aecb61dd20fab1a377b78)) - by @ghiscoding
* remove `$primary-color` & fix more styling issues for ms-select ([2841dbc](https://github.com/ghiscoding/slickgrid-universal/commit/2841dbca855a029a0ff301a2e33e8acc292893cc)) - by @ghiscoding
* small box-shadow fix on ms-select filter in focus ([23ec036](https://github.com/ghiscoding/slickgrid-universal/commit/23ec036bb44e3c76498648b19592a58d20824f76)) - by @ghiscoding

## [5.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.9.0...v5.10.0) (2024-11-02)

### Features

* switch to SASS `@use` and remove any `@import` to fix deprecations ([ba58eab](https://github.com/ghiscoding/slickgrid-universal/commit/ba58eabe97e2b2e09f91a42c0ae49561ed36e124)) - by @ghiscoding

### Bug Fixes

* add more SASS styling fixes & fix box-shadow w/filled filters ([2fc5dad](https://github.com/ghiscoding/slickgrid-universal/commit/2fc5dad0b99eb1539002eccc118f7157980b4938)) - by @ghiscoding
* couple of SASS styling fixes ([d87912b](https://github.com/ghiscoding/slickgrid-universal/commit/d87912bc25c2cad103487bb55225edb6675c8222)) - by @ghiscoding
* decrease ColumnPicker/GridMenu min-height to 150px ([5041c95](https://github.com/ghiscoding/slickgrid-universal/commit/5041c95de1400a0a670fd1fdda49a14d5c9fb739)) - by @ghiscoding

## [5.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.8.0...v5.9.0) (2024-10-19)

### Features

* allow providing a Custom Pagination ([4a2bfc8](https://github.com/ghiscoding/slickgrid-universal/commit/4a2bfc8cbd6ef446a884bae9ead9c10c083c6ecc)) - by @ghiscoding

### Bug Fixes

* Column Picker should auto-position left/right with available space ([48c2d13](https://github.com/ghiscoding/slickgrid-universal/commit/48c2d13e05d7e305bfaf40a2fe23fa74635cf5eb)) - by @ghiscoding
* **deps:** update all non-major dependencies ([fcc779b](https://github.com/ghiscoding/slickgrid-universal/commit/fcc779b25091dc2e9f49a5ce5c1362e7f138e8b1)) - by @renovate-bot
* move DI to init() to make Pagination Comp working with all ports ([cd30686](https://github.com/ghiscoding/slickgrid-universal/commit/cd306864d588f1d8f9590afbf0d03722ea54a9fc)) - by @ghiscoding

### Performance Improvements

* remove unnecessary events to re-render Header Grouping ([ce02f0f](https://github.com/ghiscoding/slickgrid-universal/commit/ce02f0f5ea2f0d8c37ab20a6574d19e3f699b8df)) - by @ghiscoding

## [5.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.7.0...v5.8.0) (2024-09-29)

### Features

* allow overriding readOnly behavior of dateEditor ([d4da489](https://github.com/ghiscoding/slickgrid-universal/commit/d4da48923a9a60f9ecde787be31b2da14922866e)) - by @zewa666
* home and end key stop propagation in editors ([d143820](https://github.com/ghiscoding/slickgrid-universal/commit/d143820f76b6d563f65728afbe8846e807918774)) - by @zewa666
* **PubSub:** allow multiple subcribe events for a single callback ([6d39c2c](https://github.com/ghiscoding/slickgrid-universal/commit/6d39c2ceddaa93e72cfe6dff949b00598600c180)) - by @ghiscoding
* update according to review; add unit tests ([eb176de](https://github.com/ghiscoding/slickgrid-universal/commit/eb176debd69b55ffd95cba8ec7198c821ecaddb2)) - by @zewa666

### Bug Fixes

* allowInput instead of allowEdit ([8318853](https://github.com/ghiscoding/slickgrid-universal/commit/83188534676a403f3edd548ff2f5dec2b0344c73)) - by @zewa666
* Date parsing shouldn't fail & dateIso type should accept time ([a3e5a49](https://github.com/ghiscoding/slickgrid-universal/commit/a3e5a49cbc8d89bf1ea91f4cafa570740defa4f2)) - by @ghiscoding
* **styling:** SASS deprecated `lighten` and `darken` methods ([a66506f](https://github.com/ghiscoding/slickgrid-universal/commit/a66506f93c2a51682bba7a5945022087726c1292)) - by @ghiscoding

### Performance Improvements

* improve Date Sorting by optionally pre-parsing date items ([6678139](https://github.com/ghiscoding/slickgrid-universal/commit/66781393b2aa139b8612bc9e92280165f39dc00f)) - by @ghiscoding
* **treeData:** huge time decrease to expandAll/collapseAll tree grid ([98bd334](https://github.com/ghiscoding/slickgrid-universal/commit/98bd3341e5d089cedf79e09944b8ffc9c4c1a273)) - by @ghiscoding

## [5.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.6.1...v5.7.0) (2024-09-14)

### Features

* add warning if necessary rows aren't added ([6471248](https://github.com/ghiscoding/slickgrid-universal/commit/6471248fa3cb70c93a938eb878c34232561d55ff)) - by @zewa666
* matching border color for range selector in darkmode ([aec04ed](https://github.com/ghiscoding/slickgrid-universal/commit/aec04ed1e5fa286552c4c60b4f09ce8d3ba65f36)) - by @zewa666
* switch darkmode inside init ([908e7aa](https://github.com/ghiscoding/slickgrid-universal/commit/908e7aa77dd1cfbd049238052a4e9d7e2a04828a)) - by @zewa666

### Bug Fixes

* composite editor wrong selector ([77b89c6](https://github.com/ghiscoding/slickgrid-universal/commit/77b89c685110a74a051c7aab054700763a209342)) - by @zewa666
* **core:** Autocomplete Editor shouldn't navigate down twice on enter ([4f9eb36](https://github.com/ghiscoding/slickgrid-universal/commit/4f9eb369793ef62794d032f6eb69cd32e38ea747)) - by @ghiscoding
* **deps:** update dependency @faker-js/faker to v9 ([5e9ffb2](https://github.com/ghiscoding/slickgrid-universal/commit/5e9ffb26cca80e267c1f25f0b93839a8b7aea6b1)) - by @renovate-bot
* do not create empty object rows, use newRowCreator instead ([a170560](https://github.com/ghiscoding/slickgrid-universal/commit/a170560a2543b57ad8b975ca8fbfe9d005c49e61)) - by @zewa666
* **styling:** add missing `!default` to a few SASS variables ([6779947](https://github.com/ghiscoding/slickgrid-universal/commit/6779947c18759609c4fa9977cd88d79d9058f126)) - by @ghiscoding-SE
* **TreeData:** identifier is not always "id' when unflattening ([78653f9](https://github.com/ghiscoding/slickgrid-universal/commit/78653f9ff2807a53b0622e35b86ad35bd53e345f)) - by @ghiscoding-SE
* **TreeData:** Reset the childrens prop when unflattening dataset in case it is being reused ([cf70729](https://github.com/ghiscoding/slickgrid-universal/commit/cf70729b62318a3b6997b20b3ae692266d075df1)) - by @jano-kucera

### Performance Improvements

* Reduce iterative time complexity, fixes [#1668](https://github.com/ghiscoding/slickgrid-universal/issues/1668) ([8a95b8ae](https://github.com/ghiscoding/slickgrid-universal/pull/1670/commits/8a95b8aea44af38afd39064c88545cc55117f132) - by @Vsinghal339-source
* Optimize SlickGrid handleSelectedRangesChanged by using Set [ac7e6f9](https://github.com/ghiscoding/slickgrid-universal/commit/ac7e6f9a77d5e881ef465a5fae35914f3ba1d03d) - by @Vsinghal339-source
* don't invalidate grid rows more than once, fixes [#1678](https://github.com/ghiscoding/slickgrid-universal/issues/1678) ([a5b9647](https://github.com/ghiscoding/slickgrid-universal/commit/a5b964748ac4f33aca222c03ccce9e3699320cb1)) - by @ghiscoding
* **RowDetail:** use Set to improve perf with Row Detail ([5abfd41](https://github.com/ghiscoding/slickgrid-universal/commit/5abfd41cf54ddad6f2298a803e1603a27dd1d189)) - by @ghiscoding
* use Set to improve perf when read current values ([56dfe92](https://github.com/ghiscoding/slickgrid-universal/commit/56dfe927cae76d7a109659a506b213109d3c11ff)), closes [#1670](https://github.com/ghiscoding/slickgrid-universal/issues/1670) - by @ghiscoding

## [5.6.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.6.0...v5.6.1) (2024-08-31)

### Bug Fixes

* only import `@excel-builder-vanilla/types` for optional dep ([27e983e](https://github.com/ghiscoding/slickgrid-universal/commit/27e983e084dc6854db4af90d32c86e0687c95fe1)) - by @ghiscoding
* **tree:** unflattening tree->flat array multiple times, fixes [#1657](https://github.com/ghiscoding/slickgrid-universal/issues/1657) ([67edd1e](https://github.com/ghiscoding/slickgrid-universal/commit/67edd1e9c0ec1ff28be1b9c55e1e304cd1261351)) - by @ghiscoding

## [5.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.5.2...v5.6.0) (2024-08-24)

### Features

* migrate back to Vanilla-Calendar-Pro ([bfcdbd5](https://github.com/ghiscoding/slickgrid-universal/commit/bfcdbd5f827d791a76bcb107b924ec83c43aeca4)) [#1644](https://github.com/ghiscoding/slickgrid-universal/pull/1644) - by @ghiscoding

### Bug Fixes

* calling `preRegisterExternalExtensions` should be added to ext list ([0af5d59](https://github.com/ghiscoding/slickgrid-universal/commit/0af5d59b4c1aca597959143ec9adaa6911f38f41)) [#1647](https://github.com/ghiscoding/slickgrid-universal/pull/1647) - by @ghiscoding
* don't render filter element on hidden column ([559d7de](https://github.com/ghiscoding/slickgrid-universal/commit/559d7de9bd37d12a3741d93866ad5bbeeafd95aa)) - by @ghiscoding
* SlickCellExternalCopyManager should use DataView ([abed483](https://github.com/ghiscoding/slickgrid-universal/commit/abed4834a5f1103a22f0a269f0757b3cfc40576f)) - by @ghiscoding
* SlickCellExternalCopyManager should work w/hidden cols fixes [#1634](https://github.com/ghiscoding/slickgrid-universal/issues/1634) ([b156bfa](https://github.com/ghiscoding/slickgrid-universal/commit/b156bfaf1b0774a5a8d24a42e46aaed77eb94344)) [#1651](https://github.com/ghiscoding/slickgrid-universal/pull/1651) - by @ghiscoding

### Performance Improvements

* add new `rowTopOffsetRenderType` grid option to use "transform" ([cf0a22c](https://github.com/ghiscoding/slickgrid-universal/commit/cf0a22c059191e1bc14b5a6ae1d56a4543389335)) [#1650](https://github.com/ghiscoding/slickgrid-universal/pull/1650) - by @ghiscoding
* decrease virtual scroll render throttling to 10ms ([4419132](https://github.com/ghiscoding/slickgrid-universal/commit/4419132e3664d8a5381a664da67d5f4ea6589ecb)) [#1648](https://github.com/ghiscoding/slickgrid-universal/pull/1648) - by @ghiscoding

## [5.5.2](https://github.com/ghiscoding/slickgrid-universal/compare/v5.5.1...v5.5.2) (2024-08-17)

### Bug Fixes

* use setTimeout/setInterval from window object with correct TS type ([63953ec](https://github.com/ghiscoding/slickgrid-universal/commit/63953ec14422582367122427e49282fa1afc388c)) - by @ghiscoding

## [5.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.5.0...v5.5.1) (2024-08-17)

### Bug Fixes

* add missing TrustedHTML type ([8b22914](https://github.com/ghiscoding/slickgrid-universal/commit/8b2291478b0554a97e7807140e5b02f192ea28e3)) - by @ghiscoding
* **common:** add missing dependency `@types/trusted-types` ([df6114a](https://github.com/ghiscoding/slickgrid-universal/commit/df6114af61788fd17eaf45e5220a6d6ce381fb21)) - by @ghiscoding
* **common:** Tree Data should work without initial sort ([ee26a76](https://github.com/ghiscoding/slickgrid-universal/commit/ee26a76bbfdba1fff3fc697f44302b8071c0647e)) - by @ghiscoding

## [5.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.4.0...v5.5.0) (2024-08-07)

### Features

* add `preRegisterExternalExtensions` to help external RowDetail ([016af41](https://github.com/ghiscoding/slickgrid-universal/commit/016af41affddd776230e445d05322aacfa2e9202)) - by @ghiscoding
* add Infinite Scroll with local JSON data ([ef52d3f](https://github.com/ghiscoding/slickgrid-universal/commit/ef52d3f0fd581aa2b46b4e957ceb99f52e2640f4)) - by @ghiscoding
* Infinite Scroll for Backend Services (POC) ([1add6a3](https://github.com/ghiscoding/slickgrid-universal/commit/1add6a3b0e400cf1f67f4d4bfa35f9d8e52e869e)) - by @ghiscoding
* Infinite Scroll for GraphQL Backend Service ([a057864](https://github.com/ghiscoding/slickgrid-universal/commit/a057864568984afea1a607a6f919214bfd549e70)) - by @ghiscoding

### Bug Fixes

* **core:** pinning 1st column could caused the header to get misaligned ([42c94e8](https://github.com/ghiscoding/slickgrid-universal/commit/42c94e8e7bf9a451ec8a84db5835f18b2167315a)) - by @ghiscoding
* **styles:** Add missing semicolon in line 1147 of _variables.scss ([36c3187](https://github.com/ghiscoding/slickgrid-universal/commit/36c31870be1054bda8148d3f638a20622a06fa75)) - by @oilmonkey

## [5.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.3.4...v5.4.0) (2024-07-20)

### Features

* add `columnPickerLabel` for custom label, also fix [#1605](https://github.com/ghiscoding/slickgrid-universal/issues/1605) ([f4360b9](https://github.com/ghiscoding/slickgrid-universal/commit/f4360b9badd2743e78658ea0be4e6acaa2a5b303)), closes [#1476](https://github.com/ghiscoding/slickgrid-universal/issues/1476) [#1475](https://github.com/ghiscoding/slickgrid-universal/issues/1475) - by @ghiscoding-SE
* support tooltips on icon formatters ([317affd](https://github.com/ghiscoding/slickgrid-universal/commit/317affd5b5363162af2bf438badf58c9ea177153)) - by @zewa666

### Bug Fixes

* adjust graphql service as well ([931e84f](https://github.com/ghiscoding/slickgrid-universal/commit/931e84fa501065a673a6308215658ec7f3cfc690)) - by @zewa666
* example10 ([4ae38b9](https://github.com/ghiscoding/slickgrid-universal/commit/4ae38b905e236094b0ab86813aac25398d1cd894)) - by @zewa666
* `filterQueryOverride` provide all search values ([0e97a1a](https://github.com/ghiscoding/slickgrid-universal/commit/0e97a1addb289c50e5c7687b1b24e13159b05473)) - by @vsoftic
* queryselector should support numeric ids ([8951984](https://github.com/ghiscoding/slickgrid-universal/commit/89519848d6157545dbbf4d813156d871d94a61bc)) - by @zewa666
* don't use Document Fragment in SlickCheckbox for Salesforce Usage ([5eea8a41](https://github.com/ghiscoding/slickgrid-universal/commit/5eea8a41e51a81fce8a34a4535bcd17f3c603d07)) - by @good-ghost

## [5.3.4](https://github.com/ghiscoding/slickgrid-universal/compare/v5.3.3...v5.3.4) (2024-07-13)

### Bug Fixes

* **styling:** fix SASS warnings for declarations mixed with nested rules ([de9460d](https://github.com/ghiscoding/slickgrid-universal/commit/de9460dd0ccb925e3fa9fa503c44b1aa105ff9c0)) - by @ghiscoding

## [5.3.3](https://github.com/ghiscoding/slickgrid-universal/compare/v5.3.2...v5.3.3) (2024-07-06)

### Bug Fixes

* **editor:** Composite Editor should work with Cell Menu ([#1591](https://github.com/ghiscoding/slickgrid-universal/issues/1591)) ([a57bb13](https://github.com/ghiscoding/slickgrid-universal/commit/a57bb13b4f261829435d5b9b68fcef9d60832fd0)) - by @ghiscoding
* **filters:** Slider Filter left value should never be above left value ([#1590](https://github.com/ghiscoding/slickgrid-universal/issues/1590)) ([3e165cf](https://github.com/ghiscoding/slickgrid-universal/commit/3e165cf33da53337ac9e157ab919e2056e537c72)) - by @ghiscoding
* **filters:** Slider Filter left value should never be above right value ([124cb96](https://github.com/ghiscoding/slickgrid-universal/commit/124cb96daa834cbb57fdba2108cb9d4733aa2808)) - by @ghiscoding
* **styling:** add Dark Mode CSS class to Header Menu ([#1589](https://github.com/ghiscoding/slickgrid-universal/issues/1589)) ([3399ae8](https://github.com/ghiscoding/slickgrid-universal/commit/3399ae8fd146e94064f38672f38044d9c91156c7)) - by @ghiscoding
* **styling:** Total Footer Row small styling fixes ([dc017f3](https://github.com/ghiscoding/slickgrid-universal/commit/dc017f3a0cbfe2cd63028b93ce509446ead5277e)) - by @ghiscoding
* **styling:** Total Footer Row small styling fixes for dark mode ([17fed97](https://github.com/ghiscoding/slickgrid-universal/commit/17fed97ed647cbb939a7bea838bfb3f722697d07)) - by @ghiscoding

## [5.3.2](https://github.com/ghiscoding/slickgrid-universal/compare/v5.3.1...v5.3.2) (2024-06-29)

### Bug Fixes

* **editor:** selecting date editor then reopen should have same date ([#1588](https://github.com/ghiscoding/slickgrid-universal/issues/1588)) ([80d40ff](https://github.com/ghiscoding/slickgrid-universal/commit/80d40ffbbe765816f12d9630ef70e589019c902c)) - by @ghiscoding

## [5.3.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.3.0...v5.3.1) (2024-06-28)

### Bug Fixes

* **filter:** changing Slider dynamically shouldn't display tooltip ([#1587](https://github.com/ghiscoding/slickgrid-universal/issues/1587)) ([34bdf76](https://github.com/ghiscoding/slickgrid-universal/commit/34bdf76e0207dd720819f33f5a6f2e9eaf14581c)) - by @ghiscoding
* **filters:** set date filter dynamically not always setting input value ([#1586](https://github.com/ghiscoding/slickgrid-universal/issues/1586)) ([5233be9](https://github.com/ghiscoding/slickgrid-universal/commit/5233be9d973bcd8b587f49ed12d472a9c93be896)) - by @ghiscoding

## [5.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.2.0...v5.3.0) (2024-06-28)

### Features

* **grouping:** add onPreHeaderContextMenu for Column Picker usage ([#1580](https://github.com/ghiscoding/slickgrid-universal/issues/1580)) ([c742a83](https://github.com/ghiscoding/slickgrid-universal/commit/c742a83adaf8d7af9485005bbd76a37bc52fea9b)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#1581](https://github.com/ghiscoding/slickgrid-universal/issues/1581)) ([e89d1ad](https://github.com/ghiscoding/slickgrid-universal/commit/e89d1ad8d8573b3faef9bc9d312ecac199461c81)) - by @renovate-bot
* **filters:** setting date picker should always work, fixes [#1582](https://github.com/ghiscoding/slickgrid-universal/issues/1582) ([#1583](https://github.com/ghiscoding/slickgrid-universal/issues/1583)) ([92f6164](https://github.com/ghiscoding/slickgrid-universal/commit/92f6164ec275c204739b8e56426934a5ad82c1be)) - by @ghiscoding
* **styling:** Column Header should always be on top of grid container ([#1578](https://github.com/ghiscoding/slickgrid-universal/issues/1578)) ([2f97dbb](https://github.com/ghiscoding/slickgrid-universal/commit/2f97dbb27e070eb29bbc95666dd64993d0a5818c)) - by @ghiscoding
* **tooltip:** Slider Filter should auto update tooltip whenever sliding ([#1584](https://github.com/ghiscoding/slickgrid-universal/issues/1584)) ([4d56dfb](https://github.com/ghiscoding/slickgrid-universal/commit/4d56dfbe27399a4933c83eb2b1984ae4c0f2f858)) - by @ghiscoding

## [5.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.1.0...v5.2.0) (2024-06-18)

### Features

* Date editor/filter improvements ([#1551](https://github.com/ghiscoding/slickgrid-universal/issues/1551)) ([7c61846](https://github.com/ghiscoding/slickgrid-universal/commit/7c61846f3cdf577e22a5129c249551bb88d47a63)) - by @zewa666
* **filters:** add `setValues()` optional flag to trigger query ([#1574](https://github.com/ghiscoding/slickgrid-universal/issues/1574)) ([025888d](https://github.com/ghiscoding/slickgrid-universal/commit/025888d0ceb0a29095b6036ab645de365bd08e8a)) - by @ghiscoding
* **filters:** add new optional `filterShortcuts` to Column Filter ([#1575](https://github.com/ghiscoding/slickgrid-universal/issues/1575)) ([cbd6ae4](https://github.com/ghiscoding/slickgrid-universal/commit/cbd6ae402e1794adc99bd1e8feedfcb45db89ccf)) - by @ghiscoding
* **footer:** add Footer Totals Row and fix footer styling ([#1576](https://github.com/ghiscoding/slickgrid-universal/issues/1576)) ([809903a](https://github.com/ghiscoding/slickgrid-universal/commit/809903a1bd4eb5d935cfd17666cbca0600c19fdb)) - by @ghiscoding
* paste multiline content as single cell ([#1563](https://github.com/ghiscoding/slickgrid-universal/issues/1563)) ([4398f1d](https://github.com/ghiscoding/slickgrid-universal/commit/4398f1d20e06d7c8e12c88889d30445f2b0e4750)) - by @zewa666

### Bug Fixes

* **common:** Header Menu missing columnDef in sub-menu action callback ([#1572](https://github.com/ghiscoding/slickgrid-universal/issues/1572)) ([55d77d0](https://github.com/ghiscoding/slickgrid-universal/commit/55d77d0806bf5b1283c96e5e1f7f01f2d2114e8e)) - by @ghiscoding
* **filters:** filters with `!= ` (not empty) should return non-blanks ([#1570](https://github.com/ghiscoding/slickgrid-universal/issues/1570)) ([9837ef1](https://github.com/ghiscoding/slickgrid-universal/commit/9837ef16c15acd448592a7db2b184a471b057b50)), closes [#1569](https://github.com/ghiscoding/slickgrid-universal/issues/1569) - by @ghiscoding
* **filters:** GraphQL Custom Filter Operator could be anything ([#1562](https://github.com/ghiscoding/slickgrid-universal/issues/1562)) ([5430486](https://github.com/ghiscoding/slickgrid-universal/commit/5430486709fd4e3159e9e4827a890f892a3027a5)) - by @ghiscoding
* **filters:** skipCompoundOperatorFilterWithNullInput skip empty string ([#1566](https://github.com/ghiscoding/slickgrid-universal/issues/1566)) ([4d69bc0](https://github.com/ghiscoding/slickgrid-universal/commit/4d69bc01a349ed1665c483d84c64544124a36c9b)) - by @ghiscoding
* **filters:** skipCompoundOperatorFilterWithNullInput skip undefined ([#1568](https://github.com/ghiscoding/slickgrid-universal/issues/1568)) ([711b03e](https://github.com/ghiscoding/slickgrid-universal/commit/711b03e956b34b56a49fa362e4a20ce377254ee3)), closes [#1566](https://github.com/ghiscoding/slickgrid-universal/issues/1566) - by @ghiscoding
* **GraphQL:** filter `<>` is `Not_Contains` instead of `Not_Equal` ([#1571](https://github.com/ghiscoding/slickgrid-universal/issues/1571)) ([c6f1cf3](https://github.com/ghiscoding/slickgrid-universal/commit/c6f1cf36778e04e64184417335f1584f981b85ce)), closes [#1569](https://github.com/ghiscoding/slickgrid-universal/issues/1569) - by @ghiscoding
* **styling:** add missing btn-default text color & border color ([bfdec1e](https://github.com/ghiscoding/slickgrid-universal/commit/bfdec1e69d7f82dc21d9beff2e2166bbd7d26332)) - by @ghiscoding
* **styling:** Grid Menu, Col Picker labels should take full width ([#1564](https://github.com/ghiscoding/slickgrid-universal/issues/1564)) ([e942539](https://github.com/ghiscoding/slickgrid-universal/commit/e9425392b2728c8e92fce3604e242957cc067aae)) - by @ghiscoding

## [5.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v5.0.1...v5.1.0) (2024-06-07)

### Features

* **core:** add new `preventDragFromKeys` grid option, fixes [#1537](https://github.com/ghiscoding/slickgrid-universal/issues/1537) ([#1538](https://github.com/ghiscoding/slickgrid-universal/issues/1538)) ([803fbee](https://github.com/ghiscoding/slickgrid-universal/commit/803fbee0e4245a421840b7420e9ea617238ad780)) - by @ghiscoding
* **core:** add optional Top-Header for Drag Grouping & Header Grouping ([#1556](https://github.com/ghiscoding/slickgrid-universal/issues/1556)) ([7d4a769](https://github.com/ghiscoding/slickgrid-universal/commit/7d4a769943d1f96321686e91634efe443b1eb8b2)) - by @ghiscoding
* **export:** add missing `valueParserCallback` dataContext & new demo ([#1543](https://github.com/ghiscoding/slickgrid-universal/issues/1543)) ([884b6e0](https://github.com/ghiscoding/slickgrid-universal/commit/884b6e0c8f9bbff736517b4b8ab131d7141aaff5)) - by @ghiscoding
* **filters:** add `OperatorType.custom` for custom backend service ([#1526](https://github.com/ghiscoding/slickgrid-universal/issues/1526)) ([4284d58](https://github.com/ghiscoding/slickgrid-universal/commit/4284d5834ec9955a327043565169b99ede8988f4)) - by @ghiscoding
* **filters:** add a `filterPredicate` option for user customization ([#1528](https://github.com/ghiscoding/slickgrid-universal/issues/1528)) ([cbf64d8](https://github.com/ghiscoding/slickgrid-universal/commit/cbf64d88c2077bcca5bcf7973678d6aa90376a65)) - by @ghiscoding
* **filters:** add StartsWith/EndsWith (`a*z`) filter combo ([#1530](https://github.com/ghiscoding/slickgrid-universal/issues/1530)) ([51560aa](https://github.com/ghiscoding/slickgrid-universal/commit/51560aa5a9761634004409cdc5cc01b91d7f8790)) - by @ghiscoding
* **filters:** add StartsWith/EndsWith (`a*z`) to OData/GraphQL ([#1532](https://github.com/ghiscoding/slickgrid-universal/issues/1532)) ([237d6a8](https://github.com/ghiscoding/slickgrid-universal/commit/237d6a8afee147b6c1ecd3227824fa94d5da6753)) - by @ghiscoding
* **GraphQL:** add `filterQueryOverride` to GraphQL Service ([#1549](https://github.com/ghiscoding/slickgrid-universal/issues/1549)) ([2c0a493](https://github.com/ghiscoding/slickgrid-universal/commit/2c0a4939bbb53fa053f234a3cb1a3332034978af)) - by @ghiscoding
* **OData:** add `filterQueryOverride` to OData Service ([#1536](https://github.com/ghiscoding/slickgrid-universal/issues/1536)) ([e8ffffe](https://github.com/ghiscoding/slickgrid-universal/commit/e8ffffe343ebe84a799ed22ef71f40df51b1a1a4)) - by @zewa666

### Bug Fixes

* **filter:** Date Filter should trigger Grid State change with Backspace ([#1545](https://github.com/ghiscoding/slickgrid-universal/issues/1545)) ([0c10410](https://github.com/ghiscoding/slickgrid-universal/commit/0c1041077e0bac82a2c563cd6b94cb2f45ad0be4)) - by @ghiscoding
* **filters:** Compound Operator alt texts should work with custom list ([#1541](https://github.com/ghiscoding/slickgrid-universal/issues/1541)) ([02d5d2b](https://github.com/ghiscoding/slickgrid-universal/commit/02d5d2b23dbe30eea26c4658ee396791efd6779f)) - by @ghiscoding
* **filters:** new `filterPredicate` shouldn't break other column filters ([#1531](https://github.com/ghiscoding/slickgrid-universal/issues/1531)) ([27777ef](https://github.com/ghiscoding/slickgrid-universal/commit/27777eff2d1172a873e0e0b98ef989288ff47554)) - by @ghiscoding
* **Grouping:** Draggable Grouping cols reorder missing `impactedColumns` ([#1557](https://github.com/ghiscoding/slickgrid-universal/issues/1557)) ([69125c2](https://github.com/ghiscoding/slickgrid-universal/commit/69125c27e43aab03a4bbe3f7f9e1d7ebb80472ca)) - by @ghiscoding
* **pagination:** out of boundaries page Grid Preset should be unset ([#1534](https://github.com/ghiscoding/slickgrid-universal/issues/1534)) ([b800da3](https://github.com/ghiscoding/slickgrid-universal/commit/b800da3fdb75441eabac4e8ce948e8bef77d9fd1)) - by @ghiscoding
* **TreeData:** addItem should keep current sorted column ([#1558](https://github.com/ghiscoding/slickgrid-universal/issues/1558)) ([dc2a002](https://github.com/ghiscoding/slickgrid-universal/commit/dc2a002afeeca89d67ad6b4aef2047702075b7b9)) - by @ghiscoding

## [5.0.1](https://github.com/ghiscoding/slickgrid-universal/compare/v5.0.0...v5.0.1) (2024-05-11)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1519](https://github.com/ghiscoding/slickgrid-universal/issues/1519)) ([90a5e26](https://github.com/ghiscoding/slickgrid-universal/commit/90a5e26f8fa6f51f04eea0e92dff86e7853d88b4)) - by @renovate-bot
* **editors:** only open ms-select drop when exists ([#1525](https://github.com/ghiscoding/slickgrid-universal/issues/1525)) ([247daba](https://github.com/ghiscoding/slickgrid-universal/commit/247dabaeb81fc894b14b5fcc5eeda36ef28020bb)) - by @ghiscoding
* **plugin:** Draggable Grouping drop zone should always be 100% wide ([#1524](https://github.com/ghiscoding/slickgrid-universal/issues/1524)) ([a6dbf2c](https://github.com/ghiscoding/slickgrid-universal/commit/a6dbf2cc7cf6502e0aed253ea2d2d19306e567a3)) - by @ghiscoding
* **plugin:** Grid Menu shouldn't be displayed in preheader by default ([#1523](https://github.com/ghiscoding/slickgrid-universal/issues/1523)) ([7e0cdc9](https://github.com/ghiscoding/slickgrid-universal/commit/7e0cdc9bd253feade7219d341513332dc8d62c84)) - by @ghiscoding
* **styling:** add missing Dark Mode SASS vars to configure primary color ([dc5d402](https://github.com/ghiscoding/slickgrid-universal/commit/dc5d402db61460a25e8921efeebda37ac1c18791)) - by @ghiscoding

## [5.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.7.0...v5.0.0) (2024-05-10)

> [!NOTE]
> #### Follow the [Migration to 5.0](https://github.com/ghiscoding/slickgrid-universal/wiki/Migration-to-5.x) for all the changes and take a look at the [v5.0.0](https://github.com/ghiscoding/slickgrid-universal/releases/tag/v5.0.0) release for the announcement and quick info.

### ⚠ BREAKING CHANGES

* pure SVG icons, Moment to Tempo, Flatpickr to Vanilla-Calendar (#1518)

### Features

* pure SVG icons, Moment to Tempo, Flatpickr to Vanilla-Calendar ([#1518](https://github.com/ghiscoding/slickgrid-universal/issues/1518)) ([21e50db](https://github.com/ghiscoding/slickgrid-universal/commit/21e50db5ecdc6a0b2f8250f115562ab4fd6e3f4d)) - by @ghiscoding

### Bug Fixes

* **core:** col name from HTML shouldn't disappear in picker, fixes [#1475](https://github.com/ghiscoding/slickgrid-universal/issues/1475) ([#1476](https://github.com/ghiscoding/slickgrid-universal/issues/1476)) ([15a590b](https://github.com/ghiscoding/slickgrid-universal/commit/15a590b2e52f8864aeccc38f9a708c0453b6e4a6)) - by @ghiscoding
* **styling:** small UI fixes for Salesforce Theme ([f9bfb3d](https://github.com/ghiscoding/slickgrid-universal/commit/f9bfb3dbbf6a217fdf3928abde634c8ff8243ba0)) - by @ghiscoding-SE
* tweak setupColumnSort() to fix exception when col no longer exists ([#1477](https://github.com/ghiscoding/slickgrid-universal/issues/1477)) ([094d760](https://github.com/ghiscoding/slickgrid-universal/commit/094d7602d7170b2f395985ce5635041bb2b803d2)) - by @ghiscoding

## [5.0.0-beta.3](https://github.com/ghiscoding/slickgrid-universal/compare/v5.0.0-beta.2...v5.0.0-beta.3) (2024-05-09)

### Bug Fixes

* **common:** consider target size when auto-position picker/modal ([#1517](https://github.com/ghiscoding/slickgrid-universal/issues/1517)) ([e3a70b8](https://github.com/ghiscoding/slickgrid-universal/commit/e3a70b810d04c963f48454b78053c1bd45f96ebf)) - by @ghiscoding
* **common:** Select Editor should always close with Escape key ([#1512](https://github.com/ghiscoding/slickgrid-universal/issues/1512)) ([e37bb28](https://github.com/ghiscoding/slickgrid-universal/commit/e37bb281ee83c25e9c4e15930e06bf9a044c65e9)) - by @ghiscoding
* **core:** tweak setupColumnSort() to fix exception with hidden col ([#1509](https://github.com/ghiscoding/slickgrid-universal/issues/1509)) ([94b836a](https://github.com/ghiscoding/slickgrid-universal/commit/94b836a025ecb19b72f439079382280740b51027)) - by @ghiscoding
* **editors:** body click or Escape key should cancel Select Editor ([#1513](https://github.com/ghiscoding/slickgrid-universal/issues/1513)) ([3d765a9](https://github.com/ghiscoding/slickgrid-universal/commit/3d765a9d282b684c38c550a1e5736cb1b2132f8e)) - by @ghiscoding
* make some more cleanup with now optional DOMPurify ([#1508](https://github.com/ghiscoding/slickgrid-universal/issues/1508)) ([7fafbcc](https://github.com/ghiscoding/slickgrid-universal/commit/7fafbcc21fccfcd83d3ab103f313398c9d4b82e2)) - by @ghiscoding
* **plugins:** clicking a grid cell should close any open menu ([#1515](https://github.com/ghiscoding/slickgrid-universal/issues/1515)) ([383792d](https://github.com/ghiscoding/slickgrid-universal/commit/383792d389e56239d62874842a50ec838f0bd3e9)) - by @ghiscoding
* **styling:** improve UI & fix small issues found after testing upstream ([#1510](https://github.com/ghiscoding/slickgrid-universal/issues/1510)) ([a4ef70f](https://github.com/ghiscoding/slickgrid-universal/commit/a4ef70f70953c13f7abb0075586439931f18af74)) - by @ghiscoding
* **tooltip:** only show tooltip that has value ([#1511](https://github.com/ghiscoding/slickgrid-universal/issues/1511)) ([2ff15da](https://github.com/ghiscoding/slickgrid-universal/commit/2ff15da4a21cd98b63f251b9b248454658dac698)) - by @ghiscoding

## [5.0.0-beta.2](https://github.com/ghiscoding/slickgrid-universal/compare/v4.7.0...v5.0.0-beta.2) (2024-05-07)

### ⚠ BREAKING CHANGES

* migrate from Moment to Tempo (#1507)
* **common:** make DOMPurify as optional sanitizer grid option (#1503)
* **styling:** delete "bare" Themes but keep "lite" & add to Bootstrap (#1493)
* **common:** migrate from `moment` to `moment-tiny` (#1456)
* **filters:** remove native `Filters.select` (#1485)
* **styling:** delete `checkmarkFormatter` and any Font-Awesome related (#1484)
* **common:** migrate from Flatpickr to Vanilla-Calendar (#1466)
* **styling:** remove SASS `math.div` polyfill (#1483)
* **styling:** convert SVG icons to pure CSS (#1474)

### Features

* **common:** make DOMPurify as optional sanitizer grid option ([#1503](https://github.com/ghiscoding/slickgrid-universal/issues/1503)) ([0aa0859](https://github.com/ghiscoding/slickgrid-universal/commit/0aa085955f81303c0193fbdcd36ff220263814e3)) - by @ghiscoding
* **common:** migrate from `moment` to `moment-tiny` ([#1456](https://github.com/ghiscoding/slickgrid-universal/issues/1456)) ([90690f4](https://github.com/ghiscoding/slickgrid-universal/commit/90690f4b6a4c8f8a7a221ddc1df69077384f48a9)) - by @ghiscoding
* **common:** migrate from Flatpickr to Vanilla-Calendar ([#1466](https://github.com/ghiscoding/slickgrid-universal/issues/1466)) ([fb6e950](https://github.com/ghiscoding/slickgrid-universal/commit/fb6e950f429b4abd868fca86d9c304580a745b1c)) - by @ghiscoding
* **filters:** remove native `Filters.select` ([#1485](https://github.com/ghiscoding/slickgrid-universal/issues/1485)) ([fae4c4a](https://github.com/ghiscoding/slickgrid-universal/commit/fae4c4a199409cec40ebb2703b6ae6d0d14e4af7)) - by @ghiscoding
* migrate from Moment to Tempo ([#1507](https://github.com/ghiscoding/slickgrid-universal/issues/1507)) ([adef47f](https://github.com/ghiscoding/slickgrid-universal/commit/adef47f21a0e32bd32ec4efce931770dc252d3b5)) - by @ghiscoding
* **styling:** convert SVG icons to pure CSS ([#1474](https://github.com/ghiscoding/slickgrid-universal/issues/1474)) ([70cda8a](https://github.com/ghiscoding/slickgrid-universal/commit/70cda8aa9304ac8ea4bab06390dc1b4c4423df2e)) - by @ghiscoding
* **styling:** delete "bare" Themes but keep "lite" & add to Bootstrap ([#1493](https://github.com/ghiscoding/slickgrid-universal/issues/1493)) ([ca5ac06](https://github.com/ghiscoding/slickgrid-universal/commit/ca5ac0663c1670f9e9af1f88d6f6c85e9e064359)) - by @ghiscoding
* **styling:** delete `checkmarkFormatter` and any Font-Awesome related ([#1484](https://github.com/ghiscoding/slickgrid-universal/issues/1484)) ([2de3fe2](https://github.com/ghiscoding/slickgrid-universal/commit/2de3fe2d07a14225a31fbc77e72c47895de664d6)) - by @ghiscoding
* **styling:** remove SASS `math.div` polyfill ([#1483](https://github.com/ghiscoding/slickgrid-universal/issues/1483)) ([12661a3](https://github.com/ghiscoding/slickgrid-universal/commit/12661a3ff13ea844f6e16028216e1ed8808ee4d9)) - by @ghiscoding

### Bug Fixes

* **core:** col name from HTML shouldn't disappear in picker, fixes [#1475](https://github.com/ghiscoding/slickgrid-universal/issues/1475) ([#1476](https://github.com/ghiscoding/slickgrid-universal/issues/1476)) ([15a590b](https://github.com/ghiscoding/slickgrid-universal/commit/15a590b2e52f8864aeccc38f9a708c0453b6e4a6)) - by @ghiscoding
* **editor:** autocomplete should only save empty when val is null ([#1500](https://github.com/ghiscoding/slickgrid-universal/issues/1500)) ([8de1340](https://github.com/ghiscoding/slickgrid-universal/commit/8de13402d244cb3aa2fcdb4af62e05b06f6cb27c)) - by @ghiscoding
* **editor:** input editor should call save on focusout or blur of input ([#1497](https://github.com/ghiscoding/slickgrid-universal/issues/1497)) ([ccd344e](https://github.com/ghiscoding/slickgrid-universal/commit/ccd344ecd2e6abcff1d7b9f5e7d7fe85a4c20fdd)) - by @ghiscoding
* **editor:** new Date Editor input clear button wasn't working ([#1487](https://github.com/ghiscoding/slickgrid-universal/issues/1487)) ([4ac34ee](https://github.com/ghiscoding/slickgrid-universal/commit/4ac34ee6d95398c77f10f89b0ad4c3168765b6a0)) - by @ghiscoding
* **styling:** couple of small alignment issues when using flex ([#1496](https://github.com/ghiscoding/slickgrid-universal/issues/1496)) ([2188242](https://github.com/ghiscoding/slickgrid-universal/commit/21882420eb9c31b7922038fa45f373d42e2fb35f)) - by @ghiscoding
* **styling:** empty warning should separate icon & text ([#1491](https://github.com/ghiscoding/slickgrid-universal/issues/1491)) ([240cbd3](https://github.com/ghiscoding/slickgrid-universal/commit/240cbd3b5a8cfb6a6cab563bc43d705332d59beb)) - by @ghiscoding
* **styling:** properly import Vanilla-Calendar CSS and only once ([#1492](https://github.com/ghiscoding/slickgrid-universal/issues/1492)) ([75dce74](https://github.com/ghiscoding/slickgrid-universal/commit/75dce746659796f7d1c21e5ebcfd0418588df4c0)) - by @ghiscoding
* **styling:** Row Move icon shouldn't show extra dot ([69f7bfc](https://github.com/ghiscoding/slickgrid-universal/commit/69f7bfcb7eb078815f5edb6d84d53c0905df27a1)) - by @ghiscoding-SE
* **tooltip:** don't sanitize empty text, fixes empty tooltip being shown ([#1495](https://github.com/ghiscoding/slickgrid-universal/issues/1495)) ([dcc693b](https://github.com/ghiscoding/slickgrid-universal/commit/dcc693b26677873b93ccb770ff8ef9a514085341)) - by @ghiscoding
* tweak setupColumnSort() to fix exception when col no longer exists ([#1477](https://github.com/ghiscoding/slickgrid-universal/issues/1477)) ([094d760](https://github.com/ghiscoding/slickgrid-universal/commit/094d7602d7170b2f395985ce5635041bb2b803d2)) - by @ghiscoding

# [4.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.6.3...v4.7.0) (2024-04-20)

### Bug Fixes

* **common:** don't try to strip tags on object input to calc cell width ([#1453](https://github.com/ghiscoding/slickgrid-universal/issues/1453)) ([5ab671b](https://github.com/ghiscoding/slickgrid-universal/commit/5ab671bee805f7b7d9b139e9bf7a14b31b5aea56)) - by @ghiscoding
* **common:** switch back to `autocompleter` with ESM build ([#1450](https://github.com/ghiscoding/slickgrid-universal/issues/1450)) ([ad66a12](https://github.com/ghiscoding/slickgrid-universal/commit/ad66a121b4a6b7718009948d873ceb8f5c66a32c)) - by @ghiscoding
* **core:** Editor.keyCaptureList is an array of numbers ([#1458](https://github.com/ghiscoding/slickgrid-universal/issues/1458)) ([62a686e](https://github.com/ghiscoding/slickgrid-universal/commit/62a686e7db4dc4ef65d0c426c8623dc8f1e3f9d9)) - by @ghiscoding
* **OData:** sorting columns via `id` instead of field property name, fixes [#1467](https://github.com/ghiscoding/slickgrid-universal/issues/1467) ([#1469](https://github.com/ghiscoding/slickgrid-universal/issues/1469)) ([0a4d402](https://github.com/ghiscoding/slickgrid-universal/commit/0a4d40255e240bddf752a2e7bf39a99ae234cc6e)) - by @zewa666
* **styling:** improve button & text colors for Dark Mode ([9414ab4](https://github.com/ghiscoding/slickgrid-universal/commit/9414ab4e24482d080f3113d32d96fe635856a871)) - by @ghiscoding-SE
* wrong operator comparison ([#1461](https://github.com/ghiscoding/slickgrid-universal/issues/1461)) ([abe772b](https://github.com/ghiscoding/slickgrid-universal/commit/abe772b9ad9480688ef000dddfa86d2cdc6b7e52)) - by @zewa666

### Features

* **common:** add global `defaultEditorOptions` & `defaultFilterOptions` ([#1470](https://github.com/ghiscoding/slickgrid-universal/issues/1470)) ([0462f17](https://github.com/ghiscoding/slickgrid-universal/commit/0462f17b215d5c1b88e1a9fe482877ed733486b3)) - by @ghiscoding
* **core:** add `getFilterArgs()` to `SlickDataView` ([#1457](https://github.com/ghiscoding/slickgrid-universal/issues/1457)) ([7563126](https://github.com/ghiscoding/slickgrid-universal/commit/7563126cfbf792fc86a494850e5a3bad7d8991f7)) - by @ghiscoding
* notify onValidationError on paste if validation failed ([#1462](https://github.com/ghiscoding/slickgrid-universal/issues/1462)) ([38b465c](https://github.com/ghiscoding/slickgrid-universal/commit/38b465cb8ebcdd6012b939677a4367c2dce010e9)) - by @zewa666

## [4.6.3](https://github.com/ghiscoding/slickgrid-universal/compare/v4.6.1...v4.6.3) (2024-03-31)

**Note:** Version bump only for package slickgrid-universal

## [4.6.1](https://github.com/ghiscoding/slickgrid-universal/compare/v4.6.0...v4.6.1) (2024-03-31)

### Bug Fixes

* **common:** move DOMPurify/SortableJS [@types](https://github.com/types) as dependencies ([51eaec7](https://github.com/ghiscoding/slickgrid-universal/commit/51eaec756120c93f0fbb9ed58b5784025b808e59)) - by @ghiscoding
* **common:** switch to `autocompleter-es` to get ESM build ([#1449](https://github.com/ghiscoding/slickgrid-universal/issues/1449)) ([aa59334](https://github.com/ghiscoding/slickgrid-universal/commit/aa59334d280d76078bc9cf36e66daa0bd4c6fac1)) - by @ghiscoding
* improve Dark Mode styling for icons barely visible in dark ([16b1a6e](https://github.com/ghiscoding/slickgrid-universal/commit/16b1a6e52bec83ed25bca077fe2ea30b5966f3ab)) - by @ghiscoding
* **pubsub:** externalize PubSub event to SlickEventData to stop bubbling ([#1444](https://github.com/ghiscoding/slickgrid-universal/issues/1444)) ([973d0ab](https://github.com/ghiscoding/slickgrid-universal/commit/973d0abb0a4df050ad68a6c7e6493bf7ae4abd52)) - by @ghiscoding
* revisit package `exports` to pass "are the types wrong" ([#1440](https://github.com/ghiscoding/slickgrid-universal/issues/1440)) ([20229f7](https://github.com/ghiscoding/slickgrid-universal/commit/20229f78adef51078f99fce3f5a46ac88280a048)) - by @ghiscoding
* **styling:** missing/too many borders compound filters w/group addon ([#1446](https://github.com/ghiscoding/slickgrid-universal/issues/1446)) ([863933f](https://github.com/ghiscoding/slickgrid-universal/commit/863933f8cd1988f5ae1b387839a99532cd58d92d)) - by @ghiscoding
* **tooltip:** allow multiple tooltips per grid cell ([#1448](https://github.com/ghiscoding/slickgrid-universal/issues/1448)) ([061c4a0](https://github.com/ghiscoding/slickgrid-universal/commit/061c4a087484238f7285eb27a1c238ac75972f19)) - by @ghiscoding

# [4.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.5.0...v4.6.0) (2024-03-23)

### Bug Fixes

* `column.editor` and `gridOptions.editorFactory` type changed ([#1428](https://github.com/ghiscoding/slickgrid-universal/issues/1428)) ([bf8c5b9](https://github.com/ghiscoding/slickgrid-universal/commit/bf8c5b95aca22bced0d926d6ac118c9fa0e61411)) - by @ghiscoding
* **build:** add ESLint-TS rules to enforce `type` imports and exports ([#1432](https://github.com/ghiscoding/slickgrid-universal/issues/1432)) ([cce4693](https://github.com/ghiscoding/slickgrid-universal/commit/cce4693556e01d7f664fbe832ae4e7fd5776dc6b)) - by @ghiscoding
* **build:** add ESLint-TS rules to enforce `type` imports and exports ([#1437](https://github.com/ghiscoding/slickgrid-universal/issues/1437)) ([324c4fe](https://github.com/ghiscoding/slickgrid-universal/commit/324c4fee22f83655a3b25b08ae73dbcca2e1e6e7)) - by @ghiscoding
* **common:** add missing Filter `model` Type of `FilterConstructor` ([#1430](https://github.com/ghiscoding/slickgrid-universal/issues/1430)) ([3f3e952](https://github.com/ghiscoding/slickgrid-universal/commit/3f3e952b20b41dda5bf2cd1648c6d6f02e7c7943)) - by @ghiscoding
* **common:** bump ms-select to fix compatibility problem in Salesforce ([#1425](https://github.com/ghiscoding/slickgrid-universal/issues/1425)) ([d3d2d39](https://github.com/ghiscoding/slickgrid-universal/commit/d3d2d390a8a1b17d0cd3699ddebfea855fdc5f77)) - by @ghiscoding
* **common:** Select All checkbox shouldn't disappear w/Dark Mode toggle ([#1421](https://github.com/ghiscoding/slickgrid-universal/issues/1421)) ([5fab179](https://github.com/ghiscoding/slickgrid-universal/commit/5fab1792cfdf24172bd46556b6fe5513c93d19d1)) - by @ghiscoding
* Join type ([#1427](https://github.com/ghiscoding/slickgrid-universal/issues/1427)) ([21c76cc](https://github.com/ghiscoding/slickgrid-universal/commit/21c76cc9d921ad34516bd38070afd791ff55de56)) - by @zewa666
* **styling:** add border & box-shadow to Flatpickr in Dark Mode ([fdbb6ae](https://github.com/ghiscoding/slickgrid-universal/commit/fdbb6ae9de7069968af747240a9b2ad74b0c8184)) - by @ghiscoding
* **styling:** add missing orange border for Salesforce modified inputs ([e830dd3](https://github.com/ghiscoding/slickgrid-universal/commit/e830dd3df4c6c0176ac88304247571f5ef05d4ef)) - by @ghiscoding
* **styling:** add more visual cue for column picker uncheck row select ([b4712e9](https://github.com/ghiscoding/slickgrid-universal/commit/b4712e9a8c03b60457d9033f11affb7364231de2)) - by @ghiscoding
* **styling:** don't add filled border all side for group-addon btn ([30be835](https://github.com/ghiscoding/slickgrid-universal/commit/30be8353101157a00440dba0357f88879bd3acda)) - by @ghiscoding-SE
* **styling:** small Composite Editor fixes for Dark Mode ([#1417](https://github.com/ghiscoding/slickgrid-universal/issues/1417)) ([7e00087](https://github.com/ghiscoding/slickgrid-universal/commit/7e000877a85059e23d3aa4c00c04d0e4e1e0abc1)) - by @ghiscoding

### Features

* **common:** add optional "Toggle Dark Mode" in Grid Menu ([#1418](https://github.com/ghiscoding/slickgrid-universal/issues/1418)) ([990c1df](https://github.com/ghiscoding/slickgrid-universal/commit/990c1df2a39a6b5098c991b16f43c5679daf4bb5)) - by @ghiscoding
* **core:** rename SG `editorClass` & deprecate `internalColumnEditor` ([#1429](https://github.com/ghiscoding/slickgrid-universal/issues/1429)) ([409115c](https://github.com/ghiscoding/slickgrid-universal/commit/409115cecb132556e88abf6e281f4fcb52414d71)) - by @ghiscoding
* upgrade to ms-select-vanilla v3.x ([#1439](https://github.com/ghiscoding/slickgrid-universal/issues/1439)) ([8f2378e](https://github.com/ghiscoding/slickgrid-universal/commit/8f2378e6cfed3489ce487fe84947bdabd04e31d2)) - by @ghiscoding

# [4.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.4.1...v4.5.0) (2024-03-05)

### Bug Fixes

* auto-resize not just grid but also headers for Salesforce tabs ([#1395](https://github.com/ghiscoding/slickgrid-universal/issues/1395)) ([6180461](https://github.com/ghiscoding/slickgrid-universal/commit/6180461b543cb7d4cc14d1504cb0db7d35990164)) - by @ghiscoding
* **common:** switch to `isomorphic-dompurify` for SSR support ([#1413](https://github.com/ghiscoding/slickgrid-universal/issues/1413)) ([b619453](https://github.com/ghiscoding/slickgrid-universal/commit/b619453fd9825500f2d9589e31bdcf5e17ac412d)) - by @ghiscoding
* **core:** add extra checks for some objects to be a bit more strict ([#1404](https://github.com/ghiscoding/slickgrid-universal/issues/1404)) ([8b95c50](https://github.com/ghiscoding/slickgrid-universal/commit/8b95c505ed2409cde7b790f97b4fbc0d666ca459)) - by @ghiscoding
* **plugin:** the RowMove plugin cell should be selectable ([#1408](https://github.com/ghiscoding/slickgrid-universal/issues/1408)) ([8c01a13](https://github.com/ghiscoding/slickgrid-universal/commit/8c01a1361898fe3f3b6cfdba3239f93f2e8acec9)) - by @ghiscoding
* **styling:** add full width to grid container ([#1409](https://github.com/ghiscoding/slickgrid-universal/issues/1409)) ([eedc162](https://github.com/ghiscoding/slickgrid-universal/commit/eedc162e243b3c0bbf450bd404b199f5ee511926)) - by @ghiscoding
* **styling:** add menu shadow & increase contrast for Dark Mode ([bff2da0](https://github.com/ghiscoding/slickgrid-universal/commit/bff2da0dd027103c30fa86635b9e45460b10e700)) - by @ghiscoding
* **styling:** ms-select filter should use same color as other filters ([#1396](https://github.com/ghiscoding/slickgrid-universal/issues/1396)) ([a30d590](https://github.com/ghiscoding/slickgrid-universal/commit/a30d59066419d2c3324718f1d5497e8e89ebf749)) - by @ghiscoding
* **styling:** ms-select highlight bg-color same as nav highlight ([fe77341](https://github.com/ghiscoding/slickgrid-universal/commit/fe77341645f72be6c03a8e210dc08e6d0ef131d4)) - by @ghiscoding-SE
* **styling:** properly align flexbox ms-select icon+text vertically ([#1397](https://github.com/ghiscoding/slickgrid-universal/issues/1397)) ([e744d02](https://github.com/ghiscoding/slickgrid-universal/commit/e744d0256d25ba6ad5d538b827460828b6e0666f)) - by @ghiscoding
* **styling:** remove header menu open class for Dark Mode ([6a2e7e1](https://github.com/ghiscoding/slickgrid-universal/commit/6a2e7e13a18921c2b70caeb2690298173310aece)) - by @ghiscoding
* **styling:** tweak Composite Editor form disabled buttons style ([5052ba1](https://github.com/ghiscoding/slickgrid-universal/commit/5052ba19858ff2bced69f0846e00bbb36c9d0fde)) - by @ghiscoding

### Features

* **common:** upgrade `multiple-select-vanilla` to v2 ([#1401](https://github.com/ghiscoding/slickgrid-universal/issues/1401)) ([d6bb1d7](https://github.com/ghiscoding/slickgrid-universal/commit/d6bb1d7ef76100268456b2ab499c496a78debdd8)) - by @ghiscoding
* **deps:** simplify package TS Types exports ([#1402](https://github.com/ghiscoding/slickgrid-universal/issues/1402)) ([19bac52](https://github.com/ghiscoding/slickgrid-universal/commit/19bac52e5fcb8e523a26ab1f6564f0b6a2b93ef4)) - by @ghiscoding
* **editor:** add `onRendered` lifecycle callback option ([#1410](https://github.com/ghiscoding/slickgrid-universal/issues/1410)) ([9d348d6](https://github.com/ghiscoding/slickgrid-universal/commit/9d348d6e4b693e23a2959917e02a7bcfa55a0c90)) - by @ghiscoding
* **styling:** add Dark Mode grid option ([#1407](https://github.com/ghiscoding/slickgrid-universal/issues/1407)) ([855151b](https://github.com/ghiscoding/slickgrid-universal/commit/855151b9f47a5238e3069f8c85ba4ed8a5bf9bb6)) - by @ghiscoding

## [4.4.1](https://github.com/ghiscoding/slickgrid-universal/compare/v4.3.1...v4.4.1) (2024-02-13)

### Bug Fixes

* **ci:** disable Husky when pushing new release ([#1390](https://github.com/ghiscoding/slickgrid-universal/issues/1390)) ([6f9372e](https://github.com/ghiscoding/slickgrid-universal/commit/6f9372ebfb07a294935f81a09eff07549fab5185)) - by @ghiscoding
* **core:** replace `any` types by valid types ([#1378](https://github.com/ghiscoding/slickgrid-universal/issues/1378)) ([02c4bc1](https://github.com/ghiscoding/slickgrid-universal/commit/02c4bc15e0da31c055c0fac9eecb7c4a17df3eb7)) - by @ghiscoding
* **demo:** change trading demo full screen z-index lower than ms-select ([1f4a9ac](https://github.com/ghiscoding/slickgrid-universal/commit/1f4a9acd68bc9559420d48597f9214c16f48556e)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1381](https://github.com/ghiscoding/slickgrid-universal/issues/1381)) ([2562352](https://github.com/ghiscoding/slickgrid-universal/commit/25623527d05dd713123e1031b682f0a80cca37de)) - by @renovate-bot
* mouse cell selection with active editor ([#1382](https://github.com/ghiscoding/slickgrid-universal/issues/1382)) ([17549b8](https://github.com/ghiscoding/slickgrid-universal/commit/17549b89933b10688fe8d186ab18ab4c8b7e9f87)) - by @zewa666
* **publish:** do not npm publish `tsconfig.tsbuildinfo` ([#1373](https://github.com/ghiscoding/slickgrid-universal/issues/1373)) ([9223338](https://github.com/ghiscoding/slickgrid-universal/commit/922333843852ae861015e4bbec053d4937222aa2)) - by @ghiscoding

### Features

* **ExcelExport:** migrate to Excel-Export-Vanilla (ESM) ([#1383](https://github.com/ghiscoding/slickgrid-universal/issues/1383)) ([f3838b3](https://github.com/ghiscoding/slickgrid-universal/commit/f3838b336659304988957ad933901645c5c243b7)) - by @ghiscoding

# [4.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.3.1...v4.4.0) (2024-02-12)

### Bug Fixes

* **core:** replace `any` types by valid types ([#1378](https://github.com/ghiscoding/slickgrid-universal/issues/1378)) ([02c4bc1](https://github.com/ghiscoding/slickgrid-universal/commit/02c4bc15e0da31c055c0fac9eecb7c4a17df3eb7)) - by @ghiscoding
* **demo:** change trading demo full screen z-index lower than ms-select ([1f4a9ac](https://github.com/ghiscoding/slickgrid-universal/commit/1f4a9acd68bc9559420d48597f9214c16f48556e)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1381](https://github.com/ghiscoding/slickgrid-universal/issues/1381)) ([2562352](https://github.com/ghiscoding/slickgrid-universal/commit/25623527d05dd713123e1031b682f0a80cca37de)) - by @renovate-bot
* mouse cell selection with active editor ([#1382](https://github.com/ghiscoding/slickgrid-universal/issues/1382)) ([17549b8](https://github.com/ghiscoding/slickgrid-universal/commit/17549b89933b10688fe8d186ab18ab4c8b7e9f87)) - by @zewa666
* **publish:** do not npm publish `tsconfig.tsbuildinfo` ([#1373](https://github.com/ghiscoding/slickgrid-universal/issues/1373)) ([9223338](https://github.com/ghiscoding/slickgrid-universal/commit/922333843852ae861015e4bbec053d4937222aa2)) - by @ghiscoding
* **common:** make "ctrl + c" great again ([#1379](https://github.com/ghiscoding/slickgrid-universal/pull/1379)) ([3bf59e](3bf59e04f2fd9e234ca063b5827e6403a6fcd044)) - by @zewa666

### Features

* **ExcelExport:** migrate to Excel-Export-Vanilla (ESM) ([#1383](https://github.com/ghiscoding/slickgrid-universal/issues/1383)) ([f3838b3](https://github.com/ghiscoding/slickgrid-universal/commit/f3838b336659304988957ad933901645c5c243b7)) - by @ghiscoding

## [4.3.1](https://github.com/ghiscoding/slickgrid-universal/compare/v4.3.0...v4.3.1) (2024-01-27)

### Bug Fixes

* **core:** frozen grid w/hidden column should remove from DOM ([#1372](https://github.com/ghiscoding/slickgrid-universal/issues/1372)) ([2c1346e](https://github.com/ghiscoding/slickgrid-universal/commit/2c1346e53e0e5cba57c949f7b70d2b20d3dc1d22)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1368](https://github.com/ghiscoding/slickgrid-universal/issues/1368)) ([b49e895](https://github.com/ghiscoding/slickgrid-universal/commit/b49e89524815006c348917039342e53f00871110)) - by @renovate-bot
* Salesforce doesn't support Document Fragment ([#1365](https://github.com/ghiscoding/slickgrid-universal/issues/1365)) ([9e3fb5f](https://github.com/ghiscoding/slickgrid-universal/commit/9e3fb5f2f3220d6e57d2efc20fd85105a8a39454)) - by @ghiscoding
* **styling:** remove different bg-color on unorderable column ([#1358](https://github.com/ghiscoding/slickgrid-universal/issues/1358)) ([91426d1](https://github.com/ghiscoding/slickgrid-universal/commit/91426d1f6801680a5c40b3b900ab1a64cd771277)) - by @ghiscoding

### Performance Improvements

* **core:** convert `for..in` to `Object.keys().forEach` for better perf ([#1370](https://github.com/ghiscoding/slickgrid-universal/issues/1370)) ([29111a9](https://github.com/ghiscoding/slickgrid-universal/commit/29111a94756c34a2e01f2431c14b7ed806349a94)) - by @ghiscoding
* decrease calls to setItems & grid invalidate ([#1363](https://github.com/ghiscoding/slickgrid-universal/issues/1363)) ([cab6898](https://github.com/ghiscoding/slickgrid-universal/commit/cab68989ebd53178dfcee5ed293379dc8932a72f)) - by @ghiscoding
* **plugins:** decrease number of calls to translate all extensions only once ([#1359](https://github.com/ghiscoding/slickgrid-universal/issues/1359)) ([3e002f1](https://github.com/ghiscoding/slickgrid-universal/commit/3e002f15a06abd06893783e0667798f5ff8893cf)) - by @ghiscoding
* **plugins:** Row Base Editing tooltip title should be translated only once ([#1360](https://github.com/ghiscoding/slickgrid-universal/issues/1360)) ([ef4e8f9](https://github.com/ghiscoding/slickgrid-universal/commit/ef4e8f9f4bf491d670986c6dac8531274aaaa46b)) - by @ghiscoding

# [4.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.2.0...v4.3.0) (2024-01-20)

### Bug Fixes

* `getCellFromPoint()` should return row/cell -1 outside grid canvas ([#1325](https://github.com/ghiscoding/slickgrid-universal/issues/1325)) ([b483e62](https://github.com/ghiscoding/slickgrid-universal/commit/b483e62fc3931f836c77677db67557adb2ca4edd)) - by @ghiscoding
* add grid & cell `role` for screen ready accessibility ([#1337](https://github.com/ghiscoding/slickgrid-universal/issues/1337)) ([7309fa8](https://github.com/ghiscoding/slickgrid-universal/commit/7309fa8de4fc00f930e68af090010d91080b6213)) - by @ghiscoding
* **core:** allow extra spaces in `headerCssClass` & other `cssClass` ([#1303](https://github.com/ghiscoding/slickgrid-universal/issues/1303)) ([59ebaa6](https://github.com/ghiscoding/slickgrid-universal/commit/59ebaa65b6882ed3274a3185f457ecef4b2c5b51)) - by @ghiscoding
* **core:** allow extra spaces to be striped to any css classes ([#1352](https://github.com/ghiscoding/slickgrid-universal/issues/1352)) ([e5e29c0](https://github.com/ghiscoding/slickgrid-universal/commit/e5e29c063a9e018c2148685cfea5fc43c89426b9)) - by @ghiscoding
* **core:** column resize handle could throw when invalid elm ([#1344](https://github.com/ghiscoding/slickgrid-universal/issues/1344)) ([41f6058](https://github.com/ghiscoding/slickgrid-universal/commit/41f60583831b7284cba56f2af9cfe45b4a09d617)) - by @ghiscoding
* **core:** DataView `inlineFilters` should allow ES6 arrow functions ([#1304](https://github.com/ghiscoding/slickgrid-universal/issues/1304)) ([25b9a10](https://github.com/ghiscoding/slickgrid-universal/commit/25b9a10fdd14585f1b303361b2814e860c6e7031)) - by @ghiscoding
* **core:** don't show column header empty title tooltip ([#1317](https://github.com/ghiscoding/slickgrid-universal/issues/1317)) ([8b20407](https://github.com/ghiscoding/slickgrid-universal/commit/8b2040754f1810191fb26f0a5a91a19eae13ebfd)) - by @ghiscoding
* **core:** EventHandler subscribed event should be SlickEventData type ([#1327](https://github.com/ghiscoding/slickgrid-universal/issues/1327)) ([2573310](https://github.com/ghiscoding/slickgrid-universal/commit/25733102dbcefcbacc2ce5d6f4c07bd9d1cce6a1)) - by @ghiscoding
* **core:** remove editor keydown keyCaptureList duplicate code ([#1322](https://github.com/ghiscoding/slickgrid-universal/issues/1322)) ([c5f6b85](https://github.com/ghiscoding/slickgrid-universal/commit/c5f6b8575513aa6eb0215a47a0365fdab0059c3e)) - by @ghiscoding
* **core:** SlickEvent handler event should be type of ArgType ([#1328](https://github.com/ghiscoding/slickgrid-universal/issues/1328)) ([a9cb8ee](https://github.com/ghiscoding/slickgrid-universal/commit/a9cb8ee3f1a5da4249851e5b701b027b3f72ad26)), closes [#1327](https://github.com/ghiscoding/slickgrid-universal/issues/1327) - by @ghiscoding
* **demo:** Unsaved Cell CSS Styling follow sort/filter/pagination ([#1313](https://github.com/ghiscoding/slickgrid-universal/issues/1313)) ([7619579](https://github.com/ghiscoding/slickgrid-universal/commit/761957987e85ed9829900739e659d8d02230ea12)) - by @ghiscoding
* Editors/Filters should create SlickEventData with event arg ([#1326](https://github.com/ghiscoding/slickgrid-universal/issues/1326)) ([e008902](https://github.com/ghiscoding/slickgrid-universal/commit/e008902e6d85a7a424ed8c9e32786490daac66ce)) - by @ghiscoding
* **plugin:** CustomDataView for CellSelectionModel & SlickCustomTooltip ([#1306](https://github.com/ghiscoding/slickgrid-universal/issues/1306)) ([3bdd300](https://github.com/ghiscoding/slickgrid-universal/commit/3bdd30038b93af2db1f2f4a8b7df72ca6a06a06e)) - by @ghiscoding
* regression with `onSelectedRowsChanged` not receiving correct `caller` prop ([#1341](https://github.com/ghiscoding/slickgrid-universal/issues/1341)) ([03cad4a](https://github.com/ghiscoding/slickgrid-universal/commit/03cad4a34bf13a8e1342306f9210525f5025321f)) - by @ghiscoding
* SlickEmptyWarningComponent should accept native HTML for CSP safe ([#1333](https://github.com/ghiscoding/slickgrid-universal/issues/1333)) ([4740f96](https://github.com/ghiscoding/slickgrid-universal/commit/4740f961813666cbae918cb4940e7c2ec57bec2d)) - by @ghiscoding
* when `onDragInit` return false it should stop ([#1340](https://github.com/ghiscoding/slickgrid-universal/issues/1340)) ([d9c714c](https://github.com/ghiscoding/slickgrid-universal/commit/d9c714c042739d5cbdbe51b876f16a3152d200e6)), closes [#1339](https://github.com/ghiscoding/slickgrid-universal/issues/1339) - by @ghiscoding
* when `onResizeStart` return false it should stop ([#1339](https://github.com/ghiscoding/slickgrid-universal/issues/1339)) ([5a3bd1c](https://github.com/ghiscoding/slickgrid-universal/commit/5a3bd1c0c6a19294fe6578766d6b2d56ac8e2cac)) - by @ghiscoding

### Features

* add `name` option to CheckboxSelectColumn plugin on columDef ([#1331](https://github.com/ghiscoding/slickgrid-universal/issues/1331)) ([abe344b](https://github.com/ghiscoding/slickgrid-universal/commit/abe344b025b385630077bfb63d5534a88b3b7d71)) - by @ghiscoding
* add `onBeforePasteCell` event to excel copy buffer ([#1298](https://github.com/ghiscoding/slickgrid-universal/issues/1298)) ([22037ca](https://github.com/ghiscoding/slickgrid-universal/commit/22037ca7918fc4bfb55bb4bf619cd280b564a351)) - by @zewa666
* add column `reorderable` option to optionally lock a column ([#1357](https://github.com/ghiscoding/slickgrid-universal/issues/1357)) ([44f6c08](https://github.com/ghiscoding/slickgrid-universal/commit/44f6c085f009ec41bec711aa14ae7fbb3fcbc156)) - by @ghiscoding
* convert CheckSelectColumn plugin to native HTML for CSP safe code ([#1332](https://github.com/ghiscoding/slickgrid-universal/issues/1332)) ([2b9216d](https://github.com/ghiscoding/slickgrid-universal/commit/2b9216df3e1796ffb4081127cdaa9011e4d48b23)) - by @ghiscoding
* **core:** expose all SlickEvent via internal PubSub Service ([#1311](https://github.com/ghiscoding/slickgrid-universal/issues/1311)) ([f56edef](https://github.com/ghiscoding/slickgrid-universal/commit/f56edef91b76ab044134ddf36d67599e6d80f39c)) - by @ghiscoding
* **editor:** auto commit before save; add `onBeforeEditMode` callback ([#1353](https://github.com/ghiscoding/slickgrid-universal/issues/1353)) ([f33bf52](https://github.com/ghiscoding/slickgrid-universal/commit/f33bf5202e0db30121bf52ce184555f6524dde85)) - by @zewa666
* **plugin:** new Row Based Editor ([#1323](https://github.com/ghiscoding/slickgrid-universal/issues/1323)) ([64d464c](https://github.com/ghiscoding/slickgrid-universal/commit/64d464c2094c014024ddeaf49bd4f6ec898b1c25)) - by @zewa666

### Performance Improvements

* **resizer:** `autosizeColumns` is called too many times on page load ([#1343](https://github.com/ghiscoding/slickgrid-universal/issues/1343)) ([e02ac55](https://github.com/ghiscoding/slickgrid-universal/commit/e02ac550d9195ede2df58060fecc81b72c5011f9)) - by @ghiscoding

# [4.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.1.0...v4.2.0) (2023-12-30)

### Bug Fixes

* `updateColumns()` should be public use with column hidden ([#1288](https://github.com/ghiscoding/slickgrid-universal/issues/1288)) ([211180b](https://github.com/ghiscoding/slickgrid-universal/commit/211180b8c1f32250e6fc7a559baaa203154473e0)) - by @ghiscoding
* applyDefaults use provided grid options before applying defaults ([#1283](https://github.com/ghiscoding/slickgrid-universal/issues/1283)) ([7fc772f](https://github.com/ghiscoding/slickgrid-universal/commit/7fc772fb80a80e0eafa900fc688667d12e1f9429)) - by @ghiscoding
* **core:** `SlickGroupItemMetadataProvider` should implements `SlickPlugin` ([#1294](https://github.com/ghiscoding/slickgrid-universal/issues/1294)) ([5aac2b6](https://github.com/ghiscoding/slickgrid-universal/commit/5aac2b6a37cdd21938fa54769b72ce317562e45d)) - by @ghiscoding
* **core:** add missing option to control row highlight duration after CRUD ([#1278](https://github.com/ghiscoding/slickgrid-universal/issues/1278)) ([8240c8c](https://github.com/ghiscoding/slickgrid-universal/commit/8240c8c9710f4e5d902ec9961f6a721ae0f84f7f)) - by @ghiscoding
* GroupingGetterFunction should be allowed to return arbitrary value ([#1296](https://github.com/ghiscoding/slickgrid-universal/issues/1296)) ([3807116](https://github.com/ghiscoding/slickgrid-universal/commit/38071168e0fe5eea7d5e1ee117fae98c09057a4c)) - by @ghiscoding
* **RowDetail:** sort change should collapse all Row Detail ([#1284](https://github.com/ghiscoding/slickgrid-universal/issues/1284)) ([21f6031](https://github.com/ghiscoding/slickgrid-universal/commit/21f60310a402dd12c80bf4553588c6cd777a131a)) - by @ghiscoding
* use correct argument type on `setData()` ([#1287](https://github.com/ghiscoding/slickgrid-universal/issues/1287)) ([0b0b86c](https://github.com/ghiscoding/slickgrid-universal/commit/0b0b86c2325ea2a11b74d8fe8debeb02e23bb014)) - by @ghiscoding

### Features

* (re)add option to cancel Row Detail opening ([#1286](https://github.com/ghiscoding/slickgrid-universal/issues/1286)) ([f08925c](https://github.com/ghiscoding/slickgrid-universal/commit/f08925c50c1dd18448a04a55c8303736e3cc2289)) - by @ghiscoding
* datasetIdPropertyName respected in newRowCreator ([#1279](https://github.com/ghiscoding/slickgrid-universal/issues/1279)) ([9d60a9d](https://github.com/ghiscoding/slickgrid-universal/commit/9d60a9d82e605ae2351822c66ff8757349b906cf)) - by @zewa666
* make DataView Grouping `compileAccumulatorLoop` CSP safe ([#1295](https://github.com/ghiscoding/slickgrid-universal/issues/1295)) ([af82208](https://github.com/ghiscoding/slickgrid-universal/commit/af8220881b2791be2cc3f6605eda3955428094c7)) - by @ghiscoding

### Performance Improvements

* prefer `.forEach` over `for...in` and `for...of` ([#1281](https://github.com/ghiscoding/slickgrid-universal/issues/1281)) ([9cc6941](https://github.com/ghiscoding/slickgrid-universal/commit/9cc69410c25685c9251606fc82b91f8fd157be27)) - by @ghiscoding

# [4.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.0.3...v4.1.0) (2023-12-21)

### Bug Fixes

* **composite:** `onSave` always include last dataContext on few inserts ([#1271](https://github.com/ghiscoding/slickgrid-universal/issues/1271)) ([14791e7](https://github.com/ghiscoding/slickgrid-universal/commit/14791e7edd99b84c8bfefff3d287399cbba9ffad)) - by @ghiscoding
* **npm:** publish src folder for source maps, fixes downstream builds ([#1269](https://github.com/ghiscoding/slickgrid-universal/issues/1269)) ([701da75](https://github.com/ghiscoding/slickgrid-universal/commit/701da752565384408e22857a201828379bfc26ff)) - by @ghiscoding

### Features

* **core:** add `rowHighlightCssClass` & `highlightRow()` to SlickGrid ([#1272](https://github.com/ghiscoding/slickgrid-universal/issues/1272)) ([31c38ad](https://github.com/ghiscoding/slickgrid-universal/commit/31c38ad4d0a2e5c07ad92964fee303b31a192b59)) - by @ghiscoding
* **utils:** replace slick-core extend utils with `node-extend` ([#1277](https://github.com/ghiscoding/slickgrid-universal/issues/1277)) ([3439118](https://github.com/ghiscoding/slickgrid-universal/commit/3439118da344cd852a1b1af5bd83c4b894213464)) - by @ghiscoding

## [4.0.3](https://github.com/ghiscoding/slickgrid-universal/compare/v4.0.2...v4.0.3) (2023-12-16)

### Bug Fixes

* add back moment rollup patch with default import ([2e81421](https://github.com/ghiscoding/slickgrid-universal/commit/2e814214fe7246c76fe8e1398c87cd20cc41c862)) - by @ghiscoding

## [4.0.2](https://github.com/ghiscoding/slickgrid-universal/compare/v3.7.2...v4.0.2) (2023-12-15)

### Follow the [Migration 4.x Guide](https://ghiscoding.gitbook.io/slickgrid-universal/migrations/migration-to-4.x)

### Bug Fixes

* **deps:** update dependency multiple-select-vanilla to ^1.1.1 ([#1267](https://github.com/ghiscoding/slickgrid-universal/issues/1267)) ([f6e5e2c](https://github.com/ghiscoding/slickgrid-universal/commit/f6e5e2c0e094541f2e1783e8f598e0f0fbcfa903)) - by @renovate-bot
* BREAKING CHANGE: merge SlickGrid into Slickgrid-Universal & drop external dep (#1264) ([18b96ce](https://github.com/ghiscoding/slickgrid-universal/commit/18b96ce2a5779b36c8bc2a977d4e03b0a7003006)), closes [#1264](https://github.com/ghiscoding/slickgrid-universal/issues/1264) - by @ghiscoding

### BREAKING CHANGES

* merge SlickGrid into Slickgrid-Universal & drop external dep

## [4.0.1-alpha.1](https://github.com/ghiscoding/slickgrid-universal/compare/v4.0.1-alpha.0...v4.0.1-alpha.1) (2023-12-12)

### Bug Fixes

* changing `enableCellNavigation` grid option not working ([#1262](https://github.com/ghiscoding/slickgrid-universal/issues/1262)) ([b7de0f1](https://github.com/ghiscoding/slickgrid-universal/commit/b7de0f12546a6cc02222ed747015e65c90bb7f7d)) - by @ghiscoding

## [4.0.1-alpha.0](https://github.com/ghiscoding/slickgrid-universal/compare/v4.0.0-alpha.0...v4.0.1-alpha.0) (2023-12-10)

### Bug Fixes

* `stripTags` shouldn't throw with null/undefined ([8f706fc](https://github.com/ghiscoding/slickgrid-universal/commit/8f706fc95f837c6352fb3217952c86b4326f8aaf)) - by @ghiscoding
* **core:** SlickEventHandler handler args should have Types ([#1261](https://github.com/ghiscoding/slickgrid-universal/issues/1261)) ([a33129b](https://github.com/ghiscoding/slickgrid-universal/commit/a33129b0ce1443443e7dcebb3562ffd538b6a731)) - by @ghiscoding
* regression, Row Detail no longer displayed after CSP safe code ([#1259](https://github.com/ghiscoding/slickgrid-universal/issues/1259)) ([a35f0a4](https://github.com/ghiscoding/slickgrid-universal/commit/a35f0a488775e8ccb68ec8fe0ece9abc47c358f4)) - by @ghiscoding
* **utils:** undefined html shouldn't throw on stripTags ([05361e7](https://github.com/ghiscoding/slickgrid-universal/commit/05361e7430694d9a41075f744460eaf187a50b11)) - by @ghiscoding

# [4.0.0-alpha.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.7.1...v4.0.0-alpha.0) (2023-12-09)

### Bug Fixes

* `setActiveCellInternal()` should not throw when cell/row undefined ([dbe6413](https://github.com/ghiscoding/slickgrid-universal/commit/dbe64132294bc88f5dc13ac23a6f6f84ac5e1ffd)) - by @ghiscoding
* change dynamic html string w/CSP safe code to fix scroll ([#1210](https://github.com/ghiscoding/slickgrid-universal/issues/1210)) ([cd03907](https://github.com/ghiscoding/slickgrid-universal/commit/cd03907b20468190db7f84f3ae24fbd531e4f6e4)) - by @ghiscoding
* Draggable shouldn't trigger dragEnd without first dragging ([#1211](https://github.com/ghiscoding/slickgrid-universal/issues/1211)) ([47cb36e](https://github.com/ghiscoding/slickgrid-universal/commit/47cb36e78995f70933807aa33ba3afa0fecf491e)) - by @ghiscoding
* escape glob pattern for SASS copy to work in CI ([0590b24](https://github.com/ghiscoding/slickgrid-universal/commit/0590b24bf2ac140ba69149bd55cbff95b3493112)) - by @ghiscoding-SE
* only allow row drag on cell w/`dnd` or `cell-reorder`, fix [#937](https://github.com/ghiscoding/slickgrid-universal/issues/937) ([6a2ab55](https://github.com/ghiscoding/slickgrid-universal/commit/6a2ab550a253a4a1f35e4e81a120fa9247ce753b)), closes [#897](https://github.com/ghiscoding/slickgrid-universal/issues/897) - by @ghiscoding-SE
* remove CellRange, SlickRange, SlickGroup, ... unused interfaces ([#1219](https://github.com/ghiscoding/slickgrid-universal/issues/1219)) ([a4cc469](https://github.com/ghiscoding/slickgrid-universal/commit/a4cc469e9c21c5ed851bfbaafdc6b580e7389272)) - by @ghiscoding
* the `devMode` should be `false` or an object with other options ([ac57992](https://github.com/ghiscoding/slickgrid-universal/commit/ac57992abd821cdd6fec823464944dadfa1e7b2c)) - by @ghiscoding-SE
* the `devMode` should be `false` or an object with other options ([ad2285a](https://github.com/ghiscoding/slickgrid-universal/commit/ad2285a3890442b28dfc7c668ab1b1376e17d3df)) - by @ghiscoding-SE
* try adding sort icon on non `sortable` column shouldn't throw ([4791fc8](https://github.com/ghiscoding/slickgrid-universal/commit/4791fc89078d9f3212d034fb1d5e43b8bbfffc5d)) - by @ghiscoding-SE

### Features

* convert GroupItemMetadataProvider Formatter to native HTML for CSP ([#1215](https://github.com/ghiscoding/slickgrid-universal/issues/1215)) ([d723856](https://github.com/ghiscoding/slickgrid-universal/commit/d723856777329f2e40fe3a12d3c59e33afd0e3a8)) - by @ghiscoding
* introduce devMode to support nodejs based unit testing ([#1251](https://github.com/ghiscoding/slickgrid-universal/issues/1251)) ([596737d](https://github.com/ghiscoding/slickgrid-universal/commit/596737d52a2ec8c42320152342144ff32191ebfd)) - by @ghiscoding
* remove unnecessary Formatters, replace by `cssClass` ([#1225](https://github.com/ghiscoding/slickgrid-universal/issues/1225)) ([de26496](https://github.com/ghiscoding/slickgrid-universal/commit/de26496aa5dc462869a4a1ff966b32baf86e188b)) - by @ghiscoding
* rewrite all Formatters as native HTML elements ([#1229](https://github.com/ghiscoding/slickgrid-universal/issues/1229)) ([5cb4dd5](https://github.com/ghiscoding/slickgrid-universal/commit/5cb4dd5757adc401ed4e6deab0e41bcd08a827a3)) - by @ghiscoding
* use PubSub Service singleton to subscribe to any SlickEvent ([#1248](https://github.com/ghiscoding/slickgrid-universal/issues/1248)) ([388bd11](https://github.com/ghiscoding/slickgrid-universal/commit/388bd115c1a15f853da8ac943a6e5e3574630438)) - by @ghiscoding

### Performance Improvements

* skip reapplying empty html when target is already empty ([#1230](https://github.com/ghiscoding/slickgrid-universal/issues/1230)) ([ba99fae](https://github.com/ghiscoding/slickgrid-universal/commit/ba99fae664f8a35573f00cf4719f1d70bcb9e37d)) - by @ghiscoding

## [3.7.2](https://github.com/ghiscoding/slickgrid-universal/compare/v3.7.1...v3.7.2) (2023-12-12)

### Bug Fixes

* the `devMode` should be `false` or an object with other options ([ad2285a](https://github.com/ghiscoding/slickgrid-universal/commit/ad2285a3890442b28dfc7c668ab1b1376e17d3df)) - by @ghiscoding-SE
* use !important on CSS text utils ([7fdbeb6](https://github.com/ghiscoding/slickgrid-universal/commit/7fdbeb6c46201ae80d6e71e2df7016735b771bf2)) - by @ghiscoding

## [3.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v3.7.0...v3.7.1) (2023-12-08)

### Bug Fixes

* add missing `devMode` option into `GridOption` interface ([a963223](https://github.com/ghiscoding/slickgrid-universal/commit/a9632239b5773d27b3712f75fdc47f3c5d13406e)) - by @ghiscoding-SE

# [3.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.6.0...v3.7.0) (2023-12-08)

### Bug Fixes

* cell selection range with key combos were incorrect ([#1244](https://github.com/ghiscoding/slickgrid-universal/issues/1244)) ([79d86fe](https://github.com/ghiscoding/slickgrid-universal/commit/79d86fea99258ccf82a5d3d8c684410623e6753b)) - by @ghiscoding
* DraggableGrouping & Select Filter `collectionAsync` mem leaks ([#1247](https://github.com/ghiscoding/slickgrid-universal/issues/1247)) ([7dcf53a](https://github.com/ghiscoding/slickgrid-universal/commit/7dcf53ac4d7873c75e82e01c2b4a806f88d8ff39)) - by @ghiscoding
* **formatters:** show console error on invalid multiple formatters ([#1227](https://github.com/ghiscoding/slickgrid-universal/issues/1227)) ([fd69ac0](https://github.com/ghiscoding/slickgrid-universal/commit/fd69ac01c68496d4e7d5dd2f06186fba961016d9)) - by @ghiscoding
* registered external resouces should keep singleton ref ([#1242](https://github.com/ghiscoding/slickgrid-universal/issues/1242)) ([adf2054](https://github.com/ghiscoding/slickgrid-universal/commit/adf2054bdc8ef7701e6fab78e685d49b8424da29)) - by @ghiscoding

### Features

* **Formatters:** add new `Formatters.iconBoolean` for icon w/truthy val ([#1228](https://github.com/ghiscoding/slickgrid-universal/issues/1228)) ([17ab965](https://github.com/ghiscoding/slickgrid-universal/commit/17ab965102c1f71270ea2423f9d6e0fd4ad73c14)) - by @ghiscoding
* **GraphQL:** Provide ability to specify operationName ([#1224](https://github.com/ghiscoding/slickgrid-universal/issues/1224)) ([4db6c34](https://github.com/ghiscoding/slickgrid-universal/commit/4db6c343fd7ce5f4c81ee0d1df0f964d0aac9d48)) - by @Harsgalt86

# 3.6.0 (2023-11-26)

### Features

* Column.excludeFieldFromQuery, exclude field but keep fields array ([#1217](https://github.com/ghiscoding/slickgrid-universal/issues/1217)) ([85cc514](https://github.com/ghiscoding/slickgrid-universal/commit/85cc514c945c1ad6eadd1a93a2839775a95da261)) - by @Harsgalt86

## [3.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v3.5.0...v3.5.1) (2023-11-13)

### Bug Fixes

* **common:** ms-select-vanilla requires `@types/trusted-types` dep ([#1190](https://github.com/ghiscoding/slickgrid-universal/issues/1190)) ([284a379](https://github.com/ghiscoding/slickgrid-universal/commit/284a3791027423d0d7f45a950e0a3b8a8a684612)) - by @ghiscoding
* improve build & types exports for all targets, Node, CJS/ESM ([#1188](https://github.com/ghiscoding/slickgrid-universal/issues/1188)) ([980fd68](https://github.com/ghiscoding/slickgrid-universal/commit/980fd68f6ce9564bb1fcac5f6ee68fd35f839e8f)) - by @ghiscoding

# [3.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.4.2...v3.5.0) (2023-11-10)

### Bug Fixes

* **common:** SlickCellRangeSelector shouldn't stop editor event bubbling ([#1183](https://github.com/ghiscoding/slickgrid-universal/issues/1183)) ([7bb9d25](https://github.com/ghiscoding/slickgrid-universal/commit/7bb9d25c40c3f7f53be57c45917802e5f426c599)) - by @ghiscoding
* **graphql:** deprecate `isWithCursor` in favor of simpler `useCursor` ([#1187](https://github.com/ghiscoding/slickgrid-universal/issues/1187)) ([7b3590f](https://github.com/ghiscoding/slickgrid-universal/commit/7b3590f323ea2fe3d3f312674205fc94485213fa)) - by @ghiscoding
* **pagination:** should recreate pagination on cursor based changed ([#1175](https://github.com/ghiscoding/slickgrid-universal/issues/1175)) ([c7836aa](https://github.com/ghiscoding/slickgrid-universal/commit/c7836aae4a4ea0892791acc79a7bcb338ddb2038)) - by @ghiscoding
* **styles:** menu command with & without icons aren't aligned ([#1180](https://github.com/ghiscoding/slickgrid-universal/issues/1180)) ([35f040d](https://github.com/ghiscoding/slickgrid-universal/commit/35f040dbd1f2d384aadbfbe351dd0e55f8d34c68)) - by @ghiscoding

### Features

* **common:** add `compoundOperatorAltTexts` grid option ([#1181](https://github.com/ghiscoding/slickgrid-universal/issues/1181)) ([dc0aa5e](https://github.com/ghiscoding/slickgrid-universal/commit/dc0aa5e28351af989e9dd691916af909e3a5fdf5)) - by @ghiscoding
* **GraphQL:** add verbatim search terms to backend services ([#1174](https://github.com/ghiscoding/slickgrid-universal/issues/1174)) ([eadc5ef](https://github.com/ghiscoding/slickgrid-universal/commit/eadc5ef636e8bf331d89f37be4596e7cc534b974)) - by @Harsgalt86

## [3.4.2](https://github.com/ghiscoding/slickgrid-universal/compare/v3.4.1...v3.4.2) (2023-11-02)

**Note:** Version bump only for package slickgrid-universal

## [3.4.1](https://github.com/ghiscoding/slickgrid-universal/compare/v3.4.0...v3.4.1) (2023-11-02)

### Bug Fixes

* **pagination:** add missing setCursorBased() method for dynamic change ([#1171](https://github.com/ghiscoding/slickgrid-universal/issues/1171)) ([886170e](https://github.com/ghiscoding/slickgrid-universal/commit/886170e35f68fe06cfe9e185e2f39d75d8e295f4)) - by @ghiscoding

# [3.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.3.2...v3.4.0) (2023-11-02)

### Bug Fixes

* **common:** `unbindAll` with a group name should remove all tagged ones ([#1152](https://github.com/ghiscoding/slickgrid-universal/issues/1152)) ([5014354](https://github.com/ghiscoding/slickgrid-universal/commit/5014354803d4561409c0f9622ad8bc5093d494cf)), closes [#1150](https://github.com/ghiscoding/slickgrid-universal/issues/1150) - by @ghiscoding
* **common:** calling `bind` with multiple events should add group name ([#1157](https://github.com/ghiscoding/slickgrid-universal/issues/1157)) ([9023b54](https://github.com/ghiscoding/slickgrid-universal/commit/9023b54146b72c0305128484f9fd6f9d1ac47b48)), closes [#1150](https://github.com/ghiscoding/slickgrid-universal/issues/1150) - by @ghiscoding
* **common:** clicking Menu close button should only close current menu ([#1160](https://github.com/ghiscoding/slickgrid-universal/issues/1160)) ([b524ef1](https://github.com/ghiscoding/slickgrid-universal/commit/b524ef1af6c662bc4ebcd87ad95aa99dd077a119)) - by @ghiscoding
* **common:** context menu should close when clicking another cell ([#1163](https://github.com/ghiscoding/slickgrid-universal/issues/1163)) ([bd132c5](https://github.com/ghiscoding/slickgrid-universal/commit/bd132c52a082147c2366b2fade124e145834902f)) - by @ghiscoding
* **common:** disable throwWhenFrozenNotAllViewable w/frozen grids ([#1149](https://github.com/ghiscoding/slickgrid-universal/issues/1149)) ([9a06875](https://github.com/ghiscoding/slickgrid-universal/commit/9a06875d8654c47d97aaaa0fd5191c1bfeae7288)) - by @ghiscoding
* **common:** make sure destroy is a function before calling it ([#1148](https://github.com/ghiscoding/slickgrid-universal/issues/1148)) ([dba9606](https://github.com/ghiscoding/slickgrid-universal/commit/dba96060666a929eb616bcacb492f6f5f3f56106)) - by @ghiscoding
* **common:** mouseover disabled sub-menu shouldn't open it ([#1167](https://github.com/ghiscoding/slickgrid-universal/issues/1167)) ([550f103](https://github.com/ghiscoding/slickgrid-universal/commit/550f1031ca2c56649ed630ab753d757a3fb799fa)) - by @ghiscoding
* **common:** replace `innerHTML: '&times;'` with `textContent: '×'` ([#1156](https://github.com/ghiscoding/slickgrid-universal/issues/1156)) ([e8b2cfb](https://github.com/ghiscoding/slickgrid-universal/commit/e8b2cfb4b3d182de429ba367d1c83b873670fabc)) - by @ghiscoding
* **common:** rollback event capture causing multiple calls ([#1168](https://github.com/ghiscoding/slickgrid-universal/issues/1168)) ([90876c9](https://github.com/ghiscoding/slickgrid-universal/commit/90876c9a57f291271a3510541e4a24a4ef86413c)) - by @ghiscoding
* deprecate HeaderMenu `items` in favor of `commandItems` ([634441c](https://github.com/ghiscoding/slickgrid-universal/commit/634441c34e17a0a11c672df32c71014309efc13e)) - by @ghiscoding
* deprecate HeaderMenu `items` in favor of `commandItems` ([#1159](https://github.com/ghiscoding/slickgrid-universal/issues/1159)) ([2b26d6d](https://github.com/ghiscoding/slickgrid-universal/commit/2b26d6da1232f4ad4a7d0db8ad077b3b2e3c6bd7)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1136](https://github.com/ghiscoding/slickgrid-universal/issues/1136)) ([a755b0f](https://github.com/ghiscoding/slickgrid-universal/commit/a755b0f0ff8af47c6d1d534930b1354fd28a781f)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#1138](https://github.com/ghiscoding/slickgrid-universal/issues/1138)) ([82a602e](https://github.com/ghiscoding/slickgrid-universal/commit/82a602e8c3c25a45979d3e3bbf4766d1bae33f80)) - by @renovate-bot
* **gridMenu:** remove GridMenu from DOM after closing it ([#1169](https://github.com/ghiscoding/slickgrid-universal/issues/1169)) ([87b242f](https://github.com/ghiscoding/slickgrid-universal/commit/87b242fdebd6d8ce838842458e192a6e90de3d80)) - by @ghiscoding
* move `innerHTML` as separate assignment to improve CSP trusted types ([#1162](https://github.com/ghiscoding/slickgrid-universal/issues/1162)) ([9c6a002](https://github.com/ghiscoding/slickgrid-universal/commit/9c6a002666f16b1096d3f928900ad412a4124233)) - by @ghiscoding

### Features

* add `subMenuOpenByEvent` option to open sub-menus via mouseover ([#1161](https://github.com/ghiscoding/slickgrid-universal/issues/1161)) ([609f88b](https://github.com/ghiscoding/slickgrid-universal/commit/609f88b2b80515a540bd7ae1c8366b57bd288dbc)) - by @ghiscoding
* add sub-menu(s) to CellMenu & ContextMenu plugins ([#1141](https://github.com/ghiscoding/slickgrid-universal/issues/1141)) ([bd18af1](https://github.com/ghiscoding/slickgrid-universal/commit/bd18af1ee960f9417cb7625ff8c3fb5d9567d16e)) - by @ghiscoding
* add sub-menu(s) to GridMenu plugin ([#1151](https://github.com/ghiscoding/slickgrid-universal/issues/1151)) ([5178310](https://github.com/ghiscoding/slickgrid-universal/commit/5178310c0247d5524300841aac7aea7c4f3df733)) - by @ghiscoding
* add sub-menu(s) to HeaderMenu plugin ([#1158](https://github.com/ghiscoding/slickgrid-universal/issues/1158)) ([eeab42e](https://github.com/ghiscoding/slickgrid-universal/commit/eeab42e270e53341a8572ab55ed758276a4d30d6)) - by @ghiscoding
* add support for grid inside Shadow DOM ([#1166](https://github.com/ghiscoding/slickgrid-universal/issues/1166)) ([f7b8c46](https://github.com/ghiscoding/slickgrid-universal/commit/f7b8c46593c71b7114ac85610c12ad6187e3f6de)) - by @ghiscoding
* **common:** add group name to `bind` and `unbindAll` methods ([#1150](https://github.com/ghiscoding/slickgrid-universal/issues/1150)) ([6c3b90e](https://github.com/ghiscoding/slickgrid-universal/commit/6c3b90e774906621d5b1584a2372ba633d2366ff)) - by @ghiscoding
* **common:** create ColumnPicker dynamically every time ([#1165](https://github.com/ghiscoding/slickgrid-universal/issues/1165)) ([7e8d80e](https://github.com/ghiscoding/slickgrid-universal/commit/7e8d80e807176ba2064cbb71d06fb53995aae06c)) - by @ghiscoding
* **graphql:** add optional cursor pagination to GraphQL backend service ([#1153](https://github.com/ghiscoding/slickgrid-universal/issues/1153)) ([29579b2](https://github.com/ghiscoding/slickgrid-universal/commit/29579b23ab1e531b3323cbf10eb9e9882e244b8f)) - by @Harsgalt86

## [3.3.2](https://github.com/ghiscoding/slickgrid-universal/compare/v3.3.1...v3.3.2) (2023-10-06)

### Bug Fixes

* **graphql:** column with complex object could throw null pointer exception ([#1130](https://github.com/ghiscoding/slickgrid-universal/issues/1130)) ([f3c85b8](https://github.com/ghiscoding/slickgrid-universal/commit/f3c85b86d3423591844f8bbb2844f7842fefdfa3)) - by @Harsgalt86

## [3.3.1](https://github.com/ghiscoding/slickgrid-universal/compare/v3.3.0...v3.3.1) (2023-10-05)

### Reverts

* Revert "feat: add option to cancel Row Detail opening (#1125)" (#1127) ([5e4b14a](https://github.com/ghiscoding/slickgrid-universal/commit/5e4b14a15e7933d0699ef4c11d6336e76f1af597)), closes [#1125](https://github.com/ghiscoding/slickgrid-universal/issues/1125) [#1127](https://github.com/ghiscoding/slickgrid-universal/issues/1127) - by @ghiscoding

# [3.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.2.2...v3.3.0) (2023-10-05)

### Bug Fixes

* **types:** small TS type fix on DataView setFilter ([1ab0930](https://github.com/ghiscoding/slickgrid-universal/commit/1ab0930213e68110e22b6f89681c4651586c9420)) - by @ghiscoding

### Features

* add option to cancel Row Detail opening ([#1125](https://github.com/ghiscoding/slickgrid-universal/issues/1125)) ([82ba377](https://github.com/ghiscoding/slickgrid-universal/commit/82ba377132d90335ea2bca5bf628ab47841fc913)) - by @ghiscoding
* add pageUp/pageDown/home/end to SlickCellSelection ([#1126](https://github.com/ghiscoding/slickgrid-universal/issues/1126)) ([b7e9e0d](https://github.com/ghiscoding/slickgrid-universal/commit/b7e9e0db9fde184c76cb835858d195ad28657b05)) - by @ghiscoding

## [3.2.2](https://github.com/ghiscoding/slickgrid-universal/compare/v3.2.1...v3.2.2) (2023-09-24)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1113](https://github.com/ghiscoding/slickgrid-universal/issues/1113)) ([37741fe](https://github.com/ghiscoding/slickgrid-universal/commit/37741fe572e866ca5e1c7c53280eb9a1a2da6518)) - by @renovate-bot
* **deps:** update dependency multiple-select-vanilla to ^0.4.10 ([#1098](https://github.com/ghiscoding/slickgrid-universal/issues/1098)) ([ab97b9d](https://github.com/ghiscoding/slickgrid-universal/commit/ab97b9df3205f1a55f69f3722d276c8c71d8fd29)) - by @renovate-bot
* **GridService:** clear any opened highlight timers before disposing ([#1116](https://github.com/ghiscoding/slickgrid-universal/issues/1116)) ([c6a0957](https://github.com/ghiscoding/slickgrid-universal/commit/c6a095702a672e14b442e71be492942c07d6f1e6)) - by @ghiscoding
* **resizer:** resize without container ([#1117](https://github.com/ghiscoding/slickgrid-universal/issues/1117)) ([9013522](https://github.com/ghiscoding/slickgrid-universal/commit/90135223130dacfdd376b56d4cf49437328b08ae)) - by @zewa666

### Reverts

* Revert "chore(deps): update codecov/codecov-action action to v4 (#1105)" (#1107) ([c13aabb](https://github.com/ghiscoding/slickgrid-universal/commit/c13aabb519fe75a7932615b62f29c1ea69149953)), closes [#1105](https://github.com/ghiscoding/slickgrid-universal/issues/1105) [#1107](https://github.com/ghiscoding/slickgrid-universal/issues/1107) - by @ghiscoding

## [3.2.1](https://github.com/ghiscoding/slickgrid-universal/compare/v3.2.0...v3.2.1) (2023-09-05)

### Bug Fixes

* **common:** Select Filter/Editor enableRenderHtml was wrong ([#1096](https://github.com/ghiscoding/slickgrid-universal/issues/1096)) ([1f09eef](https://github.com/ghiscoding/slickgrid-universal/commit/1f09eefaf2dbb13434fd90b54b5361ef9f08116c)) - by @ghiscoding
* **deps:** update dependency conventional-changelog-conventionalcommits to v7 ([#1091](https://github.com/ghiscoding/slickgrid-universal/issues/1091)) ([6c23aef](https://github.com/ghiscoding/slickgrid-universal/commit/6c23aef29ac19735b18bdbfd1d8f51423f249989)) - by @renovate-bot

## [3.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.1.0...v3.2.0) (2023-08-21)

### Features

* **export:** add `autoDetectCellFormat` flag to Excel Export Options ([#1083](https://github.com/ghiscoding/slickgrid-universal/issues/1083)) ([839b09a](https://github.com/ghiscoding/slickgrid-universal/commit/839b09a10ceba889bc96a7f229f58412a6d5649c)) - by @ghiscoding
* **TreeData:** add auto-recalc feature for Tree Totals w/Aggregators ([#1084](https://github.com/ghiscoding/slickgrid-universal/issues/1084)) ([e884c03](https://github.com/ghiscoding/slickgrid-universal/commit/e884c0356595c161b746ca370efa4bd74088c458)) - by @ghiscoding
* **TreeData:** add optional Aggregators to Tree Data grids  ([#1074](https://github.com/ghiscoding/slickgrid-universal/issues/1074)) ([6af5fd1](https://github.com/ghiscoding/slickgrid-universal/commit/6af5fd17b582834b24655b06c34c634a99c93c6e)) - by @ghiscoding

### Bug Fixes

* adding dataset hierarchical item shouldn't cause scroll flickering ([#1076](https://github.com/ghiscoding/slickgrid-universal/issues/1076)) ([8536e0e](https://github.com/ghiscoding/slickgrid-universal/commit/8536e0e04f1168648251f517cb47ea2e7129e231)) - by @ghiscoding
* **common:** Sort Service could throw on 3rd with undefined columnId ([#1059](https://github.com/ghiscoding/slickgrid-universal/issues/1059)) ([1141230](https://github.com/ghiscoding/slickgrid-universal/commit/114123040a6b69d40f928955627121189a6feb75)) - by @ghiscoding
* copying multiple times only kept last undo CellExternalCopyManager ([#1075](https://github.com/ghiscoding/slickgrid-universal/issues/1075)) ([e3beee2](https://github.com/ghiscoding/slickgrid-universal/commit/e3beee208fcd223e911d2d88a15b9d2950267eda)) - by @ghiscoding
* **deps:** update dependency autocompleter to v9 ([#1051](https://github.com/ghiscoding/slickgrid-universal/issues/1051)) ([0e05f2a](https://github.com/ghiscoding/slickgrid-universal/commit/0e05f2a4c9f3c9640a3982b7cfa04ea71cfaab96)) - by @renovate-bot
* **TreeData:** auto-recalc should update totals for collapsed items too ([#1086](https://github.com/ghiscoding/slickgrid-universal/issues/1086)) ([25d39f2](https://github.com/ghiscoding/slickgrid-universal/commit/25d39f277093990f150ec4aa471c079eab73e4b1)) - by @ghiscoding

## [3.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v3.0.1...v3.1.0) (2023-07-20)

### Features

* **common:** add optional `scrollIntoView` to GridService `addItems` ([#1043](https://github.com/ghiscoding/slickgrid-universal/issues/1043)) ([a6d194a](https://github.com/ghiscoding/slickgrid-universal/commit/a6d194a4352f22a23c493250ceef67e5acd86ce4)) - by @ghiscoding

### Bug Fixes

* **deps:** update dependency dompurify to ^3.0.5 ([#1030](https://github.com/ghiscoding/slickgrid-universal/issues/1030)) ([728bc58](https://github.com/ghiscoding/slickgrid-universal/commit/728bc58b6844544479695f29984221c9ea099936)) - by @renovate-bot

* **plugins:** RowMoveManager shouldn't add cssClass when not usable ([#1044](https://github.com/ghiscoding/slickgrid-universal/issues/1044)) ([f25eeec](https://github.com/ghiscoding/slickgrid-universal/commit/f25eeec7a277d4b915d1423f12e688ad8ac98e7c)) - by @ghiscoding

## [3.0.1](https://github.com/ghiscoding/slickgrid-universal/compare/v3.0.0...v3.0.1) (2023-07-01)

### Bug Fixes

* **common:** Select Filter/Editor regular text shouldn't be html encoded ([#1011](https://github.com/ghiscoding/slickgrid-universal/issues/1011)) ([c203a2c](https://github.com/ghiscoding/slickgrid-universal/commit/c203a2ce4d4e5cf6dfb0e05a25f5fd6b0c4cbe4d)), closes [#976](https://github.com/ghiscoding/slickgrid-universal/issues/976) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1016](https://github.com/ghiscoding/slickgrid-universal/issues/1016)) ([c34ed84](https://github.com/ghiscoding/slickgrid-universal/commit/c34ed84c8c5aa20876c70b6350f711e16fe6b965)) - by @renovate-bot
* **deps:** update dependency autocompleter to ^8.0.4 ([#996](https://github.com/ghiscoding/slickgrid-universal/issues/996)) ([3adf3a1](https://github.com/ghiscoding/slickgrid-universal/commit/3adf3a1a4cf960963ce1447617b3f34b68b6ff4d)) - by @renovate-bot
* **deps:** update dependency conventional-changelog-conventionalcommits to v6 ([#990](https://github.com/ghiscoding/slickgrid-universal/issues/990)) ([b3fbcf5](https://github.com/ghiscoding/slickgrid-universal/commit/b3fbcf57556a7eb964782eb967c187f4307323f8)) - by @renovate-bot
* **deps:** update dependency slickgrid to ^4.0.1 ([#1017](https://github.com/ghiscoding/slickgrid-universal/issues/1017)) ([2750816](https://github.com/ghiscoding/slickgrid-universal/commit/2750816b7b669a820362934daa9bbfd5d60f3ac5)) - by @renovate-bot
* **GridState:** calling `getAssociatedGridColumns` should extend column ([#1014](https://github.com/ghiscoding/slickgrid-universal/issues/1014)) ([77cec0c](https://github.com/ghiscoding/slickgrid-universal/commit/77cec0cd052ec3145d73a7a16d0c7f5c663e3901)) - by @ghiscoding
* **GridState:** calling getAssociatedGridColumns should extend column (part2) ([#1015](https://github.com/ghiscoding/slickgrid-universal/issues/1015)) ([3ea1d02](https://github.com/ghiscoding/slickgrid-universal/commit/3ea1d0289ba260325a2592fda42fecce10499525)) - by @ghiscoding
* **grouping:** DraggableGrouping could throw when leaving page ([#1019](https://github.com/ghiscoding/slickgrid-universal/issues/1019)) ([c233a9c](https://github.com/ghiscoding/slickgrid-universal/commit/c233a9c5db1fc06395e75f1bc5bb34ea3431ba1f)) - by @ghiscoding

## [3.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.6.4...v3.0.0) (2023-05-29)

### Follow the [Migration 3.x Guide](https://github.com/ghiscoding/slickgrid-universal/wiki/Migration-to-3.x)

### ⚠ BREAKING CHANGES

* drop jQuery requirement & use multiple-select-vanilla dependency (#976)

### Features

* drop jQuery requirement & use multiple-select-vanilla dependency ([#976](https://github.com/ghiscoding/slickgrid-universal/issues/976)) ([4e3e1d3](https://github.com/ghiscoding/slickgrid-universal/commit/4e3e1d394247be75d1717feece833e200fce21dc)), closes [#919](https://github.com/ghiscoding/slickgrid-universal/issues/919) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#981](https://github.com/ghiscoding/slickgrid-universal/issues/981)) ([349715b](https://github.com/ghiscoding/slickgrid-universal/commit/349715bc4391d2469347fb0d11446ceea8b76444)) - by @renovate-bot

## [3.0.0-beta.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.6.4...v3.0.0-beta.0) (2023-05-20)

### ⚠ BREAKING CHANGES

* drop jQuery requirement (#962)

* **common:** migrate to multiple-select-vanilla (#919)

### Features

* **common:** migrate to multiple-select-vanilla ([#919](https://github.com/ghiscoding/slickgrid-universal/issues/919)) ([bc74207](https://github.com/ghiscoding/slickgrid-universal/commit/bc74207e9b2ec46209e87b126e1fcff596c162af)) - by @ghiscoding
* drop jQuery requirement ([#962](https://github.com/ghiscoding/slickgrid-universal/issues/962)) ([3da21da](https://github.com/ghiscoding/slickgrid-universal/commit/3da21daacc391a0fb309fcddd78442642c5269f6)) - by @ghiscoding

## [2.6.4](https://github.com/ghiscoding/slickgrid-universal/compare/v2.6.3...v2.6.4) (2023-05-20)

### Bug Fixes

* **binding:** remove unnecessary sanitizer in BindingService ([#947](https://github.com/ghiscoding/slickgrid-universal/issues/947)) ([32a9a35](https://github.com/ghiscoding/slickgrid-universal/commit/32a9a35861647510ccb0d3dd14340cd3a1689fc1)) - by @ghiscoding
* **core:** add better aria accessibility missing on menus and checkboxes ([#968](https://github.com/ghiscoding/slickgrid-universal/issues/968)) ([8041c11](https://github.com/ghiscoding/slickgrid-universal/commit/8041c1189afd7460bbcc0226c49086878c3b5f90)) - by @ghiscoding
* **core:** set `wheel` event listener to passive for better perf ([#971](https://github.com/ghiscoding/slickgrid-universal/issues/971)) ([e4417e8](https://github.com/ghiscoding/slickgrid-universal/commit/e4417e865f6fdf4bcb27eebfc476d959a16d47ea)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#975](https://github.com/ghiscoding/slickgrid-universal/issues/975)) ([c4313b0](https://github.com/ghiscoding/slickgrid-universal/commit/c4313b014da67826b46324c2933f923ea90e7088)) - by @renovate-bot
* **deps:** update dependency @faker-js/faker to v8 ([#973](https://github.com/ghiscoding/slickgrid-universal/issues/973)) ([0f2837e](https://github.com/ghiscoding/slickgrid-universal/commit/0f2837e61862016cbbdeef8e4e2517ccfaea2202)) - by @renovate-bot
* **export:** fix negative number exports to Excel ([#977](https://github.com/ghiscoding/slickgrid-universal/issues/977)) ([edf5721](https://github.com/ghiscoding/slickgrid-universal/commit/edf5721007ce0745fc81f3f0261fb7e25340cbc1)) - by @ghiscoding
* SlickDraggableGrouping should hide group elms when dragging ([#965](https://github.com/ghiscoding/slickgrid-universal/issues/965)) ([6601998](https://github.com/ghiscoding/slickgrid-universal/commit/660199896df040a34f8947acf81a5d720d11a8c4)) - by @ghiscoding

## [2.6.3](https://github.com/ghiscoding/slickgrid-universal/compare/v2.6.2...v2.6.3) (2023-03-23)

### Bug Fixes

* **presets:** dynamic columns should be auto-inserted with Grid Presets ([#938](https://github.com/ghiscoding/slickgrid-universal/issues/938)) ([1f9c1c4](https://github.com/ghiscoding/slickgrid-universal/commit/1f9c1c492586f4a0a6582ece4b44bc747e6990c8)) - by @ghiscoding

## [2.6.2](https://github.com/ghiscoding/slickgrid-universal/compare/v2.6.1...v2.6.2) (2023-03-03)

### Bug Fixes

* draggable grouping shouldn't throw error when dynamically changing columns ([#922](https://github.com/ghiscoding/slickgrid-universal/issues/922)) ([07a39dc](https://github.com/ghiscoding/slickgrid-universal/commit/07a39dc3f3b07cd44a39b790737a57f60d967c7c)) - by @dmitov92

## [2.6.1](https://github.com/ghiscoding/slickgrid-universal/compare/v2.6.0...v2.6.1) (2023-02-24)

### Bug Fixes

* **common:** remove jQuery import to avoid duplicate jQuery load ([4622258](https://github.com/ghiscoding/slickgrid-universal/commit/462225835382ecd36dbdb6bc042b38d5171c7ada)), closes [#911](https://github.com/ghiscoding/slickgrid-universal/issues/911) - by @ghiscoding

# [2.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.5.0...v2.6.0) (2023-02-23)

### Bug Fixes

* Edt cell mouseout should save & excel copy buffer should still work ([#917](https://github.com/ghiscoding/slickgrid-universal/issues/917)) ([18ba0fc](https://github.com/ghiscoding/slickgrid-universal/commit/18ba0fc4ed2cb2f678dc4a5486439d59e051a94a)), closes [#901](https://github.com/ghiscoding/slickgrid-universal/issues/901) [#901](https://github.com/ghiscoding/slickgrid-universal/issues/901) - by @ghiscoding
* **tooltip:** only create tooltip on header row/column from title attr ([#915](https://github.com/ghiscoding/slickgrid-universal/issues/915)) ([1d9c185](https://github.com/ghiscoding/slickgrid-universal/commit/1d9c185621ecdaa3a4f7c36f521579cbe5d79989)) - by @ghiscoding

### Features

* **build:** move TypeScript types into a single dist/types folder ([#905](https://github.com/ghiscoding/slickgrid-universal/issues/905)) ([b139c1e](https://github.com/ghiscoding/slickgrid-universal/commit/b139c1e7910f2029ceca58a9d744320ed3ba5372)) - by @ghiscoding

# [2.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.4.1...v2.5.0) (2023-02-17)

### Bug Fixes

* **autocomplete:** Autocomplete drop container should take content width ([#897](https://github.com/ghiscoding/slickgrid-universal/issues/897)) ([9690a38](https://github.com/ghiscoding/slickgrid-universal/commit/9690a38f678ca6f0632b847aebfe93e5b7f0bc12)) - by @ghiscoding
* **build:** package exports prop had invalid ESM import link ([#892](https://github.com/ghiscoding/slickgrid-universal/issues/892)) ([7f95f69](https://github.com/ghiscoding/slickgrid-universal/commit/7f95f698447f8178cb7ceec416c35f4957fddbe9)) - by @ghiscoding
* **common:** Excel copy cell ranges shouldn't lose its cell focus ([#901](https://github.com/ghiscoding/slickgrid-universal/issues/901)) ([1dc8b76](https://github.com/ghiscoding/slickgrid-universal/commit/1dc8b762b4fc8070eec003161fdc9c4ebf60afd2)) - by @ghiscoding
* **deps:** update dependency autocompleter to v8 ([#895](https://github.com/ghiscoding/slickgrid-universal/issues/895)) ([7df225d](https://github.com/ghiscoding/slickgrid-universal/commit/7df225d844ec5629800373da59aeed44eee04e1b)) - by @renovate-bot
* **deps:** update dependency dompurify to v3 ([#907](https://github.com/ghiscoding/slickgrid-universal/issues/907)) ([66c8b4d](https://github.com/ghiscoding/slickgrid-universal/commit/66c8b4d602d88d733070b2189468bf1b6508d7eb)) - by @renovate-bot
* **editor:** comparing select editor value against `['']` isn't valid ([#909](https://github.com/ghiscoding/slickgrid-universal/issues/909)) ([d93fd5f](https://github.com/ghiscoding/slickgrid-universal/commit/d93fd5f163e393c47fad8c8d285a5788b3834adf)) - by @ghiscoding
* **export:** Excel export auto-detect number with Formatters.multiple ([#902](https://github.com/ghiscoding/slickgrid-universal/issues/902)) ([be33a68](https://github.com/ghiscoding/slickgrid-universal/commit/be33a68cadbdaed0c60b00bdcd123f3a4797fb8a)) - by @ghiscoding
* **RowDetail:** Row Detail extension should work with editable grid ([#896](https://github.com/ghiscoding/slickgrid-universal/issues/896)) ([99677f0](https://github.com/ghiscoding/slickgrid-universal/commit/99677f08b9cb383a2b64540700e501c7bdfe9f72)) - by @ghiscoding

### Features

* **build:** add cssnano into postcss to shrink css output ([#903](https://github.com/ghiscoding/slickgrid-universal/issues/903)) ([b1ae2a7](https://github.com/ghiscoding/slickgrid-universal/commit/b1ae2a7a1e3717e83209af1f0d1309113f3cdd12)) - by @ghiscoding

## [2.4.1](https://github.com/ghiscoding/slickgrid-universal/compare/v2.4.0...v2.4.1) (2023-02-04)

### Bug Fixes

* use DOMPurify correct namespace for dts file ([#890](https://github.com/ghiscoding/slickgrid-universal/issues/890)) ([78357bc](https://github.com/ghiscoding/slickgrid-universal/commit/78357bc3247200a281b42e6b8a7e58f8f7ca4132)) - by @ghiscoding

# [2.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.3.0...v2.4.0) (2023-02-04)

### Bug Fixes

* **build:** some TypeScript 5.x related errors ([#886](https://github.com/ghiscoding/slickgrid-universal/issues/886)) ([4aa2f56](https://github.com/ghiscoding/slickgrid-universal/commit/4aa2f56b545f912d04fe4fab553d783164f6fc36)) - by @ghiscoding

### Features

* **dataView:** add option to apply row selection to all pages ([#882](https://github.com/ghiscoding/slickgrid-universal/issues/882)) ([4aac7cb](https://github.com/ghiscoding/slickgrid-universal/commit/4aac7cb7f38c3675a2ad693212152ded94ee2174)) - by @ghiscoding

# [2.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.2.2...v2.3.0) (2023-01-21)

### Bug Fixes

* **filters:** provide flag to disable special chars input filter parsing ([#873](https://github.com/ghiscoding/slickgrid-universal/issues/873)) ([7e35dae](https://github.com/ghiscoding/slickgrid-universal/commit/7e35dae2258c191e76dbdf01ac654f4a54b5b547)) - by @ghiscoding
* **styling:** do not remove ul>li bullet on html root, fixes [#868](https://github.com/ghiscoding/slickgrid-universal/issues/868) ([#872](https://github.com/ghiscoding/slickgrid-universal/issues/872)) ([59fa0ba](https://github.com/ghiscoding/slickgrid-universal/commit/59fa0badad181172bf37a31ecf4ef0f44ee47e8d)) - by @ghiscoding

### Features

* **salesforce:** add Excel Export to Salesforce & upgrade zip to 2.x ([#862](https://github.com/ghiscoding/slickgrid-universal/issues/862)) ([80ff4b7](https://github.com/ghiscoding/slickgrid-universal/commit/80ff4b79d101956334ee99b28e06e71dadf1de70)) - by @ghiscoding

## [2.2.2](https://github.com/ghiscoding/slickgrid-universal/compare/v2.2.1...v2.2.2) (2022-12-24)

### Bug Fixes

* **common:** cell selection in Firefox not working ([#859](https://github.com/ghiscoding/slickgrid-universal/issues/859)) ([41ec4e7](https://github.com/ghiscoding/slickgrid-universal/commit/41ec4e7b8ad2396b2c8a6b5ddc43b23fb13af386)) - by @ghiscoding

## [2.2.1](https://github.com/ghiscoding/slickgrid-universal/compare/v2.2.0...v2.2.1) (2022-12-22)

### Bug Fixes

* **styling:** make Grid Menu item full width instead of max-content ([#858](https://github.com/ghiscoding/slickgrid-universal/issues/858)) ([9c57365](https://github.com/ghiscoding/slickgrid-universal/commit/9c5736540fae98e227fa99b182904a228886f4cb)) - by @ghiscoding

# [2.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.1.3...v2.2.0) (2022-12-21)

### Bug Fixes

* **editors:** Autocomplete list should be using same width as cell width ([#846](https://github.com/ghiscoding/slickgrid-universal/issues/846)) ([0055f8a](https://github.com/ghiscoding/slickgrid-universal/commit/0055f8a925f7ec6e381c9b9b05dccdb405b7a420)) - by @ghiscoding
* **export:** create custom Excel cell format with Formatters.decimal ([#844](https://github.com/ghiscoding/slickgrid-universal/issues/844)) ([a7a626c](https://github.com/ghiscoding/slickgrid-universal/commit/a7a626ccaaa510d084979d38d9a6b5a439f24e6d)) - by @ghiscoding
* **exports:** Date should always export w/Formatter unless false ([#856](https://github.com/ghiscoding/slickgrid-universal/issues/856)) ([1b249e8](https://github.com/ghiscoding/slickgrid-universal/commit/1b249e88e3033ff4c432346ae32ce3183537237b)) - by @ghiscoding
* **formatters:** add all missing Date Formatters ([#855](https://github.com/ghiscoding/slickgrid-universal/issues/855)) ([9d29e59](https://github.com/ghiscoding/slickgrid-universal/commit/9d29e59818ae4e7d3cac692f0479e0147cc2ba8d)) - by @ghiscoding
* **formatters:** Date Formatter should work with Date object ([#854](https://github.com/ghiscoding/slickgrid-universal/issues/854)) ([30b80e2](https://github.com/ghiscoding/slickgrid-universal/commit/30b80e27b209dbafda25963864116d980650a648)) - by @ghiscoding
* **styling:** Grid Menu & Col Picker overflow in Firefox ([#845](https://github.com/ghiscoding/slickgrid-universal/issues/845)) ([9b0aef7](https://github.com/ghiscoding/slickgrid-universal/commit/9b0aef74d569c73e18d64e29034d777315c19cf8)) - by @ghiscoding

### Features

* Excel exporter will now observe if numeric type has dollar formatter. If it does, it will use the dollarFormatter stylesheet. ([#843](https://github.com/ghiscoding/slickgrid-universal/issues/843)) ([ebabbaf](https://github.com/ghiscoding/slickgrid-universal/commit/ebabbafa240f114c7bdbd11d5d29fe1864d5bcba)) - by @austinsimpson
* **exports:** add Excel auto-detect format by field types & formatters ([#848](https://github.com/ghiscoding/slickgrid-universal/issues/848)) ([27a18c4](https://github.com/ghiscoding/slickgrid-universal/commit/27a18c416e71a2a1f418d5c2c850fd331262bf7f)) - by @ghiscoding
* **exports:** add Excel custom cell (column) styling ([#851](https://github.com/ghiscoding/slickgrid-universal/issues/851)) ([dd92d44](https://github.com/ghiscoding/slickgrid-universal/commit/dd92d44e0ac27c94a72c98af314cfa23f525f94c)) - by @ghiscoding
* **exports:** add optional Excel export parser callback functions ([#852](https://github.com/ghiscoding/slickgrid-universal/issues/852)) ([975da5b](https://github.com/ghiscoding/slickgrid-universal/commit/975da5b1d87ac287c1240e7ec88be4760e22ca74)) - by @ghiscoding
* **exports:** add optional file MIME type to Excel export service ([#849](https://github.com/ghiscoding/slickgrid-universal/issues/849)) ([05402e5](https://github.com/ghiscoding/slickgrid-universal/commit/05402e5b3a4cec9306ed21a495cc89c31b3816d8)) - by @ghiscoding
* **formatters:** add Currency Formatter and GroupTotalFormatter ([#850](https://github.com/ghiscoding/slickgrid-universal/issues/850)) ([ad373ab](https://github.com/ghiscoding/slickgrid-universal/commit/ad373abd84468367d43bf4fa0feccb99ae22821c)) - by @ghiscoding

## [2.1.3](https://github.com/ghiscoding/slickgrid-universal/compare/v2.1.2...v2.1.3) (2022-12-08)

### Bug Fixes

* **common:** Date Sorting was shuffling other lines with same dates ([#831](https://github.com/ghiscoding/slickgrid-universal/issues/831)) ([db34213](https://github.com/ghiscoding/slickgrid-universal/commit/db34213bc8594ae12a6fd241f9fb6d6bfd1b8334)) - by @ghiscoding
* **common:** Resizer Service regression still resize container width ([#834](https://github.com/ghiscoding/slickgrid-universal/issues/834)) ([0db8b7e](https://github.com/ghiscoding/slickgrid-universal/commit/0db8b7ec9ecb3c7e88ee6905037da7e13064c60f)) - by @ghiscoding
* **common:** Resizer Service should only resize grid not its container ([#833](https://github.com/ghiscoding/slickgrid-universal/issues/833)) ([7d21233](https://github.com/ghiscoding/slickgrid-universal/commit/7d21233deb16a1bda99799fe54401a8b9410197a)) - by @ghiscoding
* Grid Menu filtering options should be removed when option disabled ([#837](https://github.com/ghiscoding/slickgrid-universal/issues/837)) ([9bc29d2](https://github.com/ghiscoding/slickgrid-universal/commit/9bc29d2682256605dd80475015b85879e1298381)) - by @ghiscoding
* Fix for page being cleared when using copy and paste with selectEditor ([#836](https://github.com/ghiscoding/slickgrid-universal/pull/836)) ([f1cadb33](https://github.com/ghiscoding/slickgrid-universal/commit/f1cadb33d99bcd98bc3c79221fbe55a5b1d72cfd)) - by @austinsimpson

## [2.1.2](https://github.com/ghiscoding/slickgrid-universal/compare/v2.1.1...v2.1.2) (2022-12-02)

### Bug Fixes

* **addons:** do not add special columns twice (like Row Selection) ([#822](https://github.com/ghiscoding/slickgrid-universal/issues/822)) ([a80d6f8](https://github.com/ghiscoding/slickgrid-universal/commit/a80d6f8f2cae674e0a870eb9c450de991cd84837)) - by @ghiscoding
* **addons:** onGroupChanged callback should be executed with Draggable ([#826](https://github.com/ghiscoding/slickgrid-universal/issues/826)) ([35c2631](https://github.com/ghiscoding/slickgrid-universal/commit/35c2631feb00a5b2efe6903e9bfdfe5c95df318e)) - by @ghiscoding
* all querySelector should be specific to a grid UID ([#823](https://github.com/ghiscoding/slickgrid-universal/issues/823)) ([bc2b65c](https://github.com/ghiscoding/slickgrid-universal/commit/bc2b65c676762d21ef45e7b76caf900708c1422f)) - by @ghiscoding
* **common:** remove unused console log ([593928a](https://github.com/ghiscoding/slickgrid-universal/commit/593928af8a7e92ecf2a8c67e4cff4c8e5da58468)) - by @ghiscoding
* **core:** grid service `resetGrid` method wasn't always resetting ([57de9c8](https://github.com/ghiscoding/slickgrid-universal/commit/57de9c85b33d78fcdfbe843ae2067ddcbe430f54)) - by @ghiscoding
* **core:** grid service `resetGrid` method wasn't always resetting ([#829](https://github.com/ghiscoding/slickgrid-universal/issues/829)) ([1ffc382](https://github.com/ghiscoding/slickgrid-universal/commit/1ffc38265006e8b6e584e6de8f6c4fe53c2e2bf8)) - by @ghiscoding
* **styling:** editor clear button should always be centered ([3e9f330](https://github.com/ghiscoding/slickgrid-universal/commit/3e9f3304dc2b02450e859af27af254fee1fbd650)) - by @ghiscoding
* **styling:** focused compound input box-shadow css ([2c50c47](https://github.com/ghiscoding/slickgrid-universal/commit/2c50c47a76556ae4a6f842c483800d5af90637fc)) - by @ghiscoding

## [2.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v2.1.0...v2.1.1) (2022-11-19)

### Bug Fixes

* **plugin:** do not show drag group sort when column is not sortable ([#819](https://github.com/ghiscoding/slickgrid-universal/issues/819)) ([049303b](https://github.com/ghiscoding/slickgrid-universal/commit/049303b0f6d085e7d022a2c87572c9ac90082b3e)) - by @ghiscoding
* **plugins:** rollback PR [#781](https://github.com/ghiscoding/slickgrid-universal/issues/781) to fix regression with Grid Presets ([#820](https://github.com/ghiscoding/slickgrid-universal/issues/820)) ([60e4a29](https://github.com/ghiscoding/slickgrid-universal/commit/60e4a299a2cbdee947b36dbfbb690f22156f8693)) - by @ghiscoding

# [2.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v2.0.0...v2.1.0) (2022-11-17)

### Bug Fixes

* **build:** upgrading to TypeScript 4.9 brought new build issue ([#816](https://github.com/ghiscoding/slickgrid-universal/issues/816)) ([4d46d8a](https://github.com/ghiscoding/slickgrid-universal/commit/4d46d8ab251bd78671140f82cb143b973e5422b3)) - by @ghiscoding
* **common:** changing Slider value(s) should update Tooltip instantly ([#800](https://github.com/ghiscoding/slickgrid-universal/issues/800)) ([9c6be27](https://github.com/ghiscoding/slickgrid-universal/commit/9c6be271a956876edaa03be7bf4bda9821840910)) - by @ghiscoding
* **common:** Slider Range should update both number addons ([#803](https://github.com/ghiscoding/slickgrid-universal/issues/803)) ([3cfd84e](https://github.com/ghiscoding/slickgrid-universal/commit/3cfd84e7ec4e45cf6a4896dc6143da1fecb0402c)) - by @ghiscoding
* **deps:** update dependency autocompleter to v7 ([#804](https://github.com/ghiscoding/slickgrid-universal/issues/804)) ([c298646](https://github.com/ghiscoding/slickgrid-universal/commit/c298646fca64059ca3a59a370f870ad4b3a573da)) - by @renovate-bot
* **deps:** update dependency dompurify to ^2.4.1 ([#806](https://github.com/ghiscoding/slickgrid-universal/issues/806)) ([a33d8fb](https://github.com/ghiscoding/slickgrid-universal/commit/a33d8fbf3e48bfa29b9173f9263620e61608fffb)) - by @renovate-bot
* **editors:** disable browser autofill on the Editors.autocompleter ([#776](https://github.com/ghiscoding/slickgrid-universal/issues/776)) ([fd2cf53](https://github.com/ghiscoding/slickgrid-universal/commit/fd2cf535c0bd941203951c665bb3da00f4a4677e)) - by @ghiscoding
* **editors:** Slider editor track not showing after Slider filter change ([#792](https://github.com/ghiscoding/slickgrid-universal/issues/792)) ([2ad02d2](https://github.com/ghiscoding/slickgrid-universal/commit/2ad02d22cfbb2187df62f0ec19b26f828fec57a6)) - by @ghiscoding
* **filters:** changing Slider value should update tooltip value ([#788](https://github.com/ghiscoding/slickgrid-universal/issues/788)) ([509a31d](https://github.com/ghiscoding/slickgrid-universal/commit/509a31d5630689c6c91cc2cef4e87b8dea72a243)) - by @ghiscoding
* **filters:** Slider default operator should be greater or equal (>=) ([#793](https://github.com/ghiscoding/slickgrid-universal/issues/793)) ([b895864](https://github.com/ghiscoding/slickgrid-universal/commit/b895864bc39a415622ac9f2a4b79565aa3d89179)) - by @ghiscoding
* **styling:** new Slider not flexed correctly ([#799](https://github.com/ghiscoding/slickgrid-universal/issues/799)) ([83a86d0](https://github.com/ghiscoding/slickgrid-universal/commit/83a86d0575a47ed3a11ede31af2a8a3a8186fb9d)) - by @ghiscoding
* **toolip:** left & right align were inverted ([#797](https://github.com/ghiscoding/slickgrid-universal/issues/797)) ([91c4a5c](https://github.com/ghiscoding/slickgrid-universal/commit/91c4a5c61a4f78478929f2be41a17e3e2d210a30)) - by @ghiscoding

### Features

* **addon:** add group by sorting to SlickDraggableGrouping ([#814](https://github.com/ghiscoding/slickgrid-universal/issues/814)) ([962a756](https://github.com/ghiscoding/slickgrid-universal/commit/962a756fb17476221867c977752e28bd1d74f6db)) - by @ghiscoding
* **common:** add "targetSelector" to onFilterChanged & Grid State ([#813](https://github.com/ghiscoding/slickgrid-universal/issues/813)) ([a25791a](https://github.com/ghiscoding/slickgrid-universal/commit/a25791a5d11b73fd88d80ef8a6f788b27d7390ec)) - by @ghiscoding
* **common:** use editorOptions/filterOptions instead of params ([#798](https://github.com/ghiscoding/slickgrid-universal/issues/798)) ([a3c8b6e](https://github.com/ghiscoding/slickgrid-universal/commit/a3c8b6e48dbe3db7eb154837f15ce10780923b32)) - by @ghiscoding
* **core:** expose EventPubSub Service on SlickerGridInstance ([#780](https://github.com/ghiscoding/slickgrid-universal/issues/780)) ([8ad54b5](https://github.com/ghiscoding/slickgrid-universal/commit/8ad54b5739772eb8d96d23e1be04ebb426dfa596)) - by @ghiscoding
* **filters:** add "target" prop to `onBeforeSearchChange` ([#796](https://github.com/ghiscoding/slickgrid-universal/issues/796)) ([c4606fd](https://github.com/ghiscoding/slickgrid-universal/commit/c4606fde3cf206f81ab5f83d150cf3ce29cbfe75)) - by @ghiscoding
* **filters:** add back Slider Range filter in pure JS ([#784](https://github.com/ghiscoding/slickgrid-universal/issues/784)) ([b84525c](https://github.com/ghiscoding/slickgrid-universal/commit/b84525c3c087582854e30b386a1015f6ce3156b4)) - by @ghiscoding
* **filters:** add grid option `skipCompoundOperatorFilterWithNullInput` ([#794](https://github.com/ghiscoding/slickgrid-universal/issues/794)) ([617c88d](https://github.com/ghiscoding/slickgrid-universal/commit/617c88d7432c35b8ac0c0f40066a2f55a58b6d35)) - by @ghiscoding
* **filters:** add Slider filter track filled track color ([#795](https://github.com/ghiscoding/slickgrid-universal/issues/795)) ([5fbd9c9](https://github.com/ghiscoding/slickgrid-universal/commit/5fbd9c9036844e7e88a99fea6a4d1e1f0fd2377a)) - by @ghiscoding
* **plugins:** sync column definitions to user after plugin adds column ([#781](https://github.com/ghiscoding/slickgrid-universal/issues/781)) ([0755b65](https://github.com/ghiscoding/slickgrid-universal/commit/0755b655b7be5911345334e094544a14c3698b51)) - by @ghiscoding
* **tooltip:** add a new "center" position option to SlickCustomTooltip ([#787](https://github.com/ghiscoding/slickgrid-universal/issues/787)) ([b019de5](https://github.com/ghiscoding/slickgrid-universal/commit/b019de50244836a984314ea6e6f5cee639551438)) - by @ghiscoding

### Performance Improvements

* **filters:** merge all date range & compound filters into one class ([#812](https://github.com/ghiscoding/slickgrid-universal/issues/812)) ([ca9adfa](https://github.com/ghiscoding/slickgrid-universal/commit/ca9adfae84ca8fd57b61548b1222ade5a8b9c498)) - by @ghiscoding
* **filters:** merge all input & compound filters into one class ([#809](https://github.com/ghiscoding/slickgrid-universal/issues/809)) ([6d08f4d](https://github.com/ghiscoding/slickgrid-universal/commit/6d08f4dc9fc471b316f375d77fa8ae1805dc9b83)) - by @ghiscoding
* **filters:** merge all Slider filters into one class ([#791](https://github.com/ghiscoding/slickgrid-universal/issues/791)) ([fc4304b](https://github.com/ghiscoding/slickgrid-universal/commit/fc4304b3dd47ac10df65f5b8dda9d8ce5aad8ed9)) - by @ghiscoding

# [2.0.0](https://github.com/ghiscoding/slickgrid-universal/compare/v1.4.0...v2.0.0) (2022-10-17)

⚠️ Breaking Change - Follow the [Migration 2.x Guide](https://github.com/ghiscoding/slickgrid-universal/wiki/Migration-to-2.x)

### Bug Fixes

* **deps:** update all non-major dependencies ([#769](https://github.com/ghiscoding/slickgrid-universal/issues/769)) ([4e05a4b](https://github.com/ghiscoding/slickgrid-universal/commit/4e05a4b977c760511fc90903c0f62673859bd65f)) - by @renovate-bot
* **styling:** fix some styling issues with input groups and Firefox ([#750](https://github.com/ghiscoding/slickgrid-universal/issues/750)) ([1aa849e](https://github.com/ghiscoding/slickgrid-universal/commit/1aa849ea81461dc9bbd7b3bc05a092bb14c88be2)) - by @ghiscoding

### Features

* **common:** BREAKING CHANGE replace jQueryUI with SortableJS in common & DraggableGrouping ([#772](https://github.com/ghiscoding/slickgrid-universal/issues/772)) ([a9db2cc](https://github.com/ghiscoding/slickgrid-universal/commit/a9db2cca965adc7871d7e4d050ae8f3653c84bb4)), closes [#752](https://github.com/ghiscoding/slickgrid-universal/issues/752) [#756](https://github.com/ghiscoding/slickgrid-universal/issues/756) - by @ghiscoding

# [2.0.0-alpha.0](https://github.com/ghiscoding/slickgrid-universal/compare/v1.4.0...v2.0.0-alpha.0) (2022-10-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([#769](https://github.com/ghiscoding/slickgrid-universal/issues/769)) ([4e05a4b](https://github.com/ghiscoding/slickgrid-universal/commit/4e05a4b977c760511fc90903c0f62673859bd65f)) - by @renovate-bot
* **styling:** fix some styling issues with input groups and Firefox ([#750](https://github.com/ghiscoding/slickgrid-universal/issues/750)) ([1aa849e](https://github.com/ghiscoding/slickgrid-universal/commit/1aa849ea81461dc9bbd7b3bc05a092bb14c88be2)) - by @ghiscoding

## ⚠️ Breaking Change

### - Features

* **common:** replace jQueryUI Autocomplete with Kradeen Autocomplete ([#752](https://github.com/ghiscoding/slickgrid-universal/issues/752)) ([991d29c](https://github.com/ghiscoding/slickgrid-universal/commit/991d29c4c8c85d800d69c4ba16d608d7a20d2a90)) - by @ghiscoding
* **common:** remove & replace jQueryUI with SortableJS in common & SlickDraggableGrouping ([#756](https://github.com/ghiscoding/slickgrid-universal/issues/756)) ([b1c5a84](https://github.com/ghiscoding/slickgrid-universal/commit/b1c5a84bb9a10ff805dfd13996ecf60dae3ab609)) - by @ghiscoding

# [1.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.7...v1.4.0) (2022-08-15)

### Bug Fixes

* **bundle:** fetch API isn't always an instance of Response ([#744](https://github.com/ghiscoding/slickgrid-universal/issues/744)) ([72a6f24](https://github.com/ghiscoding/slickgrid-universal/commit/72a6f2489a88974c8f5faf0041184ac78d6c7caa)) - by @ghiscoding
* **collectionAsync:** hidden column does not load edit field selection ([#742](https://github.com/ghiscoding/slickgrid-universal/issues/742)) ([763c61c](https://github.com/ghiscoding/slickgrid-universal/commit/763c61cfa7e82dd82b88f22db3eb47dc274a5eb3)) - by @mcallegario
* **common:** duplicate translation namespace prefix, fixes [#738](https://github.com/ghiscoding/slickgrid-universal/issues/738) ([#739](https://github.com/ghiscoding/slickgrid-universal/issues/739)) ([ed6b0cc](https://github.com/ghiscoding/slickgrid-universal/commit/ed6b0cc4f664e27830357ac45d523d0571c94bce)) - by @someusersomeuser
* **demo:** edit outline should follow on filter/pagination changed ([3e9a6c7](https://github.com/ghiscoding/slickgrid-universal/commit/3e9a6c7538af5e714cc20ec5926f343912e63b20)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#740](https://github.com/ghiscoding/slickgrid-universal/issues/740)) ([c8acb65](https://github.com/ghiscoding/slickgrid-universal/commit/c8acb6542a768b2a2b4e0ea0e1f71533d7077927)) - by @renovate-bot
* **filters:** fetch API isn't always an instance of Response ([#746](https://github.com/ghiscoding/slickgrid-universal/issues/746)) ([11be5c2](https://github.com/ghiscoding/slickgrid-universal/commit/11be5c2f9554c8fad2b984864ec7180698d02d19)), closes [#744](https://github.com/ghiscoding/slickgrid-universal/issues/744) - by @ghiscoding
* **utils:** the `isObject` method was not always correct ([#745](https://github.com/ghiscoding/slickgrid-universal/issues/745)) ([9b09e4a](https://github.com/ghiscoding/slickgrid-universal/commit/9b09e4aa2ca102100a113d4e2996f80c75aa6c2f)) - by @ghiscoding

### Features

* **common:** remove jquery-ui-dist from deps, use jquery-ui only ([#733](https://github.com/ghiscoding/slickgrid-universal/issues/733)) ([b89d1f1](https://github.com/ghiscoding/slickgrid-universal/commit/b89d1f169bfde21d8a46520aed580c12db5f668f)) - by @ghiscoding
* **common:** update title prop on change event for Slider Filter/Editor ([#743](https://github.com/ghiscoding/slickgrid-universal/issues/743)) ([0ca6f3f](https://github.com/ghiscoding/slickgrid-universal/commit/0ca6f3f4d8894d4bb9459cabca9a3492e7cca0ad)) - by @ghiscoding

## [1.3.7](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.6...v1.3.7) (2022-08-02)

### Bug Fixes

* **service:** should be able to update dataview item not shown in grid ([#730](https://github.com/ghiscoding/slickgrid-universal/issues/730)) ([dc88c87](https://github.com/ghiscoding/slickgrid-universal/commit/dc88c870e046e904b160546239ab2d403237d98a)) - by @ghiscoding
* **uilts:** able to use setDeepValue on undefined/empty object ([#732](https://github.com/ghiscoding/slickgrid-universal/issues/732)) ([e370eef](https://github.com/ghiscoding/slickgrid-universal/commit/e370eef758a7e5fe20e87729bc407ca2bdd55504)) - by @ghiscoding

## [1.3.6](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.5...v1.3.6) (2022-07-28)

### Bug Fixes

* **deps:** loosen up RxJS min version to avoid interface out of sync ([54ef4ad](https://github.com/ghiscoding/slickgrid-universal/commit/54ef4ad72b441ea9eacb45f4d46da0b6965bb90c)) - by @ghiscoding

## [1.3.5](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.4...v1.3.5) (2022-07-28)

### Bug Fixes

* **build:** use `workspace:~` to avoid multiple versions d/l on ext libs ([3ca1943](https://github.com/ghiscoding/slickgrid-universal/commit/3ca1943f1247e66d3213fb5edeed7e7246032767)) - by @ghiscoding

## [1.3.4](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.3...v1.3.4) (2022-07-28)

### Bug Fixes

* **deps:** update dependency jquery-ui to ^1.13.2 ([#720](https://github.com/ghiscoding/slickgrid-universal/issues/720)) ([8351f14](https://github.com/ghiscoding/slickgrid-universal/commit/8351f144192ec5e91ad52678787a448cf42f975f)) - by @renovate-bot
* **utils:** setDeepValue should accept array properties ([#728](https://github.com/ghiscoding/slickgrid-universal/issues/728)) ([0dedeba](https://github.com/ghiscoding/slickgrid-universal/commit/0dedeba76ac817f73320778e63c1987a1708360e)), closes [SO](https://github.com//stackoverflow.com/questions/62423893/in-slick-grid-inline-edit-i-cant-able-to-get-the-entire-object/73153946/issues/73153946) - by @ghiscoding

## [1.3.3](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.2...v1.3.3) (2022-07-07)

### Bug Fixes

* **common:** remove dispose method from container service abstract class ([838fc54](https://github.com/ghiscoding/slickgrid-universal/commit/838fc54f72782aa5187644a134063a125c01e12e))

## [1.3.2](https://github.com/ghiscoding/slickgrid-universal/compare/v1.3.0...v1.3.2) (2022-07-06)

### Bug Fixes

* **composite:** selected row count always 0 on mass-selected ([#712](https://github.com/ghiscoding/slickgrid-universal/issues/712)) ([ec42dc7](https://github.com/ghiscoding/slickgrid-universal/commit/ec42dc753fbf8c84040e252f328e51ea4a98cedf))
* **deps:** update all non-major dependencies ([230291c](https://github.com/ghiscoding/slickgrid-universal/commit/230291c94506fdd12e7f843a3d7f324922ef97f6))

# [1.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v1.2.6...v1.3.0) (2022-06-18)

### Bug Fixes

* **deps:** add missing depency in vanilla bundle package ([fa08fe6](https://github.com/ghiscoding/slickgrid-universal/commit/fa08fe6f097461c2bf8029307e59631738b1654b))
* **deps:** add missing dependencies in child package ([97d0230](https://github.com/ghiscoding/slickgrid-universal/commit/97d02306899e583779c3b6d5b219b2798a5f9cfd))
* **deps:** update all non-major dependencies ([5097cea](https://github.com/ghiscoding/slickgrid-universal/commit/5097ceae88c0ea212e0aa6ea2a5b1020368f3216))
* **deps:** update yarn lock file ([0bd337f](https://github.com/ghiscoding/slickgrid-universal/commit/0bd337ffcae800ae91670b886ebfd1ef155c80c1))
* **deps:** use chore dependency package name ([2fce29c](https://github.com/ghiscoding/slickgrid-universal/commit/2fce29c5e64f160203529b5bf9435562cf5f5941))

### Features

* **core:** upgrade to jQuery 3.6 and jQuery-UI 1.13 ([84b09dc](https://github.com/ghiscoding/slickgrid-universal/commit/84b09dc8ba7c78c14e0ae563cd560eec46973a4b))

## [1.2.6](https://github.com/ghiscoding/slickgrid-universal/compare/v1.2.5...v1.2.6) (2022-03-19)

### Bug Fixes

* **core:** use latest Flatpickr version to fix leak in it ([0f68f51](https://github.com/ghiscoding/slickgrid-universal/commit/0f68f5131e227abfaf2dcaa790dda53a235d95fe))

## [1.2.5](https://github.com/ghiscoding/slickgrid-universal/compare/v1.2.4...v1.2.5) (2022-03-06)

### Bug Fixes

* **utilities:** check if the normalize function exists ([00c1c92](https://github.com/ghiscoding/slickgrid-universal/commit/00c1c9255165ff31cbab444d9bfc06818765bcd5))

## [1.2.4](https://github.com/ghiscoding/slickgrid-universal/compare/v1.2.3...v1.2.4) (2022-02-15)

### Bug Fixes

* **core:** rollback node/npm minimum engine versions ([7fcaecd](https://github.com/ghiscoding/slickgrid-universal/commit/7fcaecdf5087e1414037832962ec9ea5365aca41))

## [1.2.3](https://github.com/ghiscoding/slickgrid-universal/compare/v1.2.1...v1.2.3) (2022-02-14)

### Bug Fixes

* **core:** deleting Slicker object caused issue with cache ([3f3e261](https://github.com/ghiscoding/slickgrid-universal/commit/3f3e261c1855e7eb695e00a105b7c797462ed298)), closes [#606](https://github.com/ghiscoding/slickgrid-universal/issues/606)
* **editors:** select editor should call save only once ([d111c2f](https://github.com/ghiscoding/slickgrid-universal/commit/d111c2f7799151236c6053d7a5288d1fdd530550))
* **resizer:** use default resize when resizeByContent has no data ([8499b61](https://github.com/ghiscoding/slickgrid-universal/commit/8499b61b5cc6365af0035d254a9487c79b74bd7f))
* **selections:** selected rows doesn't update when hidden column shown ([0d1cf29](https://github.com/ghiscoding/slickgrid-universal/commit/0d1cf294e8ae944672a9c9a2cece1de553c2f973)), closes [#661](https://github.com/ghiscoding/slickgrid-universal/issues/661)

* **styling:** add pointer cursor on ms-filter, avoid Bootstrap override ([11e1e12](https://github.com/ghiscoding/slickgrid-universal/commit/11e1e12115896e73096e10b34575e4e8ebe5b819))

## [1.2.1](https://github.com/ghiscoding/slickgrid-universal/compare/v1.2.0...v1.2.1) (2022-01-18)

### Bug Fixes

* **memory:** clear & dispose of grid to avoid mem leaks & detached elm ([7035db5](https://github.com/ghiscoding/slickgrid-universal/commit/7035db5f878187f6fb8b9d2effacb7443f25e2c9))
* **odata:** fix range filtering with ".." ([b07af88](https://github.com/ghiscoding/slickgrid-universal/commit/b07af88c6d2912f58e976a428927e63c9fdffbad))
* **odata:** fix range filtering with ".." ([d14d3e9](https://github.com/ghiscoding/slickgrid-universal/commit/d14d3e9f92fad2c14a7227b8f822dffc79c8934c))

# [1.2.0](https://github.com/ghiscoding/slickgrid-universal/compare/v1.1.1...v1.2.0) (2022-01-06)

### Bug Fixes

* **build:** optimize dev watch ([ab7d405](https://github.com/ghiscoding/slickgrid-universal/commit/ab7d405ecffc047e9bd4289dd796899c94c0db62))
* **demo:** latest change with Filter container breaks other demos ([129cc78](https://github.com/ghiscoding/slickgrid-universal/commit/129cc78ac34ad632f2a265d49a631e04b119250b))
* **dev:** optimize webpack dev watch ([1340c51](https://github.com/ghiscoding/slickgrid-universal/commit/1340c51b7e2554e9c29ebb9b8ab9b27a3f20cfe9))
* **filter:** add the "filled" class for styling purposes ([ea7974a](https://github.com/ghiscoding/slickgrid-universal/commit/ea7974a9a7d54150c16d22ccb8008c692faf6132))
* **filter:** add the "filled" class for styling purposes -  better code ([4a650cd](https://github.com/ghiscoding/slickgrid-universal/commit/4a650cd269852ab20088b274939e89b2cfc96ec8))
* **filter:** add the "filled" class for styling purposes - ajust code format ([abe481e](https://github.com/ghiscoding/slickgrid-universal/commit/abe481e0cd11bfe204399814c1be0eeb66d3f91a))
* **filter:** add the "filled" class for styling purposes - ajust format ([fc8c899](https://github.com/ghiscoding/slickgrid-universal/commit/fc8c8992381b001d6ada449352d7b66c6ca08e00))
* **filter:** update multiple-select to fix select filtering ([63dcd08](https://github.com/ghiscoding/slickgrid-universal/commit/63dcd0873026fb8ba036ca52ba31f583d6ad136f)), closes [#865](https://github.com/ghiscoding/slickgrid-universal/issues/865)
* **plugins:** Draggable Grouping Toggle All should follow `collapsed` ([7fedfa1](https://github.com/ghiscoding/slickgrid-universal/commit/7fedfa1129e12a3bf665efe0bd9160b6a7a1b6a9))
* **services:** unsubscribe shouldn't remove when poping out of array ([e841da9](https://github.com/ghiscoding/slickgrid-universal/commit/e841da9df7a23bf7b789e4a13803488ab479ff15))

### Features

* **binding:** make Binding Service a little smarter ([98a7661](https://github.com/ghiscoding/slickgrid-universal/commit/98a766173638246b6a17e31812929a9bba1eb52b))
* **composite:** add new `validateMassUpdateChange` callback & bug fixes ([#603](https://github.com/ghiscoding/slickgrid-universal/issues/603)) ([2c1559b](https://github.com/ghiscoding/slickgrid-universal/commit/2c1559b7a3b0b1a642a664e59a025ce78a747946))
* **demo:** add new Example to demo Real-time Market Trading ([e50434a](https://github.com/ghiscoding/slickgrid-universal/commit/e50434ac3dab98644e23266c81d09b3789ea7de4))
* **filters:** change-filter-element-Container ([31c6e54](https://github.com/ghiscoding/slickgrid-universal/commit/31c6e54a3b2e0d135d8407c74b7bfa329a85e0c5))
* **filters:** change-filter-element-Container ([d455d27](https://github.com/ghiscoding/slickgrid-universal/commit/d455d2781f19fc9865600b6123f679ab3526cf04))
* **filters:** change-filter-element-Container ([704c52a](https://github.com/ghiscoding/slickgrid-universal/commit/704c52a1d5dec9fedbe837ceca41b96a0d673061))
* **filters:** change-filter-element-Container-ajust-code-format ([efb0189](https://github.com/ghiscoding/slickgrid-universal/commit/efb0189b0ce357b07025e2f9f29717a41128ab6b))
* **filters:** change-filter-element-Container-ajust-test ([268ccb4](https://github.com/ghiscoding/slickgrid-universal/commit/268ccb4d6be916959f2eadd87d7c506dff1df472))
* **filters:** change-filter-element-Container-data-test ([78c3ec7](https://github.com/ghiscoding/slickgrid-universal/commit/78c3ec757a71388eafd0b90e6c48d86f85b0e9db))
* **filters:** change-filter-element-Container-Example ([369c6ef](https://github.com/ghiscoding/slickgrid-universal/commit/369c6ef27e639147a755fb1289abcb2eed307153))
* **filters:** change-filter-element-Container-test ([61e29c5](https://github.com/ghiscoding/slickgrid-universal/commit/61e29c5851487f7470e6f631c890c346f07ed242))
* **filters:** filter-element-Container- DOMPurify ([3749fc4](https://github.com/ghiscoding/slickgrid-universal/commit/3749fc48387412abefe69414db6060d947a704b5))
* **filters:** inclusion of the modal filter in example 7 ([1ac2da9](https://github.com/ghiscoding/slickgrid-universal/commit/1ac2da9da5540a5653ac72b825ad6624b331aa8f))
* **filters:** modal-filter-example ([ab46202](https://github.com/ghiscoding/slickgrid-universal/commit/ab46202bfbd99497af39830cf59068682f5f8bd1))
* **plugins:** Apply auto scroll when dragging on RowMoveManager plugin ([1c14a4f](https://github.com/ghiscoding/slickgrid-universal/commit/1c14a4fd06693425be52e91f405d1c8739699627)), closes [#662](https://github.com/ghiscoding/slickgrid-universal/issues/662)
* **selection:** auto-scroll the viewport when dragging with selection ([ecd9c57](https://github.com/ghiscoding/slickgrid-universal/commit/ecd9c57bd6c1315e2358722785a87582ec939f85)), closes [#656](https://github.com/ghiscoding/slickgrid-universal/issues/656)
* **services:** add `skipError` to CRUD methods in Grid Service ([869ed87](https://github.com/ghiscoding/slickgrid-universal/commit/869ed87bfa4e60d089138bcba1da5f4bb120e73b))
* **services:** add extra features to EventPubSub Service ([9bd02b5](https://github.com/ghiscoding/slickgrid-universal/commit/9bd02b5d92bcf6aaf89a828c4e6496a24e795c53))

## [1.1.1](https://github.com/ghiscoding/slickgrid-universal/compare/v1.1.0...v1.1.1) (2021-12-11)

### Bug Fixes

* **build:** bump version manually bcoz of previous force push ([5e9a610](https://github.com/ghiscoding/slickgrid-universal/commit/5e9a610ad01d752673856591f9b5de73b0ece0e9))

# [1.1.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.19.2...v1.1.0) (2021-12-11)

### Bug Fixes

* **build:** add DOM purify optional default import to fix rollup builds ([73bc3c0](https://github.com/ghiscoding/slickgrid-universal/commit/73bc3c0756cf6d28b292f0162afffc06412a126e))
* **build:** DOMPurify import fix for all framework ([c551d0c](https://github.com/ghiscoding/slickgrid-universal/commit/c551d0c64d4c7325578acf4feb5d22132c7d7f91))
* **comp:** replace `prepend` not supported in IE/Salesforce ([b210f9d](https://github.com/ghiscoding/slickgrid-universal/commit/b210f9d6a7e13f7ca69330955b674b9786dd29bb))
* **comp:** replace `prepend` not supported in IE/Salesforce ([13bd9a4](https://github.com/ghiscoding/slickgrid-universal/commit/13bd9a4f8c4fdaedccc65db7100527be0e84eb00))
* **context:** remove fixed width on ContextMenu use auto instead ([403679b](https://github.com/ghiscoding/slickgrid-universal/commit/403679be5ca8547b53ed2525a4017923302afae7))
* **context:** strip hidden special chars on context menu Copy command ([5d81644](https://github.com/ghiscoding/slickgrid-universal/commit/5d81644a194b66e7fb5efc550a08962d8087f0e3))
* **context:** strip hidden special chars on context menu Copy command ([f94ca83](https://github.com/ghiscoding/slickgrid-universal/commit/f94ca834b1fdee94e4e44bdc3d245956a4437de6))
* **docs:** fix a typo in readme to force push a release ([00eba2e](https://github.com/ghiscoding/slickgrid-universal/commit/00eba2ec3f14492b822082ccfc1724450a25b9c7))
* **filters:** remove Filters from DOM after header row gets destroyed ([3f08162](https://github.com/ghiscoding/slickgrid-universal/commit/3f08162cd8b5fbb407c77b6dc441e60239ba5788))
* **locales:** add missing text & remove global config texts fix Locales ([655a872](https://github.com/ghiscoding/slickgrid-universal/commit/655a872d7160ab53530f8e2fdc575817af782b5d))
* **plugin:** Copy command from Context Menu should work with numbers ([9d36491](https://github.com/ghiscoding/slickgrid-universal/commit/9d36491c407beb0fdc53588ffc6264306fab607a))
* **plugin:** providing usability override via grid option should work ([6446a10](https://github.com/ghiscoding/slickgrid-universal/commit/6446a1061d7d0126cfe655518b7179d93356aa83)), closes [#555](https://github.com/ghiscoding/slickgrid-universal/issues/555)
* **plugins:** remove invalid export for build to work ([9353022](https://github.com/ghiscoding/slickgrid-universal/commit/9353022593ba9b16e34a8b3dd3ad62bc5b5e7569))
* **styling:** better support of auto width on drop menu ([8a48dd2](https://github.com/ghiscoding/slickgrid-universal/commit/8a48dd2a224c757534a631e88a4864e151496438))
* **styling:** Grid Menu Title not aligned correctly with Bootstrap ([e2b991f](https://github.com/ghiscoding/slickgrid-universal/commit/e2b991fb05b8ca94e5a0e3986aabaefc7bc245fb))
* **styling:** slightly off Autocomplete position ([cd03f67](https://github.com/ghiscoding/slickgrid-universal/commit/cd03f67f50db301cfe74a1e20efd998102bcf3bf))
* **styling:** tweak & fix all styling with Salesforce & other frameworks ([86dbb76](https://github.com/ghiscoding/slickgrid-universal/commit/86dbb76b439a99773a3fe6fd154440eacb20d510))
* **tree:** reset to initial tree sort when calling "Clear all Sorting" ([8bd3f4f](https://github.com/ghiscoding/slickgrid-universal/commit/8bd3f4f68247681f8eb57e7aabd59b636face7e7))
* **treeGrid:** Bug in onCellClick event ([42155af](https://github.com/ghiscoding/slickgrid-universal/commit/42155af12b0808fc95d5f1c00fcec9bfaef64c44))
* apply fixes & refactoring after testing in Aurelia-Slickgrid ([038fa3f](https://github.com/ghiscoding/slickgrid-universal/commit/038fa3f56f202465f2b40af57e8acf752fe31f60))
* switch normal/frozen should always show Grid Menu on far right ([6bef090](https://github.com/ghiscoding/slickgrid-universal/commit/6bef0901652a2bdbf661cf5a0fc0d9a7c325a44a))
* translation wasn't working with context menu ([889e443](https://github.com/ghiscoding/slickgrid-universal/commit/889e44387279c7834944600417c0c2da11b7991f))

### Features

* **build:** create `salesforce-vanilla-bundle` standalone package ([214d8e7](https://github.com/ghiscoding/slickgrid-universal/commit/214d8e77646d3fdac278cf18227c96f346c94522))
* **controls:** add `minHeight` option to ColumnPicker/GridMenu ([cfcfc85](https://github.com/ghiscoding/slickgrid-universal/commit/cfcfc8588b854530425f2bea19e8aa7c5256d059))
* **controls:** convert and add ColumnPicker into Slickgrid-Universal ([1f937b9](https://github.com/ghiscoding/slickgrid-universal/commit/1f937b9a3abe43cf1a2bb1f52ba625c34431e328))
* **controls:** move external Grid Menu into Slickgrid-Universal ([40adff4](https://github.com/ghiscoding/slickgrid-universal/commit/40adff49c2a74769823dfbed3d32b239608e2a59))
* **core:** add TS utility to infer extension instance by name ([3f4f65f](https://github.com/ghiscoding/slickgrid-universal/commit/3f4f65fb1c4f01cddca0e356a0a770b575a7384a))
* **plugins:** add all Cell Range/Selection plugins into Universal ([3b4ddca](https://github.com/ghiscoding/slickgrid-universal/commit/3b4ddcaff6e2e8db5804b995ff2282f306cc1a7a))
* **plugins:** add extra callback methods to checkbox selector ([#570](https://github.com/ghiscoding/slickgrid-universal/issues/570)) ([a9245f9](https://github.com/ghiscoding/slickgrid-universal/commit/a9245f920397bab0ef5105404babe8443654785c))
* **plugins:** add Row Detail plugin final code & tests ([045ea6d](https://github.com/ghiscoding/slickgrid-universal/commit/045ea6d0e49e55163edcbe1ec6e796f51349667b))
* **plugins:** make it possible to use both Header Button/Menu together ([965bd58](https://github.com/ghiscoding/slickgrid-universal/commit/965bd588aeba7528031f309020bdfd3c611ebeab))
* **plugins:** move Checkbox and Row Selection plugins to universal ([06f0ab1](https://github.com/ghiscoding/slickgrid-universal/commit/06f0ab155a2f0ee06681d3e94780397c5e4f9f67))
* **plugins:** move external Cell Menu into Slickgrid-Universal ([6f34c10](https://github.com/ghiscoding/slickgrid-universal/commit/6f34c10b9a8522ae430e13c9519083451bf71ebf))
* **plugins:** move external cell related plugins to universal ([11e15d8](https://github.com/ghiscoding/slickgrid-universal/commit/11e15d88360b7b30ca7ab94624a7928201f15945))
* **plugins:** move external Context Menu into Slickgrid-Universal ([2170bb4](https://github.com/ghiscoding/slickgrid-universal/commit/2170bb4e3f02ef6f45ad13a1c59730047942651e))
* **plugins:** move external Draggable Grouping into Slickgrid-Universal ([8e6eb48](https://github.com/ghiscoding/slickgrid-universal/commit/8e6eb4881741313b7d582d2e3d17ffef582ecb35))
* **plugins:** move external GroupItemMetataProvider into Universal ([8f18c7d](https://github.com/ghiscoding/slickgrid-universal/commit/8f18c7d3d616e4cd72eb5478d544ec241c53154f))
* **plugins:** move external Header Button into Slickgrid-Universal ([69711ad](https://github.com/ghiscoding/slickgrid-universal/commit/69711aded5aa835091789800214f82cd7c72753e))
* **plugins:** move external Header Menu into Slickgrid-Universal ([aeba480](https://github.com/ghiscoding/slickgrid-universal/commit/aeba4801fdb5cba3976984f5c591be8c1ad97e4b))
* **plugins:** move Row Detail View plugin to universal ([9700ff4](https://github.com/ghiscoding/slickgrid-universal/commit/9700ff49132e9408b808f916f634976d80e12579))
* **plugins:** move Row Detail View plugin to universal ([fb327a6](https://github.com/ghiscoding/slickgrid-universal/commit/fb327a6abe85b86683572cde2a550de43a01f9e1))
* **plugins:** move Row Move Manager plugin to universal ([b19b2ed](https://github.com/ghiscoding/slickgrid-universal/commit/b19b2ed2da669662fbbdcf9fdefac243132909b2))
* **plugins:** replace AutoTooltips Extension by plugin ([80df14d](https://github.com/ghiscoding/slickgrid-universal/commit/80df14da9b66e9e1b8314e5adb1b96890cc7baa1))
* **plugins:** show bullet when command menu icon missing ([cbe580a](https://github.com/ghiscoding/slickgrid-universal/commit/cbe580a97313b7b90e287586b4a6420f0a983f20))
* **selection:** add `caller` property to `onSelectedRowsChanged` event ([cc5f4ae](https://github.com/ghiscoding/slickgrid-universal/commit/cc5f4aec7334b6d001bde55dacf83722c3b2763b))
* **utils:** replace ext lib `assign-deep` by local `deepMerge` util ([2f56bd3](https://github.com/ghiscoding/slickgrid-universal/commit/2f56bd3571d9c5fb689a09d21cfb3813f5b70e89))

## [0.19.2](https://github.com/ghiscoding/slickgrid-universal/compare/v0.19.1...v0.19.2) (2021-11-19)

### Bug Fixes

* **build:** add DOM purify optional default import to fix rollup builds ([3bd335d](https://github.com/ghiscoding/slickgrid-universal/commit/3bd335dd62d0829c1581ca0fde560c93dcd84458))
* **resizer:** use autosize width when total width smaller than viewport ([555fb0c](https://github.com/ghiscoding/slickgrid-universal/commit/555fb0cb793c111de837ffe6e9f212fcbf5ed701))
* **translation:** add new UNFREEZE_COLUMNS to fix translation ([0010861](https://github.com/ghiscoding/slickgrid-universal/commit/001086165434f619f1e90f664e2185b77fb6a92e))
* **translation:** add new UNFREEZE_COLUMNS to fix translation ([22ed231](https://github.com/ghiscoding/slickgrid-universal/commit/22ed2313c45587f2ebdb279c9e47df881c6f83d6))

## [0.19.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.19.0...v0.19.1) (2021-11-15)

### Bug Fixes

* **build:** typo on script package name to rename ([76cee09](https://github.com/ghiscoding/slickgrid-universal/commit/76cee094f4ef771ebfdb79386c3e8577f89d397e))
* **context:** strin hidden special chars on context menu Copy command ([221c05d](https://github.com/ghiscoding/slickgrid-universal/commit/221c05d8d6345d090074c92e423071888e4a2686))
* **context:** when copying use opacity 0 on temp element ([3f0896f](https://github.com/ghiscoding/slickgrid-universal/commit/3f0896fab30aa5a3da278912f00272ce434b8c15))
* **export:** sanitize any html that could exist in header titles ([abdae52](https://github.com/ghiscoding/slickgrid-universal/commit/abdae52822c4496286a653ed84be964213e1d32f))
* **subscriptions:** unsubscribe every subcriptions while disposing comp ([bf0dcd4](https://github.com/ghiscoding/slickgrid-universal/commit/bf0dcd4963171b703f07e705aac7230402c84dbf))
* **tree:**  reset to initial tree sort when calling "Clear all Sorting" ([984e3a7](https://github.com/ghiscoding/slickgrid-universal/commit/984e3a7bf0bf734f035514d32d44c6164c6fdab1))

# [0.19.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.18.0...v0.19.0) (2021-10-28)

### Bug Fixes

* **frozen:** calling `setPinning` with empty object/null should clear it ([48b11f7](https://github.com/ghiscoding/slickgrid-universal/commit/48b11f74f2ce6541b6e6e03bf7fe194e5be96d0e))
* **style:** remove unnecessary css source map ([4e6fc08](https://github.com/ghiscoding/slickgrid-universal/commit/4e6fc085abe19389d28bf7a8cea3f83859582bdc))
* **styling:** cleanup CSS files to ship smaller bundle ([69b18bf](https://github.com/ghiscoding/slickgrid-universal/commit/69b18bf3505fc5538de878b7dbf33104faa8b11a))
* **tree:** Grid State should have Tree Data initial sort ([b24ce40](https://github.com/ghiscoding/slickgrid-universal/commit/b24ce4032ea671aa6de6d8e2bb8b045359fd897b))
* **tree:** use previous state when refreshing dataset afterward ([0982474](https://github.com/ghiscoding/slickgrid-universal/commit/09824741be404d3d05ccff4417f243c4b1c5c113))

### Features

* **plugin:** add row move shadown item while moving/dragging row ([c665ec8](https://github.com/ghiscoding/slickgrid-universal/commit/c665ec88be859feeea89e5ab8826f2b0a57c5cfb))
* **plugin:** create new Custom Tooltip plugin ([4c8c4f6](https://github.com/ghiscoding/slickgrid-universal/commit/4c8c4f62423665bc2e1dcf0675b1300607397b6a))

# [0.18.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.17.0...v0.18.0) (2021-09-29)

### Bug Fixes

* **comp:** replace `prepend` not supported in IE/Salesforce ([f183115](https://github.com/ghiscoding/slickgrid-universal/commit/f183115e19b3a72d2496db778fab47be35e1aa40))
* **context:** Copy Cell via Context Menu shouldn't include Tree symbols ([f710084](https://github.com/ghiscoding/slickgrid-universal/commit/f710084c06cd47d900daccd389de131209e19163))
* **filters:** css "filled" class on filters should also work w/Grid View ([e8edae7](https://github.com/ghiscoding/slickgrid-universal/commit/e8edae79bcd5c28438203e269d26f107e26c4ae5))
* **resizer:** clear pending resizeGrid on dispose ([07ed6a0](https://github.com/ghiscoding/slickgrid-universal/commit/07ed6a0390f235341b116d981aa4ee84719b029b))
* **resizer:** only bind autoresize when enabled ([ca894c0](https://github.com/ghiscoding/slickgrid-universal/commit/ca894c0a83b5762a42b703f28fc59bdb38e01944))
* **styling:** List bullets shouldn't show in any frameworks, fixes [#487](https://github.com/ghiscoding/slickgrid-universal/issues/487) ([53ea537](https://github.com/ghiscoding/slickgrid-universal/commit/53ea5379c6109383630362717b980a1dbe099681))
* **tree:** when Tree Data is filtered then Sort, footer count is invalid ([4f5fc44](https://github.com/ghiscoding/slickgrid-universal/commit/4f5fc443fbc7a0ab3cbe46722fc6bd85fd4b1594))

### Features

* **context:** expose 3 events for Tree/Grouping clear/collapse/expand ([317f3ad](https://github.com/ghiscoding/slickgrid-universal/commit/317f3ad443f8ac81c7cacacaec6d38553bec147b))
* **pagination:** rewrite in vanilla JS make it usable in any framework ([0211181](https://github.com/ghiscoding/slickgrid-universal/commit/0211181d0353f1f8d2baa0eaba3c2e85073285e7))
* **Resizer:** add useResizeObserver option ([bb33cdd](https://github.com/ghiscoding/slickgrid-universal/commit/bb33cdd716834913846ab2fcf74a84f8424acf92))
* **sorts:** option to ignore accent while sorting text ([1b4fe81](https://github.com/ghiscoding/slickgrid-universal/commit/1b4fe81d613b780aefcc0ba3e7b16c20eaebd0aa))
* **styling:** increase highlight of filters that are filled w/values ([8f93534](https://github.com/ghiscoding/slickgrid-universal/commit/8f9353418190ee3e11aca65d1a57fa4204331011))
* **tree:** new `excludeChildrenWhenFilteringTree` set as new default ([47df943](https://github.com/ghiscoding/slickgrid-universal/commit/47df943414f383a47062a7ad9245700a1bd8a24e))

# [0.17.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.16.2...v0.17.0) (2021-09-09)

### Bug Fixes

* **bundle:** don't assume slickgrid/dataview are always defined ([0505713](https://github.com/ghiscoding/slickgrid-universal/commit/050571315f0d11f1eff853b3961f3be941a99e51))
* **composite:** calling Edit change shouldn't affect Mass-Update ([0ae2a90](https://github.com/ghiscoding/slickgrid-universal/commit/0ae2a90e2aad095f122c308e9d1343f475ad7190))
* **core:** potential event binding leaks not all removed when disposing ([3e61712](https://github.com/ghiscoding/slickgrid-universal/commit/3e61712156f3b76b48b04d66bb05f2533f041831))
* **filters:** IN_CONTAINS should be sanitized when used with html ([961d8fd](https://github.com/ghiscoding/slickgrid-universal/commit/961d8fd7ea6f915dd8f0749d0329219b82923fea))
* **filters:** remove Filters from DOM after header row gets destroyed ([b08d4ba](https://github.com/ghiscoding/slickgrid-universal/commit/b08d4ba070ec9d9d131d6830e4625e6ef950ac09))
* **footer:** use `getFilteredItemCount` to show correct count, fix [#469](https://github.com/ghiscoding/slickgrid-universal/issues/469) ([963235c](https://github.com/ghiscoding/slickgrid-universal/commit/963235c017c28309460d2cb88de88c880ac0cb4f))
* **grouping:** Draggable Grouping should clear preheader when called ([37811a5](https://github.com/ghiscoding/slickgrid-universal/commit/37811a51d2af04e78aedc88ff5d8eae8a622ac40))
* **resizer:** regression introduced by [#462](https://github.com/ghiscoding/slickgrid-universal/issues/462) for the grid resize in SF ([f34d8b9](https://github.com/ghiscoding/slickgrid-universal/commit/f34d8b9678c7ee9e76534a7f7ffdf2c4d7f9f772))
* **resizer:** resizer not always triggered in SF and show broken UI ([89fc62e](https://github.com/ghiscoding/slickgrid-universal/commit/89fc62eff7fac8b5cf43b3b6acd7590ed84288f6))
* **state:** don't use previous columns ref when getting current cols ([f312c60](https://github.com/ghiscoding/slickgrid-universal/commit/f312c60349d5bc95527ec93cb752f449d1c761f7))
* **styling:** add ms-select placeholder bg-color to fix Bootstrap 5 ([2c34d12](https://github.com/ghiscoding/slickgrid-universal/commit/2c34d1229c14bd36bd034062cc7eb7a7cbe1bf5c))
* **styling:** add ms-select placeholder bg-color to fix Bootstrap 5 ([5d6454e](https://github.com/ghiscoding/slickgrid-universal/commit/5d6454e9f175b8694f372a7e26492ae573eb918f))

### Features

* **aggregators:** add better TS typing for all Aggregators ([1518d6a](https://github.com/ghiscoding/slickgrid-universal/commit/1518d6aef194f184390316f8421f51d23a1d470a))
* **backend:** add cancellable onBeforeSearchChange & revert on error ([b26a53d](https://github.com/ghiscoding/slickgrid-universal/commit/b26a53d2e1fc7172c8c054b9c27ab1b3a2d3dff6))
* **backend:** add cancellable onBeforeSort & revert sort on error ([958f823](https://github.com/ghiscoding/slickgrid-universal/commit/958f823a6bffedc2c146c7c68d49a29419812995))
* **backend:** add cancellable Pagination change & revert on error ([7a8d903](https://github.com/ghiscoding/slickgrid-universal/commit/7a8d9038f230ba433f2773c02992a211a322ebd4))
* **composite:** move SlickGrid Composite Editor factory into universal ([c813cea](https://github.com/ghiscoding/slickgrid-universal/commit/c813ceac1ed6535963df15e7933a444de3a8790a))
* **editors:** add Ctrl+S combo to enhance LongText (textarea) Editor ([5116bbd](https://github.com/ghiscoding/slickgrid-universal/commit/5116bbd9e837a3bbd9835b10b2167edf3561cd3d))
* **filters:** option to ignore accent while filtering text, closes [#470](https://github.com/ghiscoding/slickgrid-universal/issues/470) ([cba9a4e](https://github.com/ghiscoding/slickgrid-universal/commit/cba9a4e4d12b6dfaaec06af5edf4c629b2943feb))
* **sanitize:** make sure any string sent to innerHtml are sanitized ([fe55046](https://github.com/ghiscoding/slickgrid-universal/commit/fe550461d27d01cb5c54d93812db82fa7213f96b))
* **styling:** only show header menu caret when hovering ([41e7856](https://github.com/ghiscoding/slickgrid-universal/commit/41e7856f9483f7228d1455f2e3810ae58a5f5c8d))
* **tree:** add `dynamicallyToggledItemState` method to toggle parent(s) ([26369f9](https://github.com/ghiscoding/slickgrid-universal/commit/26369f9b6c9e81ad5705f580896ab28cf362d090))

## [0.16.2](https://github.com/ghiscoding/slickgrid-universal/compare/v0.16.1...v0.16.2) (2021-07-23)

### Bug Fixes

* **formatters:** Complex Object Formatter shouldn't throw with null data ([3421465](https://github.com/ghiscoding/slickgrid-universal/commit/342146557c16b560b5b8ef0f0e47f971179bc765))
* **tree:** exclude the correct type from interface argument ([af51784](https://github.com/ghiscoding/slickgrid-universal/commit/af51784aa3471dcc88c567f4c3762ab7590184f6))

## [0.16.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.16.0...v0.16.1) (2021-07-16)

### Bug Fixes

* **filters:** startsWith/endsWith operator should work ([f99f1c5](https://github.com/ghiscoding/slickgrid-universal/commit/f99f1c56c27b3e192b829b83a5fde6aad9efc3e7))

# [0.16.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.15.0...v0.16.0) (2021-07-16)

### Bug Fixes

* **events:** use nullish coalescing in slickgrid event prefix ([6ff551b](https://github.com/ghiscoding/slickgrid-universal/commit/6ff551b6dab1ba1d8b471273f3419bdb29a60a35))
* **examples:** onBeforeEditCell should return bool true/false ([382bfc8](https://github.com/ghiscoding/slickgrid-universal/commit/382bfc8d9f8bc2c176d617bd49e9b9b230c47be9))
* **filter:** refreshTreeDataFilters only when Tree is enabled ([07c70d5](https://github.com/ghiscoding/slickgrid-universal/commit/07c70d5d17dab464cefb1046c72abbd41da4c834))
* **filters:** always find locale  even without TranslaterService ([c4b17c4](https://github.com/ghiscoding/slickgrid-universal/commit/c4b17c4f51ba6f80b907dab0fd0493a8b0944908))
* **styling:** remove css variable on width causing UX problem ([df69f9c](https://github.com/ghiscoding/slickgrid-universal/commit/df69f9c33604187f91adaf5bb8b43b6abd624d32))
* **tree:** same dataset length but w/different prop should refresh Tree ([549008a](https://github.com/ghiscoding/slickgrid-universal/commit/549008a40ef34a95200c275fbf84bbf7b10aa4bb))

### Features

* **aria:** add aria-label to all Editors/Filters & other html templates ([1a4f8f7](https://github.com/ghiscoding/slickgrid-universal/commit/1a4f8f7873d76b7da5a7d38debed598d3d395c10))
* make constructor arguments as readonly ([a4588ea](https://github.com/ghiscoding/slickgrid-universal/commit/a4588ea5722ae44b647b8c0d02cf8e2a60ff5963))
* **services:** make everything extendable by using `protected` ([ecbb93a](https://github.com/ghiscoding/slickgrid-universal/commit/ecbb93a56abba39dd050bbd6019b86694495edd1))
* **styling:** add support for CSS Variables ([674dd1a](https://github.com/ghiscoding/slickgrid-universal/commit/674dd1a064d4d42af1d5841ac87ba8ea35a26b2f))

# [0.15.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.14.1...v0.15.0) (2021-07-06)

### Bug Fixes

* **addon:** providing columnIndexPosition should always work ([42c8cff](https://github.com/ghiscoding/slickgrid-universal/commit/42c8cff7dd6cf9103149445969be289710549590))
* **build:** the "files" property should be included in pkg.json ([3d8f12e](https://github.com/ghiscoding/slickgrid-universal/commit/3d8f12e5f55079445c6fb5cde767f8e0b4511ebb))
* **demo:** we should be able to move row(s) and keep selections ([d5669a1](https://github.com/ghiscoding/slickgrid-universal/commit/d5669a1d9c07680540d084dad6e1ef06faca0357))
* **editors:** longText Editor (textarea) was scrolling to page bottom ([a4e37a0](https://github.com/ghiscoding/slickgrid-universal/commit/a4e37a0baf329a100f72fe12c35af67fa072829a))
* **editors:** select dropdown value is undefined it shouldn't call save ([015294b](https://github.com/ghiscoding/slickgrid-universal/commit/015294b86e431e8109ce540dda7856b7e9e27575))
* **export:** expanded Row Detail shouldn't be exported, fixes [#390](https://github.com/ghiscoding/slickgrid-universal/issues/390) ([cef826c](https://github.com/ghiscoding/slickgrid-universal/commit/cef826c1deb458c316bdeaa4fdeba27e748595f3))
* **filters:** filtering with IN_CONTAINS should also work with spaces ([ab54724](https://github.com/ghiscoding/slickgrid-universal/commit/ab5472437b94fe81270f809ab6fd00f204c688b8))
* **formatters:** shouldn't auto-add editor formatter multiple times ([177b8d4](https://github.com/ghiscoding/slickgrid-universal/commit/177b8d44cddbbcdece48360071fbed25ceab10eb))
* **frozen:** in some occasion column pinning changes column positions ([70cb74e](https://github.com/ghiscoding/slickgrid-universal/commit/70cb74ef1119a60b37d438130d4a463a87a8939a))
* **menu:** toggle filter bar could be out of sync w/horizontal scroll ([ab7f589](https://github.com/ghiscoding/slickgrid-universal/commit/ab7f58929b10d1b250765b707363aedd9f9d7866))
* **pagination:** able to change translate pubsub event name in component ([4745063](https://github.com/ghiscoding/slickgrid-universal/commit/4745063930374a21986fc11d736d3bd05c9d6e41))
* **pagination:** should be able to toggle Pagination ([c0367c2](https://github.com/ghiscoding/slickgrid-universal/commit/c0367c24da2ccb3558e1b27f8e70a81d84201479))
* **Pagination:** the Pagination wasn't showing when using dataset setter ([ac3f933](https://github.com/ghiscoding/slickgrid-universal/commit/ac3f933d9829edcf89e5ea15571da9a7e4b7c4ba))
* **plugin:** row move shouldn't go further when onBefore returns false ([e9bfb5c](https://github.com/ghiscoding/slickgrid-universal/commit/e9bfb5ceba6a18a020b8b34f72abba6e3d13d8b8))
* **resizer:** few fixes & adjustments after trying in SF ([32e80ec](https://github.com/ghiscoding/slickgrid-universal/commit/32e80ecdbc5072c1619593d101289a3c1ea92b3a))
* **resizer:** tweak resize check to stop much earlier ([ea35b08](https://github.com/ghiscoding/slickgrid-universal/commit/ea35b08973e7b58b49969337875816bcad78e0ba))
* **services:** toggle pagination was not displaying all row selection ([e51ccb4](https://github.com/ghiscoding/slickgrid-universal/commit/e51ccb4352bf3a578159b8b63f0a6caf891c382a))
* **state:** changeColumnsArrangement should work w/columnIndexPosition ([7c1e9d3](https://github.com/ghiscoding/slickgrid-universal/commit/7c1e9d3d243988d6d99a9696b0afbe8f62ac45b4))
* **state:** Grid View/Columns dynamically should work w/row move ([a7cf1df](https://github.com/ghiscoding/slickgrid-universal/commit/a7cf1dfb73c770908aadf01fd67680c985449f9d))
* **state:** Grid View/Columns dynamically should work w/row selection ([865944f](https://github.com/ghiscoding/slickgrid-universal/commit/865944f5d6aadc0c05c7f83db7c11a569a33118f))
* **styling:** address latest dart-sass math division deprecation warning ([b7317d8](https://github.com/ghiscoding/slickgrid-universal/commit/b7317d8fa619b35fb65789e12b268d65ff65968c))
* **styling:** header title should show ellipsis if too long ([607e14d](https://github.com/ghiscoding/slickgrid-universal/commit/607e14d7fffa4f9854eff5103e1a1a0881664286))
* **tree:** calling updateItems should not lose the Tree collapsing icon ([45b9622](https://github.com/ghiscoding/slickgrid-universal/commit/45b96225dd5a676b6a85bbb2c8146137eb95b33f))
* **tree:** using `initiallyCollapsed` change internal toggled state ([380f2f9](https://github.com/ghiscoding/slickgrid-universal/commit/380f2f903d9908e2bed5b3f44d04e28e5d5b9c63))
* initial grid state should also include toggled presets ([f1fe39f](https://github.com/ghiscoding/slickgrid-universal/commit/f1fe39f5d68487e815be7fd3d7ca5a6fd4cba7c6))
* make sure dataset is array before getting his length ([702d9fd](https://github.com/ghiscoding/slickgrid-universal/commit/702d9fddb5e753bfa5323bd2f25fd0bb33cb749a))
* option labels weren't showing correctly after running Cypress tests ([10d4339](https://github.com/ghiscoding/slickgrid-universal/commit/10d4339da70cce4977707a6a19a79cceb4bf87df))
* provide input type directly in constructor before init() is called ([e89c3bd](https://github.com/ghiscoding/slickgrid-universal/commit/e89c3bd3da66e4b16342cefe1eedd5df96363e45))

### Features

* **components:** extract Custom Footer to be an external component ([1794c27](https://github.com/ghiscoding/slickgrid-universal/commit/1794c27d7669c172f606d709d3360bc5d2f77798))
* **editors:** convert jQuery to native element on slider editor ([3181cf0](https://github.com/ghiscoding/slickgrid-universal/commit/3181cf069d9f3bc85dc0d13ceeb9623d21ae8eff))
* **editors:** replace jQuery with native element on date editor ([062f1f9](https://github.com/ghiscoding/slickgrid-universal/commit/062f1f9713c8f236c30b4d631b601b24b56a530d))
* **editors:** use class inheritance to extend main input editor ([ad3e696](https://github.com/ghiscoding/slickgrid-universal/commit/ad3e6965d4cd4295086401de26b5d3aad13a7650))
* **filters:** build multiple-select options from native dom elements ([aa548a9](https://github.com/ghiscoding/slickgrid-universal/commit/aa548a9bc05da0d4d5233a2633ae3055fd9f7178))
* **filters:** convert jQuery to native element on more filters ([b46eb5e](https://github.com/ghiscoding/slickgrid-universal/commit/b46eb5ebdb177e7d0d6c93cb6df541cedc7eb5d1))
* **filters:** convert jQuery to native elements on multiple filters ([3a80996](https://github.com/ghiscoding/slickgrid-universal/commit/3a80996bec96e465d23a30387af707289f4089e3))
* **footer:** add option to customize right footer text ([2ea41cc](https://github.com/ghiscoding/slickgrid-universal/commit/2ea41cc8ab38ebc5d5276c90de33b57247c4476f))
* **formatters:** add Bootstrap Dropdown Formatter ([5ba9423](https://github.com/ghiscoding/slickgrid-universal/commit/5ba9423200e60460c22f05253901707ef7055782))
* **Pagination:** decouple the Pagination Component to separate package ([606795b](https://github.com/ghiscoding/slickgrid-universal/commit/606795b677956a88c2e4b5e943fddcaba3113b51))
* **services:** convert jQuery to native elements ([4da0a20](https://github.com/ghiscoding/slickgrid-universal/commit/4da0a201aaa866447a0c76e3b9c16503e2ed6af9))
* **services:** decouple the EventPubSubService to separate package ([9f51665](https://github.com/ghiscoding/slickgrid-universal/commit/9f516655e9ce5f06e0cfeabc43536834dc38c70b))
* **services:** move Resizer Service w/common services folder for reuse ([d127ac7](https://github.com/ghiscoding/slickgrid-universal/commit/d127ac797ee787ea7785e8ae9f4c0bcaed786afd))
* **styling:** add a new `color-disabled-dark` ([55c3062](https://github.com/ghiscoding/slickgrid-universal/commit/55c30621241ec5da7a2e19879265c4e15a6ad907))
* **styling:** add a new `color-disabled` ([7151198](https://github.com/ghiscoding/slickgrid-universal/commit/7151198dd393c0bc93151cc4dc9c3295917b6b3e))
* **styling:** add extra material icons & new color ([4205b66](https://github.com/ghiscoding/slickgrid-universal/commit/4205b664e80af691c72d5520e4778ad4cd7d94b3))
* **tree:** add `getItemCount` method with optional tree level ([b3f8f94](https://github.com/ghiscoding/slickgrid-universal/commit/b3f8f9484e7ea352b2ed264c6a27e1e091eaf918))
* **tree:** add Tree Collapse Grid State/Preset ([998b01a](https://github.com/ghiscoding/slickgrid-universal/commit/998b01a2f10ccee5636f616921dd86b35a4feaec))
* **tree:** add ways to reapply Tree Collapse previous state ([3702ed3](https://github.com/ghiscoding/slickgrid-universal/commit/3702ed32629f84397349147c978ca650043c45eb))
* add new Input Password Editor which uses common inputEditor ([87e547c](https://github.com/ghiscoding/slickgrid-universal/commit/87e547c0dbccc106a1109c3902ac2027fbd52138))
* convert jQuery to native element on few more filters ([7d5e1e8](https://github.com/ghiscoding/slickgrid-universal/commit/7d5e1e859a0331699d6fb07d2d35797d7274d1df))

## [0.14.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.14.0...v0.14.1) (2021-05-22)

### Bug Fixes

* **editors:** revert to jquery element for aurelia-slickgrid to work ([4d6c358](https://github.com/ghiscoding/slickgrid-universal/commit/4d6c3580ee56df7ec8993176322aede6895f1745))

# [0.14.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.13.0...v0.14.0) (2021-05-22)

### Bug Fixes

* **backend:** able to preset filters on hidden columns & all queried ([f1d92cd](https://github.com/ghiscoding/slickgrid-universal/commit/f1d92cda4cb3fabee00bb10dae36d68cd1d861e5))
* **backend:** able to preset filters on hidden columns & all queried ([c610979](https://github.com/ghiscoding/slickgrid-universal/commit/c610979c54170c069b97a71864d95d0363d75e80))
* **editors:** select editor inline blur save before destroy ([0e591b1](https://github.com/ghiscoding/slickgrid-universal/commit/0e591b1812fc1c733c03f7afcf81dee7a3e4b107))
* **formatters:** Tree Data use nullish coallescing w/optional chaining ([f6cf14c](https://github.com/ghiscoding/slickgrid-universal/commit/f6cf14c06518d47742ee17d82a22a39af490c9e7))
* **frozen:** rollback previous commit since the issue was found in SlickGrid (core) ([780bcd7](https://github.com/ghiscoding/slickgrid-universal/commit/780bcd7bfae35e26cd84c9a6d220e2dab9eca3b4))
* **presets:** loading columns presets should only be done once ([4273aa9](https://github.com/ghiscoding/slickgrid-universal/commit/4273aa9f123d429d5fe4d2163b19407cece86ba9)), closes [#341](https://github.com/ghiscoding/slickgrid-universal/issues/341)
* **resizer:** fix a regression bug caused by previous PR [#341](https://github.com/ghiscoding/slickgrid-universal/issues/341) ([462e330](https://github.com/ghiscoding/slickgrid-universal/commit/462e330d9457300fa3ef4e67bf8e012d8167ca2c))
* **resizer:** remove delay to call resize by content to avoid flickering ([961efe6](https://github.com/ghiscoding/slickgrid-universal/commit/961efe6fe7ad721e8196c76ed4c35205830b6b83))
* **services:** fix couple of issues found with custom grid views ([db06736](https://github.com/ghiscoding/slickgrid-universal/commit/db0673688b2b6e6dde8f25af9551bf6c27174a44))
* **sorting:** multi-column sort shouldn't work when option is disabled ([bfc8651](https://github.com/ghiscoding/slickgrid-universal/commit/bfc865128de0a9e4c21ff0dc8b564c15c88dea93))
* **styling:** add a better search filter magnify glass icon as placeholder ([5464824](https://github.com/ghiscoding/slickgrid-universal/commit/5464824f3719ebddb303ee1b82161638d870a288))
* **styling:** center horizontally checkbox selector in column header ([bb5aebc](https://github.com/ghiscoding/slickgrid-universal/commit/bb5aebc355a22e19b0071bfe993bbeb0e1090265))
* **styling:** dart-sass deprecation warnings use math utils instead ([b5d8103](https://github.com/ghiscoding/slickgrid-universal/commit/b5d81030eb859524e09547ef13642dbed2902ea5))
* **tree:** Tree Data export should also include correct indentation ([f1e06c1](https://github.com/ghiscoding/slickgrid-universal/commit/f1e06c11f9eaa9ee778d319bfbaba20bb9abfcc9))
* **tree:** couple of issues found in Tree Data, fixes [#307](https://github.com/ghiscoding/slickgrid-universal/issues/307) ([e684d1a](https://github.com/ghiscoding/slickgrid-universal/commit/e684d1af1c078a8861c3c94fe5486cbe68d57b85))

### Features

* **addon:** provide grid menu labels for all built-in commands ([44c72d3](https://github.com/ghiscoding/slickgrid-universal/commit/44c72d3ca0b8a88e6ae5022a25b11c4d41fd2897))
* **editors:** add `compositeEditorFormOrder` option ([03f2d66](https://github.com/ghiscoding/slickgrid-universal/commit/03f2d662a69d71edf4b61cdda862fb4eef0f9b47))
* **editors:** add ways to preload date without closing date picker ([3088038](https://github.com/ghiscoding/slickgrid-universal/commit/30880380584b281c756e0ad437031631e6f607e0))
* **resizer:** add `resizeByContentOnlyOnFirstLoad` grid option ([ffe7dc4](https://github.com/ghiscoding/slickgrid-universal/commit/ffe7dc4c2a7ae778c8e731fd7637b154c10035f0))
* **resizer:** add single Column Resize by Content dblClick & headerMenu ([683389f](https://github.com/ghiscoding/slickgrid-universal/commit/683389fcc343ac5c0378a9e34b7f11dda97fc719))
* **services:** add onBeforeResizeByContent (onAfter) ([3e99fab](https://github.com/ghiscoding/slickgrid-universal/commit/3e99fabb8554161e4301c0596eaebd9e0d246de7))
* **styling:** add new marker material icons for project ([9b386fa](https://github.com/ghiscoding/slickgrid-universal/commit/9b386fa3e6af8e76cf4beb5aa0b5322db2f270af))
* **tree:** improve Tree Data speed considerably ([5487798](https://github.com/ghiscoding/slickgrid-universal/commit/548779801d06cc9ae7e319e72d351c8a868ed79f))
* **editors:** replace jQuery with native elements ([d6e8f4e](https://github.com/ghiscoding/slickgrid-universal/commit/d6e8f4e59823673df290b179d7ee277e3d7bb1af))

# [0.13.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.12.0...v0.13.0) (2021-04-27)

### Bug Fixes

* **demo:** call `scrollColumnIntoView` after changing view ([b751151](https://github.com/ghiscoding/slickgrid-universal/commit/b751151fb11dfaeb48ff1f4daf5ed32ad56122a0))
* **editors:** Composite Editor modal compo should work w/complex objects ([#298](https://github.com/ghiscoding/slickgrid-universal/issues/298)) ([721a6c5](https://github.com/ghiscoding/slickgrid-universal/commit/721a6c5627369cfc89710705384995f8aba3a178))
* **exports:** grid with colspan should be export accordingly ([#311](https://github.com/ghiscoding/slickgrid-universal/issues/311)) ([e899fbb](https://github.com/ghiscoding/slickgrid-universal/commit/e899fbba3daa41261dcaa57b0555e37e9bdfafb4))
* **footer:** add correct implemtation of locale usage in custom footer ([6e18bf9](https://github.com/ghiscoding/slickgrid-universal/commit/6e18bf9a8af070428bbb3cb429392df1eb19be54))
* **observables:** http cancellable Subject should be unsubscribed ([cbc951b](https://github.com/ghiscoding/slickgrid-universal/commit/cbc951bcf5891658f55981e88887f41b4fb5d5c4))
* **resize:** columns reposition not coming back after grid setOptions ([f2027e6](https://github.com/ghiscoding/slickgrid-universal/commit/f2027e60f418bb94f9d32c779d0474de4d87a5c9))
* **selection:** full row selection should be selected w/show hidden row ([f76e30c](https://github.com/ghiscoding/slickgrid-universal/commit/f76e30cdca476c947089d88069bd21e42639ba7e))
* **tests:** try setting fixed TZ while running Jest ([d316db9](https://github.com/ghiscoding/slickgrid-universal/commit/d316db98acada214b082c2ff9925449822df96e8))

### Features

* **editors:** add `onBeforeOpen` optional callback to Composite Editor ([#306](https://github.com/ghiscoding/slickgrid-universal/issues/306)) ([a642482](https://github.com/ghiscoding/slickgrid-universal/commit/a642482254009115366ca4992e2e60647f8ae9b0))
* **editors:** add `target` to `onBeforeEditCell` w/called by composite ([#301](https://github.com/ghiscoding/slickgrid-universal/issues/301)) ([7440ff5](https://github.com/ghiscoding/slickgrid-universal/commit/7440ff58988acd7abd1ce249b1ceb72556cceb1d))
* **filters:** add option to filter empty values for select filter ([#310](https://github.com/ghiscoding/slickgrid-universal/issues/310)) ([c58a92a](https://github.com/ghiscoding/slickgrid-universal/commit/c58a92a8e2b29ea216211e3561d5567c43f0376a))
* **filters:** option to add custom compound operator list ([3e8d2cb](https://github.com/ghiscoding/slickgrid-universal/commit/3e8d2cbcea6181e3ce3157798f003a8479d11011))
* **footer:** add row selection count to the footer component ([8ba146c](https://github.com/ghiscoding/slickgrid-universal/commit/8ba146cd4cbdccdb61f3441918065fad4561ff84))
* **resize:** add column resize by cell content ([#309](https://github.com/ghiscoding/slickgrid-universal/issues/309)) ([515a072](https://github.com/ghiscoding/slickgrid-universal/commit/515a072b3a16d3aca0f48e62c968ae89a1510669))
* **services:** remove deprecated hideColumnByIndex form Grid Service ([#312](https://github.com/ghiscoding/slickgrid-universal/issues/312)) ([b00c64d](https://github.com/ghiscoding/slickgrid-universal/commit/b00c64d8f88d4560c677f667a84d95ba30e96399))
* **styling:** switch from node-sass to dart-sass (sass) ([81f8d9f](https://github.com/ghiscoding/slickgrid-universal/commit/81f8d9fbd1381b4c877eeeb4992bdcc90c1cd677))
* **typing:** add missing item metadata interface ([#299](https://github.com/ghiscoding/slickgrid-universal/issues/299)) ([7cf0a21](https://github.com/ghiscoding/slickgrid-universal/commit/7cf0a2185c73dcb7748a193ba2272bb7af699266))

# [0.12.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.11.2...v0.12.0) (2021-03-24)

### Bug Fixes

* **editors:** show all editors as 100% height in their cell container ([#277](https://github.com/ghiscoding/slickgrid-universal/issues/277)) ([3f49aea](https://github.com/ghiscoding/slickgrid-universal/commit/3f49aeabd6016c705d4d6b809345fe1ac948cfc5))
* **filters:** rollback a change made in PR [#288](https://github.com/ghiscoding/slickgrid-universal/issues/288) causing preset issues ([18ffc0c](https://github.com/ghiscoding/slickgrid-universal/commit/18ffc0c8285e4e2306bc60817fba357734a65b61))
* **filters:** SearchTerms shouldn't come back after calling clearFilters ([04f3d12](https://github.com/ghiscoding/slickgrid-universal/commit/04f3d1267de493b9dc1e922dca3b433b9cb34fde))
* **filters:** string <> should be Not Contains instead of Not Equal ([#276](https://github.com/ghiscoding/slickgrid-universal/issues/276)) ([960884d](https://github.com/ghiscoding/slickgrid-universal/commit/960884ddf58b1e87ad5ef71e3713f8836e6190c0))
* **firefox:** add all missing SVG color filter classes for Firefox/SF ([#296](https://github.com/ghiscoding/slickgrid-universal/issues/296)) ([a07ebdf](https://github.com/ghiscoding/slickgrid-universal/commit/a07ebdfbd2c2197c28102efe1f4a685ea61185e1))
* **lerna:** downgrade Lerna to previous version to fix thread leaking ([#281](https://github.com/ghiscoding/slickgrid-universal/issues/281)) ([ffde71c](https://github.com/ghiscoding/slickgrid-universal/commit/ffde71c84fd12e9a9fed878b818521fea96c99a5))
* **pinning:** reordering cols position freezing cols shouldn't affect ([#275](https://github.com/ghiscoding/slickgrid-universal/issues/275)) ([a30665d](https://github.com/ghiscoding/slickgrid-universal/commit/a30665d54da583c47b1f533002173af99e9ab20d))
* **plugin:** Grid Menu Clear Frozen Cols shouldn't change cols positions ([#291](https://github.com/ghiscoding/slickgrid-universal/issues/291)) ([4fdab08](https://github.com/ghiscoding/slickgrid-universal/commit/4fdab08357d12349b6402e3007f4ab399d9a2140))
* **presets:** Filter & Sorting presets & Footer metrics issues ([#285](https://github.com/ghiscoding/slickgrid-universal/issues/285)) ([3174c86](https://github.com/ghiscoding/slickgrid-universal/commit/3174c86e011b4927510b99a348e8019adb4baa00))
* **presets:** Multiple Select Filter Grid Presets values should be shown ([dd1f231](https://github.com/ghiscoding/slickgrid-universal/commit/dd1f231850819bde455e24d743b9e1637767ecb3))
* **resizer:** allow gridHeight/gridWidth to be passed as string ([#284](https://github.com/ghiscoding/slickgrid-universal/issues/284)) ([20bda50](https://github.com/ghiscoding/slickgrid-universal/commit/20bda50bf3ab647ae4ee3d7ffe0c9c8b58e8f187)), closes [#534](https://github.com/ghiscoding/slickgrid-universal/issues/534)
* **sorting:** add some unit tests that were previously commented out ([#290](https://github.com/ghiscoding/slickgrid-universal/issues/290)) ([2a91fa6](https://github.com/ghiscoding/slickgrid-universal/commit/2a91fa6f672650bb525a4ba1774d02c5ac435c5b))

### Features

* **editors:** add `onSelect` callback to Autocomplete Editor ([#286](https://github.com/ghiscoding/slickgrid-universal/issues/286)) ([2d106d4](https://github.com/ghiscoding/slickgrid-universal/commit/2d106d4df0a259d36bee3d910320706ddb7e8580))
* **filters:** add new IN_COLLECTION operator to allow searching cell value as Array ([#282](https://github.com/ghiscoding/slickgrid-universal/issues/282)) ([ecce93c](https://github.com/ghiscoding/slickgrid-universal/commit/ecce93c92b7424522ad2af0d7d82963a3a56ca97))
* **filters:** add optional `filterTypingDebounce` for filters w/keyup ([#289](https://github.com/ghiscoding/slickgrid-universal/issues/289)) ([3aecc89](https://github.com/ghiscoding/slickgrid-universal/commit/3aecc899ebd78d9597cc4ed4919c0a8dd26673a8))
* **filters:** add optional `filterTypingDebounce` for keyboard filters ([#283](https://github.com/ghiscoding/slickgrid-universal/issues/283)) ([bb7dcd3](https://github.com/ghiscoding/slickgrid-universal/commit/bb7dcd3a9e28f45c7339e2f30685220b7a152507))
* **filters:** add possibility to filter by text range like "a..e" ([#279](https://github.com/ghiscoding/slickgrid-universal/issues/279)) ([e44145d](https://github.com/ghiscoding/slickgrid-universal/commit/e44145d897da570bf6ea15b156c7961ce96ce6f0))
* **filters:** display operator into input text filter from Grid Presets ([#288](https://github.com/ghiscoding/slickgrid-universal/issues/288)) ([3fad4fe](https://github.com/ghiscoding/slickgrid-universal/commit/3fad4fe9ef3bec290dabb860d7ea4baf8f182a4a))
* **resources:** add RxJS support into Slickgrid-Universal via external package ([#280](https://github.com/ghiscoding/slickgrid-universal/issues/280)) ([c10fc33](https://github.com/ghiscoding/slickgrid-universal/commit/c10fc339019c04ec0f7c4357ccdb3949a2358460))
* **state:** add Pinning (frozen) to Grid State & Presets ([#292](https://github.com/ghiscoding/slickgrid-universal/issues/292)) ([ba703d8](https://github.com/ghiscoding/slickgrid-universal/commit/ba703d8353a243ffed4d40804c0f977119424f6c))

## [0.11.2](https://github.com/ghiscoding/slickgrid-universal/compare/v0.11.1...v0.11.2) (2021-02-27)

### Bug Fixes

* **editors:** styling issue found with input group and Bootstrap ([18a9d02](https://github.com/ghiscoding/slickgrid-universal/commit/18a9d020a5d0016643e6a2ab8dbd93f896dcbc8b))

## [0.11.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.11.0...v0.11.1) (2021-02-27)

### Bug Fixes

* **plugins:** do not recreate header button plugin after re-render ([09d44ec](https://github.com/ghiscoding/slickgrid-universal/commit/09d44ecf29a4465bf8a13db818329e5c93cc47f1))

# [0.11.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.10.2...v0.11.0) (2021-02-27)

### Bug Fixes

* **backend:** incorrect item count with GraphQL and useLocalFiltering ([3996cf4](https://github.com/ghiscoding/slickgrid-universal/commit/3996cf45b59c721b777e04dba3c10bbf03667bdb))
* **build:** enable tsconfig strict mode tsconfig ([#269](https://github.com/ghiscoding/slickgrid-universal/issues/269)) ([095fc71](https://github.com/ghiscoding/slickgrid-universal/commit/095fc71052c1f4e776544781da5fe762cfa16238))
* **filters:** don't use indexOf NOT_IN_CONTAINS ([#262](https://github.com/ghiscoding/slickgrid-universal/issues/262)) ([310be30](https://github.com/ghiscoding/slickgrid-universal/commit/310be30efb653151a75dde0a14b1ed3f9946b333))
* **filters:** use defaultFilterOperator in range when none provided ([#271](https://github.com/ghiscoding/slickgrid-universal/issues/271)) ([993675f](https://github.com/ghiscoding/slickgrid-universal/commit/993675f6b0d76e76010d5cadc6696134a73dad66))
* **helpers:** should be able to highlight first row (0) ([#268](https://github.com/ghiscoding/slickgrid-universal/issues/268)) ([a58be17](https://github.com/ghiscoding/slickgrid-universal/commit/a58be17959e28ab9a1280c3d7d7c8df9db02587e)), closes [#527](https://github.com/ghiscoding/slickgrid-universal/issues/527)
* **plugin:** recreate header menu when adding column dynamically ([#257](https://github.com/ghiscoding/slickgrid-universal/issues/257)) ([16c4984](https://github.com/ghiscoding/slickgrid-universal/commit/16c49845c5d3388502811c15f0a23daa1a01f850))

### Features

* **demo:** add Example 13 Header Button Plugin ([f345cd1](https://github.com/ghiscoding/slickgrid-universal/commit/f345cd18b89f849f3f873538c214d3ac24ff12f8))
* **editors:** add a Clear (X) button to the Autocomplete Editor ([#270](https://github.com/ghiscoding/slickgrid-universal/issues/270)) ([ffbd188](https://github.com/ghiscoding/slickgrid-universal/commit/ffbd188534992c31848691154517deb64694f3b2))
* **filters:** add updateSingleFilter for a single external filter ([#265](https://github.com/ghiscoding/slickgrid-universal/issues/265)) ([20564a3](https://github.com/ghiscoding/slickgrid-universal/commit/20564a3096948626beada698460b72374a18ca7c))
* **perf:** huge filtering speed improvements ([a101ed1](https://github.com/ghiscoding/slickgrid-universal/commit/a101ed1b62c2fbfec2712f64e08192a4852bce9d))
* **perf:** improve date sorting speed ([258da22](https://github.com/ghiscoding/slickgrid-universal/commit/258da2238bba3693eada058f9405012f68af150b))
* **perf:** improve date sorting speed ([#259](https://github.com/ghiscoding/slickgrid-universal/issues/259)) ([a52f4fc](https://github.com/ghiscoding/slickgrid-universal/commit/a52f4fcee1627ac5906388f8dcf4b7fe3f5c4aa7))
* **services:** add bulk transactions in Grid Service CRUD methods ([#256](https://github.com/ghiscoding/slickgrid-universal/issues/256)) ([03385d9](https://github.com/ghiscoding/slickgrid-universal/commit/03385d9ac58cb3ce7501a409394706c0cb4f4d29))

## [0.10.2](https://github.com/ghiscoding/slickgrid-universal/compare/v0.10.1...v0.10.2) (2021-01-28)

### Bug Fixes

* **filter:** filter service not returning correct operator ([bd30697](https://github.com/ghiscoding/slickgrid-universal/commit/bd30697e1f3b6bf0e0d8b18b1c2ff30416ed022d))

## [0.10.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.10.0...v0.10.1) (2021-01-28)

### Bug Fixes

* **build:** decrease tsc target to es2017 instead of es2020 ([2f2e5f4](https://github.com/ghiscoding/slickgrid-universal/commit/2f2e5f46a3b25897f1a4a59daa1346b5d577ddb8))

# [0.10.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.9.0...v0.10.0) (2021-01-28)

### Bug Fixes

* **comp:** empty data warning should work with autoheight grid ([#240](https://github.com/ghiscoding/slickgrid-universal/issues/240)) ([8c9cb84](https://github.com/ghiscoding/slickgrid-universal/commit/8c9cb84847bfd08a678d333a8555ae6fc9295670))
* **component:** Composite Editor sometime shows empty mass update form ([#244](https://github.com/ghiscoding/slickgrid-universal/issues/244)) ([d3ad4db](https://github.com/ghiscoding/slickgrid-universal/commit/d3ad4db45d259fa8ab977cd45c830a7d3bd342d8))
* **components:** empty data warning should work with autoheight grid ([#234](https://github.com/ghiscoding/slickgrid-universal/issues/234)) ([16daa36](https://github.com/ghiscoding/slickgrid-universal/commit/16daa368f0e46112fc1d1dd0b1a944ec2b60ced0))
* **core:** fix types index.d.ts url ([a76b3a3](https://github.com/ghiscoding/slickgrid-universal/commit/a76b3a3d97a6d211ec2e7e8d9060fd8dd0719f58))
* **editors:** add blank disabled fields in Composite Editor form values ([#233](https://github.com/ghiscoding/slickgrid-universal/issues/233)) ([b634902](https://github.com/ghiscoding/slickgrid-universal/commit/b6349029b705991b7ac2d1df99f5b330fe69ef36))
* **editors:** add option to skip missing composite editor ([#232](https://github.com/ghiscoding/slickgrid-universal/issues/232)) ([925dba8](https://github.com/ghiscoding/slickgrid-universal/commit/925dba86aca57825ab04d0cdc01484d52bf99265))
* **editors:** fix clear date & blank disabled field w/Composite Editor ([#235](https://github.com/ghiscoding/slickgrid-universal/issues/235)) ([9aac97d](https://github.com/ghiscoding/slickgrid-universal/commit/9aac97d2d433c809facc8d7092467780d55ca01a))
* **exports:** Excel Export custom width applies the width to next column ([#242](https://github.com/ghiscoding/slickgrid-universal/issues/242)) ([146f64f](https://github.com/ghiscoding/slickgrid-universal/commit/146f64f1b89005e6bb5e982721b5c7e43ecf5ac4))
* **filters:** Grid State filters should always include an operator ([#238](https://github.com/ghiscoding/slickgrid-universal/issues/238)) ([f64ed37](https://github.com/ghiscoding/slickgrid-universal/commit/f64ed37f7ffe01346c8f68d4bd170ffdce54839d))
* **frozen:** hiding multiple columns when using pinning gets out of sync ([#243](https://github.com/ghiscoding/slickgrid-universal/issues/243)) ([b255220](https://github.com/ghiscoding/slickgrid-universal/commit/b255220ec37dbdc9df4f3ecccb4397656cf9f2a6))
* **lint:** add eslint as a pre task when bundling & fix linting errors ([#246](https://github.com/ghiscoding/slickgrid-universal/issues/246)) ([6f7ccd8](https://github.com/ghiscoding/slickgrid-universal/commit/6f7ccd8ee4cc5e005034965a2c2dcc0499f06a73))
* **pinning:** recalculate frozen idx properly when column shown changes ([#241](https://github.com/ghiscoding/slickgrid-universal/issues/241)) ([3b55972](https://github.com/ghiscoding/slickgrid-universal/commit/3b559726acdff96970c68c10c8d256d0403d6c4f))
* **plugins:** add missing Row Detail filtering code ([#239](https://github.com/ghiscoding/slickgrid-universal/issues/239)) ([d9cad63](https://github.com/ghiscoding/slickgrid-universal/commit/d9cad635840650d2b2dd91444ffa0121147f4140))
* **plugins:** throw error when Tree Data used with Pagination ([#229](https://github.com/ghiscoding/slickgrid-universal/issues/229)) ([85718e1](https://github.com/ghiscoding/slickgrid-universal/commit/85718e18cd181734df3ba1a2440ead4368741c53))
* **tsc:** running dev watch was overriding commonjs folder ([#249](https://github.com/ghiscoding/slickgrid-universal/issues/249)) ([e466f62](https://github.com/ghiscoding/slickgrid-universal/commit/e466f6214d9450b593daecfdee6682f1f7c9ed19))

### Features

* **editors:** add Clone functionality to Composite Editor ([#236](https://github.com/ghiscoding/slickgrid-universal/issues/236)) ([df545e4](https://github.com/ghiscoding/slickgrid-universal/commit/df545e4ec64271307b1979feb5e786f449433639))
* **editors:** add Column Editor collectionOverride option ([0efb18f](https://github.com/ghiscoding/slickgrid-universal/commit/0efb18f916ecd407ec1589bc18f076907fa356c7))
* **editors:** change all private keyword to protected for extensability ([#247](https://github.com/ghiscoding/slickgrid-universal/issues/247)) ([089b6cb](https://github.com/ghiscoding/slickgrid-universal/commit/089b6cbbdd6284d94f765fdad08642e0d0d81ff0))
* **filters:** change all private keyword to protected for extensability ([#245](https://github.com/ghiscoding/slickgrid-universal/issues/245)) ([52cc702](https://github.com/ghiscoding/slickgrid-universal/commit/52cc7022c4b847566d89e91a80c423373538a15a))
* **formatters:** add grid option to auto add custom editor formatter ([#248](https://github.com/ghiscoding/slickgrid-universal/issues/248)) ([db77d46](https://github.com/ghiscoding/slickgrid-universal/commit/db77d464ee37eda573351e89d4c5acc9b5648649))
* add nameCompositeEditor override to be used by Composite Editor ([fcdb2e9](https://github.com/ghiscoding/slickgrid-universal/commit/fcdb2e92ed736b09e947cdbcf39ee157afc4acab))

# [0.9.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.8.0...v0.9.0) (2021-01-06)

### Bug Fixes

* **backend:** GraphQL queries with input filter ([#217](https://github.com/ghiscoding/slickgrid-universal/issues/217)) ([ff7f1e5](https://github.com/ghiscoding/slickgrid-universal/commit/ff7f1e5e8733d25a1fd7869e4de2b1bc700b8a7b))
* **backend:** OData queries with input filter ([#224](https://github.com/ghiscoding/slickgrid-universal/issues/224)) ([fec1ce8](https://github.com/ghiscoding/slickgrid-universal/commit/fec1ce879507998a04088bf494cfd5a595e90160))
* **build:** import Flatpickr Locale on demand via regular imports ([#227](https://github.com/ghiscoding/slickgrid-universal/issues/227)) ([6644822](https://github.com/ghiscoding/slickgrid-universal/commit/664482210557fc1a7a178856e2641f71b9580c44))
* **core:** adjust vscode debugger path overrides for WebPack 5 debugging ([a45b3d2](https://github.com/ghiscoding/slickgrid-universal/commit/a45b3d2aa318012366c98fa5b4b3c95cc647120d))

### Features

* **build:** upgrade to WebPack 5 ([#225](https://github.com/ghiscoding/slickgrid-universal/issues/225)) ([c6b3ad3](https://github.com/ghiscoding/slickgrid-universal/commit/c6b3ad3eb6fb64306bfd8bd300fcc1e86b27e5a6))
* **ci:** replace CircleCI with GitHub Actions ([#211](https://github.com/ghiscoding/slickgrid-universal/issues/211)) ([4f91140](https://github.com/ghiscoding/slickgrid-universal/commit/4f9114031ca6236ef45f04b67dcba1a9981035c4))
* **editors:** add Column Editor collectionOverride option ([#228](https://github.com/ghiscoding/slickgrid-universal/issues/228)) ([91421fc](https://github.com/ghiscoding/slickgrid-universal/commit/91421fc0154e432874fb2211e430a79032b996b8))
* **styling:** add support for Bootstrap 5 ([#226](https://github.com/ghiscoding/slickgrid-universal/issues/226)) ([e35f116](https://github.com/ghiscoding/slickgrid-universal/commit/e35f116efc1989f675ef6e030d80a8a31a444373))

# [0.8.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.7...v0.8.0) (2020-12-22)

### Bug Fixes

* **core:** change moment/lodash imports so it works with ES6 module ([#210](https://github.com/ghiscoding/slickgrid-universal/issues/210)) ([2d25d3b](https://github.com/ghiscoding/slickgrid-universal/commit/2d25d3b99f7be93f2bc69f006fb67a39cf39ce7c))
* **core:** use regular imports instead of require to load plugins ([#209](https://github.com/ghiscoding/slickgrid-universal/issues/209)) ([6816696](https://github.com/ghiscoding/slickgrid-universal/commit/6816696c98be0d2dd80c1ff49358bd49ee7caacb))

### Features

* **filters:** add Autocomplete/Select Filters collection observers ([#208](https://github.com/ghiscoding/slickgrid-universal/issues/208)) ([3b3b463](https://github.com/ghiscoding/slickgrid-universal/commit/3b3b4631e5d878ba72d5f2579c5a6b05cc1a7028))

## [0.7.7](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.6...v0.7.7) (2020-12-20)

**Note:** Version bump only for package slickgrid-universal

## [0.7.6](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.5...v0.7.6) (2020-12-20)

**Note:** Version bump only for package slickgrid-universal

## [0.7.5](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.4...v0.7.5) (2020-12-20)

**Note:** Version bump only for package slickgrid-universal

## [0.7.4](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.3...v0.7.4) (2020-12-20)

**Note:** Version bump only for package slickgrid-universal

## [0.7.3](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.2...v0.7.3) (2020-12-20)

### Bug Fixes

* **components:** don't instantiate composite editor twice ([#207](https://github.com/ghiscoding/slickgrid-universal/issues/207)) ([8548393](https://github.com/ghiscoding/slickgrid-universal/commit/854839358bf276432169447bebefe736de02f57d))
* **editors:** fix BS3,BS4 styles & slider value not shown with undefined ([#204](https://github.com/ghiscoding/slickgrid-universal/issues/204)) ([3aca8f9](https://github.com/ghiscoding/slickgrid-universal/commit/3aca8f9053365c1987f6c5abc43f8ce5eca015fb))
* **exports:** should be able to change export file name ([#205](https://github.com/ghiscoding/slickgrid-universal/issues/205)) ([9d26213](https://github.com/ghiscoding/slickgrid-universal/commit/9d262134b12da46ef1fea970f092d96ce875ed78))

## [0.7.2](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.1...v0.7.2) (2020-12-17)

### Bug Fixes

* **core:** range default should be inclusive instead of exclusive ([#203](https://github.com/ghiscoding/slickgrid-universal/issues/203)) ([b7f74ad](https://github.com/ghiscoding/slickgrid-universal/commit/b7f74ad8a1539aed32ac643b4fe395fbdecf4459))
* **sorting:** add cellValueCouldBeUndefined in grid option for sorting ([#202](https://github.com/ghiscoding/slickgrid-universal/issues/202)) ([865256e](https://github.com/ghiscoding/slickgrid-universal/commit/865256efe927a5715840963cb2945f16a402789b))
* **stylings:** small alignment issue with the slider value elm height ([5a453b8](https://github.com/ghiscoding/slickgrid-universal/commit/5a453b8739c07e07f835e111d7d3ca5d627a0c2f))

## [0.7.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.7.0...v0.7.1) (2020-12-17)

**Note:** Version bump only for package slickgrid-universal

# [0.7.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.6.0...v0.7.0) (2020-12-16)

### Bug Fixes

* **components:** refactor to use registerExternalResources grid option ([#199](https://github.com/ghiscoding/slickgrid-universal/issues/199)) ([7ca42f4](https://github.com/ghiscoding/slickgrid-universal/commit/7ca42f4242bfddd4dd746d7f3f37dbe1e3f7368b))

### Features

* **core:** methods to change column positions/visibilities dynamically ([#200](https://github.com/ghiscoding/slickgrid-universal/issues/200)) ([5048a4b](https://github.com/ghiscoding/slickgrid-universal/commit/5048a4b969f337f002dad552197d02f970590c73))

# [0.6.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.5.1...v0.6.0) (2020-12-14)

### Bug Fixes

* **core:** add console error if any of column def id includes dot ([#198](https://github.com/ghiscoding/slickgrid-universal/issues/198)) ([6ee40af](https://github.com/ghiscoding/slickgrid-universal/commit/6ee40af507b066602c39e057349b5ead6e7952f3))
* **demo:** changing page should remove unsaved cell styling ([17fa349](https://github.com/ghiscoding/slickgrid-universal/commit/17fa3499e298798fdeccf908feb0f0e5ee40436e))
* **stylings:** composite editor styling fixes for BS4 ([#195](https://github.com/ghiscoding/slickgrid-universal/issues/195)) ([305eb90](https://github.com/ghiscoding/slickgrid-universal/commit/305eb90c75e6a4aa076c62b5364b904dc5c6518e))
* **stylings:** re-align the svg icons & single/multiple-select icon+text ([#194](https://github.com/ghiscoding/slickgrid-universal/issues/194)) ([b730be7](https://github.com/ghiscoding/slickgrid-universal/commit/b730be7a75b3035c01aa7ca8f48a88df447ad461))

### Features

* **core:** add registerExternalResources for Components/Services ([#196](https://github.com/ghiscoding/slickgrid-universal/issues/196)) ([ee02f1d](https://github.com/ghiscoding/slickgrid-universal/commit/ee02f1d62d1a0601421352e43d17bd8c89e4348c))
* **core:** refactor code using the container service everywhere ([#197](https://github.com/ghiscoding/slickgrid-universal/issues/197)) ([96ce9bd](https://github.com/ghiscoding/slickgrid-universal/commit/96ce9bdbf18330e522dad0cbb0eda09c41f6a3df))
* **formatters:** add numberPrefix & Suffix to Decimal Formatter ([#193](https://github.com/ghiscoding/slickgrid-universal/issues/193)) ([0e4d30c](https://github.com/ghiscoding/slickgrid-universal/commit/0e4d30c0ee23bc598206fbba4e5ed406e4aeecfe))

## [0.5.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.5.0...v0.5.1) (2020-12-10)

**Note:** Version bump only for package slickgrid-universal

# [0.5.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.4.2...v0.5.0) (2020-12-10)

### Bug Fixes

* **editors:** make sure select editor is defined before reading a prop ([763f981](https://github.com/ghiscoding/slickgrid-universal/commit/763f98111d03652b0ad903ba487a3b8c83a5ef5d))
* **editors:** only translate button texts when enableTranslate is true ([b698c6b](https://github.com/ghiscoding/slickgrid-universal/commit/b698c6bd3f13af017c7f3c0113b8407269ba1e0d))
* **editors:** Select Editor option to return flat data w/complex object ([#189](https://github.com/ghiscoding/slickgrid-universal/issues/189)) ([4695cd3](https://github.com/ghiscoding/slickgrid-universal/commit/4695cd3b6871dc1ceca4036fd30935eca8011b7e))
* **exports:** when cell value is empty object return empty string ([#190](https://github.com/ghiscoding/slickgrid-universal/issues/190)) ([cd34901](https://github.com/ghiscoding/slickgrid-universal/commit/cd349012c82a8bdff113fb9f8ef23ea18c6e3035))

### Features

* **components:** extract CompositeEditor & EmptyWarning Components ([#191](https://github.com/ghiscoding/slickgrid-universal/issues/191)) ([00cf9a2](https://github.com/ghiscoding/slickgrid-universal/commit/00cf9a22e1924a46ed637d52bba8efc02ef7eea1))

## [0.4.2](https://github.com/ghiscoding/slickgrid-universal/compare/v0.4.1...v0.4.2) (2020-12-07)

### Bug Fixes

* **exports:** deprecated exportOptions should still be working ([19145b2](https://github.com/ghiscoding/slickgrid-universal/commit/19145b26274859b7ba24cf1196262deb74fdb389))

## [0.4.1](https://github.com/ghiscoding/slickgrid-universal/compare/v0.4.0...v0.4.1) (2020-12-07)

### Bug Fixes

* **exports:** remove unsupported browser IE6-10 code ([25411e5](https://github.com/ghiscoding/slickgrid-universal/commit/25411e5e88cb2922d7fdeb40fe29541437acd9a6))

# [0.4.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.3.0...v0.4.0) (2020-12-07)

### Bug Fixes

* **styling:** Compound Filter Operator dropdown too wide in BS4 ([9cb5750](https://github.com/ghiscoding/slickgrid-universal/commit/9cb575029e9b875af63cf131c1511e5e2c2036f2))

### Features

* **editors:** add few editor options to LongText (textarea) Editor ([a975882](https://github.com/ghiscoding/slickgrid-universal/commit/a975882ce0772728a7bcd2bc75131d650b093144))

# [0.3.0](https://github.com/ghiscoding/slickgrid-universal/compare/v0.2.15...v0.3.0) (2020-12-02)

### Bug Fixes

* **core:** properly export Enums, Interfaces, Services & Utilities ([#184](https://github.com/ghiscoding/slickgrid-universal/issues/184)) ([0c23398](https://github.com/ghiscoding/slickgrid-universal/commit/0c233984a6e9d718659c119b65a95d6c38d36b0c))
* **core:** showing/hiding column shouldn't affect its freezing position ([#185](https://github.com/ghiscoding/slickgrid-universal/issues/185)) ([2a812ed](https://github.com/ghiscoding/slickgrid-universal/commit/2a812edb82c8004ab43df224c67ede228ab72c00))

### Features

* **core:** add enableMouseWheelScrollHandler grid option ([#170](https://github.com/ghiscoding/slickgrid-universal/issues/170)) ([53598d9](https://github.com/ghiscoding/slickgrid-universal/commit/53598d9bf36d26c41e7587dd74678687ba47fb3d))

## [0.2.15](https://github.com/ghiscoding/slickgrid-universal/compare/v0.2.0...v0.2.15) (2020-11-30)

### Bug Fixes

* **core:** don't expose src folder on npm & update few npm package ([#168](https://github.com/ghiscoding/slickgrid-universal/issues/168)) ([3c05938](https://github.com/ghiscoding/slickgrid-universal/commit/3c059381b35bba88ea98d0206692c912c625f227))
* **core:** rename i18n to translater & fix few other issues ([#174](https://github.com/ghiscoding/slickgrid-universal/issues/174)) ([34c963a](https://github.com/ghiscoding/slickgrid-universal/commit/34c963a2bcef1b841d3c62ea405a4bc49be98a5c))
* **editors:** make sure editor element exist before focusing ([e57235b](https://github.com/ghiscoding/slickgrid-universal/commit/e57235b4339ffa1bee522c245665bb598d963fd1))
* **examples:** queued edit cells style should follow page it was edited ([#167](https://github.com/ghiscoding/slickgrid-universal/issues/167)) ([bf72139](https://github.com/ghiscoding/slickgrid-universal/commit/bf7213994151c148e878d703ea21d8f8ffb43ca8))
* **extensions:** draggable grouping style change to look better ([#171](https://github.com/ghiscoding/slickgrid-universal/issues/171)) ([d00be88](https://github.com/ghiscoding/slickgrid-universal/commit/d00be8868370f3679555b8f52ef4ad85916c93ac))
* **formatters:** date formatters should accept ISO input & output to US ([#172](https://github.com/ghiscoding/slickgrid-universal/issues/172)) ([85ce7cf](https://github.com/ghiscoding/slickgrid-universal/commit/85ce7cf3636d5bb43d3ef18ec6998bb0c423d218))
