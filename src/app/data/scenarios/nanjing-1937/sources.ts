import { HistoricalSource } from '../../../core/history/historical-event';

/**
 * Every source the chapter refers to. What each was used for, which passages were checked and how
 * far each can be trusted is recorded in the nanjing-*.md documents of docs/research/.
 *
 * The Japanese army records are held by the National Institute for Defense Studies, Tokyo, and
 * published as page images by the Japan Center for Asian Historical Records (JACAR); they were read
 * from those images, not from a printed edition. No Chinese army record of the defence was found
 * in a form that could be read. What happened in the city after it fell is told only from
 * diplomatic papers and army records of the time and from the two judgments.
 */
export const NANJING_SOURCES: readonly HistoricalSource[] = [
  {
    id: 'frus-1937-v3',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1937, vol. III, The Far East, Washington: Government Printing Office, 1954; telegrams of the embassy at Nanking and Hankow, the consulate general at Shanghai and the embassy at Tokyo, November–December 1937.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1937v03',
  },
  {
    id: 'frus-1937-v4',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1937, vol. IV, The Far East, Washington: Government Printing Office, 1954; the papers on the Nanking Safety Zone, the evacuation of the embassy and the sinking of the U.S.S. Panay.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1937v04',
  },
  {
    id: 'frus-1938-v4',
    citation:
      'United States Department of State, Foreign Relations of the United States: Diplomatic Papers, 1938, vol. IV, The Far East, Washington: Government Printing Office, 1955; reports of the embassy staff who returned to Nanking in January 1938.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1938v04',
  },
  {
    id: 'frus-japan-1931-1941-v1',
    citation:
      'United States Department of State, Papers Relating to the Foreign Relations of the United States: Japan, 1931–1941, vol. I, Washington: Government Printing Office, 1943; the papers on the sinking of the U.S.S. Panay and the statements of the Japanese government.',
    kind: 'primary',
    url: 'https://history.state.gov/historicaldocuments/frus1931-41v01',
  },
  {
    id: 'panay-inquiry',
    citation:
      'United States Navy, findings of fact of the Court of Inquiry into the sinking of the U.S.S. Panay, released 24 December 1937, as transcribed by the HyperWar Foundation.',
    kind: 'primary',
    url: 'https://ibiblio.org/hyperwar/USN/ships/logs/PR/pr5-inq.html',
  },
  {
    id: 'jacar-imperial-orders',
    citation:
      '「大陸命綴（支那事変）巻2」昭和12年11月22日～13年5月5日, the orders of Imperial General Headquarters to the army, nos. 7, 8 and 24, 防衛省防衛研究所 所蔵, アジア歴史資料センター (JACAR) Ref. C14060903700, C14060903800.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C14060903700',
  },
  {
    id: 'jacar-china-incident-history',
    citation:
      '「支那事変概史 昭和12年 第6篇 第4章 中支方面地上作戦の概要」, 防衛省防衛研究所 所蔵, JACAR Ref. C11110470200.',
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
    id: 'jacar-central-china-operations-2',
    citation:
      '「第3章 中支方面地上作戦経過の概要（2）」, the continuation from the advance on Nanking, 防衛省防衛研究所 所蔵, JACAR Ref. C11111920600.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111920600',
  },
  {
    id: 'jacar-nanjing-campaign-outline',
    citation:
      '「南京攻略戦の概要 昭和12年11月19日～12月12日」第1節, 防衛省防衛研究所 所蔵, JACAR Ref. C11111744800.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111744800',
  },
  {
    id: 'jacar-9th-division',
    citation:
      '第九師団参謀部「第九師団作戦経過の概要（上海附近の戦闘より南京攻略に至る）」昭和13年1月, 防衛省防衛研究所 所蔵, JACAR Ref. C11111967100.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111967100',
  },
  {
    id: 'jacar-6th-division-reports',
    citation:
      '第六師団司令部「戦時旬報」第13・14号, 昭和12年12月1日～12月20日, 防衛省防衛研究所 所蔵, JACAR Ref. C11111026000.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111026000',
  },
  {
    id: 'jacar-114th-division-report',
    citation:
      '第百十四師団「戦闘詳報」（第114師団作戦資料綴 昭和12年11月5日～12月14日）, 防衛省防衛研究所 所蔵, JACAR Ref. C11111084800.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111084800',
  },
  {
    id: 'jacar-kunisaki-report',
    citation:
      '国崎支隊「建平―浦口附近戦闘詳報（第十号）」昭和12年12月3日～12月13日, 防衛省防衛研究所 所蔵, JACAR Ref. C11111142700.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111142700',
  },
  {
    id: 'jacar-38th-infantry-nanjing-report',
    citation:
      '歩兵第三十八聯隊「南京城内戦闘詳報」昭和12年12月14日, 防衛省防衛研究所 所蔵, JACAR Ref. C11111200500.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111200500',
  },
  {
    id: 'jacar-16th-division-status-report',
    citation:
      '第十六師団「状況報告」昭和12年12月24日, 防衛省防衛研究所 所蔵, JACAR Ref. C11111058400.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111058400',
  },
  {
    id: 'jacar-10th-army-map',
    citation:
      '第十軍司令部「第10軍作戦経過一覧図」1:250,000, 昭和12年11月5日～12月27日, 防衛省防衛研究所 所蔵, JACAR Ref. C11111739700.',
    kind: 'primary',
    url: 'https://www.jacar.archives.go.jp/das/meta/C11111739700',
  },
  {
    id: 'imtfe-judgment',
    citation:
      'International Military Tribunal for the Far East, Judgment (the transcription is headed 1 November 1948), chapter VIII, "Conventional War Crimes (Atrocities)", and chapter X, "Verdicts", as transcribed by the HyperWar Foundation.',
    kind: 'primary',
    url: 'https://www.ibiblio.org/hyperwar/PTO/IMTFE/IMTFE-8.html',
  },
  {
    id: 'tani-judgment',
    citation:
      '國防部審判戰犯軍事法庭判決，三十六年度審字第壹號（谷壽夫），南京，1947 年 3 月 10 日，依維基文庫的謄本。',
    kind: 'primary',
    url: 'https://zh.wikisource.org/wiki/國防部審判戰犯軍事法庭判決三十六年度審字第壹號',
  },
  {
    id: 'relocation-declaration',
    citation: '《國民政府移駐重慶宣言》，1937 年 11 月 20 日，依維基文庫。',
    kind: 'primary',
    url: 'https://zh.wikisource.org/wiki/國民政府移駐重慶宣言',
  },
  {
    id: 'chiang-telegram-1937-12-13',
    citation: '蔣中正，《為國軍退出南京發表通電》，1937 年 12 月 13 日，依維基文庫。',
    kind: 'primary',
    url: 'https://zh.wikisource.org/wiki/為國軍退出南京發表通電',
  },
  {
    id: 'chiang-message-1937-12-16',
    citation: '蔣中正，《我軍退出南京告全國國民書》，1937 年 12 月 16 日，依維基文庫。',
    kind: 'primary',
    url: 'https://zh.wikisource.org/wiki/我軍退出南京告全國國民書',
  },
  {
    id: 'shenbao',
    citation: '《申報》，上海，1937 年 11 月 13 日至 12 月 14 日各日，依維基文庫的逐日轉錄。',
    kind: 'secondary',
    url: 'https://zh.wikisource.org/wiki/申報/1937',
  },
  {
    id: 'china-year-book-1939',
    citation:
      'H. G. W. Woodhead (ed.), The China Year Book 1939, Shanghai: The North-China Daily News & Herald, 1939.',
    kind: 'reference',
    url: 'https://archive.org/details/china-year-book-1939',
  },
  {
    id: 'drnh-catalogue',
    citation:
      '國史館，檔案史料文物查詢系統：《蔣中正總統文物》（特交文電的「八年血債」「盧溝禦侮」「領袖指示補編」各冊、革命文獻、事略稿本，典藏號 002-…）與《陳誠副總統文物》（《各地軍情報告》，典藏號 008-…）1937 年 11 月至 12 月各件的目錄「內容描述」；2026 年 12 月以訪客身分讀取。讀的是館方編目人員替每一件寫的摘要，不是電報本身。依國史館「政府網站資料開放宣告」利用。',
    kind: 'reference',
    url: 'https://ahonline.drnh.gov.tw/index.php?act=Archive',
  },
  {
    id: 'wiki-zh-huning-railway',
    citation: '中文維基百科，〈滬寧鐵路〉；2026 年 12 月讀取，查京滬鐵路的通車日期。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/沪宁铁路',
  },
  {
    id: 'wiki-zh-huhang-railway',
    citation: '中文維基百科，〈滬杭鐵路〉；2026 年 12 月讀取，查滬杭甬鐵路滬杭段的通車日期。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/沪杭铁路',
  },
  {
    id: 'wiki-zh-jiangnan-railway',
    citation:
      '中文維基百科，〈寧銅鐵路〉、〈皖贛鐵路〉與〈中華門站〉；2026 年 12 月讀取，查江南鐵路各段的通車日期。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/宁铜铁路',
  },
  {
    id: 'wiki-zh-jinpu-railway',
    citation: '中文維基百科，〈津浦鐵路〉；2026 年 12 月讀取，查津浦鐵路的通車日期。',
    kind: 'reference',
    url: 'https://zh.wikipedia.org/wiki/津浦铁路',
  },
];
