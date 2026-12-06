import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { STALINGRAD_BORDERS } from './borders';
import { STALINGRAD_EVENTS } from './events';
import { GERMAN_FORMATIONS } from './german-units';
import { STALINGRAD_RAILWAYS } from './railways';
import { STALINGRAD_FRONTS } from './situations';
import { STALINGRAD_SOURCES } from './sources';
import { STALINGRAD_STORY } from './story';
import { STALINGRAD_UNITS } from './units';

/** A formation that moved less than this between two situations gets no arrow. */
const SHORTEST_ARROW_KM = 10;

/**
 * No source read for the chapter draws arrows evening by evening, so each situation gets one arrow
 * per German army or corps: from where a source last placed it by the evening of the situation
 * before, to where a source places it on this one.
 */
const STALINGRAD_SITUATIONS: readonly FrontSituation[] = STALINGRAD_FRONTS.map(
  (situation, index) => ({
    ...situation,
    arrows: movementArrows(
      GERMAN_FORMATIONS,
      STALINGRAD_FRONTS[index - 1]?.day ?? 0,
      situation.day,
      SHORTEST_ARROW_KM,
    ),
  }),
);

/**
 * The Battle of Stalingrad from 17 July 1942, the day German advance parties reached the upper
 * Chir and the day the U.S. Army history says Soviet accounts count as the first of the defence,
 * to 2 February 1943, when the last German troops in the city sent their final message: 201 days.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the stalingrad-*.md documents). No source draws every evening here, so a unit stands on a
 * stated position only on the days a source gives one and is placed by interpolation in between,
 * and each outline of the German advance is held over the evenings without one of their own.
 */
export const STALINGRAD_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1942, month: 7, day: 17 },
  timeRange: { startDay: 0, endDay: 201 },
  units: STALINGRAD_UNITS,
  attacker: 'german',
  situations: STALINGRAD_SITUATIONS,
  situationsHold: true,
  story: STALINGRAD_STORY,
  borders: STALINGRAD_BORDERS,
  railways: STALINGRAD_RAILWAYS,
  events: STALINGRAD_EVENTS,
  sources: STALINGRAD_SOURCES,
};
