import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
import { Editors, type Column, type Formatter } from '@slickgrid-universal/common';
import { Slicker, type SlickVanillaGridBundle } from '@slickgrid-universal/vanilla-bundle';
import { ExampleGridOptions } from './example-grid-options.js';

interface SalesRow {
  id: number;
  product: string;
  revenue: number;
  cost: number;
}

type SalesColumn = Column & CalculatedColumnDefinition;

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const currencyFormatter: Formatter<SalesRow> = (_row, _cell, value) => (typeof value === 'number' ? currency.format(value) : value);

export default class Example49 {
  private gridBundle?: SlickVanillaGridBundle;

  attached() {
    const columns: SalesColumn[] = [
      { id: 'product', name: 'Product', field: 'product', minWidth: 140 },
      { id: 'revenue', name: 'Revenue', field: 'revenue', editor: { model: Editors.float }, formatter: currencyFormatter },
      { id: 'cost', name: 'Cost', field: 'cost', editor: { model: Editors.float }, formatter: currencyFormatter },
      {
        id: 'profit',
        name: 'Profit',
        field: 'profit',
        editor: { model: Editors.float }, // Calculated Columns suppresses the configured cell editor.
        calculatedExpression: '[revenue] - [cost]',
        calculatedType: 'currency',
      },
      { id: 'margin', name: 'Margin', field: 'margin', calculatedExpression: '[profit] / [revenue]', calculatedType: 'percentage' },
    ];
    const rows: SalesRow[] = [
      { id: 1, product: 'Standing Desk', revenue: 1200, cost: 800 },
      { id: 2, product: 'Office Chair', revenue: 850, cost: 500 },
      { id: 3, product: 'Monitor Arm', revenue: 340, cost: 220 },
      { id: 4, product: 'Desk Lamp', revenue: 160, cost: 175 },
    ];

    this.gridBundle = new Slicker.GridBundle(
      document.querySelector('.grid49') as HTMLDivElement,
      columns,
      {
        ...ExampleGridOptions,
        autoResize: { container: '.demo-container' },
        editable: true,
        enableCellNavigation: true,
        enableExcelCopyBuffer: true,
        autoEdit: false,
        enableSorting: false,
        defaultColumnWidth: 120,
        gridHeight: 250,
        externalResources: [new CalculatedColumnsPlugin()],
      },
      rows
    );
  }

  dispose() {
    this.gridBundle?.dispose();
  }
}
