import { GeographicLocation } from '../../core/geo/geo-types';
import { LocalizedText } from '../../core/i18n/localized-text';

/** A name as written in one language. */
export interface NameInLanguage {
  readonly name: string;
  /** BCP 47 code of the language, so that the name is announced and hyphenated correctly. */
  readonly lang: string;
  /** The language's name, for display. */
  readonly language: LocalizedText;
}

/**
 * What a place was called at the time of the chapter. Every entry is backed by the chapter's
 * place-name research document in docs/research/; change that document first.
 */
export interface PlaceInPeriod {
  /** The state and region that held the place on the chapter's first day. */
  readonly heldBy: LocalizedText;
  /** The place's official names under that administration, in the languages it used. */
  readonly officialNames: readonly NameInLanguage[];
  /**
   * How the chapter's period map source prints the name (for Minsk, the 1942 German General Staff
   * atlas). Absent where the print could not be read with certainty, or where the chapter has no
   * such source.
   */
  readonly atlasSpelling?: string;
  /** What is uncertain about the above, or what was found instead of an official name. */
  readonly note?: LocalizedText;
}

export interface City {
  readonly id: string;
  /** The name shown on the map: a common present-day form. */
  readonly name: LocalizedText;
  readonly location: GeographicLocation;
  /** Map importance, 1 (major) to 3 (minor). An editorial choice for label density. */
  readonly rank: 1 | 2 | 3;
  /** The place at the time of the chapter; researched history. */
  readonly period: PlaceInPeriod;
}
