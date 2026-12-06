import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * The four lines open in November 1937. When each opened and on what evidence, how today's course
 * was traced and which lines of 1937 are not drawn, is recorded in docs/research/nanjing-railways.md.
 * The `id` is the id of the line in public/map/nanjing-1937/railways.json.
 */
export const NANJING_RAILWAYS: readonly HistoricalRailway[] = [
  {
    id: 'jinghu',
    name: {
      'zh-TW': '京滬鐵路（原滬寧鐵路）',
      en: 'Nanking–Shanghai railway (formerly the Shanghai–Nanking railway)',
    },
    openedBy: 1908,
    sourceIds: ['china-year-book-1939', 'wiki-zh-huning-railway'],
  },
  {
    id: 'hu-hang',
    name: {
      'zh-TW': '滬杭甬鐵路（上海—杭州段）',
      en: 'Shanghai–Hangchow–Ningpo railway (Shanghai–Hangchow section)',
    },
    openedBy: 1909,
    sourceIds: ['wiki-zh-huhang-railway'],
  },
  {
    id: 'jiangnan',
    name: {
      'zh-TW': '江南鐵路（南京—蕪湖—孫家埠）',
      en: 'Kiangnan railway (Nanking–Wuhu–Sunkiapu)',
    },
    openedBy: 1936,
    sourceIds: ['china-year-book-1939', 'wiki-zh-jiangnan-railway'],
  },
  {
    id: 'jinpu',
    name: {
      'zh-TW': '津浦鐵路（浦口以北）',
      en: 'Tientsin–Pukow railway (north from Pukow)',
    },
    openedBy: 1912,
    sourceIds: ['china-year-book-1939', 'wiki-zh-jinpu-railway'],
  },
];
