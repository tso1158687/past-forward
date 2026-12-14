import { StoryStop } from '../../../core/history/story';
import { NORMANDY_EVENTS } from './events';
import { jun } from './unit-positions';

/*
 * The guided story of the Normandy 1944 chapter. Every sentence is listed, with what it rests
 * on, in docs/research/normandy-story.md; change that document first. So is every question a
 * stop asks (`guess`): its answer is the unit's own stated position for that evening, never a
 * second copy. And so is every course of a `decision`, with what the sources say about it.
 *
 * The stop `prisoners` repeats the sentences of the event `prisoners-killed` and nothing else:
 * see "殺害戰俘的一個節點" in docs/research/normandy-events-verified.md before changing a word.
 */

const eventOf = (eventId: string) => {
  const event = NORMANDY_EVENTS.find((candidate) => candidate.id === eventId);
  if (!event) throw new Error(`Story refers to unknown event "${eventId}"`);
  return event;
};

/** The camera of an event, so that a stop about it looks where the event panel does. */
const cameraOf = (eventId: string) => {
  const { camera } = eventOf(eventId);
  if (!camera) throw new Error(`Event "${eventId}" has no camera`);
  return camera;
};

/** Utah, Pointe du Hoc and Omaha. */
const AMERICAN_BEACHES_VIEW = { target: { lon: -1.02, lat: 49.39 }, distanceKm: 60 };
/** Gold, Juno and Sword, with Caen behind them. */
const BRITISH_BEACHES_VIEW = { target: { lon: -0.45, lat: 49.29 }, distanceKm: 45 };
/** From Port-en-Bessin and Bayeux to the Canadians west of Caen. */
const BAYEUX_TO_CAEN_VIEW = { target: { lon: -0.6, lat: 49.26 }, distanceKm: 45 };
/** The Vire estuary: Isigny, Carentan and the ground between the two American beachheads. */
const VIRE_ESTUARY_VIEW = { target: { lon: -1.12, lat: 49.31 }, distanceKm: 40 };
/** Tilly, Caen and the bridgehead east of the Orne. */
const CAEN_FRONT_VIEW = { target: { lon: -0.45, lat: 49.17 }, distanceKm: 50 };
/** Carentan and the Utah beachhead north and west of it. */
const COTENTIN_BASE_VIEW = { target: { lon: -1.3, lat: 49.38 }, distanceKm: 50 };
/** Caumont, Villers-Bocage and the approaches to Saint-Lô. */
const CAUMONT_VIEW = { target: { lon: -0.85, lat: 49.12 }, distanceKm: 55 };
/** The neck of the Cotentin, from the Douve to the west coast. */
const PENINSULA_NECK_VIEW = { target: { lon: -1.6, lat: 49.42 }, distanceKm: 45 };
/** The artificial harbours and the road north to Cherbourg. */
const STORM_VIEW = { target: { lon: -1.05, lat: 49.45 }, distanceKm: 90 };
/** The Odon valley, from Fontenay to Hill 112. */
const ODON_VIEW = { target: { lon: -0.5, lat: 49.15 }, distanceKm: 30 };
/** Cherbourg with Cap Lévi to the east and Cap de la Hague to the west. */
const CHERBOURG_VIEW = { target: { lon: -1.68, lat: 49.66 }, distanceKm: 50 };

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

