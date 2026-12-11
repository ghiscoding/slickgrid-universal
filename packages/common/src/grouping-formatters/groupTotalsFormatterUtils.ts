import { createDomElement, isNumber } from '@slickgrid-universal/utils';

import { type SlickGrid } from '../core/slickGrid.js';
import { retrieveFormatterOptions } from '../formatters/formatterUtilities.js';
import type { Column, GroupTotalsFormatter } from '../interfaces/index.js';
import { decimalFormatted, formatNumber, thousandSeparatorFormatted } from '../services/utilities.js';

/**
 * Create a Group Totals Formatter that formats the number found in `totals[aggregatorType][field]`,
 * with optional `$` symbol or with currency prefix/suffix found in the column `params` (when `symbol` is set to "currency")
 */
export function createNumberTotalsFormatter(aggregatorType: string, symbol: '' | '$' | 'currency' = ''): GroupTotalsFormatter {
  return (totals: any, columnDef: Column, grid: SlickGrid) => {
    const val = totals[aggregatorType]?.[columnDef.field ?? ''];
    if (!isNumber(val)) {
      return '';
    }
    const params = columnDef?.params ?? {};
    const isCurrency = symbol === 'currency';
    const { minDecimal, maxDecimal, decimalSeparator, thousandSeparator, wrapNegativeNumber } = retrieveFormatterOptions(
      columnDef,
      grid,
      symbol ? 'currency' : 'regular',
      'group'
    );
    const formattedNumber = formatNumber(
      val,
      minDecimal,
      maxDecimal,
      wrapNegativeNumber,
      isCurrency ? params.groupFormatterCurrencyPrefix || '' : symbol,
      isCurrency ? params.groupFormatterCurrencySuffix || '' : '',
      decimalSeparator,
      thousandSeparator
    );
    return `${params.groupFormatterPrefix || ''}${formattedNumber}${params.groupFormatterSuffix || ''}`;
  };
}

/** Create an Average Group Totals Formatter with an optional symbol (e.g. "%") appended to the number */
export function createAvgTotalsFormatter(symbol = ''): GroupTotalsFormatter {
  return (totals: any, columnDef: Column, grid: SlickGrid) => {
    let val = totals.avg?.[columnDef.field ?? ''];
    if (!isNumber(val)) {
      return '';
    }
    const params = columnDef?.params ?? {};
    let prefix = params.groupFormatterPrefix || '';
    const suffix = params.groupFormatterSuffix || '';
    const { minDecimal, maxDecimal, decimalSeparator, thousandSeparator, wrapNegativeNumber } = retrieveFormatterOptions(
      columnDef,
      grid,
      symbol === '%' ? 'percent' : 'regular',
      'group'
    );
    let isWrapped = false;
    if (val < 0) {
      val = Math.abs(val);
      isWrapped = wrapNegativeNumber;
      if (!wrapNegativeNumber) {
        prefix += '-';
      }
    }
    const outputVal =
      isNaN(minDecimal as any) && isNaN(maxDecimal as any)
        ? thousandSeparatorFormatted(Math.round(val), thousandSeparator)
        : decimalFormatted(val, minDecimal, maxDecimal, decimalSeparator, thousandSeparator);
    return isWrapped ? `${prefix}(${outputVal}${symbol})${suffix}` : `${prefix}${outputVal}${symbol}${suffix}`;
  };
}

/** Create a Group Totals Formatter that wraps another formatter output in a span that can be colored (red/green on negative/positive sum) and/or bold */
export function createStyledSumTotalsFormatter(formatter: GroupTotalsFormatter, colored: boolean, bold: boolean): GroupTotalsFormatter {
  return (totals: any, columnDef: Column, grid: SlickGrid) => {
    const val = totals.sum?.[columnDef.field ?? ''];
    if (colored && !isNumber(val)) {
      return '';
    }
    const textContent = formatter(totals, columnDef, grid) as string;
    if (!colored && !textContent) {
      return '';
    }
    const style: Partial<CSSStyleDeclaration> = {};
    if (colored) {
      style.color = val >= 0 ? 'green' : 'red';
    }
    if (bold) {
      style.fontWeight = 'bold';
    }
    return createDomElement('span', { style, textContent });
  };
}
