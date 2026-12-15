import { createDomElement, isNumber } from '@slickgrid-universal/utils';

import type { Formatter } from './../interfaces/index.js';

/** @internal */
export function createPercentCompleteBarFormatter(withText: boolean): Formatter {
  const tagName = withText ? 'div' : 'span';
  const className = withText ? 'percent-complete-bar-with-text' : 'percent-complete-bar';
  return (_row, _cell, value) => {
    if (!isNumber(value)) {
      return '';
    }
    const percent = Math.min(parseFloat(value as any), 100);
    const color = percent < 30 ? 'red' : percent < 70 ? 'silver' : 'green';
    const label = `${percent}%`;
    const bar = createDomElement(tagName, {
      className,
      title: label,
      style: { background: color, width: label },
    });
    if (withText) {
      bar.textContent = label;
    }
    return bar;
  };
}

/** Takes a cell value number (between 0-100) and displays a SlickGrid custom "percent-complete-bar" a red (<30), silver (>30 & <70) or green (>=70) bar */
export const percentCompleteBarFormatter: Formatter = createPercentCompleteBarFormatter(false);
