import { fileURLToPath } from 'node:url';
import { configDefaults, defineConfig } from 'vitest/config';

const formulaEngineSource = fileURLToPath(new URL('../packages/formula-engine/src/', import.meta.url));

export default defineConfig({
  resolve: {
    // Collect coverage for the workspace dependency from source instead of its compiled package.
    alias: [
      { find: /^@slickgrid-universal\/formula-engine$/, replacement: `${formulaEngineSource}index.ts` },
      { find: /^@slickgrid-universal\/formula-engine\/(.+)$/, replacement: `${formulaEngineSource}$1.ts` },
    ],
  },
  // VM tests load files directly; avoid Vite crawling generated HTML pages.
  environments: {
    __vitest_vm__: {
      optimizeDeps: {
        entries: [],
      },
    },
  },
  test: {
    // clearMocks: true,
    coverage: {
      include: ['packages/**/*.ts'],
      exclude: [
        ...configDefaults.exclude,
        '**/frameworks/**',
        '**/__tests__/**',
        '**/enums/**',
        '**/interfaces/**',
        '**/models/**',
        '**/types/**',
        '**/*.d.ts',
        '**/global-grid-options.ts',
        '**/salesforce-global-grid-options.ts',
        '**/*.interface.ts',
        '**/interfaces.ts',
        '**/formula-callback.ts',
        '**/formula-editor/src/formula-errors.ts',
        '**/formula-editor/src/formula-functions.ts',
        '**/enums.index.ts',
        '**/index.ts',
        '**/*.spec.ts',
      ],
      provider: 'v8',
      reportsDirectory: 'test/vitest-coverage',
      reportOnFailure: true,
    },
    exclude: [...configDefaults.exclude, 'frameworks/*'],
    environment: 'jsdom',
    injectCjsGlobals: false,
    // Reuse the jsdom VM between files while retaining per-file isolation.
    // This avoids creating a new jsdom environment for every test file.
    pool: 'vmThreads',
    onUnhandledError: (error) => {
      // Ignore specific error patterns
      // not really sure why JSDOM throws these errors but it doesn't impact the tests
      // see https://github.com/jsdom/jsdom/issues/2156
      const ignoredErrors = [/removeEventListener/, /invalid EventTarget/];

      return !ignoredErrors.some((pattern) => pattern.test(error.message));
    },
    fakeTimers: {
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask'],
    },
    globalSetup: './test/vitest-global-setup.ts',
    reporters: ['default', 'junit'],
    outputFile: {
      junit: './test-report.junit.xml',
    },
    setupFiles: ['./test/vitest-pretest.ts', './test/vitest-global-mocks.ts'],
    testTimeout: 60000,
    watch: false,
  },
});
