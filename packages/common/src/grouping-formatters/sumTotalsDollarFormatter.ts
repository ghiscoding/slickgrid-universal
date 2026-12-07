import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createNumberTotalsFormatter } from './groupTotalsFormatterUtils.js';

export const sumTotalsDollarFormatter: GroupTotalsFormatter = createNumberTotalsFormatter('sum', '$');
