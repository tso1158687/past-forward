import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * The lines open in June 1944 that still have track to follow. When each opened and on what
 * evidence, how today's course was traced and which lines are not drawn, is recorded in
 * docs/research/normandy-railways.md. The `id` is the id of the line in
 * public/map/normandy-1944/railways.json.
 */
export const NORMANDY_RAILWAYS: readonly HistoricalRailway[] = [
  {
    id: 'paris-cherbourg',
    name: {
      'zh-TW': '巴黎—瑟堡鐵路（利雪—瑟堡段）',
      en: 'Paris–Cherbourg railway (Lisieux–Cherbourg section)',
    },
    openedBy: 1858,
    sourceIds: ['wiki-fr-mantes-cherbourg-line'],
  },
  {
    id: 'lison-folligny',
    name: {
      'zh-TW': '利宋—朗巴勒鐵路（利宋—福利尼段）',
      en: 'Lison–Lamballe railway (Lison–Folligny section)',
    },
    openedBy: 1879,
    sourceIds: ['wiki-fr-lison-lamballe-line'],
  },
  {
    id: 'paris-granville',
    name: {
      'zh-TW': '巴黎—格朗維爾鐵路（弗萊爾—格朗維爾段）',
      en: 'Paris–Granville railway (Flers–Granville section)',
    },
    openedBy: 1870,
    sourceIds: ['wiki-fr-paris-granville-line'],
  },
  {
    id: 'mezidon-argentan',
    name: {
      'zh-TW': '勒芒—梅濟東鐵路（梅濟東—阿讓唐段）',
      en: 'Le Mans–Mézidon railway (Mézidon–Argentan section)',
    },
    openedBy: 1859,
    sourceIds: ['wiki-fr-le-mans-mezidon-line'],
  },
  {
    id: 'lisieux-trouville',
    name: {
      'zh-TW': '利雪—特魯維爾-多維爾鐵路',
      en: 'Lisieux–Trouville-Deauville railway',
    },
    openedBy: 1863,
    sourceIds: ['wiki-fr-lisieux-trouville-line'],
  },
  {
    id: 'dives-trouville',
    name: {
      'zh-TW': '迪夫—特魯維爾-多維爾鐵路',
      en: 'Dives–Trouville-Deauville railway',
    },
    openedBy: 1884,
    sourceIds: ['wiki-fr-mezidon-trouville-line'],
  },
];
