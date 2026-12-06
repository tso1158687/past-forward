import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers and canals that get a label, keyed by their name in
 * public/map/nanjing-1937/rivers.json. The unnamed waterways and the Hudi entry are left without a label.
 */
export const NANJING_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Yangtze: { 'zh-TW': '長江', en: 'Yangtze River' },
  Huangpu: { 'zh-TW': '黃浦江', en: 'Huangpu River' },
  'Grand Canal': { 'zh-TW': '運河', en: 'Grand Canal' },
  Qinhuai: { 'zh-TW': '秦淮河', en: 'Qinhuai River' },
};
