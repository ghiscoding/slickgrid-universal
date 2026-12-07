import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createStyledSumTotalsFormatter } from './groupTotalsFormatterUtils.js';
import { sumTotalsFormatter } from './sumTotalsFormatter.js';

export const sumTotalsBoldFormatter: GroupTotalsFormatter = createStyledSumTotalsFormatter(sumTotalsFormatter, false, true);
