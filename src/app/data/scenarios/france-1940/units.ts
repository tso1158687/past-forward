import { MilitaryUnit } from '../../../core/history/scenario';
import { ALLIED_ARMIES } from './allied-armies';
import { GERMAN_ARMIES } from './german-armies';
import { GERMAN_MOTORIZED_CORPS } from './german-motorized-corps';

/** Every unit shown in the France 1940 chapter. */
export const FRANCE_UNITS: readonly MilitaryUnit[] = [
  ...GERMAN_MOTORIZED_CORPS,
  ...GERMAN_ARMIES,
  ...ALLIED_ARMIES,
];
