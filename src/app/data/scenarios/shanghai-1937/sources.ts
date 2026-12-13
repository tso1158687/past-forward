import { HistoricalSource } from '../../../core/history/historical-event';

/**
 * Every source the chapter refers to. What each was used for, which passages were checked and how
 * far each can be trusted is recorded in the shanghai-*.md documents of docs/research/.
 *
 * The Japanese army records are held by the National Institute for Defense Studies, Tokyo, and
 * published as page images by the Japan Center for Asian Historical Records (JACAR); they were read
 * from those images, not from a printed edition.
 */
export const SHANGHAI_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'frus-1937-v3',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1937, vol. III, The Far East, Washington: Government Printing Office, 1954; telegrams of Consul General Gauss at Shanghai, Ambassador Johnson at Nanking and Ambassador Grew at Tokyo, August–November 1937.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1937v03',
  },
  {
    id: 'frus-1937-v4',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1937, vol. IV, The Far East, Washington: Government Printing Office, 1954; telegrams on the protection of American lives at Shanghai and on the Brussels conference.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1937v04',
  },
  {
    id: 'jacar-china-incident-history',
    citation:
      '「支那事変概史 昭和12年 第6篇 第4章 中支方面地上作戦の概要」, 防衛省防衛研究所 所蔵, アジア歴史資料センター (JACAR) Ref. C11110470200.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11110470200',
  },
  {
    id: 'jacar-central-china-operations',
    citation:
      '「中支方面地上作戦経過の概要 昭和12年11月上旬～13年2月18日」, 防衛省防衛研究所 所蔵, JACAR Ref. C11111920500.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111920500',
  },
  {
    id: 'jacar-9th-division',
    citation:
      '第九師団参謀部「第九師団作戦経過の概要（上海附近の戦闘より南京攻略に至る）」昭和13年1月, with its attached situation maps, 防衛省防衛研究所 所蔵, JACAR Ref. C11111967100.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111967100',
  },
  {
    id: 'jacar-10th-army-map',
    citation:
      '第十軍司令部「第10軍作戦経過一覧図」1:250,000, 昭和12年11月5日～12月27日, 防衛省防衛研究所 所蔵, JACAR Ref. C11111739700.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111739700',
  },
  {
    id: 'jacar-6th-infantry-maps',
    citation:
      '歩兵第六聯隊「呉淞附近歩兵第六聯隊上陸戦闘経過要図 自昭和12年8月23日至8月30日」, 防衛省防衛研究所 所蔵, JACAR Ref. C11112002200.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11112002200',
  },
  {
    id: 'jm-166',
    citation:
      'Japanese Monograph No. 166, China Incident Naval Air Operations (July–November 1937), prepared by the Second Demobilization Bureau and translated for the Office of the Chief of Military History, U.S. Army, 1951.',
    kind: 'official-history',
    url: 'http://www.ibiblio.org/hyperwar/Japan/Monos/pdfs/JM-166_China-NavalAirOps1937/JM-166.html',
  },
  {
    id: 'jm-179',
    citation:
      'Japanese Monograph No. 179, Central China Area Operations Record (1937–1941), prepared by former officers of the Japanese Army for Headquarters, U.S. Army Forces Far East, and distributed by the Office of the Chief of Military History.',
    kind: 'official-history',
    url: 'http://ibiblio.org/hyperwar/Japan/Monos/pdfs/JM-179/JM-179.pdf',
  },
  {
    id: 'hold-high-the-torch',
    citation:
      'Kenneth W. Condit and Edwin T. Turnbladh, Hold High the Torch: A History of the 4th Marines, Washington: Historical Branch, G-3 Division, Headquarters, U.S. Marine Corps, 1960, chapter on Shanghai in 1937.',
    kind: 'official-history',
    url: 'https://archive.org/details/holdhightorchhis00unit',
  },
  {
    id: 'china-year-book-1939',
    citation:
      'H. G. W. Woodhead (ed.), The China Year Book 1939, Shanghai: The North-China Daily News & Herald, 1939.',
    kind: 'reference',
    url: 'https://archive.org/details/china-year-book-1939',
  },
  {
    id: 'shenbao',
    citation: '《申報》，上海，1937 年 8 月 10 日至 11 月 15 日各日，依維基文庫的逐日轉錄。',
    kind: 'secondary',
    url: 'https://zh.wikisource.org/wiki/申報/1937',
  },
  {
    id: 'self-defence-declaration',
    citation: '國民政府《自衛抗戰聲明書》，1937 年 8 月 14 日，依維基文庫的轉錄。',
    kind: 'primary',
    url: 'https://zh.wikisource.org/wiki/自衛抗戰聲明書',
  },
  {
    id: 'whitney-thesis',
    citation:
      'Matthew D. Whitney, “A Military Analysis of the Battle of Shanghai, 13 August–8 November 1937”, M.A. thesis, Cornell University, 2000 (Defense Technical Information Center, ADA378228).',
    kind: 'scholarly',
    url: 'https://archive.org/details/DTIC_ADA378228',
  },
  {
    id: 'drnh-catalogue',
    citation:
      '國史館，檔案史料文物查詢系統：《蔣中正總統文物》（特交文電的「八年血債」「盧溝禦侮」「領袖指示補編」各冊，典藏號 002-…）與《陳誠副總統文物》（《淞滬戰役戰況副電集》《淞滬戰役陣中日記》《淞滬戰役敵我軍隊配備情形》，典藏號 008-…）1937 年 8 月至 11 月各件的目錄「內容描述」；2026 年 12 月以訪客身分讀取。讀的是館方編目人員替每一件寫的摘要，不是電報或日記本身。依國史館「政府網站資料開放宣告」利用。',
    kind: 'reference',
    url: 'https://ahonline.drnh.gov.tw/index.php?act=Archive',
  },
  {
    id: 'wiki-zh-huning-railway',
    citation: '維基百科（中文），〈滬寧鐵路〉。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/沪宁铁路',
  },
  {
    id: 'wiki-zh-huhang-railway',
    citation: '維基百科（中文），〈滬杭鐵路〉。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/沪杭铁路',
  },
  {
    id: 'openhistoricalmap-settlements',
    citation:
      'OpenHistoricalMap, relations 2661237 (Shanghai International Settlement) and 2661233 (Shanghai French Concession), data as of 5 December 2026.',
    kind: 'reference',
    url: 'https://www.openhistoricalmap.org/relation/2661237',
  },
];
