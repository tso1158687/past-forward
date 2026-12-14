import { LocalizedText } from '../../../core/i18n/localized-text';

/**
 * Display names for the rivers and canals that get a label, keyed by their name in
 * public/map/normandy-1944/rivers.json. The map places each label on its own course.
 */
export const NORMANDY_RIVER_NAMES: Readonly<Record<string, LocalizedText>> = {
  Orne: { 'zh-TW': '奧恩河', en: 'Orne' },
  'Canal de Caen à la Mer': { 'zh-TW': '卡昂運河', en: 'Caen Canal' },
  Dives: { 'zh-TW': '迪沃河', en: 'Dives' },
  Seulles: { 'zh-TW': '瑟勒河', en: 'Seulles' },
  Aure: { 'zh-TW': '奧爾河', en: 'Aure' },
  Vire: { 'zh-TW': '維爾河', en: 'Vire' },
  Taute: { 'zh-TW': '托特河', en: 'Taute' },
  Douve: { 'zh-TW': '杜沃河', en: 'Douve' },
  Merderet: { 'zh-TW': '梅德列河', en: 'Merderet' },
  Odon: { 'zh-TW': '奧東河', en: 'Odon' },
  Drôme: { 'zh-TW': '德羅姆河', en: 'Drôme' },
};
