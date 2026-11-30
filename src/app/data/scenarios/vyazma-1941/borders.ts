import { HistoricalBorder } from '../../../core/history/scenario';

/**
 * The one line drawn for the chapter. No state border crosses this map in October 1941; the line
 * is the forward edge of the Mozhaisk defence line, sketched through the five places the sources
 * name. What it rests on and why it stops where it does is recorded in
 * docs/research/vyazma-borders.md. The `id` is the id of the line in
 * public/map/vyazma-1941/borders.json.
 */
export const VYAZMA_BORDERS: readonly HistoricalBorder[] = [
  {
    id: 'mozhaisk-line',
    name: { 'zh-TW': '莫扎伊斯克防線（示意）', en: 'Mozhaisk defence line (sketch)' },
    kind: 'defence-line',
    // East of the line, north of Mozhaisk: west of it the name would cover Vyazma and Gzhatsk.
    namePlacement: { along: 0.15, side: 'east' },
  },
];
