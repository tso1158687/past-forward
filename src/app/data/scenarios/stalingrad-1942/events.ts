import { HistoricalEvent } from '../../../core/history/historical-event';
import { aug, dec, feb, jan, jul, nov, oct, sep } from './unit-positions';

/**
 * Event nodes of the Stalingrad 1942 chapter, in chronological order. Day 0 is 17 July 1942.
 *
 * Every statement here follows docs/research/stalingrad-events-verified.md, which records what each
 * source says, the quotations that were checked and where the sources disagree. Events whose
 * sources disagree are marked 'disputed'; claims carried by a single relayed source are marked
 * 'reported'. Do not add or change a fact here without updating that document first.
 *
 * Coordinates are present-day locations standing for the place of 1942; where a wartime site
 * could only be placed roughly, the event says so. Camera distances are a presentation choice:
 * far enough that every place of the event is in view.
 */
export const STALINGRAD_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'don-bend-contact',
    startDay: jul(17),
    title: { 'zh-TW': '德軍先遣隊抵達奇爾河上游的博科夫斯卡亞' },
    summary: {
      'zh-TW':
        '7 月 17 日，保盧斯所部兩個師的先遣隊在只遇到輕微抵抗的情況下，進入奇爾河上游的博科夫斯卡亞（Bokovskaya）。美國陸軍官方戰史記，蘇聯文獻把德軍 7 月 17 日出現在奇爾河當作史達林格勒防禦戰的開始。在這之前的 7 月 12 日，蘇軍最高統帥部用鐵木辛哥的西南方面軍司令部、第 62、63、64 三個預備集團軍，以及原西南方面軍留下的第 21 集團軍，組成史達林格勒方面軍。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '蘇方以 7 月 17 日為起點，是美國官方戰史轉述蘇聯文獻的說法，不是蘇方原件。兩本官方戰史對蘇軍當天的位置寫法不同：一本說第 62 集團軍在奇爾河上設了警戒線、第 64 集團軍 16 日才開始下車、還要一個星期才到齊，另一本說兩個集團軍的前進部隊在奇爾河上。座標取今日同名村落，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '博科夫斯卡亞', en: 'Bokovskaya' },
        location: { lon: 41.834, lat: 49.222 },
      },
    ],
    camera: { target: { lon: 41.834, lat: 49.222 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'stalingrad-ordered',
    startDay: jul(19),
    endDay: jul(23),
    title: { 'zh-TW': '希特勒改令第 6 集團軍奪取史達林格勒' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史記，希特勒 7 月 17 日夜給 B 集團軍群的命令，要第 6 集團軍已到博科夫斯卡亞的兩個師向東推進，並「朝史達林格勒方向取地」。7 月 19 日的命令要保盧斯只留輕兵守頓河，「以大膽的高速突擊奪取史達林格勒」，並從第 4 裝甲集團軍撥給他第 51 軍與第 14 裝甲軍。7 月 23 日，第 6 集團軍在奇爾河以東撞上蘇軍的主線；同一天，戈爾多夫接替鐵木辛哥，任史達林格勒方面軍司令。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '改令的日期兩本官方戰史不同：《Moscow to Stalingrad》寫 19 日（註腳記命令日期 19.7.42），《Stalingrad to Berlin》寫 18 日；兩書都沒說依據。戈爾多夫接任的月份是從上文推出的。命令本身不是在卡拉奇或史達林格勒下的，地圖只標這兩處作為作戰目標，座標是今日位置，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '卡拉奇（頓河畔）', en: 'Kalach-na-Donu' },
        location: { lon: 43.538, lat: 48.682 },
      },
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.018, lat: 48.697 }, distanceKm: 150 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'directive-45',
    startDay: jul(23),
    endDay: jul(25),
    title: { 'zh-TW': '第 45 號指令分派高加索與史達林格勒兩路攻勢' },
    summary: {
      'zh-TW':
        '陸軍部小冊與美國陸軍官方戰史都記，第 45 號指令在 7 月 23 日發出；官方戰史說它 25 日當天送達 A、B 兩個集團軍群，題為繼續「不倫瑞克」（BRAUNSCHWEIG）作戰。原先的 BLAU IV 第一次被明確寫出，交給 A 集團軍群，代號 EDELWEISS。B 集團軍群的代號是 FISCHREIHER（蒼鷺），保留原有的兩項任務：防守頓河一線，並奪取史達林格勒。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '指令發出地來源沒寫，希特勒的大本營當時在地圖範圍外的文尼察，所以地圖只標指令針對的史達林格勒，座標是今日伏爾加格勒市中心。25 日是美國官方戰史說的送達日；陸軍部小冊沒寫送達日，也沒有 EDELWEISS、FISCHREIHER 這兩個代號。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.709 }, distanceKm: 150 },
    sourceIds: [
      'da-pam-20-261a',
      'ziemke-bauer-moscow-to-stalingrad',
      'ziemke-stalingrad-to-berlin',
    ],
  },
  {
    id: 'kalach-counterattack',
    startDay: jul(25),
    endDay: jul(28),
    title: { 'zh-TW': '蘇軍兩個坦克集團軍在卡拉奇橋頭堡反擊' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史轉述莫斯卡連科的回憶錄：他 7 月 25 日指揮第 1 坦克集團軍開始反擊，華西列夫斯基以蘇軍最高統帥部代表的身分在場；該集團軍有坦克第 13 軍與坦克第 28 軍（共三百多輛坦克）和一個步兵師，克魯琴金的第 4 坦克集團軍 28 日帶一個坦克軍加入。德軍這一側，第 6 集團軍參謀長 25 日對 B 集團軍群作戰處長說：「暫時出現某種危機。」26 日，保盧斯把卡拉奇周圍的前鋒收回。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '蘇軍反擊的日期、番號與坦克數是美國官方戰史轉述莫斯卡連科回憶錄，沒有蘇方原件。座標是今日位置，是約略位置；橋頭堡的範圍來源只寫從卡拉奇到下奇爾斯卡亞。',
    },
    places: [
      {
        name: { 'zh-TW': '卡拉奇（頓河畔）', en: 'Kalach-na-Donu' },
        location: { lon: 43.538, lat: 48.682 },
      },
      {
        name: { 'zh-TW': '下奇爾斯卡亞', en: 'Nizhne-Chirskaya' },
        location: { lon: 43.086, lat: 48.36 },
      },
    ],
    camera: { target: { lon: 43.31, lat: 48.52 }, distanceKm: 100 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'order-227',
    startDay: jul(28),
    title: { 'zh-TW': '第 227 號命令「一步也不許後退」下達' },
    summary: {
      'zh-TW':
        '7 月 28 日，史達林以國防人民委員的身分簽署第 227 號命令，通稱「一步也不許後退！」（Ни шагу назад!）。命令的俄文原文要求各方面軍在轄區內組建一到三個懲戒營（每營 800 人）；各集團軍組建五到十個懲戒連（每連 150 到 200 人），以及三到五個阻截隊（每隊至多 200 人），阻截隊設在不穩定師的緊後方，遇到恐慌與無秩序後退時就地槍決恐慌者與怯戰者。美國陸軍官方戰史引的德軍檔案譯文，數字與俄文原文不同。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '數字照俄文原文（維基文庫謄本，附 RGVA 檔案出處）寫；美國官方戰史引的德軍檔案譯文把懲戒營寫成每營 500 人、懲戒連寫成每集團軍三到五個。這是一份命令，來源沒寫簽署地點，所以不標地圖位置。',
    },
    places: [],
    sourceIds: ['order-227', 'ziemke-bauer-moscow-to-stalingrad'],
  },
  {
    id: 'hoth-turns-northeast',
    startDay: jul(31),
    endDay: aug(3),
    title: { 'zh-TW': '第 4 裝甲集團軍轉隸 B 集團軍群並轉向東北' },
    summary: {
      'zh-TW':
        '7 月 31 日，希特勒修改第 45 號指令：第 4 裝甲集團軍司令部連同第 48 裝甲軍、第 4 軍與羅馬尼亞第 6 軍轉隸 B 集團軍群，霍特帶著司令部與三個軍北上。8 月 1 日，第 4 裝甲集團軍從齊姆良斯卡亞（Tsimlyanskiy）與列蒙特納亞轉向東北；兩天後，在科捷利尼科沃附近俘獲數列滿載蘇軍的運兵列車，先遣隊到達史達林格勒東南 60 英里的阿克賽河，遇上第 64 集團軍代理司令崔可夫用該集團軍部隊與若干預備師編成的史達林格勒方面軍南集群。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '發令的人，兩本官方戰史寫希特勒，陸軍部小冊寫哈爾德（7 月 31 日發給 A、B 兩個集團軍群），應是同一道陸軍總司令部的命令。阿克賽河有兩條同名河，來源只寫史達林格勒東南 60 英里，兩條都對不上，所以座標不放。齊姆良斯卡亞的舊村已經在水庫底下，座標是推定的舊村址，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '齊姆良斯卡亞', en: 'Tsimlyanskaya' },
        location: { lon: 42.273, lat: 47.705 },
      },
      {
        name: { 'zh-TW': '科捷利尼科沃', en: 'Kotelnikovo' },
        location: { lon: 43.133, lat: 47.633 },
      },
    ],
    camera: { target: { lon: 42.614, lat: 47.64 }, distanceKm: 160 },
    sourceIds: [
      'ziemke-bauer-moscow-to-stalingrad',
      'ziemke-stalingrad-to-berlin',
      'da-pam-20-261a',
    ],
  },
  {
    id: 'southeast-front',
    startDay: aug(5),
    title: { 'zh-TW': '蘇軍分設東南方面軍，葉廖緬科出任司令' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史轉述葉廖緬科的回憶錄：8 月 1 日夜，史達林告訴他要把史達林格勒方面軍分成史達林格勒方面軍與東南方面軍；兩個方面軍的分界線從卡拉奇到流經市區中央的察里察河。分設 8 月 5 日生效，兩個方面軍的司令部都在史達林格勒。葉廖緬科建議整個市區歸同一個方面軍，被史達林與華西列夫斯基否決。之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌，另一本與蘇聯出版的戰史作 13 日。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '8 月 5 日分設兩本官方戰史一致；統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯出版的戰史（前一書的註腳轉述，縮寫 IVOVSS）寫 13 日。分設與分界線的經過是轉述葉廖緬科回憶錄。座標是今日位置，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
      {
        name: { 'zh-TW': '卡拉奇（頓河畔）', en: 'Kalach-na-Donu' },
        location: { lon: 43.538, lat: 48.682 },
      },
    ],
    camera: { target: { lon: 44.018, lat: 48.697 }, distanceKm: 150 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'kalach-pocket',
    startDay: aug(7),
    endDay: aug(11),
    title: { 'zh-TW': '德軍在卡拉奇以西合圍蘇軍第 62 集團軍一部' },
    summary: {
      'zh-TW':
        '8 月 7 日早晨，德軍第 14、第 24 裝甲軍從東北與西南兩側緊貼頓河攻入卡拉奇橋頭堡，傍晚前鋒會合，困住第 62 集團軍的主力。兩個裝甲軍連同第 51 軍的步兵又用四天肅清口袋，俘虜近五萬人，這個數字出自第 6 集團軍的作戰日誌，是德軍自己的數字。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '8 月 11 日是由「7 日加四天」推出，來源沒有直接寫。被圍的是第 62 集團軍的「主力」，還是它與第 1 坦克集團軍的「前出部隊」，兩本官方戰史寫法不同。座標只標卡拉奇，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '卡拉奇（頓河畔）', en: 'Kalach-na-Donu' },
        location: { lon: 43.538, lat: 48.682 },
      },
    ],
    camera: { target: { lon: 43.538, lat: 48.682 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'don-bend-cleared',
    startDay: aug(15),
    endDay: aug(18),
    title: { 'zh-TW': '德軍清除頓河彎曲部東北角，蘇軍留下橋頭堡' },
    summary: {
      'zh-TW':
        '8 月 11 日，保盧斯命令第 14、第 24 裝甲軍北移，清除頓河彎曲部的「東北角」並在那裡取得橋頭堡，作為向史達林格勒推進的跳板；當時蘇軍第 4 坦克集團軍與第 21 集團軍仍守著從克列茨卡亞到佩斯科瓦特卡的橋頭堡線。15 日，保盧斯發動攻擊，兩天內，兩個裝甲軍清除了整個頓河環，第 8 軍在特列霍斯特羅夫斯卡亞附近取得兩個小橋頭堡。近衛第 1 集團軍的莫斯卡連科 18 日重建了從克列緬斯卡亞到西羅京斯卡亞、長 20 英里的橋頭堡。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW': '近衛第 1 集團軍是「重建」橋頭堡，不是一直保住。座標取今日同名村落，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '克列茨卡亞', en: 'Kletskaya' },
        location: { lon: 43.059, lat: 49.312 },
      },
      {
        name: { 'zh-TW': '克列緬斯卡亞', en: 'Kremenskaya' },
        location: { lon: 43.455, lat: 49.479 },
      },
      {
        name: { 'zh-TW': '西羅京斯卡亞', en: 'Sirotinskaya' },
        location: { lon: 43.672, lat: 49.258 },
      },
      {
        name: { 'zh-TW': '特列霍斯特羅夫斯卡亞', en: 'Trekhostrovskaya' },
        location: { lon: 43.923, lat: 49.094 },
      },
    ],
    camera: { target: { lon: 43.491, lat: 49.286 }, distanceKm: 130 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'don-crossing',
    startDay: aug(21),
    title: { 'zh-TW': '第 51 軍在韋爾佳奇渡過頓河' },
    summary: {
      'zh-TW':
        '8 月 21 日早晨，第 51 軍向東渡過頓河，朝韋爾佳奇（Vertyachiy）攻擊，蘇軍完全沒有料到，幾小時內就取得約 3 × 5 英里的橋頭堡。次日清晨，工兵架好兩座 20 噸的橋，第 14 裝甲軍的坦克開始過河。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '日期 8 月 21 日兩書一致；是哪支部隊在 21 日渡河，兩書寫法不同（另一本把 21 日寫成第 14 裝甲軍「突出」，沒有提到韋爾佳奇），這裡採《Moscow to Stalingrad》。座標取今日同名村落，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '韋爾佳奇', en: 'Vertyachiy' },
        location: { lon: 43.911, lat: 48.945 },
      },
    ],
    camera: { target: { lon: 43.911, lat: 48.945 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'volga-reached',
    startDay: aug(23),
    title: { 'zh-TW': '第 14 裝甲軍衝到伏爾加河，德國空軍轟炸市區' },
    summary: {
      'zh-TW':
        '8 月 23 日早晨，第 14 裝甲軍在第 8 航空軍的炸彈幕後衝出韋爾佳奇橋頭堡，十二小時多裡前進 36 英里，在城北的伏爾加河上取得立足點。官方戰史引德國空軍史寫，當天飛機在該軍前方與史達林格勒北部四分之一投下 1,000 噸炸彈。同一天，市政當局開始疏散不在軍工廠工作的平民，兩天後蘇軍最高統帥部宣布史達林格勒進入圍城狀態。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '《Moscow to Stalingrad》與陸軍部小冊都記 8 月 23 日；《Stalingrad to Berlin》寫 21 日突出、三天後到伏爾加河，等於 24 日。到達的確切地點來源只寫「城北的伏爾加河」，所以地圖標出發點韋爾佳奇與史達林格勒市中心，座標是約略位置。1,000 噸是官方戰史引德國空軍史的數字，不是蘇方數字。',
    },
    places: [
      {
        name: { 'zh-TW': '韋爾佳奇', en: 'Vertyachiy' },
        location: { lon: 43.911, lat: 48.945 },
      },
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.205, lat: 48.829 }, distanceKm: 100 },
    sourceIds: [
      'ziemke-bauer-moscow-to-stalingrad',
      'ziemke-stalingrad-to-berlin',
      'da-pam-20-261a',
    ],
  },
  {
    id: 'wietersheim',
    startDay: aug(26),
    title: { 'zh-TW': '維特斯海姆請求撤回，保盧斯回覆「不准撤」' },
    summary: {
      'zh-TW':
        '8 月 26 日，一次反擊打掉第 14 裝甲軍在兩河之間 3 英里的前線；下午，軍長維特斯海姆電告，以現有兵力無法留在伏爾加河上並保住後方通訊，「今晚必須撤回，請求決定」。保盧斯回答「不准撤」，並把第 51 軍與第 8 軍向東拉伸，與第 14 裝甲軍的前線接上。9 月 16 日，維特斯海姆在又幾次類似的交換意見後被「調去另一職務」，第 14 裝甲軍軍長由胡貝接任。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '「調去另一職務」是官方戰史加引號的寫法，不寫成撤職。另一本官方戰史沒有寫這次請求撤回，只寫 26 日該軍打退一次協調良好的強力反擊後，報告恐怕擋不住第二次。事件發生在城北的伏爾加河岸，確切地點來源沒寫，座標只標史達林格勒市中心，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.709 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'armies-link-up',
    startDay: aug(29),
    endDay: sep(3),
    title: { 'zh-TW': '第 4 裝甲集團軍突破，與第 6 集團軍在城西會合' },
    summary: {
      'zh-TW':
        '8 月 29 日，第 4 裝甲集團軍的第 48 裝甲軍到達卡爾波夫卡河；次日早晨，在史達林格勒西南 30 英里的加夫里洛夫卡取得橋頭堡，蘇軍第 62、第 64 集團軍面臨被合圍，被迫退到史達林格勒郊區。31 日，魏克斯命令保盧斯與霍特在史達林格勒正東的皮托姆尼克會合。9 月 2 日下午，第 4 裝甲集團軍報告前方到離市中心 6 英里的沃羅波諾沃車站都已沒有蘇軍；3 日清晨，第 6 集團軍與第 4 裝甲集團軍在沃羅波諾沃西北 7 英里的貢恰拉（Gonchary）接上頭。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '兩個德軍集團軍會合的地點兩本官方戰史不同：《Moscow to Stalingrad》寫貢恰拉，《Stalingrad to Berlin》寫皮托姆尼克附近，兩地相距約 15 公里。《Moscow to Stalingrad》那句沒標日期，3 日是由上下文推出。貢恰拉與加夫里洛夫卡不標在地圖上；皮托姆尼克與沃羅波諾沃的座標是今日位置，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '皮托姆尼克', en: 'Pitomnik' },
        location: { lon: 44.25, lat: 48.743 },
      },
      {
        name: { 'zh-TW': '沃羅波諾沃', en: 'Voroponovo' },
        location: { lon: 44.337, lat: 48.682 },
      },
    ],
    camera: { target: { lon: 44.284, lat: 48.706 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'northern-counterattack',
    startDay: sep(5),
    title: { 'zh-TW': '蘇軍三個集團軍從城北向南反擊' },
    summary: {
      'zh-TW':
        '9 月 3 日，史達林致電朱可夫，說敵人距史達林格勒「三俄里」，要北面與西北面的部隊立刻攻擊；朱可夫還沒準備好，要再等一天半運彈藥。9 月 5 日拂曉，朱可夫在近衛第 1 集團軍的觀察所，面對德軍第 14 裝甲軍的北面防線，看反擊開始。第 66 集團軍 9 時、第 24 集團軍 13 時先後加入；到那時，莫斯卡連科的各師已被擋下並遭到反擊。第 14 裝甲軍清掉約六處突破口，天黑前恢復完整防線；中午，保盧斯取消第 51 軍攻入史達林格勒的行動，把第 6 集團軍的空中支援全部轉到北線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '《Moscow to Stalingrad》同一段後文把中間的集團軍寫成「第 1 突擊集團軍」，三個集團軍裡沒有它，是該書前後不一，本事件不採用。來源寫朱可夫在觀察所看反擊開始，沒有寫他直接指揮第 24、第 66 集團軍。座標是今日市中心，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.709 }, distanceKm: 60 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'kuporosnoye',
    startDay: sep(10),
    title: { 'zh-TW': '德軍一個營到達庫波羅斯諾耶，第 62 集團軍被隔開' },
    summary: {
      'zh-TW':
        '9 月 10 日早晨，第 4 裝甲集團軍第 29 摩托化師的一個營，在史達林格勒南郊的庫波羅斯諾耶（Kuporosnoye）抵達伏爾加河。同一天，第 4 裝甲集團軍楔入第 62 與第 64 集團軍之間，把第 62 集團軍隔在城內。當夜，這個營在河邊被南北兩面猛攻，丟掉了緊鄰河邊的半英里，之後四天混戰不止。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史的日期一致，範圍不同：另一本寫 8 至 10 日三天內楔入到河，該營又花了五天才站穩。座標取今日 Купоросный 的座標，視為當年的庫波羅斯諾耶是推定，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '庫波羅斯諾耶', en: 'Kuporosnoye' },
        location: { lon: 44.454, lat: 48.654 },
      },
    ],
    camera: { target: { lon: 44.454, lat: 48.654 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'chuikov',
    startDay: sep(12),
    title: { 'zh-TW': '崔可夫接任第 62 集團軍司令' },
    summary: {
      'zh-TW':
        '9 月 12 日早晨，葉廖緬科與赫魯雪夫向新任第 62 集團軍司令崔可夫做簡報。前任司令洛帕京中將在卡拉奇橋頭堡損失了該集團軍的大半；官方戰史引蘇方的說法，他不相信他的集團軍守得住這座城。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '來源只寫 12 日早晨崔可夫已是「新任」司令，沒有寫正式接任的日期，所以寫「12 日已就任」。洛帕京不相信守得住，是官方戰史引號內的蘇方說法。座標只用史達林格勒市中心定位，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.709 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'city-assault',
    startDay: sep(13),
    endDay: sep(14),
    title: { 'zh-TW': '德軍攻入市中心，14 日到達主車站與河岸' },
    summary: {
      'zh-TW':
        '9 月 13 日早晨，第 51 軍的砲兵開火，步兵從西北面壓向馬馬耶夫崗；入夜，德軍進到崗西一英里的樹林與韃靼壕溝的盡頭，也就是市區的邊緣。14 日，第 48 裝甲軍在南區到達車站，並把一個突擊矛頭打到察里察河；察里察河以北，第 51 軍兩個師並排衝進市中心，12 時拿下主車站，15 時在自來水廠到達伏爾加河。到天黑，第 51 軍占有近一英里的河岸，架在那裡的反坦克砲擊沉兩艘渡輪和一艘汽船；蘇聯戰史說主車站 14 日上午易手五次。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '德軍到河的程度兩本官方戰史寫法不同：《Moscow to Stalingrad》寫 14 日 15 時在自來水廠到河、天黑前占近一英里河岸；《Stalingrad to Berlin》寫 13 日到達第一車站、花了一週才從車站推到河邊。「主車站」與「第一車站」是不是同一座，官方戰史沒說。座標取今日 Волгоград-1 站，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '主車站（今伏爾加格勒 1 站）', en: 'Railroad Station I' },
        location: { lon: 44.514, lat: 48.713 },
      },
      {
        name: { 'zh-TW': '馬馬耶夫崗（102 高地）', en: 'Mamayev Kurgan (Height 102)' },
        location: { lon: 44.537, lat: 48.742 },
      },
      {
        name: { 'zh-TW': '察里察河一帶', en: 'Tsaritsa River' },
        location: { lon: 44.514, lat: 48.698 },
      },
    ],
    camera: { target: { lon: 44.522, lat: 48.72 }, distanceKm: 25 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'thirteenth-guards',
    startDay: sep(15),
    endDay: sep(16),
    title: { 'zh-TW': '近衛步兵第 13 師渡河進城，馬馬耶夫崗爭奪開始' },
    summary: {
      'zh-TW':
        '9 月 14 日，史達林在克里姆林宮收到當天戰報，指示華西列夫斯基叫葉廖緬科把史達林格勒地區最好的一個師送進去，就是羅季姆采夫少將的近衛步兵第 13 師。羅季姆采夫當天下午到崔可夫的司令部，這個約 1 萬人的師在夜間渡過伏爾加河，官方戰史記他確實打破了德軍在車站以東對河岸的控制。馬馬耶夫崗方面，官方戰史記第 51 軍 15 日拿下該崗；隔天羅季姆采夫的一個團猛攻，有些蘇聯說法稱該團奪回並守了至少再十天，但第 6 集團軍的紀錄顯示 15 日後蘇軍多次嘗試都沒能把德軍趕下崗。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '馬馬耶夫崗在 15 日之後歸誰，德蘇說法不同，《Moscow to Stalingrad》並列兩說、沒有裁決，所以不寫成明確的易手結果；另一本只寫此後崗與車站的戰鬥激烈到難分誰攻誰守。渡河是 14 日夜，由上下文推出。近衛第 13 師只見於《Moscow to Stalingrad》。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒市區西岸', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
      {
        name: { 'zh-TW': '馬馬耶夫崗（102 高地）', en: 'Mamayev Kurgan (Height 102)' },
        location: { lon: 44.537, lat: 48.742 },
      },
    ],
    camera: { target: { lon: 44.518, lat: 48.727 }, distanceKm: 25 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'centre-secured',
    startDay: sep(26),
    title: { 'zh-TW': '保盧斯宣告市中心已確保，戰旗升上市中心建築' },
    summary: {
      'zh-TW':
        '9 月 26 日下午，保盧斯宣告市中心已確保；此前碼頭、最後幾棟政府建築，以及崔可夫原司令部所在的大掩蔽部已被攻佔。他在報告裡說：「中午起，德國戰旗已在黨部大樓上飄揚。」另一本官方戰史寫的是保盧斯報告第 6 集團軍已在紅場的政府大樓升起納粹旗。官方戰史說，察里察河兩側的抵抗實際上遠遠沒有結束。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史對旗升在哪棟建築的稱呼不同：一本是黨部大樓，另一本是紅場的政府大樓，是不是同一棟來源沒說。這是德方的報告（第 6 集團軍作戰日誌），不是蘇軍承認。座標取紅場（今陣亡戰士廣場）的座標，是約略位置。',
    },
    places: [
      {
        name: {
          'zh-TW': '市中心廣場（紅場，今陣亡戰士廣場）',
          en: 'Red Square (now Square of the Fallen Fighters)',
        },
        location: { lon: 44.515, lat: 48.708 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.708 }, distanceKm: 25 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'orlovka',
    startDay: sep(27),
    endDay: oct(6),
    title: { 'zh-TW': '德軍北攻工廠區與奧爾洛夫卡，10 月 6 日暫停' },
    summary: {
      'zh-TW':
        '保盧斯下令 9 月 27 日開始向北進攻；第一天取得的目標是 107.5 高地、其西北的街區，以及「紅十月」居民點西北的溝谷。28 日，第 51 軍拿下「街壘」居民點約一半；30 日，第 14 裝甲軍從北面攻入奧爾洛夫卡。10 月 1 日起戰況成了拉鋸戰，第 6 集團軍守住已取得的地方。10 月 6 日，第 6 集團軍的作戰日誌記：「因步兵戰鬥兵力異常低下，集團軍向史達林格勒的攻勢必須暫時中止。」官方戰史記，希特勒同日重申完全佔領史達林格勒是 B 集團軍群最重要的任務。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史對 10 月 6 日的日期一致；另一本寫有一個師的步兵營平均只剩 3 名軍官、11 名士官和 62 名士兵。奧爾洛夫卡的座標取今日同名村落，視為同一地是推定；兩座工廠的座標是約略位置。目標與日期出自第 6 集團軍作戰日誌，是德方的紀錄。',
    },
    places: [
      {
        name: { 'zh-TW': '奧爾洛夫卡', en: 'Orlovka' },
        location: { lon: 44.534, lat: 48.847 },
      },
      {
        name: { 'zh-TW': '「街壘」廠', en: 'Barrikady Factory' },
        location: { lon: 44.58, lat: 48.776 },
      },
      {
        name: { 'zh-TW': '「紅十月」廠', en: 'Krasny Oktyabr Factory' },
        location: { lon: 44.562, lat: 48.762 },
      },
    ],
    camera: { target: { lon: 44.559, lat: 48.805 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'don-front',
    startDay: sep(28),
    title: { 'zh-TW': '蘇軍改組方面軍，頓河方面軍成立' },
    summary: {
      'zh-TW':
        '9 月 28 日，史達林格勒方面軍改名為頓河方面軍，羅科索夫斯基被調來接掌。葉廖緬科卸下兼任的雙重指揮，保留東南方面軍，該方面軍改名後成為史達林格勒方面軍。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '28 日這個日期只明寫在史達林格勒方面軍改名頓河方面軍；東南方面軍同日改名是推論。日期出自美國官方戰史轉述蘇聯出版的戰史；另一本官方戰史寫了同樣的改組，沒有寫日期。這是指揮機構的調整，沒有地點。',
    },
    places: [],
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'rumanian-third-army',
    startDay: oct(10),
    title: { 'zh-TW': '羅馬尼亞第 3 集團軍接手頓河防線' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史《Moscow to Stalingrad》記，10 月 10 日羅馬尼亞第 3 集團軍接管霍皮奧爾河（Khoper）以東的頓河防線；該集團軍共 11 個師，從 A 集團軍群調來，希特勒 9 月初才同意調動。陸軍部小冊記，9 月 24 日，羅馬尼亞人向陸軍總司令部作戰處指出，他們要以 69 個營守 105 英里的正面。官方戰史記，綏拉菲莫維奇橋頭堡在羅馬尼亞第 3 集團軍的防區裡。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '接防的時間兩本官方戰史不同：一本寫 10 月 10 日接管霍皮奧爾河以東，另一本寫 9 月底上來接管，來源沒有說明差別。防區兩端的地名來源沒有寫，只寫在霍皮奧爾河以東，所以地圖只標綏拉菲莫維奇橋頭堡所在的綏拉菲莫維奇，座標取今日同名城鎮，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '綏拉菲莫維奇', en: 'Serafimovich' },
        location: { lon: 42.733, lat: 49.583 },
      },
    ],
    camera: { target: { lon: 42.733, lat: 49.583 }, distanceKm: 100 },
    sourceIds: [
      'ziemke-bauer-moscow-to-stalingrad',
      'ziemke-stalingrad-to-berlin',
      'da-pam-20-261a',
    ],
  },
  {
    id: 'tractor-factory',
    startDay: oct(14),
    endDay: oct(17),
    title: { 'zh-TW': '德軍進攻拖拉機廠，打進「街壘」廠' },
    summary: {
      'zh-TW':
        '10 月 14 日清晨，保盧斯把前進指揮所設在拖拉機廠西邊的戈羅季什切（Gorodishche）；第 14 裝甲師的坦克與裝甲擲彈兵天亮時在小雨中出動，約 10 時進入拖拉機廠。15 日 7 時前，該師一個裝甲擲彈兵團打到拖拉機廠以東的伏爾加河，第 62 集團軍的橋頭堡被切成兩段；天黑前，拖拉機廠與磚廠已被佔領。16 日早晨，第 14 裝甲師與第 305 步兵師轉向南，中午拿下槍砲廠（即「街壘」廠）的一半；17 日，槍砲廠與其西邊的街區被拿下。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史的日期一致（另一本寫 14 日重新進攻、次日拿下拖拉機廠並到達伏爾加河）。拖拉機廠 15 日天黑前已被佔領，「街壘」廠是 16 日拿下一半、17 日拿下，所以事件跨 14 至 17 日。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '拖拉機廠', en: 'Tractor Factory' },
        location: { lon: 44.606, lat: 48.802 },
      },
      {
        name: { 'zh-TW': '「街壘」廠', en: 'Barrikady Factory' },
        location: { lon: 44.58, lat: 48.776 },
      },
      {
        name: { 'zh-TW': '戈羅季什切', en: 'Gorodishche' },
        location: { lon: 44.476, lat: 48.809 },
      },
    ],
    camera: { target: { lon: 44.541, lat: 48.79 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'red-october',
    startDay: oct(23),
    title: { 'zh-TW': '德軍攻佔「紅十月」廠約一半' },
    summary: {
      'zh-TW':
        '10 月 23 日，賽德利茨指揮的第 51 軍由第 79 步兵師領頭，再度發動進攻。下午，德軍已占冶金廠的一半、麵包廠西邊的街區與大半個麵包廠，入夜時在伏爾加河上有一個矛頭。另一本官方戰史把 23 日稱為特別成功的一天，德軍拿下「紅十月」冶金廠的一半、幾個街區與原市立麵包廠廢墟的大部分。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史的日期一致。《Stalingrad to Berlin》稱「紅十月」冶金廠，《Moscow to Stalingrad》這一段只寫「冶金廠」。兩書寫的都是「拿下一半」，不是整座工廠。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '「紅十月」廠', en: 'Krasny Oktyabr Factory' },
        location: { lon: 44.562, lat: 48.762 },
      },
    ],
    camera: { target: { lon: 44.562, lat: 48.762 }, distanceKm: 25 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'last-assault',
    startDay: nov(11),
    title: { 'zh-TW': '德軍在「街壘」廠以東發動進攻，一部到達河岸' },
    summary: {
      'zh-TW':
        '11 月 11 日，離天亮還有四小時，在結冰的天氣裡，賽德利茨的第 51 軍在槍砲廠（「街壘」廠）以東發動進攻。入夜，一個矛頭到達俯瞰伏爾加河的懸崖，另一個到了河岸。另一本官方戰史寫，11 日德軍在較大橋頭堡的北端附近突破到河，「切斷了一個師」。《Moscow to Stalingrad》把這一節題為「最後一輪」（The Last Round），並寫道，之後在史達林格勒不可能再有「最後一次大推進」的想法與談論。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW': '官方戰史沒有明寫「這是最後一次進攻」，是由節標題與後文得出。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '「街壘」廠', en: 'Barrikady Factory' },
        location: { lon: 44.58, lat: 48.776 },
      },
    ],
    camera: { target: { lon: 44.58, lat: 48.776 }, distanceKm: 25 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'uranus-prepared',
    startDay: nov(13),
    title: { 'zh-TW': '「天王星」向政治局說明，德軍察覺側翼集結' },
    summary: {
      'zh-TW':
        '據朱可夫自述（美國陸軍官方戰史轉述），9 月 27 或 28 日，他與華西列夫斯基回到莫斯科，呈上標在地圖上的反攻構想，史達林在上面寫下「批准」並簽名。另一本官方戰史寫，10 月 4 日朱可夫與華西列夫斯基代表蘇軍最高統帥部主持會議，啟動史達林格勒反攻的規畫。11 月 13 日，朱可夫與華西列夫斯基向政治局與最高統帥部說明「天王星」（URANUS）。德軍陸軍總司令部的東線外軍處 11 月 6 日仍確信蘇軍的主攻會在中央集團軍群；12 日，B 集團軍群、第 6 集團軍與第 4 裝甲集團軍的司令部對頓河側翼的擔憂升高。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史對計畫的起點寫法不同：一本轉述朱可夫，構想 9 月 12 至 13 日提出、27 或 28 日批准（確切是哪一天來源沒定）；另一本寫 10 月 4 日的會議「啟動規畫」。9 月的部分是蘇方說法，經美國官方戰史轉述，不是蘇方原件。討論、批准與說明都不在前線（官方戰史寫在史達林的辦公室，以及向政治局與最高統帥部說明），所以地圖標的是頓河北側的綏拉菲莫維奇與克列茨卡亞，只是防線一帶的參考。',
    },
    places: [
      {
        name: { 'zh-TW': '綏拉菲莫維奇', en: 'Serafimovich' },
        location: { lon: 42.733, lat: 49.583 },
      },
      {
        name: { 'zh-TW': '克列茨卡亞', en: 'Kletskaya' },
        location: { lon: 43.059, lat: 49.312 },
      },
    ],
    camera: { target: { lon: 42.898, lat: 49.449 }, distanceKm: 100 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'uranus-north',
    startDay: nov(19),
    title: { 'zh-TW': '「天王星」從頓河北岸展開，突破羅馬尼亞第 3 集團軍' },
    summary: {
      'zh-TW':
        '11 月 19 日 7 時 20 分，在史達林格勒西北 110 英里、頓河上綏拉菲莫維奇橋頭堡裡的第 5 坦克集團軍砲兵，與克列茨卡亞以西頓河上的第 21 集團軍砲兵，收到警報暗號「Sirena」。8 時 50 分，第 5 坦克集團軍的第一梯隊步兵出擊。官方戰史記，第 5 坦克集團軍與第 21 集團軍在 12 時前就突破了羅馬尼亞的防線；第 65 集團軍上午也開始進攻，但面對的是第 6 集團軍左翼的德軍師，只前進約 3 英里，另兩個集團軍前進了 13 至 14 英里。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '來源只寫第 21 集團軍的砲兵在「克列茨卡亞以西的頓河上」，沒有用「橋頭堡」一詞，確切位置沒查到。座標取今日綏拉菲莫維奇與克列茨卡亞的聚落，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '綏拉菲莫維奇', en: 'Serafimovich' },
        location: { lon: 42.733, lat: 49.583 },
      },
      {
        name: { 'zh-TW': '克列茨卡亞', en: 'Kletskaya' },
        location: { lon: 43.059, lat: 49.312 },
      },
    ],
    camera: { target: { lon: 42.896, lat: 49.448 }, distanceKm: 100 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'uranus-south',
    startDay: nov(20),
    title: { 'zh-TW': '史達林格勒方面軍從南面突破羅馬尼亞第 6 軍' },
    summary: {
      'zh-TW':
        '11 月 20 日，史達林格勒方面軍開始進攻；葉廖緬科因起霧把出擊時間推遲了數小時。托爾布欣（Tolbukhin）的第 57 集團軍與特魯方諾夫（Trufanov）的第 51 集團軍，在別克托夫卡以南的湖區突破了羅馬尼亞第 6 軍的防線。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '另一本官方戰史也寫第 57、第 51 集團軍在別克托夫卡橋頭堡以南突破羅馬尼亞第 6 軍的防線，「次日」是由上文的 19 日推出 20 日。座標取今日伏爾加格勒市區內舊村別克托夫卡，湖區的確切位置沒查，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '別克托夫卡', en: 'Beketovka' },
        location: { lon: 44.415, lat: 48.599 },
      },
    ],
    camera: { target: { lon: 44.415, lat: 48.599 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'paulus-headquarters',
    startDay: nov(21),
    title: { 'zh-TW': '保盧斯撤出戈盧賓斯基，希特勒令第 6 集團軍原地不動' },
    summary: {
      'zh-TW':
        '11 月 21 日，希特勒在貝格霍夫度假的地方，命令第 6 集團軍「不管暫時被包圍的危險」，原地不動。命令送到保盧斯手上時，他在奇爾河後方、正在形成的包圍圈之外的下奇爾斯卡亞，第 6 集團軍的冬季司令部就蓋在那裡。他在戈盧賓斯基（頓河畔、卡拉奇以北十英里）的前進指揮所一直待到 21 日將近 12 時，蘇軍坦克朝卡拉奇開來、在西面的草原上出現，他才離開。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '戈盧賓斯基是前進指揮所，下奇爾斯卡亞是冬季司令部，不是整個司令部「撤往」某處。官方戰史寫的是 22 日上午保盧斯自己飛進包圍圈，見下一個事件。另一本官方戰史寫了同樣的命令與撤離，戈盧賓斯基拼作 Golubinskaya，時間寫作「將近正午」。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '戈盧賓斯基', en: 'Golubinskiy' },
        location: { lon: 43.565, lat: 48.848 },
      },
      {
        name: { 'zh-TW': '下奇爾斯卡亞', en: 'Nizhne-Chirskaya' },
        location: { lon: 43.086, lat: 48.36 },
      },
    ],
    camera: { target: { lon: 43.326, lat: 48.604 }, distanceKm: 130 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'kalach-bridge',
    startDay: nov(22),
    title: { 'zh-TW': '蘇軍奪取卡拉奇的頓河橋，保盧斯飛進古姆拉克' },
    summary: {
      'zh-TW':
        '11 月 22 日拂曉前，蘇軍坦克第 26 軍的一個營奇襲奪取卡拉奇的頓河橋，並在橋邊結成刺蝟陣。同一天早晨，保盧斯飛進包圍圈；他從古姆拉克機場用無線電告訴希特勒，蘇軍已佔卡拉奇、第 6 集團軍被包圍。官方戰史指出，嚴格說來這份報告不太正確：卡拉奇的德軍撐到了次日，包圍圈南面的一臂也還沒合攏。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史都明寫 22 日。古姆拉克的座標取古姆拉克車站，機場舊址沒有另查到，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '卡拉奇（頓河畔）', en: 'Kalach-na-Donu' },
        location: { lon: 43.538, lat: 48.682 },
      },
      {
        name: { 'zh-TW': '古姆拉克', en: 'Gumrak' },
        location: { lon: 44.378, lat: 48.779 },
      },
    ],
    camera: { target: { lon: 43.958, lat: 48.73 }, distanceKm: 100 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'hold-or-break-out',
    startDay: nov(22),
    endDay: nov(24),
    title: { 'zh-TW': '突圍或固守：希特勒 24 日決定守住包圍圈' },
    summary: {
      'zh-TW':
        '11 月 22 日，保盧斯電告：若南面建不起防線，唯一的辦法是放棄史達林格勒、把集團軍集中起來向西南朝第 4 裝甲集團軍突圍，並要求授予自由裁量權。23 日深夜，他發出第二次呼籲，附上他的五位軍長都同意他判斷的說法，魏克斯另發電報支持。24 日一早，希特勒已做出決定，沒有等曼斯坦的意見：命令保盧斯把西北與西南面防線稍向內收，然後守住包圍圈，並承諾空運補給；戈林保證空軍每天能運 600 噸。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '賽德利茨認為突圍不可避免，約在 23 日夜到 24 日凌晨開始把第 51 軍幾個師往後撤；24 日早上希特勒禁止這類行動，並把整個北面防線交給他負責。蔡茨勒對戈林的承諾強烈表示懷疑，希特勒沒有採納。包圍圈東北角沒有具名地點，座標只標史達林格勒市中心，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '史達林格勒（今伏爾加格勒）', en: 'Stalingrad' },
        location: { lon: 44.515, lat: 48.709 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.709 }, distanceKm: 150 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'encirclement',
    startDay: nov(23),
    title: { 'zh-TW': '蘇軍在蘇維埃茨基會師，包圍圈合攏' },
    summary: {
      'zh-TW':
        '11 月 23 日晚，在互換綠色識別信號彈之後，渡過頓河、又前進十英里的蘇軍坦克第 4 軍，在蘇維埃茨基（Sovetskiy）與機械化第 4 軍會師，包圍圈合攏。合攏當時被圍的人數，兩本官方戰史都沒寫；第 6 集團軍 12 月 18 日報告的口糧人數是 246,000，其中含 13,000 名羅馬尼亞人、19,300 名俄國輔助人員與 6,000 名傷兵。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '在蘇維埃茨基會師的對象，兩本官方戰史寫法不同：《Moscow to Stalingrad》寫機械化第 4 軍，《Stalingrad to Berlin》寫「第 4 騎兵軍」（IV Cavalry Corps）；這裡採前一本，但需要另一個來源確認，不是定論。同書的註腳另引蘇聯戰史的 250,000，附在 1943 年 1 月初頓河方面軍兵力那一句，不是合攏當時的人數。座標取今日皮亞蒂莫爾斯克一帶，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '蘇維埃茨基', en: 'Sovetskiy' },
        location: { lon: 43.612, lat: 48.645 },
      },
    ],
    camera: { target: { lon: 43.612, lat: 48.645 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'army-group-don',
    startDay: nov(27),
    title: { 'zh-TW': '頓河集團軍群正式啟動，曼斯坦評估突圍' },
    summary: {
      'zh-TW':
        '11 月 20 日，希特勒下令成立頓河集團軍群，編成含第 6 集團軍、羅馬尼亞第 3 集團軍、第 4 裝甲集團軍與羅馬尼亞第 4 集團軍，由曼斯坦元帥指揮。集團軍群 11 月 27 日正式啟動，之後曼斯坦得知，他同樣不會得到下令突圍的權限。曼斯坦在 24 日的估計是：突圍是最安全的路，固守極為危險，但他「目前」不贊成立即突圍；他相信只要承諾的增援到位，12 月初就可以展開解圍。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '來源是 20 日下令成立、27 日正式啟動，所以事件日期用 27 日，不寫成 27 日成立；另一本官方戰史也寫他 27 日接任、20 日成立。集團軍群的司令部所在地來源沒寫，所以不標地圖位置。',
    },
    places: [],
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'airlift',
    startDay: dec(1),
    endDay: dec(23),
    title: { 'zh-TW': '12 月 1 日到 23 日的空運：平均每天約 90 噸' },
    summary: {
      'zh-TW':
        '兩本美國陸軍官方戰史都寫，12 月 1 日到 23 日空運進包圍圈的補給平均每天 90 噸，只有 12 月 7 日這一天達到 300 噸。戈林保證空軍每天能運 600 噸進包圍圈，官方戰史把這個保證寫在希特勒 11 月 24 日決定固守那一段；12 月 10 日前後，第 6 集團軍自己報告平均每天只運到 70 噸；12 月 23 日，保盧斯需要每天 550 噸，里希特霍芬認為最多只送得到 200 噸。第 6 集團軍的空運基地在包圍圈外的塔欽斯卡亞與莫羅佐夫斯克，這兩處上空放晴時，史達林格勒包圍圈內有時大霧；包圍圈內的皮托姆尼克機場，是集團軍兩個機場中較好的一個。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '300 噸的意義兩本官方戰史不同：《Moscow to Stalingrad》說那是集團軍每日的最低需求，《Stalingrad to Berlin》說那是承諾的日噸數、約為每日需求的一半。70 噸與 90 噸口徑不同：前者是第 6 集團軍的自報平均，官方戰史寫在曼斯坦 12 月 10 日決定發動解圍那一段，沒有另寫日期；後者是 12 月 1 日到 23 日的平均。座標取機場與城鎮今日位置，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '皮托姆尼克機場', en: 'Pitomnik Airfield' },
        location: { lon: 44.25, lat: 48.743 },
      },
      {
        name: { 'zh-TW': '塔欽斯卡亞機場', en: 'Tatsinskaya Airfield' },
        location: { lon: 41.278, lat: 48.167 },
      },
      {
        name: { 'zh-TW': '莫羅佐夫斯克', en: 'Morozovsk' },
        location: { lon: 41.833, lat: 48.35 },
      },
    ],
    camera: { target: { lon: 42.764, lat: 48.455 }, distanceKm: 250 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'chir-front',
    startDay: dec(3),
    title: { 'zh-TW': '蘇軍 12 月 3 日沿奇爾河再度進攻' },
    summary: {
      'zh-TW':
        '11 月底，第 17 軍守著奇爾河北段，羅馬尼亞第 3 集團軍守著南面直到奇爾河與頓河匯流處；官方戰史說該集團軍名存實亡，防線由一支拼湊的德軍小部隊守著。12 月 3 日，蘇軍西南方面軍在羅馬尼亞第 3 集團軍的戰區再度沿奇爾河活動，迫使曼斯坦把第 48 裝甲軍的三個師投入那裡，等於讓該軍退出「冬季風暴」。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '12 月 3 日蘇軍進攻的主力是不是第 5 坦克集團軍，官方戰史沒寫。座標標的是奇爾河與頓河匯流處的下奇爾斯卡亞，取今址，1952 年水庫與此處的關係沒查，是約略位置。另一本官方戰史也寫 12 月 3 日蘇軍沿奇爾河活動。',
    },
    places: [
      {
        name: { 'zh-TW': '奇爾河與頓河匯流處（下奇爾斯卡亞）', en: 'Nizhne-Chirskaya' },
        location: { lon: 43.086, lat: 48.36 },
      },
    ],
    camera: { target: { lon: 43.086, lat: 48.36 }, distanceKm: 80 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'winter-storm',
    startDay: dec(12),
    title: { 'zh-TW': '「冬季風暴」解圍行動從科捷利尼科沃開始' },
    summary: {
      'zh-TW':
        '12 月 1 日，頓河集團軍群開始準備解圍，代號 WINTERGEWITTER（「冬季風暴」）；主攻交給第 4 裝甲集團軍的第 57 裝甲軍，配兩個正在路上的新裝甲師（第 6、第 23 裝甲師），從科捷利尼科沃附近向東北打向史達林格勒。到 12 月 9 日，這個行動已縮減為只有兩個師的行動；曼斯坦 10 日決定繼續進行，把出擊時間訂在 12 日早晨。12 日早晨，第 57 裝甲軍準時出擊，進展不錯，但不算突出。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史的日期一致，另一本並推估雙方兵力大致相當。座標取今日科捷利尼科沃，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '科捷利尼科沃', en: 'Kotelnikovo' },
        location: { lon: 43.133, lat: 47.633 },
      },
    ],
    camera: { target: { lon: 43.141, lat: 47.633 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'little-saturn',
    startDay: dec(16),
    title: { 'zh-TW': '「小土星」行動開始，蘇軍突破義大利第 8 集團軍' },
    summary: {
      'zh-TW':
        '12 月 16 日，蘇軍第 6 集團軍（卡里托諾夫）與近衛第 1 集團軍（庫茲涅佐夫）在新卡利特瓦以東，突破了頓河上義大利第 8 集團軍的防線；次日，近衛第 3 集團軍加入。這次行動原是「土星」（SATURN）計畫，史達林與蘇軍最高統帥部 12 月 2 日批准，後來縮減為「小土星」（Malyy Saturn）。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '另一本官方戰史也寫蘇軍第 6 集團軍突破了新卡利特瓦以東的義大利防線。義大利 Celere 與 Sforzesca 兩個師崩潰的日期兩本官方戰史不同（20 日與「10 日」），沒有第三個來源核對，所以不寫日期。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '新卡利特瓦', en: 'Novaya Kalitva' },
        location: { lon: 40.014, lat: 50.077 },
      },
    ],
    camera: { target: { lon: 40.014, lat: 50.077 }, distanceKm: 100 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'myshkova',
    startDay: dec(19),
    endDay: dec(23),
    title: { 'zh-TW': '第 57 裝甲軍抵梅什科瓦河，曼斯坦要求突圍被拒' },
    summary: {
      'zh-TW':
        '12 月 19 日，第 57 裝甲軍甩開膠著，衝到梅什科瓦河，離包圍圈 35 英里（約 56 公里）。曼斯坦同日向希特勒表示，他相信唯一的辦法是令第 6 集團軍突圍；他通知保盧斯準備「雷鳴」（DONNERSCHLAG）行動，也就是突圍，但要等命令才開始。希特勒受第 57 裝甲軍到達梅什科瓦河的鼓舞，拒絕批准「雷鳴」。12 月 21 日，第 6 集團軍參謀長施密特回答說，集團軍可以在 24 日開始，但如果頭幾次損失很大，之後撐不了多久。12 月 23 日，保盧斯估計突圍至少需要六天準備、30 萬加侖油與 500 噸口糧，曼斯坦回答：「這個授權我今天不能給。」',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '官方戰史的評斷是，曼斯坦與保盧斯都迴避了「雷鳴」的責任，兩人沒有希特勒的批准都不能合法下令。燃料有兩個數字，是不同的人在不同的日子說的：希特勒 19 日聽說的是只夠走 18 英里（兩本官方戰史都這樣寫），施密特 21 日說的是 12 英里（只有《Stalingrad to Berlin》寫），摘要裡沒有寫。梅什科瓦河有多段，座標取最靠東北、離包圍圈最近的一段，與 35 英里同量級，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '梅什科瓦河', en: 'Myshkova River' },
        location: { lon: 43.84, lat: 48.131 },
      },
    ],
    camera: { target: { lon: 43.84, lat: 48.131 }, distanceKm: 60 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'tatsinskaya',
    startDay: dec(24),
    title: { 'zh-TW': '蘇軍前鋒打到塔欽斯卡亞，第 11 裝甲師被調走' },
    summary: {
      'zh-TW':
        '12 月 24 日，近衛第 1 集團軍把一支前鋒推到塔欽斯卡亞，近衛第 3 集團軍進到莫羅佐夫斯克的砲程內。前一天，曼斯坦向希特勒說，他得從第 57 裝甲軍抽走至少一個、也許兩個師去掩護集團軍群的左翼。希特勒 24 日一早只授權把第 57 裝甲軍的「部分單位」轉到集團軍群左翼，保護莫羅佐夫斯克與塔欽斯卡亞兩座空運基地。為了守住第 6 集團軍在莫羅佐夫斯克的空運基地、並奪回塔欽斯卡亞的那一座，曼斯坦不得不從第 4 裝甲集團軍抽走第 11 裝甲師。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '官方戰史寫的是 24 日，不是 23 日；另一本寫成瓦圖京把前鋒推到塔欽斯卡亞。官方戰史只說曼斯坦要「奪回」塔欽斯卡亞的空運基地，被抽走的是第 11 裝甲師。座標取今日城鎮，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '塔欽斯卡亞', en: 'Tatsinskaya' },
        location: { lon: 41.281, lat: 48.194 },
      },
      {
        name: { 'zh-TW': '莫羅佐夫斯克', en: 'Morozovsk' },
        location: { lon: 41.833, lat: 48.35 },
      },
    ],
    camera: { target: { lon: 41.557, lat: 48.272 }, distanceKm: 60 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'kotelnikovo-retaken',
    startDay: dec(24),
    endDay: dec(29),
    title: { 'zh-TW': '近衛第 2 集團軍反擊，蘇軍收復科捷利尼科沃' },
    summary: {
      'zh-TW':
        '12 月 24 日，馬利諾夫斯基的近衛第 2 集團軍把第 57 裝甲軍逼回阿克賽河。25 日，曼斯坦報告說，幾天內第 51 與近衛第 2 集團軍會試圖在阿克賽河上包圍第 4 裝甲集團軍，第 57 裝甲軍的兩個師湊不出 19 輛坦克。27 日，在第 57 裝甲軍東翼的羅馬尼亞第 7 軍崩潰，陷入混亂後退；28 日午後，霍特讓第 57 裝甲軍經科捷利尼科沃撤到薩爾河。29 日上午，近衛第 2 與第 51 集團軍佔領科捷利尼科沃，抹掉了「冬季風暴」的最後痕跡。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '另一本官方戰史說近衛第 2 集團軍是史達林格勒方面軍趕到梅什科瓦河的，並把撤退寫成「從」科捷利尼科沃撤到薩爾河；29 日收復依《Moscow to Stalingrad》。24 日的反擊只寫近衛第 2 集團軍，第 51 集團軍到 25 日與 29 日才出現。阿克賽河的座標取扎利夫斯基所在的聚落，只是河上的一個參考點，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '科捷利尼科沃', en: 'Kotelnikovo' },
        location: { lon: 43.133, lat: 47.633 },
      },
      {
        name: { 'zh-TW': '阿克賽河（扎利夫斯基一帶）', en: 'Aksay River (Zalivskiy)' },
        location: { lon: 43.46, lat: 47.978 },
      },
    ],
    camera: { target: { lon: 43.3, lat: 47.806 }, distanceKm: 100 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'ultimatum',
    startDay: jan(8),
    endDay: jan(9),
    title: { 'zh-TW': '蘇軍向第 6 集團軍發出最後通牒，遭到拒絕' },
    summary: {
      'zh-TW':
        '1 月 1 日，史達林格勒方面軍改名為南方方面軍，把包圍圈上的三個集團軍留下；官方戰史記，羅科索夫斯基的頓河方面軍此後以七個集團軍、281,000 人控制整個包圍圈的周邊。「指環」（KOLTSO）原定 1 月 6 日開始、七天完成，延到 1 月 10 日。《Moscow to Stalingrad》寫，羅科索夫斯基向保盧斯發出一份投降最後通牒，被拒絕，沒有寫日期；《Stalingrad to Berlin》寫，1 月 10 日「指環」開始時，第 6 集團軍已在前兩天拒絕了投降最後通牒（複數）。國防軍最高統帥部 2 月 3 日的公報說：「敵人兩次要求投降都被光榮地拒絕了。」',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '最後通牒的次數兩本官方戰史寫法不同：一本單數，另一本複數，德方公報也寫兩次。遞交的日期兩書都沒有直接寫，1 月 8 日與 9 日是由「指環」開始前的「前兩天」推得。281,000 人，官方戰史說是蘇聯方面的數字；同一個註腳另記蘇聯戰史的數字是 212,000。這是指揮機構與文書往來的事，沒有單一地點，所以不標地圖位置。',
    },
    places: [],
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'ring',
    startDay: jan(10),
    title: { 'zh-TW': '「指環」作戰開始，蘇軍從西面壓縮包圍圈' },
    summary: {
      'zh-TW':
        '1 月 10 日早晨，第 65、第 21、第 24 集團軍對包圍圈西面的「鼻子」（western "nose"）發動「指環」；羅科索夫斯基當時在第 65 集團軍司令巴托夫的指揮所。第一階段的計畫是由第 65 集團軍從西北朝東南向卡爾波夫斯卡亞站（Karpovskaya Station）打主攻。官方戰史記，第一天推進了二、三英里，這令羅科索夫斯基失望，令保盧斯沮喪。另一本官方戰史寫，這次攻擊主要對著包圍圈的西面與南面防線，這兩面是包圍之後臨時拼起來的，比較弱；10 日深夜，保盧斯報告說，這一天的戰鬥之後，已不可能再撐到 2 月中旬。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '《Moscow to Stalingrad》稱西面的「鼻子」，《Stalingrad to Berlin》寫西面與南面；兩本都沒有「馬里諾夫卡突出部」這個說法，所以不用這個地名。卡爾波夫斯卡亞站的座標是約略位置，只作西面進攻方向的參考。',
    },
    places: [
      {
        name: { 'zh-TW': '卡爾波夫斯卡亞站', en: 'Karpovskaya Station' },
        location: { lon: 44.065, lat: 48.679 },
      },
    ],
    camera: { target: { lon: 44.065, lat: 48.679 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'pitomnik',
    startDay: jan(12),
    endDay: jan(17),
    title: { 'zh-TW': '包圍圈被壓到羅索什卡河一線，皮托姆尼克失守' },
    summary: {
      'zh-TW':
        '德軍在 1 月 10 日之後的兩天內向後退了 19 英里，退到羅索什卡河一線；12 日夜到達羅索什卡河時，蘇軍完成了「指環」的第一階段。1 月 15 日，第 65、第 21 集團軍突破羅索什卡一線。皮托姆尼克是包圍圈內兩個機場中較好的一個，它的失守日期兩本官方戰史寫法不同：《Moscow to Stalingrad》寫「16 日清晨」，《Stalingrad to Berlin》寫「1 月 12 日」。1 月 17 日，頓河方面軍完成「指環」的第二階段，到達從沃羅波諾沃車站向西北到羅索什卡的一線，包圍圈的面積縮小了約三分之二，但預定的七天已經用完。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '皮托姆尼克失守的日期兩書相差四天，兩書的註腳都引同一頁 Schroeter, Stalingrad, p. 166。依《Moscow to Stalingrad》的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，與 12 日失守互相牴觸；這是推論，不是來源寫的，所以兩說並列。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '羅索什卡河', en: 'Rossoshka River' },
        location: { lon: 44.018, lat: 48.718 },
      },
      {
        name: { 'zh-TW': '皮托姆尼克機場', en: 'Pitomnik Airfield' },
        location: { lon: 44.25, lat: 48.743 },
      },
      {
        name: { 'zh-TW': '沃羅波諾沃車站', en: 'Voroponovo Station' },
        location: { lon: 44.337, lat: 48.682 },
      },
    ],
    camera: { target: { lon: 44.178, lat: 48.715 }, distanceKm: 40 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'final-assault',
    startDay: jan(22),
    title: { 'zh-TW': '蘇軍恢復總攻，保盧斯請示，希特勒回電：投降不可能' },
    summary: {
      'zh-TW':
        '1 月 17 日之後，羅科索夫斯基又重整了四天；暫停期間，保盧斯 20 日報告，「要塞」撐不過幾天。另一本官方戰史寫，20 日報告之後的「次一夜」古姆拉克失守，包圍圈只剩空投這一條補給路。「指環」的最後階段 1 月 22 日開始：第 57 集團軍的步兵從西南沿鐵路壓進，在沃羅波諾沃車站突破。當夜，保盧斯經陸軍總司令部電告希特勒：糧食用盡，包圍圈裡有 12,000 多名無人照料的傷兵，「彈藥已盡、又面對重砲支援的大規模攻擊的部隊，我該下什麼命令？」希特勒回電：「投降不可能。部隊要戰到最後。」並要縮小要塞，只讓還能作戰的部隊守。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '古姆拉克失守的日期只有《Stalingrad to Berlin》寫（由「次一夜」推得 20 至 21 日夜）。保盧斯的電報沒有明說請求投降，問的是該給部隊什麼命令。保盧斯 1946 年在紐倫堡說，約 1 月 20 日報告之後，最高統帥部回電「投降不可能」，他沒有說是哪一天，措辭也與 22 日電文不同，是他事後的個人說法，不與 22 日電文合併。座標取古姆拉克車站，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '古姆拉克', en: 'Gumrak' },
        location: { lon: 44.378, lat: 48.779 },
      },
      {
        name: { 'zh-TW': '沃羅波諾沃車站', en: 'Voroponovo Station' },
        location: { lon: 44.337, lat: 48.682 },
      },
    ],
    camera: { target: { lon: 44.358, lat: 48.73 }, distanceKm: 40 },
    sourceIds: [
      'ziemke-bauer-moscow-to-stalingrad',
      'ziemke-stalingrad-to-berlin',
      'imt-paulus-testimony',
    ],
  },
  {
    id: 'pocket-split',
    startDay: jan(26),
    title: { 'zh-TW': '蘇軍在馬馬耶夫崗會師，包圍圈被切成兩半' },
    summary: {
      'zh-TW':
        '1 月 26 日，第 62 集團軍佔領馬馬耶夫崗，第 21 集團軍的坦克從西面趕來與它會合，把包圍圈切成兩半。此後，第 11 軍在市區北緣以拖拉機廠為依託組成周邊；第 6 集團軍司令部與第 51 軍、第 8 軍、第 14 裝甲軍，在主車站（Railroad Station I）周圍與西北面挖壕固守。守南線的第 4 軍同一天被蘇軍從南面渡過察里察河的攻勢消滅。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '守南線的第 4 軍：兩本官方戰史在這裡都寫作 IV Panzer Corps。會師地點用馬馬耶夫崗，兩本官方戰史只寫馬馬耶夫崗，沒有寫「紅十月新村」。把 Railroad Station I 當作今日伏爾加格勒 1 站是推定，兩書沒寫。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '馬馬耶夫崗（102 高地）', en: 'Mamayev Kurgan (Height 102)' },
        location: { lon: 44.537, lat: 48.742 },
      },
      {
        name: { 'zh-TW': '主車站（今伏爾加格勒 1 站）', en: 'Railroad Station I' },
        location: { lon: 44.514, lat: 48.713 },
      },
      {
        name: { 'zh-TW': '拖拉機廠', en: 'Tractor Factory' },
        location: { lon: 44.606, lat: 48.802 },
      },
    ],
    camera: { target: { lon: 44.56, lat: 48.757 }, distanceKm: 30 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
  {
    id: 'paulus-surrenders',
    startDay: jan(30),
    endDay: jan(31),
    title: { 'zh-TW': '保盧斯晉升元帥，次日南口袋投降' },
    summary: {
      'zh-TW':
        '保盧斯在 1 月 31 日被俘的前一天晉升為元帥，成為第一個被俘的德國元帥。《Moscow to Stalingrad》寫，希特勒原本期待這次晉升會讓保盧斯做出另一個選擇；保盧斯投降之後，希特勒說：「保盧斯在不朽的門檻前向後轉。」1 月 31 日 6 時 15 分，設在紅場百貨公司（Univermag）地下室的第 6 集團軍司令部電台發出：「俄國人到了門口。我們準備銷毀〔電台設備〕。」一小時後，最後一份電報是：「我們在銷毀〔設備〕。」保盧斯投降了他自己、他的幕僚和身邊的部隊，但拒絕命令第 11 軍照做；第 51 軍與第 8 軍被逼進一座原蘇軍工兵營房周圍的小地區，次日早晨投降。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '晉升在 30 日是由「被俘的前一天」推得；兩書沒寫晉升的時刻與頒布者。向誰投降、保盧斯被俘的確切時刻與地點，兩書都沒寫；工兵營房的位置來源沒寫，不標地圖位置。保盧斯 1946 年在紐倫堡說他「必須接受授予我的這個頭銜」，這是他事後的個人說法。座標取今日陣亡戰士廣場，把官方戰史寫的 Red Square（紅場）當作該廣場是推定，是約略位置。',
    },
    places: [
      {
        name: {
          'zh-TW': '市中心廣場（紅場，今陣亡戰士廣場）',
          en: 'Red Square (now Square of the Fallen Fighters)',
        },
        location: { lon: 44.515, lat: 48.708 },
      },
    ],
    camera: { target: { lon: 44.515, lat: 48.708 }, distanceKm: 25 },
    sourceIds: [
      'ziemke-bauer-moscow-to-stalingrad',
      'ziemke-stalingrad-to-berlin',
      'imt-paulus-testimony',
    ],
  },
  {
    id: 'north-pocket',
    startDay: feb(2),
    title: { 'zh-TW': '北口袋的第 11 軍發出最後電報' },
    summary: {
      'zh-TW':
        '拖拉機廠一帶的北口袋，施特雷克爾步兵上將指揮的 33,000 人第 11 軍，在保盧斯投降後又撐了 48 小時；2 月 1 日，希特勒要該軍戰到最後一人。次日（2 月 2 日）8 時 40 分，頓河集團軍群收到施特雷克爾的最後電報：「第 11 軍六個師已盡了職責，直到最後。」國防軍最高統帥部 2 月 3 日的公報宣告：「史達林格勒之戰已經結束。」官方戰史自己的估計是，德軍在包圍圈裡損失了二十萬餘人，確切的總數似乎從未確定。官方戰史記，蘇方說戰場上清點到 147,000 具德軍屍體，91,000 名德軍被俘，含 24 名將官與 2,500 名其他軍官；蘇軍自己的損失，蘇方沒有公布。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史都沒有寫「投降」二字，也沒寫投降的對象與地點；2 月 2 日是由「2 月 1 日」與「次日 8 時 40 分」推得。蘇方的數字是官方戰史轉述蘇聯戰史，兩書註腳引的是同一冊同一頁，不是獨立的計數：《Moscow to Stalingrad》寫 147,000 具屍體，《Stalingrad to Berlin》寫 147,200 死傷。座標是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '拖拉機廠', en: 'Tractor Factory' },
        location: { lon: 44.606, lat: 48.802 },
      },
    ],
    camera: { target: { lon: 44.606, lat: 48.802 }, distanceKm: 25 },
    sourceIds: ['ziemke-bauer-moscow-to-stalingrad', 'ziemke-stalingrad-to-berlin'],
  },
];
