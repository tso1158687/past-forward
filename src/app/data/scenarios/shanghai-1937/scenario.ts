import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { SHANGHAI_BORDERS } from './borders';
import { SHANGHAI_EVENTS } from './events';
import { JAPANESE_DIVISIONS } from './japanese-units';
import { SHANGHAI_RAILWAYS } from './railways';
import { SHANGHAI_FRONTS } from './situations';
import { SHANGHAI_SOURCES } from './sources';
import { SHANGHAI_STORY } from './story';
import { SHANGHAI_UNITS } from './units';

/** A division that moved less than this between two situations gets no arrow. */
const SHORTEST_ARROW_KM = 2;

/**
 * No source read for the chapter draws arrows evening by evening, so each situation gets one arrow
 * per Japanese division or detachment: from where a source last placed it by the evening of the
 * situation before, to where a source places it on this one.
 */
const SHANGHAI_SITUATIONS: readonly FrontSituation[] = SHANGHAI_FRONTS.map((situation, index) => ({
  ...situation,
  arrows: movementArrows(
    JAPANESE_DIVISIONS,
    SHANGHAI_FRONTS[index - 1]?.day ?? 0,
    situation.day,
    SHORTEST_ARROW_KM,
  ),
}));

/**
 * The Battle of Shanghai from the first exchange of fire on 13 August 1937 to the fall of the
 * Chinese city on 12 November: 92 days.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the shanghai-*.md documents). No source draws every evening here, so a unit stands on a stated
 * position only on the days a source gives one and is placed by interpolation in between, and the
 * estimate of the Japanese advance is held over the evenings without one of their own.
 */
export const SHANGHAI_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1937, month: 8, day: 13 },
  timeRange: { startDay: 0, endDay: 92 },
  units: SHANGHAI_UNITS,
  attacker: 'japanese',
  situations: SHANGHAI_SITUATIONS,
  situationsHold: true,
  story: SHANGHAI_STORY,
  borders: SHANGHAI_BORDERS,
  railways: SHANGHAI_RAILWAYS,
  events: SHANGHAI_EVENTS,
  sources: SHANGHAI_SOURCES,
};
