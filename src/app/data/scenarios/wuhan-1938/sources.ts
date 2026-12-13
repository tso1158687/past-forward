import { HistoricalSource } from '../../../core/history/historical-event';

/**
 * Every source the chapter refers to. What each was used for, which passages were checked and how
 * far each can be trusted is recorded in the wuhan-*.md documents of docs/research/.
 *
 * The Japanese army records are held by the National Institute for Defense Studies, Tokyo, and
 * published as page images by the Japan Center for Asian Historical Records (JACAR); they were read
 * from those images, not from a printed edition. No Chinese army record of the campaign was read
 * itself: the Chinese side is told from the government's handbook, a statement of Chiang Kai-shek
 * and what American diplomats were told, and the Chinese units are placed from the one-line
 * summaries that the catalogue of Academia Historica gives of the telegrams from the front.
 */
export const WUHAN_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'frus-1938-v3',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1938, vol. III, The Far East, Washington: Government Printing Office, 1954; telegrams of the embassy at Hankow and Chungking and of Consul General Josselyn at Hankow, June–November 1938.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1938v03',
  },
  {
    id: 'frus-1938-v4',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1938, vol. IV, The Far East, Washington: Government Printing Office, 1955; the papers on the U.S.S. Monocacy at Kiukiang and on the protection of American nationals along the Yangtze, July–October 1938.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1938v04',
  },
  {
    id: 'jacar-army-ministry-wuhan-outline',
    citation:
      '陸軍省「支那事変経過日誌 附録第一 武漢攻略戦経過の概要」昭和13年, 防衛省防衛研究所 所蔵, アジア歴史資料センター (JACAR) Ref. C11110671800.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11110671800',
  },
  {
    id: 'jacar-land-war-history-1938',
    citation: '「昭和13年度 支那事変陸戦概史」, 防衛省防衛研究所 所蔵, JACAR Ref. C13071348600.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C13071348600',
  },
  {
    id: 'jacar-2nd-army-outline',
    citation:
      '第二軍司令部「第二軍作戦経過概要（補遺）」昭和13年7月～11月, 防衛省防衛研究所 所蔵, JACAR Ref. C11111014700–C11111015100.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111014700',
  },
  {
    id: 'jacar-2nd-army-calendar',
    citation:
      '「武漢攻略戦第2軍行動目録」昭和13年7月～11月, 防衛省防衛研究所 所蔵, JACAR Ref. C11111015200.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111015200',
  },
  {
    id: 'jacar-2nd-army-maps',
    citation:
      '第二軍「武漢攻略戦ニ於ケル第二軍作戦経過概見図」「於漢口作戦京漢線方面追撃戦闘経過要図」「第二軍態勢要図」昭和13年12月, 防衛省防衛研究所 所蔵, JACAR Ref. C11111015300, C11111015400, C11111016000.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111015300',
  },
  {
    id: 'jacar-11th-army-outline',
    citation:
      '第十一軍「第十一軍作戦経過概要竝ニ所見 第一 武漢攻略戦」, 防衛省防衛研究所 所蔵, JACAR Ref. C11112057800.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11112057800',
  },
  {
    id: 'jacar-11th-army-report',
    citation:
      '呂集団（第十一軍）司令部「呂集団武漢攻略戦戦闘詳報」昭和13年7月15日～11月11日, 防衛省防衛研究所 所蔵, JACAR Ref. C11112073400, C11112073500.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11112073400',
  },
  {
    id: 'jacar-central-china-army-map',
    citation:
      '中支那派遣軍司令部「武漢攻略戦ニ於ケル中支那派遣軍作戦経過要図（6月中旬→11月初旬）」昭和13年12月, 防衛省防衛研究所 所蔵, JACAR Ref. C13031681200.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C13031681200',
  },
  {
    id: 'jm-179',
    citation:
      'Japanese Monograph No. 179, Central China Area Operations Record (1937–1941), prepared by former officers of the Japanese Army for Headquarters, U.S. Army Forces Far East, and distributed by the Office of the Chief of Military History.',
    kind: 'official-history',
    url: 'http://ibiblio.org/hyperwar/Japan/Monos/pdfs/JM-179/JM-179.pdf',
  },
  {
    id: 'jm-70',
    citation:
      'Japanese Monograph No. 70, China Area Operations Record (July 1937 – November 1941), prepared by former officers of the Japanese Army for Headquarters, U.S. Army Forces Far East, and distributed by the Office of the Chief of Military History.',
    kind: 'official-history',
  },
  {
    id: 'chiang-message-1938-10-31',
    citation: '蔣中正，《為國軍退出武漢告全國國民書》，1938 年 10 月 31 日，依維基文庫。',
    kind: 'primary',
    url: 'https://zh.wikisource.org/wiki/為國軍退出武漢告全國國民書',
  },
  {
    id: 'drnh-catalogue',
    citation:
      '國史館，檔案史料文物查詢系統：《蔣中正總統文物》〈特交文電／日寇侵略〉「八年血債」各冊（典藏號 002-090200-…）1938 年 6 月至 10 月各件的目錄「內容描述」；2026 年 12 月以訪客身分讀取。讀的是館方編目人員替每一件電報寫的摘要，不是電報本身。依國史館「政府網站資料開放宣告」利用。',
    kind: 'reference',
    url: 'https://ahonline.drnh.gov.tw/index.php?act=Archive',
  },
  {
    id: 'china-handbook-1943',
    citation:
      'Chinese Ministry of Information, China Handbook 1937–1943: A Comprehensive Survey of Major Developments in China in Six Years of War, New York: Macmillan, 1943.',
    kind: 'reference',
  },
  {
    id: 'china-year-book-1939',
    citation:
      'H. G. W. Woodhead (ed.), The China Year Book 1939, Shanghai: The North-China Daily News & Herald, 1939.',
    kind: 'reference',
    url: 'https://archive.org/details/china-year-book-1939',
  },
  {
    id: 'wiki-zh-pinghan-railway',
    citation: '中文維基百科，〈京漢鐵路〉；2026 年 12 月讀取，查平漢鐵路的通車日期。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/京汉铁路',
  },
  {
    id: 'wiki-zh-yuehan-railway',
    citation: '中文維基百科，〈粵漢鐵路〉；2026 年 12 月讀取，查粵漢鐵路的通車日期。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/粤汉铁路',
  },
];