export const NORMANDY_STORY: readonly StoryStop[] = [
  {
    id: 'night-drop',
    day: jun(6),
    title: { 'zh-TW': '登陸前的一夜' },
    narration: [
      {
        'zh-TW':
          '登陸原訂在 6 月 5 日。月光與潮汐的條件，6 月第一週只有 5、6、7 日三天可用。4 日清晨，氣象官報告 5 日的天氣不容許空軍出動，艾森豪決定延後 24 小時；當晚他暫定 6 日，5 日清晨維持這個決定。',
      },
      {
        'zh-TW':
          '6 日午夜過後幾分鐘，英國第 6 空降師的突擊小組乘六架滑翔機越過法國海岸，十五分鐘內奪下貝努維爾與朗維爾的兩座橋。第 9 傘兵營攻進梅維爾砲台，4 時 45 分發出成功的信號。天亮時，迪沃河上的三座橋已經炸斷。',
      },
      {
        'zh-TW':
          '西邊，美國第 82、第 101 空降師的六個傘兵團、超過 13,000 人，在海灘登陸前五小時夜間跳傘。第 82 空降師的空降遠不理想，第 507 傘兵團散落很廣；第 505 傘兵團是降得最好的之一，它的第 3 營 4 時 30 分佔領聖梅爾埃格利斯。第 101 空降師的空降也不好，跳傘的 6,600 人，到這一天結束只集結起大約 2,500 人。',
      },
    ],
    ...telling(
      ['british-airborne', 'american-airborne'],
      ['pogue-supreme', 'stacey-victory', 'shaef-report'],
    ),
  },
  {
    id: 'american-beaches',
    day: jun(6),
    title: { 'zh-TW': '猶他與奧馬哈' },
    narration: [
      {
        'zh-TW':
          '美國第 4 步兵師在猶他海灘登陸，第一波預定 6 時 30 分上岸。登陸點比預定的位置偏南約 2,000 碼，岸上幾乎沒有抵抗。到這一天結束，超過 20,000 人與 1,700 輛車上了岸，全師傷亡 197 人。',
      },
      {
        'zh-TW':
          '6 時 30 分，美國第 5 軍在奧馬哈海灘登陸，第 1 步兵師領頭，右邊是從第 29 步兵師配屬來的第 116 團。德軍第 84 軍與第 7 軍團大半天都以為這裡的登陸被擋在水邊。到日終，第 5 軍只佔住濱海聖洛朗與科勒維爾之間一條最深不到 1.5 英里的窄帶。當天的傷亡，一本官方戰史記約 2,000 人，另一本依後來修正的報表記約 3,000 人。',
      },
      {
        'zh-TW':
          '兩處海灘之間的奧克角，遊騎兵第 2 營的三個連用繩索和梯子爬上崖頂，發現砲位是空的。約 9 時，兩名遊騎兵在內陸的一條小路上找到五門砲，把它們破壞。之後德軍連續反攻，遊騎兵被圍了兩天，到 8 日中午前才解圍，戰力只剩約 90 人。',
      },
    ],
    camera: AMERICAN_BEACHES_VIEW,
    ...telling(['utah-beach', 'omaha-beach', 'pointe-du-hoc']),
  },
  {
    id: 'british-beaches',
    day: jun(6),
    title: { 'zh-TW': '黃金、朱諾、寶劍' },
    narration: [
      {
        'zh-TW':
          '英國第 50 步兵師在黃金海灘登陸，中午過後不久全師都在岸上。阿羅芒什約 21 時肅清。當晚前鋒推進到沃舒爾奧爾，午夜前佔住奧爾河上的橋；巴約還沒有攻下。',
      },
      {
        'zh-TW':
          '加拿大第 3 步兵師在朱諾海灘登陸，H 時是第 7 旅 7 時 45 分、第 8 旅 7 時 55 分。庫爾瑟勒鎮到下午才攻下。入夜時，第 9 旅的前鋒到達維隆萊比松外圍；加拿大軍和東邊的英國第 3 步兵師之間，還隔著大約兩英里半。',
      },
      {
        'zh-TW':
          '英國第 3 步兵師約 7 時 30 分起在寶劍海灘上岸，9 時前佔領埃爾芒維爾。傍晚，這個師決定在比耶維爾與貝維爾過夜，離卡昂大約三英里。美國陸軍官方戰史記，德軍第 21 裝甲師到 16 時才能出擊，一個營打到克雷塞龍，一部到海岸，黃昏前停止攻擊。加拿大官方戰史記，德軍師長後來說有一群戰車到了利翁的海邊，己方的證據不支持這個說法。',
      },
    ],
    camera: BRITISH_BEACHES_VIEW,
    ...telling(['gold-beach', 'juno-beach', 'sword-beach']),
  },
  {
    id: 'first-evening',
    day: jun(6),
    title: { 'zh-TW': '兩個裝甲師等了一個白天' },
    narration: [
      {
        'zh-TW':
          '6 月 6 日 3 時 30 分到 4 時之間，海上登陸開始前兩個鐘頭，德軍西線總司令倫德斯特下令黨衛軍第 12 裝甲師立即向卡昂移動，裝甲教導師準備移動。美國陸軍官方戰史記他的理由：空降的規模這麼大，不會只是佯動，後面一定有海上登陸；不管這裡是主攻還是助攻，都要立刻用全部兵力打回去。',
      },
      {
        'zh-TW':
          '這兩個師不歸他指揮，是國防軍最高統帥部的預備隊。為了搶時間，他先下命令，再通知統帥部，請求核准。',
      },
      {
        'zh-TW':
          '統帥部沒有核准。約 7 時 30 分，約德爾通知倫德斯特：兩個師要等希特勒的命令才能投入，第 12 師停在利雪，裝甲教導師不動。美國陸軍官方戰史記，倫德斯特沒有爭辯，也沒有設法直接找希特勒。英國官方戰史的說法略有不同：10 時通知的是第 12 師可以移動、裝甲教導師不動，沒有統帥部的命令兩個師都不得投入。',
      },
      {
        'zh-TW':
          '美國陸軍官方戰史記，希特勒 16 時才放行；英國官方戰史記約 14 時 30 分。這時雲已經散了，盟軍的飛機攻擊路上一切會動的東西，兩個師要等天黑才能再走。',
      },
      {
        'zh-TW':
          '到 6 日入夜，從海上上岸的盟軍超過 13 萬人，加上空降部隊 2 萬 3 千餘人，一共 15 萬 6 千餘人。五處灘頭還沒有連成一片：猶他的灘頭沒有向南接到奧馬哈，奧馬哈一帶的縱深不超過 1.5 英里，英國第 3 師與加拿大第 3 師之間還有一個大缺口。',
      },
    ],
    decision: {
      afterParagraphs: 2,
      prompt: {
        'zh-TW':
          '6 月 6 日清晨。倫德斯特已經先下令黨衛軍第 12 裝甲師開動、裝甲教導師準備開動，再請國防軍最高統帥部核准。統帥部要怎麼回覆？',
      },
      options: [
        {
          id: 'approve',
          label: { 'zh-TW': '核准：兩個師照倫德斯特的命令行動' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是倫德斯特的做法：他在 3 時 30 分到 4 時之間先下了命令，再通知統帥部請求核准。美國陸軍官方戰史記，他要在登陸的頭幾個鐘頭就有裝甲部隊可以反擊，沒有時間討論各種可能。',
          },
        },
        {
          id: 'wait-for-hitler',
          label: { 'zh-TW': '不准：等希特勒的命令' },
          standing: 'taken',
          note: {
            'zh-TW':
              '約 7 時 30 分，約德爾通知倫德斯特：兩個師要等希特勒的命令才能投入。美國陸軍官方戰史記，希特勒 16 時才下令；英國官方戰史記約 14 時 30 分。',
          },
        },
        {
          id: 'keep-for-second-landing',
          label: { 'zh-TW': '兩個師留給別處，防備第二次登陸' },
          standing: 'unrecorded',
          note: {
            'zh-TW':
              '讀過的來源裡沒有人這樣提出。英國官方戰史記，這一天近 17 時統帥部傳給第 7 軍團的話正好相反：因為有再次登陸的危險，要在 6 日傍晚前消滅橋頭堡，一切可用的兵力都要調往卡爾瓦多斯的突破口。',
          },
        },
      ],
    },
    ...telling(['german-reserves', 'd-day-evening']),
  },
  {
    id: 'inland',
    day: jun(8),
    title: { 'zh-TW': '巴約、貝桑港與卡昂以西' },
    narration: [
      {
        'zh-TW': '6 月 7 日上午，英國第 50 步兵師第 56 旅的兩個營進入巴約，中午前肅清全城。',
      },
      {
        'zh-TW':
          '東邊，加拿大第 3 步兵師 7 日中午前到達皮托、布雷特維爾與諾雷，第 9 旅的前衛佔領比隆，隨後攻下奧蒂。黨衛軍第 12 裝甲師下午才到戰場，先頭由庫爾特·邁爾率領。比隆這一天的結局，兩本官方戰史說法不同：加拿大的一本記下午稍晚被德軍奪走、經反擊奪回，英國的一本記德軍戰車被擊退、日落後那裡成為雙方之間的無人地帶。8 日皮托一度失守，晚上 8 時 30 分的反擊把它奪回。',
      },
      {
        'zh-TW':
          '西邊，英國第 47 皇家海軍陸戰隊突擊隊 8 日 4 時攻下貝桑港，守軍指揮官帶約三百人投降。同一天，英軍在貝桑港附近第一次與向東進攻的美軍接觸；德軍仍守著德羅姆河西岸，想阻止兩個橋頭堡連在一起。',
      },
    ],
    camera: BAYEUX_TO_CAEN_VIEW,
    ...telling(['bayeux', 'canadians-12ss', 'port-en-bessin']),
  },
  {
    id: 'prisoners',
    day: jun(8),
    title: { 'zh-TW': '加拿大官方戰史記下的殺害戰俘' },
    narration: [
      {
        'zh-TW':
          '加拿大官方戰史記：6 月 7 日，一些已經投降的加拿大士兵被黨衛軍部隊殺害；日後對庫爾特·邁爾提出的控訴中，有一項載明 6 月 7 日在奧蒂與比隆一帶有 23 起殺害，這一項他獲判無罪。',
      },
      {
        'zh-TW':
          '同書記，6 月 8 日皇家溫尼伯步槍團的 256 名傷亡裡有 105 人死亡，其中包括許多被俘後遭殺害的人；調查人員後來的結論是，6 月 8 日約有 45 名加拿大士兵被殺害，主要是這個團的人。',
      },
      {
        'zh-TW':
          '同書記，邁爾 1945 年 12 月受加拿大軍事法庭審判，五項控訴中三項有罪，判處槍決，後由有覆核權的沃克斯將軍改為無期徒刑，1954 年 9 月獲釋。',
      },
    ],
    camera: cameraOf('prisoners-killed'),
    ...telling(['prisoners-killed']),
  },
  {
    id: 'link-up',
    day: jun(10),
    title: { 'zh-TW': '兩處美軍灘頭接上' },
    narration: [
      {
        'zh-TW':
          '艾森豪 6 月 7 日下令，優先把伊西尼與卡朗坦之間連起來。美國第 29 步兵師的第 175 團 8 日夜到 9 日凌晨進入伊西尼；特雷維耶爾在 9 日夜到 10 日上午拿下。9 日傍晚，德軍第 352 步兵師奉令向南撤到埃勒河一線。',
      },
      {
        'zh-TW':
          '10 日清晨 6 時前，第 327 滑翔機步兵團的三個營都渡過杜沃河。這一天，從猶他來的部隊與從奧馬哈來的部隊第一次接觸。地點與時刻兩本書不同：一本寫正午後在歐維爾，另一本寫 15 時在卡茨附近。連結還很薄。',
      },
    ],
    camera: VIRE_ESTUARY_VIEW,
    ...telling(['isigny-trevieres', 'beachheads-join']),
  },
  {
    id: 'caen-front',
    day: jun(12),
    title: { 'zh-TW': '蒂伊、布雷維爾與一次空襲' },
    narration: [
      {
        'zh-TW':
          '6 月 9 日傍晚，英軍攻下蒂伊對岸的聖皮埃爾村，德軍裝甲教導師的先頭這時開始投入戰鬥。10 日英國第 7 裝甲師進攻；11 日一個旅攻進鎮中心，天黑時德軍仍佔著鎮的主要部分。英國官方戰史記，到 19 日第 50 步兵師把德軍趕出蒂伊。',
      },
      {
        'zh-TW':
          '10 日，西線裝甲集群司令蓋爾打算在卡昂正北發動一次有限目標的攻擊，因為裝甲教導師已經嚴重削弱而取消。當天傍晚，他設在蒂里阿爾庫爾附近的司令部遭盟軍飛機攻擊，參謀長等 17 名軍官死亡，防區交回黨衛軍第 1 裝甲軍與第 7 軍團。',
      },
      {
        'zh-TW':
          '奧恩河東岸，英軍 11 日清晨攻布雷維爾失敗，傷亡約兩百人。12 日 22 時，第 12 傘兵營與戰車再攻，午夜前拿下全村。',
      },
    ],
    camera: CAEN_FRONT_VIEW,
    ...telling(['tilly', 'panzer-group-west-bombed', 'breville']),
  },
  {
    id: 'carentan',
    day: jun(14),
    title: { 'zh-TW': '卡朗坦' },
    narration: [
      {
        'zh-TW':
          '美國第 101 空降師的第 502 傘兵團 6 月 10 至 11 日在卡朗坦的堤道上作戰。守城的德軍第 6 傘兵團在海特帶領下 11 日傍晚撤出，在西南建立防線；海特戰後的手稿寫，撤出時沒有遭到美軍干擾。12 日早晨，美軍從西南與東北兩面進城會合，城裡只剩德軍散兵。',
      },
      {
        'zh-TW':
          '13 日清晨，黨衛軍第 17 裝甲擲彈兵師反攻，打到離卡朗坦邊緣 500 碼。10 時 30 分，美國第 2 裝甲師的一部趕到；下午第 101 空降師恢復主動，把德軍擊退。',
      },
      {
        'zh-TW':
          '猶他灘頭的北面，美軍 9 日攻下阿澤維爾，12 日佔領被放棄的克里斯貝克砲台，14 日拿下基內維爾。西面，第 82 空降師 9 日發起強渡拉菲耶爾堤道的攻擊；接著進攻的第 90 步兵師 10 日被德軍第 91 師擋住，13 日師長與兩名團長被撤換。',
      },
    ],
    camera: COTENTIN_BASE_VIEW,
    ...telling(['carentan', 'carentan-counterattack', 'azeville-quineville', 'la-fiere']),
  },
  {
    id: 'caumont',
    day: jun(14),
    title: { 'zh-TW': '科蒙的缺口與維萊博卡日' },
    narration: [
      {
        'zh-TW':
          '6 月 10、11 日，德軍防線在貝里尼與朗格雷之間有一個寬逾十英里的缺口。美國第 1 步兵師 12 日出擊，巡邏隊當晚進入科蒙，13 日清晨把它清完。旁邊的第 2 步兵師攻 192 高地，被擋在埃勒河。',
      },
      {
        'zh-TW':
          '13 日清晨，英國第 7 裝甲師的第 22 裝甲旅轉向維萊博卡日。進鎮沒有遇到困難，穿過鎮的車隊卻被路旁樹林裡的虎式戰車擊毀。英軍什麼時候、怎麼退出，三本官方戰史說法不同；英國的一本記，師長決定放棄鎮內的戰鬥，14 日夜收回突出的部隊。',
      },
      {
        'zh-TW':
          '13 日結束時，布萊德雷下令停止美國第 5 軍向聖洛的攻勢，原因之一是卡朗坦與伊西尼之間兩個軍的連結還很薄。到 18 日，聖洛前面的攻勢全部停下，各部佔的位置守了接下來兩週。',
      },
    ],
    camera: CAUMONT_VIEW,
    ...telling(['caumont', 'villers-bocage', 'st-lo-halted']),
  },
  {
    id: 'peninsula-cut',
    day: jun(18),
    title: { 'zh-TW': '切斷科唐坦半島' },
    narration: [
      {
        'zh-TW':
          '布萊德雷 6 月 9 日指示：先切斷科唐坦半島，再攻瑟堡。16 日，美國第 82 空降師與第 9 步兵師到達杜沃河，佔領聖索沃勒維孔特，天黑前在對岸建立橋頭堡。',
      },
      {
        'zh-TW':
          '德軍這一邊，美國陸軍官方戰史記，隆美爾 14 日就料到半島可能被切斷，決定第 709、第 243 兩個師足夠守瑟堡，第 77 師要調去擋美軍向西的推進。第 7 軍團據此下令：半島一旦被切斷，這兩個師與第 91 師的殘部退守瑟堡。第 84 軍把半島上的部隊分成兩群，施利本戰鬥群負責守瑟堡。16 日上午，第 84 軍軍長法姆巴赫打電話給軍團：預定的兵力分割必須立刻執行。',
      },
      {
        'zh-TW':
          '法姆巴赫報告後十五分鐘，B 集團軍群通知第 7 軍團：希特勒禁止施利本戰鬥群撤往瑟堡。美國陸軍官方戰史記，這表示第 77 師抽不出來。17 日，希特勒在蘇瓦松附近的馬日瓦勒會見倫德斯特與隆美爾；這一天他的新命令仍然不准第 77 師南移，要隆美爾盡可能久地守住瑟堡，施利本只能在壓力下後撤。德國海軍作戰日誌的英譯本卻記，元首命令西面戰線向北與向南撤開。英國官方戰史寫沒有任何撤退許可，加拿大官方戰史寫會議沒有結論；幾種說法並列。',
      },
      {
        'zh-TW':
          '《Utah Beach to Cherbourg》記，17 日 22 時美國第 9 步兵師切斷通往巴訥維爾的公路，那是半島最後一條主要出口，18 日清晨到達巴訥維爾；切斷的日子各書寫法不同，從 17 日到 18 日都有。德軍第 77 師的部隊 17 日夜到 18 日早晨試圖南撤，逃路被擋住，師長施特格曼被美軍戰鬥轟炸機擊中身亡。19 日，接手的巴赫雷爾上校帶約 1,400 人向南通過。',
      },
      {
        'zh-TW':
          '同一天在東邊，英軍突擊隊攻下杜夫爾的兩處雷達站，俘虜 6 名軍官與 214 名其他官兵。這個據點從 6 月 6 日守到 17 日。',
      },
    ],
    camera: PENINSULA_NECK_VIEW,
    guess: {
      unitId: 'de-77',
      question: {
        'zh-TW':
          '美軍正要切斷半島。德軍第 77 師（番號 77 的棋子）奉令南撤；6 月 18 日黎明前，它的一部在哪個村子撞上美軍的陣地？',
      },
      answerPlace: { 'zh-TW': '聖雅克德內烏' },
      camera: { target: { lon: -1.45, lat: 49.42 }, distanceKm: 60 },
    },
    decision: {
      afterParagraphs: 2,
      prompt: {
        'zh-TW':
          '6 月 16 日上午。美軍快要打到西海岸，第 84 軍要求立刻照計畫把半島上的部隊分成兩群。希特勒要下什麼命令？',
      },
      options: [
        {
          id: 'split',
          label: { 'zh-TW': '照計畫分開：第 77 師南移，其餘退守瑟堡' },
          standing: 'urged',
          note: {
            'zh-TW':
              '這是隆美爾 14 日的決定與第 7 軍團據此下的命令；16 日上午第 84 軍軍長法姆巴赫要求立刻執行。希特勒的禁令到了以後，法姆巴赫仍想把整個第 77 師移到聖索沃勒維孔特附近，被軍團以元首的命令為由禁止。',
          },
        },
        {
          id: 'stand-fast',
          label: { 'zh-TW': '不准後撤：施利本的部隊守在原地' },
          standing: 'taken',
          note: {
            'zh-TW':
              '16 日，B 集團軍群轉告：希特勒禁止施利本戰鬥群撤往瑟堡。17 日上午他的新命令是：盡可能久地守住瑟堡，施利本只能在壓力下後撤；仍然不准第 77 師南移。',
          },
        },
        {
          id: 'give-up-cherbourg',
          label: { 'zh-TW': '全部南撤：放棄瑟堡，保住半島上的部隊' },
          standing: 'unrecorded',
          note: {
            'zh-TW':
              '讀過的來源裡沒有人這樣提出。美國陸軍官方戰史記，17 日兩位元帥在馬日瓦勒建議的是局部後撤以縮短戰線；對瑟堡，他們預言它會失守，要求以後的計畫照這個前提來訂。',
          },
        },
      ],
    },
    ...telling(['st-sauveur', 'peninsula-cut', 'margival-orders', 'douvres-radar']),
  },
  {
    id: 'storm',
    day: jun(22),
    title: { 'zh-TW': '暴風' },
    narration: [
      {
        'zh-TW':
          '6 月 19 日，一場暴風襲擊英吉利海峽的登陸區，到 22 日才減弱。奧馬哈外的美方人工港全毀，不再重建；阿羅芒什的英方人工港受損較輕，修復後繼續使用。約 800 艘船艇擱淺。卸載停了多久，各書說法不同，從將近 48 小時到三天半都有。',
      },
      {
        'zh-TW':
          '暴風這幾天，美國第 4 步兵師繼續向北：19 日傍晚進入德軍已經放棄的蒙特堡，20 日發現瓦洛涅也沒有德軍。施利本 19 日決定脫離接觸，退進瑟堡外圍離港 4 至 6 英里的半圓防線。21 日夜，柯林斯向他送出最後通牒，22 日 9 時到期。',
      },
    ],
    camera: STORM_VIEW,
    ...telling(['channel-storm', 'montebourg-valognes']),
  },
  {
    id: 'epsom',
    day: jun(28),
    title: { 'zh-TW': '埃普索姆' },
    narration: [
      {
        'zh-TW':
          '6 月 25 日，英國第 30 軍先攻，目的是保護第 8 軍的右翼。第 49 步兵師在濃霧中進攻，上午攻下下豐特奈；勞雷到 27 日午後才攻下。',
      },
      {
        'zh-TW':
          '26 日清晨，英國第 8 軍發動埃普索姆作戰。第 15 蘇格蘭師 7 時 30 分出發，要奪取南面 5 英里的奧東河橋；當天攻下舍，沒有到達奧東河。27 日，一個營奪得圖爾莫維爾附近一座完好的橋，第 11 裝甲師的戰車隨後過河。',
      },
      {
        'zh-TW':
          '28 日，第 29 裝甲旅從巴龍一帶攻 112 高地，上午沒有結果；中午過後，第 11 裝甲師奉令守住橋頭堡，不向奧恩河前進。奧東河北面的穆昂被英軍佔領後，德軍第 21 裝甲師的戰車強力反擊，把它奪回。',
      },
    ],
    camera: ODON_VIEW,
    guess: {
      unitId: 'de-21pz',
      question: {
        'zh-TW':
          '埃普索姆作戰的第三天。6 月 28 日，德軍第 21 裝甲師（番號 21 的棋子）的戰車在奧東河北面反擊，奪回了哪個村子？',
      },
      answerPlace: { 'zh-TW': '穆昂' },
      camera: { target: { lon: -0.42, lat: 49.2 }, distanceKm: 50 },
    },
    ...telling(['fontenay-rauray', 'epsom']),
  },
  {
    id: 'cherbourg',
    day: jun(29),
    title: { 'zh-TW': '瑟堡' },
    narration: [
      {
        'zh-TW':
          '6 月 22 日上午，最後通牒到期，沒有回音。轟炸從 12 時 40 分開始，地面部隊 14 時出擊。當天沒有任何地方真正突破，主防線到 24 日才被突破。25 日下午，盟軍艦隊靠近砲擊；這一天美軍攻魯勒堡，上層約 22 時攻下。',
      },
      {
        'zh-TW':
          '26 日午後，美軍到達奧克特維爾外緣的地下掩蔽所，約 800 人投降，包括施利本與海軍的亨內克。美軍要施利本下令全面投降，他拒絕，說通訊太差。27 日上午兵工廠投降；最後的港口堡壘 29 日投降。港池全被沉船堵住，第一批貨物要到 7 月 16 日才上岸。',
      },
      {
        'zh-TW':
          '半島的兩個角落還在抵抗。東北的萊維角，最後的據點 26 至 27 日被攻下，那裡的指揮官 27 日午夜前帶 990 人投降。西北的阿格角，美國第 9 步兵師 29 日上午起進攻，30 日突破最後一道有組織的防線；7 月 1 日岬上的抵抗停止，被俘超過 6,000 人。',
      },
    ],
    camera: CHERBOURG_VIEW,
    ...telling(['cherbourg-assault', 'cherbourg-surrender', 'cap-de-la-hague']),
  },
  {
    id: 'end-of-june',
    day: jun(30),
    title: { 'zh-TW': '六月的最後一天' },
    narration: [
      {
        'zh-TW':
          '6 月 28 日，德軍第 7 軍團司令多爾曼死於心臟病發，黨衛軍第 2 裝甲軍司令豪塞爾接替他。29 日，倫德斯特與隆美爾到貝希特斯加登見希特勒，希特勒重申固守。',
      },
      {
        'zh-TW':
          '29 日下午，黨衛軍第 2 裝甲軍反擊奧東河的橋頭堡，天黑前大致耗盡；加拿大官方戰史記，它把橋頭堡縮小了一些。鄧普西把第 11 裝甲師的裝甲部隊撤回突出部，天黑後第 29 裝甲旅離開 112 高地。',
      },
      {
        'zh-TW':
          '30 日，西線裝甲集群司令蓋爾與豪塞爾建議撤出卡昂一帶，退到艦砲射程外較短的防線；美國陸軍官方戰史記，B 集團軍群約在 30 日午夜批准開始撤出。7 月 1 日倫德斯特附議，並請求自由行動；希特勒決定就地死守。',
      },
      {
        'zh-TW':
          '英國官方戰史記，到 6 月 30 日，盟軍上岸 850,279 人、車輛 148,803 輛、物資 570,505 噸。傷亡表上，英國與加拿大 24,698 人，美軍 37,034 人；德軍到 6 月 18 日約 26,000 人陣亡、負傷或失蹤。戰前的預測曾設想，7 月 1 日的佔領區可以到利雪、阿朗松、雷恩與聖馬洛；實際不到那個範圍的五分之一。瑟堡預計在登陸後第 15 日攻下，實際是第 21 日。',
      },
    ],
    ...telling(['german-command-crisis', 'epsom-counterattack', 'end-of-june']),
  },
];
