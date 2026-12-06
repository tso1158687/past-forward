import { HistoricalEvent } from '../../../core/history/historical-event';
import { jun, jul, aug, sep, oct } from './unit-positions';

/**
 * Event nodes of the Wuhan 1938 chapter, in chronological order of their start day. Day 0 is
 * 12 June 1938, the day the Japanese army records place the occupation of Anking.
 *
 * Every statement here follows docs/research/wuhan-events-verified.md, which records what each
 * source says, the quotations that were checked and where the sources disagree. Do not add or
 * change a fact here without updating that document first.
 *
 * Coordinates are present-day locations (Wikidata, OpenStreetMap, Wikipedia) standing for the
 * place of 1938; where the old site could only be placed roughly, the event says so. Places whose
 * coordinates were not found are left out of `places`, and the event says which. Camera distances
 * are a presentation choice: far enough that every place of the event is in view.
 */
export const WUHAN_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'anqing',
    startDay: jun(12),
    title: { 'zh-TW': '日軍溯江占領安慶' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的專論記，波田支隊 6 月 7 日自鎮江出發溯江而上，12 日占領安慶（懷寧）。陸軍省的概要寫，高橋、佐藤兩部隊與海軍協力，「同月十三日」攻略安慶。《中國年鑑》與中方手冊都記 6 月 12 日，手冊並把武漢會戰的開始算在這一天。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '日期兩說：12 日見於戰後日本軍官替美軍寫的專論、年鑑與手冊，13 日見於陸軍省的概要；兩份日方文件，一為戰後編纂、一為當時陸軍省所編，分不出誰對。座標取安慶舊城（今迎江區）一帶，是約略位置。',
    },
    places: [{ name: { 'zh-TW': '安慶', en: 'Anking' }, location: { lon: 117.049, lat: 30.504 } }],
    camera: { target: { lon: 117.049, lat: 30.504 }, distanceKm: 50 },
    sourceIds: [
      'jm-179',
      'jacar-army-ministry-wuhan-outline',
      'china-year-book-1939',
      'china-handbook-1943',
    ],
  },
  {
    id: 'war-areas',
    startDay: jun(12),
    endDay: jun(20),
    title: { 'zh-TW': '中方新編第九戰區，兵力集結武漢附近' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》記，6 月中旬中方新編第九戰區，逐次配置在武漢附近；徐州會戰後戰敗的第五戰區軍則配置在武漢北方的大別山山系。陸軍省的概要寫日軍的判斷：大冶、陽新、德安一帶約 40 個師，由陳誠指揮；江北約 30 個師，由白崇禧指揮。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '三份都是日方文件，成立日只寫到「6 月中旬」，事件日期是這個範圍。陳誠、白崇禧的職務是日方對敵情的判斷，不是中方的記載；三份都沒有寫戰區長官是誰，中方手冊的人名錄則寫陳誠 1938 年兼第九戰區司令長官。地圖上標的是日方文件所寫的集結區。',
    },
    places: [
      { name: { 'zh-TW': '大冶', en: 'Tayeh' }, location: { lon: 114.967, lat: 30.098 } },
      { name: { 'zh-TW': '德安（江西）', en: 'Teian' }, location: { lon: 115.766, lat: 29.315 } },
      { name: { 'zh-TW': '六安', en: 'Liuan' }, location: { lon: 116.508, lat: 31.754 } },
      { name: { 'zh-TW': '黃梅', en: 'Huangmei' }, location: { lon: 115.934, lat: 30.076 } },
    ],
    camera: { target: { lon: 115.737, lat: 30.535 }, distanceKm: 400 },
    sourceIds: [
      'jm-179',
      'jacar-land-war-history-1938',
      'jacar-army-ministry-wuhan-outline',
      'china-handbook-1943',
    ],
  },
  {
    id: 'tongcheng-qianshan',
    startDay: jun(13),
    endDay: jun(18),
    title: { 'zh-TW': '第 6 師團自合肥南下，占桐城與潛山' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》記，一支前進部隊 6 月 6 日自合肥出發，8 日占領舒城，13 日占領桐城，同日轉向潛山，18 日占領；《陸戰概史》說這是第 6 師團的先遣隊。陸軍省的概要寫，13 日攻下桐城，17 日突破潛山一帶的敵陣地，沒有寫部隊番號。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '潛山兩說：18 日（戰後日本軍官替美軍寫的專論、日本陸軍編的《支那事變陸戰概史》）與 17 日（陸軍省），且陸軍省寫的是突破陣地，不是進城。舒城也有 8 日與 9 日兩說。《陸戰概史》這一段是小字夾註，轉錄者對前後關係沒有把握，日期已對照影像。座標是各縣城的位置。',
    },
    places: [
      { name: { 'zh-TW': '桐城', en: 'Tungcheng' }, location: { lon: 116.969, lat: 31.038 } },
      { name: { 'zh-TW': '潛山', en: 'Chienshan' }, location: { lon: 116.573, lat: 30.636 } },
      { name: { 'zh-TW': '舒城', en: 'Shucheng' }, location: { lon: 116.948, lat: 31.469 } },
    ],
    camera: { target: { lon: 116.771, lat: 31.053 }, distanceKm: 120 },
    sourceIds: ['jm-179', 'jacar-army-ministry-wuhan-outline', 'jacar-land-war-history-1938'],
  },
  {
    id: 'hankou-prepared',
    startDay: jun(18),
    title: { 'zh-TW': '大本營令派遣軍為武漢作戰預作準備' },
    summary: {
      'zh-TW':
        '6 月 18 日，大本營命令中支那派遣軍為日後的作戰預作準備：戰後日本軍官替美軍寫的專論寫的是逐次在長江、淮河以西、向武漢方面建立基地，日本陸軍編的《支那事變陸戰概史》寫的是在長江與淮河的正面逐次向前占據地步。這份專論另記，6 月中旬黃河堤防被決開，第 2 軍沿淮河前進的方案因此修改，派遣軍的主戰區移到長江一帶。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '18 日的命令寫的是「準備」；下令攻略漢口的是 8 月 22 日，見該日事件。決堤的日期，日方文件只寫「6 月中旬」。大本營在東京，不在地圖範圍內，地圖上標的是作戰的目標漢口。',
    },
    places: [{ name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } }],
    camera: { target: { lon: 114.273, lat: 30.581 }, distanceKm: 400 },
    sourceIds: ['jm-179', 'jacar-land-war-history-1938'],
  },
  {
    id: 'madang',
    startDay: jun(24),
    endDay: jun(26),
    title: { 'zh-TW': '日軍占領香口與馬當要塞' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的專論記，波田支隊的一部（以兩個步兵大隊與一個山砲中隊為主）6 月 22 日自安慶出航，24 日占領香口，26 日占領馬當要塞。日本陸軍編的《支那事變陸戰概史》記 26 日占領「馬頭鎮要塞」，陸軍省的概要記 26 日「馬頭鎮」；《中國年鑑》記馬當陣地 6 月 28 日被占。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '日期兩說：日方三份寫 26 日，年鑑寫 28 日。日文的「馬頭鎮」是否就是馬當，來源沒有逐字說明，這裡依位置與日期對照。出航日，陸軍省的概要寫 23 日。香口只查到在安慶西南約 40 公里，地圖上沒有標；馬當取今日的馬當渡口，是約略位置，地圖上另標出航地安慶。',
    },
    places: [
      {
        name: { 'zh-TW': '安慶（出航地）', en: 'Anking' },
        location: { lon: 117.049, lat: 30.504 },
      },
      { name: { 'zh-TW': '馬當', en: 'Matang' }, location: { lon: 116.652, lat: 29.991 } },
    ],
    camera: { target: { lon: 116.851, lat: 30.248 }, distanceKm: 100 },
    sourceIds: [
      'jm-179',
      'jacar-land-war-history-1938',
      'jacar-army-ministry-wuhan-outline',
      'china-year-book-1939',
    ],
  },
  {
    id: 'pengze-hukou',
    startDay: jun(29),
    endDay: jul(4),
    title: { 'zh-TW': '日軍自香口陸行，占領彭澤與湖口' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的專論記，波田支隊主力改在香口登陸、陸行奪取湖口，6 月 27 日離開安慶，28 日登陸，克服敵人抵抗，29 日占領彭澤，7 月 4 日占領湖口。陸軍省的概要與日本陸軍編的《支那事變陸戰概史》也記 6 月 29 日彭澤、7 月 4 日湖口。《中國年鑑》記 7 月 3 日日軍衝破江上封鎖線，隨即攻下湖口。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '讀過的來源沒有「7 月 5 日占領湖口」的說法；年鑑的 7 月 3 日是衝破封鎖線的日期，沒有給湖口的日期。香口只查到在安慶西南約 40 公里，地圖上沒有標；彭澤與湖口標在今日縣城的位置，是約略位置。',
    },
    places: [
      { name: { 'zh-TW': '彭澤', en: 'Pengtse' }, location: { lon: 116.551, lat: 29.899 } },
      { name: { 'zh-TW': '湖口', en: 'Hukow' }, location: { lon: 116.224, lat: 29.743 } },
    ],
    camera: { target: { lon: 116.388, lat: 29.821 }, distanceKm: 60 },
    sourceIds: [
      'jm-179',
      'jacar-army-ministry-wuhan-outline',
      'jacar-land-war-history-1938',
      'china-year-book-1939',
    ],
  },
  {
    id: 'armies-formed',
    startDay: jul(4),
    endDay: jul(15),
    title: { 'zh-TW': '第 11 軍的戰鬥序列下令、第 2 軍改隸，兩軍接掌指揮' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的專論記，第 11 軍的戰鬥序列 7 月 4 日下令，第 2 軍實際在 7 月 7 日改隸；日本陸軍編的《支那事變陸戰概史》記兩軍司令官 7 月 15 日在南京接掌指揮。《陸戰概史》列第 11 軍下轄第 6、第 101、第 106 師團與波田支隊，第 27 師團 7 月 15 日、第 9 師團 8 月 1 日加入；這份專論的序列表列第 11 軍司令官為岡村寧次。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '第 11 軍序列的日期，戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》寫 7 月 4 日，第 11 軍的概要寫 7 月 7 日，接掌指揮則是 7 月 15 日。《陸戰概史》的轉錄把司令官寫成「岡田寧次」，影像未核對，這裡採這份專論的寫法。接掌地點在南京，不在地圖範圍內。',
    },
    places: [],
    sourceIds: ['jm-179', 'jacar-land-war-history-1938', 'jacar-11th-army-outline'],
  },
  {
    id: 'gutang-landing',
    startDay: jul(23),
    title: { 'zh-TW': '波田支隊在姑塘敵前登陸' },
    summary: {
      'zh-TW':
        '第 11 軍 7 月 19 日的命令要波田支隊 23 日未明在姑塘附近奇襲登陸，進攻九江。戰鬥詳報記，支隊 23 日未明冒著敵人的猛射，在姑塘（湖口西南約 12 公里）北側湖岸登陸；戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》也記 23 日拂曉在姑塘北方登陸。詳報記第 106 師團從 24 日早晨起接續登陸。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '第 106 師團的登陸日只有詳報寫明 24 日，月份誤植成「八月」，依上下文是 7 月；軍的概要只寫它接續登陸。姑塘的座標是今姑塘鎮，在地圖上的湖口西南約 17 公里，與來源的「湖口西南約 12 公里」方位相符、距離有出入，是約略位置。',
    },
    places: [{ name: { 'zh-TW': '姑塘', en: 'Kutang' }, location: { lon: 116.115, lat: 29.626 } }],
    camera: { target: { lon: 116.115, lat: 29.626 }, distanceKm: 50 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-11th-army-outline',
      'jm-179',
      'jacar-land-war-history-1938',
    ],
  },
  {
    id: 'jiujiang',
    startDay: jul(26),
    title: { 'zh-TW': '日軍占領九江' },
    summary: {
      'zh-TW':
        '陸軍省的概要寫，日軍與海軍協同，7 月 26 日攻略九江；戰鬥詳報記，波田支隊 26 日拂曉進入九江，同日完成占領。詳報另記，海軍陸戰隊 25 日夜在日清碼頭登陸，26 日掃蕩舊日本租界、占領九江飛行場。美國的電報與《中國年鑑》都記九江 7 月 26 日被日軍占領。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '海軍陸戰隊的日子，詳報寫 25 日夜登陸、26 日掃蕩，日本陸軍編的《支那事變陸戰概史》寫「25 日占領」，日方文件之間差一天；詳報把 26 日誤植成「八月」。九江與小池口的座標是市中心點與車站點，只是近似位置。',
    },
    places: [
      { name: { 'zh-TW': '九江', en: 'Kiukiang' }, location: { lon: 116.002, lat: 29.705 } },
      { name: { 'zh-TW': '小池口', en: 'Hsiaochihkou' }, location: { lon: 115.99, lat: 29.751 } },
    ],
    camera: { target: { lon: 115.996, lat: 29.728 }, distanceKm: 40 },
    sourceIds: [
      'jacar-army-ministry-wuhan-outline',
      'jacar-11th-army-report',
      'jacar-land-war-history-1938',
      'jm-179',
      'frus-1938-v4',
      'china-year-book-1939',
    ],
  },
  {
    id: 'huangmei',
    startDay: jul(26),
    endDay: aug(2),
    title: { 'zh-TW': '第 6 師團占太湖、宿松與黃梅' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 6 師團 7 月 25 日早晨自潛山附近起攻擊前進（另三份日方文件寫 24 日出發），26 日占領太湖，8 月 1 日占領宿松，2 日占領黃梅；戰後日本軍官替美軍寫的專論、日本陸軍編的《支那事變陸戰概史》與陸軍省的概要也記 8 月 2 日黃梅。第 11 軍的作戰經過概要卻寫「八月二十八日黃梅ヲ攻略」。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '黃梅有兩說：8 月 2 日（四份文件）與 8 月 28 日（概要）；詳報另記師團 28 日在黃梅附近集結完畢，概要的 28 日是否指這件事，來源沒說。師團出發日也差一天（24 日對 25 日）。',
    },
    places: [
      { name: { 'zh-TW': '太湖', en: 'Taihu' }, location: { lon: 116.289, lat: 30.452 } },
      { name: { 'zh-TW': '宿松', en: 'Susung' }, location: { lon: 116.11, lat: 30.168 } },
      { name: { 'zh-TW': '黃梅', en: 'Huangmei' }, location: { lon: 115.934, lat: 30.076 } },
    ],
    camera: { target: { lon: 116.112, lat: 30.264 }, distanceKm: 60 },
    sourceIds: [
      'jacar-11th-army-report',
      'jm-179',
      'jacar-land-war-history-1938',
      'jacar-army-ministry-wuhan-outline',
      'jacar-11th-army-outline',
    ],
  },
  {
    id: 'monocacy',
    startDay: jul(30),
    endDay: aug(1),
    title: { 'zh-TW': '美艦莫諾卡西號在九江與日方交涉' },
    summary: {
      'zh-TW':
        '美國的電報記，砲艦莫諾卡西號（U.S.S. Monocacy）7 月 10 日當天下午前往九江上游 3 英里處下錨，7 月 28 日已在日軍占領區內。7 月 30 日艦長會見日本海軍的高級軍官，說要與九江城內的美國人聯絡、把艦移回標準石油公司的設施；日方說戰區仍有水雷與游擊戰，暫時都不行。31 日日方來信：九江的軍事當局不同意派人進城，在南京的海軍上級不同意移艦。8 月中旬日本海軍上將仍拒絕該艦下駛。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '都是美方電報的記載；日方的說法只見於電報的轉述，讀過的日軍文件沒有這件事。艦長 8 月 1 日回報：日方說那位海軍軍官奉的是南京的命令，艦長的理解是命令出自陸軍。美方 8 月 1 日的電報說，九江被占領後沒有城內美國公民的確切消息。九江座標是市中心點，近似。',
    },
    places: [
      { name: { 'zh-TW': '九江', en: 'Kiukiang' }, location: { lon: 116.002, lat: 29.705 } },
    ],
    camera: { target: { lon: 116.002, lat: 29.705 }, distanceKm: 40 },
    sourceIds: ['frus-1938-v4'],
  },
  {
    id: 'nanxun-railway',
    startDay: aug(4),
    endDay: aug(10),
    title: { 'zh-TW': '第 106 師團沿南潯線南下受阻' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 106 師團 8 月 4 日黎明起從沙河（九江西南約 15 公里）一線攻擊，右翼奪得大天山，但地形與道路不利，部隊多有瘧疾與下痢的患者，8 月 10 日一時中止攻擊。戰後日本軍官替美軍寫的專論記僵持約一個月；中方手冊說日軍第 106 師團打了一場「uphill fight」而沒有進展。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '沙河的座標是今沙河街道，是否就是來源寫的「九江西南約 15 公里」那一處沒有驗證，是約略位置。疾病只有「多發」的記載，沒有人數。陸軍省的概要記 7 月 31 日已占領沙河站。',
    },
    places: [
      { name: { 'zh-TW': '沙河', en: 'Shaho' }, location: { lon: 115.885, lat: 29.617 } },
      { name: { 'zh-TW': '九江', en: 'Kiukiang' }, location: { lon: 116.002, lat: 29.705 } },
    ],
    camera: { target: { lon: 115.944, lat: 29.661 }, distanceKm: 40 },
    sourceIds: [
      'jacar-11th-army-report',
      'jm-179',
      'china-handbook-1943',
      'jacar-army-ministry-wuhan-outline',
    ],
  },
  {
    id: 'xingzi',
    startDay: aug(20),
    endDay: aug(21),
    title: { 'zh-TW': '佐藤支隊占領星子，之後在隘口街方向受阻' },
    summary: {
      'zh-TW':
        '第 11 軍 8 月 12 日令第 101 師團南進攻星子，再到隘口街附近。戰鬥詳報記佐藤支隊與 20 日在神定湖附近上陸的海軍陸戰隊一部協力攻略星子，沒有寫攻略的日期；日本陸軍編的《支那事變陸戰概史》、陸軍省與戰後日本軍官替美軍寫的專論記 21 日攻略星子。之後師團在星子至隘口街的道路上進展緩慢，詳報記 9 月 6 日大致占領東孤嶺最高點；軍的概要記 10 月 9 日突破隘口街。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '星子兩說：日方記 8 月 21 日攻略，中方手冊記 8 月 22 日日軍在星子登陸。星子座標取今南康鎮、隘口取今溫泉鎮隘口，與 1938 年的位置是否同處沒有驗證。師團長負傷的日期，讀過的來源沒有寫。',
    },
    places: [
      { name: { 'zh-TW': '星子', en: 'Hsingtze' }, location: { lon: 116.042, lat: 29.447 } },
      { name: { 'zh-TW': '隘口', en: 'Aikou' }, location: { lon: 115.886, lat: 29.41 } },
    ],
    camera: { target: { lon: 115.964, lat: 29.428 }, distanceKm: 40 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-land-war-history-1938',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-11th-army-outline',
      'china-handbook-1943',
    ],
  },
  {
    id: 'hankou-ordered',
    startDay: aug(22),
    title: { 'zh-TW': '大本營下令攻略漢口，限定作戰範圍' },
    summary: {
      'zh-TW':
        '日本陸軍編的《支那事變陸戰概史》記，大本營 8 月 22 日下令，要中支那派遣軍與海軍協力攻略、占據漢口附近的要地，作戰不得越過信陽、岳州、南昌附近。戰後日本軍官替美軍寫的專論記同日大本營陸軍部發陸軍命令第 188 號，並以陸軍指示第 250 號規定不得越過信陽、岳陽、南昌的連線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '命令的號碼只見於戰後日本軍官替美軍寫的專論；兩份日本的檔案文件都沒有寫。專論的英文地名（掃描辨識不清）這裡讀成岳陽，對應《陸戰概史》的岳州。命令在東京下達，不在地圖範圍內，地圖上標的是目標漢口。',
    },
    places: [{ name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } }],
    camera: { target: { lon: 114.273, lat: 30.581 }, distanceKm: 400 },
    sourceIds: ['jacar-land-war-history-1938', 'jm-179'],
  },
  {
    id: 'ruichang',
    startDay: aug(24),
    title: { 'zh-TW': '波田支隊與第 9 師團占領瑞昌' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，波田支隊 8 月 19 日自九江出發，21 日早晨開始攻擊，24 日與第 9 師團的一部協力攻略瑞昌；陸軍省的概要與戰後日本軍官替美軍寫的專論也記 24 日。這份專論記占領者是波田支隊與丸山支隊。中方的手冊只寫日軍推進到九江西南的瑞昌，沒有日期。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW': '地圖上標出瑞昌（取今日市區）與波田支隊出發的九江，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '九江（出發地）', en: 'Kiukiang' },
        location: { lon: 116.002, lat: 29.705 },
      },
      { name: { 'zh-TW': '瑞昌', en: 'Juichang' }, location: { lon: 115.661, lat: 29.679 } },
    ],
    camera: { target: { lon: 115.832, lat: 29.692 }, distanceKm: 60 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'china-handbook-1943',
    ],
  },
  {
    id: 'second-army-starts',
    startDay: aug(27),
    title: { 'zh-TW': '第 2 軍自廬州一帶出發，目標光州、商城線' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，8 月 20 日軍決定 8 月下旬行動，一舉進出光州、商城一線；22 日派遣軍下令。軍 23 日把戰鬥司令所移到廬州（合肥），25 日第 3 師團編入戰鬥序列，27 日第 10、第 13 師團自「金橋、椿樹嵐」一線開始行動，同日第 16 師團長抵廬州。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '集中地是廬州附近，不是「六安一帶」：六安 8 月 28 日才被占領。23 日那一行的動詞字跡看不清，「移」是推讀。金橋、椿樹嵐的位置沒有查到，地圖上沒有標；地圖上標出集中地廬州（今合肥）、預定占領的六安與目標線上的商城、潢川。',
    },
    places: [
      { name: { 'zh-TW': '廬州（今合肥）', en: 'Hofei' }, location: { lon: 117.281, lat: 31.864 } },
      { name: { 'zh-TW': '六安', en: 'Liuan' }, location: { lon: 116.508, lat: 31.754 } },
      { name: { 'zh-TW': '商城', en: 'Shangcheng' }, location: { lon: 115.405, lat: 31.801 } },
      {
        name: { 'zh-TW': '光州（今潢川）', en: 'Kwangchow' },
        location: { lon: 115.055, lat: 32.13 },
      },
    ],
    camera: { target: { lon: 116.168, lat: 31.942 }, distanceKm: 360 },
    sourceIds: ['jacar-2nd-army-outline', 'jacar-land-war-history-1938', 'jm-179'],
  },
  {
    id: 'luan-huoshan',
    startDay: aug(28),
    endDay: aug(30),
    title: { 'zh-TW': '第 10 師團占六安，第 13 師團占霍山' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，8 月 28 日第 10 師團占領六安，29 日第 13 師團占領霍山，兩師團都渡過淠河西進；日本陸軍編的《支那事變陸戰概史》與戰後日本軍官替美軍寫的專論同。陸軍省的概要寫 28 日傍晚占據六安，並寫 30 日占領獨山鎮，其一部「同日」占領霍山。《中國年鑑》記霍山 29 日被占領，戰鬥 20 小時。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '六安 28 日各份一致；霍山有兩說：29 日（概要、日本陸軍編的《支那事變陸戰概史》、戰後日本軍官替美軍寫的專論、年鑑）與 30 日（陸軍省）。陸軍省概要的「太田部隊」是人名稱呼，這裡不當師團番號。',
    },
    places: [
      { name: { 'zh-TW': '六安', en: 'Liuan' }, location: { lon: 116.508, lat: 31.754 } },
      { name: { 'zh-TW': '霍山', en: 'Hoshan' }, location: { lon: 116.327, lat: 31.401 } },
    ],
    camera: { target: { lon: 116.417, lat: 31.578 }, distanceKm: 70 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-land-war-history-1938',
      'jm-179',
      'jacar-army-ministry-wuhan-outline',
      'china-year-book-1939',
      'jacar-2nd-army-maps',
    ],
  },
  {
    id: 'fujinshan',
    startDay: sep(2),
    endDay: sep(11),
    title: { 'zh-TW': '第 13 師團渡史河，在富金山一帶作戰' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，9 月 2 日第 13 師團占領葉家集，當夜強渡史河；中方急派「宋希濂率領的中央直系數師」依富金山、八〇〇高地等地形阻擋，日軍力攻，步兵中隊平均只剩約 40 人，11 日夜占領富金山，次晨占領八〇〇高地。中方手冊說富金山 9 月 11 日撤出，日軍第 13 師團半數被消滅。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '傷亡兩邊對不上：日方只寫到中隊平均約 40 人（另有一處寫死傷數百，字跡不確定），中方手冊說日軍半數被消滅，這裡不互相比較。宋希濂部的番號，讀過的來源沒有寫。地圖上標出葉家集與富金山：葉家集取火車站的位置（誤差約 1 至 2 公里），富金山取山頭，都是約略位置。',
    },
    places: [
      { name: { 'zh-TW': '葉家集', en: 'Yehchiachi' }, location: { lon: 115.932, lat: 31.836 } },
      { name: { 'zh-TW': '富金山', en: 'Fuchinshan' }, location: { lon: 115.836, lat: 31.799 } },
    ],
    camera: { target: { lon: 115.884, lat: 31.817 }, distanceKm: 40 },
    sourceIds: ['jacar-2nd-army-outline', 'jm-179', 'china-handbook-1943'],
  },
  {
    id: 'mahuiling',
    startDay: sep(3),
    title: { 'zh-TW': '丸山支隊與第 106 師團在馬回嶺會合' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，9 月 3 日 17 時 40 分，第 9 師團的丸山支隊在馬回嶺附近切斷第 106 師團當面之敵的退路，第 106 師團傍晚到達馬回嶺；戰後日本軍官替美軍寫的專論記兩者 3 日占領馬回嶺。陸軍省的概要記，藤岡、寺垣等部隊 9 月 3 日同時進出馬回嶺附近，9 月 2、3 日給敵人的損害，光遺棄的屍體就有 7,360（日方的數字）。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '第 11 軍的概要把切斷退路寫在 9 月 2 日，其他寫 3 日。這是丸山支隊與第 106 師團從兩個方向會合，不是第 106 師團單獨占領。7,360 是日方的數字，沒有中方的對照。座標是今馬回嶺鎮政府所在，非 1938 年村落的精確位置。',
    },
    places: [
      { name: { 'zh-TW': '馬回嶺', en: 'Mahuiling' }, location: { lon: 115.804, lat: 29.447 } },
    ],
    camera: { target: { lon: 115.804, lat: 29.447 }, distanceKm: 40 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jacar-11th-army-outline',
      'jm-179',
    ],
  },
  {
    id: 'hankou-safety-zone',
    startDay: sep(3),
    endDay: sep(15),
    title: { 'zh-TW': '漢口安全區：日方提出條件，蔣中正不接受' },
    summary: {
      'zh-TW':
        '美國的電報記，日本外務省 9 月 3 日照會：攻略漢口時不攻擊指定的外人居住區，條件是區內沒有中國軍隊、中方不得作任何軍事利用；區外 1,000 公尺內若有中國軍隊或工事，損害難以負責。武漢守軍的司令說，舊租界裡的防禦工事是奉上級命令構築。美國大使詹森 9 日向國務院表示，除非另有指示，不打算向中方交涉。上海總領事 14 日轉述英國大使的話：他 9 日令駐漢口的代表去問中方，蔣中正斷然拒絕日方的條件。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '都是美方電報的記載：日方照會是美方的英譯，蔣中正的答覆是英國大使對美國總領事的轉述，讀過的來源沒有中方自己的文件。指定區域的範圍寫在 1937 年 12 月的另一封電報，這一章沒有讀，所以沒有畫出來，地圖上只標漢口。國務院 15 日另指示：遇有機會時，讓中方知道美國人與財產的位置。',
    },
    places: [{ name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } }],
    camera: { target: { lon: 114.273, lat: 30.581 }, distanceKm: 60 },
    sourceIds: ['frus-1938-v3'],
  },
  {
    id: 'guangji',
    startDay: sep(6),
    title: { 'zh-TW': '第 6 師團自黃梅西進，占領廣濟' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 6 師團在黃梅附近集結完畢後，8 月 30 日清晨向廣濟攻擊前進，9 月 6 日占領廣濟，其後受到敵人多次新投入的部隊反覆攻擊。陸軍省的概要寫，佐野、若松、中野等各部隊突破李品仙指揮的十餘個師、縱深 15 公里的陣地，9 月 6 日占領廣濟；戰後日本軍官替美軍寫的專論記 8 月 31 日發起。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '出發日兩說：8 月 30 日（詳報、陸軍省的概要）與 31 日（戰後日本軍官替美軍寫的專論，詳報自己也有一處寫 31 日）；占領廣濟的 9 月 6 日各份一致。座標是廣濟縣城（今武穴市梅川鎮）。',
    },
    places: [
      { name: { 'zh-TW': '廣濟', en: 'Kwangchi' }, location: { lon: 115.603, lat: 30.113 } },
    ],
    camera: { target: { lon: 115.603, lat: 30.113 }, distanceKm: 50 },
    sourceIds: ['jacar-11th-army-report', 'jacar-army-ministry-wuhan-outline', 'jm-179'],
  },
  {
    id: 'gushi',
    startDay: sep(6),
    endDay: sep(7),
    title: { 'zh-TW': '第 10 師團岡田支隊占領固始' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，第 10 師團以岡田支隊 9 月 7 日占領固始；日本陸軍編的《支那事變陸戰概史》與戰後日本軍官替美軍寫的專論同。陸軍省的概要寫，部隊 8 月 28 日傍晚占據六安後向西北推進，9 月 6 日攻下史河河畔的固始。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '日期兩說：9 月 7 日（概要、日本陸軍編的《支那事變陸戰概史》、戰後日本軍官替美軍寫的專論、第二軍附圖讀圖）與 9 月 6 日（陸軍省），為何差一天來源沒說。占領的是岡田支隊，不是第 10 師團全部。',
    },
    places: [{ name: { 'zh-TW': '固始', en: 'Kushih' }, location: { lon: 115.668, lat: 32.192 } }],
    camera: { target: { lon: 115.668, lat: 32.192 }, distanceKm: 50 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-land-war-history-1938',
      'jm-179',
      'jacar-2nd-army-maps',
      'jacar-army-ministry-wuhan-outline',
    ],
  },
  {
    id: 'tianjiazhen',
    startDay: sep(15),
    endDay: sep(29),
    title: { 'zh-TW': '第 6 師團今村支隊占領田家鎮要塞' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，今村支隊 9 月 15 日自廣濟附近出發，20 日起右側背受蘄春方向的敵人攻擊；26 日傍晚起攻擊要塞背面，29 日攻略田家鎮要塞。陸軍省的概要記戰果為遺棄屍體 4,000、俘虜 400（日方的數字）；中方手冊說守軍在空中與艦砲的轟擊和毒氣下擋了數日，造成 6,000 至 7,000 人傷亡，要塞 9 月 29 日失守。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '出發日有 14 日（陸軍省）與 15 日（詳報、戰後日本軍官替美軍寫的專論）之別；10 月 3 日（這份專論）或 4 日（詳報）由志摩支隊接替。手冊那一句沒有明說是哪一方的傷亡，文法上指被擋住的日軍；「毒氣」只見於中方手冊。田鎮座標與 1938 年要塞是否同點沒有驗證。',
    },
    places: [
      { name: { 'zh-TW': '廣濟', en: 'Kwangchi' }, location: { lon: 115.603, lat: 30.113 } },
      { name: { 'zh-TW': '田家鎮', en: 'Tienchiachen' }, location: { lon: 115.416, lat: 29.915 } },
      { name: { 'zh-TW': '蘄春（蘄州）', en: 'Chichun' }, location: { lon: 115.338, lat: 30.077 } },
    ],
    camera: { target: { lon: 115.47, lat: 30.014 }, distanceKm: 50 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'china-handbook-1943',
    ],
  },
  {
    id: 'shangcheng',
    startDay: sep(16),
    title: { 'zh-TW': '第 13、第 16 師團占領商城' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，第 16 師團 9 月 12 日開始攻擊前進，與第 13 師團一起追擊，16 日攻略商城，第 13 師團也到附近；日本陸軍編的《支那事變陸戰概史》同。戰後日本軍官替美軍寫的專論記到 16 日為止兩個師團占領商城，陸軍省的概要只寫 16 日占領，沒有分部隊。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '9 月 16 日各份一致，哪個師團先到來源沒寫：概要的語序是第 16 師團攻略、第 13 師團到達附近，第二軍的行動目錄卻把商城攻略記在第 13 師團名下。中方手冊只寫日軍向潢川、商城推進，沒有日期。',
    },
    places: [
      { name: { 'zh-TW': '商城', en: 'Shangcheng' }, location: { lon: 115.405, lat: 31.801 } },
    ],
    camera: { target: { lon: 115.405, lat: 31.801 }, distanceKm: 50 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-land-war-history-1938',
      'jm-179',
      'jacar-army-ministry-wuhan-outline',
      'jacar-2nd-army-calendar',
      'china-handbook-1943',
    ],
  },
  {
    id: 'huangchuan',
    startDay: sep(17),
    title: { 'zh-TW': '第 10 師團占領光州（潢川）' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，第 10 師團主力迂迴到光州西北，9 月 17 日攻略光州；日本陸軍編的《支那事變陸戰概史》、戰後日本軍官替美軍寫的專論（寫作 Huangchuan）也記 17 日，陸軍省的概要記 15 日渡白露河與潢河。日方的情報判斷，孫連仲 9 月 15 日令張自忠軍與孫連仲軍確保光州與商城。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '光州就是潢川：日文用光州，戰後日本軍官替美軍寫的專論用 Huangchuan。《中國年鑑》也記 17 日光州被強攻；9 月 18 日只有第 2 軍的行動目錄有一筆「進入光州」（同一份目錄把攻略寫在 16 日，字跡不確定），19 日讀過的來源沒有記載；守軍的軍番號也沒有寫。',
    },
    places: [
      {
        name: { 'zh-TW': '光州（今潢川）', en: 'Kwangchow (Huangchuan)' },
        location: { lon: 115.055, lat: 32.13 },
      },
    ],
    camera: { target: { lon: 115.055, lat: 32.13 }, distanceKm: 50 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-land-war-history-1938',
      'jm-179',
      'jacar-army-ministry-wuhan-outline',
      'china-year-book-1939',
      'jacar-2nd-army-calendar',
    ],
  },
  {
    id: 'dabie-mountains',
    startDay: sep(20),
    endDay: oct(8),
    title: { 'zh-TW': '第 13、第 16 師團在大別山的沙窩、新店受阻' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，第 16 師團 9 月 20 日先遣部隊到沙窩南方，遇頑強抵抗，10 月 6 日起攻擊沙窩南方的大別山陣地，遇陰雨，9 日只奪得岩山要點；第 13 師團沼田支隊 9 月 21 日在新店北方受阻，主力 10 月 7、8 日奪取高地並占領新店。中方手冊說日軍在大別山被阻一個多月。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '沙窩到達日有 9 月 20 日（概要）與 22 日（陸軍省）之別。受阻的地點是沙窩南方與新店一線，不是小界嶺。新店，陸軍省的概要只寫到「新店南方地區」。新店的位置不確定：來源只說在商城南方，地圖上取商城西南約 18 公里的同名小聚落；孫連仲、張自忠等部的番號，讀過的來源沒有寫。',
    },
    places: [
      { name: { 'zh-TW': '沙窩', en: 'Shawo' }, location: { lon: 115.127, lat: 31.69 } },
      { name: { 'zh-TW': '商城', en: 'Shangcheng' }, location: { lon: 115.405, lat: 31.801 } },
      {
        name: { 'zh-TW': '新店（商城南）', en: 'Xindian' },
        location: { lon: 115.25, lat: 31.702 },
      },
    ],
    camera: { target: { lon: 115.266, lat: 31.745 }, distanceKm: 50 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-army-ministry-wuhan-outline',
      'china-handbook-1943',
    ],
  },
  {
    id: 'luoshan',
    startDay: sep(21),
    title: { 'zh-TW': '岡田支隊占領羅山，其後霖雨、補給不順' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，9 月 21 日岡田支隊搶先占領羅山；陸軍省的概要記占領後在羅山西方打擊自信陽增援的敵人，25 日回羅山。日方寫 9 月 17 日起連日霖雨，補給不順；全期戰病患者 25,000 餘、病歿 900（含霍亂 300）。中方手冊說胡宗南部殺敵 5,000 餘，日軍在羅山補充後突破。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '羅山 9 月 21 日，只有第 2 軍的行動目錄另寫 22 日（字跡不確定）。日方沒有寫被擊退，手冊的戰果只有中方一面的說法，兩邊不互相印證。25,000 與 900 是第 2 軍自己的數字，涵蓋整個作戰期間，沒有獨立旁證。',
    },
    places: [
      { name: { 'zh-TW': '羅山', en: 'Loshan' }, location: { lon: 114.525, lat: 32.203 } },
      { name: { 'zh-TW': '信陽', en: 'Sinyang' }, location: { lon: 114.067, lat: 32.126 } },
    ],
    camera: { target: { lon: 114.296, lat: 32.165 }, distanceKm: 60 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'china-handbook-1943',
      'jacar-2nd-army-calendar',
    ],
  },
  {
    id: 'fuchikou',
    startDay: sep(24),
    endDay: oct(4),
    title: { 'zh-TW': '波田支隊占領富池口，續攻半壁山' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，波田支隊的一部 9 月 23 日在海軍航空隊協力下突破米姿山附近的陣地，24 日奪取富池口；10 月 4 日與海軍陸戰隊協力攻略半壁山。陸軍省的概要同記 9 月 24 日、10 月 4 日。中方手冊說 9 月 24 日富池口要塞失守，日軍攻擊時大量使用毒氣。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '9 月 24 日日、中兩方一致。這一戰的毒氣只見於中方手冊。富池口取富池鎮、半壁山取半壁山社區，都是推斷的約略位置，山頭本身的位置沒有查到。',
    },
    places: [
      { name: { 'zh-TW': '富池口', en: 'Fuchihkow' }, location: { lon: 115.435, lat: 29.858 } },
      { name: { 'zh-TW': '半壁山', en: 'Panpishan' }, location: { lon: 115.42, lat: 29.898 } },
    ],
    camera: { target: { lon: 115.428, lat: 29.878 }, distanceKm: 40 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'china-handbook-1943',
    ],
  },
  {
    id: 'wanjialing',
    startDay: sep(25),
    endDay: oct(17),
    title: { 'zh-TW': '第 106 師團在萬家嶺一帶被圍與解圍' },
    summary: {
      'zh-TW':
        '日方記載：第 106 師團 9 月 25 日午後起迂迴，放棄了補給；專論說 10 月 6 日以後被優勢的敵軍包圍；第 11 軍的戰鬥詳報記 12 日被壓縮在東西約 1 公里、南北約 3 公里的圈內。10 月 8 日軍令第 27 師團一部反轉、從背後攻擊，17 日鈴木支隊與師團連絡。中方手冊說 10 月 10 日有多達四個聯隊的日軍在 Wankuling 被消滅。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '日方文件不用「萬家嶺」，寫「萬家岑」「面前山」，戰後日本軍官替美軍寫的專論作 Leimingkuliu。解圍的是第 27 師團的佐枝支隊與第 17 師團的鈴木支隊。日方沒有給損失數字，讀過的來源裡中方的說法只有手冊一份。地圖上的點取德安正西 18 公里（詳報寫面前山、萬家岑在德安西方十八公里），是推算的約略位置。',
    },
    places: [
      { name: { 'zh-TW': '萬家嶺', en: 'Wanjialing' }, location: { lon: 115.581, lat: 29.315 } },
    ],
    camera: { target: { lon: 115.581, lat: 29.315 }, distanceKm: 60 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-11th-army-outline',
      'jm-179',
      'china-handbook-1943',
    ],
  },
  {
    id: 'ruoxi',
    startDay: oct(5),
    title: { 'zh-TW': '第 27 師團占領箬溪' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 27 師團 9 月 12 日夜起夜行軍，16 日早晨攻擊，29 日到天橋河，10 月 5 日 3 時乘月明占有箬溪附近的要地。陸軍省的概要記 10 月 5 日未明突入箬溪；戰後日本軍官替美軍寫的專論記第 27 師團 10 月 5 日占領箬溪。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '軍的概要把 9 月 16 日與「進出箬溪」寫在同一句，與 10 月 5 日不同，這裡採三份一致的 10 月 5 日。「箬溪」詳報寫作「若溪」。箬溪的位置沒有查到，地圖上沒有標。',
    },
    places: [],
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-11th-army-outline',
    ],
  },
  {
    id: 'xinyang',
    startDay: oct(6),
    endDay: oct(12),
    title: { 'zh-TW': '柳林切斷京漢線，岡田支隊占領信陽' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，10 月 2 日軍決定自羅山北方推進第 3 師團、速取信陽；6 日岡田支隊配屬第 3 師團，11 日到信陽東郊，12 日攻略信陽；陸軍省記 12 日 12 時完全占領。陸軍省又記桑田部隊 10 月 6 日在柳林鎮（信陽南約 20 公里）附近遮斷京漢線。中方手冊說信陽 10 月 12 日撤出。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '柳林的日期：陸軍省與行動目錄寫 6 日，概要那一行日期字跡不清；10 月 10 日是主力到信陽西南高地的日子。占信陽的主要是岡田支隊。柳林取京漢線上柳林站一帶，在信陽南方約 20 公里，是約略位置。',
    },
    places: [
      { name: { 'zh-TW': '信陽', en: 'Sinyang' }, location: { lon: 114.067, lat: 32.126 } },
      { name: { 'zh-TW': '羅山', en: 'Loshan' }, location: { lon: 114.525, lat: 32.203 } },
      { name: { 'zh-TW': '柳林', en: 'Liulin' }, location: { lon: 114.092, lat: 31.952 } },
    ],
    camera: { target: { lon: 114.296, lat: 32.078 }, distanceKm: 80 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-2nd-army-calendar',
      'china-handbook-1943',
    ],
  },
  {
    id: 'qichun',
    startDay: oct(8),
    title: { 'zh-TW': '志摩支隊占領蘄春' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，志摩支隊 10 月 8 日清晨進入蘄春；陸軍省的概要記，一部 8 日占領蘄春，主力 9 日入城；戰後日本軍官替美軍寫的專論與《中國年鑑》也記 10 月 8 日。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '座標取蘄州鎮，1938 年的蘄春縣城在這裡（依地名查證文件）；是近似位置。占領的是志摩支隊，不是第 6 師團。',
    },
    places: [
      { name: { 'zh-TW': '蘄春（蘄州）', en: 'Chichun' }, location: { lon: 115.338, lat: 30.077 } },
    ],
    camera: { target: { lon: 115.338, lat: 30.077 }, distanceKm: 50 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'china-year-book-1939',
    ],
  },
  {
    id: 'canton',
    startDay: oct(12),
    endDay: oct(21),
    title: { 'zh-TW': '日軍在大亞灣登陸，廣州失守' },
    summary: {
      'zh-TW':
        '戰後日本軍官替美軍寫的兩份專論記，日軍 10 月 12 日在大亞灣登陸，21 日占領廣州。第 2 軍的概要寫 20 日廣東（廣州）就已陷落，並說武漢周邊之敵戰意喪失；陸軍省的概要稱此為對武漢前線之敵的精神打擊。蔣中正 10 月 31 日的文告說敵人「發動華南之侵略」。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '廣州失守日兩說：21 日（兩份戰後專論）與 20 日（第 2 軍概要）；戰意喪失是日方的判斷。事情發生在廣東，不在地圖範圍內，地圖上標的是受影響的漢口。',
    },
    places: [{ name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } }],
    camera: { target: { lon: 114.273, lat: 30.581 }, distanceKm: 400 },
    sourceIds: [
      'jm-179',
      'jm-70',
      'jacar-2nd-army-outline',
      'jacar-army-ministry-wuhan-outline',
      'chiang-message-1938-10-31',
    ],
  },
  {
    id: 'pursuit-to-hankou',
    startDay: oct(17),
    endDay: oct(24),
    title: { 'zh-TW': '第 6 師團自廣濟追擊，經浠水、新洲到黃陂' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 6 師團 10 月 17 日察知敵退，自廣濟追擊，20 日到浠水線；先遣隊（佐野部隊）21 日 17 時到竹瓦店，23 日 18 時到新洲，24 日 16 時 45 分到黃坡，25 日 9 時到橫店。陸軍省的概要記 21 日蘄水、23 日新洲、24 日黃坡。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '時刻只屬於先遣隊，不是師團主力。黃陂（黃坡）的日期有三說：24 日（日方）、23 日（年鑑）、25 日（中方手冊）。竹瓦店取今日的竹瓦鎮，是依名稱推定的約略位置；黃坡道上的新店位置不確定，地圖上沒有標。',
    },
    places: [
      {
        name: { 'zh-TW': '浠水（蘄水）', en: 'Kishui (Hsishui)' },
        location: { lon: 115.261, lat: 30.441 },
      },
      { name: { 'zh-TW': '竹瓦店', en: 'Zhuwadian' }, location: { lon: 115.12, lat: 30.597 } },
      { name: { 'zh-TW': '新洲', en: 'Hsinchow' }, location: { lon: 114.799, lat: 30.85 } },
      {
        name: { 'zh-TW': '黃陂（黃坡）', en: 'Hwangpei' },
        location: { lon: 114.376, lat: 30.869 },
      },
    ],
    camera: { target: { lon: 114.819, lat: 30.655 }, distanceKm: 150 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'china-year-book-1939',
      'china-handbook-1943',
    ],
  },
  {
    id: 'yangxin',
    startDay: oct(18),
    title: { 'zh-TW': '波田支隊占領陽新' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 11 軍 10 月 17 日令波田支隊以一部攻略陽新。陸軍省的概要記，「石本、平田」兩部隊以一部「翌十八日陽新を占領」；戰後日本軍官替美軍寫的專論記波田支隊占領陽新，日期的掃描文字讀作「lS October」。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '占領部隊的番號，來源只寫「石本、平田」等人名稱呼，這裡不當番號。詳報另記第 27 師團一部 10 月下旬留在「陽新鎮」附近，是否同一處沒有確認。座標是縣城興國鎮，未驗證。',
    },
    places: [
      { name: { 'zh-TW': '陽新', en: 'Yanghsin' }, location: { lon: 115.203, lat: 29.843 } },
    ],
    camera: { target: { lon: 115.203, lat: 29.843 }, distanceKm: 50 },
    sourceIds: ['jacar-11th-army-report', 'jacar-army-ministry-wuhan-outline', 'jm-179'],
  },
  {
    id: 'daye-echeng',
    startDay: oct(21),
    endDay: oct(23),
    title: { 'zh-TW': '日軍沿江南岸進抵大冶、鄂城' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，高品支隊 10 月 21 日朝自石灰窯出發，22 日進入鄂城；波田支隊 20 日夕攻略大冶鐵山鑛廠附近，23 日出發，當夕到鄂城。陸軍省的概要記 21 日占領大冶縣城；戰後日本軍官替美軍寫的專論記波田支隊 21 日占領大冶，25 日占領葛店。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '詳報另有一句寫波田支隊 10 月 23 日到葛店附近，與同一份文件寫的 23 日傍晚到鄂城、25 日突破葛店矛盾；軍的概要寫 24 日突破葛店。座標是各市區點，近似。',
    },
    places: [
      { name: { 'zh-TW': '大冶', en: 'Tayeh' }, location: { lon: 114.967, lat: 30.098 } },
      { name: { 'zh-TW': '鄂城', en: 'Ocheng' }, location: { lon: 114.887, lat: 30.403 } },
      { name: { 'zh-TW': '葛店', en: 'Kotien' }, location: { lon: 114.633, lat: 30.537 } },
    ],
    camera: { target: { lon: 114.8, lat: 30.317 }, distanceKm: 70 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-11th-army-outline',
    ],
  },
  {
    id: 'across-the-dabie',
    startDay: oct(24),
    endDay: oct(27),
    title: { 'zh-TW': '第 16、第 13 師團越過大別山，到麻城、黃安' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，第 16 師團 10 月 24 日在小界嶺越過省境，25 日到麻城，26 日宋埠，27 日黃安；陸軍省的概要與戰後日本軍官替美軍寫的專論也記 25 日麻城、26 日宋埠。第 13 師團 22 日起突破省境，28 日到麻城東北方，再轉宋埠。美國領事 10 月 24 日電報說，廣西軍自大別山向西撤往襄陽。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '小界嶺越境日三說：24 日（概要）、23 日（陸軍省）、25 日（行動目錄）。小界嶺取豫鄂省界上同名聚落中最大的一處，是約略位置。專論另記第 16 師團主力 26 日集中在黃安。第 2 軍的文件沒有把「與第 11 軍會合」寫成一件事。',
    },
    places: [
      { name: { 'zh-TW': '小界嶺', en: 'Xiaojieling' }, location: { lon: 115.159, lat: 31.589 } },
      { name: { 'zh-TW': '麻城', en: 'Macheng' }, location: { lon: 115.019, lat: 31.182 } },
      { name: { 'zh-TW': '宋埠', en: 'Sungfou' }, location: { lon: 114.801, lat: 31.074 } },
      { name: { 'zh-TW': '黃安', en: 'Huangan' }, location: { lon: 114.598, lat: 31.275 } },
    ],
    camera: { target: { lon: 114.879, lat: 31.331 }, distanceKm: 100 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-2nd-army-calendar',
      'frus-1938-v3',
    ],
  },
  {
    id: 'withdrawal',
    startDay: oct(24),
    endDay: oct(25),
    title: { 'zh-TW': '第 11 軍奉命入武漢三鎮，中方宣布撤出' },
    summary: {
      'zh-TW':
        '第 11 軍的戰鬥詳報記，10 月 24 日軍收到派遣軍入武漢三鎮的命令，部署第 6 師團進漢口、波田支隊先進武昌再渡江進漢陽。美國總領事的電報記，10 月 25 日市長離開、文官已離或將離，軍事委員會發言人宣布中國已決定撤出武漢；中方手冊說是按計畫撤出。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '誰下令撤出、蔣離開漢口的日期，讀過的來源沒有寫（美國的電報只寫 10 月 22 日朱德到漢口與他會談）。電報 22 日已說中方主力正撤出。撤退前的破壞，只有年鑑一句字跡殘缺的記載與蔣文告的「焦土」一句。',
    },
    places: [
      { name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } },
      { name: { 'zh-TW': '武昌', en: 'Wuchang' }, location: { lon: 114.301, lat: 30.545 } },
      { name: { 'zh-TW': '漢陽', en: 'Hanyang' }, location: { lon: 114.265, lat: 30.55 } },
    ],
    camera: { target: { lon: 114.283, lat: 30.563 }, distanceKm: 40 },
    sourceIds: [
      'jacar-11th-army-report',
      'frus-1938-v3',
      'china-handbook-1943',
      'china-year-book-1939',
      'chiang-message-1938-10-31',
    ],
  },
  {
    id: 'anlu',
    startDay: oct(24),
    endDay: oct(30),
    title: { 'zh-TW': '第 2 軍南下，應山、安陸、花園、應城' },
    summary: {
      'zh-TW':
        '第 2 軍的概要記，10 月 24 日岡田支隊進出應山，26 日午後到達「德安」（日軍文件作德安，即湖北安陸），28 日朝完全占領，30 日突進應城；岡田支隊並在德安東方邀擊西進的敵大部隊，岩崎、上村、酒井各支隊相繼進到花園附近。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '花園日期有 28、29 日之別；孝感，行動目錄有 29 日與 31 日兩種寫法；廣水沒有占領日期，所以不列。花園座標只有一份百科來源，是近似。',
    },
    places: [
      { name: { 'zh-TW': '應山', en: 'Yingshan' }, location: { lon: 113.829, lat: 31.619 } },
      {
        name: { 'zh-TW': '安陸（日軍文件作德安）', en: 'Anlu' },
        location: { lon: 113.678, lat: 31.258 },
      },
      { name: { 'zh-TW': '花園', en: 'Hwayuan' }, location: { lon: 113.967, lat: 31.25 } },
      { name: { 'zh-TW': '應城', en: 'Yingcheng' }, location: { lon: 113.568, lat: 30.943 } },
    ],
    camera: { target: { lon: 113.767, lat: 31.281 }, distanceKm: 100 },
    sourceIds: [
      'jacar-2nd-army-outline',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-2nd-army-maps',
      'jacar-2nd-army-calendar',
    ],
  },
  {
    id: 'hankou',
    startDay: oct(25),
    title: { 'zh-TW': '第 6 師團進入漢口東北角' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 6 師團渡過漢口東北方的水流，10 月 25 日 17 時 30 分進入漢口東北角；陸軍省的概要寫 16 時占領漢口東北部。美國總領事的電報記，26 日日本驅逐艦等已抵漢口，日軍圍住前租界區各門要求入內；25 日的電報記約 100 名警察留下、聽命於難民區委員會。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '詳報記當天渡河時「特種煙利用」，讀過的日軍文件裡只有這一句。進入時刻 17:30 與 16:00 兩說；海軍到達日：陸軍省的概要寫志摩部隊 25 日傍晚與海軍部隊一同到漢口附近，美國電報與年鑑記 26 日。',
    },
    places: [
      { name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } },
      { name: { 'zh-TW': '陽邏', en: 'Yanglo' }, location: { lon: 114.556, lat: 30.661 } },
    ],
    camera: { target: { lon: 114.415, lat: 30.621 }, distanceKm: 50 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'frus-1938-v3',
      'china-year-book-1939',
    ],
  },
  {
    id: 'wuchang-hanyang',
    startDay: oct(26),
    endDay: oct(27),
    title: { 'zh-TW': '波田支隊進入武昌，高品支隊攻略漢陽' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，波田支隊 10 月 26 日 5 時進入武昌，27 日以高品支隊攻略漢陽；陸軍省的概要記武昌 26 日 8 時、漢陽 27 日 17 時 20 分掃蕩完畢。《中國年鑑》記武昌 26 日清晨被進入，漢陽 26 日下午占領完成。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '武昌進入時刻 5 時與 8 時兩說（後者可能指先頭部隊）；漢陽 27 日（日方）與 26 日（年鑑）。座標是區的中心點，近似。',
    },
    places: [
      { name: { 'zh-TW': '武昌', en: 'Wuchang' }, location: { lon: 114.301, lat: 30.545 } },
      { name: { 'zh-TW': '漢陽', en: 'Hanyang' }, location: { lon: 114.265, lat: 30.55 } },
    ],
    camera: { target: { lon: 114.283, lat: 30.547 }, distanceKm: 40 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jacar-11th-army-outline',
      'china-year-book-1939',
      'jm-179',
    ],
  },
  {
    id: 'yuehan-railway-cut',
    startDay: oct(27),
    endDay: oct(28),
    title: { 'zh-TW': '粵漢線被切斷，第 101 師團攻略德安' },
    summary: {
      'zh-TW':
        '戰鬥詳報記，第 27 師團 10 月 27 日 14 時 40 分到橫溝橋附近切斷粵漢線，28 日攻略咸寧；第 9 師團 27 日 17 時到賀勝橋切斷粵漢線。第 101 師團 27 日攻略（江西）德安；陸軍省記 12 時 30 分突入縣城東北角，傍晚完全攻略。《中國年鑑》寫德安看來守到 26 日才被攻下。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '德安 27 日（日方）與 26 日（年鑑）兩說。第 2 軍文件裡的「德安」是湖北的安陸，不是這裡的江西德安。橫溝橋座標沒有取得。',
    },
    places: [
      { name: { 'zh-TW': '賀勝橋', en: 'Hoshengchiao' }, location: { lon: 114.36, lat: 30.029 } },
      { name: { 'zh-TW': '咸寧', en: 'Hsienning' }, location: { lon: 114.312, lat: 29.867 } },
      { name: { 'zh-TW': '德安（江西）', en: 'Teian' }, location: { lon: 115.766, lat: 29.315 } },
    ],
    camera: { target: { lon: 115.039, lat: 29.672 }, distanceKm: 180 },
    sourceIds: [
      'jacar-11th-army-report',
      'jacar-army-ministry-wuhan-outline',
      'jm-179',
      'jacar-11th-army-outline',
      'china-year-book-1939',
    ],
  },
  {
    id: 'chiang-message',
    startDay: oct(31),
    title: { 'zh-TW': '蔣中正的退出武漢告全國國民書' },
    summary: {
      'zh-TW':
        '蔣中正的〈為國軍退出武漢告全國國民書〉落款 10 月 31 日湖南南嶽，說保衛武漢的意義在阻滯敵軍西進、消耗實力，敵人所得「若非焦土，即為空城」。日方：第 11 軍記作戰期間中方遺棄的屍體約 14 萬 3 千，日軍自己戰死約 7 千、戰傷約 1 萬 9 千；第 2 軍記全期戰死約 2,300。中方手冊說日軍傷亡 20 萬以上。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '數字都是各方自己的說法，涵蓋期間不同，不相加也不比較。文告發自南嶽，不在地圖範圍內。本章時間之外：第 2 軍司令部 11 月 3 日進入漢口，第 11 軍記 11 月 11 日占領岳州。',
    },
    places: [{ name: { 'zh-TW': '漢口', en: 'Hankow' }, location: { lon: 114.273, lat: 30.581 } }],
    camera: { target: { lon: 114.273, lat: 30.581 }, distanceKm: 400 },
    sourceIds: [
      'chiang-message-1938-10-31',
      'jacar-11th-army-outline',
      'jacar-2nd-army-outline',
      'china-handbook-1943',
      'jm-179',
    ],
  },
];
