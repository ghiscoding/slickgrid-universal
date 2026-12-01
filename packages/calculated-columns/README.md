# `@slickgrid-universal/calculated-columns`

An optional plugin for adding expression-based calculated columns to SlickGrid Universal.

```ts
import { CalculatedColumnsPlugin } from '@slickgrid-universal/calculated-columns';

const gridOptions = {
  externalResources: [new CalculatedColumnsPlugin()],
  // ...
};
```

The plugin adds expression-based calculated columns, managed through the column Header Menu. Add and edit commands open a modal dialog for setting the column title, result type, and expression; remove calculated columns from the same menu.

Call `clearCache()` after external state used by a custom formula function changes, then refresh or invalidate the grid. Source-row and grid events invalidate the cache automatically.

For apps that only need the calculated-value extractor, import it directly to keep the plugin and dialog out of the entry-point dependency graph:

```ts
import { createCalculatedColumnValueExtractor } from '@slickgrid-universal/calculated-columns/value-extractor';
```
