import { StoryStop } from '../../../core/history/story';
import { FRANCE_EVENTS } from './events';
import { june, may } from './unit-positions';

/*
 * The guided story of the France 1940 chapter. Every sentence is listed, with what it rests on,
 * in docs/research/france-story.md; change that document first. So is every question a stop asks
 * (`guess`): its answer is the unit's own stated position for that evening, never a second copy.
 */

/** The camera of an event, so that a stop about it looks where the event panel does. */
const cameraOf = (eventId: string) => {
  const event = FRANCE_EVENTS.find((candidate) => candidate.id === eventId);
  if (!event) throw new Error(`Story refers to unknown event "${eventId}"`);
  return event.camera;
};

export const FRANCE_STORY: readonly StoryStop[] = [
  {
    id: 'chapter',
    day: may(10),
    title: { 'zh-TW': '這一章' },
    narration: [
      {
        'zh-TW':
          '1940 年 5 月 10 日清晨，德軍在西線發動進攻。第十一天，它的戰車到了英吉利海峽的海邊，把盟軍切成兩半。',
      },
      {
        'zh-TW':
          '這一章看的是到 6 月 4 日為止的 26 天：德軍怎麼走到海邊，在敦克爾克前面停下來的那幾天發生了什麼，被圍的軍隊又怎麼離開。',
      },
      {
        'zh-TW':
          '藍色的棋子是德軍，「甲」是摩托化軍，「步」是集團軍；盟軍的棋子寫的是國別：法、英、比、荷。畫面上的每一天，都是那天晚上的情況。',
      },
      {
        'zh-TW':
          '這場戰役沒有找到逐日的德軍圖集：外圈是虛線的棋子，位置是推算的；淡藍色與紅色斜線的範圍是估計。',
      },
      {
        'zh-TW': '途中有四處會請你先猜再看，也可以跳過。',
      },
    ],
    eventIds: [],
    sourceIds: ['ellis', 'usma-atlas'],
  },
  {
    id: 'deployment',
    day: may(10),
    title: { 'zh-TW': '雙方的部署' },
    narration: [
      {
        'zh-TW':
          '德軍分成三個集團軍群。北邊的 B 集團軍群面對荷蘭與比利時北部，有 28 個師，其中 3 個裝甲師。中間的 A 集團軍群面對盧森堡與阿登，有 44 個師，其中 7 個裝甲師。南邊的 C 集團軍群面對馬其諾防線，17 個師，沒有裝甲師。',
      },
      {
        'zh-TW':
          '盟軍的計畫是，德軍一進攻就北上進入比利時，守一條從色當沿默茲河到那慕爾、經讓布盧缺口到瓦夫爾、再沿代爾河到魯汶與安特衛普的防線。最左翼的法第 7 集團軍要趕到斯海爾德河口。',
      },
      {
        'zh-TW':
          'A 集團軍群的 7 個裝甲師，對面是守默茲河的法第 9 與第 2 集團軍；在色當承擔正面的，是幾乎沒有正規軍官的後備師。',
      },
      {
        'zh-TW': '這 7 個裝甲師要先穿過阿登，再渡過默茲河。要花幾天？',
      },
    ],
    eventIds: [],
    sourceIds: ['ellis'],
  },
  {
    id: 'invasion',
    day: may(10),
    title: { 'zh-TW': '5 月 10 日清晨' },
    narration: [
      {
        'zh-TW':
          '5 月 10 日清晨，德軍越過荷蘭、比利時與盧森堡的邊界。空降部隊同時降落在荷蘭境內，也降落在比利時艾伯特運河的橋樑後方與埃本埃美爾要塞的頂上。',
      },
      {
        'zh-TW':
          '盟軍照計畫北上。英軍的先頭當天傍晚到達代爾河；總司令戈特的指揮所設在法國北部的瓦阿尼。',
      },
      {
        'zh-TW':
          '在最南邊，古德里安的先頭上午已到巴斯托涅附近。哈爾德在日記裡記下：比利時境內還沒有看到部隊調動。',
      },
      {
        'zh-TW': '盟軍趕往的防線前面，還有比軍守的艾伯特運河。它能擋幾天？',
      },
    ],
    eventIds: ['invasion'],
    sourceIds: ['halder', 'ellis', 'doorman', 'belgium-account'],
  },
  {
    id: 'albert-canal',
    day: may(11),
    title: { 'zh-TW': '艾伯特運河' },
    narration: [
      {
        'zh-TW':
          '艾伯特運河是比軍的第一道防線。德軍奪下維爾德韋澤爾與弗羅恩霍芬兩座完好的橋，11 日埃本埃美爾要塞陷落，比軍當晚決定退到安特衛普到那慕爾的主陣地。',
      },
      {
        'zh-TW': '德軍的裝甲師在 10 日夜裡從馬斯垂克架橋過河，往比利時的平原推進。',
      },
    ],
    camera: cameraOf('eben-emael'),
    eventIds: ['eben-emael'],
    sourceIds: ['belgium-account', 'ellis', 'halder', 'doorman'],
  },
  {
    id: 'hannut',
    day: may(12),
    title: { 'zh-TW': '平原上的坦克戰' },
    narration: [
      {
        'zh-TW':
          '5 月 12 日，德軍第 6 集團軍在阿尼與法軍的戰車交火。法軍的騎兵軍邊打邊退，退到第 1 集團軍的步兵守的主陣地；第 1 集團軍這一天已到達瓦夫爾、讓布盧到那慕爾一線。',
      },
      {
        'zh-TW':
          '同一天傍晚，南邊的德軍已經穿過阿登，第 7 裝甲師到達迪南。隔天清晨哈爾德記下，克萊斯特集群已經聚集在色當附近。',
      },
      {
        'zh-TW': '默茲河是盟軍防線的一段。對岸的守軍擋得住嗎？',
      },
    ],
    guess: {
      unitId: 'xv-motorized-corps',
      question: {
        'zh-TW':
          '南邊還有一路德軍正在穿過阿登。5 月 12 日傍晚，霍特的第 15 摩托化軍（藍色棋子「甲」，番號 15）最前面的師到了哪裡？',
      },
      answerPlace: { 'zh-TW': '迪南' },
      camera: { target: { lon: 5.45, lat: 50.3 }, distanceKm: 430 },
    },
    camera: cameraOf('hannut'),
    eventIds: ['hannut'],
    sourceIds: ['halder', 'ellis', 'belgium-account', 'wiki-hannut'],
  },
  {
    id: 'meuse',
    day: may(13),
    title: { 'zh-TW': '渡過默茲河' },
    narration: [
      {
        'zh-TW':
          '5 月 13 日，德軍在三處渡過默茲河。霍特的第 15 摩托化軍在迪南一帶過河，比利時的官方報告記它早上 7 時在烏鎮進攻；萊因哈特的第 41 摩托化軍在蒙泰梅過河。',
      },
      {
        'zh-TW':
          '最重的一擊在色當。德軍用大規模空襲代替砲兵轟炸，古德里安的第 19 摩托化軍午後強渡，傍晚拿下色當。',
      },
      {
        'zh-TW':
          '哈爾德當晚記下，三個軍都已經到了西岸。同一天晚上，北邊的荷蘭野戰軍正在退往「荷蘭要塞」。',
      },
    ],
    camera: { target: { lon: 4.85, lat: 49.98 }, distanceKm: 260 },
    eventIds: ['dinant', 'sedan', 'montherme'],
    sourceIds: [
      'halder',
      'ellis',
      'belgium-account',
      'usma-atlas',
      'wiki-dinant',
      'wiki-sedan',
      'warhistory-meuse',
    ],
  },
  {
    id: 'holland',
    day: may(14),
    title: { 'zh-TW': '荷蘭投降' },
    narration: [
      {
        'zh-TW':
          '在北邊，荷軍的防線 12 日傍晚在格雷伯山被突破，13 日晚野戰軍退往「荷蘭要塞」。14 日下午德機轟炸鹿特丹市中心，荷軍總司令溫克爾曼決定停止抵抗，只有澤蘭省除外。這是開戰的第五天。',
      },
      {
        'zh-TW':
          '趕到荷蘭南部的法第 7 集團軍，先頭到了蒂爾堡一線又退回布雷達；幾天後，這個集團軍除兩個師之外都調往南邊。',
      },
      {
        'zh-TW': '回到默茲河：德軍過了河，前面還有誰擋著？',
      },
    ],
    camera: cameraOf('dutch-capitulation'),
    eventIds: ['dutch-capitulation'],
    sourceIds: ['doorman', 'ellis', 'halder', 'war-over-holland'],
  },
  {
    id: 'breakthrough',
    day: may(17),
    title: { 'zh-TW': '突破之後的遲疑' },
    narration: [
      {
        'zh-TW':
          '5 月 15 日，法第 9 集團軍的防線瓦解：法軍第 1 集團軍群的司令向上報告，這個集團軍整個正面都被壓了回來；16 日清晨，德軍第 6 裝甲師已到蒙科爾內。北邊的盟軍只好放棄代爾河，奉命退往斯海爾德河。',
      },
      {
        'zh-TW':
          '德軍的高層反而緊張起來。16 日倫德施泰特下令，未經他許可不得越過桑布爾河與瓦茲河。17 日希特勒到他的司令部，要先顧好南翼；哈爾德在日記裡寫，元首非常緊張，被自己的成功嚇到了。',
      },
      {
        'zh-TW':
          '18 日裝甲部隊恢復西進。這幾天戴高樂的裝甲部隊從南面向蒙科爾內一帶反擊，沒有擋住德軍。',
      },
    ],
    camera: cameraOf('first-halt'),
    eventIds: ['montherme', 'first-halt'],
    sourceIds: ['halder', 'ellis', 'warhistory-meuse', 'usma-atlas', 'wiki-montcornet'],
  },
  {
    id: 'channel',
    day: may(20),
    title: { 'zh-TW': '到達海峽' },
    narration: [
      {
        'zh-TW':
          '5 月 18 日德軍到達康布雷，第 1 裝甲師的先頭傍晚占領佩羅訥。20 日第 1 裝甲師攻下亞眠，第 2 裝甲師當晚占領阿布維爾，到了索姆河口的海邊。',
      },
      {
        'zh-TW':
          '從色當渡河算起只有七天。北邊的英國遠征軍、法第 1 集團軍與比利時軍，和南邊的法軍主力被切開了。下一站起，地圖上的紅色斜線就是被切斷在北邊的盟軍。',
      },
      {
        'zh-TW': '被切斷的一方會不會反擊？',
      },
    ],
    guess: {
      unitId: 'xix-motorized-corps',
      question: {
        'zh-TW':
          '18 日裝甲部隊恢復西進。到 5 月 20 日晚上，古德里安的第 19 摩托化軍（藍色棋子「甲」，番號 19）最前面的師到了哪裡？',
      },
      answerPlace: { 'zh-TW': '阿布維爾' },
      camera: { target: { lon: 3.3, lat: 50.0 }, distanceKm: 560 },
    },
    camera: cameraOf('channel'),
    eventIds: ['channel'],
    sourceIds: ['ellis', 'halder'],
  },
  {
    id: 'arras',
    day: may(21),
    title: { 'zh-TW': '阿拉斯的反擊' },
    narration: [
      {
        'zh-TW':
          '5 月 21 日，英軍從阿拉斯向南反擊。投入的只有 74 輛戰車和兩個步兵營，一度打亂德軍第 7 裝甲師與黨衛軍骷髏師，傍晚撤回。',
      },
      {
        'zh-TW':
          '這次反擊規模不大，卻讓倫德施泰特決定先解決阿拉斯，再讓裝甲部隊轉向北邊的海峽港口。',
      },
    ],
    camera: cameraOf('arras'),
    eventIds: ['arras'],
    sourceIds: ['ellis'],
  },
  {
    id: 'halt-order',
    day: may(24),
    title: { 'zh-TW': '停在運河線前' },
    narration: [
      {
        'zh-TW':
          '德軍的裝甲師沿海岸北上，22 日攻進布洛涅，23 日晚已到加來與格拉沃利訥前。從格拉沃利訥到敦克爾克，直線不到 20 公里。',
      },
      {
        'zh-TW':
          '就在這時，倫德施泰特決定讓裝甲部隊停下來收攏，24 日希特勒到他的司令部表示同意。哈爾德在日記裡寫：前面沒有敵人的左翼，被元首的直接命令攔死在原地。',
      },
      {
        'zh-TW': '停止令到 26 日下午才解除。這兩天多的時間裡，布洛涅與加來相繼陷落。',
      },
      {
        'zh-TW': '被圍在北邊的軍隊，還走得掉嗎？',
      },
    ],
    guess: {
      unitId: 'xix-motorized-corps',
      question: {
        'zh-TW':
          '裝甲部隊轉向北邊的海峽港口。5 月 24 日晚上，古德里安的第 19 摩托化軍（藍色棋子「甲」，番號 19）最前面的師到了哪裡？',
      },
      answerPlace: { 'zh-TW': '格拉沃利訥' },
      camera: { target: { lon: 2.3, lat: 50.55 }, distanceKm: 400 },
    },
    camera: cameraOf('halt-order'),
    eventIds: ['halt-order', 'channel-ports'],
    sourceIds: ['ellis', 'halder'],
  },
  {
    id: 'dynamo',
    day: may(26),
    title: { 'zh-TW': '發電機行動' },
    narration: [
      {
        'zh-TW':
          '5 月 26 日傍晚，英國海軍部下令開始發電機行動，從敦克爾克把軍隊撤回英國。倫敦當時估計德軍只擋得住兩天左右，大約能救出 45,000 人。',
      },
      {
        'zh-TW': '第一個整天，27 日，只有 7,669 人在英國上岸。',
      },
    ],
    camera: cameraOf('dynamo-begins'),
    eventIds: ['dynamo-begins'],
    sourceIds: ['ellis', 'ramsay'],
  },
  {
    id: 'belgium',
    day: may(28),
    title: { 'zh-TW': '比利時停火' },
    narration: [
      {
        'zh-TW':
          '比軍在利斯河苦戰了幾天，27 日防線多處被突破，國王利奧波德三世傍晚派軍使求停火。28 日凌晨 4 時比軍停火；地圖上盟軍東邊的一大塊就此消失。',
      },
      {
        'zh-TW':
          '英軍與法軍沿著一條走廊退向海邊。法第 1 集團軍有大半來不及跟上，留在里爾一帶，幾乎被德軍包圍。',
      },
      {
        'zh-TW':
          '撤走的人一天比一天多：28 日有 17,804 人在英國上岸，29 日 47,310 人，31 日 68,014 人，是整個行動裡最多的一天。',
      },
      {
        'zh-TW': '德軍還要幾天才進得了敦克爾克？',
      },
    ],
    guess: {
      unitId: 'bef',
      question: {
        'zh-TW':
          '英國遠征軍的總司令部（棋子「英」）這時在里爾附近的普雷梅克。5 月 28 日下午，它搬到了哪裡？',
      },
      answerPlace: { 'zh-TW': '拉帕訥' },
      camera: { target: { lon: 2.85, lat: 50.8 }, distanceKm: 330 },
    },
    camera: { target: { lon: 2.95, lat: 50.9 }, distanceKm: 210 },
    eventIds: ['belgian-capitulation', 'lille-pocket'],
    sourceIds: ['belgium-account', 'ellis', 'halder', 'wiki-lille'],
  },
  {
    id: 'end',
    day: june(4),
    title: { 'zh-TW': '敦克爾克陷落' },
    narration: [
      {
        'zh-TW':
          '6 月 2 日夜裡到 3 日凌晨，最後的英軍上船。4 日凌晨最後一批船離開，上午 9 時留下的法軍投降，估計約 40,000 人。',
      },
      {
        'zh-TW':
          '依英國官方戰史，發電機行動共撤出 338,226 人，是行動開始時倫敦估計的 45,000 人的七倍多；行動開始之前，還先撤出了 27,936 人。',
      },
      {
        'zh-TW':
          '德軍的幾個集團軍這時已經調往南邊。6 月 5 日，德軍向南的攻勢開始，那是這一章以外的事了。',
      },
    ],
    camera: cameraOf('dunkirk-falls'),
    eventIds: ['dunkirk-falls'],
    sourceIds: ['ellis', 'halder', 'ramsay'],
  },
];
