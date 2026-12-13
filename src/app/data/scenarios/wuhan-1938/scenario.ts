import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { WUHAN_BORDERS } from './borders';
import { WUHAN_EVENTS } from './events';
import { JAPANESE_DIVISIONS } from './japanese-units';
import { WUHAN_RAILWAYS } from './railways';
import { WUHAN_FRONTS } from './situations';
import { WUHAN_SOURCES } from './sources';
import { WUHAN_STORY } from './story';
import { WUHAN_UNITS } from './units';

/** A division that moved less than this between two situations gets no arrow. */
const SHORTEST_ARROW_KM = 8;

/**
 * No source read for the chapter draws arrows evening by evening, so each situation gets one arrow
 * per Japanese division or detachment: from where a source last placed it by the evening of the
 * situation before, to where a source places it on this one.
 */
const WUHAN_SITUATIONS: readonly FrontSituation[] = WUHAN_FRONTS.map((situation, index) => ({
  ...situation,
  arrows: movementArrows(
    JAPANESE_DIVISIONS,
    WUHAN_FRONTS[index - 1]?.day ?? 0,
    situation.day,
    SHORTEST_ARROW_KM,
  ),
}));

/**
 * The Battle of Wuhan, from 12 June 1938, when the Japanese took Anqing on the Yangtze, to
 * 31 October, when Chiang Kai-shek's message on leaving Wuhan was published: 142 days.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the wuhan-*.md documents). No source draws every evening here, so a unit stands on a stated
 * position only on the days a source gives one and is placed by interpolation in between, and each
 * outline of the Japanese advance is held over the evenings without one of their own. The Chinese
 * formations are few, and placed from an archive's summaries of telegrams (chinese-units.ts).
 */
export const WUHAN_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1938, month: 6, day: 12 },
  timeRange: { startDay: 0, endDay: 142 },
  units: WUHAN_UNITS,
  attacker: 'japanese',
  situations: WUHAN_SITUATIONS,
  situationsHold: true,
  story: WUHAN_STORY,
  borders: WUHAN_BORDERS,
  railways: WUHAN_RAILWAYS,
  events: WUHAN_EVENTS,
  sources: WUHAN_SOURCES,
};
