# SlickGrid Universal repository guidance

## Project context

This is a pnpm monorepo for SlickGrid Universal:

- `packages/` contains shared/core packages.
- `frameworks/` contains Angular, React, Vue, and Aurelia wrappers.
- `frameworks-plugins/` contains framework-specific plugins.
- `demos/` contains demo applications; the Angular demo is under `demos/angular`.
- `test/` contains shared test configuration and Cypress support.

Changes in `packages/` can affect every framework. Preserve backward compatibility: prefer additive changes, overloads, and deprecations over breaking API changes.
The framework has many options; ensure new options do not contradict or interfere with existing ones.

## Working rules

- Use pnpm 11 and the Node version declared in `package.json`.
- Keep changes focused and follow nearby code patterns.
- Use `madge` for JavaScript/TypeScript dependency impact and `madge --circular` for circular dependency checks when available.
- Prefer non-SVG output for machine use; use SVG only for visualization.
- Use strict TypeScript and preserve existing public API naming and behavior.
- Prefer `interface` for object shapes when consistent with surrounding code.
- Use `protected` for class methods that may be extended.
- Follow existing naming conventions, such as `_privateField` and `publicMethod`.
- Avoid circular dependencies. Use `madge --circular` when dependency impact needs verification.
- For plugin changes, preserve existing `init()`, `dispose()`, `getOptions()`, and `setOptions()` lifecycle methods where applicable. Use `BindingEventService` for DOM event binding and cleanup.
- Plugins extend SlickGrid and use `SlickEventHandler` where applicable. Support both grid options and column definition options.
- When changing shared behavior, check all four framework wrappers and relevant demos. Vanilla and framework demos are numbered differently; see `.agents/skills/read-docs-and-interfaces/demo-equivalents.md` for the matching demos and Cypress specs.
- Never edit generated `dist/` output unless explicitly requested.
- When drafting a pull request, follow `.github/pull_request_template.md`, including its conventional-commit title requirement and applicable sections and checklist items.
- When asked for a PR title and description, return them in two separate Markdown sections, `Title` and `Description`, each with its own fenced Markdown code block so either can be copied independently. Follow `.github/pull_request_template.md` for the description.
- Keep interactions and commit messages concise while preserving clarity.

## Testing and quality

- Unit tests use Vitest with `test/vitest.config.mts`.
- Vitest unit tests use `.spec.ts` files; Cypress E2E tests use `.cy.ts` files under `test/cypress/e2e/`.
- E2E tests use Cypress with `test/cypress.config.ts`.
- Cypress tests use `testIsolation: false`; preserve their execution order and inherited state.
- Cypress tests are serial: new tests inherit the grid/page state left by previous tests, so do not assume a fresh page or selection and do not reorder tests without checking dependencies.
- Prefer delegating Cypress runs, debugging, and test fixes to a smaller-model task sub-agent. The main agent should focus on production changes and use the sub-agent's concise result rather than running the E2E suite directly unless the user explicitly asks otherwise.
- Tests commonly live in `__tests__/` subdirectories. Native/vanilla tests are under `packages/`; Angular library unit tests are under `frameworks/angular-slickgrid/` and its Cypress E2E tests are under `demos/angular/test/cypress/`.
- Before starting any dev, watch, or preview server (`pnpm dev`, `pnpm dev:<framework>`, `pnpm vite:watch`, or `pnpm *:serve`), first check whether the demo port is already in use. The user often runs the watch server locally, and starting a duplicate is slow and conflicts on the same port.
  - Demo ports: Vanilla `8888`, Angular `4300`, React `8000`, Vue `7000`, and Aurelia `7070`.
  - Identify the listener and whether packages are being watched (`lerna watch`). In PowerShell:

    ```powershell
    $conn = Get-NetTCPConnection -LocalPort 8888 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($conn) {
      (Get-CimInstance Win32_Process -Filter "ProcessId=$($conn.OwningProcess)").CommandLine
      'package watcher: ' + [bool](Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'lerna(\.js)?"?\s+watch' })
    }
    ```

    On macOS/Linux, use `lsof -nP -iTCP:8888 -sTCP:LISTEN` and `ps -o args= -p <pid>`, and look for a `lerna watch` process with `pgrep -fl "lerna.*watch"`.
  - If the port is in use, reuse the server without asking:
    - A Vite dev server or `ng serve` with a package watcher (`pnpm dev`) rebuilds changed packages automatically.
    - Without a watcher (for example, `pnpm vite:watch`), rebuild changed packages yourself (for example, `pnpm build:universal`).
    - A `vite preview` server serves a prebuilt demo, so rebuild the demo before validating changes.
  - Ask the user only when the listener can't be identified or doesn't look like the expected demo server, or when the port is free. Starting a server is slow, and the user may prefer to start it in their own terminal.
  - Never stop a server you didn't start. Stop servers you started once validation is finished.
