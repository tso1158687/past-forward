import { GeographicLocation } from '../geo/geo-types';
import { CameraKeyframe } from './historical-event';
import { distanceKm } from './movement-arrows';
import { MilitaryUnit, UnitPosition } from './scenario';
import { StoryStop } from './story';

/** What a stop's question is about and what its answer is. */
export interface GuessAnswer {
  readonly unit: MilitaryUnit;
  /** The unit's stated position on the evening the stop shows. */
  readonly position: UnitPosition;
}

/**
 * The answer to a stop's question: where the unit data places the unit on the stop's evening.
 * Undefined when the stop asks nothing, or when the data does not state that evening.
 */
export function guessAnswer(
  units: readonly MilitaryUnit[],
  stop: StoryStop,
): GuessAnswer | undefined {
  if (!stop.guess) return undefined;
  const unit = units.find((candidate) => candidate.id === stop.guess?.unitId);
  const position = unit?.positions.find((candidate) => candidate.day === stop.day);
  return unit && position ? { unit, position } : undefined;
}

/**
 * Whether a position may be the answer to a question: only one read in the source first-hand and
 * pinned to a named place. An estimate, or a reading nobody has checked, is not something to
 * measure the reader's guess against.
 */
export function isFirmAnswer(position: UnitPosition): boolean {
  return position.certainty === 'confirmed' && !position.estimated;
}

/**
 * A marker stands for the foremost part of a formation that is itself spread over tens of
 * kilometres, so a guess this near to it is as good as right. Both limits are for a map drawn at
 * scale 1; on a map drawn larger, of a battle fought over less ground, they shrink to match.
 */
export const CLOSE_GUESS_KM = 15;
/** Within this, the guess had the right area. */
export const NEAR_GUESS_KM = 50;

export type GuessCloseness = 'close' | 'near' | 'far';

/** `mapScale` is the chapter's: how much larger than a campaign-sized map its map is drawn. */
export function guessCloseness(km: number, mapScale = 1): GuessCloseness {
  if (km * mapScale <= CLOSE_GUESS_KM) return 'close';
  return km * mapScale <= NEAR_GUESS_KM ? 'near' : 'far';
}

/** The reader's guess for one stop, measured against the answer. */
export interface GuessResult {
  readonly stopId: string;
  readonly guess: GeographicLocation;
  readonly actual: GeographicLocation;
  readonly distanceKm: number;
  readonly closeness: GuessCloseness;
}

export function gradeGuess(
  stopId: string,
  guess: GeographicLocation,
  actual: GeographicLocation,
  mapScale = 1,
): GuessResult {
  const km = distanceKm(guess, actual);
  return { stopId, guess, actual, distanceKm: km, closeness: guessCloseness(km, mapScale) };
}

/** The camera is this many times as far away as the guess and the answer are apart. */
const REVEAL_DISTANCE_PER_KM_APART = 2.6;

/**
 * Where to look to see the guess and the answer together: at the point halfway between them,
 * from far enough to hold both, and never closer than `minimumDistanceKm`.
 */
export function revealCamera(result: GuessResult, minimumDistanceKm: number): CameraKeyframe {
  return {
    target: {
      lon: (result.guess.lon + result.actual.lon) / 2,
      lat: (result.guess.lat + result.actual.lat) / 2,
    },
    distanceKm: Math.max(minimumDistanceKm, result.distanceKm * REVEAL_DISTANCE_PER_KM_APART),
  };
}
