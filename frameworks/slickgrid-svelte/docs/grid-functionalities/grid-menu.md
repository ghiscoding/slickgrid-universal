#### index
- [Customize the Column Picker](#column-picker)
  - [Hide Column Picker](#hide-column-picker)
- [Custom Commands](#custom-commands)
- [Dynamic Command List Builder](#advanced-dynamic-command-list-builder)
  - [Custom Menu Item Rendering](#custom-menu-item-rendering)
  - [Custom Menu Slots](menu-slots.md)
  - [Customize icon for all default commands](#how-to-change-an-icon-of-all-default-commands)

## Grid Menu

The `Grid Menu` (also known as the "Hamburger Menu") is enabled by default in the project (it's possible to disable it too).

### Menus inside custom dialogs

Cell Menu, Context Menu, Grid Menu, Column Picker, and Header Menu submenus normally mount in the nearest native modal dialog or open popover, or in `body` if neither exists. For a custom dialog with a focus trap, mark an ancestor of the grid inside the dialog as a menu host:

```html
<div data-slickgrid-menu-host style="position: relative">
  <!-- grid goes here -->
</div>
```

The nearest marked host, native modal dialog, or open popover is used. The marked host must establish the menus' positioning context (for example, with `position: relative` or `position: fixed`) and should be inside the dialog's focus and pointer interaction boundary. The Header Menu root remains in the grid container.

## How to use it?
#### It's Enabled by default
Technically, it's automatically enabled so just enjoy it, you could optionally disable it though. You could also customize the content of the Grid Menu, see below for more details.

### Demo
[Demo Page](https://ghiscoding.github.io/slickgrid-universal/#/example01) / [Demo ViewModel](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example01.ts)

## Customization
### Column Picker

The Grid Menu includes, by default, the "Column Picker" list. This brings an easy way to show/hide certain column(s) from the grid. This functionality implementation comes from the [Column Picker Plugin](column-picker.md) and brought over to the Grid Menu.

#### Hide Column Picker

For very large data grid with lots of columns to scroll, you could optionally skip the creation of the Column Picker and only keep the "Commands" section.

```ts
this.gridOptions: {
  gridMenu: {
    hideColumnPickerSection: true,
  }
}
```

### Default command visibility

The following built-in command IDs are supported by `gridMenu.hideCommands` (commands still depend on enabled features and options):

| Command ID |
| --- |
| `clear-filter` |
| `clear-pinning` |
| `clear-sorting` |
| `export-csv` |
| `export-excel` |
| `export-pdf` |
| `export-text-delimited` |
| `refresh-dataset` |
| `toggle-dark-mode` |
| `toggle-filter` |
| `toggle-preheader` |

Built-in commands appear according to the enabled grid features (for example, `enableFiltering`, `enableSorting`, or `enableExcelExport`). Two commands require explicit opt-in:

- `toggle-dark-mode`: enable it with `gridMenu.showToggleDarkModeCommand: true`.
- `export-text-delimited`: enable it with `textExportOptions.menuFormats: ['csv', 'txt']` (defaults to `['csv']`, also shared with the Context Menu).

Use `hideCommands` to hide any built-in command; it always takes precedence. Visibility is applied before `commandListBuilder`.

```ts
this.gridOptions = {
  enableTextExport: true,
  textExportOptions: { menuFormats: ['csv', 'txt'] },
  gridMenu: {
    showToggleDarkModeCommand: true,
    hideCommands: ['clear-pinning'],
  },
};
```

### Custom Commands
The Grid Menu also comes, by default, with a list of built-in custom commands (use `commandListBuilder` to reorder these commands)
- Clear all Filters (you can hide it with `hideCommands: ['clear-filter']`)
- Clear all Sorting (you can hide it with `hideCommands: ['clear-sorting']`)
- Toggle the Filter Row (you can hide it with `hideCommands: ['toggle-filter']`)
- Export to CSV (you can hide it with `hideCommands: ['export-csv']`)
- Export to Text Delimited (you can hide it with `hideCommands: ['export-text-delimited']`)
- Refresh Dataset, only shown when using Backend Service API (you can hide it with `hideCommands: ['refresh-dataset']`)

> **Note**: command visibility flags (`hide...Command`) were removed in v11; use `hideCommands` or `commandListBuilder`. The `positionOrder` property was removed in v11; use `commandListBuilder` to reorder commands (see below).

This section is called Custom Commands because you can also customize this section with your own commands. To do that, you need to fill in 2 properties (an array of `commandItems` and define `onGridMenuCommand` callback) in your Grid Options. For example, `Slickgrid-Universal` is configured by default with these settings (you can overwrite any one of them):

#### Using Static Command Items

```ts
this.gridOptions = {
  enableAutoResize: true,
  enableGridMenu: true,
  enableFiltering: true,
  gridMenu: {
    commandTitle: 'Custom Commands',
    columnTitle: 'Columns',
    iconCssClass: 'mdi mdi-dots-vertical',
    menuWidth: 17,
    resizeOnShowHeaderRow: true,
    commandItems: [
      {
        iconCssClass: 'mdi mdi-filter-remove-outline',
        title: 'Clear All Filters',
        disabled: false,
        command: 'clear-filter'
      },
      {
        iconCssClass: 'mdi-flip-vertical',
        title: 'Toggle Filter Row',
        disabled: false,
        command: 'toggle-filter'
      },
      // you can add sub-menus by adding nested `commandItems`
      {
        // we can also have multiple nested sub-menus
        command: 'export', title: 'Exports',
        commandItems: [
          { command: 'exports-txt', title: 'Text (tab delimited)' },
          {
            command: 'sub-menu', title: 'Excel', cssClass: 'green', subMenuTitle: 'available formats', subMenuTitleCssClass: 'text-italic orange',
            commandItems: [
              { command: 'exports-csv', title: 'Excel (csv)' },
              { command: 'exports-xlsx', title: 'Excel (xlsx)' },
            ]
          }
        ]
      },
    ],
    onCommand: (e, args) => {
      if (args.command === 'toggle-filter') {
        this.gridObj.setHeaderRowVisibility(!this.gridObj.getOptions().showHeaderRow);
      } else if (args.command === 'clear-filter') {
        this.filterService.clearFilters();
        this.dataviewObj.refresh();
      }
    }
  }
};
```

#### Advanced: Dynamic Command List Builder
For more advanced use cases where you need to dynamically build the command list, use `commandListBuilder`. This callback receives the built-in commands and allows you to filter, sort, or modify the list before it's rendered in the UI, giving you full control over the final command list. This function is executed **after** `commandItems` is processed and is the **last call before rendering** the menu in the DOM.

**When to use `commandListBuilder`:**
- You want to append/prepend items to the built-in commands
- You need to filter commands based on runtime conditions
- You want to sort or reorder commands dynamically
- You need access to both built-in and custom commands to manipulate the final list

**Note:** You would typically use `commandListBuilder` **instead of** `commandItems` (not both), since the builder gives you full control over the final command list.

```ts
gridOptions: {
  gridMenu: {
    // Build the command list dynamically
    commandListBuilder: (builtInItems) => {
      // Example 1: Append custom commands to built-in ones
      return [
        ...builtInItems,
        'divider',
        {
          command: 'help',
          title: 'Help',
          iconCssClass: 'mdi mdi-help-circle',
          action: () => window.open('https://example.com/help', '_blank')
        },
      ];
    },
    onCommand: (e, args) => {
      if (args.command === 'help') {
        // command handled via action callback above
      }
    }
  }
}
```

**Example: Filter commands based on user permissions**
```ts
gridOptions: {
  gridMenu: {
    commandListBuilder: (builtInItems) => {
      // Remove export commands if user doesn't have export permission
      if (!this.userHasExportPermission) {
        return builtInItems.filter(item =>
          item !== 'divider' &&
          !item.command?.includes('export')
        );
      }
      return builtInItems;
    }
  }
}
```

**Example: Reorder and customize the command list**
```ts
gridOptions: {
  gridMenu: {
    commandListBuilder: (builtInItems) => {
      // Add custom commands at the beginning
      const customCommands = [
        {
          command: 'refresh-cache',
          title: 'Refresh Cache',
          iconCssClass: 'mdi mdi-cached',
          action: () => this.refreshCache()
        },
        'divider'
      ];

      // Sort built-in items by title
      const sortedBuiltIn = builtInItems
        .filter(item => item !== 'divider')
        .sort((a, b) => (a.title || '').localeCompare(b.title || ''));

      return [...customCommands, ...sortedBuiltIn];
    }
  }
}
```

#### Events
There are multiple events/callback hooks which are accessible from the Grid Options
- `onBeforeMenuShow`
- `onAfterMenuShow`
- `onMenuClose`
- `onColumnsChanged`
- `onCommand`

```ts
gridMenu: {
  // commandItems: [
  //   { command: 'help', title: 'Help', action: (e, args) => console.log(args) },
  //   { command: '', divider: true },
  //   { command: 'hello', title: 'Hello', action: (e, args) => alert('Hello World'), cssClass: 'red', tooltip: 'Hello World', iconCssClass: 'mdi mdi-close' },
  // ],
  // menuUsabilityOverride: () => false,
  onBeforeMenuShow: () => {
    console.log('onGridMenuBeforeMenuShow');
    // return false; // returning false would prevent the grid menu from opening
  },
  onAfterMenuShow: () => console.log('onGridMenuAfterMenuShow'),
  onColumnsChanged: (_e, args) => console.log('onGridMenuColumnsChanged', args),
  onCommand: (e, args) => {
    // e.preventDefault(); // preventing default event would keep the menu open after the execution
    console.log('onGridMenuCommand', args.command);
  },
  onMenuClose: (e, args) => console.log('onGridMenuMenuClose - visible columns count', args.visibleColumns.length),
},
```

For more info on all the available properties of the custom commands, you can read refer to the doc written in the Grid Menu [implementation](https://github.com/ghiscoding/slickgrid-universal/blob/master/packages/common/src/extensions/slickGridMenu.ts) itself.

### Custom Menu Item Rendering
To customize the appearance of menu items with custom HTML, badges, icons, or interactive elements, you can use the `slotRenderer` or `defaultMenuItemRenderer` callbacks.

See [Custom Menu Slots](menu-slots.md) for detailed examples and best practices on rendering custom menu item content.

### How to change an icon of all default commands?
You can change any of the default command icon(s) by changing the `icon[X-command]`, for example, see below for the defaults.

```ts
this.gridOptions = {
  enableGridMenu: true,
  gridMenu: {
    iconClearAllFiltersCommand: 'mdi mdi-filter-remove-outline'
    iconClearAllSortingCommand: 'mdi mdi-sort-variant-off',
    iconExportCsvCommand: 'mdi mdi-download',
    iconExportTextDelimitedCommand: 'mdi mdi-download',
    iconRefreshDatasetCommand: 'mdi mdi-sync',
    iconToggleFilterCommand: 'mdi-flip-vertical',
  },
};
```

### When using Pre-Header

By default the Grid Menu icon will be showing on the right after the column headers, if however you wish to move the button icon to show in the pre-header instead, you could simply use the `iconButtonContainer` grid option

```ts
this.gridOptions = {
  createPreHeaderPanel: true,
  showPreHeaderPanel: true,
  preHeaderPanelHeight: 26,
  gridMenu: {
    iconButtonContainer: 'preheader', // we can display the grid menu icon in either the preheader or in the column header (default)
  },
};
```

### How to Disable the Grid Menu?

You can disable the Grid Menu, by calling `enableGridMenu: false` from the Grid Options.

```ts
this.gridOptions = {
   enableGridMenu: false,
};
```

### Use the `columnSort` option to sort columns (deprecated)
##### now `@deprecated`, use `columnListBuilder` in >= 10.x

The example below demonstrates how to use the new alphabetical sorting feature:

```ts
this.gridOptions = {
  gridMenu: {
    // enable the "columnSort" option to sort columns by name
    columnSort: (item1: Column, item2: Column) => {
      const nameA = item1.name?.toString().toLowerCase() || '';
      const nameB = item2.name?.toString().toLowerCase() || '';
      return nameA.localeCompare(nameB);
    },
  }
};
```

### Use the `columnListBuilder` option to filter/sort columns

The `columnListBuilder` is a callback that is executed after reading the built-in columns but before rendering them in the DOM (this is useful to filter and/or sort columns).

For example:

```ts
this.gridOptions = {
  gridMenu: {
    // enable the "columnSort" option to sort columns by name
    columnListBuilder: (columns: Column[]) => {
      // optionally sort columns
      columns.sort((a, b) => {
        const nameA = item1.name?.toString().toLowerCase() || '';
        const nameB = item2.name?.toString().toLowerCase() || '';
        return nameA.localeCompare(nameB);
      });

      // optionally filter some columns
      return columns.filter(c => c.field !== 'gender');
    },
  }
};
```