- For the Vanilla demo suite, serve the demo on port 8888, then run the root Cypress CI suite with `pnpm cypress:ci`. To run one spec while iterating, pass its path directly (for example, `pnpm cypress:ci --spec test/cypress/e2e/example33.cy.ts`).
  - While iterating, use `pnpm dev`, which builds the packages and watches both the packages and the demo. If the packages are already built and won't change, `pnpm vite:watch` starts only the demo dev server, which is faster.
  - For a CI-like run, build first, then serve the built demo: `pnpm build:universal`, `pnpm build:dev`, then `pnpm vanilla:serve:demo`.
- Demos consume the packages' built `dist/` output, not their `src/`. Without `pnpm dev` running, rebuild changed packages (for example, `pnpm build:universal`) before validating them in a demo.
- Framework demos provide headless Cypress CI scripts. The `*:serve` scripts preview a prebuilt demo, so build it first as CI does (`pnpm build:universal`, then `pnpm <framework>:build:framework`, `pnpm <framework>:build:framework-plugins`, and `pnpm <framework>:build:demo`), then start the matching demo server (`pnpm angular:serve`, `pnpm aurelia:serve`, `pnpm react:serve`, or `pnpm vue:serve`).
- Run the corresponding root CI command: `pnpm angular:cypress:ci`, `pnpm aurelia:cypress:ci`, `pnpm react:cypress:ci`, or `pnpm vue:cypress:ci` (for example, `pnpm aurelia:cypress:ci`). These commands use each framework's Cypress config and are preferred for validating framework-specific E2E suites.
- Add or update tests for behavior changes, especially in core packages.
- Maintain 100% statement and line coverage for every changed production source file. Branch and function coverage percentages are informational.
- Before committing, verify line coverage with unit tests scoped to each changed production source file and include all relevant tests. Passing tests or aggregate coverage alone is not sufficient. For changed test, documentation, or configuration files that are not production-code coverage targets, run the applicable tests or checks instead.
- While actively iterating with the user, prefer cheap validation such as TypeScript diagnostics, targeted browser/manual checks, or focused benchmarks. Do not run Vitest entire test suite after every small prompt or exploratory edit; save focused Vitest runs for stable checkpoints, when the user asks, or final validation before handing off.
- Run the smallest relevant checks first, then broader checks when practical:

```text
pnpm test
pnpm lint
pnpm format:check
pnpm build
```

- Use `pnpm lint:fix` and `pnpm format:write` only when autofix or formatting changes are intended.
- Check the applicable `.oxlintrc.json` when working in Angular or framework-plugin code. The repository has four configurations: root `.oxlintrc.json`, `frameworks/angular-slickgrid/.oxlintrc.json`, `demos/angular/.oxlintrc.json`, and `frameworks-plugins/angular-row-detail-plugin/.oxlintrc.json`.

