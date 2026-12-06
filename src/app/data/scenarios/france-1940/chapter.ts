import { Chapter } from '../../chapters/chapter';
import { FRANCE_CITIES } from './cities';
import { FRANCE_RIVER_NAMES } from './river-names';
import { FRANCE_SCENARIO } from './scenario';

/** The campaign in the West, 10 May to 4 June 1940: the Netherlands to Paris, the Channel to the Rhine. */
export const FRANCE_CHAPTER: Chapter = {
  id: 'france-1940',
  scenario: FRANCE_SCENARIO,
  cities: FRANCE_CITIES,
  riverNames: FRANCE_RIVER_NAMES,
  mapScale: 1,
};
