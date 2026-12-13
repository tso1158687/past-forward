import { Chapter } from '../../chapters/chapter';
import { SHANGHAI_CITIES } from './cities';
import { SHANGHAI_RIVER_NAMES } from './river-names';
import { SHANGHAI_SCENARIO } from './scenario';

/**
 * The Battle of Shanghai, 13 August to 12 November 1937: Suzhou to the mouth of the Yangtze,
 * Hangzhou Bay to the Yangtze. The region is about 150 km across, a fifth of the other chapters',
 * so its map is drawn five times as large.
 */
export const SHANGHAI_CHAPTER: Chapter = {
  id: 'shanghai-1937',
  scenario: SHANGHAI_SCENARIO,
  cities: SHANGHAI_CITIES,
  riverNames: SHANGHAI_RIVER_NAMES,
  mapScale: 5,
  /**
   * The map is about 150 km across and the terrain data reaches 300 m: at the scene's thirty
   * times that would stand nine kilometres tall.
   */
  verticalExaggeration: 6,
};