## Documentation

 Update corresponding framework documentation under `frameworks/*/docs/` when applicable.
 When adding a migration guide entry (`docs/migrations/migration-to-XX.x.md` and its `frameworks/*/docs/migrations/` copies), also update the matching AI skill in `docs/migrations/migration-to-XX.x/SKILL.md` and its `frameworks/*/docs/migrations/` copies.
 Include code examples that work across all supported frameworks.

## Common commands

- `pnpm build` builds all packages and frameworks; it is also the `Build Everything` task.
- `pnpm lint` runs OXLint across the repository.
- `pnpm lint:fix` applies available OXLint fixes.
- `pnpm format:check` checks formatting with Oxfmt (config in `.oxfmtrc.json`); `pnpm format:write` formats files.
- `pnpm test` runs Vitest; `pnpm test:coverage` runs Vitest with coverage.
- `pnpm dev` starts the Vanilla demo; use `pnpm dev:angular`, `pnpm dev:react`, `pnpm dev:vue`, or `pnpm dev:aurelia` for framework demos.

## Monorepo structure

- Changes to `packages/` affect all framework wrappers.
- Framework wrappers depend on core packages; prefer relative imports within packages.
- Avoid circular dependencies.

## Code review focus

- Verify tests pass and coverage remains high.
- Check impact across all four framework implementations.
- Ensure new options do not contradict or overlap with existing ones.
- Check that examples work in all framework demos.

## Completion checklist

- Review the diff for unrelated changes and accidental generated files.
- Verify affected tests, lint, and formatting.
- Mention any checks that could not be run and why.

<!-- rtk-instructions v2 -->
# RTK - Token-Optimized CLI

`rtk` is a CLI proxy that filters and compresses command output, saving 60-90% tokens.

## Rule

When `rtk` is available, prefer `rtk <command>` for terminal commands.

Use this as the default-first policy for tests, lint/typecheck/build, git, and diagnostics commands. Apply the same pattern to analogous commands.

Examples:

```text
vitest                     -> rtk vitest
jest                       -> rtk jest
git status                 -> rtk git status
tsc                        -> rtk tsc
ls                         -> rtk ls .
```

Git mappings:

```text
git status                 -> rtk git status
git log -n 10              -> rtk git log -n 10
git diff                   -> rtk git diff
```

If `rtk` is unavailable, run the raw command instead of failing.

For Vitest, default to `rtk vitest run`. Use direct repo-root paths for focused specs and `test/vitest.config.mts`, for example:

```text
rtk vitest run --config test/vitest.config.mts packages/common/src/services/foo.spec.ts
```

Prefer `vitest run` over `pnpm exec vitest` when the Vitest binary is available.

For Cypress, default to `rtk cypress run --config-file test/cypress.config.ts --spec <spec-path>`. If Cypress is not on `PATH`, use `pnpm exec cypress run --config-file test/cypress.config.ts --spec <spec-path>`.

## Low-token availability check

For PowerShell terminals, check once per terminal session and cache the result:

```powershell
if (-not $env:RTK_AVAILABLE) {
	if (Get-Command rtk -ErrorAction SilentlyContinue) {
		$env:RTK_AVAILABLE = '1'
	}
	else {
		$env:RTK_AVAILABLE = '0'
	}
}
```

For bash/zsh terminals:

```bash
if [ -z "${RTK_AVAILABLE+x}" ]; then
  if command -v rtk >/dev/null 2>&1; then
    export RTK_AVAILABLE=1
  else
    export RTK_AVAILABLE=0
  fi
fi
```

Use `rtk` only when the cached availability flag is enabled. Do not re-run the availability check before every command. If an `rtk` command unexpectedly fails because it is unavailable, set the flag to `0` and retry once without `rtk`.

## Meta commands

Use these directly:

```text
rtk gain              # Token savings dashboard
rtk gain --history    # Per-command savings history
rtk discover          # Find missed rtk opportunities
rtk proxy <cmd>       # Run raw (no filtering) but track usage
```
<!-- /rtk-instructions -->
