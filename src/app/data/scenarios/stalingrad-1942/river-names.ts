import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers that get a label, keyed by their name in
 * public/map/stalingrad-1942/rivers.json: Natural Earth's names, and the names given in
 * tools/map-chapters.mjs to the four small rivers added from OpenStreetMap. Only the rivers the
 * U.S. Army histories name, plus the Ilovlya beside the town of that name, are labelled; the rest
 * of the file's rivers have no name there. Recorded in docs/research/stalingrad-place-names.md.
 */
export const STALINGRAD_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Volga: { 'zh-TW': '伏爾加河', en: 'Volga River' },
  Don: { 'zh-TW': '頓河', en: 'Don River' },
  Donets: { 'zh-TW': '頓涅茨河', en: 'Donets River' },
  Chir: { 'zh-TW': '奇爾河', en: 'Chir River' },
  Sal: { 'zh-TW': '薩爾河', en: 'Sal River' },
  Khopr: { 'zh-TW': '霍皮奧爾河', en: 'Khoper River' },
  Ilovlya: { 'zh-TW': '伊洛夫利亞河', en: 'Ilovlya River' },
  Tsaritsa: { 'zh-TW': '察里察河', en: 'Tsaritsa River' },
  'Yesaulovsky Aksay': { 'zh-TW': '阿克賽河', en: 'Aksay River (Yesaulovsky Aksay)' },
  Myshkova: { 'zh-TW': '梅什科瓦河', en: 'Myshkova River' },
  Rossoshka: { 'zh-TW': '羅索什卡河', en: 'Rossoshka River' },
};
