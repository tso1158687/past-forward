import { LocalizedText } from '../../../core/i18n/localized-text';
import { City, NameInLanguage, PlaceInPeriod } from '../../map/city';

/**
 * Reference places for the map.
 *
 * Coordinates are present-day locations (Natural Earth 1:10m populated places where the city is
 * listed there; otherwise OpenStreetMap Nominatim, marked "OSM", or Wikidata, marked "WD") and
 * `name` is a common present-day form. `period` is researched history as of 10 May 1940: see
 * docs/research/france-place-names.md.
 */
const FRENCH = { lang: 'fr', language: { 'zh-TW': '法文', en: 'French' } } as const;
const DUTCH = { lang: 'nl', language: { 'zh-TW': '荷蘭文', en: 'Dutch' } } as const;
const GERMAN = { lang: 'de', language: { 'zh-TW': '德文', en: 'German' } } as const;
const ENGLISH = { lang: 'en', language: { 'zh-TW': '英文', en: 'English' } } as const;

const french = (name: string): NameInLanguage => ({ name, ...FRENCH });
const dutch = (name: string): NameInLanguage => ({ name, ...DUTCH });
const german = (name: string): NameInLanguage => ({ name, ...GERMAN });

/** Held by France, in the given département. */
const inFrance = (departmentZh: string, departmentEn: string): LocalizedText => ({
  'zh-TW': `法國，${departmentZh}省`,
  en: `France, département of ${departmentEn}`,
});
/** Held by Belgium, in the given province. */
const inBelgium = (provinceZh: string, provinceEn: string): LocalizedText => ({
  'zh-TW': `比利時，${provinceZh}省`,
  en: `Belgium, Province of ${provinceEn}`,
});
/** Held by the Netherlands, in the given province. */
const inNetherlands = (provinceZh: string, provinceEn: string): LocalizedText => ({
  'zh-TW': `荷蘭，${provinceZh}省`,
  en: `Netherlands, Province of ${provinceEn}`,
});
/** Held by Germany: the Prussian Rhine Province, in the given Regierungsbezirk. */
const inRhineProvince = (districtZh: string, districtEn: string): LocalizedText => ({
  'zh-TW': `德國（普魯士），萊茵省，${districtZh}行政區`,
  en: `Germany (Prussia), Rhine Province, ${districtEn} Government Region`,
});

const SEINE = inFrance('塞納', 'Seine');
const NORD = inFrance('北部', 'Nord');
const ARDENNES = inFrance('阿登', 'Ardennes');
const PAS_DE_CALAIS = inFrance('加來海峽', 'Pas-de-Calais');
const SOMME = inFrance('索姆', 'Somme');
const AISNE = inFrance('埃納', 'Aisne');
const BRABANT = inBelgium('布拉班特', 'Brabant');

const FLEMISH_REGION_NOTE: LocalizedText = {
  'zh-TW':
    '依 1932 年語言法，這個地區的行政機關使用荷語；荷語名稱的法令依據沒有找到，名稱依當地通行寫法。',
  en: 'Under the language law of 1932 the administration in this region used Dutch; no enactment fixing the Dutch spelling was found, so the name follows local usage.',
};

/** A French place whose 1940 name is the same as its present-day French name. */
const frenchPlace = (
  department: LocalizedText,
  name: string,
  note?: LocalizedText,
): PlaceInPeriod => ({
  heldBy: department,
  officialNames: [french(name)],
  note,
});
/** A place in the Dutch-speaking part of Belgium. */
const flemish = (province: LocalizedText, name: string): PlaceInPeriod => ({
  heldBy: province,
  officialNames: [dutch(name)],
  note: FLEMISH_REGION_NOTE,
});
/** A place in the French-speaking part of Belgium. */
const walloon = (province: LocalizedText, name: string, note?: LocalizedText): PlaceInPeriod => ({
  heldBy: province,
  officialNames: [french(name)],
  note,
});
/** A Dutch place whose 1940 name is the same as its present-day Dutch name. */
const dutchPlace = (
  province: LocalizedText,
  name: string,
  note?: LocalizedText,
): PlaceInPeriod => ({
  heldBy: province,
  officialNames: [dutch(name)],
  note,
});
/** A place in the German Rhine Province; the name is as the Reich statistical yearbook prints it. */
const rhenish = (
  districtZh: string,
  districtEn: string,
  name: string,
  note?: LocalizedText,
): PlaceInPeriod => ({
  heldBy: inRhineProvince(districtZh, districtEn),
  officialNames: [german(name)],
  note,
});

