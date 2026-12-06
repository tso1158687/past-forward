import { HistoricalEvent } from '../../../core/history/historical-event';
import { aug, nov, oct, sep } from './unit-positions';

/**
 * Event nodes of the Shanghai 1937 chapter, in chronological order. Day 0 is 13 August 1937.
 *
 * Every statement here follows docs/research/shanghai-events-verified.md, which records what each
 * source says, the quotations that were checked and where the sources disagree. Do not add or
 * change a fact here without updating that document first.
 *
 * Coordinates are present-day locations from OpenStreetMap, standing for the place of 1937; where
 * the old site could only be placed roughly, the event says so. Camera distances are a
 * presentation choice: far enough that every place of the event is in view.
 */
export const SHANGHAI_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'outbreak',
    startDay: aug(13),
    title: { 'zh-TW': '閘北開火，淞滬會戰開始' },
    summary: {
      'zh-TW':
        '8 月 9 日傍晚，日本海軍特別陸戰隊的大山勇夫中尉與一名水兵在虹橋機場附近被中國保安隊擊斃，雙方都說是對方先動手。11 日日本增援的軍艦與陸戰隊抵達上海；美國海軍陸戰隊的官方戰史記，國軍第 88 師 12 日進入閘北。13 日上午九時前後，閘北的淞滬鐵路沿線開始零星槍擊；下午四時起變成砲戰，八字橋一帶是主戰場。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '誰先開火，兩邊說法相反：《申報》說日軍先挑釁，日方的記述與東京外務省說中國軍隊先開火；美國總領事與美國海軍陸戰隊的官方戰史都沒有判斷。虹橋事件的經過同樣各說各話，美國總領事當時的結論是無法查明。第 88 師哪一天進閘北，二手研究另引述說它的一個團 8 日已在市內。大山勇夫的官階照日軍的概史寫中尉，英文來源寫 sub-lieutenant。北站與八字橋的座標是約略位置。',
    },
    places: [
      { name: { 'zh-TW': '北站', en: 'North Station' }, location: { lon: 121.472, lat: 31.252 } },
      {
        name: { 'zh-TW': '八字橋一帶', en: 'Pah Tsz Jao (Eight Character Bridge)' },
        location: { lon: 121.466, lat: 31.273 },
      },
    ],
    camera: { target: { lon: 121.475, lat: 31.25 }, distanceKm: 14 },
    sourceIds: ['frus-1937-v3', 'hold-high-the-torch', 'jm-166', 'jm-179', 'shenbao'],
  },
  {
    id: 'black-saturday',
    startDay: aug(14),
    title: { 'zh-TW': '中國空軍出擊，炸彈落進租界' },
    summary: {
      'zh-TW':
        '8 月 14 日上午，中國空軍的轟炸機攻擊黃浦江上的日本旗艦出雲號與日本領事館，沒有命中。下午四時半前後，炸彈落進租界：兩顆落在南京路外灘的華懋飯店與匯中飯店旁，另兩顆落在愛多亞路大世界前的路口。美國總領事事後的報告說，外灘那幾顆是一隊朝日本領事館與出雲號飛去的飛機一齊投下的；大世界前那一架，中方說是炸彈架被高射砲打壞，他引的一個較晚的估計是那裡約有一千名華人死傷。同一天，國民政府發表《自衛抗戰聲明書》，說中國遇有侵略，只有實行天賦的自衛權。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '傷亡沒有一手統計：一千人是美國總領事事後引的、大世界一處的估計，《申報》記大世界前死傷五、六百人，二手研究寫近一千二百人死亡。中方說飛機被高射砲打傷、炸彈架受損，炸彈自己掉落；美國總領事願意接受這個說法，但認為兩家飯店旁的炸彈很難找到說得通的解釋。',
    },
    places: [
      {
        name: { 'zh-TW': '華懋飯店（南京路外灘）', en: 'Cathay Hotel' },
        location: { lon: 121.485, lat: 31.241 },
      },
      {
        name: { 'zh-TW': '大世界', en: 'Great World' },
        location: { lon: 121.475, lat: 31.229 },
      },
    ],
    camera: { target: { lon: 121.48, lat: 31.237 }, distanceKm: 8 },
    sourceIds: [
      'hold-high-the-torch',
      'frus-1937-v3',
      'frus-1937-v4',
      'jm-166',
      'shenbao',
      'self-defence-declaration',
    ],
  },
  {
    id: 'expeditionary-army',
    startDay: aug(15),
    title: { 'zh-TW': '日本決定派陸軍到上海' },
    summary: {
      'zh-TW':
        '8 月 13 日，日本中央統帥部決定派出以兩個師團為基幹的上海派遣軍；14 日下達動員與派遣的命令，15 日任命陸軍大將松井石根為軍司令官，主力是第 3 與第 11 師團。14、15 兩日，日本海軍航空隊越海轟炸杭州、廣德、南昌與南京的機場。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日本政府 15 日凌晨發表的聲明，原文沒有找到，只有《申報》的轉述，這裡不寫它的內容。兩個師團哪一天離開日本，各來源說法不同；日軍的概史記第一梯隊 20 日出港（這個日期的字跡不清）、21 日在馬鞍群島集合。',
    },
    places: [],
    sourceIds: ['jacar-china-incident-history', 'jm-179', 'jm-166', 'frus-1937-v3', 'shenbao'],
  },
  {
    id: 'hongkou-attacks',
    startDay: aug(16),
    endDay: aug(21),
    title: { 'zh-TW': '國軍圍攻虹口與楊樹浦' },
    summary: {
      'zh-TW':
        '開戰後，國軍圍攻虹口與楊樹浦，把日本海軍陸戰隊壓在公共租界東區、背靠黃浦江的一塊地方。日方記載 8 月 16 日凌晨一時起中國軍全面進攻，是上海戰線最危急的時候；17 日前後陣地一度被突破，隨後擊退。中方報紙說國軍 17 日攻下日本海軍操場，19 日夜衝到匯山碼頭。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '攻下海軍操場與衝到匯山碼頭只有《申報》的中方戰報，報上把師的番號遮掉了。匯山碼頭一役，《申報》記在 19 日夜；二手研究說是第 36 師 21 日發動的，兩說差兩天。匯山碼頭的座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '匯山碼頭', en: 'Wayside Wharf' },
        location: { lon: 121.514, lat: 31.252 },
      },
    ],
    camera: { target: { lon: 121.495, lat: 31.26 }, distanceKm: 12 },
    sourceIds: [
      'jm-166',
      'jacar-china-incident-history',
      'hold-high-the-torch',
      'shenbao',
      'whitney-thesis',
    ],
  },
  {
    id: 'withdrawal-proposal',
    startDay: aug(18),
    endDay: aug(19),
    title: { 'zh-TW': '英國提議雙方撤出上海，日本拒絕' },
    summary: {
      'zh-TW':
        '8 月 18 日，英國向中日兩國提議：雙方把軍隊與軍艦撤出上海一帶，日本僑民改由各國保護。19 日，日本外務次官答覆不能接受。美國沒有加入擔保。',
    },
    certainty: 'confirmed',
    places: [],
    sourceIds: ['frus-1937-v3'],
  },
  {
    id: 'augusta',
    startDay: aug(20),
    title: { 'zh-TW': '美艦奧古斯塔號中彈' },
    summary: {
      'zh-TW':
        '8 月 20 日傍晚，一枚砲彈落在停泊於外灘前的美國巡洋艦奧古斯塔號甲板上爆炸，一名水兵死亡、十八人受傷。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '砲彈是誰的，沒有結論：《申報》說是日艦砲擊南市與浦東時落下的，日本外務省說是中國的砲彈，日本海軍說是哪一邊造的還有疑問。',
    },
    places: [
      {
        name: { 'zh-TW': '外灘前的黃浦江面', en: 'Huangpu River off the Bund' },
        location: { lon: 121.49, lat: 31.242 },
      },
    ],
    camera: { target: { lon: 121.488, lat: 31.242 }, distanceKm: 8 },
    sourceIds: ['frus-1937-v4', 'shenbao'],
  },
  {
    id: 'landing',
    startDay: aug(23),
    title: { 'zh-TW': '上海派遣軍在長江南岸登陸' },
    summary: {
      'zh-TW':
        '8 月 23 日凌晨，上海派遣軍在長江南岸登陸。第 11 師團清晨五時前後在川沙鎮北方強行上岸，下午大致占領川沙鎮一帶；第 3 師團由海軍陸戰隊掩護，三時前後在吳淞鎮南方約一公里半的吳淞鐵路棧橋附近上岸，推進到軍工路一線。兩個師團的第二梯隊在 23 日下午與 24 日跟著上岸。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日軍紀錄裡的川沙鎮在長江邊、吳淞西北約十五公里，不是浦東的川沙。《申報》稱川沙口，又說它就是石洞；地圖照百科的說法標在今日寶山區羅涇的小川沙，與石洞口相距五、六公里，登陸點是哪一處沒有一手依據。《申報》當時報導登陸的日軍已被殲滅或擊退，與日方及外國觀察員的記載相反。美國海軍陸戰隊的官方戰史把登陸寫在 24 日。',
    },
    places: [
      {
        name: { 'zh-TW': '川沙口（小川沙）', en: 'Chuanshakou' },
        location: { lon: 121.363, lat: 31.486 },
      },
      {
        name: { 'zh-TW': '吳淞鐵路棧橋（張華浜）', en: 'Woosung railway wharf' },
        location: { lon: 121.494, lat: 31.36 },
      },
    ],
    camera: { target: { lon: 121.43, lat: 31.42 }, distanceKm: 32 },
    sourceIds: [
      'jacar-china-incident-history',
      'jacar-6th-infantry-maps',
      'jm-166',
      'jm-179',
      'frus-1937-v3',
      'hold-high-the-torch',
      'shenbao',
    ],
  },
  {
    id: 'nanking-road-bomb',
    startDay: aug(23),
    title: { 'zh-TW': '南京路先施公司前落彈' },
    summary: {
      'zh-TW':
        '8 月 23 日下午一時前後，兩顆空投的炸彈落在公共租界蘇州河以南：一顆落在美國海軍使用的倉庫旁，沒有爆炸；另一顆在南京路先施公司與永安公司一帶爆炸。美國總領事當晚報告至少兩百名華人死亡；《申報》轉載工部局次日上午的統計是 173 人死亡、549 人受傷。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '炸彈是誰投的，兩邊說法相反：美國總領事與美國亞洲艦隊司令認為比較可能是中國飛機，《申報》與中央社說調查證明是日機。',
    },
    places: [
      {
        name: { 'zh-TW': '先施公司', en: 'Sincere department store' },
        location: { lon: 121.473, lat: 31.238 },
      },
    ],
    camera: { target: { lon: 121.478, lat: 31.238 }, distanceKm: 8 },
    sourceIds: ['frus-1937-v3', 'frus-1937-v4', 'shenbao'],
  },
  {
    id: 'luodian',
    startDay: aug(28),
    endDay: sep(14),
    title: { 'zh-TW': '羅店爭奪' },
    summary: {
      'zh-TW':
        '日方記載，第 11 師團從川沙鎮南下，8 月 28 日攻下羅店鎮。美國總領事 29 日報告羅店一帶的戰鬥特別激烈。日軍的概史記，軍司令官為了擊滅正在包圍羅店鎮第 11 師團的國軍、接通它與軍主力之間的陸路，把 9 月 3 日到吳淞外海的天谷支隊派往吳淞鎮經月浦鎮到羅店鎮的道路；這個支隊 14 日到了羅店鎮東方，歸第 11 師團指揮。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '羅店哪一天在誰手上，各說不同。日軍的概史記 8 月 28 日攻下；《申報》說羅店 24 日一度失守、25 日收復，28 日擊退日軍的反攻，同一份報紙前後也不一致；二手研究說 8 月 25 日到 9 月 14 日之間雙方多次易手。這裡照日方的日期寫，另兩說並列。陸路哪一天接通，概史沒有寫。',
    },
    places: [{ name: { 'zh-TW': '羅店', en: 'Luodian' }, location: { lon: 121.336, lat: 31.412 } }],
    camera: { target: { lon: 121.38, lat: 31.42 }, distanceKm: 28 },
    sourceIds: ['jacar-china-incident-history', 'frus-1937-v3', 'shenbao', 'whitney-thesis'],
  },
  {
    id: 'south-station',
    startDay: aug(28),
    title: { 'zh-TW': '日機轟炸上海南站' },
    summary: {
      'zh-TW':
        '8 月 28 日中午前後，日本飛機轟炸南市的上海南站。美國總領事次日報告，炸死了幾百名等車的華人難民，受傷的更多。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '時刻，美國總領事寫中午，《申報》寫下午二時許。日方對轟炸目標的說明沒有找到一手記載。南站 1937 年以後沒有重建，座標依今天的南車站路推定。',
    },
    places: [
      {
        name: { 'zh-TW': '上海南站', en: 'Shanghai South Station' },
        location: { lon: 121.487, lat: 31.21 },
      },
    ],
    camera: { target: { lon: 121.485, lat: 31.22 }, distanceKm: 8 },
    sourceIds: ['frus-1937-v3', 'shenbao'],
  },
  {
    id: 'wusong-baoshan',
    startDay: aug(31),
    endDay: sep(6),
    title: { 'zh-TW': '吳淞與寶山失守' },
    summary: {
      'zh-TW':
        '吳淞鎮河岸的國軍陣地一直射擊進出黃浦江的日本船隻。8 月 31 日，第 3 師團的步兵第 68 聯隊在海軍協力下從江上進攻，當天占領吳淞鎮，再向西、向北擴張，9 月 6 日占領寶山城。中方報紙記載，守寶山的是第 98 師的姚子青營，全營殉難。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日期照日軍的概史。《申報》9 月 2 日還說吳淞砲台與寶山城都在國軍手中。姚子青營殉難的日子，《申報》同一期裡就有 6 日與 7 日兩種寫法；二手研究另說寶山 6 日陷落後國軍一度收復、9 日再失。',
    },
    places: [
      { name: { 'zh-TW': '吳淞', en: 'Wusong' }, location: { lon: 121.498, lat: 31.378 } },
      { name: { 'zh-TW': '寶山城', en: 'Baoshan' }, location: { lon: 121.489, lat: 31.412 } },
    ],
    camera: { target: { lon: 121.48, lat: 31.39 }, distanceKm: 16 },
    sourceIds: ['jacar-china-incident-history', 'shenbao', 'whitney-thesis'],
  },
  {
    id: 'september-offensive',
    startDay: sep(11),
    endDay: sep(14),
    title: { 'zh-TW': '國軍退到羅店—北站一線' },
    summary: {
      'zh-TW':
        '9 月 11 日清晨，日軍沿羅店到吳淞的戰線發動大規模進攻。天谷支隊當天進入月浦鎮；第 3 師團 13 日推進到顧家宅東方兩公里；守著公大飛行場北邊的片山支隊，13 日趁國軍後退進到江灣跑馬場東方約一公里半。美國總領事 14 日報告，國軍有秩序地退到一條從羅店向東南到閘北北站的線上。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '《申報》記國軍 12 日中午退出楊行、13 日上午把市中心區的陣地移到北站至江灣一線，與美國總領事的電報相符。顧家宅的位置沒有查到，日軍紀錄只說在吳淞西方約十公里。',
    },
    places: [
      { name: { 'zh-TW': '月浦', en: 'Yuepu' }, location: { lon: 121.417, lat: 31.422 } },
      { name: { 'zh-TW': '楊行', en: 'Yanghang' }, location: { lon: 121.434, lat: 31.366 } },
      { name: { 'zh-TW': '江灣', en: 'Jiangwan' }, location: { lon: 121.475, lat: 31.302 } },
    ],
    camera: { target: { lon: 121.43, lat: 31.36 }, distanceKm: 30 },
    sourceIds: ['jacar-china-incident-history', 'frus-1937-v3', 'frus-1937-v4', 'shenbao'],
  },
  {
    id: 'reinforcements',
    startDay: sep(22),
    endDay: oct(1),
    title: { 'zh-TW': '日軍再增三個師團，主力向南旋轉' },
    summary: {
      'zh-TW':
        '日本中央在 9 月上旬決定增兵。從臺灣來的重藤支隊 9 月 14 日已經登陸，歸第 11 師團指揮；第 101 師團 22 日、第 9 師團 27 日起、第 13 師團 10 月 1 日起，在吳淞與上海之間上岸。9 月 29 日，軍司令官決定不攻楊涇西岸的國軍陣地，主力向南左旋：由右至左以第 9、第 3、第 101 師團為第一線，準備進攻大場鎮；第 11 師團掩護右側，第 13 師團留在右翼後方。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '重藤支隊登陸的「14 日」，概史這一段沒有寫月份，照前後文是 9 月。楊涇是哪一條河、在哪裡，沒有查到。',
    },
    places: [{ name: { 'zh-TW': '吳淞', en: 'Wusong' }, location: { lon: 121.498, lat: 31.378 } }],
    camera: { target: { lon: 121.45, lat: 31.36 }, distanceKm: 32 },
    sourceIds: ['jacar-china-incident-history', 'jacar-9th-division', 'jm-166'],
  },
  {
    id: 'wenzaobang',
    startDay: oct(1),
    endDay: oct(6),
    title: { 'zh-TW': '日軍推到蘊藻浜' },
    summary: {
      'zh-TW':
        '10 月 1 日，第 3 師團到達劉家行至顧家宅的目標線；3 日夜日軍占領劉行，國軍向西退了五到七英里。第 101 師團在 10 月初進到蘊藻浜北岸；4 日傍晚，第 9 師團的兩翼也向南推向蘊藻浜。日本海軍航空隊的戰史記 5 日轟炸後師團開始渡河；《申報》與國軍軍事長官的談話說，日軍一部在 6 日拂曉前渡到南岸。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW': '先渡河的是哪個師團，讀過的來源沒有寫。',
    },
    places: [
      { name: { 'zh-TW': '劉行', en: 'Liuhang' }, location: { lon: 121.368, lat: 31.359 } },
      {
        name: { 'zh-TW': '蘊藻浜（滬太路一帶）', en: 'Wenzaobang Creek' },
        location: { lon: 121.412, lat: 31.34 },
      },
    ],
    camera: { target: { lon: 121.39, lat: 31.345 }, distanceKm: 20 },
    sourceIds: [
      'jacar-china-incident-history',
      'jacar-9th-division',
      'jm-166',
      'frus-1937-v3',
      'shenbao',
    ],
  },
  {
    id: 'wenzaobang-south',
    startDay: oct(7),
    endDay: oct(23),
    title: { 'zh-TW': '蘊藻浜南岸的拉鋸與國軍反攻' },
    summary: {
      'zh-TW':
        '10 月 7 日下起雨來，日本的飛機到 10 日都不能出動，日方的戰史說部隊在及膝的泥濘裡行動。日軍砲彈補充不上，第 9、第 3 師團靠挖對壕一點一點向前。中方報紙記載，蘊藻浜南岸的黑大黃宅、陳家行一帶反覆爭奪；《申報》記 10 月 21 日晚上八時國軍全線總攻。日軍的紀錄說，23 日第 9 師團正面的戰況有了進展，國軍後方部隊開始後退。',
    },
    certainty: 'reported',
    certaintyNote: {
      'zh-TW':
        '反攻的結果說法不一：《申報》當時報成有進展，先報克復黑大黃宅，隔天更正「所傳不確」；二手研究說反攻失敗。參加反攻的部隊與傷亡，讀過的來源裡沒有可靠的記載。黑大黃宅、陳家行的位置沒有查到。',
    },
    places: [
      {
        name: { 'zh-TW': '蘊藻浜（滬太路一帶）', en: 'Wenzaobang Creek' },
        location: { lon: 121.412, lat: 31.34 },
      },
    ],
    camera: { target: { lon: 121.4, lat: 31.325 }, distanceKm: 18 },
    sourceIds: [
      'jm-166',
      'jacar-china-incident-history',
      'shenbao',
      'whitney-thesis',
      'hold-high-the-torch',
    ],
  },
  {
    id: 'tenth-army-order',
    startDay: oct(20),
    title: { 'zh-TW': '日本下令第 10 軍在杭州灣登陸' },
    summary: {
      'zh-TW':
        '10 月 20 日，日本中央統帥部下達第 10 軍的戰鬥序列：軍司令官柳川平助中將，以第 6、第 18、第 114 師團與國崎支隊為基幹，任務是與海軍協力在杭州灣北岸登陸，幫上海派遣軍達成任務。柳川決定在金山衛城附近上岸，迅速推進到松江一帶。日本中央同時從華北抽出第 16 師團，準備在長江上游的白茆口一帶登陸。',
    },
    certainty: 'confirmed',
    places: [],
    sourceIds: ['jacar-china-incident-history', 'jm-179'],
  },
  {
    id: 'dachang',
    startDay: oct(24),
    endDay: oct(26),
    title: { 'zh-TW': '大場失守' },
    summary: {
      'zh-TW':
        '10 月 24 日，日軍司令官下令主力向蘇州河急追。25 日第 3、第 9 師團渡過走馬塘；26 日日軍攻下大場鎮，切斷滬寧鐵路，第 11 師團主力同日投入第 13 與第 9 師團之間，向南翔東方推進。日方記的占領時刻是 26 日 17 時；國軍當天上午九時已下令大場守軍向南移撤。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '二手研究把大場失守寫在 25 日，其餘來源都是 26 日。守大場的師長朱耀華，《申報》說他自殺未死，二手研究說自殺身亡，這裡不寫。',
    },
    places: [{ name: { 'zh-TW': '大場', en: 'Dachang' }, location: { lon: 121.412, lat: 31.289 } }],
    camera: { target: { lon: 121.41, lat: 31.3 }, distanceKm: 20 },
    sourceIds: [
      'jacar-china-incident-history',
      'jm-166',
      'frus-1937-v3',
      'shenbao',
      'whitney-thesis',
    ],
  },
  {
    id: 'zhabei-withdrawal',
    startDay: oct(26),
    endDay: oct(27),
    title: { 'zh-TW': '國軍撤出閘北與江灣' },
    summary: {
      'zh-TW':
        '大場一失，閘北到江灣的突出部隨時會被切斷。10 月 26 日夜，國軍撤出閘北與江灣；美國總領事次日報告，看來是退到蘇州河以南佈防。27 日上午，北站與閘北多處建築已掛上日本旗；日本海軍陸戰隊當天占領閘北一帶，日軍的概史記軍在這一天到達蘇州河一線。閘北燒成一片火海。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '到達蘇州河的日子，第 9 師團自己的紀錄是 28 日清晨才肅清北岸；更西邊的江橋鎮到 11 月 10 日才被日軍占領。火是誰放的，說法相反：美國總領事報告，一般相信是國軍為掩護撤退而放的；《申報》說是日軍進入後縱火。',
    },
    places: [
      { name: { 'zh-TW': '北站', en: 'North Station' }, location: { lon: 121.472, lat: 31.252 } },
      { name: { 'zh-TW': '江灣', en: 'Jiangwan' }, location: { lon: 121.475, lat: 31.302 } },
    ],
    camera: { target: { lon: 121.46, lat: 31.275 }, distanceKm: 18 },
    sourceIds: ['frus-1937-v3', 'jm-166', 'jacar-china-incident-history', 'shenbao'],
  },
  {
    id: 'sihang',
    startDay: oct(27),
    endDay: oct(31),
    title: { 'zh-TW': '四行倉庫的孤軍' },
    summary: {
      'zh-TW':
        '國軍撤出閘北時，第 88 師留下一個營多的兵力守蘇州河北岸的四行倉庫，掩護大軍撤退，由謝晉元與營長楊瑞符帶領，報上稱「八百壯士」。10 月 30 日夜日軍大舉進攻；《申報》記 31 日凌晨二時十分，守軍奉命撤出。美國總領事的電報說，約三百名生還者退到英軍的防線，放下武器。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '撤出的時刻與「奉命」只見於《申報》，它只說守軍移到安全地帶；美國總領事的電報說他們是被日軍的砲火逼出來的，放下武器也只有他這樣寫。人名與番號只見於《申報》，它寫的兵力是「一營以上」。人數說法不一：報上標題寫八百，《申報》11 月 1 日記撤出的是 377 人另有傷者，美國總領事記約 300 名生還者。謝晉元，《申報》有的寫團長，有的寫第 524 團團附。退進倉庫的時間，《申報》另一則寫 26 日凌晨一時。',
    },
    places: [
      {
        name: { 'zh-TW': '四行倉庫', en: 'Sihang Warehouse' },
        location: { lon: 121.466, lat: 31.242 },
      },
    ],
    camera: { target: { lon: 121.468, lat: 31.243 }, distanceKm: 6 },
    sourceIds: ['frus-1937-v3', 'shenbao', 'whitney-thesis'],
  },
  {
    id: 'suzhou-creek',
    startDay: oct(31),
    endDay: nov(5),
    title: { 'zh-TW': '日軍強渡蘇州河' },
    summary: {
      'zh-TW':
        '照日軍的紀錄，重點放在北新涇一帶。第 3 師團 10 月 31 日開始渡蘇州河，左翼只渡過一部就受挫，右翼到 11 月 5 日前後才渡河成功。第 9 師團的右翼隊 11 月 1 日正午強渡，下午三時已有三個大隊過河，推到姚家宅與張家宅南端；次日師團改讓左翼隊在右翼隊的掩護下過河。國軍從正面逆襲，又從南翔方向把兵力移到南岸，第 9 師團一度陷入苦戰。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '美國總領事記日軍 10 月 31 日下午在極司非爾以西約四英里處渡河，11 月 3 日已在南岸幾處站穩；《申報》說渡河的日軍被包圍擊潰。姚家宅、張家宅的位置沒有查到，地圖上標的是周家橋與北新涇。',
    },
    places: [
      { name: { 'zh-TW': '北新涇', en: 'Beixinjing' }, location: { lon: 121.369, lat: 31.218 } },
      { name: { 'zh-TW': '周家橋', en: 'Zhoujiaqiao' }, location: { lon: 121.395, lat: 31.219 } },
    ],
    camera: { target: { lon: 121.385, lat: 31.225 }, distanceKm: 14 },
    sourceIds: ['jacar-china-incident-history', 'jacar-9th-division', 'frus-1937-v3', 'shenbao'],
  },
  {
    id: 'brussels',
    startDay: nov(3),
    title: { 'zh-TW': '九國公約會議在布魯塞爾開幕' },
    summary: {
      'zh-TW':
        '比利時邀集的九國公約簽字國會議原訂 10 月 30 日開會，因比利時內閣更替延到 11 月 3 日開幕。日本在 10 月 27 日決定拒絕出席，德國也拒絕出席。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '常見的說法是蔣中正為了這場會議要部隊在上海多守幾天。讀過的來源裡沒有他本人或當時命令的原文可以證實；美國大使 11 月 3 日的看法是，中國領導層在意的是自己抵抗的機會，不是會議能做到什麼。',
    },
    places: [],
    sourceIds: ['frus-1937-v4', 'frus-1937-v3', 'shenbao'],
  },
  {
    id: 'hangzhou-bay',
    startDay: nov(5),
    title: { 'zh-TW': '第 10 軍在杭州灣北岸登陸' },
    summary: {
      'zh-TW':
        '11 月 4 日夜，第 10 軍的船隊進入杭州灣的泊地。5 日拂曉奇襲登陸：第 6 師團帶著國崎支隊在金山衛城西側上岸，第 18 師團主力在金山衛城東側，從第 18 師團抽出的左側支隊在第 6 師團的左邊。第 6 師團長要國崎支隊上岸後占領金山衛城。日軍的概史說，部隊排除抵抗、越過難走的地形向北，一口氣推到黃浦江一線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日方當時判斷杭州灣沿岸配有約四個師的國軍；二手研究引當時的記述說登陸幾乎沒有遇到抵抗，《申報》事後說當時某總司令部與某師正在調防，日軍乘虛而入。常見的登陸地名全公亭與漕涇，只見於百科，讀過的日軍紀錄沒有這兩個地名。',
    },
    places: [
      {
        name: { 'zh-TW': '金山衛城', en: 'Jinshanwei' },
        location: { lon: 121.317, lat: 30.728 },
      },
    ],
    camera: { target: { lon: 121.31, lat: 30.8 }, distanceKm: 45 },
    sourceIds: [
      'jacar-china-incident-history',
      'jacar-10th-army-map',
      'jm-166',
      'jm-179',
      'hold-high-the-torch',
      'whitney-thesis',
      'shenbao',
    ],
  },
  {
    id: 'songjiang',
    startDay: nov(6),
    endDay: nov(10),
    title: { 'zh-TW': '第 10 軍渡黃浦江，切斷滬杭鐵路' },
    summary: {
      'zh-TW':
        '第 10 軍上岸後一路向北。第 18 師團主力 11 月 6 日到亭林鎮附近；日軍的紀錄說，第 10 軍的先遣隊 6 日正午前後已經到了黃浦江一線。第 6 師團主力 8 日到松江西南的黃浦江左岸，同一天日軍在松江以西切斷滬杭鐵路。9 日第 6 師團正在攻松江，得知上海方面的國軍向西退卻，就把松江交給國崎支隊，主力自行轉向青浦追擊。國崎支隊 10 日占領松江。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '松江哪一天失守，各說不同：日軍第 10 軍方面的紀錄是 10 日；美國海軍陸戰隊的官方戰史寫 9 日；美國總領事 9 日報告日軍「似乎已占領或包圍」松江，11 日才說日方的宣布已獲證實。先遣隊到黃浦江一線的「6 日」，紀錄上的字跡不清。常見的渡江地名米市渡與得勝港，讀過的來源裡沒有。',
    },
    places: [
      { name: { 'zh-TW': '亭林', en: 'Tinglin' }, location: { lon: 121.309, lat: 30.885 } },
      { name: { 'zh-TW': '松江', en: 'Songjiang' }, location: { lon: 121.242, lat: 31.007 } },
    ],
    camera: { target: { lon: 121.27, lat: 30.9 }, distanceKm: 55 },
    sourceIds: [
      'jacar-china-incident-history',
      'jacar-central-china-operations',
      'jacar-10th-army-map',
      'jm-166',
      'hold-high-the-torch',
      'frus-1937-v3',
    ],
  },
  {
    id: 'central-china-area-army',
    startDay: nov(7),
    title: { 'zh-TW': '日軍編成中支那方面軍' },
    summary: {
      'zh-TW':
        '11 月 7 日，日本把上海派遣軍與第 10 軍合編為中支那方面軍，由松井石根指揮，作戰地域限在蘇州到嘉興一線以東。',
    },
    certainty: 'confirmed',
    places: [],
    sourceIds: ['jm-179', 'jm-166', 'jacar-china-incident-history'],
  },
  {
    id: 'withdrawal',
    startDay: nov(8),
    endDay: nov(9),
    title: { 'zh-TW': '國軍撤離上海西郊' },
    summary: {
      'zh-TW':
        '杭州灣登陸的日軍逼近松江。美國總領事 9 日報告，蘇州河以南、上海西郊的國軍在 8 日午夜前後開始有秩序地向西南撤退；他轉述軍事觀察家的看法：這是日軍從杭州灣迅速推向松江造成的。9 日日軍司令官得知第 3 師團當面的國軍正在退卻，下令追擊：第 3 師團主力追向龍華，第 9 師團追向高家灣以東，傍晚都到了指定的線；第 9 師團一部傍晚前到了諸翟鎮與七寶鎮。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '撤退的樣子與方向說法不同：美國總領事寫有秩序地向西南撤退，日方 9 日的情報判斷是全面潰走，第 10 軍方面得到的消息是混亂中向西北退卻，二手研究兩種都引。撤退的命令是誰、在哪一天下的，讀過的來源裡沒有當時的文件；二手研究引述說命令 8 日才到前線，已經太遲。',
    },
    places: [
      { name: { 'zh-TW': '龍華', en: 'Longhua' }, location: { lon: 121.445, lat: 31.175 } },
      { name: { 'zh-TW': '七寶', en: 'Qibao' }, location: { lon: 121.346, lat: 31.16 } },
      { name: { 'zh-TW': '南翔', en: 'Nanxiang' }, location: { lon: 121.312, lat: 31.294 } },
    ],
    camera: { target: { lon: 121.38, lat: 31.22 }, distanceKm: 32 },
    sourceIds: [
      'frus-1937-v3',
      'jacar-china-incident-history',
      'jacar-9th-division',
      'jm-166',
      'whitney-thesis',
    ],
  },
  {
    id: 'nantao',
    startDay: nov(9),
    endDay: nov(12),
    title: { 'zh-TW': '南市陷落，上海的戰事結束' },
    summary: {
      'zh-TW':
        '11 月 9 日，法國神父饒家駒等人奔走設立的南市難民區開放，幾天內湧進約二十五萬人。10 日，第 101 師團的佐藤支隊掃蕩浦東；10、11 兩日日軍砲擊、轟炸南市，11 日第 3 師團以步兵第 5 旅團主力與戰車隊掃蕩南市，美國總領事記日本海軍的部隊也從南市外灘兩處上岸。他 12 日報告，過去二十四小時約有五千名守軍向法國人投降。日軍的戰史記，上海派遣軍 12 日開始全面追擊，肅清了上海及附近的國軍；日軍的概史記青浦在 11 日被第 6 師團攻下，這個師團 12 日進入安亭鎮。日方 11 月 18 日公布：自 8 月 23 日起，日軍在上海地區死亡九千人、受傷兩萬九千人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '難民區的開放日與人數出自 1939 年的《中國年鑑》；協議在 11 月 6 日前已經談成，見美國總領事的電報。「饒家駒」是通行的中文名，年鑑只寫 Father Jacquinot de Besange。南市守軍的人數，日軍的概史記當時約有兩千名保安隊與潰兵，與美國總領事的五千人不同。青浦 11 日失守只有日方的紀錄，美國總領事當天只說「據報」，《申報》12、13 日還寫青浦在國軍手中。中方的傷亡，讀過的來源裡沒有一手數字，這裡不寫。',
    },
    places: [
      { name: { 'zh-TW': '南市', en: 'Nantao' }, location: { lon: 121.488, lat: 31.229 } },
      { name: { 'zh-TW': '安亭', en: 'Anting' }, location: { lon: 121.16, lat: 31.296 } },
    ],
    camera: { target: { lon: 121.38, lat: 31.24 }, distanceKm: 40 },
    sourceIds: [
      'frus-1937-v3',
      'jacar-china-incident-history',
      'jacar-central-china-operations',
      'jm-179',
      'china-year-book-1939',
    ],
  },
];
