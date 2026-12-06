import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * The two trunk lines open in June 1938. When each opened and on what evidence, how today's course
 * was traced and which lines of 1938 are not drawn, is recorded in docs/research/wuhan-railways.md.
 * The `id` is the id of the line in public/map/wuhan-1938/railways.json.
 */
export const WUHAN_RAILWAYS: readonly HistoricalRailway[] = [
  {
    id: 'pinghan',
    name: {
      'zh-TW': '平漢鐵路',
      en: 'Peiping–Hankow railway',
    },
    openedBy: 1906,
    sourceIds: ['wiki-zh-pinghan-railway'],
  },
  {
    id: 'yuehan',
    name: {
      'zh-TW': '粵漢鐵路',
      en: 'Canton–Hankow railway',
    },
    openedBy: 1936,
    sourceIds: ['china-year-book-1939', 'wiki-zh-yuehan-railway'],
  },
];
