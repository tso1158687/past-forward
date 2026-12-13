import { StoryStop } from '../../../core/history/story';
import { WUHAN_EVENTS } from './events';
import { aug, jul, jun, oct, sep } from './unit-positions';

/*
 * The guided story of the Wuhan 1938 chapter. Every sentence is listed, with what it rests on, in
 * docs/research/wuhan-story.md; change that document first. So is every question a stop asks
 * (`guess`): its answer is the unit's own stated position for that evening, never a second copy.
 * And so is every course of the `decision`, with what the sources say about it.
 */

const eventOf = (eventId: string) => {
  const event = WUHAN_EVENTS.find((candidate) => candidate.id === eventId);
  if (!event) throw new Error(`Story refers to unknown event "${eventId}"`);
  return event;
};

/** The camera of an event, so that a stop about it looks where the event panel does. */
const cameraOf = (eventId: string) => {
  const { camera } = eventOf(eventId);
  if (!camera) throw new Error(`Event "${eventId}" has no camera`);
  return camera;
};

/** The whole ground of the chapter, from Hefei and Anqing to Wuhan. */
const WHOLE_VIEW = { target: { lon: 115.4, lat: 30.7 }, distanceKm: 620 };

/** The Yangtze from Anqing up to Jiujiang. */
const LOWER_RIVER_VIEW = { target: { lon: 116.5, lat: 30.1 }, distanceKm: 230 };

/** Jiujiang, the lake shore and the Nanxun railway south of it. */
const JIUJIANG_VIEW = { target: { lon: 115.9, lat: 29.55 }, distanceKm: 130 };

/** North of the Dabie Mountains, from Hefei to Xinyang. */
const NORTHERN_VIEW = { target: { lon: 115.5, lat: 31.9 }, distanceKm: 380 };

/** The river forts between Guangji and Yangxin. */
const FORTS_VIEW = { target: { lon: 115.45, lat: 29.98 }, distanceKm: 110 };

/** The last approach: from Xishui and Daye to the three towns. */
const APPROACH_VIEW = { target: { lon: 114.7, lat: 30.6 }, distanceKm: 230 };

/** The three towns and the country around them, north to Anlu and south to Xianning. */
const THREE_TOWNS_VIEW = { target: { lon: 114.2, lat: 30.6 }, distanceKm: 260 };

/**
 * The events a stop tells about and the sources it rests on: every source of those events, and
 * any the narration draws on beyond them.
 */
const telling = (
  eventIds: readonly string[],
  furtherSourceIds: readonly string[] = [],
): Pick<StoryStop, 'eventIds' | 'sourceIds'> => ({
  eventIds,
  sourceIds: [
    ...new Set([...eventIds.flatMap((id) => eventOf(id).sourceIds), ...furtherSourceIds]),
  ],
});

