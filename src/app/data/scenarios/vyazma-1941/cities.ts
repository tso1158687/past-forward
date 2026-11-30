import { LocalizedText } from '../../../core/i18n/localized-text';
import { City, PlaceInPeriod } from '../../map/city';

/**
 * Reference places for the map of the Vyazma–Bryansk chapter.
 *
 * Coordinates are present-day locations from the Russian-language Wikipedia coordinates API (three
 * decimals), not 1941 positions. `name` is a common present-day form, except Kalinin and Gzhatsk,
 * which this chapter's events and tour call by their names of 1941. `period` is researched
 * history: see docs/research/vyazma-place-names.md, and change that document first.
 */
const RUSSIAN = { lang: 'ru', language: { 'zh-TW': '俄文', en: 'Russian' } } as const;

interface Oblast {
  readonly zh: string;
  readonly en: string;
}

const SMOLENSK: Oblast = { zh: '斯摩稜斯克州', en: 'Smolensk Oblast' };
const ORYOL: Oblast = { zh: '奧廖爾州', en: 'Oryol Oblast' };
const TULA: Oblast = { zh: '圖拉州', en: 'Tula Oblast' };
const KALININ: Oblast = { zh: '加里寧州', en: 'Kalinin Oblast' };
const KURSK: Oblast = { zh: '庫爾斯克州', en: 'Kursk Oblast' };
const MOSCOW: Oblast = { zh: '莫斯科州', en: 'Moscow Oblast' };
const SUMY: Oblast = { zh: '蘇梅州', en: 'Sumy Oblast' };
const CHERNIHIV: Oblast = { zh: '切爾尼戈夫州', en: 'Chernihiv Oblast' };
const GOMEL: Oblast = { zh: '戈梅利州', en: 'Gomel Oblast' };
const VITEBSK: Oblast = { zh: '維捷布斯克州', en: 'Vitebsk Oblast' };
const MOGILEV: Oblast = { zh: '莫吉廖夫州', en: 'Mogilev Oblast' };

const KALUGA_TODAY: Oblast = { zh: '卡盧加州', en: 'Kaluga Oblast' };
const BRYANSK_TODAY: Oblast = { zh: '布良斯克州', en: 'Bryansk Oblast' };

const inRussia = (oblast: Oblast): LocalizedText => ({
  'zh-TW': `蘇聯，俄羅斯 SFSR，${oblast.zh}`,
  en: `Soviet Union, Russian SFSR, ${oblast.en}`,
});
const inUkraine = (oblast: Oblast): LocalizedText => ({
  'zh-TW': `蘇聯，烏克蘭 SSR，${oblast.zh}`,
  en: `Soviet Union, Ukrainian SSR, ${oblast.en}`,
});
const inBelarus = (oblast: Oblast): LocalizedText => ({
  'zh-TW': `蘇聯，白俄羅斯 SSR，${oblast.zh}`,
  en: `Soviet Union, Byelorussian SSR, ${oblast.en}`,
});
const MOSCOW_CITY: LocalizedText = {
  'zh-TW': '蘇聯，俄羅斯 SFSR，莫斯科市（首都）',
  en: 'Soviet Union, Russian SFSR, city of Moscow (the capital)',
};

const INFERRED: LocalizedText = {
  'zh-TW': '州別是推論出來的：1937 年設州，且這個區不在後來劃出的名單裡；沒有逐一列名的來源。',
  en: 'The oblast is inferred: it was set up in 1937 and this district is not on the later lists of districts transferred out; no source names it one by one.',
};
const WIKI: LocalizedText = {
  'zh-TW': '依據是俄文維基百科，沒有核對當時的法令原文。',
  en: 'Based on the Russian-language Wikipedia; the enactments of the time have not been checked.',
};

/** Joins notes into one: Chinese sentences run together, English ones are separated by a space. */
const notes = (...parts: readonly LocalizedText[]): LocalizedText => ({
  'zh-TW': parts.map((part) => part['zh-TW']).join(''),
  en: parts.map((part) => part.en).join(' '),
});

/** The district went to a new oblast in 1944; the oblast the town belongs to today. */
const since1944 = (
  today: Oblast,
  before: Oblast,
  month: string,
  monthEn: string,
): LocalizedText => ({
  'zh-TW': `今天屬${today.zh}，那是 1944 年${month}才成立的，這個區在那時由${before.zh}劃入。`,
  en: `Today it belongs to ${today.en}, which was only set up in ${monthEn} 1944; the district was transferred to it from ${before.en}.`,
});

