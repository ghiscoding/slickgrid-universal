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

it('hides local pagination during initial Pivot Mode and restores the source page', async () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const pivot = new SlickPivot();
  const wrapper = new SlickgridSvelteCore(
    container,
    [{ id: 'region', field: 'region', name: 'Region' }],
    {
      enablePagination: true,
      pagination: { pageSize: 1, pageSizes: [1, 2], pageNumber: 2 },
      externalResources: [pivot],
      pivotOptions: { pivotMode: true, spec: { rows: ['region'] } },
    },
    [
      { id: 1, region: 'East' },
      { id: 2, region: 'West' },
    ]
  );
  try {
    await Promise.resolve();
    await Promise.resolve();
    expect(pivot.isPivotMode()).toBe(true);
    expect(wrapper.showPagination).toBe(false);
    expect(wrapper.dataView!.getPagingInfo().pageNum).toBe(1);
    expect(pivot.getResult()?.sourceRowCount).toBe(2);
    pivot.dispose();
    expect(wrapper.showPagination).toBe(true);
    expect(wrapper.slickGrid!.getDataItem(0).id).toBe(2);
  } finally {
    wrapper.dispose();
    container.remove();
  }
});

it('restores the Svelte host grid and its menu when Pivot is disposed independently', async () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const pivot = new SlickPivot();
  const wrapper = new SlickgridSvelteCore(
    container,
    [
      { id: 'region', field: 'region', name: 'Region' },
      { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
    ],
    {
      enableGridMenu: true,
      showHeaderRow: true,
      externalResources: [pivot],
      pivotOptions: { pivotMode: true, spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] } },
    },
    [{ id: 1, region: 'East', amount: 10 }]
  );
  try {
    const grid = wrapper.slickGrid!;
    const menu = wrapper.extensionService.getExtensionInstanceByName('gridMenu');
    await Promise.resolve();
    expect(grid.getData()).toBe(pivot.rowModel);
    expect(grid.getOptions().showHeaderRow).toBe(false);
    await pivot.setPivotMode(false);
    expect(grid.getData()).toBe(wrapper.dataView);
    expect(grid.getOptions().showHeaderRow).toBe(true);
    await pivot.setPivotMode(true);
    expect(grid.getData()).toBe(pivot.rowModel);

    pivot.dispose();
    expect(wrapper.slickGrid).toBe(grid);
    expect(grid.getData()).toBe(wrapper.dataView);
    expect(grid.getColumns().map((column) => column.id)).toEqual(['region', 'amount']);
    expect(grid.getOptions().showHeaderRow).toBe(true);
    expect(wrapper.extensionService.getExtensionInstanceByName('gridMenu')).toBe(menu);
  } finally {
    wrapper.dispose();
    container.remove();
  }
});
