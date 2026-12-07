import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createStyledSumTotalsFormatter } from './groupTotalsFormatterUtils.js';
import { sumTotalsDollarFormatter } from './sumTotalsDollarFormatter.js';

export const sumTotalsDollarColoredBoldFormatter: GroupTotalsFormatter = createStyledSumTotalsFormatter(
  sumTotalsDollarFormatter,
  true,
  true
);
