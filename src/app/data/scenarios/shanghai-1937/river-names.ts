import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers and canals that get a label, keyed by their name in
 * public/map/shanghai-1937/rivers.json: the name given in tools/map-chapters.mjs to a waterway
 * added from OpenStreetMap. Natural Earth draws the Yangtze here without a name.
 */
export const SHANGHAI_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Huangpu: { 'zh-TW': '黃浦江', en: 'Huangpu River' },
  'Suzhou Creek': { 'zh-TW': '蘇州河（吳淞江）', en: 'Suzhou Creek (Wusong River)' },
  Wenzaobang: { 'zh-TW': '蘊藻浜', en: 'Wenzaobang Creek' },
  'Grand Canal': { 'zh-TW': '運河', en: 'Grand Canal' },
};
