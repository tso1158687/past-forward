import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { ALLIED_UNITS } from './allied-units';
import { NORMANDY_BORDERS } from './borders';
import { NORMANDY_EVENTS } from './events';
import { NORMANDY_RAILWAYS } from './railways';
import { NORMANDY_FRONTS } from './situations';
import { NORMANDY_SOURCES } from './sources';
import { NORMANDY_STORY } from './story';
import { NORMANDY_UNITS } from './units';

/** A division whose marker moved less than this between two evenings gets no arrow. */
const SHORTEST_ARROW_KM = 5;

/**
 * The situation maps draw no arrows, so each evening gets one arrow per Allied division: from
 * where it was last placed by the evening before to where it is placed on this one. From 7 June
 * both ends are the division's symbol on the map, which says only roughly where it is; such an
 * arrow is dashed, and none is drawn for a move the reading of a symbol could account for.
 */
const NORMANDY_SITUATIONS: readonly FrontSituation[] = NORMANDY_FRONTS.map((situation, index) => ({
  ...situation,
  arrows: movementArrows(
    ALLIED_UNITS,
    NORMANDY_FRONTS[index - 1]?.day ?? 0,
    situation.day,
    SHORTEST_ARROW_KM,
  ),
}));

/**
 * The Normandy landings and the first weeks of the campaign, 6 to 30 June 1944: 25 days.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the normandy-*.md documents). The front of every evening is read from the situation map the
 * 12th Army Group drew for 2400 hours, except 6 June, which comes from the maps of the official
 * histories. The Allied divisions stand where those maps draw them; the German formations stand
 * where an official history places them and, on the other evenings, where the same maps draw
 * them, which is what Allied intelligence believed that night.
 */
export const NORMANDY_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1944, month: 6, day: 6 },
  timeRange: { startDay: 0, endDay: 25 },
  units: NORMANDY_UNITS,
  // The western Allies as a whole; the pieces are American, British and Canadian.
  attacker: 'allied',
  situations: NORMANDY_SITUATIONS,
  situationsHold: true,
  story: NORMANDY_STORY,
  borders: NORMANDY_BORDERS,
  railways: NORMANDY_RAILWAYS,
  events: NORMANDY_EVENTS,
  sources: NORMANDY_SOURCES,
};
