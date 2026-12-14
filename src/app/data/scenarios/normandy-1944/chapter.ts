import { Chapter } from '../../chapters/chapter';
import { NORMANDY_CITIES } from './cities';
import { NORMANDY_RIVER_NAMES } from './river-names';
import { NORMANDY_SCENARIO } from './scenario';

/**
 * The Normandy campaign, June 1944. The map is about 160 km across, a fifth of the
 * other chapters', so it is drawn five times as large.
 */
export const NORMANDY_CHAPTER: Chapter = {
  id: 'normandy-1944',
  scenario: NORMANDY_SCENARIO,
  cities: NORMANDY_CITIES,
  riverNames: NORMANDY_RIVER_NAMES,
  mapScale: 5,
  /** A first guess; to be set by looking at the relief on screen. */
  verticalExaggeration: 8,
};
