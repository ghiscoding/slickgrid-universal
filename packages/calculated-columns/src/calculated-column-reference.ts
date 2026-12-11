import { FORMULA_QUOTED_STRING_PATTERN } from '@slickgrid-universal/formula-engine';

import type { ScannedCalculatedColumnReferences } from './interfaces/calculatedColumnsInternal.interface.js';

const calculatedColumnReferencePattern = new RegExp(String.raw`${FORMULA_QUOTED_STRING_PATTERN}|\[([^\[\]]+)\]`, 'g');

export function scanCalculatedColumnReferences(
  expression: string,
  replace: (columnId: string, index: number) => string = (columnId) => `[${columnId}]`
): ScannedCalculatedColumnReferences {
  const referenceIds: string[] = [];
  const transformed = expression.replace(calculatedColumnReferencePattern, (match: string, columnId: string | undefined) => {
    if (columnId === undefined) {
      return match;
    }
    const index = referenceIds.length;
    referenceIds.push(columnId);
    return replace(columnId, index);
  });
  return { expression: transformed, referenceIds };
}
