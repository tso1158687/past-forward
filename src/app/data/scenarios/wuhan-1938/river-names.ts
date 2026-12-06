import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers that get a label, keyed by their name in
 * public/map/wuhan-1938/rivers.json. The Yuan, Xiang, Fuchun, Hudi and Ying are left unlabelled:
 * Natural Earth's names for them were not checked against a source, and most only touch the edge
 * of the map.
 */
export const WUHAN_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Yangtze: { 'zh-TW': '長江', en: 'Yangtze River' },
  Han: { 'zh-TW': '漢水', en: 'Han River' },
  Gan: { 'zh-TW': '贛江', en: 'Gan River' },
  Huai: { 'zh-TW': '淮河', en: 'Huai River' },
  Pi: { 'zh-TW': '淠河', en: 'Pi River' },
  Shi: { 'zh-TW': '史河', en: 'Shi River' },
  Huang: { 'zh-TW': '潢河', en: 'Huang River' },
};
