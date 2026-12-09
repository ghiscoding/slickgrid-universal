import { describe, expect, it } from 'vitest';
import { replaceMergedGridOptionArrays } from '../global-grid-options.js';
import type { GridOption } from '../interfaces/index.js';

describe('replaceMergedGridOptionArrays()', () => {
  const createMerged = () =>
    ({
      gridMenu: { hideCommands: ['a', 'b'] },
      contextMenu: { hideCommands: ['a', 'b'] },
      textExportOptions: { menuFormats: ['csv', 'txt'] },
    }) as unknown as GridOption;

  it('should replace merged lists with copies of the user lists', () => {
    const merged = createMerged();
    const gridOptions = { gridMenu: { hideCommands: ['x'] }, textExportOptions: { menuFormats: [] } } as unknown as GridOption;

    replaceMergedGridOptionArrays(merged, gridOptions);

    expect(merged.gridMenu!.hideCommands).toEqual(['x']);
    expect(merged.gridMenu!.hideCommands).not.toBe(gridOptions.gridMenu!.hideCommands);
    expect(merged.contextMenu!.hideCommands).toEqual(['a', 'b']);
    expect(merged.textExportOptions!.menuFormats).toEqual([]);
  });

  it('should use the fallback lists only when the user lists are undefined', () => {
    const merged = createMerged();
    const gridOptions = { gridMenu: { hideCommands: ['x'] } } as unknown as GridOption;
    const fallback = { gridMenu: { hideCommands: ['y'] }, contextMenu: { hideCommands: ['z'] }, textExportOptions: { menuFormats: ['xlsx'] } } as any;

    replaceMergedGridOptionArrays(merged, gridOptions, fallback);

    expect(merged.gridMenu!.hideCommands).toEqual(['x']);
    expect(merged.contextMenu!.hideCommands).toEqual(['z']);
    expect(merged.textExportOptions!.menuFormats).toEqual(['xlsx']);
  });

  it('should not create menus missing from the merged options', () => {
    const merged = {} as GridOption;

    replaceMergedGridOptionArrays(merged, { headerMenu: { hideCommands: ['x'] }, textExportOptions: { menuFormats: ['csv'] } } as unknown as GridOption);

    expect(merged).toEqual({});
  });
});
