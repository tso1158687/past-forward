import { GeographicLocation } from '../geo/geo-types';
import { SituationArrow } from './front-situation';
import { MilitaryUnit, UnitPosition } from './scenario';

const KM_PER_DEGREE = 111.195;

/**
 * Arrows for a chapter whose sources draw none: one per unit, from where a source last placed it
 * by the evening of `fromDay` to where a source places it on the evening of `toDay`. A unit with
 * no stated position on `toDay`, none by `fromDay`, a marker re-placed in between, or a move
 * shorter than `minimumKm` gets no arrow. The arrow is dashed when either end is only an
 * estimate. It says how far the unit came, not which way it went.
 */
export function movementArrows(
  units: readonly MilitaryUnit[],
  fromDay: number,
  toDay: number,
  minimumKm: number,
): SituationArrow[] {
  const arrows: SituationArrow[] = [];
  for (const { positions } of units) {
    const to = positions.find((position) => position.day === toDay);
    const from = positions.filter((position) => position.day <= fromDay).at(-1);
    if (!to || !from) continue;
    if (replacedBetween(positions, from, to)) continue;
    if (distanceKm(from.location, to.location) < minimumKm) continue;
    arrows.push({
      points: [from.location, to.location],
      style: from.estimated || to.estimated ? 'dashed' : 'solid',
    });
  }
  return arrows;
}

/** Whether the marker was re-placed, rather than moved, somewhere after `from` up to `to`. */
function replacedBetween(
  positions: readonly UnitPosition[],
  from: UnitPosition,
  to: UnitPosition,
): boolean {
  return positions.some(
    (position) => position.day > from.day && position.day <= to.day && position.breaksMovement,
  );
}

/** Distance over the ground, accurate enough at the scale of a campaign map. */
export function distanceKm(a: GeographicLocation, b: GeographicLocation): number {
  const meanLat = ((a.lat + b.lat) / 2) * (Math.PI / 180);
  return Math.hypot((a.lon - b.lon) * Math.cos(meanLat), a.lat - b.lat) * KM_PER_DEGREE;
}
