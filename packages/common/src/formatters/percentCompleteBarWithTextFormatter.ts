import type { Formatter } from './../interfaces/index.js';
import { createPercentCompleteBarFormatter } from './percentCompleteBarFormatter.js';

/** Takes a cell value number (between 0-100) and displays SlickGrid custom "percent-complete-bar" with Text a red (<30), silver (>30 & <70) or green (>=70) bar */
export const percentCompleteBarWithTextFormatter: Formatter = createPercentCompleteBarFormatter(true);
