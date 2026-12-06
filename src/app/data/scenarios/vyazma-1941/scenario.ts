import { FrontSituation } from '../../../core/history/front-situation';
import { movementArrows } from '../../../core/history/movement-arrows';
import { Scenario } from '../../../core/history/scenario';
import { VYAZMA_BORDERS } from './borders';
import { VYAZMA_EVENTS } from './events';
import { GERMAN_MOTORIZED_CORPS } from './german-motorized-corps';
import { VYAZMA_RAILWAYS } from './railways';
import { VYAZMA_FRONTS } from './situations';
import { VYAZMA_SOURCES } from './sources';
import { VYAZMA_STORY } from './story';
import { VYAZMA_UNITS } from './units';

/** A corps that moved less than this between two situations gets no arrow. */
const SHORTEST_ARROW_KM = 10;

/**
 * The atlas draws its own arrows only here and there, and they were not read. Each situation gets
 * one arrow per German motorized corps instead: from where the atlas places the corps on the
 * evening of the situation before, to where it places it on this one.
 */
const VYAZMA_SITUATIONS: readonly FrontSituation[] = VYAZMA_FRONTS.map((situation, index) => ({
  ...situation,
  arrows: movementArrows(
    GERMAN_MOTORIZED_CORPS,
    VYAZMA_FRONTS[index - 1]?.day ?? 0,
    situation.day,
    SHORTEST_ARROW_KM,
  ),
}));

/**
 * Operation Typhoon from Guderian's attack on 30 September 1941 to 16 October, the evening after
 * the Soviet government began to leave Moscow: 17 days, the double battle of Vyazma and Bryansk
 * and the German approach to the Mozhaisk line.
 *
 * Events and unit positions are researched; how each was verified is recorded in docs/research/
 * (the vyazma-*.md documents). The General Staff atlas has a sheet for nine of the seventeen
 * evenings only, so a unit stands on a stated position on those evenings and is placed by
 * interpolation in between, and the front of an evening without a sheet is that of the last
 * evening that has one.
 */
export const VYAZMA_SCENARIO: Scenario = {
  kind: 'history',
  epoch: { year: 1941, month: 9, day: 30 },
  timeRange: { startDay: 0, endDay: 17 },
  units: VYAZMA_UNITS,
  attacker: 'german',
  situations: VYAZMA_SITUATIONS,
  situationsHold: true,
  story: VYAZMA_STORY,
  borders: VYAZMA_BORDERS,
  railways: VYAZMA_RAILWAYS,
  events: VYAZMA_EVENTS,
  sources: VYAZMA_SOURCES,
};
