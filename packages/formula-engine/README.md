# SlickGrid Universal Formula Engine

`@slickgrid-universal/formula-engine` evaluates spreadsheet expressions and provides the built-in formula functions and error codes. It has no grid or DOM dependencies.

The engine accepts references mapped to identifiers. The calling feature resolves its reference syntax and supplies the values. For example, a caller can map a column reference to `REVENUE` and provide its numeric value:

```ts
import { createFormulaFunctionRegistry, evaluateFormulaWithParser, formulaReference } from '@slickgrid-universal/formula-engine';

const functions = createFormulaFunctionRegistry(new Map());
const references = new Map([['REVENUE', formulaReference(120)]]);
const result = evaluateFormulaWithParser('ROUND(REVENUE * 0.25, 2)', functions, { references }); // 30
```

For per-cell formulas and editor setup, see the [Formula Editor package](../formula-editor/README.md).
