import { Faction, MilitaryUnit, UnitType } from '../../core/history/scenario';
import { unitTrail } from '../../core/history/unit-movement';
import { UnitState, WorldState } from '../../core/history/world-state';
import { LocalizedText } from '../../core/i18n/localized-text';
import type { UnitMarker, UnitTrail, UnitTransition } from '../../scene/layers/unit-layer';
import type { UnitSymbol } from '../../scene/layers/unit-token';

/** The interface text a piece needs: the unit's name and the character for its type. */
export interface UnitMarkerText {
  text(value: LocalizedText): string;
  /** The single character drawn on the piece of a unit of each type. */
  readonly typeCharacter: Readonly<Record<UnitType, string>>;
  /** For sides whose pieces show their country instead: the character for that country. */
  readonly factionCharacter: Readonly<Partial<Record<Faction, string>>>;
}

/** Turns the world state into the plain markers the scene draws. */
export function toUnitMarkers(
  worldState: WorldState,
  units: readonly MilitaryUnit[],
  selectedUnitId: string | undefined,
  markerText: UnitMarkerText,
): UnitMarker[] {
  const unitsById = new Map(units.map((unit) => [unit.id, unit]));
  return worldState.units.flatMap((state) => {
    const unit = unitsById.get(state.unitId);
    if (!unit) return [];
    return {
      id: unit.id,
      label: markerText.text(unit.name),
      location: state.location,
      faction: unit.faction,
      symbol: pieceSymbol(unit, markerText),
      number: unit.ordinal === undefined ? '' : String(unit.ordinal),
      basis: locationBasis(state),
      selected: unit.id === selectedUnitId,
      run: state.run,
    };
  });
}

/**
 * What stands in the middle of a unit's piece. Soviet pieces carry the red star; the pieces of a
 * side with a character of its own (the Allies of 1940) show their country; the rest, the German
 * ones, show the type of formation.
 */
function pieceSymbol(
  unit: MilitaryUnit,
  { typeCharacter, factionCharacter }: UnitMarkerText,
): UnitSymbol {
  if (unit.faction === 'soviet') return { kind: 'star' };
  return {
    kind: 'character',
    character: factionCharacter[unit.faction] ?? typeCharacter[unit.type],
  };
}

/**
 * Whether two lists of markers would draw the same pieces. The world state is derived anew many
 * times a second while the timeline plays, but a piece only changes when its day, run, place or
 * selection does; comparing by content keeps the map from being sent the same pieces every frame.
 */
export function sameUnitMarkers(a: readonly UnitMarker[], b: readonly UnitMarker[]): boolean {
  return a.length === b.length && a.every((marker, i) => sameMarker(marker, b[i]));
}

/**
 * How to compare each field of a marker. Typed as a record over every key of `UnitMarker`, so a
 * field added to the marker fails to compile here until it is compared too.
 */
const SAME_FIELD: {
  readonly [K in keyof UnitMarker]: (a: UnitMarker[K], b: UnitMarker[K]) => boolean;
} = {
  id: (a, b) => a === b,
  label: (a, b) => a === b,
  location: (a, b) => a.lon === b.lon && a.lat === b.lat,
  faction: (a, b) => a === b,
  symbol: (a, b) =>
    a.kind === 'character'
      ? b.kind === 'character' && a.character === b.character
      : b.kind === a.kind,
  number: (a, b) => a === b,
  basis: (a, b) => a === b,
  selected: (a, b) => a === b,
  run: (a, b) => a === b,
};

function sameMarker(a: UnitMarker, b: UnitMarker): boolean {
  return (Object.keys(SAME_FIELD) as (keyof UnitMarker)[]).every((key) =>
    (SAME_FIELD[key] as (x: unknown, y: unknown) => boolean)(a[key], b[key]),
  );
}

/** How the unit's location on screen was obtained, in the three kinds the map tells apart. */
export function locationBasis(state: UnitState): UnitMarker['basis'] {
  if (state.basis === 'interpolated') return 'interpolated';
  return state.stated?.estimated ? 'estimated' : 'stated';
}

/** Where each unit has been up to `calendarDay`; units that have not appeared yet are left out. */
export function toUnitTrails(units: readonly MilitaryUnit[], calendarDay: number): UnitTrail[] {
  return units
    .map((unit) => ({
      unitId: unit.id,
      faction: unit.faction,
      lines: unitTrail(unit, calendarDay),
    }))
    .filter((trail) => trail.lines.length > 0);
}

/** A slide never takes longer than this, however slowly the timeline plays. */
const MAX_SLIDE_SECONDS = 2;
/** How long pieces take to reach their place after a jump to another date. */
const JUMP_SLIDE_SECONDS = 0.6;

/**
 * While the timeline plays, a piece takes one day of playback to reach the next evening's
 * position, so that one slide runs into the next; after a jump it glides there briefly.
 */
export function unitTransition(playback: {
  readonly playing: boolean;
  readonly daysPerSecond: number;
}): UnitTransition {
  if (!playback.playing) return { seconds: JUMP_SLIDE_SECONDS, easing: 'eased' };
  const secondsPerDay = 1 / Math.abs(playback.daysPerSecond);
  return { seconds: Math.min(secondsPerDay, MAX_SLIDE_SECONDS), easing: 'linear' };
}
