import { Chapter } from '../../chapters/chapter';
import { WUHAN_CITIES } from './cities';
import { WUHAN_RIVER_NAMES } from './river-names';
import { WUHAN_SCENARIO } from './scenario';

/** The Battle of Wuhan, 12 June to 31 October 1938, on a map of the middle Yangtze from Anqing to Yueyang. */
export const WUHAN_CHAPTER: Chapter = {
  id: 'wuhan-1938',
  scenario: WUHAN_SCENARIO,
  cities: WUHAN_CITIES,
  riverNames: WUHAN_RIVER_NAMES,
  mapScale: 1.5,
  /** The terrain data reaches 1,746 m; at the scene's thirty times the mountains are needles. */
  verticalExaggeration: 10,
};
