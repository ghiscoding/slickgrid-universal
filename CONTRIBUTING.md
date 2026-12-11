# Contributing

We'd love for you to contribute and to make this project even better than it is today! If this interests you, please start by consulting the project [Documentation](https://ghiscoding.gitbook.io/slickgrid-universal/) website. Once that is done and you believe that you can help us with new features, improvement or even fixes then go ahead and submit a Pull Request.

Before accepting any Pull Request, we need to make sure that you followed the steps shown below.

### <a name="submit-pr"></a> Submitting a PR

This project follows [GitHub's standard forking model](https://guides.github.com/activities/forking/). Please fork the project to submit pull requests.

### Steps

1. clone the lib (or your own fork copy):
   - `git clone https://github.com/ghiscoding/slickgrid-universal/`
2. Install from the repo root with `pnpm install`. Node.js and pnpm requirements are in [`package.json`](package.json).
3. Run `pnpm lint` and `pnpm format:check`.
4. Build the shared packages with `pnpm build:universal` before running Vitest.
   - `pnpm test` for a single run
   - `pnpm test:watch` for watch mode
   - `pnpm test:coverage` for coverage
5. For a full monorepo build, run `pnpm build`. It cleans build output, runs Oxlint, and applies Oxfmt before compiling.

### Linting and formatting

The repo uses Oxlint for linting and Oxfmt for formatting. Run `pnpm format:write` to apply the formatting rules in [`.oxfmtrc.json`](.oxfmtrc.json).

- **VS Code** recommends Oxc for format on save and Svelte for `.svelte` files. [`.vscode/extensions.json`](.vscode/extensions.json)
- **Zed** requires the Oxc extension for format on save and the Svelte extension for `.svelte` files. [`.zed/settings.json`](.zed/settings.json)
