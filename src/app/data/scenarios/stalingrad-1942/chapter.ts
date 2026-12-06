import { Chapter } from '../../chapters/chapter';
import { STALINGRAD_CITIES } from './cities';
import { STALINGRAD_RIVER_NAMES } from './river-names';
import { STALINGRAD_SCENARIO } from './scenario';

/** The Battle of Stalingrad, 17 July 1942 to 2 February 1943. */
export const STALINGRAD_CHAPTER: Chapter = {
  id: 'stalingrad-1942',
  scenario: STALINGRAD_SCENARIO,
  cities: STALINGRAD_CITIES,
  riverNames: STALINGRAD_RIVER_NAMES,
  mapScale: 1.5,
};
