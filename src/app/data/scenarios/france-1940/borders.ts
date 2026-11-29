import { HistoricalBorder } from '../../../core/history/scenario';

/**
 * The lines drawn for the chapter: the German frontier that was crossed on 10 May 1940, the
 * frontiers between the countries west of it, and the Maginot Line. What each line is, where its course comes from and
 * how it was checked is recorded in docs/research/france-borders.md. The `id` is the id of the
 * line in public/map/france-1940/borders.json.
 */
export const FRANCE_BORDERS: readonly HistoricalBorder[] = [
  {
    id: 'german-western-1940',
    name: { 'zh-TW': '德國西部邊界（1940 年 5 月）', en: 'Western border of Germany, May 1940' },
    kind: 'in-force',
  },
  {
    id: 'western-neighbours-1940',
    name: {
      'zh-TW': '荷、比、盧、法之間的國界',
      en: 'Borders between the Netherlands, Belgium, Luxembourg and France',
    },
    kind: 'in-force',
  },
  {
    id: 'maginot-line',
    name: { 'zh-TW': '馬其諾防線', en: 'Maginot Line' },
    kind: 'defence-line',
  },
];
