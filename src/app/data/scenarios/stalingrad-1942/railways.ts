import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * The four lines open in July 1942 that the fighting ran along. When each opened and on what
 * evidence, how today's course was traced and which lines are not drawn, is recorded in
 * docs/research/stalingrad-railways.md. The `id` is the id of the line in
 * public/map/stalingrad-1942/railways.json.
 */
export const STALINGRAD_RAILWAYS: readonly HistoricalRailway[] = [
  {
    id: 'stalingrad-likhaya',
    name: {
      'zh-TW': '史達林格勒—利哈亞鐵路',
      en: 'Stalingrad–Likhaya railway',
    },
    openedBy: 1900,
    sourceIds: ['wiki-ru-southeastern-railways'],
  },
  {
    id: 'stalingrad-povorino',
    name: {
      'zh-TW': '史達林格勒—波沃里諾鐵路',
      en: 'Stalingrad–Povorino railway',
    },
    openedBy: 1871,
    sourceIds: ['wiki-ru-gryazi-tsaritsyn-railway'],
  },
  {
    id: 'stalingrad-tikhoretskaya',
    name: {
      'zh-TW': '史達林格勒—季霍列茨卡亞鐵路',
      en: 'Stalingrad–Tikhoretskaya railway',
    },
    openedBy: 1899,
    sourceIds: ['wiki-ru-tsaritsyn-tikhoretskaya-railway'],
  },
  {
    id: 'rossosh-likhaya',
    name: {
      'zh-TW': '沃羅涅日—羅斯托夫鐵路（羅索什—利哈亞段）',
      en: 'Voronezh–Rostov railway (Rossosh–Likhaya section)',
    },
    openedBy: 1871,
    sourceIds: ['wiki-ru-voronezh-rostov-railway'],
  },
];
