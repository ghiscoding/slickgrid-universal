import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createStyledSumTotalsFormatter } from './groupTotalsFormatterUtils.js';
import { sumTotalsCurrencyFormatter } from './sumTotalsCurrencyFormatter.js';

export const sumTotalsCurrencyColoredFormatter: GroupTotalsFormatter = createStyledSumTotalsFormatter(
  sumTotalsCurrencyFormatter,
  true,
  false
);
