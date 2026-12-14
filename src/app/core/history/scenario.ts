import { GeographicLocation } from '../geo/geo-types';
import { LocalizedText } from '../i18n/localized-text';
import { CalendarDate } from '../timeline/calendar';
import { TimeRange } from '../timeline/timeline-state';
import { FrontSituation } from './front-situation';
import { StoryStop } from './story';
import { Certainty, HistoricalEvent, HistoricalSource } from './historical-event';

/**
 * "On this calendar day the unit was at this place." Sources rarely say more than the day, so a
 * position holds for the whole of `day` (an integer campaign day) and says nothing about hours.
 */
export interface UnitPosition {
  readonly day: number;
  readonly location: GeographicLocation;
  /** What the source shows there, in its own terms: which part of the unit, at which place. */
  readonly description: LocalizedText;
  /** How well the reading of the source has been checked. Never `disputed` without a note. */
  readonly certainty: Certainty;
  /**
   * True when the source gives only a rough area or the place could not be pinned down, so the
   * location is an estimate rather than a named place.
   */
  readonly estimated: boolean;
  /** What is uncertain or estimated about this position. */
  readonly note?: LocalizedText;
  /**
   * True when the unit did not move here from its previous position: the marker now stands for
   * a different part of the unit (another division reassigned to the corps, the main body
   * instead of the headquarters). No movement is drawn between the two.
   */
  readonly breaksMovement: boolean;
  readonly sourceIds: readonly string[];
}

/** Whose unit it is. Each chapter uses the sides that fought in it. */
export type Faction =
  | 'german'
  | 'soviet'
  | 'french'
  | 'british'
  | 'belgian'
  | 'dutch'
  | 'chinese'
  | 'japanese'
  | 'romanian'
  | 'italian'
  | 'american'
  | 'canadian'
  /**
   * The western Allies as a whole. Only a chapter's `attacker` may be this; no piece belongs to it,
   * because the pieces are American, British or Canadian.
   */
  | 'allied';

/** What kind of formation a unit is; decides the symbol on its piece. */
/**
 * The kind of formation a piece stands for. `motorized-corps` and `army` are the German and Soviet
 * formations of 1940–41; the rest are those of the fighting around Shanghai in 1937: a division
 * (Chinese 師, Japanese 師団), a detachment formed for one task (支隊), the Japanese navy's landing
 * force, and the Chinese corps (軍) and army group (集團軍).
 */
export type UnitType =
  | 'motorized-corps'
  | 'army'
  | 'division'
  | 'detachment'
  | 'landing-force'
  | 'corps'
  | 'army-group'
  | 'armoured-division'
  | 'airborne-division';

export interface MilitaryUnit {
  readonly id: string;
  readonly name: LocalizedText;
  readonly faction: Faction;
  readonly type: UnitType;
  /**
   * The number in the unit's designation: 47 for XXXXVII Motorized Corps, 4 for 4th Army. Absent
   * for a formation known by a name rather than a number, such as the British Expeditionary Force.
   */
  readonly ordinal?: number;
  /**
   * What the marker's location stands for. A corps or an army covers far more ground than one
   * point, so every unit has to say which point of it is being shown.
   */
  readonly placement: LocalizedText;
  /**
   * What happens on the evenings between two stated positions that are more than a day apart:
   * `true` places the unit on the straight line between them and marks it as interpolated, for a
   * chapter whose sources give only some evenings; `false` leaves it off the map, for units whose
   * whereabouts on the days in between are simply not known.
   */
  readonly interpolatesGaps: boolean;
  /** Known positions in ascending order of `day`, at most one per day. */
  readonly positions: readonly UnitPosition[];
}

/**
 * `in-force` is a border that held during the scenario; `former` is one that had been abolished
 * by then and is drawn only to help read the map; `defence-line` is not a border at all but a
 * fortified line, drawn with the borders because it too is a line whose course is a map asset.
 */
export type BorderKind = 'in-force' | 'former' | 'defence-line';

/**
 * A border, or a fortified line, drawn on the map. Its course is not stored here: it is a map asset with the same `id`,
 * because it is thousands of points traced from a map rather than a fact stated by a source.
 */
export interface HistoricalBorder {
  readonly id: string;
  readonly name: LocalizedText;
  readonly kind: BorderKind;
  /** Stated only where the usual place would put the name on top of the chapter's city names. */
  readonly namePlacement?: BorderNamePlacement;
}

/** Where a border's name is written. */
export interface BorderNamePlacement {
  /** How far along the line, from 0 at its first point to 1 at its last. */
  readonly along: number;
  /** The side of the line the name is written on. */
  readonly side: 'west' | 'east';
}

/**
 * A railway line that was open in June 1941. Its course is a map asset with the same `id`: today's
 * alignment, since no open source traces the 1941 one; that the line existed then is what the
 * sources support.
 */
export interface HistoricalRailway {
  readonly id: string;
  readonly name: LocalizedText;
  /** The year the whole line was open, as far as the sources say. */
  readonly openedBy: number;
  /** Ids of the sources for `openedBy`; at least one. */
  readonly sourceIds: readonly string[];
}

/**
 * Everything the timeline plays: a time span, the events in it and the units moving through it. The history and a
 * future alternative history are both just scenarios, so swapping one for another needs no change
 * to the timeline or the map.
 */
export interface Scenario {
  /**
   * `history` is researched data; `demonstration` is made-up data for exercising the system and
   * must always be labelled as such on screen.
   */
  readonly kind: 'history' | 'demonstration';
  /** The calendar date of campaign day 0. */
  readonly epoch: CalendarDate;
  readonly timeRange: TimeRange;
  readonly units: readonly MilitaryUnit[];
  /** The side on the offensive: the one whose front and advance the situations trace. */
  readonly attacker: Faction;
  /** At most one per calendar day, in order of `day`. */
  readonly situations: readonly FrontSituation[];
  /**
   * What a day without a situation of its own shows: `false` shows none, for a chapter whose
   * source draws every evening, so that a missing evening is not papered over; `true` keeps
   * showing the latest earlier one, for a chapter whose sources describe only some evenings. The
   * map then says which evening the estimate is of.
   */
  readonly situationsHold: boolean;
  /** The guided story, in the order it is told. */
  readonly story: readonly StoryStop[];
  /** Borders that hold for the whole of `timeRange`. */
  readonly borders: readonly HistoricalBorder[];
  /** Railways open throughout `timeRange`. */
  readonly railways: readonly HistoricalRailway[];
  /** In chronological order of `startDay`. */
  readonly events: readonly HistoricalEvent[];
  /**
   * Every source referred to by the events, the unit positions, the situations, the story and the
   * railways.
   */
  readonly sources: readonly HistoricalSource[];
}