const HAINAUT = inBelgium('埃諾', 'Hainaut');
const LIEGE = inBelgium('列日', 'Liège');
const NAMUR = inBelgium('那慕爾', 'Namur');
const ANTWERP = inBelgium('安特衛普', 'Antwerp');
const EAST_FLANDERS = inBelgium('東法蘭德斯', 'East Flanders');
const WEST_FLANDERS = inBelgium('西法蘭德斯', 'West Flanders');
const SOUTH_HOLLAND = inNetherlands('南荷蘭', 'South Holland');

export const FRANCE_CITIES: readonly City[] = [
  // Rank 1
  {
    id: 'paris',
    name: { 'zh-TW': '巴黎', en: 'Paris' },
    location: { lon: 2.353, lat: 48.858 },
    rank: 1,
    period: frenchPlace(SEINE, 'Paris', {
      'zh-TW': '塞納省 1964 年撤銷，今日的巴黎是自成一個省。',
      en: 'The département of the Seine was abolished in 1964; Paris is now a département of its own.',
    }),
  },
  {
    id: 'brussels',
    name: { 'zh-TW': '布魯塞爾', en: 'Brussels' },
    location: { lon: 4.331, lat: 50.835 },
    rank: 1,
    period: {
      heldBy: BRABANT,
      officialNames: [french('Bruxelles'), dutch('Brussel')],
      note: {
        'zh-TW':
          '1932 年語言法把布魯塞爾劃在雙語的布魯塞爾都會區，公告須用兩種國語寫。法令只規定語言；法文與荷文兩個寫法是依這項規定與當時通行用法列出。',
        en: 'The language law of 1932 placed Brussels in the bilingual Brussels agglomeration, whose public notices had to be written in both national languages. The law fixes the language, not the spelling; the two names follow that rule and the usage of the time.',
      },
    },
  },
  {
    id: 'amsterdam',
    name: { 'zh-TW': '阿姆斯特丹', en: 'Amsterdam' },
    location: { lon: 4.915, lat: 52.352 },
    rank: 1,
    period: dutchPlace(inNetherlands('北荷蘭', 'North Holland'), 'Amsterdam'),
  },
  {
    id: 'cologne',
    name: { 'zh-TW': '科隆', en: 'Cologne' },
    location: { lon: 6.948, lat: 50.932 },
    rank: 1,
    period: rhenish('科隆', 'Cologne', 'Köln'),
  },
  {
    id: 'rotterdam',
    name: { 'zh-TW': '鹿特丹', en: 'Rotterdam' },
    location: { lon: 4.478, lat: 51.922 },
    rank: 1,
    period: dutchPlace(SOUTH_HOLLAND, 'Rotterdam'),
  },
  {
    id: 'antwerp',
    name: { 'zh-TW': '安特衛普', en: 'Antwerp' },
    location: { lon: 4.413, lat: 51.222 },
    rank: 1,
    period: flemish(ANTWERP, 'Antwerpen'),
  },
  {
    id: 'lille',
    name: { 'zh-TW': '里爾', en: 'Lille' },
    location: { lon: 3.078, lat: 50.652 },
    rank: 1,
    period: frenchPlace(NORD, 'Lille'),
  },

  // Rank 2
  {
    id: 'the-hague',
    name: { 'zh-TW': '海牙', en: 'The Hague' },
    location: { lon: 4.27, lat: 52.08 },
    rank: 2,
    period: dutchPlace(SOUTH_HOLLAND, "'s-Gravenhage", {
      'zh-TW':
        "「Den Haag」是市府 1990 年中才開始在一般場合使用的名稱，法定名稱一直是 's-Gravenhage。此說只有維基百科。",
      en: "Den Haag is the name the municipality began to use for general purposes in mid-1990; the legal name has always been 's-Gravenhage. Wikipedia only.",
    }),
  },
  {
    id: 'liege',
    name: { 'zh-TW': '列日', en: 'Liège' },
    location: { lon: 5.58, lat: 50.63 },
    rank: 2,
    period: walloon(LIEGE, 'Liége', {
      'zh-TW':
        '當時的拼法帶尖音符（Liége）；市議會 1946 年 6 月 3 日決議改成 Liège，攝政王令 1946 年 9 月 17 日核准。',
      en: 'The spelling of the time had an acute accent (Liége); the city council resolved on 3 June 1946 to write Liège, approved by regent’s order of 17 September 1946.',
    }),
  },
  {
    id: 'namur',
    name: { 'zh-TW': '那慕爾', en: 'Namur' },
    location: { lon: 4.87, lat: 50.47 },
    rank: 2,
    period: walloon(NAMUR, 'Namur'),
  },
  {
    id: 'sedan',
    name: { 'zh-TW': '色當', en: 'Sedan' },
    location: { lon: 4.943, lat: 49.703 },
    rank: 2,
    period: frenchPlace(ARDENNES, 'Sedan'),
  },
  {
    id: 'dunkirk',
    name: { 'zh-TW': '敦克爾克', en: 'Dunkirk' },
    location: { lon: 2.377, lat: 51.035 },
    rank: 2,
    period: frenchPlace(NORD, 'Dunkerque', {
      'zh-TW': 'Dunkirk 是英文寫法；法國當時的名稱是 Dunkerque。',
      en: 'Dunkirk is the English spelling; the French name of the time was Dunkerque.',
    }),
  },
  {
    id: 'calais',
    name: { 'zh-TW': '加來', en: 'Calais' },
    location: { lon: 1.833, lat: 50.95 },
    rank: 2,
    period: frenchPlace(PAS_DE_CALAIS, 'Calais'),
  },
  {
    id: 'arras',
    name: { 'zh-TW': '阿拉斯', en: 'Arras' },
    location: { lon: 2.783, lat: 50.283 },
    rank: 2,
    period: frenchPlace(PAS_DE_CALAIS, 'Arras'),
  },
  {
    id: 'amiens',
    name: { 'zh-TW': '亞眠', en: 'Amiens' },
    location: { lon: 2.3, lat: 49.9 },
    rank: 2,
    period: frenchPlace(SOMME, 'Amiens'),
  },
  {
    id: 'reims',
    name: { 'zh-TW': '漢斯', en: 'Reims' },
    location: { lon: 4.03, lat: 49.25 },
    rank: 2,
    period: frenchPlace(inFrance('馬恩', 'Marne'), 'Reims'),
  },
  {
    id: 'luxembourg',
    name: { 'zh-TW': '盧森堡', en: 'Luxembourg' },
    location: { lon: 6.13, lat: 49.612 },
    rank: 2,
    period: {
      heldBy: {
        'zh-TW': '盧森堡大公國',
        en: 'Grand Duchy of Luxembourg',
      },
      officialNames: [french('Luxembourg'), german('Luxemburg')],
      note: {
        'zh-TW':
          '當時法文與德文都可用於行政（1984 年法第 5 條廢止的 1830、1832、1834 年命令規定如此，盧森堡語當時沒有官方地位）。城名在法令上的寫法沒有找到，兩個寫法是依當時的行政語言列出。',
        en: 'French and German were both usable in administration (as the decrees of 1830, 1832 and 1834, repealed by article 5 of the 1984 law, provided; Luxembourgish had no official status). The enactment fixing the city’s name was not found; the two spellings follow the administrative languages of the time.',
      },
    },
  },
  {
    id: 'aachen',
    name: { 'zh-TW': '亞琛', en: 'Aachen' },
    location: { lon: 6.084, lat: 50.776 },
    rank: 2,
    period: rhenish('亞琛', 'Aachen', 'Aachen'),
  },
  {
    id: 'koblenz',
    name: { 'zh-TW': '科布倫茲', en: 'Koblenz' },
    location: { lon: 7.6, lat: 50.35 },
    rank: 2,
    period: rhenish('科布倫茲', 'Koblenz', 'Koblenz', {
      'zh-TW': '1926 年以前拼作 Coblenz（維基百科）。',
      en: 'Spelled Coblenz until 1926 (Wikipedia).',
    }),
  },
  {
    id: 'metz',
    name: { 'zh-TW': '梅斯', en: 'Metz' },
    location: { lon: 6.18, lat: 49.12 },
    rank: 2,
    period: frenchPlace(inFrance('摩澤爾', 'Moselle'), 'Metz'),
  },
  {
    id: 'dover',
    name: { 'zh-TW': '多佛', en: 'Dover' },
    location: { lon: 1.3, lat: 51.134 },
    rank: 2,
    period: {
      heldBy: { 'zh-TW': '英國，肯特郡', en: 'United Kingdom, Kent' },
      officialNames: [{ name: 'Dover', ...ENGLISH }],
    },
  },
  {
    id: 'maastricht',
    name: { 'zh-TW': '馬斯垂克', en: 'Maastricht' },
    location: { lon: 5.677, lat: 50.853 },
    rank: 2,
    period: dutchPlace(inNetherlands('林堡', 'Limburg'), 'Maastricht'),
  },
  {
    id: 'ghent',
    name: { 'zh-TW': '根特', en: 'Ghent' },
    location: { lon: 3.725, lat: 51.054 },
    rank: 2,
    period: flemish(EAST_FLANDERS, 'Gent'),
  },
  {
    id: 'utrecht',
    name: { 'zh-TW': '烏特勒支', en: 'Utrecht' },
    location: { lon: 5.12, lat: 52.1 },
    rank: 2,
    period: dutchPlace(inNetherlands('烏特勒支', 'Utrecht'), 'Utrecht'),
  },
  {
    id: 'dusseldorf',
    name: { 'zh-TW': '杜塞道夫', en: 'Düsseldorf' },
    location: { lon: 6.78, lat: 51.22 },
    rank: 2,
    period: rhenish('杜塞道夫', 'Düsseldorf', 'Düsseldorf'),
  },
  {
    id: 'trier',
    name: { 'zh-TW': '特里爾', en: 'Trier' },
    location: { lon: 6.639, lat: 49.756 },
    rank: 2,
    // WD
    period: rhenish('特里爾', 'Trier', 'Trier'),
  },
  {
    id: 'abbeville',
    name: { 'zh-TW': '阿布維爾', en: 'Abbeville' },
    location: { lon: 1.835, lat: 50.105 },
    rank: 2,
    // WD
    period: frenchPlace(SOMME, 'Abbeville'),
  },

  // Rank 3
  {
    id: 'dinant',
    name: { 'zh-TW': '迪南', en: 'Dinant' },
    location: { lon: 4.914, lat: 50.256 },
    rank: 3,
    // WD
    period: walloon(NAMUR, 'Dinant'),
  },
  {
    id: 'montcornet',
    name: { 'zh-TW': '蒙科爾內', en: 'Montcornet' },
    location: { lon: 4.017, lat: 49.696 },
    rank: 3,
    // WD
    period: frenchPlace(AISNE, 'Montcornet', {
      'zh-TW': '指埃納省的蒙科爾內；阿登省另有同名的舊市鎮，不是這一個。',
      en: 'The Montcornet in the Aisne; there is a former commune of the same name in the Ardennes, which is not this one.',
    }),
  },
  {
    id: 'montherme',
    name: { 'zh-TW': '蒙泰梅', en: 'Monthermé' },
    location: { lon: 4.731, lat: 49.886 },
    rank: 3,
    // WD
    period: frenchPlace(ARDENNES, 'Monthermé'),
  },
  {
    id: 'boulogne',
    name: { 'zh-TW': '布洛涅', en: 'Boulogne-sur-Mer' },
    location: { lon: 1.614, lat: 50.726 },
    rank: 3,
    // WD
    period: frenchPlace(PAS_DE_CALAIS, 'Boulogne-sur-Mer'),
  },
  {
    id: 'saint-quentin',
    name: { 'zh-TW': '聖康坦', en: 'Saint-Quentin' },
    location: { lon: 3.286, lat: 49.848 },
    rank: 3,
    // WD
    period: frenchPlace(AISNE, 'Saint-Quentin'),
  },
  {
    id: 'cambrai',
    name: { 'zh-TW': '康布雷', en: 'Cambrai' },
    location: { lon: 3.235, lat: 50.176 },
    rank: 3,
    // WD
    period: frenchPlace(NORD, 'Cambrai'),
  },
  {
    id: 'bastogne',
    name: { 'zh-TW': '巴斯托涅', en: 'Bastogne' },
    location: { lon: 5.72, lat: 50.004 },
    rank: 3,
    // WD
    period: walloon(inBelgium('盧森堡', 'Luxembourg'), 'Bastogne'),
  },
  {
    id: 'charleroi',
    name: { 'zh-TW': '沙勒羅瓦', en: 'Charleroi' },
    location: { lon: 4.45, lat: 50.42 },
    rank: 3,
    period: walloon(HAINAUT, 'Charleroi'),
  },
  {
    id: 'leuven',
    name: { 'zh-TW': '魯汶', en: 'Leuven' },
    location: { lon: 4.704, lat: 50.877 },
    rank: 3,
    // WD
    period: flemish(BRABANT, 'Leuven'),
  },
  {
    id: 'gembloux',
    name: { 'zh-TW': '讓布盧', en: 'Gembloux' },
    location: { lon: 4.692, lat: 50.559 },
    rank: 3,
    // WD
    period: walloon(NAMUR, 'Gembloux'),
  },
  {
    id: 'hannut',
    name: { 'zh-TW': '阿尼', en: 'Hannut' },
    location: { lon: 5.078, lat: 50.672 },
    rank: 3,
    // WD
    period: walloon(LIEGE, 'Hannut'),
  },
  {
    id: 'breda',
    name: { 'zh-TW': '布雷達', en: 'Breda' },
    location: { lon: 4.776, lat: 51.589 },
    rank: 3,
    // WD
    period: dutchPlace(inNetherlands('北布拉班特', 'North Brabant'), 'Breda'),
  },
  {
    id: 'verdun',
    name: { 'zh-TW': '凡爾登', en: 'Verdun' },
    location: { lon: 5.383, lat: 49.16 },
    rank: 3,
    // WD
    period: frenchPlace(inFrance('默茲', 'Meuse'), 'Verdun'),
  },
  {
    id: 'charleville-mezieres',
    name: { 'zh-TW': '沙勒維爾-梅濟耶爾', en: 'Charleville-Mézières' },
    location: { lon: 4.719, lat: 49.76 },
    rank: 3,
    // WD
    period: {
      heldBy: ARDENNES,
      officialNames: [french('Charleville'), french('Mézières')],
      note: {
        'zh-TW':
          '當時是兩個各自獨立的市鎮；1966 年 10 月 1 日才與蒙西聖皮耶、埃蒂翁、莫雍合併成 Charleville-Mézières。',
        en: 'At the time two separate towns; only on 1 October 1966 were they merged, with Montcy-Saint-Pierre, Étion and Mohon, into Charleville-Mézières.',
      },
    },
  },
  {
    id: 'peronne',
    name: { 'zh-TW': '佩羅訥', en: 'Péronne' },
    location: { lon: 2.933, lat: 49.929 },
    rank: 3,
    // WD
    period: frenchPlace(SOMME, 'Péronne'),
  },
  {
    id: 'ostend',
    name: { 'zh-TW': '奧斯滕德', en: 'Ostend' },
    location: { lon: 2.919, lat: 51.226 },
    rank: 3,
    // WD
    period: flemish(WEST_FLANDERS, 'Oostende'),
  },
  {
    id: 'ypres',
    name: { 'zh-TW': '伊珀爾', en: 'Ypres' },
    location: { lon: 2.885, lat: 50.851 },
    rank: 3,
    // WD
    period: flemish(WEST_FLANDERS, 'Ieper'),
  },
  {
    id: 'mons',
    name: { 'zh-TW': '蒙斯', en: 'Mons' },
    location: { lon: 3.939, lat: 50.446 },
    rank: 3,
    period: walloon(HAINAUT, 'Mons'),
  },
  {
    id: 'laon',
    name: { 'zh-TW': '拉昂', en: 'Laon' },
    location: { lon: 3.621, lat: 49.564 },
    rank: 3,
    // WD
    period: frenchPlace(AISNE, 'Laon'),
  },
  {
    id: 'bruges',
    name: { 'zh-TW': '布魯日', en: 'Bruges' },
    location: { lon: 3.23, lat: 51.22 },
    rank: 3,
    period: flemish(WEST_FLANDERS, 'Brugge'),
  },
  {
    id: 'nieuwpoort',
    name: { 'zh-TW': '尼烏波特', en: 'Nieuwpoort' },
    location: { lon: 2.751, lat: 51.129 },
    rank: 3,
    // WD
    period: flemish(WEST_FLANDERS, 'Nieuwpoort'),
  },
  {
    id: 'saint-omer',
    name: { 'zh-TW': '聖奧梅爾', en: 'Saint-Omer' },
    location: { lon: 2.261, lat: 50.748 },
    rank: 3,
    // WD
    period: frenchPlace(PAS_DE_CALAIS, 'Saint-Omer'),
  },
  {
    id: 'arnhem',
    name: { 'zh-TW': '安恆', en: 'Arnhem' },
    location: { lon: 5.923, lat: 51.988 },
    rank: 3,
    period: dutchPlace(inNetherlands('海爾德蘭', 'Gelderland'), 'Arnhem'),
  },
  {
    id: 'groningen',
    name: { 'zh-TW': '格羅寧根', en: 'Groningen' },
    location: { lon: 6.58, lat: 53.22 },
    rank: 3,
    period: dutchPlace(inNetherlands('格羅寧根', 'Groningen'), 'Groningen'),
  },
  {
    id: 'saarbrucken',
    name: { 'zh-TW': '薩爾布呂肯', en: 'Saarbrücken' },
    location: { lon: 6.97, lat: 49.25 },
    rank: 3,
    period: {
      heldBy: {
        'zh-TW': '德國，薩爾蘭（Saarland，納粹黨的薩爾普法爾茨區）',
        en: 'Germany, Saarland (Nazi Party Gau Saarpfalz)',
      },
      officialNames: [german('Saarbrücken')],
      note: {
        'zh-TW':
          '1935 年薩爾區歸還德國後，帝國統計年鑑把「薩爾蘭」列為獨立的一級單位，不屬萊茵省；納粹黨的區名到 1940 年 12 月才由 Saarpfalz 改為 Westmark。',
        en: 'After the Saar returned to Germany in 1935 the Reich statistical yearbook lists the Saarland as a unit of its own, not part of the Rhine Province; the Party Gau was renamed from Saarpfalz to Westmark only in December 1940.',
      },
    },
  },
];
