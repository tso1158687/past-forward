import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * The two trunk railways open in August 1937. When each opened and on what evidence, how today's
 * course was traced and which lines of 1937 are not drawn, is recorded in
 * docs/research/shanghai-railways.md. The `id` is the id of the line in
 * public/map/shanghai-1937/railways.json.
 */
export const SHANGHAI_RAILWAYS: readonly HistoricalRailway[] = [
  {
    id: 'jinghu',
    name: {
      'zh-TW': '京滬鐵路（原滬寧鐵路）',
      en: 'Nanking–Shanghai railway (formerly the Shanghai–Nanking railway)',
    },
    openedBy: 1908,
    sourceIds: ['wiki-zh-huning-railway'],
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
];
