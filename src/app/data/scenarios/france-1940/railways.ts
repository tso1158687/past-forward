import { HistoricalRailway } from '../../../core/history/scenario';

/**
 * Main railways open in May 1940. Which lines these are, when each opened and on what evidence,
 * and how today's course was traced, is recorded in docs/research/france-railways.md. The `id` is
 * the id of the line in public/map/france-1940/railways.json.
 */
export const FRANCE_RAILWAYS: readonly HistoricalRailway[] = [
  {
    id: 'paris-lille',
    name: { 'zh-TW': '巴黎—里爾鐵路（北方鐵路主幹）', en: 'Paris–Lille railway' },
    openedBy: 1846,
    sourceIds: ['wiki-fr-paris-lille'],
  },
  {
    id: 'paris-brussels',
    name: {
      'zh-TW': '巴黎—聖康坦—莫伯日—沙勒羅瓦—布魯塞爾鐵路',
      en: 'Paris–Saint-Quentin–Maubeuge–Charleroi–Brussels railway',
    },
    openedBy: 1874,
    sourceIds: [
      'wiki-fr-paris-lille-paris-brussels',
      'wiki-fr-creil-jeumont',
      'wiki-fr-ligne-130a',
      'wiki-fr-ligne-124',
    ],
  },
  {
    id: 'amiens-dunkerque-coast',
    name: {
      'zh-TW': '亞眠—阿布維爾—布洛涅—加來—敦克爾克沿海線',
      en: 'Amiens–Abbeville–Boulogne–Calais–Dunkirk coastal railway',
    },
    openedBy: 1889,
    sourceIds: [
      'wiki-fr-longueau-boulogne',
      'wiki-fr-boulogne-calais',
      'wiki-fr-coudekerque-fontinettes',
    ],
  },
  {
    id: 'lille-calais',
    name: {
      'zh-TW': '里爾—阿茲布魯克—聖奧梅爾—加來鐵路',
      en: 'Lille–Hazebrouck–Saint-Omer–Calais railway',
    },
    openedBy: 1889,
    sourceIds: ['wiki-fr-lille-fontinettes', 'wiki-fr-boulogne-calais-lille-calais'],
  },
  {
    id: 'brussels-amsterdam',
    name: {
      'zh-TW': '布魯塞爾—安特衛普—鹿特丹—海牙—阿姆斯特丹鐵路',
      en: 'Brussels–Antwerp–Rotterdam–The Hague–Amsterdam railway',
    },
    openedBy: 1877,
    sourceIds: [
      'wiki-fr-ligne-25',
      'wiki-nl-spoorlijn-12',
      'wiki-nl-breda-rotterdam',
      'wiki-nl-oude-lijn',
    ],
  },
  {
    id: 'brussels-cologne',
    name: {
      'zh-TW': '布魯塞爾—魯汶—列日—亞琛—科隆鐵路',
      en: 'Brussels–Leuven–Liège–Aachen–Cologne railway',
    },
    openedBy: 1867,
    sourceIds: [
      'wiki-fr-ligne-36',
      'wiki-fr-ligne-37',
      'wiki-de-koeln-aachen',
      'wiki-de-rheinische-eisenbahn',
    ],
  },
  {
    id: 'brussels-luxembourg',
    name: {
      'zh-TW': '布魯塞爾—那慕爾—阿爾隆—盧森堡鐵路',
      en: 'Brussels–Namur–Arlon–Luxembourg railway',
    },
    openedBy: 1859,
    sourceIds: ['wiki-fr-ligne-161', 'wiki-fr-ligne-162'],
  },
  {
    id: 'paris-sedan',
    name: { 'zh-TW': '巴黎—漢斯—沙勒維爾—色當鐵路', en: 'Paris–Reims–Charleville–Sedan railway' },
    openedBy: 1859,
    sourceIds: [
      'wiki-fr-paris-strasbourg',
      'wiki-fr-soissons-givet',
      'wiki-fr-mohon-thionville',
      'wiki-fr-epernay-reims',
    ],
  },
  {
    id: 'paris-nancy',
    name: {
      'zh-TW': '巴黎—夏隆—維特里—巴勒迪克—南錫鐵路（巴黎—斯特拉斯堡幹線）',
      en: 'Paris–Châlons–Bar-le-Duc–Nancy railway',
    },
    openedBy: 1852,
    sourceIds: ['wiki-fr-paris-strasbourg-paris-nancy'],
  },
  {
    id: 'rhine-left-bank',
    name: {
      'zh-TW': '萊茵河左岸鐵路（科隆—波昂—科布倫茲—賓根—美因茲）',
      en: 'Left Rhine railway (Cologne–Bonn–Koblenz–Bingen–Mainz)',
    },
    openedBy: 1859,
    sourceIds: ['wiki-de-linke-rheinstrecke'],
  },
  {
    id: 'amsterdam-emmerich',
    name: {
      'zh-TW': '阿姆斯特丹—烏特勒支—安恆—埃默里希鐵路（萊茵鐵路）',
      en: 'Amsterdam–Utrecht–Arnhem–Emmerich railway (Rhijnspoorweg)',
    },
    openedBy: 1856,
    sourceIds: ['wiki-nl-amsterdam-elten'],
  },
  {
    id: 'brussels-ostend',
    name: {
      'zh-TW': '布魯塞爾—根特—布魯日—奧斯滕德鐵路',
      en: 'Brussels–Ghent–Bruges–Ostend railway',
    },
    openedBy: 1856,
    sourceIds: ['wiki-fr-ligne-50', 'wiki-fr-ligne-50a'],
  },
];
