import { StoryStop } from '../../../core/history/story';
import { SHANGHAI_EVENTS } from './events';
import { aug, nov, oct, sep } from './unit-positions';

/*
 * The guided story of the Shanghai 1937 chapter. Every sentence is listed, with what it rests on,
 * in docs/research/shanghai-story.md; change that document first. So is every question a stop asks
 * (`guess`): its answer is the unit's own stated position for that evening, never a second copy.
 * And so is every course of a `decision`, with what the sources say about it.
 */

const eventOf = (eventId: string) => {
  const event = SHANGHAI_EVENTS.find((candidate) => candidate.id === eventId);
  if (!event) throw new Error(`Story refers to unknown event "${eventId}"`);
  return event;
};

/** The camera of an event, so that a stop about it looks where the event panel does. */
const cameraOf = (eventId: string) => {
  const { camera } = eventOf(eventId);
  if (!camera) throw new Error(`Event "${eventId}" has no camera`);
  return camera;
};

/**
 * The ground of the last days, from Nantao west to Anting. The closing stop and the guess before
 * it share this view: the stop tells of both ends, and the guess is answered at the western one.
 */
const LAST_DAYS_VIEW = { target: { lon: 121.25, lat: 31.2 }, distanceKm: 75 };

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

export const SHANGHAI_STORY: readonly StoryStop[] = [
  {
    id: 'chapter',
    day: aug(13),
    title: { 'zh-TW': '這一章' },
    narration: [
      {
        'zh-TW':
          '1937 年 8 月 13 日，上海閘北響起槍聲。三個月後的 11 月 12 日，日軍的戰史寫道：上海及附近的中國軍隊已經肅清。',
      },
      {
        'zh-TW':
          '這一章看的是這 92 天：仗怎麼從租界邊上的幾條街，打成長江口到杭州灣之間的一場會戰。',
      },
      {
        'zh-TW':
          '紅邊的棋子是日軍，藍色的是中華民國國軍。棋面上的字是部隊的種類：「師」是師（日軍叫師團），「軍」是軍，「集」是集團軍，「支」是支隊，「陸」是海軍陸戰隊。深色虛線圍起來的是公共租界與法租界。畫面上的每一天，都是那天晚上的情況。',
      },
      {
        'zh-TW':
          '這場會戰沒有找到逐日的態勢圖：外圈是虛線的棋子，位置是推算的或約略的；淡紅色的範圍是日軍到達的地方，是估計。',
      },
      {
        'zh-TW':
          '國軍的棋子只有 14 個，比實際少得多。日軍戰後的估計是：8 月 20 日上海一帶約有十四、五個國軍的師，到戰事末期有八十五個。讀過的來源同時寫出番號、地點與日期的，只有這 14 個部隊；其中九個出自國史館目錄替前線電報寫的摘要，電報本身沒有讀到。',
      },
      {
        'zh-TW': '途中有幾處會請你先猜或先選再看，都可以跳過。',
      },
    ],
    eventIds: [],
    sourceIds: ['jacar-china-incident-history', 'jm-179', 'drnh-catalogue'],
  },
  {
    id: 'outbreak',
    day: aug(13),
    title: { 'zh-TW': '閘北開火' },
    narration: [
      {
        'zh-TW':
          '8 月 9 日傍晚，日本海軍特別陸戰隊的大山勇夫中尉與一名水兵，在虹橋機場附近被中國保安隊擊斃。雙方都說是對方先動手。',
      },
      {
        'zh-TW':
          '11 日，日本增援的軍艦與陸戰隊抵達上海。美國海軍陸戰隊的官方戰史記，國軍第 88 師 12 日進入閘北。',
      },
      {
        'zh-TW':
          '13 日上午九時前後，閘北的淞滬鐵路沿線開始零星槍擊；下午四時起變成砲戰，主戰場在八字橋一帶。',
      },
      {
        'zh-TW': '誰先開的火，兩邊的說法相反。美國總領事與美國海軍陸戰隊的官方戰史都沒有判斷。',
      },
    ],
    camera: cameraOf('outbreak'),
    ...telling(['outbreak']),
  },
  {
    id: 'air-war',
    day: aug(14),
    title: { 'zh-TW': '炸彈落進租界' },
    narration: [
      {
        'zh-TW':
          '8 月 14 日上午，中國空軍的轟炸機攻擊黃浦江上的日本旗艦出雲號與日本領事館，沒有命中。',
      },
      {
        'zh-TW':
          '下午四時半前後，炸彈落進了租界：兩顆落在南京路外灘的華懋飯店與匯中飯店旁，另兩顆落在愛多亞路大世界前的路口。美國總領事事後的報告說，外灘那幾顆是一隊朝日本領事館與出雲號飛去的飛機一齊投下的；大世界前那一架，中方說是炸彈架被高射砲打壞。他引的一個較晚的估計是，大世界前約有一千名華人死傷。',
      },
      {
        'zh-TW': '同一天，國民政府發表《自衛抗戰聲明書》，說中國遇有侵略，只有實行天賦的自衛權。',
      },
      {
        'zh-TW':
          '日本這邊，中央統帥部 13 日已經決定派陸軍來：以第 3 與第 11 師團為主力的上海派遣軍。15 日，陸軍大將松井石根被任命為軍司令官。',
      },
    ],
    camera: cameraOf('black-saturday'),
    ...telling(['black-saturday', 'expeditionary-army']),
  },
  {
    id: 'siege',
    day: aug(17),
    title: { 'zh-TW': '圍攻虹口與楊樹浦' },
    narration: [
      {
        'zh-TW':
          '開戰後，國軍圍攻虹口與楊樹浦。美國海軍陸戰隊的官方戰史說，日本海軍陸戰隊被壓在公共租界東區、背靠黃浦江的一塊地方。',
      },
      {
        'zh-TW':
          '日方記載，8 月 16 日凌晨一時起中國軍全面進攻，是上海戰線最危急的時候；17 日前後陣地一度被突破，隨後擊退。',
      },
      {
        'zh-TW': '中方的報紙說，國軍 17 日攻下日本海軍操場，19 日夜衝到匯山碼頭。',
      },
    ],
    camera: cameraOf('hongkou-attacks'),
    ...telling(['hongkou-attacks']),
  },
  {
    id: 'proposal',
    day: aug(19),
    title: { 'zh-TW': '英國的提議' },
    narration: [
      {
        'zh-TW':
          '8 月 18 日，英國向中日兩國提議：雙方把軍隊與軍艦都撤出上海一帶，租界裡的日本僑民改由各國保護；只要別的國家一起參加，英國願意擔起這個責任。',
      },
      {
        'zh-TW':
          '在東京，日本外務次官當場表示懷疑各國在上海的兵力夠不夠。他也說，增援的部隊已經準備好，還沒有出發；英國代辦指出，提議如果被接受，這些部隊就不必啟程了。',
      },
      {
        'zh-TW':
          '8 月 19 日，外務次官答覆英國代辦：日本不能接受。理由有三個：各國的兵力不夠；保護本國僑民是日本自己的責任；眼前的局面全是中國造成的。',
      },
      {
        'zh-TW':
          '美國沒有加入擔保。20 日傍晚，一枚砲彈落在停泊於外灘前的美國巡洋艦奧古斯塔號甲板上爆炸，一名水兵死亡、十八人受傷。',
      },
    ],
    decision: {
      afterParagraphs: 2,
      prompt: {
        'zh-TW':
          '8 月 19 日，東京。上海的海軍陸戰隊正被圍攻，增援的陸軍前一天還沒有啟程。英國的提議該怎麼答覆？',
      },
      options: [
        {
          id: 'accept',
          label: { 'zh-TW': '接受：雙方撤軍，日本僑民交給各國保護' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是英國的提議。法國表示願意參加，條件是法軍只管法租界以內；美國不願意承擔額外的軍事或警察責任。',
          },
        },
        {
          id: 'refuse',
          label: { 'zh-TW': '拒絕：保護僑民是日本自己的事' },
          standing: 'taken',
          note: {
            'zh-TW':
              '外務次官 19 日這樣答覆了英國代辦。英國代辦得到的保證是，這次拒絕只是暫時的，還可能重新考慮；讀過的電報裡沒有看到日本後來改變答覆。',
          },
        },
        {
          id: 'two-steps',
          label: { 'zh-TW': '改提條件：先停火，再談雙方各撤到哪裡' },
          standing: 'urged',
          note: {
            'zh-TW':
              '美國駐日大使轉述德國大使的話：外相廣田弘毅 18 日對他說，只要中國軍隊也撤，上海的日軍願意撤回原來的位置與兵力，分兩步做，先停火、再談撤到哪裡；廣田自己認為中國不太可能答應。讀過的電報裡（8 月 16 日到月底），沒有看到日本把這個辦法正式提出來。',
          },
        },
      ],
    },
    camera: cameraOf('augusta'),
    ...telling(['withdrawal-proposal', 'augusta']),
  },
  {
    id: 'landing',
    day: aug(23),
    title: { 'zh-TW': '日本陸軍登陸' },
    narration: [
      {
        'zh-TW':
          '8 月 23 日凌晨，上海派遣軍在長江南岸登陸。第 11 師團清晨五時前後在川沙鎮北方強行上岸，下午大致占領川沙鎮一帶。這個川沙在長江邊、吳淞西北約十五公里，不是浦東的川沙。',
      },
      {
        'zh-TW':
          '第 3 師團由海軍陸戰隊掩護，三時前後在吳淞鎮南方約一公里半的吳淞鐵路棧橋附近上岸，推進到軍工路一線。',
      },
      {
        'zh-TW': '兩個師團的第二梯隊，在 23 日下午與 24 日跟著上岸。',
      },
      {
        'zh-TW':
          '23 日下午一時前後，一顆空投的炸彈在公共租界的南京路上、先施公司與永安公司一帶爆炸。美國總領事當晚報告，至少兩百名華人死亡。',
      },
    ],
    camera: cameraOf('landing'),
    ...telling(['landing', 'nanking-road-bomb']),
  },
  {
    id: 'luodian',
    day: aug(28),
    title: { 'zh-TW': '羅店' },
    narration: [
      {
        'zh-TW': '日方記載，第 11 師團從川沙鎮南下，8 月 28 日攻下羅店鎮。',
      },
      {
        'zh-TW':
          '同一天中午前後，日本飛機轟炸南市的上海南站。美國總領事次日報告，炸死了幾百名等車的華人難民，受傷的更多。',
      },
      {
        'zh-TW':
          '羅店的仗沒有結束。美國總領事 29 日報告，羅店一帶的戰鬥特別激烈。日軍的概史記，9 月初軍司令官還要設法擊滅包圍羅店鎮第 11 師團的國軍，接通它與軍主力之間的陸路。',
      },
    ],
    guess: {
      unitId: 'jp-11d',
      question: {
        'zh-TW':
          '第 11 師團（紅邊棋子「師」，番號 11）8 月 23 日在川沙口上岸，接著往南打。日軍的紀錄說，它 8 月 28 日攻下了哪個鎮？',
      },
      answerPlace: { 'zh-TW': '羅店鎮' },
      camera: { target: { lon: 121.43, lat: 31.4 }, distanceKm: 45 },
    },
    camera: cameraOf('luodian'),
    ...telling(['luodian', 'south-station']),
  },
  {
    id: 'wusong',
    day: sep(6),
    title: { 'zh-TW': '吳淞與寶山' },
    narration: [
      {
        'zh-TW':
          '吳淞鎮河岸的國軍陣地，一直射擊進出黃浦江的日本船隻。日軍的概史記，8 月 31 日第 3 師團的步兵第 68 聯隊在海軍協力下從江上進攻，當天占領吳淞鎮。',
      },
      {
        'zh-TW': '日軍再向西、向北擴張，概史記 9 月 6 日占領寶山城。',
      },
      {
        'zh-TW': '中方的報紙記載，守寶山的是第 98 師的姚子青營，全營殉難。',
      },
    ],
    camera: cameraOf('wusong-baoshan'),
    ...telling(['wusong-baoshan']),
  },
  {
    id: 'september',
    day: sep(14),
    title: { 'zh-TW': '退到羅店—北站一線' },
    narration: [
      {
        'zh-TW': '9 月 11 日清晨，日軍沿羅店到吳淞的戰線發動大規模進攻。',
      },
      {
        'zh-TW':
          '從吳淞經月浦打過來的天谷支隊，11 日進入月浦鎮，14 日到了羅店鎮東方，歸第 11 師團指揮。',
      },
      {
        'zh-TW': '美國總領事 14 日報告：國軍有秩序地退到一條從羅店向東南到閘北北站的線上。',
      },
    ],
    camera: cameraOf('september-offensive'),
    ...telling(['september-offensive', 'luodian']),
  },
  {
    id: 'reinforcements',
    day: sep(28),
    title: { 'zh-TW': '再來三個師團' },
    narration: [
      {
        'zh-TW':
          '日本中央在 9 月上旬決定增兵。第 101 師團 9 月 22 日、第 9 師團 27 日起、第 13 師團 10 月 1 日起，在吳淞與上海之間上岸；從臺灣來的重藤支隊 9 月 14 日已經登陸。',
      },
      {
        'zh-TW':
          '9 月 29 日，軍司令官決定不攻楊涇西岸的國軍陣地，主力向南左旋：由右至左以第 9、第 3、第 101 師團為第一線，準備進攻大場鎮；第 11 師團掩護右側，第 13 師團留在右翼後方。',
      },
      {
        'zh-TW':
          '地圖上沒有第 13 師團與幾個支隊的棋子：讀過的來源寫到它們的地方太少，放不出一條可信的路線。',
      },
    ],
    camera: cameraOf('reinforcements'),
    ...telling(['reinforcements']),
  },
  {
    id: 'wenzaobang',
    day: oct(23),
    title: { 'zh-TW': '蘊藻浜' },
    narration: [
      {
        'zh-TW':
          '10 月 1 日，第 3 師團到達劉家行至顧家宅的目標線；3 日夜日軍占領劉行。《申報》與國軍軍事長官的談話說，日軍一部在 6 日拂曉前渡到蘊藻浜南岸。',
      },
      {
        'zh-TW':
          '10 月 7 日下起雨來，日方的戰史說部隊在及膝的泥濘裡行動。日軍的砲彈補充不上，第 9、第 3 師團靠挖對壕一點一點向前。',
      },
      {
        'zh-TW':
          '《申報》記，10 月 21 日晚上八時國軍全線總攻。日軍的紀錄說，23 日第 9 師團正面的戰況有了進展，國軍的後方部隊開始後退。',
      },
      {
        'zh-TW':
          '在這之前，東京已經作了另一個決定。10 月 20 日，日本中央統帥部下達第 10 軍的戰鬥序列：以第 6、第 18、第 114 師團與國崎支隊為基幹，任務是在杭州灣北岸登陸。',
      },
    ],
    camera: cameraOf('wenzaobang-south'),
    ...telling(['wenzaobang', 'wenzaobang-south', 'tenth-army-order']),
  },
  {
    id: 'dachang',
    day: oct(27),
    title: { 'zh-TW': '大場失守，撤出閘北' },
    narration: [
      {
        'zh-TW':
          '日軍的概史記，10 月 24 日軍司令官下令主力向蘇州河急追。25 日第 3、第 9 師團渡過走馬塘；26 日日軍攻下大場鎮，切斷滬寧鐵路。',
      },
      {
        'zh-TW':
          '大場一失，閘北到江灣的突出部隨時會被切斷。26 日夜，國軍撤出閘北與江灣；美國總領事次日報告，看來是退到蘇州河以南佈防。',
      },
      {
        'zh-TW':
          '27 日上午，北站與閘北多處建築已經掛上日本旗；日本海軍陸戰隊當天占領閘北一帶。日軍的概史記，軍在這一天到達蘇州河一線。閘北燒成一片火海。',
      },
    ],
    camera: cameraOf('zhabei-withdrawal'),
    ...telling(['dachang', 'zhabei-withdrawal']),
  },
  {
    id: 'sihang',
    day: oct(30),
    title: { 'zh-TW': '四行倉庫' },
    narration: [
      {
        'zh-TW':
          '國軍撤出閘北時，第 88 師留下一個營多的兵力守蘇州河北岸的四行倉庫，掩護大軍撤退，由謝晉元與營長楊瑞符帶領。報上稱他們「八百壯士」。',
      },
      {
        'zh-TW': '地圖上第 88 師的棋子，這幾天只代表這支守軍；藍色斜線的小圈是被日軍圍住的倉庫。',
      },
      {
        'zh-TW':
          '10 月 30 日夜，日軍大舉進攻。《申報》記，31 日凌晨二時十分守軍奉命撤出。美國總領事的電報說，約三百名生還者退到英軍的防線，放下武器。',
      },
    ],
    camera: cameraOf('sihang'),
    ...telling(['sihang']),
  },
  {
    id: 'suzhou-creek',
    day: nov(3),
    title: { 'zh-TW': '強渡蘇州河' },
    narration: [
      {
        'zh-TW':
          '照日軍的紀錄，重點放在北新涇一帶。第 3 師團 10 月 31 日開始渡蘇州河，左翼只渡過一部就受挫。',
      },
      {
        'zh-TW':
          '第 9 師團的右翼隊 11 月 1 日正午強渡，下午三時已有三個大隊過河；次日師團改讓左翼隊在右翼隊的掩護下過河。國軍從正面逆襲，又從南翔方向把兵力移到南岸，第 9 師團一度陷入苦戰。',
      },
      {
        'zh-TW':
          '11 月 3 日，九國公約簽字國的會議在布魯塞爾開幕。日本在 10 月 27 日已經決定拒絕出席，德國也拒絕出席。',
      },
    ],
    camera: cameraOf('suzhou-creek'),
    ...telling(['suzhou-creek', 'brussels']),
  },
  {
    id: 'hangzhou-bay',
    day: nov(5),
    title: { 'zh-TW': '杭州灣登陸' },
    narration: [
      {
        'zh-TW': '11 月 4 日夜，第 10 軍的船隊進入杭州灣的泊地。5 日拂曉，奇襲登陸。',
      },
      {
        'zh-TW':
          '第 6 師團帶著國崎支隊在金山衛城西側上岸，第 18 師團主力在金山衛城東側。第 6 師團長要國崎支隊上岸後占領金山衛城。',
      },
      {
        'zh-TW':
          '日軍的概史說，部隊排除抵抗、越過難走的地形向北，一口氣推到黃浦江一線。一篇二手研究引當時的記述說，登陸幾乎沒有遇到抵抗。',
      },
    ],
    camera: cameraOf('hangzhou-bay'),
    ...telling(['hangzhou-bay']),
  },
  {
    id: 'to-the-huangpu',
    day: nov(6),
    title: { 'zh-TW': '向黃浦江' },
    narration: [
      {
        'zh-TW':
          '第 18 師團主力 11 月 6 日到了亭林鎮附近。日軍的紀錄說，第 10 軍的先遣隊這一天正午前後已經到了黃浦江一線。',
      },
      {
        'zh-TW':
          '7 日，日本把上海派遣軍與第 10 軍合編為中支那方面軍，由松井石根指揮，作戰地域限在蘇州到嘉興一線以東。',
      },
      {
        'zh-TW':
          '8 日，第 6 師團主力到了松江西南的黃浦江左岸。同一天，日軍在松江以西切斷了滬杭鐵路。',
      },
    ],
    guess: {
      unitId: 'jp-18d',
      question: {
        'zh-TW':
          '第 18 師團（紅邊棋子「師」，番號 18）5 日在金山衛城東側上岸，往北走。隔天，11 月 6 日，它的主力到了哪個鎮附近？',
      },
      answerPlace: { 'zh-TW': '亭林鎮' },
      camera: { target: { lon: 121.4, lat: 30.84 }, distanceKm: 60 },
    },
    camera: cameraOf('songjiang'),
    ...telling(['songjiang', 'central-china-area-army']),
  },
  {
    id: 'withdrawal',
    day: nov(9),
    title: { 'zh-TW': '國軍撤離上海' },
    narration: [
      {
        'zh-TW':
          '杭州灣登陸的日軍逼近松江。美國總領事 9 日報告：蘇州河以南、上海西郊的國軍，在 8 日午夜前後開始有秩序地向西南撤退；軍事觀察家說，這是日軍從杭州灣直取松江逼出來的。',
      },
      {
        'zh-TW':
          '9 日拂曉，第 6 師團照第 10 軍的命令進攻松江以西的陣地；命令要它的主力進到松江的東北側。這時它得到的消息是：蘇州河南岸的國軍正在混亂中向西北退卻。',
      },
      {
        'zh-TW':
          '第 6 師團把松江交給國崎支隊，主力自行轉向青浦追擊，當夜在天馬山與佘山一帶擊破守軍。軍司令官得知後，命令它繼續向蘇州河追擊。國崎支隊 10 日占領松江。',
      },
      {
        'zh-TW':
          '上海這邊，日軍司令官 9 日得知第 3 師團當面的國軍正在退卻，下令追擊：第 3 師團主力追向龍華，第 9 師團追向高家灣以東，傍晚都到了指定的線。',
      },
    ],
    decision: {
      afterParagraphs: 2,
      prompt: {
        'zh-TW':
          '11 月 9 日，松江城外。你是第 6 師團長谷壽夫：軍的命令要你的主力進到松江東北側，你卻得到消息，上海的國軍正在向西北退走。怎麼辦？',
      },
      options: [
        {
          id: 'press-songjiang',
          label: { 'zh-TW': '照命令繼續打松江，進到松江東北側' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是第 10 軍司令官原來的部署：第 6 師團以一部占領平望鎮，主力進到松江東北側。',
          },
        },
        {
          id: 'pursue',
          label: { 'zh-TW': '把松江交給國崎支隊，主力轉向青浦追擊' },
          standing: 'taken',
          note: {
            'zh-TW':
              '日軍的兩份紀錄都用了「獨斷」兩個字：師團沒有等命令就這樣做了。軍司令官得知後，命令它繼續向蘇州河追擊。',
          },
        },
        {
          id: 'ask-first',
          label: { 'zh-TW': '先停下來，向軍司令部請示' },
          standing: 'unrecorded',
          note: {
            'zh-TW':
              '讀過的來源裡沒有人這樣提出（查的是日軍兩份作戰經過概要裡，記第 6 師團 11 月 8 日到 12 日的段落）。',
          },
        },
      ],
    },
    camera: { target: { lon: 121.3, lat: 31.1 }, distanceKm: 75 },
    ...telling(['withdrawal', 'songjiang']),
  },
  {
    id: 'end',
    day: nov(12),
    title: { 'zh-TW': '南市陷落' },
    narration: [
      {
        'zh-TW': '11 月 9 日，法國神父饒家駒等人奔走設立的南市難民區開放，幾天內湧進約二十五萬人。',
      },
      {
        'zh-TW':
          '10、11 兩日，日軍砲擊、轟炸南市。11 日，第 3 師團以步兵第 5 旅團主力與戰車隊掃蕩南市，美國總領事記日本海軍的部隊也從南市外灘上岸。他 12 日報告，過去二十四小時約有五千名守軍向法國人投降；日軍的概史則記，南市當時約有兩千名保安隊與潰兵。',
      },
      {
        'zh-TW':
          '日軍的戰史記，上海派遣軍 12 日開始全面追擊，肅清了上海及附近的國軍。日軍的概史記青浦在前一天被攻下；第 6 師團這一天進入安亭鎮，第 9 師團奉命向崑山以東追擊。',
      },
      {
        'zh-TW':
          '日方在 11 月 18 日公布：自 8 月 23 日起，日軍在上海地區死亡九千人、受傷兩萬九千人。國軍的傷亡，讀過的來源裡沒有找到可以核對的數字。',
      },
      {
        'zh-TW':
          '這一章到這裡為止。日軍沒有停在上海：第 9 師團自己寫的作戰經過，標題就是「從上海附近的戰鬥到攻略南京」。',
      },
    ],
    guess: {
      unitId: 'jp-6d',
      question: {
        'zh-TW':
          '第 6 師團（紅邊棋子「師」，番號 6）9 日夜裡在天馬山、佘山一帶，接著奉命向崑山方向追擊。11 月 12 日，它越過蘇州河，進了滬寧鐵路上的哪個鎮？',
      },
      answerPlace: { 'zh-TW': '安亭鎮' },
      camera: LAST_DAYS_VIEW,
    },
    camera: LAST_DAYS_VIEW,
    ...telling(['nantao'], ['jacar-9th-division']),
  },
];
