import { MilitaryUnit } from '../../../core/history/scenario';
import { GERMAN_ARMIES } from './german-armies';
import { GERMAN_MOTORIZED_CORPS } from './german-motorized-corps';

/**
 * Every unit shown in the Vyazma–Bryansk chapter. No Soviet army is drawn: no source read for the
 * chapter gives dated headquarters for them (docs/research/vyazma-unit-positions.md).
 */
export const VYAZMA_UNITS: readonly MilitaryUnit[] = [...GERMAN_MOTORIZED_CORPS, ...GERMAN_ARMIES];
