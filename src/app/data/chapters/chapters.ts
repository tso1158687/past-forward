import { FRANCE_CHAPTER } from '../scenarios/france-1940/chapter';
import { MINSK_CHAPTER } from '../scenarios/minsk-1941/chapter';
import { Chapter } from './chapter';

/** Every chapter, in the order the chapter menu lists them. */
export const CHAPTERS: readonly Chapter[] = [MINSK_CHAPTER, FRANCE_CHAPTER];

/** The chapter shown when the address names none, or one that does not exist. */
export const DEFAULT_CHAPTER: Chapter = MINSK_CHAPTER;

export function chapterById(id: string | null | undefined): Chapter {
  return CHAPTERS.find((chapter) => chapter.id === id) ?? DEFAULT_CHAPTER;
}
