import { Chapter } from '../../chapters/chapter';
import { VYAZMA_CITIES } from './cities';
import { VYAZMA_RIVER_NAMES } from './river-names';
import { VYAZMA_SCENARIO } from './scenario';

/** Vyazma and Bryansk, 30 September to 16 October 1941: Vitebsk to Moscow, Kalinin to Kursk. */
export const VYAZMA_CHAPTER: Chapter = {
  id: 'vyazma-1941',
  scenario: VYAZMA_SCENARIO,
  cities: VYAZMA_CITIES,
  riverNames: VYAZMA_RIVER_NAMES,
  mapScale: 1,
};
