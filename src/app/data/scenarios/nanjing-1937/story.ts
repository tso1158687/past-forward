import { StoryStop } from '../../../core/history/story';
import { NANJING_EVENTS } from './events';
import { dec, nov } from './unit-positions';

/*
 * The guided story of the Nanjing 1937 chapter. Every sentence is listed, with what it rests on,
 * in docs/research/nanjing-story.md; change that document first. So is every question a stop asks
 * (`guess`): its answer is the unit's own stated position for that evening, never a second copy.
 * And so is every course of the `decision`, with what the sources say about it.
 *
 * The last two stops tell what the documents record of the days after the city fell. They keep to
 * the documents' own sentences, and every figure stays with its own source, period and area.
 */

const eventOf = (eventId: string) => {
  const event = NANJING_EVENTS.find((candidate) => candidate.id === eventId);
  if (!event) throw new Error(`Story refers to unknown event "${eventId}"`);
  return event;
};

/** The camera of an event, so that a stop about it looks where the event panel does. */
const cameraOf = (eventId: string) => {
  const { camera } = eventOf(eventId);
  if (!camera) throw new Error(`Event "${eventId}" has no camera`);
  return camera;
};

/** The city and the ground just outside its walls, from the river to the hills south of it. */
const CITY_VIEW = { target: { lon: 118.79, lat: 32.03 }, distanceKm: 45 };

/** Both shores of Lake Tai, where the two Japanese armies advanced side by side. */
const LAKE_VIEW = { target: { lon: 120.1, lat: 31.3 }, distanceKm: 200 };

/** From the lake to the capital: the ground of the approach in the first days of December. */
const APPROACH_VIEW = { target: { lon: 119.15, lat: 31.9 }, distanceKm: 130 };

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

