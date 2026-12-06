import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { FRANCE_BORDERS } from './borders';
import { FRANCE_EVENTS } from './events';
import { FRANCE_RAILWAYS } from './railways';
import { GERMAN_MOTORIZED_CORPS } from './german-motorized-corps';
import { FRANCE_FRONTS } from './situations';
import { FRANCE_SOURCES } from './sources';
import { FRANCE_STORY } from './story';
import { FRANCE_UNITS } from './units';

/** A corps that moved less than this between two situations gets no arrow. */
const SHORTEST_ARROW_KM = 10;

/**
 * No source draws arrows for these evenings, so each situation gets one arrow per German motorized
 * corps: from where a source last placed the corps by the evening of the situation before, to
 * where a source places it on this one.
 */
const FRANCE_SITUATIONS: readonly FrontSituation[] = FRANCE_FRONTS.map((situation, index) => ({
  ...situation,
  arrows: movementArrows(
    GERMAN_MOTORIZED_CORPS,
    FRANCE_FRONTS[index - 1]?.day ?? 0,
    situation.day,
    SHORTEST_ARROW_KM,
  ),
}));

/**
 * The campaign in the West from the German attack on 10 May 1940 to the end of the Dunkirk
 * evacuation on 4 June: 26 days, "Case Yellow". The second phase from 5 June is not shown.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the france-*.md documents). No source draws every evening here, so a unit stands on a stated
 * position only on the evenings a source gives one and is placed by interpolation in between,
 * and the estimate of the German advance is held over the evenings without one of their own.
 */
export const FRANCE_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1940, month: 5, day: 10 },
  timeRange: { startDay: 0, endDay: 26 },
  units: FRANCE_UNITS,
  attacker: 'german',
  situations: FRANCE_SITUATIONS,
  situationsHold: true,
  story: FRANCE_STORY,
  borders: FRANCE_BORDERS,
  railways: FRANCE_RAILWAYS,
  events: FRANCE_EVENTS,
  sources: FRANCE_SOURCES,
};
