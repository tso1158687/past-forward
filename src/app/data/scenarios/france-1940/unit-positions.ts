import { UnitPosition } from '../../../core/history/scenario';

/** Campaign day of a date in May 1940; day 0 is 10 May. */
export const may = (dayOfMonth: number): number => dayOfMonth - 10;
/** Campaign day of a date in June 1940. */
export const june = (dayOfMonth: number): number => dayOfMonth + 21;

/**
 * How a position was checked against its source (docs/research/france-unit-positions.md):
 * - `SEEN`: the author found the quoted passage in the source text himself, or looked at the map
 *   the position was read from.
 * - `RELAYED`: a research assistant reported the passage or the reading, and the author has not
 *   checked it himself.
 */
export type Check = 'seen' | 'relayed';
export const SEEN: Check = 'seen';
export const RELAYED: Check = 'relayed';

/**
 * A unit on the evening of `day`. `description` says, in the source's own terms, which part of
 * the unit is meant and where. Passing `estimateNote` marks the location as an estimate and says
 * why.
 */
export function placed(
  day: number,
  lon: number,
  lat: number,
  description: string,
  check: Check,
  sourceIds: readonly string[],
  estimateNote?: string,
): UnitPosition {
  return {
    day,
    location: { lon, lat },
    description: { 'zh-TW': description },
    certainty: check === SEEN ? 'confirmed' : 'reported',
    estimated: estimateNote !== undefined,
    breaksMovement: false,
    ...(estimateNote === undefined ? {} : { note: { 'zh-TW': estimateNote } }),
    sourceIds,
  };
}

/**
 * Marks a position as not reached by movement from the unit's previous one: the marker now stands
 * for a different part of the unit, so nothing is drawn between the two.
 */
export function replacing(position: UnitPosition): UnitPosition {
  return { ...position, breaksMovement: true };
}
