import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createStyledSumTotalsFormatter } from './groupTotalsFormatterUtils.js';
import { sumTotalsFormatter } from './sumTotalsFormatter.js';

export const sumTotalsColoredFormatter: GroupTotalsFormatter = createStyledSumTotalsFormatter(sumTotalsFormatter, true, false);
