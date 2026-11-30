import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers that get a label, keyed by their name in
 * public/map/vyazma-1941/rivers.json: the Natural Earth name, or the name given in
 * tools/map-chapters.mjs to a waterway added from OpenStreetMap. Why each added waterway is on
 * the map is recorded in docs/research/vyazma-place-names.md.
 */
export const VYAZMA_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Volga: { 'zh-TW': '伏爾加河', en: 'Volga' },
  Dnieper: { 'zh-TW': '聶伯河', en: 'Dnieper' },
  'Zapadnaya Dvina': { 'zh-TW': '西德維納河', en: 'Western Dvina' },
  Desna: { 'zh-TW': '傑斯納河', en: 'Desna' },
  Oka: { 'zh-TW': '奧卡河', en: 'Oka' },
  Moskva: { 'zh-TW': '莫斯科河', en: 'Moskva' },
  Ugra: { 'zh-TW': '烏格拉河', en: 'Ugra' },
  Vazuza: { 'zh-TW': '瓦祖扎河', en: 'Vazuza' },
  Vyazma: { 'zh-TW': '維亞濟馬河', en: 'Vyazma' },
  Protva: { 'zh-TW': '普羅特瓦河', en: 'Protva' },
  Nara: { 'zh-TW': '納拉河', en: 'Nara' },
  Ruza: { 'zh-TW': '魯扎河', en: 'Ruza' },
  Lama: { 'zh-TW': '拉馬河', en: 'Lama' },
  Zusha: { 'zh-TW': '祖沙河', en: 'Zusha' },
  Upa: { 'zh-TW': '烏帕河', en: 'Upa' },
  Bolva: { 'zh-TW': '博爾瓦河', en: 'Bolva' },
  Zhizdra: { 'zh-TW': '日茲德拉河', en: 'Zhizdra' },
  Resseta: { 'zh-TW': '列謝塔河', en: 'Resseta' },
  Snopot: { 'zh-TW': '斯諾波季河', en: 'Snopot' },
  Sudost: { 'zh-TW': '蘇多斯季河', en: 'Sudost' },
  Seym: { 'zh-TW': '謝伊姆河', en: 'Seym' },
  Sozh: { 'zh-TW': '索日河', en: 'Sozh' },
  Iput: { 'zh-TW': '伊普季河', en: 'Iput' },
  Don: { 'zh-TW': '頓河', en: 'Don' },
};
