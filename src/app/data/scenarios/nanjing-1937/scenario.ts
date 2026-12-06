import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { NANJING_BORDERS } from './borders';
import { NANJING_EVENTS } from './events';
import { JAPANESE_DIVISIONS } from './japanese-units';
import { NANJING_RAILWAYS } from './railways';
import { NANJING_FRONTS } from './situations';
import { NANJING_SOURCES } from './sources';
import { NANJING_STORY } from './story';
import { NANJING_UNITS } from './units';

/** A division that moved less than this between two situations gets no arrow. */
const SHORTEST_ARROW_KM = 4;

/**
 * No source read for the chapter draws arrows evening by evening, so each situation gets one arrow
 * per Japanese division or detachment: from where a source last placed it by the evening of the
 * situation before, to where a source places it on this one.
 */
const NANJING_SITUATIONS: readonly FrontSituation[] = NANJING_FRONTS.map((situation, index) => ({
  ...situation,
  arrows: movementArrows(
    JAPANESE_DIVISIONS,
    NANJING_FRONTS[index - 1]?.day ?? 0,
    situation.day,
    SHORTEST_ARROW_KM,
  ),
}));

/**
 * The pursuit from Shanghai and the Battle of Nanjing, from 13 November 1937, the day after the
 * Shanghai chapter ends, to the Japanese entry ceremony on 17 December: 35 days.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the nanjing-*.md documents). No source draws every evening here, so a unit stands on a stated
 * position only on the days a source gives one and is placed by interpolation in between, and each
 * outline of the Japanese advance is held over the evenings without one of their own.
 */
export const NANJING_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1937, month: 11, day: 13 },
  timeRange: { startDay: 0, endDay: 35 },
  units: NANJING_UNITS,
  attacker: 'japanese',
  situations: NANJING_SITUATIONS,
  situationsHold: true,
  story: NANJING_STORY,
  borders: NANJING_BORDERS,
  railways: NANJING_RAILWAYS,
  events: NANJING_EVENTS,
  sources: NANJING_SOURCES,
};
