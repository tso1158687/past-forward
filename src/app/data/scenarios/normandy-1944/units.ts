import { MilitaryUnit } from '../../../core/history/scenario';
import { ALLIED_UNITS } from './allied-units';
import { GERMAN_UNITS } from './german-units';

/** Every unit shown in the Normandy 1944 chapter. */
export const NORMANDY_UNITS: readonly MilitaryUnit[] = [...ALLIED_UNITS, ...GERMAN_UNITS];
