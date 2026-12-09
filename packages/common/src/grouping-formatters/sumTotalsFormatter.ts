import type { GroupTotalsFormatter } from '../interfaces/index.js';
import { createNumberTotalsFormatter } from './groupTotalsFormatterUtils.js';

export const sumTotalsFormatter: GroupTotalsFormatter = createNumberTotalsFormatter('sum');
