import { HistoricalEvent } from '../../../core/history/historical-event';
import { oct, sept } from './unit-positions';

/**
 * Event nodes of the Vyazma–Bryansk chapter, in chronological order. Day 0 is 30 September 1941.
 *
 * Every statement here follows docs/research/vyazma-events-verified.md, which records what each
 * source says, the quotations that were checked and where the reference video differs. Do not add
 * or change a fact here without updating that document first.
 *
 * Coordinates are present-day town centres (Russian Wikipedia), not exact battle sites. Camera
 * distances are a presentation choice: far enough that every place of the event is in view.
 */
export const VYAZMA_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'guderian-attacks',
    startDay: sept(30),
    endDay: oct(1),
    title: { 'zh-TW': '古德里安先動手' },
    summary: {
      'zh-TW':
        '9 月 30 日，德軍第 2 裝甲集群從格盧霍夫一帶向東北進攻，比中央集團軍群的其他部隊早兩天。德軍圖集畫的 10 月 1 日晚上，它的第 4 裝甲師已經罩住謝夫斯克。蘇軍最高統帥部 10 月 2 日清晨的指令，把這裡叫做「在格盧霍夫、謝夫斯克一帶突破的敵人」。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日期與出發地出自美國陸軍的官方戰史。各個摩托化軍走哪一路，官方戰史沒有寫；謝夫斯克在 10 月 1 日約中午失守、由哪個軍拿下，只有維基百科的說法，而且彼此不同，這裡沒有採用。',
    },
    places: [
      {
        name: { 'zh-TW': '格盧霍夫', en: 'Hlukhiv (Glukhov)' },
        location: { lon: 33.908, lat: 51.676 },
      },
      { name: { 'zh-TW': '謝夫斯克', en: 'Sevsk' }, location: { lon: 34.494, lat: 52.15 } },
    ],
    camera: { target: { lon: 34.3, lat: 52.0 }, distanceKm: 260 },
    sourceIds: ['dapam', 'okh-atlas', 'stavka-002517'],
  },
  {
    id: 'typhoon',
    startDay: oct(2),
    title: { 'zh-TW': '颱風行動：中央集團軍群的主力進攻' },
    summary: {
      'zh-TW':
        '10 月 2 日，晴天。中央集團軍群的主力發動進攻：第 3 裝甲集群在北，第 4 裝甲集群在中央，兩路從外側繞過集中在維亞濟馬以西的蘇軍。希特勒當天給東線部隊的命令說，今天開始的是這一年最後一場大決戰。依美國陸軍官方戰史，中央集團軍群有 1,929,000 人，其中有大批輔助人員，戰鬥兵力是 78 個師；對面的西方面軍、預備方面軍與布良斯克方面軍合計至少 125 萬人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '北路打在第 30 與第 19 集團軍的接合部、南路打在預備方面軍的第 43 集團軍，這兩點只有維基百科的說法。希特勒的命令讀的是 1941 年 10 月 10 日《紐約時報》刊出的英譯，不是德文原件。',
    },
    places: [
      { name: { 'zh-TW': '羅斯拉夫爾', en: 'Roslavl' }, location: { lon: 32.857, lat: 53.949 } },
      {
        name: { 'zh-TW': '杜霍夫希納', en: 'Dukhovshchina' },
        location: { lon: 32.417, lat: 55.2 },
      },
      { name: { 'zh-TW': '維亞濟馬', en: 'Vyazma' }, location: { lon: 34.285, lat: 55.21 } },
    ],
    camera: { target: { lon: 33.4, lat: 54.6 }, distanceKm: 420 },
    sourceIds: [
      'ziemke',
      'dapam',
      'hitler-order',
      'wehrmachtbericht',
      'wiki-ru-vyazma',
      'wiki-ru-moscow',
      'wiki-de-doppelschlacht',
    ],
  },
  {
    id: 'guards-corps',
    startDay: oct(2),
    title: { 'zh-TW': '最高統帥部在姆岑斯克集結一個軍' },
    summary: {
      'zh-TW':
        '10 月 2 日 5 時 20 分，蘇軍最高統帥部下令組建近衛步兵第 1 軍，由列柳申科少將指揮，直屬統帥部：兩個近衛步兵師、兩個坦克旅（第 4 與第 11）和一個航空群，10 月 5 日以前在姆岑斯克一帶集結完畢，6 日早晨起準備反擊突破的德軍。軍部預定 4 日到姆岑斯克。',
    },
    certainty: 'confirmed',
    places: [
      { name: { 'zh-TW': '姆岑斯克', en: 'Mtsensk' }, location: { lon: 36.575, lat: 53.278 } },
    ],
    camera: { target: { lon: 35.6, lat: 52.8 }, distanceKm: 320 },
    sourceIds: ['stavka-002517'],
  },
  {
    id: 'orel',
    startDay: oct(3),
    title: { 'zh-TW': '奧廖爾失守' },
    summary: {
      'zh-TW':
        '10 月 3 日，德軍進入奧廖爾。德國國防軍 10 月 10 日的公報說，這個鐵路樞紐「從 10 月 3 日起」就在德軍手中；德軍圖集畫的 10 月 4 日晚上，罩住奧廖爾的是第 4 裝甲師。照最高統帥部 2 日的指令，近衛步兵第 1 軍要到 5 日才在姆岑斯克一帶集結完畢。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '俄文維基百科說德軍進城時街上的電車還在行駛；只有維基百科這樣寫，而且同一批條目的細節互有出入，這裡沒有採用。',
    },
    places: [{ name: { 'zh-TW': '奧廖爾', en: 'Oryol' }, location: { lon: 36.083, lat: 52.967 } }],
    camera: { target: { lon: 35.6, lat: 52.7 }, distanceKm: 300 },
    sourceIds: ['wehrmachtbericht', 'okh-atlas', 'wiki-ru-moscow', 'stavka-002517'],
  },
  {
    id: 'kholm-zhirkovsky',
    startDay: oct(3),
    endDay: oct(5),
    title: { 'zh-TW': '博爾金集群在霍爾姆—日爾科夫斯基反擊' },
    summary: {
      'zh-TW':
        '據俄文維基百科，西方面軍為了堵住第 30 集團軍地段的缺口，組成由博爾金指揮的反擊集群，10 月 3 日至 5 日在霍爾姆—日爾科夫斯基一帶攻擊德軍第 3 裝甲集群，沒有達到目的；德文維基百科也記了這次反擊，日期寫的是 3、4 兩日。德軍圖集畫的 10 月 4 日晚上，第 6、第 7 裝甲師就在這一帶。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '反擊的經過只有維基百科與一個業餘戰史網站的說法；集群有幾個坦克旅，俄文維基百科列四個、德文維基百科列三個。蘇方稱擊毀德軍坦克 59 輛，德文維基百科註明這是蘇方的說法。',
    },
    places: [
      {
        name: { 'zh-TW': '霍爾姆—日爾科夫斯基', en: 'Kholm-Zhirkovsky' },
        location: { lon: 33.467, lat: 55.517 },
      },
    ],
    camera: { target: { lon: 33.5, lat: 55.4 }, distanceKm: 240 },
    sourceIds: ['wiki-ru-vyazma', 'wiki-de-doppelschlacht', 'lexikon-wehrmacht', 'okh-atlas'],
  },
  {
    id: 'southern-breakthrough',
    startDay: oct(4),
    endDay: oct(5),
    title: { 'zh-TW': '南路突破：基洛夫、斯帕斯—傑緬斯克、尤赫諾夫' },
    summary: {
      'zh-TW':
        '據俄文維基百科，10 月 4 日傍晚以前斯帕斯—傑緬斯克與基洛夫失守，5 日上午尤赫諾夫失守。德軍圖集畫的 10 月 4 日晚上，第 10 裝甲師已在莫薩利斯克；6 日晚上，黨衛軍「帝國」師的主力在尤赫諾夫。尤赫諾夫在維亞濟馬的東南方，從這裡沿公路往東北是梅登與小雅羅斯拉韋茨。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '三地失守的日期只有維基百科與業餘戰史網站的說法。佔領尤赫諾夫的是第 40 還是第 57 摩托化軍，來源說法不同；圖集在 6 日晚上畫在那裡的是「帝國」師。傘兵在烏格拉河炸橋擋了一天的說法只有俄文維基百科的「莫斯科會戰」條目；「波多利斯克學員」條目引的朱可夫回憶卻說橋被德軍奪下。兩說都沒有採用。',
    },
    places: [
      { name: { 'zh-TW': '基洛夫', en: 'Kirov' }, location: { lon: 34.3, lat: 54.083 } },
      {
        name: { 'zh-TW': '斯帕斯—傑緬斯克', en: 'Spas-Demensk' },
        location: { lon: 34.019, lat: 54.41 },
      },
      { name: { 'zh-TW': '莫薩利斯克', en: 'Mosalsk' }, location: { lon: 34.983, lat: 54.483 } },
      { name: { 'zh-TW': '尤赫諾夫', en: 'Yukhnov' }, location: { lon: 35.233, lat: 54.75 } },
    ],
    camera: { target: { lon: 34.6, lat: 54.45 }, distanceKm: 260 },
    sourceIds: [
      'wiki-ru-moscow',
      'wiki-ru-vyazma',
      'wiki-ru-cadets',
      'lexikon-wehrmacht',
      'okh-atlas',
    ],
  },
  {
    id: 'withdrawal-permitted',
    startDay: oct(5),
    endDay: oct(6),
    title: { 'zh-TW': '最高統帥部准許西方面軍後撤' },
    summary: {
      'zh-TW':
        '據德文維基百科，西方面軍司令科涅夫在 10 月 4 日請求把部隊撤到格扎茨克—維亞濟馬一線；最高統帥部到 5 日下午才決定：准許退到勒熱夫—維亞濟馬一線，並把預備方面軍的第 31、第 32 集團軍交給他。俄文維基百科也寫統帥部 5 日批准後撤、交付這兩個集團軍，並寫撤退的命令 6 日下達；部隊正在激戰，指揮又部分中斷，撤不下來。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '統帥部這道指令的原文與編號沒有找到，經過只有兩種語言的維基百科說法。參考影片說統帥部 6 日批准布良斯克方面軍後撤；德文維基百科寫的是葉廖緬科 5 日報告必須東撤，到 6 日早晨沒有得到答覆；俄文維基百科的「奧廖爾—布良斯克戰役」條目則寫統帥部准許它在 5 日到 6 日的夜裡後撤，只是命令傳了很久。',
    },
    places: [],
    sourceIds: ['wiki-de-doppelschlacht', 'wiki-ru-vyazma', 'wiki-ru-orel-bryansk'],
  },
  {
    id: 'bryansk-falls',
    startDay: oct(6),
    title: { 'zh-TW': '布良斯克與卡拉切夫失守' },
    summary: {
      'zh-TW':
        '據俄文維基百科，10 月 6 日德軍第 17 裝甲師從背後進入布良斯克，第 18 裝甲師當天早上拿下卡拉切夫。德軍圖集畫的 6 日晚上，第 18 裝甲師在卡拉切夫。據德文維基百科，這天中午德軍戰車出現在布良斯克方面軍指揮所附近，司令葉廖緬科帶著三輛戰車和少數步兵脫身，方面軍一度沒有統一的指揮。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW': '日期與師的番號只有維基百科的說法。葉廖緬科脫身的經過只有德文維基百科。',
    },
    places: [
      { name: { 'zh-TW': '布良斯克', en: 'Bryansk' }, location: { lon: 34.367, lat: 53.25 } },
      { name: { 'zh-TW': '卡拉切夫', en: 'Karachev' }, location: { lon: 34.983, lat: 53.117 } },
    ],
    camera: { target: { lon: 34.6, lat: 53.1 }, distanceKm: 260 },
    sourceIds: ['wiki-ru-moscow', 'wiki-de-doppelschlacht', 'okh-atlas'],
  },
  {
    id: 'first-snow',
    startDay: oct(6),
    endDay: oct(7),
    title: { 'zh-TW': '第一場雪，然後是泥' },
    summary: {
      'zh-TW':
        '10 月 6 日夜裡下了第一場雪。7 日起秋雨把地面變成泥海；之後雨雪交替，加上車輛的輾壓，道路愈陷愈深。美國陸軍的官方戰史寫道，10 月 7 日到 20 日，對敗退敵人的急追，慢慢變成在雨、雪與泥裡拚命往前挪。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '下雪與下雨的日期出自兩本官方戰史。泥濘從哪一天起明顯拖慢作戰，來源沒有一致的說法；德文維基百科寫的是 10 月 13 日起。',
    },
    places: [],
    sourceIds: ['ziemke', 'dapam', 'wiki-de-doppelschlacht'],
  },
  {
    id: 'mtsensk',
    startDay: oct(6),
    endDay: oct(12),
    title: { 'zh-TW': '奧廖爾到姆岑斯克：五十公里走了九天' },
    summary: {
      'zh-TW':
        '德軍 10 月 3 日拿下奧廖爾，到 12 日才到達東北方約五十公里的姆岑斯克。德軍圖集上，第 4 裝甲師最前面的符號 6 日、7 日、9 日晚上都還在奧廖爾與姆岑斯克之間，13 日晚上才畫在姆岑斯克。據俄文維基百科，擋在這條公路上的是近衛步兵第 1 軍，卡圖科夫的坦克第 4 旅趕到後用伏擊的打法；德文維基百科寫第 4 裝甲師 10 月 6 日在姆岑斯克前面中了這個旅的埋伏。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '「10 月 12 日到達姆岑斯克」出自美國陸軍官方戰史；德文維基百科也寫 12 日，俄文維基百科的姆岑斯克條目寫 11 日，參考影片說 10 日。卡圖科夫旅伏擊的經過與 10 月 6 日這個日期，只有維基百科的說法。',
    },
    places: [
      { name: { 'zh-TW': '奧廖爾', en: 'Oryol' }, location: { lon: 36.083, lat: 52.967 } },
      { name: { 'zh-TW': '姆岑斯克', en: 'Mtsensk' }, location: { lon: 36.575, lat: 53.278 } },
    ],
    camera: { target: { lon: 36.3, lat: 53.1 }, distanceKm: 170 },
    sourceIds: [
      'ziemke',
      'okh-atlas',
      'wiki-ru-orel-bryansk',
      'wiki-de-doppelschlacht',
      'wiki-ru-mtsensk',
    ],
  },
  {
    id: 'vyazma-pocket',
    startDay: oct(7),
    title: { 'zh-TW': '維亞濟馬的包圍圈合攏' },
    summary: {
      'zh-TW':
        '10 月 7 日，維亞濟馬的包圍圈合攏；據俄文維基百科，會合的是從北邊來的第 7 裝甲師（第 3 裝甲集群）與從南邊來的第 10 裝甲師（第 4 裝甲集群）。德軍圖集 6 日晚上的紅線在東邊還開著口，7 日晚上畫成合起來的一圈。美國陸軍官方戰史寫道，開始進攻不到一星期，德軍就在維亞濟馬以西圍住六個蘇軍集團軍；8 日，德國國防軍的公報宣布維亞濟馬一帶有幾個蘇軍集團軍被圍。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '被圍的集團軍有幾個，各家算法不同：官方戰史寫六個；俄文維基百科寫被圍的是第 19、20、24、32 集團軍與博爾金集群的大部分，連同旁邊幾個小包圍圈共四個集團軍的司令部、37 個師。德文維基百科說德軍 7 日上午 10 時 30 分以前進入維亞濟馬，只有它這樣寫。',
    },
    places: [
      { name: { 'zh-TW': '維亞濟馬', en: 'Vyazma' }, location: { lon: 34.285, lat: 55.21 } },
    ],
    camera: { target: { lon: 33.9, lat: 55.1 }, distanceKm: 260 },
    sourceIds: [
      'ziemke',
      'okh-atlas',
      'wehrmachtbericht',
      'wiki-ru-vyazma',
      'wiki-de-doppelschlacht',
      'wiki-ru-moscow',
    ],
  },
  {
    id: 'gzhatsk',
    startDay: oct(9),
    title: { 'zh-TW': '格扎茨克失守' },
    summary: {
      'zh-TW':
        '據俄文維基百科，10 月 9 日黨衛軍「帝國」師的前遣支隊佔領格扎茨克，這裡在維亞濟馬以東的莫斯科公路與鐵路上。德軍圖集畫的 9 日晚上，「帝國」師就在格扎茨克；7 日晚上它還沒到。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '9 日這個日期只有俄文維基百科；圖集只能說明它是在 7 日晚上到 9 日晚上之間到的。格扎茨克今天叫加加林。',
    },
    places: [
      {
        name: { 'zh-TW': '格扎茨克', en: 'Gzhatsk (now Gagarin)' },
        location: { lon: 35.0, lat: 55.55 },
      },
    ],
    camera: { target: { lon: 34.8, lat: 55.4 }, distanceKm: 240 },
    sourceIds: ['wiki-ru-moscow', 'okh-atlas'],
  },
  {
    id: 'bryansk-pockets',
    startDay: oct(9),
    endDay: oct(16),
    title: { 'zh-TW': '布良斯克南北的兩個包圍圈' },
    summary: {
      'zh-TW':
        '布良斯克方面軍的三個集團軍被分割在布良斯克的南邊與北邊。德國國防軍 10 月 9 日的公報說，布良斯克一帶也有三個集團軍等著被殲滅；15 日的公報說布良斯克以北的包圍圈已被擊潰，以南的森林還在清剿。德軍圖集 13 日與 16 日晚上都畫著兩圈：特魯布切夫斯克一帶的一圈寫第 3、第 13 集團軍，布良斯克以東的一小圈寫第 50 集團軍。美國陸軍官方戰史寫道，這裡的戰鬥把德軍第 2 集團軍與第 2 裝甲集群的一部分拖到這個月的第三個星期快結束，許多蘇軍最後走了出去，或是躲進森林。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '南圈 10 月 9 日、北圈 12 日合攏，這兩個日期只有德文維基百科。布良斯克這邊的被俘人數，官方戰史寫約十萬，沒有採用其他數字。',
    },
    places: [
      {
        name: { 'zh-TW': '特魯布切夫斯克', en: 'Trubchevsk' },
        location: { lon: 33.767, lat: 52.583 },
      },
      { name: { 'zh-TW': '布良斯克', en: 'Bryansk' }, location: { lon: 34.367, lat: 53.25 } },
    ],
    camera: { target: { lon: 34.4, lat: 52.9 }, distanceKm: 260 },
    sourceIds: ['ziemke', 'wehrmachtbericht', 'okh-atlas', 'wiki-de-doppelschlacht'],
  },
  {
    id: 'zhukov',
    startDay: oct(10),
    title: { 'zh-TW': '朱可夫接掌合併後的西方面軍' },
    summary: {
      'zh-TW':
        '10 月 10 日，最高統帥部把西方面軍與預備方面軍合併，交給從列寧格勒緊急召回的朱可夫。他的任務是用維亞濟馬包圍圈裡出來的人、剛徵召的新兵，和從別的地段與西伯利亞趕來的少數老部隊，守住莫扎伊斯克防線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日期與任務出自美國陸軍官方戰史；最高統帥部第 002844 號指令只讀到檔案目錄上的標題，沒有讀到內文。科涅夫改任副司令的說法只有俄文維基百科。',
    },
    places: [],
    sourceIds: ['ziemke', 'stavka-002844', 'wiki-ru-moscow'],
  },
  {
    id: 'mozhaisk-line',
    startDay: oct(10),
    endDay: oct(16),
    title: { 'zh-TW': '莫扎伊斯克防線上的戰鬥' },
    summary: {
      'zh-TW':
        '據俄文維基百科：波多利斯克兩所軍校的學員 10 月 10 日起在伊林斯科耶擋住沿公路來的德軍，16 日這一段被攻下；原本駐在遠東的步兵第 32 師 12 日晚上在博羅季諾接戰，守到 18 日；博羅夫斯克 14 日失守。德軍圖集畫的 16 日晚上，第 10 裝甲師與「帝國」師還在莫扎伊斯克以西，第 57 摩托化軍最前面的師在博羅夫斯克一帶。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '這些戰鬥的日期與部隊都只有維基百科的說法，細節多出自紀念性的文字。梅登失守，俄文維基百科的兩個條目一個寫 10 日夜、一個寫 12 日，參考影片說 11 日。莫扎伊斯克與小雅羅斯拉韋茨到 10 月 18 日才失守，在這一章的範圍之後。',
    },
    places: [
      { name: { 'zh-TW': '博羅季諾', en: 'Borodino' }, location: { lon: 35.821, lat: 55.527 } },
      { name: { 'zh-TW': '伊林斯科耶', en: 'Ilyinskoye' }, location: { lon: 36.167, lat: 54.976 } },
      { name: { 'zh-TW': '博羅夫斯克', en: 'Borovsk' }, location: { lon: 36.483, lat: 55.2 } },
    ],
    camera: { target: { lon: 36.1, lat: 55.25 }, distanceKm: 230 },
    sourceIds: [
      'wiki-ru-mozhaisk',
      'wiki-ru-cadets',
      'wiki-ru-32sd',
      'wiki-ru-moscow',
      'okh-atlas',
    ],
  },
  {
    id: 'kaluga',
    startDay: oct(12),
    endDay: oct(13),
    title: { 'zh-TW': '卡盧加失守' },
    summary: {
      'zh-TW':
        '德軍第 4 集團軍的部隊進入莫扎伊斯克防線南端的卡盧加：多數來源寫 10 月 12 日，也有寫 13 日的。德軍圖集畫的 13 日晚上，第 17 與第 260 步兵師各有一部在卡盧加。國防軍 16 日的公報說，卡盧加與加里寧「幾天以來」已在德軍手中。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '12 日見於俄文維基百科「莫斯科會戰」「波多利斯克學員」兩個條目與德文維基百科，13 日見於俄文維基百科「莫扎伊斯克—小雅羅斯拉韋茨戰役」；這裡採 12 日至 13 日。進城的是第 12 還是第 13 軍，維基百科的條目說法不同。',
    },
    places: [{ name: { 'zh-TW': '卡盧加', en: 'Kaluga' }, location: { lon: 36.267, lat: 54.533 } }],
    camera: { target: { lon: 35.9, lat: 54.6 }, distanceKm: 230 },
    sourceIds: [
      'wiki-ru-moscow',
      'wiki-ru-cadets',
      'wiki-ru-mozhaisk',
      'wiki-de-moskau',
      'okh-atlas',
      'wehrmachtbericht',
    ],
  },
  {
    id: 'vyazma-pocket-ends',
    startDay: oct(13),
    endDay: oct(14),
    title: { 'zh-TW': '德方宣布維亞濟馬的包圍圈已被消滅' },
    summary: {
      'zh-TW':
        '德國國防軍 10 月 13 日的公報說，消滅維亞濟馬被圍部隊的戰鬥「即將結束」；14 日的公報宣布這些部隊「已經徹底被殲滅」。德軍圖集 13 日晚上的那一張，維亞濟馬一帶已經沒有大的紅圈，只剩幾個幾公里大的紅色小記號，用引線接到一個寫著第 19、20、24、30 集團軍的方框。依美國陸軍官方戰史，德方最後統計維亞濟馬包圍圈的俘虜是 663,000 人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '俘虜人數各家不同：同屬美國陸軍的另一本官方戰史寫兩個包圍圈合計 658,000 人，參考影片說 67 萬人。據維基百科，被圍部隊 10 月 10 日至 12 日幾次突圍，最後的部隊到 20 日前後才停止抵抗；第 19 集團軍司令盧金重傷被俘，也只有俄文維基百科記載。',
    },
    places: [
      { name: { 'zh-TW': '維亞濟馬', en: 'Vyazma' }, location: { lon: 34.285, lat: 55.21 } },
    ],
    camera: { target: { lon: 33.9, lat: 55.1 }, distanceKm: 260 },
    sourceIds: [
      'wehrmachtbericht',
      'okh-atlas',
      'ziemke',
      'dapam',
      'wiki-ru-vyazma',
      'wiki-de-doppelschlacht',
    ],
  },
  {
    id: 'kalinin',
    startDay: oct(14),
    title: { 'zh-TW': '加里寧失守' },
    summary: {
      'zh-TW':
        '10 月 14 日，德軍第 3 裝甲集群拿下加里寧（今天的特維爾），莫斯科到列寧格勒的鐵路就經過這裡。德軍圖集畫的 13 日晚上，第 1 裝甲師的一部已在加里寧西南的城外；16 日晚上，德軍的符號罩住全城。美國陸軍官方戰史寫道，莫扎伊斯克防線從這一天開始瓦解。17 日，最高統帥部成立加里寧方面軍，由科涅夫指揮，接手朱可夫的右翼。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '14 日出自美國陸軍官方戰史。俄文維基百科的「加里寧防禦戰役」條目與一個業餘戰史網站（Lexikon der Wehrmacht）寫 17 日；但德國國防軍 16 日的公報已經說加里寧「幾天以來」在德軍手中，這裡沒有採用 17 日。先進城的是哪個師，來源沒有一致的說法。',
    },
    places: [
      {
        name: { 'zh-TW': '加里寧', en: 'Kalinin (now Tver)' },
        location: { lon: 35.922, lat: 56.858 },
      },
    ],
    camera: { target: { lon: 35.5, lat: 56.5 }, distanceKm: 280 },
    sourceIds: [
      'ziemke',
      'okh-atlas',
      'wehrmachtbericht',
      'wiki-de-moskau',
      'wiki-ru-kalinin-defensive',
      'lexikon-wehrmacht',
    ],
  },
  {
    id: 'moscow-evacuation',
    startDay: oct(15),
    endDay: oct(16),
    title: { 'zh-TW': '莫斯科開始疏散' },
    summary: {
      'zh-TW':
        '10 月 15 日，國防委員會以「莫扎伊斯克防線一帶情況不利」為由決議：外國使團當天撤往古比雪夫，最高蘇維埃主席團與政府當天撤離，國防人民委員部的機關去古比雪夫、總參謀部的主力去阿爾扎馬斯；史達林「明天或更晚撤離，看情況而定」。敵軍若出現在莫斯科城門前，就炸毀來不及撤走的工廠、倉庫與機關，以及地鐵的全部電氣設備。美國陸軍官方戰史寫道，加里寧失守在莫斯科引發恐慌與搶劫。10 月 19 日，國防委員會宣布莫斯科自 20 日起戒嚴。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩道決議讀的是原文。恐慌的細節只有維基百科的說法，這裡沒有採用；官方戰史只有一句。戒嚴已在這一章的範圍之後。',
    },
    places: [{ name: { 'zh-TW': '莫斯科', en: 'Moscow' }, location: { lon: 37.617, lat: 55.751 } }],
    camera: { target: { lon: 36.6, lat: 55.6 }, distanceKm: 330 },
    sourceIds: ['gko-801', 'gko-813', 'ziemke'],
  },
];
