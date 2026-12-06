import { HistoricalBorder } from '../../../core/history/scenario';

/**
 * The lines drawn for the chapter: the limits of the two foreign settlements inside Shanghai, in
 * force throughout the battle. No state border crosses this map, and the Chinese defence lines
 * west of the city are left out because no source read gives their course; both are explained in
 * docs/research/shanghai-borders.md. Each `id` is the id of the line in
 * public/map/shanghai-1937/borders.json.
 */
export const SHANGHAI_BORDERS: readonly HistoricalBorder[] = [
  {
    id: 'international-settlement',
    name: { 'zh-TW': '公共租界', en: 'International Settlement' },
    kind: 'in-force',
  },
  {
    id: 'french-concession',
    name: { 'zh-TW': '法租界', en: 'French Concession' },
    kind: 'in-force',
  },
];
