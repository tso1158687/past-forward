import { UnitPosition } from '../../../core/history/scenario';

/** Campaign day of a date in June 1944; day 0 is 6 June. */
export const jun = (dayOfMonth: number): number => dayOfMonth - 6;

/**
 * How a position was checked against its source (docs/research/normandy-unit-positions.md):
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

/** Two text positions no more than this many evenings apart have the piece go straight between them. */
const CLOSE_STATEMENTS_DAYS = 4;

/**
 * A formation's positions: the ones a history states, and on the other evenings the ones its
 * symbol has on the situation maps. A text position wins its own day. Between two text positions
 * no more than CLOSE_STATEMENTS_DAYS apart the symbols are not used: the histories write where a
 * formation fought and the sheets where its box was drawn, and switching from one to the other
 * every evening would send the piece back and forth.
 */
export function withMapSymbols(
  stated: readonly UnitPosition[],
  symbols: readonly UnitPosition[],
): readonly UnitPosition[] {
  const statedDays = stated.map((position) => position.day).sort((a, b) => a - b);
  const betweenCloseStatements = (day: number) =>
    statedDays.some((from, index) => {
      const to = statedDays[index + 1];
      return to !== undefined && from < day && day < to && to - from <= CLOSE_STATEMENTS_DAYS;
    });
  const used = symbols.filter(
    (position) => !statedDays.includes(position.day) && !betweenCloseStatements(position.day),
  );
  return [...stated, ...used].sort((a, b) => a.day - b.day);
}
