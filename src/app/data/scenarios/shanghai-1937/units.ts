import { MilitaryUnit } from '../../../core/history/scenario';
import { CHINESE_UNITS } from './chinese-units';
import { JAPANESE_UNITS } from './japanese-units';

/** Every unit shown in the Shanghai 1937 chapter. */
export const SHANGHAI_UNITS: readonly MilitaryUnit[] = [...JAPANESE_UNITS, ...CHINESE_UNITS];
