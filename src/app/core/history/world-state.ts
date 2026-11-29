import { GeographicLocation } from '../geo/geo-types';
import { displayedDay } from '../timeline/timeline-state';
import { FrontSituation, situationOn } from './front-situation';
import { eventsOnDay, HistoricalEvent } from './historical-event';
import { MilitaryUnit, Scenario, UnitPosition } from './scenario';
import { movementRunOn } from './unit-movement';

/**
 * How a unit's location at a given time was obtained:
 * - `anchor`: the time falls on a day for which the scenario states the unit's position.
 * - `interpolated`: the time falls between two stated positions and the location is a straight-
 *   line estimate made only so that movement can be shown. It is not a claim about the past.
 */
export type PositionBasis = 'anchor' | 'interpolated';

export interface UnitState {
  readonly unitId: string;
  readonly location: GeographicLocation;
  readonly basis: PositionBasis;
  /** The stated position being shown; absent while the location is interpolated. */
  readonly stated?: UnitPosition;
  /**
   * Which run of continuous movement the unit is in (see `movementRuns`). When this changes from
   * one moment to the next, the unit was re-placed rather than moved.
   */
  readonly run: number;
}

/** The situation on the map at one moment. Derived from a scenario; never stored or mutated. */
export interface WorldState {
  readonly day: number;
  readonly units: readonly UnitState[];
  /**
   * The estimated front to show for the calendar day that contains `day`: that evening's, or an
   * earlier evening's where the scenario holds situations (its own `day` says which).
   */
  readonly situation?: FrontSituation;
  /** Events taking place on the calendar day that contains `day`, in chronological order. */
  readonly events: readonly HistoricalEvent[];
}

export function deriveWorldState(scenario: Scenario, day: number): WorldState {
  const calendarDay = displayedDay({ range: scenario.timeRange, currentDay: day });
  const units: UnitState[] = [];
  for (const unit of scenario.units) {
    const state = unit.interpolatesGaps
      ? eveningStateOn(unit, calendarDay)
      : statedStateOn(unit, calendarDay);
    if (state) units.push(state);
  }
  return {
    day,
    units,
    situation: situationOn(scenario.situations, calendarDay, scenario.situationsHold),
    events: eventsOnDay(scenario.events, calendarDay),
  };
}

/**
 * For a unit whose whereabouts between stated positions are not known: it is in the world state
 * only on a calendar day for which a position is stated.
 */
function statedStateOn(unit: MilitaryUnit, calendarDay: number): UnitState | undefined {
  const stated = unit.positions.find((position) => position.day === calendarDay);
  if (!stated) return undefined;
  const run = movementRunOn(unit, calendarDay) ?? 0;
  return { unitId: unit.id, location: stated.location, basis: 'anchor', stated, run };
}

/**
 * For a unit that interpolates gaps. Like every position, the result is that of an evening: on a
 * day with a stated position the unit stands there; on a day between two stated ones it is placed
 * on the straight line between them, as far along as the days that have passed, and marked as
 * interpolated. Where the later position re-places the marker rather than moving it, the unit
 * waits at the earlier one instead. Before its first and after its last stated day its
 * whereabouts are unknown, so it is not in the world state.
 */
function eveningStateOn(unit: MilitaryUnit, calendarDay: number): UnitState | undefined {
  const { positions } = unit;
  const first = positions[0];
  const last = positions[positions.length - 1];
  if (!first || calendarDay < first.day || calendarDay > last.day) return undefined;

  const previous = lastPositionStartingBy(positions, calendarDay);
  const run = movementRunOn(unit, previous.day) ?? 0;
  if (previous.day === calendarDay) {
    return {
      unitId: unit.id,
      location: previous.location,
      basis: 'anchor',
      stated: previous,
      run,
    };
  }
  const next = positions[positions.indexOf(previous) + 1];
  const progress = next.breaksMovement
    ? 0
    : (calendarDay - previous.day) / (next.day - previous.day);
  return {
    unitId: unit.id,
    location: interpolateLocation(previous.location, next.location, progress),
    basis: 'interpolated',
    run,
  };
}

/** The latest position whose day has started by `day`. `day` must not precede the first one. */
function lastPositionStartingBy(positions: readonly UnitPosition[], day: number): UnitPosition {
  let found = positions[0];
  for (const position of positions) {
    if (position.day > day) break;
    found = position;
  }
  return found;
}

/** Linear in longitude and latitude, which is accurate enough over operational distances. */
function interpolateLocation(
  from: GeographicLocation,
  to: GeographicLocation,
  progress: number,
): GeographicLocation {
  return {
    lon: from.lon + (to.lon - from.lon) * progress,
    lat: from.lat + (to.lat - from.lat) * progress,
  };
}
