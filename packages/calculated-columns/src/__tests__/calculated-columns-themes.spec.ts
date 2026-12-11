import { cpSync, mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

interface SassModule {
  compileString(
    source: string,
    options: {
      url: URL;
      loadPaths: string[];
      quietDeps: boolean;
      style: 'compressed';
      logger: { warn: () => void; debug: () => void };
    }
  ): { css: string };
}

interface PostCssModule {
  parse(css: string): {
    walkRules(callback: (rule: { selector: string; walkDecls: (property: string, callback: (declaration: { value: string }) => void) => void }) => void): void;
  };
}

const currentDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(currentDir, '../../../..');
const packageRequire = createRequire(join(root, 'packages/calculated-columns/package.json'));
const sass = packageRequire('sass') as SassModule;
const postcss = packageRequire('postcss') as PostCssModule;
const packageStylesheet = relative(currentDir, join(root, 'packages/calculated-columns/src/styles/slick-calculated-columns.scss')).replace(/\\/g, '/');
const themes = ['default', 'bootstrap', 'fluent', 'material', 'salesforce'];
const themeVariants = themes.flatMap((theme) => (theme === 'fluent' ? [theme] : [theme, `${theme}.lite`]));
const themeStyles = new Map<string, string>();
let fixture: string;

function compileTheme(theme: string): string {
  const source = `
    @use '@slickgrid-universal/common/dist/styles/sass/slickgrid-theme-${theme}.scss';
    @use '${packageStylesheet}';
  `;
  return sass.compileString(source, {
    url: pathToFileURL(join(currentDir, 'entry.scss')),
    loadPaths: [join(fixture, 'node_modules')],
    quietDeps: true,
    style: 'compressed',
    logger: { warn: () => undefined, debug: () => undefined },
  }).css;
}

function declaration(css: string, selector: string, property: string): string {
  let value: string | undefined;
  postcss.parse(css).walkRules((rule) => {
    if (splitSelectors(rule.selector).includes(selector)) {
      rule.walkDecls(property, (decl) => (value = decl.value));
    }
  });
  expect(value, `Expected ${selector} to define ${property}`).toBeDefined();
  return value!;
}

function splitSelectors(selectorList: string): string[] {
  const selectors: string[] = [];
  let depth = 0;
  let selectorStart = 0;

  for (let index = 0; index < selectorList.length; index++) {
    const character = selectorList[index];
    if (character === '(' || character === '[') {
      depth++;
    } else if (character === ')' || character === ']') {
      depth--;
    } else if (character === ',' && depth === 0) {
      selectors.push(selectorList.slice(selectorStart, index).trim());
      selectorStart = index + 1;
    }
  }

  selectors.push(selectorList.slice(selectorStart).trim());
  return selectors;
}

beforeAll(() => {
  fixture = mkdtempSync(join(tmpdir(), 'slickgrid-calculated-columns-themes-'));
  const common = join(fixture, 'common');
  mkdirSync(join(common, 'dist/styles/sass'), { recursive: true });
  cpSync(join(root, 'packages/common/src/styles'), join(common, 'dist/styles/sass'), { recursive: true });
  mkdirSync(join(fixture, 'node_modules/@slickgrid-universal'), { recursive: true });
  symlinkSync(common, join(fixture, 'node_modules/@slickgrid-universal/common'), 'junction');
  for (const dependency of ['vanilla-calendar-pro', 'multiple-select-vanilla']) {
    symlinkSync(realpathSync(join(root, 'packages/common/node_modules', dependency)), join(fixture, 'node_modules', dependency), 'junction');
  }
  for (const theme of themeVariants) {
    themeStyles.set(theme, compileTheme(theme));
  }
}, 60000);

afterAll(() => {
  rmSync(fixture, { recursive: true, force: true });
});

describe.each(themeVariants)('Calculated Columns %s theme styling', (theme) => {
  it('renders header and menu icons with the current theme text color', () => {
    const css = themeStyles.get(theme)!;
    const headerIcon = '.slick-calculated-column-header .slick-column-name::before';
    const menuIcon = '.slick-menu-icon.slick-calculated-column-menu-icon';

    expect(declaration(css, headerIcon, 'background-color')).toBe('var(--slick-calculated-column-header-icon-color, currentColor)');
    expect(declaration(css, headerIcon, 'mask')).toContain('data:image/svg+xml');
    expect(declaration(css, '.slick-calculated-column-header-no-icon .slick-column-name::before', 'display')).toBe('none');
    expect(declaration(css, menuIcon, 'background-color')).toBe('currentColor');
    expect(declaration(css, menuIcon, 'mask')).toContain('data:image/svg+xml');
  });

  it('uses SlickGrid menu, form, and focus tokens for the dialog and pickers', () => {
    const css = themeStyles.get(theme)!;
    const dialog = '.slick-calculated-column-dialog';
    const pickerMenu = '.slick-calculated-column-dialog .slick-calculated-column-options';

    expect(declaration(css, dialog, '--slick-calculated-column-surface')).toContain('var(--slick-menu-bg-color');
    expect(declaration(css, dialog, '--slick-calculated-column-text')).toContain('var(--slick-menu-color');
    expect(declaration(css, dialog, 'background')).toBe('var(--slick-calculated-column-surface)');
    expect(declaration(css, dialog, 'color')).toBe('var(--slick-calculated-column-text)');
    expect(declaration(css, dialog, '--slick-calculated-column-accent')).toContain('var(--slick-primary-color');
    expect(declaration(css, `${dialog} .slick-calculated-column-field :is(input,select,textarea)`, 'background')).toBe(
      'var(--slick-form-control-bg-color, var(--slick-calculated-column-surface))'
    );
    expect(declaration(css, `${dialog} .slick-calculated-column-expression-mirror`, 'position')).toBe('absolute');
    expect(declaration(css, `${dialog} .slick-calculated-column-token-reference`, 'color')).toBe('var(--slick-calculated-column-accent)');
    expect(declaration(css, `${dialog} .slick-calculated-column-autocomplete`, 'max-block-size')).toBe('10rem');
    expect(declaration(css, `${dialog} .slick-calculated-column-autocomplete`, 'overflow-x')).toBe('hidden');
    expect(declaration(css, `${dialog} .slick-calculated-column-autocomplete`, 'background')).toBe('var(--slick-calculated-column-surface)');
    expect(declaration(css, `${dialog} .slick-calculated-column-expression-error`, 'color')).toBe('var(--color-danger, #dc3545)');
    expect(declaration(css, `${dialog} .slick-calculated-column-field textarea[aria-invalid=true]`, 'border-color')).toBe('var(--color-danger, #dc3545)');
    expect(declaration(css, `${dialog} :is(input,select,textarea,button,summary):focus-visible`, 'outline')).toBe(
      '2px solid var(--slick-calculated-column-accent)'
    );
    expect(declaration(css, pickerMenu, 'background')).toBe('var(--slick-calculated-column-surface)');
    expect(declaration(css, pickerMenu, 'box-shadow')).toContain('var(--slick-submenu-box-shadow');
  });

  it('uses SlickGrid dark mode tokens for the dialog and pickers', () => {
    const css = themeStyles.get(theme)!;
    const darkMode = '.slick-dark-mode';
    const darkDialog = '.slick-calculated-column-dialog.slick-dark-mode';

    expect(declaration(css, darkMode, '--slick-menu-bg-color')).toBe('var(--slick-base-dark-menu-bg-color)');
    expect(declaration(css, darkMode, '--slick-menu-color')).toBe('#ededed');
    expect(declaration(css, darkMode, '--slick-menu-divider-color')).toBe('#606060');
    expect(declaration(css, darkMode, '--slick-form-control-bg-color')).toBe('var(--slick-base-dark-menu-bg-color)');
    expect(declaration(css, darkDialog, '--slick-calculated-column-accent-text')).toBe('#15181c');
    expect(declaration(css, darkDialog, 'color-scheme')).toBe('dark');
  });
});
