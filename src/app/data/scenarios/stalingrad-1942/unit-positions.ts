import { UnitPosition } from '../../../core/history/scenario';

/** Campaign day of a date in July 1942; day 0 is 17 July. */
export const jul = (dayOfMonth: number): number => dayOfMonth - 17;
/** Campaign day of a date in August 1942. */
export const aug = (dayOfMonth: number): number => dayOfMonth + 14;
/** Campaign day of a date in September 1942. */
export const sep = (dayOfMonth: number): number => dayOfMonth + 45;
/** Campaign day of a date in October 1942. */
export const oct = (dayOfMonth: number): number => dayOfMonth + 75;
/** Campaign day of a date in November 1942. */
export const nov = (dayOfMonth: number): number => dayOfMonth + 106;
/** Campaign day of a date in December 1942. */
export const dec = (dayOfMonth: number): number => dayOfMonth + 136;
/** Campaign day of a date in January 1943. */
export const jan = (dayOfMonth: number): number => dayOfMonth + 167;
/** Campaign day of a date in February 1943. */
export const feb = (dayOfMonth: number): number => dayOfMonth + 198;

/**
 * How a position was checked against its source (docs/research/stalingrad-unit-positions.md):
 * - `SEEN`: the author found the passage in the source text himself, or looked at the page image
 *   or the map the position was read from.
 * - `RELAYED`: a research assistant reported the passage or the reading, and the author has not
 *   checked it himself.
 */
export type Check = 'seen' | 'relayed';
export const SEEN: Check = 'seen';
export const RELAYED: Check = 'relayed';

/**
 * A unit on `day`. `description` says, in the source's own terms, which part of the unit is meant
 * and where. Passing `estimateNote` marks the location as an estimate and says why.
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
