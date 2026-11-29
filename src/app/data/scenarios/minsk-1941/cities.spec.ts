import { MINSK_CITIES } from './cities';

describe('cities', () => {
  it('has 26 places with unique ids', () => {
    expect(MINSK_CITIES.length).toBe(26);
    expect(new Set(MINSK_CITIES.map((city) => city.id)).size).toBe(MINSK_CITIES.length);
  });

  it('says who held every place on 22 June 1941', () => {
    for (const city of MINSK_CITIES) expect(city.period.heldBy['zh-TW'], city.id).toBeTruthy();
  });

  it('gives every place either an official name of 1941 or a note on why there is none', () => {
    for (const { id, period } of MINSK_CITIES) {
      if (period.officialNames.length === 0) expect(period.note?.['zh-TW'], id).toBeTruthy();
      for (const official of period.officialNames) {
        expect(official.name, id).toBeTruthy();
        expect(official.lang, id).toMatch(/^[a-z]{2}$/);
        expect(official.language['zh-TW'], id).toBeTruthy();
      }
    }
  });

  it('gives the atlas spelling only where it could be read, and explains the two where it could not', () => {
    const unread = MINSK_CITIES.filter((city) => !city.period.atlasSpelling).map((city) => city.id);
    expect(unread).toEqual(['volkovysk', 'suwalki']);
    for (const id of unread) {
      expect(MINSK_CITIES.find((city) => city.id === id)?.period.note?.['zh-TW']).toContain(
        '看不清',
      );
    }
  });

  it('has no official name for the three Baltic towns, and says what was found instead', () => {
    const baltic = ['vilnius', 'kaunas', 'daugavpils'];
    for (const city of MINSK_CITIES.filter((c) => baltic.includes(c.id))) {
      expect(city.period.officialNames, city.id).toEqual([]);
      expect(city.period.note?.['zh-TW'], city.id).toContain('紅軍文件');
    }
  });
});
