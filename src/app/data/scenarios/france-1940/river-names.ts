import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers and canals that get a label, keyed by their name in
 * public/map/france-1940/rivers.json: the Natural Earth name, or the name given in
 * tools/map-chapters.mjs to a waterway added from OpenStreetMap.
 */
export const FRANCE_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Rhine: { 'zh-TW': '萊茵河', en: 'Rhine' },
  Maas: { 'zh-TW': '默茲河（馬士河）', en: 'Meuse (Maas)' },
  Schelde: { 'zh-TW': '斯海爾德河', en: 'Scheldt (Escaut)' },
  Seine: { 'zh-TW': '塞納河', en: 'Seine' },
  Marne: { 'zh-TW': '馬恩河', en: 'Marne' },
  Somme: { 'zh-TW': '索姆河', en: 'Somme' },
  Mosel: { 'zh-TW': '摩澤爾河', en: 'Moselle' },
  Aisne: { 'zh-TW': '埃納河', en: 'Aisne' },
  Oise: { 'zh-TW': '瓦茲河', en: 'Oise' },
  Sambre: { 'zh-TW': '桑布爾河', en: 'Sambre' },
  Dyle: { 'zh-TW': '代爾河', en: 'Dyle' },
  Lys: { 'zh-TW': '利斯河', en: 'Lys (Leie)' },
  Yser: { 'zh-TW': '伊瑟河', en: 'Yser' },
  'Albert Canal': { 'zh-TW': '艾伯特運河', en: 'Albert Canal' },
  Semois: { 'zh-TW': '瑟穆瓦河', en: 'Semois' },
  Aa: { 'zh-TW': '阿河', en: 'Aa' },
};
