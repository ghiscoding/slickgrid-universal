import { expect, it } from 'vitest';

import { SlickgridSvelteCore } from '../../../../frameworks/slickgrid-svelte/src/slickgridSvelteCore.js';
import { SlickPivot } from '../slickPivot.js';

Object.defineProperty(document.styleSheets[0], 'ownerNode', { get: () => Array.from(document.querySelectorAll('style')).at(-1) });

it('renders Pivot Mode on the Svelte grid and restores source mode on the same grid', async () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const pivot = new SlickPivot();
  const wrapper = new SlickgridSvelteCore(
    container,
    [
      { id: 'region', field: 'region', name: 'Region' },
      { id: 'year', field: 'year', name: 'Year' },
      { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
    ],
    {
      externalResources: [pivot],
      pivotOptions: {
        pivotMode: true,
        spec: { rows: ['region'], columns: ['year'], values: [{ field: 'amount', aggregator: 'sum' }] },
      },
    },
    [{ id: 1, region: 'East', year: 2025, amount: 10 }]
  );

  try {
    const grid = wrapper.slickGrid!;
    await Promise.resolve();

    expect(grid.getPreHeaderPanel()).not.toBeNull();
    expect(grid.getData()).toBe(pivot.rowModel);
    expect(grid.getColumns().map((column) => column.name)).toContain('2025');
    expect(pivot.getResult()?.cells['["East"]']['[2025]']).toEqual([10]);

    await pivot.setPivotMode(false);
    expect(wrapper.slickGrid).toBe(grid);
    expect(grid.getData()).toBe(wrapper.dataView);
    expect(grid.getColumns().map((column) => column.id)).toEqual(['region', 'year', 'amount']);
  } finally {
    wrapper.dispose();
    container.remove();
  }
});
