import { StoryStop } from '../../../core/history/story';
import { VYAZMA_EVENTS } from './events';
import { oct, sept } from './unit-positions';

/*
 * The guided story of the Vyazma–Bryansk chapter. Every sentence is listed, with what it rests
 * on, in docs/research/vyazma-story.md; change that document first. So is every question a stop
 * asks (`guess`): its answer is the unit's own stated position for that evening, never a second
 * copy. And so is every course of the `decision`, with what the sources say about it.
 */

/** The camera of an event, so that a stop about it looks where the event panel does. */
const cameraOf = (eventId: string) => {
  const event = VYAZMA_EVENTS.find((candidate) => candidate.id === eventId);
  if (!event) throw new Error(`Story refers to unknown event "${eventId}"`);
  return event.camera;
};

export const VYAZMA_STORY: readonly StoryStop[] = [
  {
    id: 'chapter',
    day: sept(30),
    title: { 'zh-TW': '這一章' },
    narration: [
      {
        'zh-TW':
          '1941 年 9 月 30 日，德軍中央集團軍群最南邊的裝甲集群先動手；10 月 2 日，集團軍群的主力也向莫斯科進攻，行動的代號是「颱風」。不到一星期，它在維亞濟馬以西圍住六個蘇軍集團軍，又把幾乎整個布良斯克方面軍逼進布良斯克西南與東北的包圍圈。',
      },
      {
        'zh-TW':
          '這一章看的是到 10 月 16 日為止的 17 天：兩個包圍圈怎麼合攏，德軍怎麼逼近莫斯科以西的莫扎伊斯克防線，以及莫斯科在 10 月 15 日開始疏散。',
      },
      {
        'zh-TW':
          '藍色的棋子是德軍，「甲」是摩托化軍，「步」是集團軍。這一章沒有畫蘇軍的棋子：讀過的來源裡沒有它們逐日的位置。蘇軍出現在紅色斜線的區塊（圖集畫成一圈的被圍部隊）與各個事件裡。',
      },
      {
        'zh-TW':
          '德軍圖集在這 17 天裡只有 9 個晚上有圖。外圈是虛線的棋子，位置是前後兩張圖之間推算的，或是圖上讀不準、只能算約略的；沒有圖的晚上，藍色虛線停在前一張圖。淡藍色是德軍最前面的部隊到過的範圍，不代表全部被佔領。',
      },
      {
        'zh-TW': '途中有幾處會請你先猜或先選再看，都可以跳過。',
      },
    ],
    eventIds: [],
    sourceIds: ['ziemke', 'okh-atlas'],
  },
  {
    id: 'deployment',
    day: sept(30),
    title: { 'zh-TW': '莫斯科前面的三個方面軍' },
    narration: [
      {
        'zh-TW':
          '擋在中央集團軍群對面的是三個方面軍：科涅夫的西方面軍、布瓊尼的預備方面軍、葉廖緬科的布良斯克方面軍，合計至少 125 萬人。科涅夫與葉廖緬科的兩個方面軍各自集中在一處：維亞濟馬以西，在直通莫斯科的路上；還有布良斯克以西。',
      },
      {
        'zh-TW':
          '中央集團軍群有 1,929,000 人，其中有大批輔助人員；美國陸軍的官方戰史估計，它 78 個師的戰鬥兵力和對面差不多。它的裝甲部隊分成三個集群：第 3 在北，第 4 在中央，第 2 在南。',
      },
      {
        'zh-TW':
          '莫斯科和這三個方面軍之間，還有一條 7 月起修築的莫扎伊斯克防線。據俄文維基百科，10 月初它只完成四成，10 月 4 日各個築壘地域都還沒有配足部隊，陣地上只有匆忙調來的少量部隊。圖上那條紅褐色的虛線只畫了沃洛科拉姆斯克到卡盧加這一段，而且只是示意。',
      },
    ],
    eventIds: [],
    sourceIds: ['ziemke', 'wiki-ru-moscow', 'wiki-ru-mozhaisk'],
  },
  {
    id: 'guderian-attacks',
    day: oct(1),
    title: { 'zh-TW': '古德里安先動手' },
    narration: [
      {
        'zh-TW':
          '9 月 30 日，最南邊的第 2 裝甲集群先發動進攻，比其他部隊早兩天。它從格盧霍夫一帶出發，方向是東北。',
      },
      {
        'zh-TW':
          '德軍圖集畫的 10 月 1 日晚上，第 24 摩托化軍的第 4 裝甲師已經罩住謝夫斯克。從這裡到奧廖爾，直線還有一百四十公里左右。',
      },
      {
        'zh-TW': '再過一天，中央集團軍群的主力也要進攻。到那天晚上，這支矛頭又會走多遠？',
      },
    ],
    camera: cameraOf('guderian-attacks'),
    eventIds: ['guderian-attacks'],
    sourceIds: ['dapam', 'okh-atlas', 'stavka-002517'],
  },
  {
    id: 'typhoon',
    day: oct(2),
    title: { 'zh-TW': '10 月 2 日：颱風行動' },
    narration: [
      {
        'zh-TW':
          '10 月 2 日，晴天。中央集團軍群的主力開始進攻：第 3 裝甲集群在北，第 4 裝甲集群在中央，各自從外側繞過維亞濟馬以西的蘇軍。希特勒當天給東線部隊的命令說，今天開始的是這一年最後一場大決戰。',
      },
      {
        'zh-TW':
          '南邊的矛頭這一天沒有停。德軍圖集畫的 2 日晚上，第 4 裝甲師的前遣支隊已經到了克羅梅，旁邊的箭頭指向奧廖爾。',
      },
      {
        'zh-TW':
          '同一天清晨 5 時 20 分，蘇軍最高統帥部下令組建近衛步兵第 1 軍，交給列柳申科，要它在 10 月 5 日以前到姆岑斯克一帶集結，6 日早晨起準備反擊。指令裡說的敵人，是「在格盧霍夫、謝夫斯克一帶突破」的那一股。',
      },
    ],
    guess: {
      unitId: 'xxiv-motorized-corps',
      question: {
        'zh-TW':
          '10 月 1 日晚上，第 24 摩托化軍（藍色棋子「甲」，番號 24）最前面的師在謝夫斯克。到 2 日晚上，它最前面的部隊到了哪裡？',
      },
      answerPlace: { 'zh-TW': '克羅梅' },
      camera: { target: { lon: 35.1, lat: 52.55 }, distanceKm: 420 },
    },
    camera: cameraOf('typhoon'),
    eventIds: ['typhoon', 'guards-corps'],
    sourceIds: [
      'ziemke',
      'dapam',
      'hitler-order',
      'wehrmachtbericht',
      'wiki-ru-vyazma',
      'wiki-ru-moscow',
      'wiki-de-doppelschlacht',
      'stavka-002517',
      'okh-atlas',
    ],
  },
  {
    id: 'orel',
    day: oct(4),
    title: { 'zh-TW': '奧廖爾' },
    narration: [
      {
        'zh-TW':
          '10 月 3 日，德軍進入奧廖爾；一個星期後，德國國防軍的公報說這個鐵路樞紐「從 10 月 3 日起」就在德軍手中。從格盧霍夫到這裡，直線大約兩百公里；9 月 30 日出發，10 月 3 日到。',
      },
      {
        'zh-TW':
          '德軍圖集畫的 4 日晚上，罩住奧廖爾的是第 4 裝甲師。近衛步兵第 1 軍照指令要到 5 日才集結完畢，軍部預定 4 日才到姆岑斯克。',
      },
    ],
    camera: cameraOf('orel'),
    eventIds: ['orel'],
    sourceIds: ['wehrmachtbericht', 'okh-atlas', 'wiki-ru-moscow', 'stavka-002517'],
  },
  {
    id: 'pincers',
    day: oct(4),
    title: { 'zh-TW': '維亞濟馬的兩側' },
    narration: [
      {
        'zh-TW':
          '中央這邊，德軍從兩側往維亞濟馬的後方伸。據俄文與德文維基百科，西方面軍組成由博爾金指揮的集群，10 月 3 日起在霍爾姆—日爾科夫斯基一帶反擊北邊的第 3 裝甲集群，沒有擋住。',
      },
      {
        'zh-TW':
          '南邊，據俄文維基百科，4 日傍晚以前斯帕斯—傑緬斯克與基洛夫失守。德軍圖集畫的這天晚上，第 10 裝甲師已在莫薩利斯克，第 6、第 7 裝甲師在霍爾姆—日爾科夫斯基一帶。',
      },
      {
        'zh-TW':
          '據俄文維基百科，隔天上午尤赫諾夫失守。它在維亞濟馬的東南方：德軍已經繞到西方面軍的後方。「波多利斯克學員」條目引的一封 10 月 5 日的電報說，往莫斯科的華沙公路到梅登、小雅羅斯拉韋茨一路敞開。',
      },
    ],
    camera: { target: { lon: 34.2, lat: 54.95 }, distanceKm: 330 },
    eventIds: ['kholm-zhirkovsky', 'southern-breakthrough'],
    sourceIds: [
      'wiki-ru-vyazma',
      'wiki-de-doppelschlacht',
      'lexikon-wehrmacht',
      'wiki-ru-moscow',
      'okh-atlas',
      'wiki-ru-cadets',
    ],
  },
  {
    id: 'withdrawal',
    day: oct(5),
    title: { 'zh-TW': '撤，還是不撤' },
    narration: [
      {
        'zh-TW':
          '據俄文維基百科，到 10 月 4 日傍晚，德軍已經從南北兩側深深包住西方面軍與預備方面軍的六個集團軍，戰車隨時可能從兩邊到達維亞濟馬。博爾金的反擊沒有成功。',
      },
      {
        'zh-TW':
          '據德文維基百科，科涅夫 4 日就請求把部隊撤到格扎茨克—維亞濟馬一線；最高統帥部到 5 日下午才決定：准許退到勒熱夫—維亞濟馬一線，並把預備方面軍的第 31、第 32 集團軍交給他。俄文維基百科也寫統帥部 5 日批准後撤。',
      },
      {
        'zh-TW':
          '據俄文維基百科，撤退的命令 6 日下達。部隊正在激戰，指揮又部分中斷，撤不下來。統帥部這道指令的原文沒有找到，以上的經過只有維基百科的說法。',
      },
    ],
    decision: {
      afterParagraphs: 1,
      prompt: {
        'zh-TW':
          '10 月 4 日晚上。德軍的戰車正從南北兩側繞向維亞濟馬，西方面軍的反擊沒有擋住。莫斯科的最高統帥部該怎麼辦？',
      },
      options: [
        {
          id: 'withdraw-now',
          label: { 'zh-TW': '馬上讓前線的集團軍撤到後方的防線' },
          standing: 'urged',
          note: {
            'zh-TW':
              '據德文維基百科，西方面軍司令科涅夫 10 月 4 日就請求把部隊撤到格扎茨克—維亞濟馬一線。',
          },
        },
        {
          id: 'wait',
          label: { 'zh-TW': '先不決定，等到隔天' },
          standing: 'taken',
          note: {
            'zh-TW':
              '據德文維基百科，最高統帥部到 5 日下午才作出決定，准許後撤；據俄文維基百科，撤退的命令 6 日才下達。這一天裡統帥部在等什麼，來源沒有說；指令的原文沒有找到。',
          },
        },
        {
          id: 'hold',
          label: { 'zh-TW': '不准後撤，就地死守，再調預備隊反擊' },
          standing: 'unrecorded',
          note: {
            'zh-TW':
              '對西方面軍，讀過的來源裡沒有人這樣提出（查的是 10 月 4 日到 6 日）。俄文維基百科記的是開戰前：統帥部 9 月 27 日令西方面軍轉入堅守防禦。德文維基百科記的是另一個方面軍：布良斯克方面軍的葉廖緬科在這幾天請求改採可以後退的防禦，被總參謀長拒絕，要他守住每一公尺。',
          },
        },
      ],
    },
    camera: { target: { lon: 33.9, lat: 55.1 }, distanceKm: 330 },
    eventIds: ['withdrawal-permitted'],
    sourceIds: ['wiki-de-doppelschlacht', 'wiki-ru-vyazma', 'wiki-ru-orel-bryansk'],
  },
  {
    id: 'bryansk',
    day: oct(6),
    title: { 'zh-TW': '布良斯克，和第一場雪' },
    narration: [
      {
        'zh-TW':
          '據俄文維基百科，10 月 6 日德軍第 17 裝甲師從背後進入布良斯克，第 18 裝甲師當天早上拿下卡拉切夫；德軍圖集畫的這天晚上，第 18 裝甲師就在卡拉切夫。',
      },
      {
        'zh-TW':
          '據德文維基百科，這天中午德軍戰車出現在布良斯克方面軍的指揮所附近，葉廖緬科帶著三輛戰車和少數步兵脫身。方面軍一度沒有統一的指揮。',
      },
      {
        'zh-TW':
          '這天夜裡下了第一場雪。7 日起秋雨把地面變成泥海，之後雨雪交替，道路在車輛的輾壓下愈陷愈深。',
      },
    ],
    camera: cameraOf('bryansk-falls'),
    eventIds: ['bryansk-falls', 'first-snow'],
    sourceIds: ['wiki-ru-moscow', 'wiki-de-doppelschlacht', 'okh-atlas', 'ziemke', 'dapam'],
  },
  {
    id: 'vyazma-pocket',
    day: oct(7),
    title: { 'zh-TW': '維亞濟馬合圍' },
    narration: [
      {
        'zh-TW':
          '10 月 7 日，包圍圈在維亞濟馬合攏；據俄文維基百科，會合的是北邊來的第 7 裝甲師與南邊來的第 10 裝甲師。德軍圖集 6 日晚上的紅線在東邊還開著口；7 日晚上，它畫成合起來的一圈。',
      },
      {
        'zh-TW':
          '美國陸軍的官方戰史寫道，德軍開始進攻不到一星期，就在維亞濟馬以西圍住六個蘇軍集團軍。俄文維基百科寫被圍的是第 19、20、24、32 集團軍與博爾金集群的大部分；連同旁邊幾個小包圍圈，它算出落入包圍的有四個集團軍的司令部、37 個師。兩邊的算法不一樣。',
      },
      {
        'zh-TW': '8 日，德國國防軍的公報宣布：維亞濟馬一帶有幾個蘇軍集團軍被圍。',
      },
    ],
    camera: cameraOf('vyazma-pocket'),
    eventIds: ['vyazma-pocket'],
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
    id: 'mtsensk',
    day: oct(9),
    title: { 'zh-TW': '南邊的矛頭慢下來' },
    narration: [
      {
        'zh-TW':
          '古德里安的矛頭 3 日就到了奧廖爾。但德軍圖集畫的 6 日、7 日、9 日三個晚上，第 4 裝甲師最前面的符號都還在奧廖爾與姆岑斯克之間。',
      },
      {
        'zh-TW':
          '據俄文維基百科，擋在這條公路上的就是近衛步兵第 1 軍，其中卡圖科夫的坦克第 4 旅用的是伏擊的打法；德文維基百科寫，第 4 裝甲師 10 月 6 日在姆岑斯克前面中了這個旅的埋伏。美國陸軍的官方戰史只寫了結果：第 2 裝甲集群 10 月 12 日才到達姆岑斯克。五十公里，走了九天。',
      },
    ],
    camera: cameraOf('mtsensk'),
    eventIds: ['mtsensk'],
    sourceIds: [
      'ziemke',
      'okh-atlas',
      'wiki-ru-orel-bryansk',
      'wiki-de-doppelschlacht',
      'wiki-ru-mtsensk',
    ],
  },
  {
    id: 'gzhatsk',
    day: oct(9),
    title: { 'zh-TW': '格扎茨克：包圍圈以東' },
    narration: [
      {
        'zh-TW':
          '包圍圈合攏以後，德軍最前面的部隊繼續往東。德軍圖集畫的 9 日晚上，黨衛軍「帝國」師已在格扎茨克，維亞濟馬以東的莫斯科公路上；據俄文維基百科，它的前遣支隊就是這一天佔領格扎茨克的。',
      },
      {
        'zh-TW':
          '這一晚的圖上沒有紅色的圈：9 日那一張圖集完全沒有印蘇軍。這不代表包圍圈不在了。同一天，德國國防軍的公報說布良斯克一帶也有三個蘇軍集團軍等著被殲滅。',
      },
      {
        'zh-TW':
          '也是 9 日，德國宣傳部的國務秘書、首席新聞發言人狄特里希在柏林告訴外國記者：東線的戰役「已經決定了」。',
      },
    ],
    camera: cameraOf('gzhatsk'),
    eventIds: ['gzhatsk'],
    sourceIds: ['wiki-ru-moscow', 'okh-atlas', 'wehrmachtbericht', 'ziemke'],
  },
  {
    id: 'zhukov',
    day: oct(10),
    title: { 'zh-TW': '朱可夫與莫扎伊斯克防線' },
    narration: [
      {
        'zh-TW':
          '10 月 10 日，最高統帥部把西方面軍與預備方面軍合併，交給從列寧格勒緊急召回的朱可夫。他要用包圍圈裡出來的人、新徵的兵，和從別處與西伯利亞趕來的少數老部隊，守住莫扎伊斯克防線。',
      },
      {
        'zh-TW':
          '據俄文維基百科，這條設計給 150 個營的防線，到 10 月 10 日只有 45 個營；10 月 6、7 日進駐的是緊急出動的軍校。',
      },
      {
        'zh-TW':
          '北邊的第 3 裝甲集群沒有朝莫斯科去。美國陸軍的官方戰史寫道，10 月的第二個星期，它的方向是更北邊的雅羅斯拉夫爾。三天後的晚上，它最前面的師到了哪裡？',
      },
    ],
    eventIds: ['zhukov'],
    sourceIds: ['ziemke', 'stavka-002844', 'wiki-ru-moscow', 'wiki-ru-mozhaisk'],
  },
  {
    id: 'north-turn',
    day: oct(13),
    title: { 'zh-TW': '北邊：加里寧城外' },
    narration: [
      {
        'zh-TW':
          '德軍圖集畫的 10 月 13 日晚上，第 41 摩托化軍的第 1 裝甲師有一部已經在加里寧西南的城外，符號旁的箭頭指向城區。',
      },
      {
        'zh-TW':
          '加里寧就是今天的特維爾，在伏爾加河上，莫斯科到列寧格勒的鐵路經過這裡。它在圖上那條防線示意線的北端以北，大約九十公里。',
      },
      {
        'zh-TW':
          '淡藍色在這裡要小心看：藍色虛線直接連到這個矛頭，所以矛頭西邊一大塊也被塗成淡藍色，塗了色不代表德軍到過。據俄文維基百科，西方面軍的右翼 10 月 10 日還守著奧斯塔什科夫到瑟喬夫卡一線。',
      },
    ],
    guess: {
      unitId: 'xli-motorized-corps',
      question: {
        'zh-TW':
          '第 3 裝甲集群的方向不是莫斯科。10 月 13 日晚上，它的第 41 摩托化軍（藍色棋子「甲」，番號 41）最前面的師到了哪座城外？',
      },
      answerPlace: { 'zh-TW': '加里寧' },
      camera: { target: { lon: 35.0, lat: 56.3 }, distanceKm: 430 },
    },
    camera: cameraOf('kalinin'),
    eventIds: [],
    sourceIds: ['okh-atlas', 'ziemke', 'wiki-ru-vyazma'],
  },
  {
    id: 'pockets',
    day: oct(13),
    title: { 'zh-TW': '兩個包圍圈的結局' },
    narration: [
      {
        'zh-TW':
          '德國國防軍 10 月 13 日的公報說，消滅維亞濟馬被圍部隊的戰鬥「即將結束」；14 日的公報宣布它們「已經徹底被殲滅」。德軍圖集 13 日晚上的那一張，維亞濟馬一帶已經沒有大的紅圈，只剩幾個幾公里大的紅色小記號，用引線接到一個方框，上面寫著第 19、20、24、30 集團軍。',
      },
      {
        'zh-TW':
          '依美國陸軍的官方戰史，德方最後統計，維亞濟馬的俘虜是 663,000 人，布良斯克一帶約十萬人。同屬美國陸軍的另一本戰史寫的是兩處合計 658,000 人；兩個數字對不上。',
      },
      {
        'zh-TW':
          '布良斯克這邊沒有那麼乾脆。圖集 13 日與 16 日晚上都畫著兩圈：特魯布切夫斯克一帶的寫第 3、第 13 集團軍，布良斯克以東的一小圈寫第 50 集團軍。官方戰史寫道，森林裡的戰鬥把德軍第 2 集團軍與第 2 裝甲集群的一部分拖到這個月第三個星期快結束；許多蘇軍最後走了出去，或是躲進森林，後來成了游擊隊。',
      },
    ],
    camera: { target: { lon: 34.2, lat: 54.0 }, distanceKm: 430 },
    eventIds: ['vyazma-pocket-ends', 'bryansk-pockets'],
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
    id: 'line-ends',
    day: oct(14),
    title: { 'zh-TW': '防線的兩頭：卡盧加與加里寧' },
    narration: [
      {
        'zh-TW':
          '先看防線的南端。德軍第 4 集團軍的部隊進入卡盧加，多數來源寫 10 月 12 日，也有寫 13 日的；圖集 13 日晚上把第 17 與第 260 步兵師各一部畫在卡盧加。',
      },
      {
        'zh-TW':
          '10 月 14 日，第 3 裝甲集群拿下加里寧。美國陸軍的官方戰史寫道，莫扎伊斯克防線從這一天開始瓦解。俄文維基百科的「加里寧防禦戰役」條目把加里寧失守寫成 17 日；但國防軍 16 日的公報已經說，卡盧加與加里寧「幾天以來」在德軍手中。',
      },
      {
        'zh-TW': '17 日，最高統帥部成立加里寧方面軍，交給科涅夫，接手朱可夫的右翼。',
      },
    ],
    camera: { target: { lon: 36.0, lat: 55.7 }, distanceKm: 430 },
    eventIds: ['kaluga', 'kalinin'],
    sourceIds: [
      'wiki-ru-moscow',
      'wiki-ru-mozhaisk',
      'wiki-de-moskau',
      'okh-atlas',
      'wehrmachtbericht',
      'ziemke',
      'wiki-ru-cadets',
      'wiki-ru-kalinin-defensive',
      'lexikon-wehrmacht',
    ],
  },
  {
    id: 'mozhaisk-line',
    day: oct(16),
    title: { 'zh-TW': '莫扎伊斯克防線' },
    narration: [
      {
        'zh-TW':
          '防線中段還在打。據俄文維基百科：波多利斯克兩所軍校的學員 10 月 10 日起在伊林斯科耶擋住沿公路來的德軍，到 16 日這一段被攻下；原本駐在遠東的步兵第 32 師 12 日晚上在博羅季諾接戰；博羅夫斯克 14 日失守。',
      },
      {
        'zh-TW':
          '德軍圖集畫的 16 日晚上，第 10 裝甲師與黨衛軍「帝國」師還在莫扎伊斯克以西，第 57 摩托化軍最前面的師在博羅夫斯克一帶。據俄文維基百科，莫扎伊斯克與小雅羅斯拉韋茨要到 18 日才失守。',
      },
    ],
    camera: cameraOf('mozhaisk-line'),
    eventIds: ['mozhaisk-line'],
    sourceIds: [
      'wiki-ru-mozhaisk',
      'wiki-ru-cadets',
      'wiki-ru-32sd',
      'wiki-ru-moscow',
      'okh-atlas',
    ],
  },
  {
    id: 'moscow',
    day: oct(16),
    title: { 'zh-TW': '莫斯科開始疏散' },
    narration: [
      {
        'zh-TW':
          '10 月 15 日，國防委員會以「莫扎伊斯克防線一帶情況不利」為由決議：外國使團當天撤往古比雪夫，政府當天撤離，總參謀部的主力去阿爾扎馬斯。史達林本人「明天或更晚撤離，看情況而定」。',
      },
      {
        'zh-TW':
          '決議還寫著：敵軍若出現在莫斯科城門前，就炸毀來不及撤走的工廠、倉庫與機關，以及地鐵的全部電氣設備。',
      },
      {
        'zh-TW':
          '美國陸軍的官方戰史寫道，加里寧失守在莫斯科引發恐慌與搶劫。10 月 19 日，國防委員會宣布莫斯科自 20 日起戒嚴。',
      },
    ],
    camera: cameraOf('moscow-evacuation'),
    eventIds: ['moscow-evacuation'],
    sourceIds: ['gko-801', 'gko-813', 'ziemke'],
  },
  {
    id: 'afterwards',
    day: oct(16),
    title: { 'zh-TW': '這 17 天之後' },
    narration: [
      {
        'zh-TW':
          '這一章停在 10 月 16 日。17 天裡，德軍圍住了維亞濟馬以西的六個集團軍，和幾乎整個布良斯克方面軍；圖集畫的 16 日晚上，它最前面的部隊離莫斯科大約一百公里。',
      },
      {
        'zh-TW':
          '但它已經慢下來。美國陸軍的官方戰史寫道：照月初的速度，第 4 裝甲集群的戰車過了莫扎伊斯克，不到兩天就能到莫斯科；可是它們已經沒有那麼快。到這個月第三個星期結束，第 4 裝甲集群與第 2 裝甲集團軍矛頭的幾個師拉成四十多公里長，有時步兵走得比戰車還快。',
      },
      {
        'zh-TW':
          '另一本官方戰史的結論是：1941 年 10 月的泥濘季，是德軍沒有拿下莫斯科的主要原因之一。11 月以後的事，不在這一章裡。',
      },
    ],
    eventIds: [],
    sourceIds: ['ziemke', 'dapam', 'okh-atlas'],
  },
];
