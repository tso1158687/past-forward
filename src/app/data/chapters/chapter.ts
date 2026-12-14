import { Scenario } from '../../core/history/scenario';
import { LocalizedText } from '../../core/i18n/localized-text';
import { City } from '../map/city';

/** The chapters of the book. A chapter's id also names its folder of map assets in public/map/. */
export type ChapterId =
  | 'minsk-1941'
  | 'france-1940'
  | 'vyazma-1941'
  | 'shanghai-1937'
  | 'nanjing-1937'
  | 'wuhan-1938'
  | 'stalingrad-1942'
  | 'normandy-1944';

/**
 * One chapter: a scenario and the map it plays on. Each chapter has its own region, so its
 * cities, river labels and baked map assets belong to it and not to the application.
 */
export interface Chapter {
  readonly id: ChapterId;
  readonly scenario: Scenario;
  /** Reference places labelled on the chapter's map. */
  readonly cities: readonly City[];
  /**
   * Display names for the rivers that get a label, keyed by their Natural Earth name in the
   * chapter's rivers.json. Rivers not listed are drawn without a label.
   */
  readonly riverNames: Readonly<Record<string, LocalizedText>>;
  /**
   * How much larger than the other chapters' maps this one is drawn: 1 for a campaign that covers
   * 600 to 800 km, 5 for a battle fought within 150 km. A presentation choice, made so that every
   * chapter's map is about the same size on screen; distances in the data stay real kilometres.
   */
  readonly mapScale: number;
  /**
   * How many times taller than life the relief is drawn. Left out, it is the scene's own value,
   * chosen for plains whose hills are a few hundred metres high; a chapter with mountains gives a
   * smaller one, or they stand up as needles.
   */
  readonly verticalExaggeration?: number;
}

/** Where the chapter's baked map assets are served from, relative to the page. */
export function mapAssetsPath(chapterId: ChapterId): string {
  return `map/${chapterId}/`;
}
