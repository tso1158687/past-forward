import { chapterIdFromSearch, chapterLink } from './current-chapter';

describe('chapterIdFromSearch', () => {
  it('opens the first chapter when the address names none', () => {
    expect(chapterIdFromSearch('')).toBe('minsk-1941');
  });

  it('opens the chapter the address names', () => {
    expect(chapterIdFromSearch('?chapter=minsk-1941')).toBe('minsk-1941');
    expect(chapterIdFromSearch(chapterLink('minsk-1941'))).toBe('minsk-1941');
    expect(chapterIdFromSearch('?chapter=france-1940')).toBe('france-1940');
    expect(chapterIdFromSearch(chapterLink('france-1940'))).toBe('france-1940');
    expect(chapterIdFromSearch(chapterLink('vyazma-1941'))).toBe('vyazma-1941');
  });

  it('falls back to the first chapter for a chapter that does not exist', () => {
    expect(chapterIdFromSearch('?chapter=waterloo-1815')).toBe('minsk-1941');
  });
});
