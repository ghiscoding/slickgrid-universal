import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createStyledSumTotalsFormatter } from './groupTotalsFormatterUtils.js';
import { sumTotalsDollarFormatter } from './sumTotalsDollarFormatter.js';

export const sumTotalsDollarBoldFormatter: GroupTotalsFormatter = createStyledSumTotalsFormatter(sumTotalsDollarFormatter, false, true);
