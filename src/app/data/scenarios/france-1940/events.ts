import { HistoricalEvent } from '../../../core/history/historical-event';
import { june, may } from './unit-positions';

/**
 * Event nodes of the France 1940 chapter, in chronological order. Day 0 is 10 May 1940.
 *
 * Every statement here follows docs/research/france-events-verified.md, which records what each
 * source says, the quotations that were checked and where the reference video differs. Do not add
 * or change a fact here without updating that document first.
 *
 * Coordinates are present-day town centres (Natural Earth, OpenStreetMap or Wikipedia), not exact
 * battle sites. Camera distances are a presentation choice: far enough that every place of the
 * event is in view.
 */
export const FRANCE_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'invasion',
    startDay: may(10),
    title: { 'zh-TW': '德軍入侵荷蘭、比利時與盧森堡' },
    summary: {
      'zh-TW':
        '5 月 10 日清晨，德軍在西線全面進攻，越過荷蘭、比利時與盧森堡的邊界。B 集團軍群攻向荷蘭與比利時北部，A 集團軍群穿過盧森堡與阿登，C 集團軍群留在馬其諾防線對面。盟軍當天執行代爾河計畫，英法主力北上進入比利時；傍晚英軍的先頭已到瓦夫爾與魯汶之間的代爾河。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '越過邊界的確切時刻沒有在來源原文裡確認，這裡只寫清晨。影片有一處說 5 月 9 日晚上 21 時就發起進攻，沒有來源支持。',
    },
    places: [],
    sourceIds: ['halder', 'ellis', 'doorman', 'belgium-account'],
  },
  {
    id: 'eben-emael',
    startDay: may(10),
    endDay: may(11),
    title: { 'zh-TW': '空降突擊埃本埃美爾要塞' },
    summary: {
      'zh-TW':
        '5 月 10 日清晨，德軍滑翔機部隊降落在艾伯特運河上三座橋的後方，也降落在埃本埃美爾要塞的頂上，從背後奪橋並癱瘓要塞的火砲。比軍奪回並炸毀其中一座，維爾德韋澤爾與弗羅恩霍芬兩座橋留在德軍手中。11 日要塞陷落，比軍決定退往安特衛普到那慕爾一線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '要塞投降的鐘點官方報告沒有寫。第三座橋，比利時官方報告與英國官方戰史寫作 Briedgen，哈爾德日記寫作 Canne，是不是同一座沒有來源明說。',
    },
    places: [
      {
        name: { 'zh-TW': '埃本埃美爾要塞', en: 'Fort Eben-Emael' },
        location: { lon: 5.673, lat: 50.797 },
      },
      {
        name: { 'zh-TW': '維爾德韋澤爾', en: 'Veldwezelt' },
        location: { lon: 5.632, lat: 50.866 },
      },
      {
        name: { 'zh-TW': '弗羅恩霍芬', en: 'Vroenhoven' },
        location: { lon: 5.637, lat: 50.828 },
      },
    ],
    camera: { target: { lon: 5.65, lat: 50.83 }, distanceKm: 150 },
    sourceIds: ['belgium-account', 'ellis', 'halder'],
  },
  {
    id: 'hannut',
    startDay: may(12),
    endDay: may(15),
    title: { 'zh-TW': '阿尼與讓布盧的坦克戰' },
    summary: {
      'zh-TW':
        '5 月 12 日，德軍第 6 集團軍在阿尼一帶與法軍戰車交火，對手是掩護法第 1 集團軍的騎兵軍；哈爾德次日的日記記下，這個方向是第 16 軍的第 3、第 4 裝甲師。法軍邊打邊退，退到讓布盧缺口的主陣地，戰鬥隨後移到那裡。15 日下午主陣地被打開一個缺口，法第 1 集團軍決定後撤。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '12 日在阿尼交火出自哈爾德當天的日記，那一條只寫第 6 集團軍；第 16 軍與兩個裝甲師出自 13 日的日記。法軍騎兵軍後退與 15 日後撤出自英國官方戰史。法軍是第 2、第 3 輕機械化師、阿尼的戰鬥到 14 日為止，只見於維基百科；哈爾德 12 日記的法軍番號是第 1 機械化師。影片說這是 1,500 輛戰車的史上最大坦克戰，找不到出處，這裡不採。',
    },
    places: [
      { name: { 'zh-TW': '阿尼', en: 'Hannut' }, location: { lon: 5.083, lat: 50.667 } },
      { name: { 'zh-TW': '讓布盧', en: 'Gembloux' }, location: { lon: 4.683, lat: 50.567 } },
    ],
    camera: { target: { lon: 4.88, lat: 50.62 }, distanceKm: 170 },
    sourceIds: ['halder', 'ellis', 'belgium-account', 'wiki-hannut'],
  },
  {
    id: 'dinant',
    startDay: may(12),
    endDay: may(13),
    title: { 'zh-TW': '迪南：第 15 摩托化軍渡過默茲河' },
    summary: {
      'zh-TW':
        '5 月 12 日傍晚，第 15 摩托化軍的第 7 裝甲師到達迪南。13 日這個軍在迪南以北的伊瓦爾與日韋附近渡到默茲河西岸；比利時官方報告記德軍早上 7 時在烏鎮進攻，當面的法第 9 集團軍只有先頭部隊就位。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '到達迪南與在西岸站穩出自哈爾德日記。這個軍由霍特指揮，見美國陸軍軍官學校的戰役圖；轄第 5、第 7 裝甲師，見英國官方戰史引用的德軍日誌。兩個師各從哪個渡口過河、幾點開始，只見於維基百科與通俗文章，而且說法不一（法文維基百科：3 時 30 分在布維涅，第 7 裝甲師在迪南、第 5 裝甲師在烏鎮；另有文章說在烏鎮的是第 7 裝甲師），這裡不指定。',
    },
    places: [
      { name: { 'zh-TW': '迪南', en: 'Dinant' }, location: { lon: 4.917, lat: 50.267 } },
      { name: { 'zh-TW': '烏鎮', en: 'Houx' }, location: { lon: 4.883, lat: 50.3 } },
    ],
    camera: { target: { lon: 4.9, lat: 50.28 }, distanceKm: 140 },
    sourceIds: ['halder', 'belgium-account', 'ellis', 'usma-atlas', 'wiki-dinant'],
  },
  {
    id: 'sedan',
    startDay: may(13),
    endDay: may(14),
    title: { 'zh-TW': '色當：德軍渡過默茲河' },
    summary: {
      'zh-TW':
        '5 月 13 日，古德里安的第 19 摩托化軍在色當抵達默茲河。德軍用大規模空襲代替砲兵轟炸，午後步兵強渡，傍晚拿下色當並在對岸站穩；當面是法第 2 集團軍裡幾乎沒有正規軍官的後備師。大批裝甲部隊隨後湧進這個缺口。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '三個渡口（第 1 裝甲師在戈利耶、第 10 裝甲師在瓦德林科特、第 2 裝甲師在棟什里）與各個時刻只見於維基百科轉引的專書，和影片的說法一致，但沒有核對原書。英國官方戰史另說 12 日夜裡已有步兵乘橡皮艇渡河；哈爾德日記記的是 13 日 16 時進攻，比利時官方報告記 17 時拿下色當，這裡採後兩者。影片的火砲數、轟炸架次與「比爾松大恐慌」的細節查不到出處，沒有放。',
    },
    places: [
      { name: { 'zh-TW': '色當', en: 'Sedan' }, location: { lon: 4.939, lat: 49.703 } },
      { name: { 'zh-TW': '棟什里', en: 'Donchery' }, location: { lon: 4.875, lat: 49.697 } },
      {
        name: { 'zh-TW': '瓦德林科特', en: 'Wadelincourt' },
        location: { lon: 4.94, lat: 49.686 },
      },
    ],
    camera: { target: { lon: 4.92, lat: 49.7 }, distanceKm: 130 },
    sourceIds: ['halder', 'ellis', 'belgium-account', 'wiki-sedan'],
  },
  {
    id: 'montherme',
    startDay: may(13),
    endDay: may(15),
    title: { 'zh-TW': '蒙泰梅突破，法第 9 集團軍瓦解' },
    summary: {
      'zh-TW':
        '5 月 13 日，萊因哈特的第 41 摩托化軍在蒙泰梅渡過默茲河，起初只守住很小的橋頭堡。15 日第 6 裝甲師突破，法第 9 集團軍的防線瓦解，德軍先頭向西衝到蒙科爾內一帶。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '13 日在蒙泰梅渡河出自哈爾德日記；16 日清晨前第 6 裝甲師已到利亞爾與蒙科爾內，出自英國官方戰史。橋頭堡起初很小、15 日清晨突破法軍的碉堡線，出自轉述專書的網站，沒有核對原書。影片說兩個法國要塞師當天被全殲，查不到出處。',
    },
    places: [
      { name: { 'zh-TW': '蒙泰梅', en: 'Monthermé' }, location: { lon: 4.739, lat: 49.884 } },
      { name: { 'zh-TW': '蒙科爾內', en: 'Montcornet' }, location: { lon: 4.018, lat: 49.696 } },
    ],
    camera: { target: { lon: 4.38, lat: 49.79 }, distanceKm: 200 },
    sourceIds: ['halder', 'ellis', 'warhistory-meuse'],
  },
  {
    id: 'dutch-capitulation',
    startDay: may(14),
    endDay: may(15),
    title: { 'zh-TW': '鹿特丹遭轟炸，荷蘭投降' },
    summary: {
      'zh-TW':
        '德軍在 5 月 12 日傍晚突破格雷伯山，荷軍 13 日晚退往「荷蘭要塞」。14 日下午德機轟炸鹿特丹市中心，荷軍總司令溫克爾曼當天決定停止抵抗，澤蘭省除外。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '轟炸在 13 時 20 分開始、19 時停火、投降書 15 日上午 10 時在賴斯奧德簽字，都只見於後人整理的記述，沒有找到一手史料，所以沒有寫進上面的說明；地圖上的賴斯奧德是依這些記述標的。澤蘭的戰鬥又持續了幾天，結束的日期各來源不同（5 月 17 日或 19 日）。',
    },
    places: [
      { name: { 'zh-TW': '鹿特丹', en: 'Rotterdam' }, location: { lon: 4.478, lat: 51.922 } },
      { name: { 'zh-TW': '格雷伯山', en: 'Grebbeberg' }, location: { lon: 5.6, lat: 51.954 } },
      { name: { 'zh-TW': '賴斯奧德', en: 'Rijsoord' }, location: { lon: 4.597, lat: 51.851 } },
    ],
    camera: { target: { lon: 4.95, lat: 51.95 }, distanceKm: 220 },
    sourceIds: ['doorman', 'ellis', 'halder', 'war-over-holland'],
  },
  {
    id: 'first-halt',
    startDay: may(16),
    endDay: may(19),
    title: { 'zh-TW': '德軍第一次暫停，戴高樂反擊蒙科爾內' },
    summary: {
      'zh-TW':
        '5 月 16 日，A 集團軍群司令倫德施泰特擔心南翼暴露，下令未經他許可不得越過桑布爾河與瓦茲河，陸軍總司令布勞希奇同意。17 日希特勒到他的司令部，強調先穩住南翼；哈爾德在當天的日記裡寫，元首被自己的成功嚇到了。18 日德軍恢復西進。這幾天戴高樂的裝甲部隊從南面向蒙科爾內一帶反擊，沒有擋住德軍。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '暫停的決定與希特勒的憂慮，出自英國官方戰史引用的 A 集團軍群戰爭日誌與哈爾德日記。影片說這道命令出自希特勒或克萊斯特，與這兩份來源不同。戴高樂的反擊，美國陸軍軍官學校的戰役圖標為 5 月 17 至 19 日；部隊是第 4 裝甲師、第一次進攻在 17 日清晨、第二次在 19 日、各有多少戰車，只見於維基百科。古德里安為此請辭又復職的經過，沒有找到可核對的來源，沒有寫進來。',
    },
    places: [
      { name: { 'zh-TW': '蒙科爾內', en: 'Montcornet' }, location: { lon: 4.018, lat: 49.696 } },
    ],
    camera: { target: { lon: 3.9, lat: 49.75 }, distanceKm: 240 },
    sourceIds: ['ellis', 'halder', 'usma-atlas', 'wiki-montcornet'],
  },
  {
    id: 'channel',
    startDay: may(18),
    endDay: may(20),
    title: { 'zh-TW': '德軍裝甲部隊抵達英吉利海峽' },
    summary: {
      'zh-TW':
        '5 月 18 日德軍裝甲部隊到達康布雷，第 1 裝甲師的先頭傍晚占領佩羅訥。20 日第 1 裝甲師攻下亞眠，第 2 裝甲師當晚占領阿布維爾，到達索姆河口的海岸。北邊的英、法、比軍隊和南邊的法軍主力就此被切開。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '哈爾德 5 月 18 日的日記在康布雷之後也記了聖康坦，但那一行的時刻辨識不清，所以上面沒有寫。影片說亞眠在 19 日陷落、到海邊的地點是濱海努瓦耶勒；官方戰史記的是 20 日與阿布維爾，維基百科則說先頭在 21 日凌晨才到努瓦耶勒以西的海岸。',
    },
    places: [
      { name: { 'zh-TW': '康布雷', en: 'Cambrai' }, location: { lon: 3.235, lat: 50.176 } },
      { name: { 'zh-TW': '亞眠', en: 'Amiens' }, location: { lon: 2.3, lat: 49.9 } },
      { name: { 'zh-TW': '阿布維爾', en: 'Abbeville' }, location: { lon: 1.836, lat: 50.106 } },
    ],
    camera: { target: { lon: 2.5, lat: 50.05 }, distanceKm: 280 },
    sourceIds: ['ellis', 'halder'],
  },
  {
    id: 'arras',
    startDay: may(21),
    title: { 'zh-TW': '英軍在阿拉斯反擊' },
    summary: {
      'zh-TW':
        '5 月 21 日，英軍以第 1 陸軍戰車旅的 74 輛戰車和兩個步兵營，在法軍一部協同下從阿拉斯向南反擊，一度打亂德軍第 7 裝甲師與黨衛軍骷髏師，傍晚撤回。兵力雖小，卻讓倫德施泰特決定先解決阿拉斯，再轉向海峽港口。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '英國官方戰史特別說明，常說的「兩個師」其實只有兩個營投入攻擊。協同的法軍是第 3 輕機械化師、22 日法軍另在康布雷方向進攻，只見於維基百科。雙方的戰車損失數字查不到可靠出處。',
    },
    places: [{ name: { 'zh-TW': '阿拉斯', en: 'Arras' }, location: { lon: 2.783, lat: 50.283 } }],
    camera: { target: { lon: 2.78, lat: 50.26 }, distanceKm: 150 },
    sourceIds: ['ellis'],
  },
  {
    id: 'halt-order',
    startDay: may(24),
    endDay: may(26),
    title: { 'zh-TW': '運河線停止前進令' },
    summary: {
      'zh-TW':
        '5 月 23 日傍晚，倫德施泰特決定讓先頭的裝甲部隊在運河線前停下來收攏。24 日希特勒到他的司令部表示同意，裝甲師不得越過朗斯、貝蒂訥、艾爾、聖奧梅爾到格拉沃利訥一線；哈爾德在日記裡寫，快速部隊被元首的直接命令攔死在原地。25 日陸軍總司令部准許渡過運河，倫德施泰特沒有照辦；26 日下午希特勒同意恢復前進。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '希特勒到場的時刻，英國官方戰史寫約 11 時 30 分，哈爾德日記的英譯本寫 15 時 30 分又說是上午，兩者不合。影片把這道命令說成 24 日由希特勒下達；官方戰史的補充篇認為希特勒只是認可，戰後德國將領才把責任推給他。影片說的「2,000 多輛戰車同時熄火」查不到出處。',
    },
    places: [
      { name: { 'zh-TW': '格拉沃利訥', en: 'Gravelines' }, location: { lon: 2.128, lat: 50.986 } },
      { name: { 'zh-TW': '聖奧梅爾', en: 'Saint-Omer' }, location: { lon: 2.262, lat: 50.746 } },
      { name: { 'zh-TW': '貝蒂訥', en: 'Béthune' }, location: { lon: 2.64, lat: 50.529 } },
    ],
    camera: { target: { lon: 2.4, lat: 50.78 }, distanceKm: 190 },
    sourceIds: ['ellis', 'halder'],
  },
  {
    id: 'channel-ports',
    startDay: may(25),
    endDay: may(26),
    title: { 'zh-TW': '布洛涅與加來陷落' },
    summary: {
      'zh-TW':
        '布洛涅的守軍抵抗到 5 月 25 日；加來的英國第 30 旅與法軍守到 26 日。兩個港口都落入德軍手中，盟軍在海峽邊能用的港口只剩敦克爾克。',
    },
    certainty: 'confirmed',
    places: [
      {
        name: { 'zh-TW': '布洛涅', en: 'Boulogne-sur-Mer' },
        location: { lon: 1.615, lat: 50.726 },
      },
      { name: { 'zh-TW': '加來', en: 'Calais' }, location: { lon: 1.856, lat: 50.948 } },
    ],
    camera: { target: { lon: 1.75, lat: 50.84 }, distanceKm: 150 },
    sourceIds: ['ellis', 'halder'],
  },
  {
    id: 'dynamo-begins',
    startDay: may(26),
    title: { 'zh-TW': '發電機行動開始' },
    summary: {
      'zh-TW':
        '5 月 26 日傍晚，英國海軍部下令開始發電機行動，要把被圍在敦克爾克一帶的部隊從海上撤回英國。當時倫敦估計德軍只擋得住兩天左右，大約能救出 45,000 人；第一個整天，27 日，只有 7,669 人在英國上岸。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '下令的時刻常寫作 18 時 57 分，出自拉姆齊中將的報告；那份報告是掃描圖，由助手辨識讀出，我沒有逐頁核對，所以這裡只寫傍晚。',
    },
    places: [
      { name: { 'zh-TW': '敦克爾克', en: 'Dunkirk' }, location: { lon: 2.377, lat: 51.035 } },
      { name: { 'zh-TW': '多佛', en: 'Dover' }, location: { lon: 1.3, lat: 51.134 } },
    ],
    camera: { target: { lon: 1.9, lat: 51.08 }, distanceKm: 170 },
    sourceIds: ['ellis', 'ramsay'],
  },
  {
    id: 'belgian-capitulation',
    startDay: may(27),
    endDay: may(28),
    title: { 'zh-TW': '比利時軍投降' },
    summary: {
      'zh-TW':
        '比軍在利斯河一線連日苦戰，5 月 27 日防線多處被突破。傍晚國王利奧波德三世決定派軍使求停火，德方要求無條件投降，當晚接受。28 日凌晨 4 時比軍停火，只有魯瑟拉勒到伊珀爾一段沒有接到通知，打到 6 時左右；英軍左翼到海岸之間出現缺口。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '停火時刻，比利時官方報告的正文寫 4 時，同一份報告所附的議定書寫 5 時。影片只說 28 日宣布投降；決定其實在 27 日傍晚。',
    },
    places: [
      { name: { 'zh-TW': '科特賴克', en: 'Kortrijk' }, location: { lon: 3.266, lat: 50.828 } },
      { name: { 'zh-TW': '蒂爾特', en: 'Tielt' }, location: { lon: 3.327, lat: 51.0 } },
    ],
    camera: { target: { lon: 3.25, lat: 50.98 }, distanceKm: 170 },
    sourceIds: ['belgium-account', 'ellis'],
  },
  {
    id: 'lille-pocket',
    startDay: may(28),
    endDay: june(1),
    title: { 'zh-TW': '里爾包圍圈' },
    summary: {
      'zh-TW':
        '英軍在 5 月 27 日夜裡退過利斯河之後，法第 1 集團軍來不及全部跟上，到 28 日早上還有大半留在里爾一帶，幾乎被德軍包圍。哈爾德 5 月 30 日的日記仍把里爾周圍列為一個口袋。據後人的記述，守軍在 5 月 31 日深夜停火，約 35,000 人被俘。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '法軍被圍出自英國官方戰史與哈爾德日記。投降的日期、人數與指揮官只見於維基百科轉引的專書，沒有核對原書。',
    },
    places: [{ name: { 'zh-TW': '里爾', en: 'Lille' }, location: { lon: 3.078, lat: 50.652 } }],
    camera: { target: { lon: 3.0, lat: 50.7 }, distanceKm: 170 },
    sourceIds: ['ellis', 'halder', 'wiki-lille'],
  },
  {
    id: 'dunkirk-falls',
    startDay: june(4),
    title: { 'zh-TW': '敦克爾克陷落，撤退結束' },
    summary: {
      'zh-TW':
        '6 月 4 日凌晨，最後一批船離開敦克爾克。上午 9 時留下的法軍投降，估計約 40,000 人。英國海軍部在下午 2 時 23 分宣告發電機行動結束；依英國官方戰史，行動期間共撤出 338,226 人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '被俘約四萬人是英國官方戰史的估計，哈爾德記的是德方聲稱的數字。撤出的總數另有拉姆齊報告附表合計的 338,682，兩個官方數字差 456 人，原因沒有查到。',
    },
    places: [
      { name: { 'zh-TW': '敦克爾克', en: 'Dunkirk' }, location: { lon: 2.377, lat: 51.035 } },
    ],
    camera: { target: { lon: 2.38, lat: 51.0 }, distanceKm: 150 },
    sourceIds: ['ellis', 'halder', 'ramsay'],
  },
];
