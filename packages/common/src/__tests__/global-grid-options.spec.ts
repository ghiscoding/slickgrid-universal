import { describe, expect, it } from 'vitest';

import { replaceMergedGridOptionArrays } from '../global-grid-options.js';
import type { GridOption } from '../interfaces/index.js';

describe('replaceMergedGridOptionArrays()', () => {
  const createMerged = (): GridOption => ({
    gridMenu: { hideCommands: ['clear-filter', 'clear-sorting'] },
    contextMenu: { hideCommands: ['copy', 'export-csv'] },
    textExportOptions: { menuFormats: ['csv', 'txt'] },
  });

  it('should replace merged lists with copies of the user lists', () => {
    const merged = createMerged();
    const gridOptions: GridOption = { gridMenu: { hideCommands: ['clear-filter'] }, textExportOptions: { menuFormats: [] } };

    replaceMergedGridOptionArrays(merged, gridOptions);

    expect(merged.gridMenu!.hideCommands).toEqual(['clear-filter']);
    expect(merged.gridMenu!.hideCommands).not.toBe(gridOptions.gridMenu!.hideCommands);
    expect(merged.contextMenu!.hideCommands).toEqual(['copy', 'export-csv']);
    expect(merged.textExportOptions!.menuFormats).toEqual([]);
  });

  it('should use the fallback lists only when the user lists are undefined', () => {
    const merged = createMerged();
    const gridOptions: GridOption = { gridMenu: { hideCommands: [] } };
    const fallback: Partial<GridOption> = {
      gridMenu: { hideCommands: ['clear-sorting'] },
      contextMenu: { hideCommands: ['export-csv'] },
      textExportOptions: { menuFormats: ['txt'] },
    };

    replaceMergedGridOptionArrays(merged, gridOptions, fallback);

    expect(merged.gridMenu!.hideCommands).toEqual([]);
    expect(merged.contextMenu!.hideCommands).toEqual(['export-csv']);
    expect(merged.contextMenu!.hideCommands).not.toBe(fallback.contextMenu!.hideCommands);
    expect(merged.textExportOptions!.menuFormats).toEqual(['txt']);
    expect(merged.textExportOptions!.menuFormats).not.toBe(fallback.textExportOptions!.menuFormats);
  });

  it('should not create menus missing from the merged options', () => {
    const merged: GridOption = {};

    replaceMergedGridOptionArrays(merged, { headerMenu: { hideCommands: ['sort-asc'] }, textExportOptions: { menuFormats: ['csv'] } });

    expect(merged).toEqual({});
  });
});
