import { InjectionToken } from '@angular/core';
import { Chapter, ChapterId } from '../../data/chapters/chapter';
import { chapterIdOf } from '../../data/chapters/chapters';

/** The query parameter that names the chapter, as in `?chapter=france-1940`. */
export const CHAPTER_PARAMETER = 'chapter';

/** The chapter an address asks for; the default one when it names none or an unknown one. */
export function chapterIdFromSearch(search: string): ChapterId {
  return chapterIdOf(new URLSearchParams(search).get(CHAPTER_PARAMETER));
}

/** The address of a chapter, relative to the page's base address. */
export function chapterLink(chapterId: ChapterId): string {
  return `?${CHAPTER_PARAMETER}=${chapterId}`;
}

/**
 * The chapter on screen. It is read from the address once, when the page loads: each chapter has
 * its own map, so going to another chapter loads the page anew instead of swapping everything in
 * place. The chapter's data is fetched before the application starts (src/main.ts), which is why
 * the token has no value of its own.
 */
export const CURRENT_CHAPTER = new InjectionToken<Chapter>('CURRENT_CHAPTER');