export const NANJING_STORY: readonly StoryStop[] = [
  {
    id: 'chapter',
    day: nov(13),
    title: { 'zh-TW': '這一章' },
    narration: [
      {
        'zh-TW':
          '1937 年 11 月 13 日，日軍在長江南岸的白茆口一帶登陸，從上海向西追擊。一個月後的 12 月 13 日，日軍的文件記各部隊從幾座城門進了南京；17 日，日軍舉行入城式。',
      },
      {
        'zh-TW':
          '這一章看的是這 35 天：日軍怎麼從上海以西，沿著太湖的兩岸打到中華民國的首都；也看城破之後，當時的文件與後來的判決書寫下了什麼。',
      },
      {
        'zh-TW':
          '紅邊的棋子是日軍，藍色的是中華民國國軍。棋面上的字是部隊的種類：「師」是師（日軍叫師團），「軍」是軍，「支」是支隊，「集」是南京衛戍司令長官部。畫面上的每一天，都是那天晚上的情況。',
      },
      {
        'zh-TW':
          '這場戰役沒有找到每天一張的態勢圖，找到的只有 12 月 1 日到 14 日之間幾張日軍手繪的圖。淡紅色的範圍，是把日軍文件寫明哪一天占領的城鎮連起來畫的，是估計；城鎮之間的線只是連線，不是日軍實際的前線。外圈是虛線的棋子，位置是推算的或約略的。',
      },
      {
        'zh-TW':
          '國軍的棋子只有四個：南京衛戍司令長官部，以及國史館目錄的摘要寫出番號、地點與日期的三個部隊。守南京的是哪些部隊，讀過的來源裡沒有中方自己的作戰記錄；國史館的目錄替前線發給蔣中正的電報各寫了一行摘要，電報本身沒有讀到，日軍文件只有它自己判斷的番號。這一章的仗幾乎都是從日軍自己的文件看的；中方的說法出自當時的《申報》、蔣中正的通電與文告、美國使館的電報，以及這些摘要。',
      },
      {
        'zh-TW': '途中有幾處會請你先猜或先選再看，都可以跳過。',
      },
    ],
    eventIds: [],
    sourceIds: [
      'jacar-central-china-operations',
      'jacar-central-china-operations-2',
      'drnh-catalogue',
    ],
  },
  {
    id: 'pursuit',
    day: nov(15),
    title: { 'zh-TW': '從上海向西追擊' },
    narration: [
      {
        'zh-TW': '11 月 7 日，日軍編成中支那方面軍，由陸軍大將松井石根任司令官。',
      },
      {
        'zh-TW':
          '13 日天亮以前，日軍在長江南岸的白茆口附近登陸，重藤支隊同時在徐大涇口附近上岸。14 日早晨，第 3 師團的追擊隊與第 11 師團的一部進入太倉。',
      },
      {
        'zh-TW': '《申報》15 日的報導說，日軍前一天在白茆口登陸，太倉的國軍略向後撤。',
      },
    ],
    camera: cameraOf('pursuit'),
    ...telling(['pursuit']),
  },
  {
    id: 'suzhou',
    day: nov(19),
    title: { 'zh-TW': '蘇州與嘉興' },
    narration: [
      {
        'zh-TW':
          '在杭州灣登陸的第 10 軍，司令官 11 月 15 日認定追擊南京的時機已到，18 日早晨下達追擊命令。這是日軍一份作戰記錄的寫法；他向上級具申的日期，兩份日方文件寫的不一樣。',
      },
      {
        'zh-TW':
          '19 日清晨，第 9 師團的追擊隊占領蘇州；它自己的記錄寫的是上午 6 時占領蘇州平門。同一天，第 18 師團占領嘉興。',
      },
      {
        'zh-TW':
          '常熟的日期在同一份日軍記錄裡就不一致：重藤支隊 18 日夜半占領常熟西側的虞山山頂，20 日才進出常熟西北。',
      },
      {
        'zh-TW': '19 日，方面軍司令官命令兩個軍攻略無錫與湖州。',
      },
    ],
    guess: {
      unitId: 'jp-9d',
      question: {
        'zh-TW':
          '第 9 師團（紅邊棋子「師」，番號 9）11 月 15 日跟在第 6 師團後面到了崑山附近。它自己的記錄說，19 日上午 6 時，它的追擊隊占領了哪座城的城門？',
      },
      answerPlace: { 'zh-TW': '蘇州' },
      camera: { target: { lon: 120.75, lat: 31.4 }, distanceKm: 110 },
    },
    camera: cameraOf('suzhou-jiaxing'),
    ...telling(['tenth-army-turns-west', 'suzhou-jiaxing']),
  },
  {
    id: 'capital-moves',
    day: nov(22),
    title: { 'zh-TW': '政府移駐重慶，安全區的提議' },
    narration: [
      {
        'zh-TW':
          '美國使館 11 月 16 日的電報記，國民政府確定在數日內離開南京，部分機關已經往上游遷移。20 日，《國民政府移駐重慶宣言》發表，寫「本日移駐重慶」。',
      },
      {
        'zh-TW':
          '22 日，美國使館轉發了一個國際委員會的提議：在南京城內為平民難民設立安全區，範圍以新街口、山西路圓環、西康路與漢中路一帶為界。委員會的成員來自丹麥、德國、英國與美國；29 日再次具文請求，署名拉貝。',
      },
      {
        'zh-TW':
          '12 月 1 日經上海轉到的日方答覆說，「已記下請求，但很遺憾無法同意」。4 日的書面答覆說，區域太大、沒有天然屏障，不能保證不被轟炸或砲擊；但對沒有被中國軍隊用作軍事目的的地方，日軍沒有攻擊的意圖。',
      },
    ],
    camera: cameraOf('safety-zone'),
    ...telling(['government-moves', 'safety-zone']),
  },
  {
    id: 'limit-line',
    day: nov(26),
    title: { 'zh-TW': '追擊的限界線' },
    narration: [
      {
        'zh-TW':
          '東京的大本營起初以蘇州到嘉興一線為追擊的限界。日軍記，11 月 24 日第 10 軍占領了這條線以西的湖州。',
      },
      {
        'zh-TW':
          '限界線延伸到無錫、湖州，日軍的概史記在 24 日；另一份作戰記錄記的是 25 日，方面軍得到「制限解除」的指示。兩份文件差一天。',
      },
      {
        'zh-TW':
          '無錫也有兩個日期：一份日方文件記上海派遣軍 25 日占領，另一份記第 11 師團的部隊 26 日攻略、第 16 師團 26 日進入。',
      },
      {
        'zh-TW':
          '《申報》22 日記，國軍左翼已由福山、常熟、蘇州退到無錫、江陰一帶的新陣地；23 日又記，第一道國防線被迫放棄。',
      },
    ],
    camera: LAKE_VIEW,
    ...telling(['huzhou', 'limit-lifted', 'wuxi']),
  },
  {
    id: 'defenders',
    day: nov(30),
    title: { 'zh-TW': '廣德、江陰與唐生智的談話' },
    narration: [
      {
        'zh-TW':
          '第 10 軍這一路，第 114 師團 11 月 25 日夜占領長興，28 日占領宜興；第 18 師團 30 日占領廣德。上海派遣軍那一路的常州，是 28 日還是 29 日、是占領還是到了附近，日方文件寫法不一。',
      },
      {
        'zh-TW': '長江邊的江陰要塞，第 13 師團從 29 日起進攻，12 月 2 日占領市街與砲臺。',
      },
      {
        'zh-TW':
          '南京城裡，美國使館 11 月 28 日的電報記，衛戍司令唐生智對外國人說，退到城裡的部隊是在明知「不會活著離開南京」的情況下進城的。同一份電報記，蔣中正前一晚對美、英、德三國的使館人員說，城牆內外的防禦已經準備好。',
      },
      {
        'zh-TW':
          '《申報》刊的路透社電則記，唐生智聲明最高軍事當局擬死守首都。談話約在 27 日晚，是從這兩份文字推出來的；兩份記的內容不完全相同，不一定是同一次談話。',
      },
    ],
    camera: LAKE_VIEW,
    ...telling(['guangde', 'tang-shengzhi', 'jiangyin']),
  },
  {
    id: 'order',
    day: dec(2),
    title: { 'zh-TW': '攻略南京的命令' },
    narration: [
      {
        'zh-TW':
          '12 月 1 日，大本營下達大陸命第八號：命中支那方面軍司令官與海軍協同，攻略「敵國首都南京」。',
      },
      {
        'zh-TW':
          '日軍的概要記，方面軍同一天的命令第 1 項是「方面軍打算迅速攻略南京」，上海派遣軍約 5 日開始行動。第 10 軍那邊，國崎支隊 2 日從廣德出發。',
      },
      {
        'zh-TW':
          '也是 12 月 1 日，德國大使陶德曼從漢口出發。美國使館的電報推斷，他帶給蔣中正的是日方的某種和議。2 日上午 9 時，他乘中國海關的巡艦到南京，見了蔣中正。',
      },
      {
        'zh-TW':
          '蔣怎麼回答，各份電報說法不一：3 日的電報記，他不承認損害中國主權的和議；外交部同一天的通知說「原則上」接受德國斡旋；胡適 11 日卻說中方已兩度拒絕。',
      },
    ],
    camera: APPROACH_VIEW,
    ...telling(['nanjing-ordered', 'trautmann']),
  },
  {
    id: 'approach',
    day: dec(8),
    title: { 'zh-TW': '從東面與南面逼近' },
    narration: [
      {
        'zh-TW':
          '上海派遣軍從東面來：第一線 12 月 2 日前後到丹陽、金壇一帶，5 日第 16 師團占領句容。第 9 師團從 5 日起攻擊淳化鎮，8 日下午 2 時稍過突破；第 16 師團同一天攻略湯水鎮附近的山系。',
      },
      {
        'zh-TW':
          '第 10 軍從南面來：第 114 師團 4 日占領溧水，7 日占領秣陵關附近；第 6 師團 8 日正午前後，先頭到了東善橋。',
      },
      {
        'zh-TW':
          '7 日上午 6 時，蔣中正夫婦乘飛機離開南京。美國使館的電報只寫他們前往「內地」，沒有寫是哪裡。',
      },
      {
        'zh-TW':
          '8 日夜，美、英、德的使館人員登船。美方通報日方：有 18 名美國人打算無限期留在南京，從事醫院、安全區與報社的工作。',
      },
      {
        'zh-TW': '長江邊，天谷支隊進了鎮江；是 8 日還是 9 日，同一份日軍概要的表格與正文就不一樣。',
      },
      {
        'zh-TW': '《申報》9 日的報導記，前一晚首都已經聽得到句容附近湯山方向傳來的砲聲。',
      },
    ],
    camera: APPROACH_VIEW,
    ...telling([
      'eastern-approach',
      'southern-approach',
      'chiang-leaves',
      'zhenjiang',
      'embassy-leaves',
    ]),
  },
  {
    id: 'general-attack',
    day: dec(10),
    title: { 'zh-TW': '勸告書與總攻' },
    narration: [
      {
        'zh-TW':
          '日軍的作戰記錄寫，方面軍司令官先勸告南京守軍開城，守軍沒有回應，12 月 10 日下令斷然攻略南京城。',
      },
      {
        'zh-TW':
          '《申報》引日本同盟社的電訊說，9 日正午日本飛機向南京投下松井的勸告書，限 10 日正午以前答覆；又引路透社說，唐生智沒有答覆，日軍 10 日下午 1 時 30 分起在南京四周總攻擊。勸告書的原文沒有讀到。',
      },
      {
        'zh-TW':
          '城南，第 6 師團的旬報記，9 日傍晚奪取牛首山。另一份日軍記錄記第 114 與第 6 兩個師團 9 日擊退了將軍山附近的守軍；第 6 師團的旬報卻說，第 114 師團奪取將軍山的報告是對照地形與地圖時弄錯的誤報。',
      },
      {
        'zh-TW':
          '城東南，第 9 師團的記錄寫，步兵第 36 聯隊 10 日下午 5 時「占領」光華門。同一份記錄接著寫，之後三天它還在光華門附近交戰，所以這裡不說日軍占領了這座門。',
      },
      {
        'zh-TW':
          '上游，第 18 師團 10 日傍晚占領蕪湖；國崎支隊 9 日晚進了太平（今日的當塗）。蕪湖與寧國的日期，《申報》的幾則電訊各不相同。',
      },
    ],
    guess: {
      unitId: 'jp-18d',
      question: {
        'zh-TW':
          '第 18 師團（紅邊棋子「師」，番號 18）12 月 7 日未明占領日軍文件寫的「寧國」（這一章當成今日的宣城），繼續往西北走。日軍的記錄說，它 10 日傍晚占領了長江邊的哪座城？',
      },
      answerPlace: { 'zh-TW': '蕪湖' },
      camera: { target: { lon: 118.65, lat: 31.3 }, distanceKm: 130 },
    },
    camera: CITY_VIEW,
    ...telling(['surrender-demand', 'niushoushan', 'guanghua-gate', 'wuhu']),
  },
  {
    id: 'truce',
    day: dec(11),
    title: { 'zh-TW': '三日停火的提議' },
    narration: [
      {
        'zh-TW':
          '12 月 9 日傍晚，安全區國際委員會經美國使館發出兩份電報，一份給中國當局，一份給日本當局：南京附近的部隊停火三天，日軍留在原來的位置，中國軍隊撤出城牆以內。委員會說，這是為了大批處境危險的平民。',
      },
      {
        'zh-TW':
          '委員會說，衛戍司令唐生智已經同意，唐並希望使館把給中方的那一份轉給蔣中正。美國大使在漢口把電報交給中國當局；10 日上午得到的答覆是，提議已經呈給最高軍事當局。',
      },
      {
        'zh-TW':
          '美國大使 10 日 15 時的電報記，中國外交部口頭告訴他：委員會誤以為唐生智贊成這個辦法，蔣中正則說他無法接受這個提議。',
      },
      {
        'zh-TW':
          '當夜委員會又發電報，說唐生智認為提議是適當的，只是撤軍要請示最高當局。11 日中午，美國大使詹森在電報裡寫：這份提議「來得太晚」，而且他懷疑中方無論如何都不會接受，因為那等於交出這座城。',
      },
      {
        'zh-TW': '日方對這個提議的答覆，讀過的來源裡沒有。',
      },
      {
        'zh-TW':
          '這一天，城南的第 6 師團第一線進到雨花台北端；上游的國崎支隊在慈湖鎮附近渡過長江。渡江是 10 日還是 11 日，日方文件不一。',
      },
    ],
    decision: {
      afterParagraphs: 2,
      prompt: {
        'zh-TW':
          '12 月 10 日。日軍已經在南京四周進攻，國際委員會提議停火三天、守軍撤出城牆以內。蔣中正要怎麼答覆？',
      },
      options: [
        {
          id: 'accept',
          label: { 'zh-TW': '接受：停火三天，守軍撤出城牆以內' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是國際委員會的提議，署名的是主席拉貝。委員會 10 日夜再發電報說，唐生智認為這個提議出於人道的考量是適當的，但撤軍要請示最高當局，因為他「奉命守南京」；委員會另外對美國大使說，司令部相信蔣如果知道軍事情況就會同意。美國大使館 10 日 11 時發出的通告說，大使已對中國當局表示這個人道的提議合他的意；11 日轉交委員會前一夜的電報時，另外聲明他不作任何承諾。',
          },
        },
        {
          id: 'refuse',
          label: { 'zh-TW': '不接受這個提議' },
          standing: 'taken',
          note: {
            'zh-TW':
              '中國外交部 10 日口頭但正式地告訴美國大使：委員會以為唐生智贊成停火三天、守軍撤出城牆以內，是誤會；蔣中正則說他無法接受這個提議。這是外交部的轉述，不是蔣的原話。',
          },
        },
        {
          id: 'leave-to-tang',
          label: { 'zh-TW': '交給唐生智，由他在城裡自行決定' },
          standing: 'unrecorded',
          note: {
            'zh-TW':
              '讀過的來源裡沒有人這樣提出（查的是美國外交文書裡 12 月 9 日到 11 日的電報）。委員會轉述唐生智自己的話是：撤軍的事必須請示最高當局。',
          },
        },
      ],
    },
    camera: CITY_VIEW,
    ...telling(['truce-proposal', 'yuhuatai', 'north-bank']),
  },
  {
    id: 'walls',
    day: dec(12),
    title: { 'zh-TW': '城牆、紫金山與帕奈號' },
    narration: [
      {
        'zh-TW': '12 月 12 日，城東的第 16 師團奪取紫金山的山頂。',
      },
      {
        'zh-TW':
          '城南，日軍這一天攻到了城牆。是誰先到、幾點到，兩份日方文件不同：第 6 師團的旬報記步兵第 23 聯隊下午 4 時 45 分占領城牆西南角，另一份記錄記第 114 師團奪取雨花台、正午稍過占領城牆。',
      },
      {
        'zh-TW':
          '同一天下午 1 時 38 分，在南京上游約 27 英里的江上，三架日本飛機轟炸美國砲艦帕奈號，它在 3 時 54 分沉沒。日本海軍的報告說飛行員沒有看到美國國旗；美國的調查法庭認為日方要負完全的責任。上午，英國砲艦瓢蟲號在蕪湖被日軍砲兵射擊，有水兵死亡。',
      },
      {
        'zh-TW':
          '守軍是什麼時候、怎麼撤的，讀過的一手來源都沒有。美國方面 12 日晚 9 時 10 分的電報還寫：南京情況不明，但中國軍隊顯然仍守著這座城。蔣中正 13 日的通電說，已令南京駐軍退守其他陣地，繼續抗戰。',
      },
    ],
    camera: CITY_VIEW,
    ...telling(['purple-mountain', 'yuhuatai', 'panay', 'withdrawal']),
  },
  {
    id: 'city-entered',
    day: dec(13),
    title: { 'zh-TW': '12 月 13 日' },
    narration: [
      {
        'zh-TW':
          '日軍的文件記，12 月 13 日各部隊從城門與下關進城：第 6 師團的旬報記夜裡 1 時占領中華門（寫在 12 日下午與 13 日上午之間，應是 13 日凌晨）、13 日上午 8 時 30 分占領水西門；第 9 師團的記錄記上午 6 時占領中山門。',
      },
      {
        'zh-TW':
          '到下關的是哪個部隊，三份日方文件寫的不一樣。中華門的日期也有兩說：《申報》引路透社 12 日的電訊說，城外的日軍那時已經佔據中華門。',
      },
      {
        'zh-TW':
          '長江北岸，日軍記國崎支隊 13 日占領浦口。城的東北與北面，山田支隊 13 日占領烏龍山，14 日占領幕府山。',
      },
    ],
    camera: cameraOf('city-entered'),
    ...telling(['city-entered', 'north-bank', 'mufushan']),
  },
  {
    id: 'mopping-up',
    day: dec(14),
    title: { 'zh-TW': '日軍文件記的「掃蕩」' },
    narration: [
      {
        'zh-TW':
          '日軍的《中支方面地上作戰經過概要（2）》記：「南京城ノ掃蕩ハ十四日終了」，南京城的掃蕩 14 日結束。這一站只有日軍自己的文件；「掃蕩」「擊滅」「殲滅」都是文件的用詞。',
      },
      {
        'zh-TW':
          '步兵第 38 聯隊 12 月 14 日的戰鬥詳報，抄錄了步兵第 30 旅團當天上午 4 時 50 分在中央門外下的命令：旅團要「徹底的ニ掃蕩」南京北部的城內與城外。第三至五項把地區分給各隊，每一項都以「掃蕩シ支那兵ヲ擊滅スヘシ」結尾，字面是：掃蕩，擊滅中國兵。第六項寫「各隊ハ師團ノ指示アル迄俘虜ヲ受付クルヲ許サス」，字面是：各隊在師團有指示以前，不許接受俘虜。這一項實際怎麼執行，詳報沒有記。',
      },
      {
        'zh-TW':
          '詳報自己寫，敵軍裡沒有看來有意在統制下與日軍交戰的，敗殘的至少五、六千名。聯隊下午 5 時 30 分掃蕩完了，戰鬥後的形勢一項寫「敵ハ全ク殲滅セシ」，敵已全部殲滅；死傷表記當天傷 2 人、沒有人死（表裡沒有第 2 大隊）。當晚 9 時 30 分的聯隊命令第一項另寫「敗走セル敵ハ尚殘留シアリ」，敗走的敵人還有殘留。',
      },
      {
        'zh-TW':
          '同一份詳報的鹵獲表，「俘虜」一列記將校 70 人、准士官以下七千多人。備考寫：第 10 中隊奉命在堯化門附近守備，14 日上午 8 時 30 分前後數千名敵軍舉白旗走來，下午 1 時解除武裝後護送到南京，表上的俘虜指的是這些人。這些人到南京以後的事，詳報沒有寫；它只記 14 日這一天。',
      },
      {
        'zh-TW':
          '另一個師團，第 9 師團的概要記，它以右翼隊主力擔任城內的掃蕩，「七千餘ノ敗残兵ヲ殲滅セリ」，殲滅了七千多名敗殘兵。這是另一份文件、另一個師團的數字，文件沒有寫它與上面那些俘虜有關。這些文件寫的對象是「支那兵」「敗残兵」「敵」；命令寫「擊滅」或「殲滅」，結果寫「殲滅」，怎麼殲滅的沒有寫。後來法庭對這幾天的認定，在下一站。',
      },
    ],
    camera: cameraOf('mopping-up'),
    ...telling(['mopping-up']),
  },
  {
    id: 'after-the-fall',
    day: dec(17),
    title: { 'zh-TW': '城破之後' },
    narration: [
      {
        'zh-TW':
          '城外，天谷支隊 12 月 13 日未明渡過長江，14 日下午進入揚州。17 日，日軍舉行南京入城式；日軍的文件與東京審判的判決書都寫這一天。',
      },
      {
        'zh-TW':
          '城內的殺害、強姦與搶掠，當時的外交電報與兩個法庭的判決都有記載。下面一份一份列出，照各自的寫法。',
      },
      {
        'zh-TW':
          '美國大使 12 月 25 日轉發的電報，消息來自日軍進城後離開南京的外國記者與貝德士博士：日軍進了南京幾乎每一棟不是外國人使用的房屋，有系統地搶掠住宅與商店，並且有「much indiscriminate shooting and killing」，許多不分對象的開槍與殺人。',
      },
      {
        'zh-TW':
          '1938 年 1 月 6 日到南京的美國使館人員報告，留在城裡的美國人告訴他，中國平民被任意殺害、婦女被侵犯。',
      },
      {
        'zh-TW':
          '1947 年，國防部審判戰犯軍事法庭對第 6 師團長谷壽夫的判決書寫，第 6 師團與會攻南京的其他師團陷城後「分竄京市各區，展開大規模屠殺」，「屠殺最慘厲之時期」是 12 月 12 日至 21 日。判決書列的數字是：被俘軍民遭機槍集體射殺並焚屍滅跡的有十九萬餘人，此外零星屠殺、屍體經慈善機關收埋的十五萬餘具，被害總數達三十萬人以上。',
      },
      {
        'zh-TW':
          '1948 年，遠東國際軍事法庭的判決寫：日軍 12 月 13 日早上進城時，一切抵抗都已停止。占領的頭兩三天，城內至少 12,000 名非戰鬥人員的中國男子、婦女與兒童死於不分對象的殺害。頭一個月，城內約有 20,000 起強姦。',
      },
      {
        'zh-TW':
          '同一份判決寫：以中國士兵脫下軍服混在居民當中為藉口，對男性平民有組織、大規模的殺害，是在看來得到指揮官認可之下進行的（with the apparent sanction of the commanders）；平民被成群反綁、押到城外，用機槍與刺刀成批殺死，已知這樣死去的役齡中國男子超過 20,000 人。在城外放下武器投降的中國士兵，投降後 72 小時內在長江岸邊被機槍成批射殺，這樣被殺的俘虜超過 30,000 人，連審判的樣子都沒有。判決書這兩段沒有寫部隊番號；上一站那份詳報裡的人是不是在其中，文件上連不起來。',
      },
      {
        'zh-TW':
          '判決接著寫：後來的估計是，占領的頭六個星期，南京及附近被殺害的平民與俘虜超過 200,000 人；這些估計並不誇大，掩埋團體等埋葬的屍體就超過 155,000 具，它們並報告多數屍體雙手反綁，這還不包括被焚燒、被丟進長江或被日軍用其他方法處理掉的屍體。',
      },
      {
        'zh-TW':
          '這些數字各有各的來源、期間與範圍，這裡照原文分列，不相加。這些期間多數延續到 12 月 17 日以後；這一章停在 12 月 17 日，之後的事不在這一章裡。',
      },
    ],
    camera: cameraOf('after-the-fall'),
    ...telling(['yangzhou', 'entry-ceremony', 'after-the-fall']),
  },
];