const place = (
  heldBy: LocalizedText,
  russianName: string,
  atlasSpelling?: string,
  note?: LocalizedText,
): PlaceInPeriod => ({
  heldBy,
  officialNames: [{ name: russianName, ...RUSSIAN }],
  atlasSpelling,
  note,
});

export const VYAZMA_CITIES: readonly City[] = [
  {
    id: 'moscow',
    name: { 'zh-TW': '莫斯科', en: 'Moscow' },
    location: { lon: 37.617, lat: 55.751 },
    rank: 1,
    period: place(MOSCOW_CITY, 'Москва', undefined, WIKI),
  },
  {
    id: 'smolensk',
    name: { 'zh-TW': '斯摩稜斯克', en: 'Smolensk' },
    location: { lon: 32.045, lat: 54.783 },
    rank: 1,
    period: place(inRussia(SMOLENSK), 'Смоленск', undefined, WIKI),
  },
  {
    id: 'vyazma',
    name: { 'zh-TW': '維亞濟馬', en: 'Vyazma' },
    location: { lon: 34.285, lat: 55.21 },
    rank: 1,
    period: place(inRussia(SMOLENSK), 'Вязьма', 'Wjasma', INFERRED),
  },
  {
    id: 'bryansk',
    name: { 'zh-TW': '布良斯克', en: 'Bryansk' },
    location: { lon: 34.367, lat: 53.25 },
    rank: 1,
    period: place(
      inRussia(ORYOL),
      'Брянск',
      'Brjansk',
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'oryol',
    name: { 'zh-TW': '奧廖爾', en: 'Oryol' },
    location: { lon: 36.083, lat: 52.967 },
    rank: 1,
    period: place(inRussia(ORYOL), 'Орёл', 'Orel', WIKI),
  },
  {
    id: 'kalinin',
    name: { 'zh-TW': '加里寧（今特維爾）', en: 'Kalinin (now Tver)' },
    location: { lon: 35.922, lat: 56.858 },
    rank: 1,
    period: place(
      inRussia(KALININ),
      'Калинин',
      'Kalinin',
      notes(
        {
          'zh-TW': '1931 年 11 月 20 日起稱加里寧（Калинин），1990 年復名特維爾。',
          en: 'Named Kalinin from 20 November 1931; the name Tver was restored in 1990.',
        },
        WIKI,
      ),
    ),
  },
  {
    id: 'tula',
    name: { 'zh-TW': '圖拉', en: 'Tula' },
    location: { lon: 37.617, lat: 54.2 },
    rank: 1,
    period: place(inRussia(TULA), 'Тула'),
  },
  {
    id: 'kaluga',
    name: { 'zh-TW': '卡盧加', en: 'Kaluga' },
    location: { lon: 36.267, lat: 54.533 },
    rank: 1,
    period: place(
      inRussia(TULA),
      'Калуга',
      'Kaluga',
      since1944(KALUGA_TODAY, TULA, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'kursk',
    name: { 'zh-TW': '庫爾斯克', en: 'Kursk' },
    location: { lon: 36.183, lat: 51.717 },
    rank: 1,
    period: place(inRussia(KURSK), 'Курск', undefined, WIKI),
  },
  {
    id: 'rzhev',
    name: { 'zh-TW': '勒熱夫', en: 'Rzhev' },
    location: { lon: 34.328, lat: 56.266 },
    rank: 2,
    period: place(inRussia(KALININ), 'Ржев', undefined, WIKI),
  },
  {
    id: 'mozhaysk',
    name: { 'zh-TW': '莫扎伊斯克', en: 'Mozhaysk' },
    location: { lon: 36.033, lat: 55.5 },
    rank: 2,
    period: place(inRussia(MOSCOW), 'Можайск', undefined, INFERRED),
  },
  {
    id: 'roslavl',
    name: { 'zh-TW': '羅斯拉夫爾', en: 'Roslavl' },
    location: { lon: 32.857, lat: 53.949 },
    rank: 2,
    period: place(inRussia(SMOLENSK), 'Рославль', 'Rosslawl', INFERRED),
  },
  {
    id: 'gzhatsk',
    name: { 'zh-TW': '格扎茨克', en: 'Gzhatsk' },
    location: { lon: 35, lat: 55.55 },
    rank: 2,
    period: place(
      inRussia(SMOLENSK),
      'Гжатск',
      'Gshatsk',
      notes(
        { 'zh-TW': '1968 年 4 月 23 日改名加加林。', en: 'Renamed Gagarin on 23 April 1968.' },
        INFERRED,
      ),
    ),
  },
  {
    id: 'yukhnov',
    name: { 'zh-TW': '尤赫諾夫', en: 'Yukhnov' },
    location: { lon: 35.233, lat: 54.75 },
    rank: 2,
    period: place(
      inRussia(SMOLENSK),
      'Юхнов',
      'Juchnoff',
      since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'mtsensk',
    name: { 'zh-TW': '姆岑斯克', en: 'Mtsensk' },
    location: { lon: 36.575, lat: 53.278 },
    rank: 2,
    period: place(inRussia(ORYOL), 'Мценск', 'Mzensk', WIKI),
  },
  {
    id: 'maloyaroslavets',
    name: { 'zh-TW': '小雅羅斯拉韋茨', en: 'Maloyaroslavets' },
    location: { lon: 36.467, lat: 55 },
    rank: 2,
    period: place(
      inRussia(MOSCOW),
      'Малоярославец',
      undefined,
      since1944(KALUGA_TODAY, MOSCOW, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'volokolamsk',
    name: { 'zh-TW': '沃洛科拉姆斯克', en: 'Volokolamsk' },
    location: { lon: 35.95, lat: 56.033 },
    rank: 2,
    period: place(inRussia(MOSCOW), 'Волоколамск', undefined, INFERRED),
  },
  {
    id: 'sukhinichi',
    name: { 'zh-TW': '蘇希尼奇', en: 'Sukhinichi' },
    location: { lon: 35.35, lat: 54.1 },
    rank: 2,
    period: place(
      inRussia(SMOLENSK),
      'Сухиничи',
      undefined,
      since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'karachev',
    name: { 'zh-TW': '卡拉切夫', en: 'Karachev' },
    location: { lon: 34.983, lat: 53.117 },
    rank: 2,
    period: place(
      inRussia(ORYOL),
      'Карачев',
      'Karatschew',
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'trubchevsk',
    name: { 'zh-TW': '特魯布切夫斯克', en: 'Trubchevsk' },
    location: { lon: 33.767, lat: 52.583 },
    rank: 2,
    period: place(
      inRussia(ORYOL),
      'Трубчевск',
      undefined,
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'sevsk',
    name: { 'zh-TW': '謝夫斯克', en: 'Sevsk' },
    location: { lon: 34.494, lat: 52.15 },
    rank: 2,
    period: place(
      inRussia(ORYOL),
      'Севск',
      'Sjewsk',
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'hlukhiv',
    name: { 'zh-TW': '格盧霍夫', en: 'Hlukhiv' },
    location: { lon: 33.908, lat: 51.676 },
    rank: 2,
    period: place(inUkraine(SUMY), 'Глухов'),
  },
  {
    id: 'gomel',
    name: { 'zh-TW': '戈梅利', en: 'Gomel' },
    location: { lon: 31, lat: 52.442 },
    rank: 2,
    period: place(inBelarus(GOMEL), 'Гомель', undefined, WIKI),
  },
  {
    id: 'vitebsk',
    name: { 'zh-TW': '維捷布斯克', en: 'Vitebsk' },
    location: { lon: 30.167, lat: 55.183 },
    rank: 2,
    period: place(inBelarus(VITEBSK), 'Витебск', undefined, WIKI),
  },
  {
    id: 'mogilev',
    name: { 'zh-TW': '莫吉廖夫', en: 'Mogilev' },
    location: { lon: 30.35, lat: 53.917 },
    rank: 2,
    period: place(inBelarus(MOGILEV), 'Могилёв', undefined, WIKI),
  },
  {
    id: 'orsha',
    name: { 'zh-TW': '奧爾沙', en: 'Orsha' },
    location: { lon: 30.425, lat: 54.512 },
    rank: 2,
    period: place(inBelarus(VITEBSK), 'Орша', undefined, INFERRED),
  },
  {
    id: 'velikiye-luki',
    name: { 'zh-TW': '大盧基', en: 'Velikiye Luki' },
    location: { lon: 30.517, lat: 56.35 },
    rank: 2,
    period: place(inRussia(KALININ), 'Великие Луки', undefined, {
      'zh-TW': '今天屬普斯科夫州；1944 年 8 月才併入新成立的大盧基州。',
      en: 'Today it belongs to Pskov Oblast; in August 1944 it was only then merged into the newly formed Velikiye Luki Oblast.',
    }),
  },
  {
    id: 'yelnya',
    name: { 'zh-TW': '葉利尼亞', en: 'Yelnya' },
    location: { lon: 33.167, lat: 54.567 },
    rank: 2,
    period: place(inRussia(SMOLENSK), 'Ельня', undefined, INFERRED),
  },
  {
    id: 'bely',
    name: { 'zh-TW': '別雷', en: 'Bely' },
    location: { lon: 32.933, lat: 55.833 },
    rank: 2,
    period: place(inRussia(SMOLENSK), 'Белый', 'Belyj', {
      'zh-TW': '今天屬特維爾州；1944 年 8 月才劃入新成立的大盧基州。',
      en: 'Today it belongs to Tver Oblast; in August 1944 it was only then transferred to the newly formed Velikiye Luki Oblast.',
    }),
  },
  {
    id: 'sychyovka',
    name: { 'zh-TW': '瑟喬夫卡', en: 'Sychyovka' },
    location: { lon: 34.283, lat: 55.833 },
    rank: 2,
    period: place(inRussia(SMOLENSK), 'Сычёвка', undefined, INFERRED),
  },
  {
    id: 'medyn',
    name: { 'zh-TW': '梅登', en: 'Medyn' },
    location: { lon: 35.867, lat: 54.967 },
    rank: 2,
    period: place(
      inRussia(SMOLENSK),
      'Медынь',
      undefined,
      since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'serpukhov',
    name: { 'zh-TW': '謝爾普霍夫', en: 'Serpukhov' },
    location: { lon: 37.4, lat: 54.917 },
    rank: 2,
    period: place(inRussia(MOSCOW), 'Серпухов', undefined, INFERRED),
  },
  {
    id: 'klin',
    name: { 'zh-TW': '克林', en: 'Klin' },
    location: { lon: 36.712, lat: 56.334 },
    rank: 2,
    period: place(inRussia(MOSCOW), 'Клин', undefined, INFERRED),
  },
  {
    id: 'kirov',
    name: { 'zh-TW': '基洛夫', en: 'Kirov, Kaluga Oblast' },
    location: { lon: 34.3, lat: 54.083 },
    rank: 3,
    period: place(
      inRussia(SMOLENSK),
      'Киров',
      undefined,
      notes(
        {
          'zh-TW': '1936 年 1 月 19 日由 Песочня 改名基洛夫（Киров）。',
          en: 'Renamed Kirov on 19 January 1936; before that it was Pesochnya (Песочня).',
        },
        since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
      ),
    ),
  },
  {
    id: 'spas-demensk',
    name: { 'zh-TW': '斯帕斯—傑緬斯克', en: 'Spas-Demensk' },
    location: { lon: 34.019, lat: 54.41 },
    rank: 3,
    period: place(
      inRussia(SMOLENSK),
      'Спас-Деменск',
      'Spass Demensk',
      since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'mosalsk',
    name: { 'zh-TW': '莫薩利斯克', en: 'Mosalsk' },
    location: { lon: 34.983, lat: 54.483 },
    rank: 3,
    period: place(
      inRussia(SMOLENSK),
      'Мосальск',
      'Mossalsk',
      since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'borovsk',
    name: { 'zh-TW': '博羅夫斯克', en: 'Borovsk' },
    location: { lon: 36.483, lat: 55.2 },
    rank: 3,
    period: place(
      inRussia(MOSCOW),
      'Боровск',
      undefined,
      since1944(KALUGA_TODAY, MOSCOW, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'kholm-zhirkovsky',
    name: { 'zh-TW': '霍爾姆—日爾科夫斯基', en: 'Kholm-Zhirkovsky' },
    location: { lon: 33.467, lat: 55.517 },
    rank: 3,
    period: place(inRussia(SMOLENSK), 'Холм-Жирковский', undefined, INFERRED),
  },
  {
    id: 'dukhovshchina',
    name: { 'zh-TW': '杜霍夫希納', en: 'Dukhovshchina' },
    location: { lon: 32.417, lat: 55.2 },
    rank: 3,
    period: place(inRussia(SMOLENSK), 'Духовщина', undefined, INFERRED),
  },
  {
    id: 'yartsevo',
    name: { 'zh-TW': '亞爾采沃', en: 'Yartsevo' },
    location: { lon: 32.683, lat: 55.067 },
    rank: 3,
    period: place(inRussia(SMOLENSK), 'Ярцево', undefined, INFERRED),
  },
  {
    id: 'dorogobuzh',
    name: { 'zh-TW': '多羅戈布日', en: 'Dorogobuzh' },
    location: { lon: 33.308, lat: 54.92 },
    rank: 3,
    period: place(inRussia(SMOLENSK), 'Дорогобуж', undefined, WIKI),
  },
  {
    id: 'kromy',
    name: { 'zh-TW': '克羅梅', en: 'Kromy' },
    location: { lon: 35.767, lat: 52.69 },
    rank: 3,
    period: place(inRussia(ORYOL), 'Кромы', 'Kromy', WIKI),
  },
  {
    id: 'dmitrovsk',
    name: { 'zh-TW': '德米特羅夫斯克', en: 'Dmitrovsk' },
    location: { lon: 35.141, lat: 52.506 },
    rank: 3,
    period: place(
      inRussia(KURSK),
      'Дмитровск-Орловский',
      'Dmitrowsk-Orlowskij',
      notes(
        {
          'zh-TW': '1929 年起稱 Дмитровск-Орловский；2005 年復名 Дмитровск。',
          en: 'Called Dmitrovsk-Orlovsky (Дмитровск-Орловский) from 1929; the name Dmitrovsk was restored in 2005.',
        },
        {
          'zh-TW':
            '1941 年屬庫爾斯克州是推論，不確定：條目寫 1944 年這座城與另一座 Дмитр- 開頭的城才分屬不同州，由此推出；但奧廖爾州條目又寫 1937 年成立時自庫爾斯克州劃入 25 個區而沒有列名，所以也可能已屬奧廖爾州。',
          en: 'That it belonged to Kursk Oblast in 1941 is an inference and uncertain: the article says the two towns with names beginning Dmitr- ended up in different oblasts only in 1944; but the Oryol Oblast article says 25 districts were transferred to it from Kursk Oblast in 1937 without naming them, so the town may already have belonged to Oryol Oblast.',
        },
      ),
    ),
  },
  {
    id: 'dmitriev',
    name: { 'zh-TW': '德米特里耶夫', en: 'Dmitriev' },
    location: { lon: 35.076, lat: 52.129 },
    rank: 3,
    period: place(
      inRussia(KURSK),
      'Дмитриев-Льговский',
      'Dmitrijew-Logowskij',
      notes(
        {
          'zh-TW': '1929 年起稱 Дмитриев-Льговский；今名 Дмитриев。',
          en: 'Called Dmitriev-Lgovsky (Дмитриев-Льговский) from 1929; the present name is Dmitriev.',
        },
        INFERRED,
      ),
    ),
  },
  {
    id: 'zhizdra',
    name: { 'zh-TW': '日茲德拉', en: 'Zhizdra' },
    location: { lon: 34.736, lat: 53.75 },
    rank: 3,
    period: place(
      inRussia(ORYOL),
      'Жиздра',
      undefined,
      since1944(KALUGA_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'kozelsk',
    name: { 'zh-TW': '科澤利斯克', en: 'Kozelsk' },
    location: { lon: 35.783, lat: 54.033 },
    rank: 3,
    period: place(
      inRussia(SMOLENSK),
      'Козельск',
      undefined,
      since1944(KALUGA_TODAY, SMOLENSK, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'belyov',
    name: { 'zh-TW': '別廖夫', en: 'Belyov' },
    location: { lon: 36.133, lat: 53.8 },
    rank: 3,
    period: place(inRussia(TULA), 'Белёв'),
  },
  {
    id: 'staritsa',
    name: { 'zh-TW': '斯塔里察', en: 'Staritsa' },
    location: { lon: 34.933, lat: 56.517 },
    rank: 3,
    period: place(inRussia(KALININ), 'Старица', undefined, WIKI),
  },
  {
    id: 'zubtsov',
    name: { 'zh-TW': '祖布佐夫', en: 'Zubtsov' },
    location: { lon: 34.583, lat: 56.167 },
    rank: 3,
    period: place(inRussia(KALININ), 'Зубцов', 'Subzoff', WIKI),
  },
  {
    id: 'torzhok',
    name: { 'zh-TW': '托爾若克', en: 'Torzhok' },
    location: { lon: 34.967, lat: 57.033 },
    rank: 3,
    period: place(inRussia(KALININ), 'Торжок', undefined, WIKI),
  },
  {
    id: 'naro-fominsk',
    name: { 'zh-TW': '納羅—福明斯克', en: 'Naro-Fominsk' },
    location: { lon: 36.733, lat: 55.383 },
    rank: 3,
    period: place(
      inRussia(MOSCOW),
      'Наро-Фоминск',
      undefined,
      notes(
        {
          'zh-TW':
            '1941 年的正式寫法沒有查到（條目只寫 1926 年設市時名為 Нара-Фоминское），這裡放今名。',
          en: 'How the name was written officially in 1941 was not found (the article gives only Нара-Фоминское, the name when it became a town in 1926); the present name is shown.',
        },
        INFERRED,
      ),
    ),
  },
  {
    id: 'podolsk',
    name: { 'zh-TW': '波多利斯克', en: 'Podolsk' },
    location: { lon: 37.544, lat: 55.43 },
    rank: 3,
    period: place(inRussia(MOSCOW), 'Подольск', undefined, INFERRED),
  },
  {
    id: 'lgov',
    name: { 'zh-TW': '利戈夫', en: 'Lgov' },
    location: { lon: 35.267, lat: 51.667 },
    rank: 3,
    period: place(inRussia(KURSK), 'Льгов', undefined, INFERRED),
  },
  {
    id: 'rylsk',
    name: { 'zh-TW': '雷利斯克', en: 'Rylsk' },
    location: { lon: 34.683, lat: 51.567 },
    rank: 3,
    period: place(inRussia(KURSK), 'Рыльск', undefined, INFERRED),
  },
  {
    id: 'navlya',
    name: { 'zh-TW': '納夫利亞', en: 'Navlya' },
    location: { lon: 34.499, lat: 52.828 },
    rank: 3,
    period: place(
      inRussia(ORYOL),
      'Навля',
      undefined,
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'pochep',
    name: { 'zh-TW': '波切普', en: 'Pochep' },
    location: { lon: 33.45, lat: 52.933 },
    rank: 3,
    period: place(
      inRussia(ORYOL),
      'Почеп',
      undefined,
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'unecha',
    name: { 'zh-TW': '烏涅恰', en: 'Unecha' },
    location: { lon: 32.683, lat: 52.85 },
    rank: 3,
    period: place(
      inRussia(ORYOL),
      'Унеча',
      undefined,
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'novhorod-siverskyi',
    name: { 'zh-TW': '諾夫哥羅德—謝韋爾斯基', en: 'Novhorod-Siverskyi' },
    location: { lon: 33.267, lat: 51.983 },
    rank: 3,
    period: place(inUkraine(CHERNIHIV), 'Новгород-Северский', undefined, INFERRED),
  },
  {
    id: 'ostashkov',
    name: { 'zh-TW': '奧斯塔什科夫', en: 'Ostashkov' },
    location: { lon: 33.1, lat: 57.15 },
    rank: 3,
    period: place(inRussia(KALININ), 'Осташков', undefined, WIKI),
  },
  {
    id: 'lyudinovo',
    name: { 'zh-TW': '柳季諾沃', en: 'Lyudinovo' },
    location: { lon: 34.467, lat: 53.867 },
    rank: 3,
    period: place(
      inRussia(ORYOL),
      'Людиново',
      undefined,
      since1944(KALUGA_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'zhukovka',
    name: { 'zh-TW': '茹科夫卡', en: 'Zhukovka' },
    location: { lon: 33.733, lat: 53.533 },
    rank: 3,
    period: place(
      inRussia(ORYOL),
      'Жуковка',
      undefined,
      since1944(BRYANSK_TODAY, ORYOL, '7 月 5 日', '5 July'),
    ),
  },
  {
    id: 'detchino',
    name: { 'zh-TW': '傑特奇諾', en: 'Detchino' },
    location: { lon: 36.308, lat: 54.81 },
    rank: 3,
    period: place(
      inRussia(TULA),
      'Детчино',
      'Detschino',
      notes(since1944(KALUGA_TODAY, TULA, '7 月 5 日', '5 July'), {
        'zh-TW': '圖集的底圖把這個地名印在實際位置以東約 11 公里。',
        en: 'The atlas base map prints this name about 11 km east of the actual position.',
      }),
    ),
  },
];
