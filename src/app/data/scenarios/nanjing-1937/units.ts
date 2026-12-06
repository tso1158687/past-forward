import { MilitaryUnit } from '../../../core/history/scenario';
import { CHINESE_UNITS } from './chinese-units';
import { JAPANESE_UNITS } from './japanese-units';

/** Every unit shown in the Nanjing 1937 chapter. */
export const NANJING_UNITS: readonly MilitaryUnit[] = [...JAPANESE_UNITS, ...CHINESE_UNITS];
