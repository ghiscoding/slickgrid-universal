import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createAvgTotalsFormatter } from './groupTotalsFormatterUtils.js';

export const avgTotalsPercentageFormatter: GroupTotalsFormatter = createAvgTotalsFormatter('%');
