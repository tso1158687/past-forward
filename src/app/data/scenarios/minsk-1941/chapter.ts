import { Chapter } from '../../chapters/chapter';
import { MINSK_CITIES } from './cities';
import { MINSK_RIVER_NAMES } from './river-names';
import { MINSK_SCENARIO } from './scenario';

/** Operation Barbarossa, the Białystok–Minsk battle: eastern Poland to the upper Dnieper. */
export const MINSK_CHAPTER: Chapter = {
  id: 'minsk-1941',
  scenario: MINSK_SCENARIO,
  cities: MINSK_CITIES,
  riverNames: MINSK_RIVER_NAMES,
  mapScale: 1,
};
