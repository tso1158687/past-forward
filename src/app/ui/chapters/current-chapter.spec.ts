import { chapterFromSearch, chapterLink } from './current-chapter';

describe('chapterFromSearch', () => {
  it('opens the first chapter when the address names none', () => {
    expect(chapterFromSearch('').id).toBe('minsk-1941');
  });

  it('opens the chapter the address names', () => {
    expect(chapterFromSearch('?chapter=minsk-1941').id).toBe('minsk-1941');
    expect(chapterFromSearch(chapterLink('minsk-1941')).id).toBe('minsk-1941');
    expect(chapterFromSearch('?chapter=france-1940').id).toBe('france-1940');
    expect(chapterFromSearch(chapterLink('france-1940')).id).toBe('france-1940');
  });

  it('falls back to the first chapter for a chapter that does not exist', () => {
    expect(chapterFromSearch('?chapter=waterloo-1815').id).toBe('minsk-1941');
  });
});
