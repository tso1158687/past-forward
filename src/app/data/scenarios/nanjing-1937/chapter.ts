import { Chapter } from '../../chapters/chapter';
import { NANJING_CITIES } from './cities';
import { NANJING_RIVER_NAMES } from './river-names';
import { NANJING_SCENARIO } from './scenario';

/** The Battle of Nanjing, November to December 1937 (skeleton; the range is not final). */
export const NANJING_CHAPTER: Chapter = {
  id: 'nanjing-1937',
  scenario: NANJING_SCENARIO,
  cities: NANJING_CITIES,
  riverNames: NANJING_RIVER_NAMES,
  mapScale: 2,
  /** The terrain data reaches 1,093 m in the hills; at the scene's thirty times they are needles. */
  verticalExaggeration: 12,
};
