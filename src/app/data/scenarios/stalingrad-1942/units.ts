import { MilitaryUnit } from '../../../core/history/scenario';
import { ALLIED_UNITS } from './allied-units';
import { GERMAN_FORMATIONS } from './german-units';
import { SOVIET_UNITS } from './soviet-units';

/** Every unit shown in the Stalingrad 1942 chapter. */
export const STALINGRAD_UNITS: readonly MilitaryUnit[] = [
  ...GERMAN_FORMATIONS,
  ...SOVIET_UNITS,
  ...ALLIED_UNITS,
];