export const WUHAN_STORY: readonly StoryStop[] = [
  {
    id: 'chapter',
    day: jun(12),
    title: { 'zh-TW': '這一章' },
    narration: [
      {
        'zh-TW':
          '1938 年 6 月 12 日，日軍溯長江占領安慶；陸軍省的概要寫的是 13 日。四個多月後的 10 月 25 日，日軍第 6 師團進入漢口的東北角；26 日波田支隊進入武昌，27 日高品支隊攻略漢陽。蔣中正退出武漢的文告，落款是 10 月 31 日。',
      },
      {
        'zh-TW':
          '地圖從東邊的合肥、安慶畫到西邊的武漢，北到固始、潢川與信陽，南到九江以南的德安。日軍分兩路：第 11 軍沿長江兩岸與九江往南的鐵路前進，第 2 軍從合肥一帶往西，一部分再向南越過大別山，一部分經信陽南下。',
      },
      {
        'zh-TW':
          '中方這一面，日方文件記 6 月中旬中方新編第九戰區，兵力逐次配置在武漢附近；徐州會戰後的第五戰區軍配置在武漢北方的大別山。這些是日方的記載。讀過的來源裡沒有國軍自己的作戰記錄。地圖上的國軍棋子，出自國史館目錄替前線發給蔣中正的電報寫的摘要：只有 14 個部隊，各有兩到四天的位置，多半是約略的；沒有畫出來的不代表不在場。',
      },
      {
        'zh-TW':
          '這場戰役沒有找到每天一張的態勢圖。淡紅色的範圍，是把日軍文件寫明哪一天占領或到達的城鎮連起來畫的，是估計；城鎮之間的線只是連線，不是日軍實際的前線。外圈是虛線的棋子，位置是推算的或約略的。',
      },
    ],
    camera: WHOLE_VIEW,
    ...telling(['anqing', 'war-areas'], ['drnh-catalogue']),
  },
  {
    id: 'up-the-river',
    day: jul(4),
    title: { 'zh-TW': '溯江：馬當、彭澤、湖口' },
    narration: [
      {
        'zh-TW':
          '長江以北，一支前進部隊 6 月 6 日從合肥出發，13 日占領桐城，同一天轉向潛山；日本陸軍編的《支那事變陸戰概史》說這是師團的先遣隊，同一段前面寫的是第 6 師團。潛山，兩份文件寫 18 日占領，陸軍省的概要寫 17 日突破潛山一帶的陣地。',
      },
      {
        'zh-TW':
          '6 月 18 日，大本營命令派遣軍為日後向武漢的作戰預作準備。戰後日本軍官替美軍寫的專論另記，6 月中旬黃河堤防被決開，第 2 軍沿淮河前進的方案因此修改，主戰區移到長江一帶。',
      },
      {
        'zh-TW':
          '江上，波田支隊的一部 6 月 22 日從安慶出航，24 日占領香口，26 日占領馬當要塞（日方文件寫「馬頭鎮要塞」）；《中國年鑑》寫的是 28 日。支隊主力改在香口登陸、走陸路：27 日離開安慶，28 日登陸，29 日占領彭澤，7 月 4 日占領湖口。',
      },
      {
        'zh-TW':
          '7 月 4 日，第 11 軍的戰鬥序列下令（第 11 軍自己的概要寫 7 日）；第 2 軍在 7 月 7 日改隸。兩個軍的司令官 15 日在南京接掌指揮。',
      },
    ],
    guess: {
      unitId: 'jp-hata',
      question: {
        'zh-TW':
          '波田支隊（紅邊棋子「支」）6 月 12 日在安慶。它的主力 28 日在香口登陸，29 日占領彭澤。日軍的記錄說，它 7 月 4 日占領了鄱陽湖與長江交會處的哪座城？',
      },
      answerPlace: { 'zh-TW': '湖口' },
      camera: LOWER_RIVER_VIEW,
    },
    camera: LOWER_RIVER_VIEW,
    ...telling([
      'tongcheng-qianshan',
      'hankou-prepared',
      'madang',
      'pengze-hukou',
      'armies-formed',
    ]),
  },
  {
    id: 'jiujiang',
    day: jul(26),
    title: { 'zh-TW': '姑塘登陸，九江' },
    narration: [
      {
        'zh-TW':
          '第 11 軍 7 月 19 日命令波田支隊 23 日未明在姑塘附近奇襲登陸，進攻九江。戰鬥詳報記，支隊 23 日未明冒著猛烈的射擊，在姑塘北側的湖岸登陸；第 106 師團從 24 日早晨起接著登陸。',
      },
      {
        'zh-TW':
          '26 日拂曉，波田支隊進入九江，同一天完成占領。詳報另記，海軍陸戰隊 25 日夜在碼頭登陸，26 日掃蕩舊日本租界、占領九江的飛行場。美國的電報與《中國年鑑》也記九江 7 月 26 日被日軍占領。',
      },
    ],
    camera: JIUJIANG_VIEW,
    ...telling(['gutang-landing', 'jiujiang']),
  },
  {
    id: 'huangmei',
    day: aug(2),
    title: { 'zh-TW': '江北到黃梅；九江的美國砲艦' },
    narration: [
      {
        'zh-TW':
          '長江以北，第 6 師團 7 月 24 日從潛山附近出發（第 11 軍的戰鬥詳報寫 25 日早晨起攻擊前進），26 日占領太湖，8 月 1 日占領宿松，2 日占領黃梅。黃梅的日期，四份日方文件寫 8 月 2 日，第 11 軍的作戰經過概要卻寫 8 月 28 日；詳報另記師團 28 日在黃梅附近集結完畢。',
      },
      {
        'zh-TW':
          '美國砲艦莫諾卡西號 7 月 10 日開到九江上游 3 英里處下錨，28 日已在日軍占領區內。30 日，艦長會見日本海軍的高級軍官，說要與九江城內的美國人聯絡；日方說戰區仍有水雷與游擊戰，暫時不行，31 日來信說九江的軍事當局不同意。美方 8 月 1 日的電報說，九江被占領後沒有城內美國公民的確切消息。',
      },
    ],
    camera: cameraOf('huangmei'),
    ...telling(['huangmei', 'monocacy']),
  },
  {
    id: 'nanxun',
    day: aug(21),
    title: { 'zh-TW': '九江以南：鐵路與湖岸' },
    narration: [
      {
        'zh-TW':
          '九江往南，第 106 師團 8 月 4 日黎明起從沙河一線發起攻擊，右翼奪得一座山，但地形與道路不利，部隊裡瘧疾與下痢的病人很多，10 日一時中止攻擊。中方的手冊說，這個師團打了一場吃力的仗而沒有進展。',
      },
      {
        'zh-TW':
          '12 日，第 11 軍命令第 101 師團南進，攻鄱陽湖邊的星子。日方記 21 日攻略星子，中方手冊記 22 日日軍在星子登陸。之後師團在星子往隘口街的路上進展緩慢；第 11 軍的概要記，10 月 9 日才突破隘口街。',
      },
    ],
    camera: JIUJIANG_VIEW,
    ...telling(['nanxun-railway', 'xingzi']),
  },
  {
    id: 'ordered',
    day: aug(24),
    title: { 'zh-TW': '攻略漢口的命令' },
    narration: [
      {
        'zh-TW':
          '8 月 22 日，大本營下令：派遣軍與海軍協力，攻略、占據漢口附近的要地；作戰不得越過信陽、岳州、南昌附近。6 月 18 日的命令寫的還只是「準備」。',
      },
      {
        'zh-TW':
          '九江以西，波田支隊 8 月 19 日從九江出發，21 日早晨開始攻擊，24 日與第 9 師團的一部（丸山支隊）一起攻略瑞昌。',
      },
    ],
    camera: cameraOf('ruichang'),
    ...telling(['hankou-ordered', 'ruichang']),
  },
  {
    id: 'second-army',
    day: aug(30),
    title: { 'zh-TW': '第 2 軍從合肥一帶出發' },
    narration: [
      {
        'zh-TW':
          '大別山以北，第 2 軍 8 月 20 日決定在 8 月下旬行動，一舉推進到光州（今日的潢川）、商城一線。23 日，軍的戰鬥司令所到了廬州（今日的合肥）；27 日，第 10、第 13 師團開始行動。',
      },
      {
        'zh-TW':
          '28 日第 10 師團占領六安。霍山的日期有兩說：第 2 軍的概要等四份寫 29 日第 13 師團占領，陸軍省的概要寫 30 日。兩個師團都渡過淠河，繼續往西。',
      },
    ],
    camera: NORTHERN_VIEW,
    ...telling(['second-army-starts', 'luan-huoshan']),
  },
  {
    id: 'early-september',
    day: sep(7),
    title: { 'zh-TW': '9 月初：馬回嶺、廣濟、固始' },
    narration: [
      {
        'zh-TW':
          '九江以南，9 月 3 日傍晚，第 9 師團的丸山支隊在馬回嶺附近切斷第 106 師團當面守軍的退路（第 11 軍的概要寫在 2 日），第 106 師團同一天傍晚到達馬回嶺。陸軍省的概要說，9 月 2、3 兩天光是遺棄的屍體就有 7,360 具；這是日方的數字，沒有中方的對照。',
      },
      {
        'zh-TW':
          '長江以北，第 6 師團 8 月 30 日清晨從黃梅附近向廣濟進攻（另一份寫 31 日），9 月 6 日占領廣濟，之後受到守軍新投入的部隊反覆攻擊。',
      },
      {
        'zh-TW':
          '大別山以北，第 10 師團的岡田支隊占領固始：第 2 軍的概要等寫 9 月 7 日，陸軍省寫 6 日。',
      },
    ],
    camera: WHOLE_VIEW,
    ...telling(['mahuiling', 'guangji', 'gushi']),
  },
  {
    id: 'safety-zone',
    day: sep(9),
    title: { 'zh-TW': '漢口的安全區' },
    narration: [
      {
        'zh-TW':
          '美國國務院的電報說，漢口有一片從一開始就劃給外國人居住、做生意的地區。美國的電報記，日本外務省 9 月 3 日照會美國大使：攻略漢口時日軍不攻擊這片指定的區域，條件是區內沒有中國軍隊，中方不得對這一區作任何軍事利用；照會並說，區外 1,000 公尺內只要有中國軍隊或工事，由此造成的損害日軍難以負責。日方並緊急要求有關各國設法讓這些條件確實做到。',
      },
      {
        'zh-TW':
          '指定的區域裡有兩處已經由中國管轄的舊租界，中國軍隊正在那裡構築防禦工事。漢口的首席領事去問，武漢守軍的司令說，工事是奉上級的命令構築的。美國大使詹森人在重慶；他對國務院說，中國人碰上日軍會有什麼遭遇，他無法給中方任何保證。',
      },
      {
        'zh-TW':
          '詹森 9 日正午發電報給國務院：他不打算去向中國當局抗議，中國人採取這些措施顯然是為了保護自己的性命，他拿不出別的辦法來代替；除非國務院另有指示，他不向中方採取行動。國務院同一天下午的電報與他的電報在途中交錯；11 日與 13 日，詹森兩次回覆，維持原來的看法。',
      },
      {
        'zh-TW':
          '上海的美國總領事 14 日轉述英國大使的話：英國大使 9 日要他在漢口的代表去問，中方是否願意在原則上接受日方的條件，這件事法國大使也同意；代表的回報說，蔣中正斷然拒絕。這是轉述，讀過的來源裡沒有中方自己的文件。10 月 14 日，日本外務省再照會美方：即使因為中方不合作而無法作成安排，日軍顧及第三國人生命財產的方針也不會改變，但由此發生的損害日本政府不能負責。',
      },
    ],
    decision: {
      afterParagraphs: 2,
      prompt: {
        'zh-TW':
          '9 月 9 日。日方開出不攻擊漢口指定區域的條件，中國軍隊正在區內的舊租界構築工事。美國大使詹森要不要為這件事去找中國當局？',
      },
      options: [
        {
          id: 'urge',
          label: { 'zh-TW': '促請中國當局不要在指定區域內或鄰近作軍事活動' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是國務院提出來問的：9 日下午的電報認為對中方應採取與對日方相同的態度，問詹森是否適合明確促請中國當局，避免在區內或鄰近作出會讓日方有理由或藉口攻擊的軍事活動；10 日再請他評論。詹森兩次回覆都不贊成：11 日說看不出美方怎麼能對中方採取同樣的態度，13 日說這樣要求既無用也不適當。15 日，國務院說它理解中方處於守勢，但認為遇有機會時讓中國當局知道美國人與財產的位置是適當的。',
          },
        },
        {
          id: 'no-action',
          label: { 'zh-TW': '不向中方交涉，只靠已經告訴日方的美國人與財產位置' },
          standing: 'taken',
          note: {
            'zh-TW':
              '這是詹森 9 日正午電報裡的打算，之後兩次回覆都維持。他後來說明理由：中國人是在保衛自己的國民與財產；日軍推進時，可能正好把作戰中的中國軍隊逼進鄰近的地區；美方如果試著去落實日方的條件而失敗，日方會認為自己對美國人的安全不再有責任，美國人反而更危險。',
          },
        },
        {
          id: 'guarantee',
          label: { 'zh-TW': '請日方不要利用江邊的美國油棧，換中方不在那裡築工事' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是 9 月 13 至 15 日的事，講的是指定區域以外、江邊的美國油棧。漢口市長 13 日說，除非有人保證日軍不利用這些產業登陸，中方要在那裡構築工事；美國總領事當場回答無法給這種保證。詹森 14 日對國務院說，這也許可以作為要求日方不利用該處的基礎，請國務院指示。國務院 15 日認為不宜：美方若取得並轉達這種保證，日後任何一方趁機占了便宜，美方就脫不了關係。整個指定區域由美國替雙方作保，讀過的來源裡沒有人提出；國務院 8 月 4 日談外僑提的難民區時，就要美國官員不替任何一方遵守對方的保證負責。',
          },
        },
      ],
    },
    camera: cameraOf('hankou-safety-zone'),
    ...telling(['hankou-safety-zone']),
  },
  {
    id: 'shangcheng',
    day: sep(17),
    title: { 'zh-TW': '富金山、商城、光州' },
    narration: [
      {
        'zh-TW':
          '大別山以北，第 13 師團 9 月 2 日占領葉家集，當夜強渡史河。第 2 軍的概要記，中方急派宋希濂率領的幾個師，依富金山等地形阻擋；日軍力攻，步兵中隊平均只剩約 40 人，11 日夜占領富金山。中方的手冊說富金山 9 月 11 日撤出，日軍第 13 師團半數被消滅。損失的說法兩邊對不上，這裡並列。',
      },
      {
        'zh-TW':
          '第 16 師團 9 月 12 日開始攻擊前進，與第 13 師團一起追擊，16 日攻略商城。17 日，第 10 師團的主力迂迴到光州西北，攻略光州（今日的潢川）。',
      },
    ],
    camera: NORTHERN_VIEW,
    ...telling(['fujinshan', 'shangcheng', 'huangchuan']),
  },
  {
    id: 'luoshan',
    day: sep(21),
    title: { 'zh-TW': '羅山；大別山的山口' },
    narration: [
      {
        'zh-TW':
          '9 月 21 日，岡田支隊搶先占領羅山。陸軍省的概要記，支隊占領後在羅山以西打擊從信陽增援的守軍，25 日回到羅山。中方的手冊說胡宗南的部隊殺敵 5,000 多人，日軍在羅山補充後才突破；日方沒有寫被擊退，兩邊不能互相印證。',
      },
      {
        'zh-TW':
          '日方寫 9 月 17 日起連日下雨，補給不順。第 2 軍自己的數字是：整個作戰期間戰病患者 25,000 多人，病死 900 人，其中霍亂 300 人。',
      },
      {
        'zh-TW':
          '商城以南是大別山。第 16 師團的先遣部隊 9 月 20 日到了沙窩南方，遇上頑強的抵抗；第 13 師團的沼田支隊 21 日在新店北方受阻。10 月 6 日起第 16 師團攻擊沙窩南方的陣地，遇上陰雨，9 日只奪得一處要點；第 13 師團的主力 10 月 7、8 日奪取高地，占領新店。中方的手冊說日軍在大別山被擋了一個多月。',
      },
    ],
    guess: {
      unitId: 'jp-okada',
      question: {
        'zh-TW':
          '岡田支隊（紅邊棋子「支」）9 月 7 日占領固始。第 2 軍的概要說，它 17 日被派出去，21 日搶先占領了哪座城？',
      },
      answerPlace: { 'zh-TW': '羅山' },
      camera: NORTHERN_VIEW,
    },
    camera: cameraOf('luoshan'),
    ...telling(['luoshan', 'dabie-mountains']),
  },
  {
    id: 'river-forts',
    day: sep(29),
    title: { 'zh-TW': '江上的要塞：富池口與田家鎮' },
    narration: [
      {
        'zh-TW':
          '長江南岸，波田支隊的一部 9 月 23 日在海軍航空隊協力下突破陣地，24 日奪取富池口。中方的手冊也記 9 月 24 日富池口要塞失守，並說日軍攻擊時大量使用毒氣；這一戰的毒氣只見於中方的手冊。10 月 4 日，支隊的一部與海軍陸戰隊一起攻略半壁山，陸軍省的概要說它在田家鎮對岸。',
      },
      {
        'zh-TW':
          '長江北岸，第 6 師團的今村支隊 9 月 15 日從廣濟附近出發，20 日起右側背受到蘄春方向的攻擊；26 日傍晚起攻擊要塞的背面，29 日攻略田家鎮要塞。',
      },
      {
        'zh-TW':
          '陸軍省的概要記田家鎮的戰果是遺棄屍體 4,000、俘虜 400，這是日方的數字。中方的手冊說，守軍在空中與艦砲的轟擊和毒氣下擋了幾天，造成 6,000 至 7,000 人傷亡；手冊沒有明說是哪一方的傷亡。',
      },
    ],
    camera: FORTS_VIEW,
    ...telling(['fuchikou', 'tianjiazhen']),
  },
  {
    id: 'wanjialing',
    day: oct(9),
    title: { 'zh-TW': '萬家嶺' },
    narration: [
      {
        'zh-TW':
          '九江以南的山地裡，第 106 師團 9 月 25 日午後起迂迴前進，放棄了糧食彈藥的補給。戰後日本軍官替美軍寫的專論說，師團 10 月 6 日以後被優勢的敵軍包圍；第 11 軍的戰鬥詳報記 12 日被壓縮在東西約 1 公里、南北約 3 公里的圈內。8 日，軍命令第 27 師團的一部回頭、從背後攻擊包圍者；17 日，鈴木支隊與師團取得連絡。',
      },
      {
        'zh-TW':
          '中方的手冊說，10 月 10 日有多達四個聯隊的日軍在萬家嶺被消滅。日方沒有給損失的數字，讀過的來源裡中方的說法只有手冊這一份。日方文件不用「萬家嶺」這個地名。',
      },
      {
        'zh-TW':
          '同一段時間，第 27 師團 10 月 5 日凌晨 3 時趁著月光占有箬溪附近的要地。長江北岸，志摩支隊 10 月 8 日清晨進入蘄春。',
      },
    ],
    camera: cameraOf('wanjialing'),
    ...telling(['wanjialing', 'ruoxi', 'qichun']),
  },
  {
    id: 'xinyang',
    day: oct(12),
    title: { 'zh-TW': '信陽與平漢鐵路' },
    narration: [
      {
        'zh-TW':
          '10 月 2 日，第 2 軍決定從羅山北方推進第 3 師團，儘快拿下信陽；6 日，岡田支隊配屬給第 3 師團。陸軍省的概要記，一支部隊 10 月 6 日在信陽以南約 20 公里的柳林附近切斷了北平到漢口的鐵路。',
      },
      {
        'zh-TW':
          '岡田支隊 11 日到信陽東郊，12 日攻略信陽；陸軍省記 12 日中午 12 時完全占領。中方的手冊說信陽 10 月 12 日撤出。',
      },
    ],
    camera: cameraOf('xinyang'),
    ...telling(['xinyang']),
  },
  {
    id: 'collapse',
    day: oct(21),
    title: { 'zh-TW': '廣州失守；兩岸的追擊' },
    narration: [
      {
        'zh-TW':
          '10 月 12 日，另一支日軍在廣東的大亞灣登陸。廣州失守的日期，兩份戰後的專論寫 21 日，第 2 軍的概要寫 20 日。第 2 軍的概要說武漢周邊的守軍戰意喪失；這是日方的判斷。蔣中正 10 月 31 日的文告提到敵人「發動華南之侵略」。',
      },
      {
        'zh-TW':
          '長江南岸，陸軍省的概要記 10 月 18 日占領陽新；戰後日本軍官替美軍寫的專論說占領的是波田支隊。20 日傍晚波田支隊攻略大冶的鐵山礦廠附近；陸軍省記 21 日占領大冶縣城。高品支隊 21 日早晨從石灰窯出發，22 日進入鄂城。',
      },
      {
        'zh-TW':
          '長江北岸，第 6 師團 10 月 17 日察覺守軍退卻，從廣濟開始追擊，20 日到達浠水一線；先遣隊 21 日下午 5 時到竹瓦店。',
      },
    ],
    camera: APPROACH_VIEW,
    ...telling(['canton', 'yangxin', 'daye-echeng', 'pursuit-to-hankou']),
  },
  {
    id: 'to-huangpi',
    day: oct(24),
    title: { 'zh-TW': '新洲、黃陂；越過大別山' },
    narration: [
      {
        'zh-TW':
          '第 6 師團的先遣隊 23 日下午 6 時到新洲，24 日下午 4 時 45 分到黃陂（日軍文件寫成「黃坡」）。這些時刻只屬於先遣隊，不是師團的主力。黃陂的日期另有兩說：《中國年鑑》寫 23 日，中方的手冊寫 25 日。',
      },
      {
        'zh-TW':
          '大別山那一面，第 13 師團 22 日起突破省界。第 16 師團越過省界的日期有三說，第 2 軍的概要寫 24 日在小界嶺；之後它 25 日到麻城，26 日到宋埠，27 日到黃安。美國領事 10 月 24 日的電報說，廣西的軍隊正從大別山向西撤往襄陽。',
      },
      {
        'zh-TW':
          '同一天，第 11 軍收到派遣軍進入武漢三鎮的命令，軍司令官據此部署：第 6 師團進漢口，波田支隊先進武昌，再渡江進漢陽。',
      },
    ],
    guess: {
      unitId: 'jp-6d',
      question: {
        'zh-TW':
          '第 6 師團（紅邊棋子「師」，番號 6）10 月 21 日占領蘄水，先遣隊繼續往西追擊，23 日下午 6 時到新洲。第 11 軍的戰鬥詳報說，先遣隊 24 日下午 4 時 45 分到了漢口北邊的哪座城？',
      },
      answerPlace: { 'zh-TW': '黃陂' },
      camera: APPROACH_VIEW,
    },
    camera: APPROACH_VIEW,
    ...telling(['pursuit-to-hankou', 'across-the-dabie', 'withdrawal']),
  },
  {
    id: 'hankou',
    day: oct(25),
    title: { 'zh-TW': '漢口' },
    narration: [
      {
        'zh-TW':
          '美國總領事的電報記，10 月 25 日漢口市長離開，文官已經離開或即將離開，軍事委員會的發言人宣布中國已決定撤出武漢。22 日的電報已經說中方的主力正在撤出。誰下令撤出、蔣中正哪一天離開漢口，讀過的來源沒有寫。',
      },
      {
        'zh-TW':
          '第 6 師團渡過漢口東北方的水流，25 日下午 5 時 30 分進入漢口的東北角；陸軍省的概要寫的是下午 4 時占領漢口東北部。',
      },
      {
        'zh-TW':
          '美國總領事的電報記，26 日日本的驅逐艦等已經到了漢口，日軍圍住舊租界區的各個門口，要求入內；25 日的電報另記，約 100 名警察留下，將歸外僑組成的難民區委員會指揮。',
      },
    ],
    camera: cameraOf('hankou'),
    ...telling(['withdrawal', 'hankou']),
  },
  {
    id: 'three-towns',
    day: oct(27),
    title: { 'zh-TW': '武昌、漢陽；鐵路被切斷' },
    narration: [
      {
        'zh-TW':
          '波田支隊 10 月 26 日清晨 5 時進入武昌；陸軍省的概要寫 8 時。27 日，高品支隊攻略漢陽；《中國年鑑》則記漢陽 26 日下午就被占領。',
      },
      {
        'zh-TW':
          '武漢以南，第 27 師團 27 日下午 2 時 40 分到橫溝橋附近，第 9 師團下午 5 時到賀勝橋，都切斷了武昌到廣州的鐵路。同一天，第 101 師團攻略江西的德安；《中國年鑑》寫德安看來守到 26 日才被攻下。',
      },
      {
        'zh-TW':
          '武漢以北，第 2 軍的岡田支隊 24 日到應山，26 日下午到達湖北的安陸（日軍文件把它寫成「德安」，和江西的德安不是同一處）。',
      },
    ],
    camera: THREE_TOWNS_VIEW,
    ...telling(['wuchang-hanyang', 'yuehan-railway-cut', 'anlu']),
  },
  {
    id: 'afterwards',
    day: oct(31),
    title: { 'zh-TW': '10 月 31 日' },
    narration: [
      {
        'zh-TW':
          '武漢以北，岡田支隊 28 日早晨完全占領安陸，30 日突進應城；另外幾個支隊相繼進到花園附近。武漢以南，第 27 師團 28 日攻略咸寧。',
      },
      {
        'zh-TW':
          '蔣中正的〈為國軍退出武漢告全國國民書〉落款 10 月 31 日、湖南南嶽，說保衛武漢的意義在阻滯敵軍西進、消耗敵人的實力，敵人所得「若非焦土，即為空城」。',
      },
      {
        'zh-TW':
          '傷亡的數字各說各的。第 11 軍記守軍遺棄的屍體約 14 萬 3 千具，自己戰死約 7 千人、戰傷約 1 萬 9 千人；第 2 軍記自己戰死約 2,300 人。中方的手冊說日軍傷亡 20 萬人以上。這些數字涵蓋的期間不同，有的沒有寫明起訖，這裡不相加，也不比較。',
      },
    ],
    camera: WHOLE_VIEW,
    ...telling(['anlu', 'yuehan-railway-cut', 'chiang-message']),
  },
];
