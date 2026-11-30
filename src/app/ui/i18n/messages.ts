import { Certainty, SourceKind } from '../../core/history/historical-event';
import { Faction, UnitType } from '../../core/history/scenario';
import { DecisionStanding } from '../../core/history/story';
import { GuessCloseness } from '../../core/history/story-guess';
import { PerLocale } from '../../core/i18n/localized-text';
import { ChapterId } from '../../data/chapters/chapter';
import { MESSAGES_ZH_TW } from './messages.zh-TW';

/**
 * The interface text that differs from chapter to chapter: what the chapter is called, what its
 * map shows and where that comes from.
 */
export interface ChapterMessages {
  /** The historical chapter, shown as the page's heading. */
  readonly title: string;
  readonly scope: string;
  /** The chapter's name in the chapter menu, with its year. */
  readonly menuLabel: string;
  /** What the map of this chapter shows and where each part of it comes from. */
  readonly dataNotice: readonly string[];
  /** Names of the two overlay switches whose content depends on the chapter. */
  readonly layers: {
    readonly front: string;
    readonly arrows: string;
  };
  /** Names of the shaded estimates on the map; each must say that it is an estimate. */
  readonly situation: {
    readonly front: string;
    readonly pocket: string;
    /**
     * Added to a name when the estimate shown is that of an earlier evening, because no source
     * describes the current one; `date` is that earlier evening, written out.
     */
    readonly asOf: (name: string, date: string) => string;
  };
  readonly cityPanel: {
    /** Heading of the state and region that held the place on the chapter's first day. */
    readonly heldBy: string;
    /** Heading of the place's official names at the time. */
    readonly officialNames: string;
    /** Heading of how the chapter's period map source prints the name. */
    readonly atlasSpelling: string;
    /** Heading of what is uncertain about the names of the time. */
    readonly note: string;
  };
}

/** Every piece of interface text. Adding a locale means providing one more object of this shape. */
export interface Messages {
  /** Product brand, shown above the chapter title. */
  readonly brandName: string;
  readonly chapters: Readonly<Record<ChapterId, ChapterMessages>>;
  /** Accessible name of the list of chapters. */
  readonly chapterMenu: string;
  /** The page's title in the browser tab, given the chapter's title. */
  readonly documentTitle: (chapterTitle: string) => string;
  readonly prototypeBadge: string;
  readonly dataNoticeTitle: string;
  readonly controlsHint: string;
  /** The same for a touch screen without a mouse. */
  readonly controlsHintTouch: string;
  readonly resetView: string;
  /**
   * Credits that stay on screen in a corner of the map, as the data licences ask. Pieces with a
   * `url` are links; they are shown in order on one line.
   */
  readonly attribution: readonly { readonly text: string; readonly url?: string }[];
  /** The menu that switches map overlays on and off. */
  readonly layers: {
    readonly title: string;
    readonly trails: string;
    /** Under the trails switch: what still shows when it is off. */
    readonly trailsNote: string;
  };
  readonly mapLoading: string;
  readonly mapLoadFailed: string;
  readonly timeline: {
    readonly play: string;
    readonly playBackward: string;
    readonly pause: string;
    /** Accessible name of the date scrubber. */
    readonly scrubber: string;
    readonly dayCounter: (day: number, totalDays: number) => string;
    readonly speed: string;
    readonly speedOption: (daysPerSecond: number) => string;
    readonly demoBadge: string;
  };
  /** Joins the two ends of a date range, e.g. "1941年6月23日至6月25日". */
  readonly dateRange: (from: string, to: string) => string;
  readonly events: {
    /** Shown above the list of the current day's events. */
    readonly heading: string;
    readonly position: (index: number, total: number) => string;
    readonly previous: string;
    readonly next: string;
    readonly noneToday: string;
    readonly certainty: Readonly<Record<Certainty, string>>;
    readonly sources: (count: number) => string;
    readonly sourceKind: Readonly<Record<SourceKind, string>>;
  };
  readonly story: {
    readonly start: string;
    /** Offered after the story was left, with the 1-based number of the stop it will resume on. */
    readonly resume: (stopNumber: number) => string;
    readonly restart: string;
    readonly progress: (stopNumber: number, total: number) => string;
    readonly previous: string;
    readonly next: string;
    readonly leave: string;
    readonly finish: string;
    /** Starts the story over from its last stop, with every question open again. */
    readonly again: string;
    /** The questions some stops ask before they are shown. */
    readonly guess: {
      /** Shown above an open question. */
      readonly heading: string;
      /** How to answer. */
      readonly hint: string;
      /** Goes on without guessing. */
      readonly pass: string;
      /** Closes the question and stays on the stop it was asked on. */
      readonly back: string;
      /** On the map, at the reader's guess. */
      readonly yourGuess: string;
      /** On the map, at the answer; `place` is the name of the place it is at. */
      readonly actual: (place: string) => string;
      /** Shown while the timeline is still on its way to the answer. */
      readonly waiting: string;
      /** A distance over the ground, rounded as far as the data can bear. */
      readonly distance: (km: number) => string;
      /** How far the guess was from the answer; `distance` is already written out. */
      readonly result: (distance: string) => string;
      readonly closeness: Readonly<Record<GuessCloseness, string>>;
      /** Introduces what the source says about the answer. */
      readonly recorded: string;
      /** Heading of the list of guesses on the last stop. */
      readonly summaryHeading: string;
      /** In that list, for a question the reader passed. */
      readonly notGuessed: string;
    };
    /** The decisions some stops put to the reader part of the way through. */
    readonly decision: {
      /** Shown above an open decision. */
      readonly heading: string;
      /** Closes the decision without a pick. */
      readonly pass: string;
      /** Shown above the courses once the decision is closed. */
      readonly revealed: string;
      /** How each course stands in the sources; shown beside it once the decision is closed. */
      readonly standing: Readonly<Record<DecisionStanding, string>>;
      /** Marks the course the reader picked. */
      readonly yours: string;
      /** Heading of the list of decisions on the last stop. */
      readonly summaryHeading: string;
      /** In that list: what the reader picked and what was decided. */
      readonly picked: (course: string) => string;
      readonly taken: (course: string) => string;
      /** In that list, when the reader picked the course that was taken. */
      readonly same: (course: string) => string;
      /** In that list, for a decision the reader passed. */
      readonly notPicked: string;
    };
  };
  readonly units: {
    readonly faction: Readonly<Record<Faction, string>>;
    /** The single character drawn on the map piece of a unit of each type. */
    readonly typeCharacter: Readonly<Record<UnitType, string>>;
    /**
     * For the sides whose pieces show which country they belong to rather than their type: the
     * single character drawn on the piece.
     */
    readonly factionCharacter: Readonly<Partial<Record<Faction, string>>>;
    /** How the location on screen was obtained. */
    readonly basis: Readonly<Record<'stated' | 'estimated' | 'interpolated', string>>;
    /** How well the reading of the source has been checked. */
    readonly certainty: Readonly<Record<Certainty, string>>;
    /** Shown instead of a position on days when no source places the unit. */
    readonly notPlacedToday: string;
    /** Shown while the unit is between two stated positions. */
    readonly interpolatedNote: string;
    /** Heading of the explanation of what the marker's location stands for. */
    readonly placement: string;
    readonly close: string;
  };
  readonly cityPanel: {
    readonly coordinates: string;
    readonly coordinatesNote: string;
    /** Shown instead of an official name where none was found in an enactment. */
    readonly noOfficialName: string;
    readonly close: string;
  };
}

export const MESSAGES: PerLocale<Messages> = {
  'zh-TW': MESSAGES_ZH_TW,
};
