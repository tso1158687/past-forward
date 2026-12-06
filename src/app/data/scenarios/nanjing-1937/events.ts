import { HistoricalEvent } from '../../../core/history/historical-event';
import { dec, nov } from './unit-positions';

/**
 * Event nodes of the Nanjing 1937 chapter, in chronological order. Day 0 is 13 November 1937.
 *
 * Every statement here follows docs/research/nanjing-events-verified.md, which records what each
 * source says, the quotations that were checked and where the sources disagree. Do not add or
 * change a fact here without updating that document first.
 *
 * Coordinates are present-day locations, standing for the place of 1937. A place that is also on
 * the map (cities.ts) uses exactly that point; the others come from the table of places that are
 * not on the map in docs/research/nanjing-place-names.md. Where the old site could only be placed
 * roughly, the event says so. A place with no checked coordinate is left out of `places`, and an
 * event with no place at all has no camera, so that it is shown on the whole map. Camera distances
 * are a presentation choice: far enough that every place of the event is in view.
 */
export const NANJING_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'pursuit',
    startDay: nov(13),
    endDay: nov(14),
    title: { 'zh-TW': '日軍在白茆口一帶登陸，進入太倉' },
    summary: {
      'zh-TW':
        '日軍的《支那事變概史》記，11 月 7 日編成中支那方面軍，由陸軍大將松井石根任司令官。日軍的《中支方面地上作戰經過概要》記，白茆口附近的登陸作戰提前到 13 日未明執行；重藤支隊同一天未明，在徐大涇口附近奇襲登陸。同一份記錄記，第 3 師團的追擊隊與第 11 師團的一部，14 日早晨進入太倉。《申報》11 月 15 日的報導說，日軍前一天在白茆口登陸，太倉的國軍略向後撤。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '白茆口與徐大涇口是兩處不同的登陸點；日軍記錄對重藤支隊寫的是徐大涇口。哪一個師團在白茆口登陸，讀過的日方文件沒有寫，這裡不寫。《申報》是中方的報導，只當佐證。地圖上的點是今日的位置：白茆口與徐大涇口（今徐六涇）取今日的河口，1937 年的口門可能偏南。',
    },
    places: [
      { name: { 'zh-TW': '白茆口' }, location: { lon: 121.063, lat: 31.725 } },
      { name: { 'zh-TW': '徐大涇口（今徐六涇）' }, location: { lon: 120.948, lat: 31.783 } },
      { name: { 'zh-TW': '太倉' }, location: { lon: 121.095, lat: 31.448 } },
    ],
    camera: { target: { lon: 121.0215, lat: 31.6155 }, distanceKm: 65 },
    sourceIds: ['jacar-china-incident-history', 'jacar-central-china-operations', 'shenbao'],
  },
  {
    id: 'tenth-army-turns-west',
    startDay: nov(15),
    endDay: nov(18),
    title: { 'zh-TW': '第 10 軍認定追擊南京的時機已到' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要》記，第 10 軍司令官 11 月 12 日前進到金山，15 日認定追擊南京的時機已到，18 日早晨下達追擊命令。同一份記錄記，軍司令官曾就斷行南京追擊向中央與方面軍具申。《支那事變概史》也記 18 日部署追擊。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '15 日的認定與 18 日的命令出自日軍的一份記錄；具申的日期兩份日方文件不同：《概要》寫 22 日，《概史》寫 18 日部署時一併呈報，這裡不寫日期。日軍記錄欄外的編纂見出用了「獨斷」兩字，不是當時命令的用語，這裡沒有用。只有日方一面的記載。',
    },
    places: [],
    sourceIds: ['jacar-central-china-operations', 'jacar-china-incident-history'],
  },
  {
    id: 'suzhou-jiaxing',
    startDay: nov(19),
    title: { 'zh-TW': '日軍記 19 日占領蘇州與嘉興' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要》記，第 9 師團的追擊隊 11 月 19 日清晨占領蘇州；第 9 師團自己的記錄寫 19 日上午 6 時占領蘇州平門。同一份概要記，第 18 師團包圍攻擊嘉興，19 日占領，第 114 師團 19 日經楓涇鎮進入嘉興。概要的一句總括把常熟、蘇州、嘉興都記在 19 日，但同一份記錄的分部隊記載是：重藤支隊 18 日夜半占領常熟西側的虞山山頂，20 日進出常熟西北地區。19 日，方面軍司令官命令兩個軍攻略無錫與湖州。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '蘇州有兩份獨立的日軍記錄互相對得上。常熟的日期在同一份記錄裡就不一致（18 日夜到 20 日），這裡並列，不替它選一天。地圖上的點是今日的位置，代表這幾座城。只有日方一面的記載。',
    },
    places: [
      { name: { 'zh-TW': '蘇州' }, location: { lon: 120.62, lat: 31.313 } },
      { name: { 'zh-TW': '常熟' }, location: { lon: 120.744, lat: 31.647 } },
      { name: { 'zh-TW': '嘉興' }, location: { lon: 120.749, lat: 30.762 } },
    ],
    camera: { target: { lon: 120.6845, lat: 31.2045 }, distanceKm: 170 },
    sourceIds: ['jacar-central-china-operations', 'jacar-9th-division'],
  },
  {
    id: 'government-moves',
    startDay: nov(20),
    title: { 'zh-TW': '國民政府發表移駐重慶宣言' },
    summary: {
      'zh-TW':
        '美國使館 11 月 16 日的電報記，國民政府確定在數日內離開南京，部分機關已在往上游遷移；外交、財政、教育三部與郵政總局預定遷往漢口。18 日的電報記，中國外交部口頭告知國民政府已遷到重慶，多數機關與人員已先遷出，預期當晚公開宣布。11 月 20 日的《國民政府移駐重慶宣言》寫「本日移駐重慶」，並說凡有血氣的人都懷著「寧為玉碎，不為瓦全」的決心。美國國務院 22 日的新聞稿也記，中國政府在 11 月 20 日發表聲明，宣布當天把政府所在地遷到重慶。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '20 日是宣言發表日，不是遷移開始日：16 日的電報已說部分機關在遷，18 日外交部已口頭說遷了重慶。各部會實際動身的日子沒有查到；電報記的去處（外交部等去漢口）與宣言的「移駐重慶」不同。重慶在地圖範圍之外，離開的地方是南京，南京市區沒有特定的點，所以這個事件不標地點。',
    },
    places: [],
    sourceIds: ['frus-1937-v3', 'relocation-declaration', 'frus-japan-1931-1941-v1'],
  },
  {
    id: 'safety-zone',
    startDay: nov(22),
    title: { 'zh-TW': '國際委員會提議設立南京安全區' },
    summary: {
      'zh-TW':
        '11 月 22 日，美國使館轉發南京安全區國際委員會的提議：為平民難民設立安全區，範圍以新街口、山西路圓環、西康路與漢中路一帶為界，並請把這項提議轉交日本大使。委員會的成員來自丹麥、德國、英國與美國；29 日再次具文請求，署名拉貝（Rabe）。12 月 2 日的電報中，委員會稱已取得中國軍事當局的同意。日方先是 12 月 1 日經上海轉到的答覆，說「已記下請求，但很遺憾無法同意」；12 月 4 日的書面答覆說區域太大、沒有天然屏障，不能保證該區不被轟炸或砲擊，但對沒有被中國軍隊用作軍事目的的地方，日軍沒有攻擊的意圖。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日方的答覆有 12 月 1 日經上海轉到的一次與 12 月 4 日書面的一次，內容不同；1 日那一次是不是口頭的，電報沒有寫。《申報》12 月 5 日（路透社 4 日電）還寫尚未接到日方答覆，與 12 月 1 日的答覆時序不合，列為二手。新街口是安全區的東南角，座標是今天的位置，用來代表整個區域；山西路圓環的座標沒有查到，所以沒有標。委員會 11 月 22 日之後是否修訂過提案，沒有查。',
    },
    places: [
      {
        name: { 'zh-TW': '新街口（安全區東南角）', en: 'Hsin Chieh Kou' },
        location: { lon: 118.779, lat: 32.044 },
      },
    ],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 12 },
    sourceIds: ['frus-1937-v3'],
  },
  {
    id: 'huzhou',
    startDay: nov(24),
    title: { 'zh-TW': '日軍記 11 月 24 日占領湖州' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要》記，第 10 軍擊破了兩個師的守軍，在 11 月 24 日占領湖州。《南京攻略戰概要》記，國崎支隊與第 114 師團自 23 日起進攻湖州，第 18 師團的一部也參加，24 日「包圍攻略」。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩份日方文件的日期一致，但只有日方一面的記載，中方的說法沒有讀到。「兩個師」是日軍記的敵兵力，不是守軍的番號。地圖上的點是今日湖州的位置。',
    },
    places: [{ name: { 'zh-TW': '湖州' }, location: { lon: 120.085, lat: 30.894 } }],
    camera: { target: { lon: 120.085, lat: 30.894 }, distanceKm: 25 },
    sourceIds: ['jacar-central-china-operations', 'jacar-nanjing-campaign-outline'],
  },
  {
    id: 'limit-lifted',
    startDay: nov(24),
    title: { 'zh-TW': '大本營把追擊限界線延到無錫、湖州' },
    summary: {
      'zh-TW':
        '《支那事變概史》記，大本營起初以蘇州—嘉興一線為追擊的限界，11 月 24 日把追擊限界線延伸到無錫、湖州。《中支方面地上作戰經過概要》寫的是 25 日，說方面軍作戰地域的蘇州—嘉興線「制限解除」之事獲得了指示。兩份文件的日期差一天。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '24 日與 25 日兩說都出自日方文件，這裡並列，不替它選一天。讀過的資料沒有記下命令的號數與下達者的細節。概史裡「湖州」二字轉錄時看不準。只有日方一面的記載。命令是在東京一側下達的，不在這張地圖的範圍內，所以不標地點。',
    },
    places: [],
    sourceIds: ['jacar-china-incident-history', 'jacar-central-china-operations'],
  },
  {
    id: 'wuxi',
    startDay: nov(25),
    endDay: nov(26),
    title: { 'zh-TW': '日軍記占領無錫，日期兩份文件不同' },
    summary: {
      'zh-TW':
        '《南京攻略戰概要》記，上海派遣軍在 11 月 25 日占領無錫，第 11 師團的一部參加。《中支方面地上作戰經過概要》則記，第 11 師團的部隊在 26 日攻略無錫、進出其西北地區，並記第 16 師團 26 日進入無錫。中方的《申報》11 月 22 日記，國軍左翼已由福山、常熟、蘇州退到無錫、江陰一帶的新陣地；23 日又記第一道國防線被迫放棄，退守江陰、無錫、長興、宜興。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '無錫是 25 日還是 26 日，兩份日方文件不同，這裡並列。《申報》是中方的報導；美國方面 11 月 18 日的電報寫嘉興—蘇州—常熟一線的抵抗在加強，與《申報》的說法時序相反，這裡沒有取捨。地圖上的點是今日無錫的位置。',
    },
    places: [{ name: { 'zh-TW': '無錫' }, location: { lon: 120.295, lat: 31.578 } }],
    camera: { target: { lon: 120.295, lat: 31.578 }, distanceKm: 25 },
    sourceIds: [
      'jacar-nanjing-campaign-outline',
      'jacar-central-china-operations',
      'shenbao',
      'frus-1937-v3',
    ],
  },
  {
    id: 'guangde',
    startDay: nov(25),
    endDay: nov(30),
    title: { 'zh-TW': '日軍記長興、宜興、常州、廣德的日期' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要》記，第 114 師團在 11 月 25 日夜占領長興，28 日占領宜興；第 18 師團 30 日占領廣德。常州有兩種寫法：第 9 師團的司令部記錄寫 29 日占領（括弧內日期的字形有 28 日、29 日之疑），《支那事變概史》與《中支方面地上作戰經過概要（2）》則只寫 29 日「進出」常州附近。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '長興、宜興、廣德各出自日軍的一份記錄；常州是占領還是進出、是 28 日還是 29 日，日方文件寫法不同，這裡並列。地圖上的點是今天的位置，只是位置線索，不是 1937 年城區的精確位置。只有日方一面的記載。',
    },
    places: [
      { name: { 'zh-TW': '長興', en: 'Changhsing' }, location: { lon: 119.907, lat: 31.028 } },
      { name: { 'zh-TW': '廣德', en: 'Kwangteh' }, location: { lon: 119.415, lat: 30.879 } },
      { name: { 'zh-TW': '宜興' }, location: { lon: 119.817, lat: 31.35 } },
      { name: { 'zh-TW': '常州' }, location: { lon: 119.968, lat: 31.782 } },
    ],
    camera: { target: { lon: 119.6915, lat: 31.3305 }, distanceKm: 175 },
    sourceIds: [
      'jacar-central-china-operations',
      'jacar-9th-division',
      'jacar-china-incident-history',
      'jacar-central-china-operations-2',
    ],
  },
  {
    id: 'tang-shengzhi',
    startDay: nov(27),
    title: { 'zh-TW': '唐生智對外國人表示守衛南京' },
    summary: {
      'zh-TW':
        '美國使館 11 月 28 日上午 9 時發出的電報記，在外國人與中方官員的每日會談上，稱為衛戍司令的唐生智（電報稱 defense commander）說，退到城裡的部隊是在明知「不會活著離開南京」的情況下進城的，並說他會盡力保護外國人的生命財產。同一份電報記，蔣中正前一晚對美、英、德三國的使館人員說，城牆內外的防禦已經準備好。《申報》11 月 29 日刊的路透社電則記，唐生智「昨晚」接見各國領署、教會、報館、商行的外國人，聲明最高軍事當局擬死守首都，自己身為軍人願為國家犧牲。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '談話的日期是推得的：電報 11 月 28 日 9 時發出，《申報》引路透社 28 日電說「昨晚」，合起來最可能是 11 月 27 日晚。唐生智哪一天被任命，讀過的來源裡查不到。《申報》文中的「共存亡」是對想開進城的其他部隊說的，不是唐對外國人自稱，這裡沒有用。電報版與《申報》版的說法不完全相同，各自標明。事情發生在南京城內，沒有特定的點，所以標在南京市區的點。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: ['frus-1937-v3', 'shenbao'],
  },
  {
    id: 'jiangyin',
    startDay: nov(29),
    endDay: dec(2),
    title: { 'zh-TW': '第 13 師團進攻並占領江陰要塞' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，第 13 師團自 11 月 29 日起攻擊江陰要塞，12 月 1 日占領江陰西門，12 月 2 日占領江陰市街與砲臺。《南京攻略戰概要》也記，該師團自 29 日起攻擊江陰要塞，12 月 2 日「攻略」。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩份日方文件的日期一致，已對照影像。只有日方一面的記載，中方守備的情形沒有讀到。地圖上的點是今日江陰的位置。',
    },
    places: [{ name: { 'zh-TW': '江陰' }, location: { lon: 120.281, lat: 31.922 } }],
    camera: { target: { lon: 120.281, lat: 31.922 }, distanceKm: 25 },
    sourceIds: ['jacar-central-china-operations-2', 'jacar-nanjing-campaign-outline'],
  },
  {
    id: 'nanjing-ordered',
    startDay: dec(1),
    title: { 'zh-TW': '大本營下令攻略南京，各部隊出發' },
    summary: {
      'zh-TW':
        '12 月 1 日，大本營下達大陸命第八號，命中支那方面軍司令官與海軍協同，攻略「敵國首都南京」；同日的大陸命第七號是中支那方面軍的戰鬥序列。《南京攻略戰概要》記，方面軍同日的命令第 1 項是「方面軍打算迅速攻略南京」，上海派遣軍約 5 日開始行動。第 10 軍一側，第 6 師團的第一梯團 12 月 1 日夜宿在長興南方，國崎支隊 2 日自廣德出發。12 月 7 日，大陸命第二十四號另下達南京攻略之後的任務：與海軍協同，確保安定大致包含杭州、寧國（命令旁註「宣城」）、蕪湖以北的長江右岸各要地。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '大陸命第七、八、二十四號只有掃描影像，沒有文字謄本，是讀圖的結果。方面軍的命令只有日方概要的轉述，原文沒有找到；12 月 7 日的《南京城攻略要領》原文也沒有找到，內容不寫。第 6 師團命令的日附，月份的字在影像上可讀成「十一」或「十二」，所以只寫它 12 月 1 日夜的位置。只有日方一面的記載。',
    },
    places: [],
    sourceIds: [
      'jacar-imperial-orders',
      'jacar-nanjing-campaign-outline',
      'jacar-central-china-operations-2',
      'jacar-6th-division-reports',
    ],
  },
  {
    id: 'trautmann',
    startDay: dec(2),
    title: { 'zh-TW': '德國大使陶德曼到南京見蔣中正' },
    summary: {
      'zh-TW':
        '12 月 1 日，德國大使陶德曼（Trautmann）自漢口出發；美國使館的電報推斷，他帶給蔣中正的是日方的某種和議。一份 12 月 1 日的電報引「可靠消息」，說日方條件包括蒙古獨立、加入防共協定、停止排日宣傳，並說這些提議不是來自日本軍方。陶德曼 12 月 2 日上午 9 時乘中國海關巡艦抵達南京，與蔣中正會面；12 月 3 日的電報記，蔣的立場是不承認損害中國主權的和議，若有這樣的和議，他仍會率軍繼續抵抗。對中方態度的記法不一：外交部 12 月 3 日通知「原則上」接受德國斡旋，胡適 12 月 11 日卻說中方已兩度拒絕。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '會面有電報為憑；蔣的反應各說不同：12 月 2 日的電報預告蔣會說，不承認完全主權的和議一概不考慮；12 月 7 日中國駐美大使說陶德曼並沒有把日方條件轉給蔣；胡適與英方的轉述是中方已拒絕；外交部說原則上接受斡旋。電報裡沒有「蔣表示可作為談判基礎」這句話，這裡不寫。條件的正文沒有找到；電文裡的「蒙古」帶有不確定的註記，所以只寫蒙古。事情發生在南京城內，沒有特定的點，所以標在南京市區的點。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: ['frus-1937-v3'],
  },
  {
    id: 'eastern-approach',
    startDay: dec(2),
    endDay: dec(8),
    title: { 'zh-TW': '上海派遣軍從東面逼近：金壇、句容、湯水鎮' },
    summary: {
      'zh-TW':
        '日軍的《南京攻略戰概要》記，上海派遣軍的第一線 12 月 2 日前後到達丹陽、金壇、南渡，4 日第 16、第 9 師團越過磨盤山系。第 9 師團追擊隊的逐日位置，依該師團的記錄是：1 日黃塘鎮、2 日金壇城、3 日薛埠鎮、4 日二聖橋、5 日淳化鎮東方；5 日，第 16 師團占領句容。淳化鎮一帶自 5 日起攻擊，8 日下午 2 時稍過，步兵第 36 聯隊的第一線突破；第 16 師團同一天攻略湯水鎮（今湯山）附近的山系。《申報》12 月 5 日的報導記丹陽附近仍有激戰，7 日的報導說中國軍隊已退出丹陽，9 日的報導記，前一晚首都已聽到從句容附近湯山方向傳來的砲聲。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '丹陽沒有「占領」的逐字句，只有「2 日前後第一線到丹陽」，日期是約略的。淳化鎮突破的日期是 8 日，不是 7 日；原件的「淳」字是變體字，磨盤山系的原件字形是「磨磐山系」。日方文件對湯水鎮只寫「攻略附近的山系」，沒有寫占領湯水鎮。地圖上的點是今天的位置，句容與湯水鎮是近似值。《申報》是中方的報導。',
    },
    places: [
      { name: { 'zh-TW': '金壇' }, location: { lon: 119.583, lat: 31.723 } },
      { name: { 'zh-TW': '句容' }, location: { lon: 119.163, lat: 31.948 } },
      { name: { 'zh-TW': '湯水鎮（今湯山）' }, location: { lon: 119.053, lat: 32.06 } },
    ],
    camera: { target: { lon: 119.318, lat: 31.8915 }, distanceKm: 90 },
    sourceIds: [
      'jacar-nanjing-campaign-outline',
      'jacar-9th-division',
      'jacar-china-incident-history',
      'shenbao',
    ],
  },
  {
    id: 'southern-approach',
    startDay: dec(4),
    endDay: dec(8),
    title: { 'zh-TW': '第 10 軍從南面逼近：溧水、秣陵關、東善橋' },
    summary: {
      'zh-TW':
        '日軍第 114 師團的戰鬥詳報記，先遣隊在 12 月 4 日下午 4 時完全占領溧水；《中支方面地上作戰經過概要（2）》與《支那事變概史》也都記 4 日。6 日傍晚，第 114 師團的追擊隊先頭到達祿口鎮附近以南；7 日，《概要（2）》記該師團占領秣陵關附近、敵約兩千，第 6 師團的命令卻寫，第 114 師團 7 日下午 3 時驅逐了秣陵關約四、五百名敵人。第 6 師團 7 日清晨到達溧水西北 8 公里的亂石橋，當晚在祿口鎮宿營；8 日上午 7 時從秣陵關南方的舖朴村出發，正午前後先頭到達東善橋，晚上 10 時 20 分在東善橋下達命令。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '秣陵關的敵兵數兩份日方文件不同（約兩千與約四、五百），都是日軍判斷的概數，這裡並列；第 6 師團的師團史對 7 日正午前後第 114 師團進度的寫法，也與第 114 師團自己的 15 時之說不同。部分日方文件把溧水寫成「漂水」，是原件字形。地圖上的點是今天的位置，只是位置線索。只有日方一面的記載。',
    },
    places: [
      { name: { 'zh-TW': '溧水' }, location: { lon: 119.026, lat: 31.651 } },
      { name: { 'zh-TW': '秣陵關', en: 'Molingkuan' }, location: { lon: 118.837, lat: 31.833 } },
      { name: { 'zh-TW': '祿口鎮' }, location: { lon: 118.86, lat: 31.776 } },
      { name: { 'zh-TW': '東善橋' }, location: { lon: 118.764, lat: 31.875 } },
    ],
    camera: { target: { lon: 118.895, lat: 31.763 }, distanceKm: 45 },
    sourceIds: [
      'jacar-114th-division-report',
      'jacar-central-china-operations-2',
      'jacar-china-incident-history',
      'jacar-6th-division-reports',
    ],
  },
  {
    id: 'chiang-leaves',
    startDay: dec(7),
    title: { 'zh-TW': '蔣中正夫婦 12 月 7 日清晨飛離南京' },
    summary: {
      'zh-TW':
        '美國使館 12 月 7 日的電報記，蔣中正夫婦當天上午 6 時乘飛機前往內地。11 月 28 日發出的電報曾記，他們原計畫 28 日離開，但當時仍在南京。12 月 7 日華盛頓的電報記，中國駐美大使對美國國務卿說，蔣已離開南京。這些電報沒有寫他去了哪裡。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '去向、起飛的機場讀過的資料都沒有寫。電報的收電時間記在 12 月 6 日 23 時 10 分，是時區的差，內文的「今晨」指 12 月 7 日。蔣 12 月 13 日的通電署地牯嶺，是另一件事，不能當成這次的去向。事情發生在南京，沒有特定的點，所以標在南京市區的點。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: ['frus-1937-v3'],
  },
  {
    id: 'wuhu',
    startDay: dec(7),
    endDay: dec(10),
    title: { 'zh-TW': '第 18 師團占領寧國、蕪湖，國崎支隊到太平' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，第 18 師團 12 月 5 日驅逐十字舖附近的敵人，7 日未明占領寧國，10 日傍晚占領蕪湖；《支那事變概史》的日期相同。《申報》的記法不同：9 日的同盟社電說日軍已到蕪湖南方 4 公里，11 日的路透社電記 10 日下午 4 時 30 分完全占領蕪湖，東京電則稱 9 日已占領；寧國則有「5 日午後已占領」與「8 日被日軍占領」兩種說法。國崎支隊依自己的戰鬥詳報，9 日 18 時先遣中隊占領太平東門，19 時半主力進入太平，21 時進入太平府；10 日 16 時 30 分到達彩石鎮宿營。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '寧國與蕪湖的日期，日方文件與《申報》不同，這裡並列。日軍文件的「寧國」當成舊寧國府城宣城，不是今日的寧國市：概史寫沿「廣德－寧國－蕪湖道」前進，並註寧國在廣德西方約五十公里；一覽表記第 18 師團次日在灣沚鎮；《申報》12 月 9 日引同盟社說往蕪湖的部隊由宣城出發。',
    },
    places: [
      { name: { 'zh-TW': '蕪湖', en: 'Wuhu' }, location: { lon: 118.378, lat: 31.323 } },
      { name: { 'zh-TW': '寧國（宣城）' }, location: { lon: 118.754, lat: 30.941 } },
      { name: { 'zh-TW': '太平（今當塗）' }, location: { lon: 118.493, lat: 31.572 } },
      { name: { 'zh-TW': '彩石鎮（采石）' }, location: { lon: 118.483, lat: 31.619 } },
    ],
    camera: { target: { lon: 118.566, lat: 31.28 }, distanceKm: 130 },
    sourceIds: [
      'jacar-central-china-operations-2',
      'jacar-china-incident-history',
      'jacar-kunisaki-report',
      'shenbao',
    ],
  },
  {
    id: 'zhenjiang',
    startDay: dec(8),
    endDay: dec(9),
    title: { 'zh-TW': '日軍記天谷支隊進入並占領鎮江' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，天谷支隊攻略鎮江南方的陣地後，12 月 8 日進入鎮江；《南京攻略戰概要》的一覽表也列 8 日「鎮江占領」，但同一份概要的正文寫的是天谷支隊 9 日占領鎮江。美國艦隊司令官 12 月 9 日 19 時 55 分發出的電報寫：日軍已占領鎮江（Chinkiang）。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '8 日與 9 日兩說都出自日方文件，一份概要的表格與正文就不同，這裡並列。美國的電報只證明 9 日晚鎮江已在日軍手中。天谷支隊屬哪個師團，《南京攻略戰概要》寫第 11 師團的一部，《支那事變概史》的寫法卻與第 13 師團連在一起，兩者不調和，所以這裡只寫支隊名。座標是鎮江市區的點位。',
    },
    places: [
      { name: { 'zh-TW': '鎮江', en: 'Chinkiang' }, location: { lon: 119.42, lat: 32.189 } },
    ],
    camera: { target: { lon: 119.42, lat: 32.189 }, distanceKm: 25 },
    sourceIds: [
      'jacar-central-china-operations-2',
      'jacar-nanjing-campaign-outline',
      'frus-1937-v4',
    ],
  },
  {
    id: 'embassy-leaves',
    startDay: dec(8),
    endDay: dec(9),
    title: { 'zh-TW': '各國使館人員登船離城，18 名美國人留下' },
    summary: {
      'zh-TW':
        '美國使館 12 月 7 日的電報記，使館人員打算次日晚上登船，次日視情況回到岸上。美國國務院事後的整理記，美、英、德的官員 12 月 8 日夜登船。12 月 9 日 16 時發出的電報記，在中國軍事當局緊急要求之下（通往江邊的挹江門可能隨時關閉），使館人員給留下的美國人同行的機會之後，下午 3 時回到帕奈號（Panay）；同日美方通報日方，有 18 名美籍人士打算無限期留在南京，從事醫院、安全區與報社的工作。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '《申報》12 月 8 日引路透社 7 日電，說外僑「昨日午後一時離京」，與電報的 12 月 8 日夜登船、9 日回船不同，可能只指部分外僑，來源沒有說明。「12 月 2 日起在帕奈號辦公」是過度概括：那一天只有密碼組移上船，其餘人員仍在岸上。座標是今天下關與挹江門的位置，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '下關碼頭一帶', en: 'Hsiakwan' },
        location: { lon: 118.737, lat: 32.089 },
      },
      {
        name: { 'zh-TW': '挹江門', en: 'Yi Chiang Gate' },
        location: { lon: 118.742, lat: 32.089 },
      },
    ],
    camera: { target: { lon: 118.7395, lat: 32.089 }, distanceKm: 12 },
    sourceIds: ['frus-1937-v3', 'frus-1937-v4', 'frus-japan-1931-1941-v1', 'shenbao'],
  },
  {
    id: 'surrender-demand',
    startDay: dec(9),
    endDay: dec(10),
    title: { 'zh-TW': '日軍飛機投下勸告書，限 10 日正午答覆' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，方面軍司令官 12 月 7 日前進到蘇州，先勸告南京守軍開城，守軍沒有回應，12 月 10 日下令斷然攻略南京城；《支那事變概史》的寫法相同。《申報》12 月 10 日引同盟社電記，12 月 9 日正午日本飛機向南京防衛司令官投下松井的勸告書，要求在 10 日正午前答覆。《申報》12 月 11 日引路透社 10 日電記，唐生智沒有答覆，日軍於 10 日下午 1 時 30 分起在南京四周總攻擊。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '日方文件寫 7 日起勸告開城，《申報》寫 9 日空投、限 10 日正午；兩者是不是同一次，沒有查明。日方沒有勸告書的原文，勸告書的日期與限期只出自《申報》引同盟社，所以列為二手。中方有沒有答覆，只有《申報》寫「未答覆」，中方文件與 FRUS 都沒有記載。事情發生在南京上空，沒有特定的點，所以標在南京市區的點。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: ['jacar-central-china-operations-2', 'jacar-china-incident-history', 'shenbao'],
  },
  {
    id: 'truce-proposal',
    startDay: dec(9),
    endDay: dec(11),
    title: { 'zh-TW': '國際委員會提議三日停火，唐生智的態度說法不一' },
    summary: {
      'zh-TW':
        '12 月 9 日 18 時發出的電報記，南京安全區國際委員會稱已取得衛戍司令唐生智對提案的同意；提案是停火三天，期間日軍留在原位，中國軍隊撤出城牆圍起的城區，唐並請把第一份電報轉給蔣中正。12 月 10 日 15 時的電報記，中國外交部口頭告知，委員會誤以為唐已贊成，蔣中正則說他無法接受這項提議；同日 23 時的電報，委員會轉述唐認為這項提案出於人道考量是適當的，但撤軍必須請示最高當局，因為他「奉命守南京」。12 月 11 日 12 時，美國大使詹森發報，認為這份提議「來得太晚」，而且懷疑中方無論如何都不會接受，因為這等於交出城市。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '唐生智是否同意，三種說法並列：委員會 12 月 9 日說已同意；中國外交部 12 月 10 日說委員會誤會；委員會 12 月 10 日夜說唐認為適當但須請示。蔣不接受是外交部的轉述，不是蔣的原話。日方對這項提議的答覆，讀過的來源裡沒有。事情發生在南京城內，沒有特定的點，所以標在南京市區的點。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: ['frus-1937-v3'],
  },
  {
    id: 'niushoushan',
    startDay: dec(9),
    title: { 'zh-TW': '第 6、第 114 師團進攻牛首山、將軍山一帶' },
    summary: {
      'zh-TW':
        '日軍第 6 師團的《戰時旬報》記，12 月 9 日拂曉重新發動攻擊，傍晚奪取了原本判斷難以奪取的牛首山，夜半又夜襲。《中支方面地上作戰經過概要（2）》記，第 114 師團 8 日開始攻擊將軍山附近的陣地，9 日兩個師團（第 114 與第 6）擊退該處的敵人。第 6 師團的旬報卻說，第 114 師團奪取將軍山的報告事實上是誤報，原因是對照地形與地圖時弄錯。《申報》12 月 10 日（漢口電）記，日軍縱隊已進抵距南京 9 英里的牛首山。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '將軍山有沒有被奪取、哪一天，兩份日方文件不同，這裡並列。將軍山在牛首山一帶有兩處同名的點，地圖上取其中一處，只是位置線索，不一定是文件所指的山。《申報》是中方的報導。',
    },
    places: [
      { name: { 'zh-TW': '牛首山' }, location: { lon: 118.745, lat: 31.913 } },
      { name: { 'zh-TW': '將軍山（約略位置）' }, location: { lon: 118.767, lat: 31.936 } },
    ],
    camera: { target: { lon: 118.756, lat: 31.9245 }, distanceKm: 25 },
    sourceIds: ['jacar-6th-division-reports', 'jacar-central-china-operations-2', 'shenbao'],
  },
  {
    id: 'guanghua-gate',
    startDay: dec(10),
    title: { 'zh-TW': '總攻開始，日軍記步兵第 36 聯隊攻上光華門' },
    summary: {
      'zh-TW':
        '《申報》12 月 11 日引路透社電記，日軍 12 月 10 日下午 1 時 30 分起在南京四周總攻擊；日軍的《中支方面地上作戰經過概要（2）》記，方面軍司令官當天下令斷然攻略南京城。日軍第 9 師團的記錄寫，左翼隊的步兵第 36 聯隊（原文該處帶「(?)」）10 日下午 5 時，比其他兵團先「占領」光華門；《概要（2）》寫第 9 師團 10 日傍晚到光華門，《南京攻略戰概要》寫第 9 師團的一部突入光華門並「占領」，但擴張戰果不如意。第 9 師團的記錄接著寫，11、12 兩天左翼隊主力仍在光華門附近擴張戰果，13 日上午 10 時前後還在以砲擊於光華門東側開辟突擊路。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '「占領」是日軍的用詞，指占領城門的一角或突入，之後 11 日到 13 日仍在城門附近交戰，所以這裡不寫成日軍占領了光華門。步兵第 36 聯隊的番號在原件帶問號，不能當確定的引文。日方沒有 10 日 13 時下令總攻的原文，時刻只有《申報》引路透社的 13 時 30 分。地圖上的點是今日光華門的位置。',
    },
    places: [{ name: { 'zh-TW': '光華門' }, location: { lon: 118.809, lat: 32.026 } }],
    camera: { target: { lon: 118.809, lat: 32.026 }, distanceKm: 25 },
    sourceIds: [
      'shenbao',
      'jacar-central-china-operations-2',
      'jacar-9th-division',
      'jacar-nanjing-campaign-outline',
    ],
  },
  {
    id: 'yuhuatai',
    startDay: dec(11),
    endDay: dec(12),
    title: { 'zh-TW': '雨花台之戰，日軍 12 日攻到城牆' },
    summary: {
      'zh-TW':
        '日軍第 6 師團的《戰時旬報》記，12 月 10 日給第 36 旅團的攻擊目標是南京城西南角；11 日傍晚，第一線進到雨花台北端。12 日 12 時 30 分，步兵第 47 聯隊的第三中隊用自備的突擊器材先行突擊；16 時 45 分，步兵第 23 聯隊第一大隊占領城牆西南角。《中支方面地上作戰經過概要（2）》則記，第 114 師團 12 日奪取雨花台，正午稍過占領南京城牆；兩份文件寫的是不同的單位，說法沒有調和。《申報》12 月 12 日記，中國軍隊當時據守雨花台山頂的砲臺。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '城牆是哪個單位、什麼時候先占領的，第 6 師團的旬報（12 日 16 時 45 分，步兵第 23 聯隊）與《概要（2）》（12 日正午稍過，第 114 師團）不同，這裡並列。「占領」是日軍的用詞。雨花台的點是今日的位置，只是位置線索；城牆西南角沒有座標。《申報》是中方的報導。只有日方一面的記載。',
    },
    places: [{ name: { 'zh-TW': '雨花台' }, location: { lon: 118.775, lat: 31.999 } }],
    camera: { target: { lon: 118.775, lat: 31.999 }, distanceKm: 20 },
    sourceIds: ['jacar-6th-division-reports', 'jacar-central-china-operations-2', 'shenbao'],
  },
  {
    id: 'north-bank',
    startDay: dec(11),
    endDay: dec(13),
    title: { 'zh-TW': '國崎支隊渡過長江，進入江浦與浦口' },
    summary: {
      'zh-TW':
        '國崎支隊的作戰命令第 203 號（12 月 10 日 23 時，於彩石鎮）預定 11 日上午 10 時 30 分到慈湖鎮；《中支方面地上作戰經過概要（2）》記該支隊 11 日在慈湖鎮附近渡江、當夜深夜到達橋村鎮，《支那事變概史》則記 10 日在慈湖鎮北方附近渡江。《概要（2）》記，12 日在江浦附近擊破約三千名的敵人，13 日占領浦口；第 114 師團 13 日上午 9 時 30 分的命令也寫國崎支隊已到浦口。《申報》12 月 14 日引路透社 13 日電記，日軍自稱「星期日晚」（12 日）已占據浦口，漢口方面沒有接到證實的消息。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '渡江是 10 日還是 11 日、浦口是 12 日晚還是 13 日，各份文件不同，這裡並列。「約三千名」是日軍記的敵兵力概數。國崎支隊戰鬥詳報 12 月 11 日以後的頁不在手邊，這幾天只靠另外三份日方文件。慈湖的點是今日慈湖站一帶，可能偏離 1937 年慈湖鎮的位置。只有日方一面的記載，《申報》是中方的報導。',
    },
    places: [
      { name: { 'zh-TW': '慈湖鎮附近（渡江處，約略）' }, location: { lon: 118.51, lat: 31.742 } },
      { name: { 'zh-TW': '江浦' }, location: { lon: 118.627, lat: 32.055 } },
      { name: { 'zh-TW': '浦口', en: 'Pukow' }, location: { lon: 118.716, lat: 32.098 } },
    ],
    camera: { target: { lon: 118.613, lat: 31.92 }, distanceKm: 70 },
    sourceIds: [
      'jacar-kunisaki-report',
      'jacar-central-china-operations-2',
      'jacar-china-incident-history',
      'jacar-114th-division-report',
      'shenbao',
    ],
  },
  {
    id: 'purple-mountain',
    startDay: dec(12),
    title: { 'zh-TW': '第 16 師團奪取紫金山山頂' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，第 16 師團 12 月 12 日奪取要衝紫金山的山頂。《南京攻略戰概要》記，該師團自 10 日以來攻擊紫金山及其南側山麓；《支那事變概史》記 12 日占領連接紫金山頂南北的一條線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '三份日方文件都已對照影像。日方寫的是「山頂」，不是「主峰」；步兵第 35 聯隊攻哪一處高地，這裡沒有用。地圖上的點是今日紫金山的位置，只是近似。只有日方一面的記載。',
    },
    places: [{ name: { 'zh-TW': '紫金山' }, location: { lon: 118.847, lat: 32.07 } }],
    camera: { target: { lon: 118.847, lat: 32.07 }, distanceKm: 20 },
    sourceIds: [
      'jacar-central-china-operations-2',
      'jacar-nanjing-campaign-outline',
      'jacar-china-incident-history',
    ],
  },
  {
    id: 'panay',
    startDay: dec(12),
    title: { 'zh-TW': '帕奈號被炸沉，瓢蟲號在蕪湖遭砲擊' },
    summary: {
      'zh-TW':
        '美國使館的電報記，12 月 12 日上午 9 時的砲火使美國砲艦帕奈號（U.S.S. Panay）再往上游移動，停泊在南京上游約 27 英里處。調查法庭認定，下午 1 時 38 分，三架日本大型雙發機以 V 字隊形飛來，沒有警告就投彈，機身標誌足以辨認為日本；帕奈號在 3 時 54 分沉沒。日本海軍的報告（格魯 12 月 20 日轉述）說飛行員沒有看到美國國旗；調查法庭則認為日方對損失負完全的責任。同一天上午 9 時，英國砲艦瓢蟲號（H.M.S. Ladybird）在蕪湖被日軍砲兵射擊，中彈四發，有水兵死亡。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '帕奈號沉沒處的位置來源互相矛盾：電報記南京上游約 27 英里，法庭文字記 28 英里，《申報》寫約 25 英里、和縣外，而法庭認定位置的經緯度（北緯 30°44′30″、東經 117°27′）在地圖範圍之外，也與距離不合。這裡把地點放在和縣一帶，是約略位置。《申報》記瓢蟲號 8 時 15 分起被開火，與電報的 9 時不同。',
    },
    places: [
      {
        name: { 'zh-TW': '和縣一帶（帕奈號沉沒處，約略）', en: 'Hohsien' },
        location: { lon: 118.348, lat: 31.744 },
      },
      {
        name: { 'zh-TW': '蕪湖（瓢蟲號遭砲擊）', en: 'Wuhu' },
        location: { lon: 118.378, lat: 31.323 },
      },
    ],
    camera: { target: { lon: 118.363, lat: 31.5335 }, distanceKm: 80 },
    sourceIds: ['frus-1937-v4', 'panay-inquiry', 'frus-japan-1931-1941-v1', 'shenbao'],
  },
  {
    id: 'withdrawal',
    startDay: dec(12),
    title: { 'zh-TW': '蔣中正通電說已令南京駐軍退守他處' },
    summary: {
      'zh-TW':
        '美國方面 12 月 12 日 21 時 10 分的電報仍寫：南京情況不明，但中國軍隊顯然仍據守城市。蔣中正 12 月 13 日的通電（署地牯嶺）說，依預定計畫「令南京駐軍退守其他陣地，繼續抗戰」，並說國軍退出南京「絕不致影響我政府始終一貫抵抗日本侵略原則之國策」。《我軍退出南京告全國國民書》標的日期是 12 月 16 日、署地武昌，結語寫「中正受命黨國，有進無退」。《申報》12 月 13 日還記「截至十一日午夜止，南京城廂仍在華軍據守中」；14 日記國民海通社香港電說，防守南京的華軍「僅以數團作後衛，掩護生力部隊，陸續撤退」，同日中國發言人稱「南京仍在華軍據守中」。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '節點放在 12 月 12 日，但直接的證據是 13 日的通電與 16 日的文告。撤退命令的原文、下達的時間、部隊怎樣撤出，讀過的一手來源都沒有；《申報》到 14 日仍寫南京在國軍手中，與文告的時序不一，這裡並列，不取捨。文告在維基文庫是轉錄，日期取標頭。守軍的番號沒有可靠的記載，不寫。事情發生在南京城內與下關一帶，沒有特定的點，所以標在南京市區的點。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: [
      'frus-1937-v4',
      'chiang-telegram-1937-12-13',
      'chiang-message-1937-12-16',
      'shenbao',
    ],
  },
  {
    id: 'city-entered',
    startDay: dec(13),
    title: { 'zh-TW': '日軍記 12 月 13 日各部隊由城門與下關入城' },
    summary: {
      'zh-TW':
        '日軍第 6 師團的《戰時旬報》記，夜裡 1 時（應是 13 日凌晨）步兵第 13 聯隊占領中華門，上午 8 時 30 分步兵第 23 聯隊第三大隊占領水西門；《申報》12 月 13 日引路透社 12 日電則說，城外的日軍已佔據中華門。第 9 師團的記錄寫，13 日上午 6 時占領中山門，8 時前「完全占領」該師團正面的城牆。《中支方面地上作戰經過概要（2）》記第 16 師團 13 日進出下關，並把突進下關的有力一部寫成第 114 師團；第 6 師團的旬報則記步兵第 45 聯隊 13 日傍晚主力集結在下關。《支那事變概史》記，各師團依事先的攻略要領，各以一個步兵聯隊為基幹的部隊入城。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '中華門：旬報只寫「同夜一時」，接在 12 日下午之後、13 日上午之前，這裡讀成 13 日凌晨；《申報》引路透社電則說 12 日已被佔據，兩說不同。下關是哪個部隊先到，三份日方文件不同，這裡並列。「占領」「完全占領」是日軍的用詞，只指各部隊自己負責的正面。座標是今天的位置：城門取城門的點，下關取車站的點（另一份資料偏西約 3 公里，沒有採用）。只有日方一面的記載。',
    },
    places: [
      { name: { 'zh-TW': '中華門' }, location: { lon: 118.776, lat: 32.014 } },
      { name: { 'zh-TW': '水西門' }, location: { lon: 118.768, lat: 32.03 } },
      { name: { 'zh-TW': '中山門' }, location: { lon: 118.822, lat: 32.041 } },
      { name: { 'zh-TW': '下關', en: 'Hsiakwan' }, location: { lon: 118.737, lat: 32.089 } },
    ],
    camera: { target: { lon: 118.7795, lat: 32.0515 }, distanceKm: 15 },
    sourceIds: [
      'jacar-6th-division-reports',
      'jacar-9th-division',
      'jacar-central-china-operations-2',
      'jacar-china-incident-history',
      'shenbao',
    ],
  },
  // The two nodes that follow were written by hand from the documents themselves and are exempt from
  // the length limits the others keep: every figure stays with its own source, period and area.
  // Their basis is the section「城破之後的兩個節點」of docs/research/nanjing-events-verified.md.
  {
    id: 'mopping-up',
    startDay: dec(13),
    endDay: dec(14),
    title: { 'zh-TW': '日軍文件記的城內外「掃蕩」' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記：「南京城ノ掃蕩ハ十四日終了」（南京城的掃蕩 14 日結束）。步兵第 38 聯隊 12 月 14 日的戰鬥詳報抄錄了步兵第 30 旅團當天上午 4 時 50 分在中央門外下的命令：旅團要「徹底的ニ掃蕩」（徹底掃蕩）南京北部的城內與城外；第三至五項把地區分給各隊，每一項都以「掃蕩シ支那兵ヲ擊滅スヘシ」（掃蕩，擊滅中國兵）結尾；第六項寫「各隊ハ師團ノ指示アル迄俘虜ヲ受付クルヲ許サス」（各隊在師團有指示以前，不許接受俘虜）。詳報寫，敵軍裡沒有看來有意在統制下與日軍交戰的，敗殘的至少五、六千名；聯隊下午 5 時 30 分掃蕩完了，戰鬥後的形勢一項寫「敵ハ全ク殲滅セシ」（敵已全部殲滅）；死傷表記當天傷 2 人、沒有人死。鹵獲表的「俘虜」列記將校 70 人、准士官以下七千多人，備考寫：第 10 中隊奉命在堯化門附近守備，14 日上午 8 時 30 分前後數千名敵軍舉白旗走來，下午 1 時解除武裝後護送到南京，表上的俘虜指的是這些人。另一個師團，第 9 師團的概要記，它以右翼隊主力擔任城內的掃蕩，「七千餘ノ敗残兵ヲ殲滅セリ」（殲滅了七千多名敗殘兵）；這是另一份文件的數字，文件沒有寫它與第 38 聯隊表上的俘虜有關。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '這一筆只有日軍自己的文件。「掃蕩」「擊滅」「殲滅」是文件的用詞，照原文引，括號裡是字面的翻譯。文件寫的對象是「支那兵」「敗残兵」「敵」；命令寫「擊滅」或「殲滅」，結果寫「殲滅」，怎麼殲滅的沒有寫。「俘虜ヲ受付クルヲ許サス」實際怎麼執行，詳報沒有記。俘虜的人數，鹵獲表准士官以下一列讀作 7,230，備考寫俘虜 7,300 名上下（沒有分將校與士兵）；影像上這兩處的第二位數字都不清楚，所以只寫七千多人；這些人護送到南京以後的事，詳報沒有寫，它只記 12 月 14 日一天。詳報開頭另寫，城內似乎還潛伏著相當多有抵抗意志的敵人；當晚 9 時 30 分的聯隊命令第一項寫「敗走セル敵ハ尚殘留シアリ」（敗走的敵人還有殘留）。「敗殘」那一句有一個字看不準；死傷表沒有第 2 大隊一欄。《中支方面地上作戰經過概要（2）》的影像上沒有編者與編成日期，同一句接著寫到 17 日的入城式，是事後寫的；它的 14 日終了講的是全城，第 38 聯隊的掃蕩完了是它自己的地區。第 9 師團的概要，亞洲歷史資料中心的目錄記 1938 年 1 月；那一句沒有寫是哪幾天、在城內哪裡，同頁的損害表另記「城内掃蕩數約七、〇〇〇」。遠東國際軍事法庭對這幾天的認定，寫在「城破之後」一筆。座標是約略位置。',
    },
    places: [
      { name: { 'zh-TW': '下關', en: 'Hsiakwan' }, location: { lon: 118.737, lat: 32.089 } },
      { name: { 'zh-TW': '中央門（已拆，約略位置）' }, location: { lon: 118.779, lat: 32.092 } },
      { name: { 'zh-TW': '堯化門' }, location: { lon: 118.88, lat: 32.123 } },
    ],
    camera: { target: { lon: 118.8085, lat: 32.106 }, distanceKm: 25 },
    sourceIds: [
      'jacar-central-china-operations-2',
      'jacar-38th-infantry-nanjing-report',
      'jacar-9th-division',
    ],
  },
  {
    id: 'after-the-fall',
    startDay: dec(13),
    endDay: dec(17),
    title: { 'zh-TW': '城破之後：電報與判決書的記載' },
    summary: {
      'zh-TW':
        '美國大使 12 月 25 日轉發的電報，根據日軍進城後離開南京的外國記者與貝德士博士（Doctor Bates）的消息寫：日軍進了南京幾乎每一棟不是外國人使用的房屋，有系統地搶掠住宅與商店，並且有「much indiscriminate shooting and killing」（許多不分對象的開槍與殺人）。1938 年 1 月 6 日到南京的美國使館人員報告，留在城裡的美國人告訴他，中國平民被任意殺害、婦女被侵犯。1947 年，國防部審判戰犯軍事法庭對第 6 師團長谷壽夫的判決書寫，第 6 師團與會攻南京的其他師團陷城後「分竄京市各區，展開大規模屠殺」，「屠殺最慘厲之時期」是 12 月 12 日至 21 日；它列的數字是：被俘軍民遭機槍集體射殺並焚屍滅跡的有十九萬餘人，此外零星屠殺、屍體經慈善機關收埋的十五萬餘具，被害總數達三十萬人以上。1948 年，遠東國際軍事法庭的判決寫：日軍 12 月 13 日早上進城時，一切抵抗都已停止；占領的頭兩三天，城內至少 12,000 名非戰鬥人員的中國男子、婦女與兒童死於不分對象的殺害；頭一個月，城內約有 20,000 起強姦；以中國士兵脫下軍服混在居民當中為藉口，對男性平民有組織、大規模的殺害，是在看來得到指揮官認可之下進行的（with the apparent sanction of the commanders），平民被成群反綁、押到城外，用機槍與刺刀成批殺死，已知這樣死去的役齡中國男子超過 20,000 人；在城外放下武器投降的中國士兵，投降後 72 小時內在長江岸邊被機槍成批射殺，這樣被殺的俘虜超過 30,000 人，連審判的樣子都沒有。判決接著寫：後來的估計是，占領的頭六個星期，南京及附近被殺害的平民與俘虜超過 200,000 人；這些估計並不誇大，掩埋團體等埋葬的屍體就超過 155,000 具，它們並報告多數屍體雙手反綁，這還不包括被焚燒、被丟進長江或被日軍用其他方法處理掉的屍體。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '城內的殺害、強姦與搶掠，當時的外交電報與兩個法庭的判決都有記載。東京的判決在第十章寫：日本證人否認暴行的規模，但不同國籍、可信無疑的中立證人提出的相反證據是壓倒性的。人數各份文件寫法不同，這裡照原文分列，不相加、不折算。谷壽夫判決書的三個數字接在「最慘厲之時期」那一句後面，數字本身沒有另寫起訖日期；它算的是會攻的各部隊，並寫谷壽夫與其他將領共同負責。東京判決的數字各有期間：頭兩三天、頭一個月、頭六個星期，役齡男子與投降士兵兩筆沒有寫日期。這些期間多數延續到 12 月 17 日以後；這一章停在 12 月 17 日，之後的事不在這一章裡。東京判決另寫強姦、縱火與殺害在破城後至少六個星期裡大規模地持續；第十章寫六、七個星期裡被殺的人「upwards of 100,000」（100,000 人以上），與第八章的寫法不同，兩個都照錄。日軍自己當時的報告：第 16 師團 12 月 24 日的狀況報告寫軍紀風紀「概シテ良好ナルモ戰鬪直後トテ一般ニ粗放ナルモノ少カラス」（大致良好，但剛戰鬥完，一般而言粗放的不少）。谷壽夫判決書用的是維基文庫的謄本，不是法庭原件的影像；「貝德士」是通行的中文名，電報只寫 Doctor Bates。',
    },
    places: [{ name: { 'zh-TW': '南京', en: 'Nanking' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: [
      'frus-1937-v4',
      'frus-1938-v4',
      'tani-judgment',
      'imtfe-judgment',
      'jacar-16th-division-status-report',
    ],
  },
  {
    id: 'mufushan',
    startDay: dec(13),
    endDay: dec(14),
    title: { 'zh-TW': '山田支隊從鎮江出發，到達烏龍山與幕府山' },
    summary: {
      'zh-TW':
        '日軍《支那事變概史》記，第 13 師團以步兵三個大隊、山砲兵一個大隊為基幹編成山田支隊，派往南京北側，任務是攻略烏龍山與幕府山的砲臺。概史記該支隊 12 月 11 日自鎮江出發，13 日占領烏龍山、14 日占領幕府山；《南京攻略戰概要》的一覽表則記 12 日自鎮江出發往南京，13 日占領烏龍山砲臺。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '出發日是 11 日還是 12 日，兩份日方文件不同，這裡並列；烏龍山 13 日、幕府山 14 日兩份一致。這個事件只寫到達與占領。地圖上的點是今日的位置：鎮江是市區的點，烏龍山與幕府山各取山的點。只有日方一面的記載。',
    },
    places: [
      {
        name: { 'zh-TW': '鎮江（山田支隊出發地）', en: 'Chinkiang' },
        location: { lon: 119.42, lat: 32.189 },
      },
      { name: { 'zh-TW': '烏龍山' }, location: { lon: 118.877, lat: 32.164 } },
      { name: { 'zh-TW': '幕府山' }, location: { lon: 118.79, lat: 32.131 } },
    ],
    camera: { target: { lon: 119.105, lat: 32.16 }, distanceKm: 105 },
    sourceIds: ['jacar-china-incident-history', 'jacar-nanjing-campaign-outline'],
  },
  {
    id: 'yangzhou',
    startDay: dec(14),
    title: { 'zh-TW': '天谷支隊渡江北上，進入揚州' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，天谷支隊依軍命令，12 月 13 日未明渡過長江，14 日下午進入揚州並集結主力；第 13 師團的主力 14 日渡河。《南京攻略戰概要》的一覽表也記 13 日自鎮江渡江、向揚州前進；《支那事變概史》記第 13 師團在天谷支隊之後渡江，20 日攻略滁縣。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '《支那事變概史》關於渡江日與 20 日滁縣的句子帶有不清的字（「(?)」與「□」），以《概要（2）》為準。天谷支隊屬第 11 還是第 13 師團，兩份文件寫法不同，沒有調和，這裡只寫支隊名。座標是今日市區的點位。只有日方一面的記載。',
    },
    places: [
      { name: { 'zh-TW': '揚州' }, location: { lon: 119.408, lat: 32.397 } },
      {
        name: { 'zh-TW': '鎮江（渡江處）', en: 'Chinkiang' },
        location: { lon: 119.42, lat: 32.189 },
      },
    ],
    camera: { target: { lon: 119.414, lat: 32.293 }, distanceKm: 40 },
    sourceIds: [
      'jacar-central-china-operations-2',
      'jacar-nanjing-campaign-outline',
      'jacar-china-incident-history',
    ],
  },
  {
    id: 'entry-ceremony',
    startDay: dec(17),
    title: { 'zh-TW': '日軍方面軍司令官入城，舉行入城式' },
    summary: {
      'zh-TW':
        '日軍的《中支方面地上作戰經過概要（2）》記，第 10 軍司令官 12 月 14 日入城；方面軍司令官 15 日前進到湯水鎮，17 日舉行南京入城式。第 6 師團的《戰時旬報》記，師團長 14 日入南京城內，17 日實施入場式。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '入城式的日期，這兩份日方文件與東京審判的判決書都寫 17 日，判決書另寫松井這天入城。讀過的美國使館電報沒有提到入城式。入城式從哪個城門進、在哪裡舉行，原文那一行被截斷，這裡不寫，標記只放在南京。',
    },
    places: [{ name: { 'zh-TW': '南京' }, location: { lon: 118.779, lat: 32.044 } }],
    camera: { target: { lon: 118.779, lat: 32.044 }, distanceKm: 20 },
    sourceIds: ['jacar-central-china-operations-2', 'jacar-6th-division-reports', 'imtfe-judgment'],
  },
];
