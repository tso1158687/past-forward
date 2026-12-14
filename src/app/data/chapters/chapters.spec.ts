import { CHAPTER_IDS, chapterIdOf, DEFAULT_CHAPTER_ID, loadChapter } from './chapters';

/** Chapters whose map is in place but whose history is not yet researched; remove one when it has content. */
const SKELETON_CHAPTERS: readonly string[] = [];

describe('chapters', () => {
  it('lists eight chapters, the first of which is the default', () => {
    expect(CHAPTER_IDS).toEqual([
      'minsk-1941',
      'france-1940',
      'vyazma-1941',
      'shanghai-1937',
      'nanjing-1937',
      'wuhan-1938',
      'stalingrad-1942',
      'normandy-1944',
    ]);
    expect(DEFAULT_CHAPTER_ID).toBe(CHAPTER_IDS[0]);
  });

  it('takes a missing or unknown name as the default chapter', () => {
    expect(chapterIdOf('france-1940')).toBe('france-1940');
    expect(chapterIdOf(null)).toBe('minsk-1941');
    expect(chapterIdOf('waterloo-1815')).toBe('minsk-1941');
  });

  it('loads for every id the chapter of that id, with a scenario, cities and river names', async () => {
    for (const id of CHAPTER_IDS) {
      const chapter = await loadChapter(id);
      expect(chapter.id).toBe(id);
      if (SKELETON_CHAPTERS.includes(id)) continue;
      expect(chapter.scenario.events.length, id).toBeGreaterThan(0);
      expect(chapter.cities.length, id).toBeGreaterThan(0);
      expect(Object.keys(chapter.riverNames).length, id).toBeGreaterThan(0);
    }
  });
});
