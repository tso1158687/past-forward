import { MilitaryUnit, UnitPosition, UnitType } from '../../../core/history/scenario';
import { aug, jul, jun, oct, placed, RELAYED, sep } from './unit-positions';

/**
 * The Chinese formations that the catalogue of Academia Historica places by number or commander,
 * by a town that can be found, and on two dates at least: fourteen, out of the far greater number
 * that fought here. The catalogue gives one line for each telegram a commander at the front sent
 * to Chiang Kai-shek; the line is the cataloguer's summary, not the telegram, whose images could
 * not be opened without an account. The author read every line used here in the catalogue
 * himself, but none of the telegrams, so every row is `RELAYED`. Most summaries name a village or
 * a height that could not be found; the marker then stands on the town the summary names and the
 * position is marked as an estimate. Every row comes from docs/research/wuhan-unit-positions.md,
 * where each has its catalogue number: change that document first.
 */

const CATALOGUE = ['drnh-catalogue'];

const FEW_PIECES =
  '有國軍棋子的只有 14 個部隊，參戰的遠多於此：只畫國史館目錄的摘要裡同時有番號（或主官的名字）、找得到的地點與兩個以上日期的。沒有畫出來的不代表不在場。';
const PLACEMENT = `標記放在電報摘要那一天寫到的地方，是這個部隊作戰或防守的地點，不是司令部。摘要多半只寫到村莊或高地，查不到座標的就放在摘要點名的城鎮上，標為約略。日期是電報的日期，電報說的事可能早一兩天；摘要寫了事發日期的用事發日期。來源沒有記載的日子是直線推算。${FEW_PIECES}`;

function chinese(
  id: string,
  type: UnitType,
  ordinal: number | undefined,
  name: string,
  englishName: string,
  positions: readonly UnitPosition[],
  placementNote = '',
): MilitaryUnit {
  return {
    id,
    name: { 'zh-TW': name, en: englishName },
    faction: 'chinese',
    type,
    ...(ordinal === undefined ? {} : { ordinal }),
    placement: { 'zh-TW': placementNote ? `${placementNote}${PLACEMENT}` : PLACEMENT },
    interpolatesGaps: true,
    positions,
  };
}

const division = (ordinal: number, englishName: string, positions: readonly UnitPosition[]) =>
  chinese(`cn-${ordinal}d`, 'division', ordinal, `第 ${ordinal} 師`, englishName, positions);

/** A summary of one telegram in the catalogue: the place it names, and what it says. */
const summary = (
  day: number,
  lon: number,
  lat: number,
  description: string,
  estimateNote?: string,
  sourceIds: readonly string[] = CATALOGUE,
): UnitPosition =>
  placed(day, lon, lat, `國史館目錄的摘要：${description}`, RELAYED, sourceIds, estimateNote);

export const CHINESE_UNITS: readonly MilitaryUnit[] = [
  division(53, '53rd Division', [
    summary(
      jun(26),
      116.652,
      29.991,
      '劉興的電報說，香山再次被奪，日軍向馬當要塞區的核心包圍，已令劉多荃部接防黃山，讓第 53 師抽兵反攻。',
      '摘要寫的是馬當要塞區與黃山；標記放在馬當。',
    ),
    summary(
      jun(30),
      116.652,
      29.991,
      '顧祝同轉劉多荃的報告，第 105 師連日攻擊、傷亡約一個團，第 53 師與第 147 師仍在香口以南地區。',
      '摘要寫「香口以南地區」，香口沒有查到座標；標記留在馬當。日軍的概史記香口在安慶西南約 40 公里、「馬頭鎮要塞」約 56 公里，並記 26 日已占領要塞；馬頭鎮是不是馬當，來源沒有逐字說明。',
    ),
  ]),
  division(26, '26th Division', [
    summary(
      jul(4),
      116.224,
      29.743,
      '顧祝同的電報說，彭澤的日軍已進抵湖口附近，與第 26 師在葛家橋、龍頭山接戰中。日軍的概要記這一天占領湖口。',
      '摘要寫的葛家橋、龍頭山沒有查到座標；標記放在湖口。',
    ),
    summary(
      jul(8),
      116.224,
      29.743,
      '顧祝同轉薛岳的報告，劉雨卿率第 43 軍第 26 師退向湖口南山。',
      '摘要寫「湖口南山」；標記留在湖口。日軍的概要記 7 月 4 日已占領湖口。',
    ),
    summary(
      jul(9),
      116.224,
      29.743,
      '顧祝同轉蕭毅肅等人的報告，第 43 軍第 26 師在湖口以東馬影橋、走馬鉡等線彈藥告罄，官兵受毒氣傷亡甚多，突圍後收容殘部，暫駐劉家市。同一天薛岳另有一電報告第 43 軍「湖口城陷經過」。',
      '摘要寫的馬影橋、走馬鉡、劉家市沒有查到座標；標記留在湖口。日軍的概要記 7 月 4 日已占領湖口。',
    ),
  ]),
  chinese(
    'cn-liu-ruming',
    'corps',
    undefined,
    '劉汝明部',
    "Liu Ruming's troops",
    [
      summary(jul(27), 115.99, 29.751, '白崇禧 7 月 28 日的電報說，小池口已於 27 日為劉汝明克復。'),
      summary(
        aug(4),
        115.934,
        30.076,
        '劉汝明的電報說，日軍續攻黃梅，與守軍一個團發生激烈巷戰。李品仙同一天轉劉汝明的報告：「日機自昨日連犯黃梅」（摘要的用字），兵力約兩個聯隊，官兵傷亡過半，現撤至城西與第 691 團會合，日軍也撤到城東、城南的高地。日軍第 11 軍的戰鬥詳報與日本陸軍編的《支那事變陸戰概史》都記第 6 師團 8 月 2 日占領黃梅。',
        '摘要寫撤至黃梅城西；標記放在黃梅縣城。',
      ),
    ],
    '摘要只寫「劉汝明」，沒有寫他所部的番號，棋子照摘要的寫法取名。',
  ),
  chinese('cn-4c', 'corps', 4, '第 4 軍', '4th Corps', [
    summary(
      aug(4),
      115.885,
      29.617,
      '霍揆彰的電報說，沙河的日軍已撤退，第 4 軍現位於沙河南線。',
      '摘要寫「沙河南線」；標記放在沙河。陸軍省的概要記日軍 7 月 31 日已占領沙河站。',
    ),
    summary(
      aug(15),
      115.885,
      29.617,
      '歐震的電報說，第 4 軍當面的日軍全線沉寂，大天山、黃梅老屋一帶的日軍積極構築工事，並在沙河西北地區焚屋殺民。',
      '摘要沒有寫第 4 軍自己的位置，只寫當面的日軍在沙河西北一帶；標記留在沙河。陸軍省的概要記日軍 7 月 31 日已占領沙河站。',
    ),
  ]),
  division(52, '52nd Division', [
    summary(
      aug(20),
      116.042,
      29.447,
      '王敬久 8 月 29 日的電報說，第 52 師自 20 日至 27 日在星子、玉筋山、東孤嶺與日軍激戰；冷欣同一天的電報說 19 日以來在星子城、玉筋山、東孤嶺等地戰鬥。日軍的概要記佐藤支隊 21 日攻略星子。',
    ),
    summary(
      aug(27),
      116.042,
      29.447,
      '王敬久的同一份電報：激戰到 27 日，之後第 52 師與第 160 師交替防務，整理待命。',
      '摘要把星子、玉筋山、東孤嶺並列，沒有寫 27 日在其中哪一處；標記留在星子。日軍的概要記佐藤支隊 8 月 21 日攻略星子。',
    ),
    summary(
      sep(4),
      116.042,
      29.447,
      '冷欣的電報說，第 52 師連日激戰已將敵擊退，原防務移交第 160 師接防後，已集結部隊整理，並構築預備陣地。',
      '摘要沒有寫集結的地點；標記留在星子，到這一天為止。日軍的概要記佐藤支隊 8 月 21 日攻略星子。',
    ),
  ]),
  division(195, '195th Division', [
    summary(
      sep(8),
      115.661,
      29.679,
      '梁愷的電報說，第 195 師接替瑞昌西北的防務後，日軍即展開攻勢，都被擊退；日軍正進攻右翼第 89 師龍山一帶的陣地。',
      '摘要寫「瑞昌西北」，沒有寫多遠；標記放在瑞昌。日軍的概要記 8 月 24 日已占領瑞昌附近。',
    ),
    summary(
      sep(13),
      115.661,
      29.679,
      '梁愷的電報說，第 195 師開赴瑞昌與日軍惡戰，又因日軍的毒氣攻擊傷亡慘重，現奉命撤至後亮整理。',
      '摘要寫的後亮沒有查到座標；標記留在瑞昌，到這一天為止。日軍的概要記 8 月 24 日已占領瑞昌附近。',
    ),
  ]),
  chinese('cn-71c', 'corps', 71, '第 71 軍', '71st Corps', [
    summary(
      sep(5),
      115.836,
      31.799,
      '宋希濂的電報說，日軍分三路向石門口、富金山的陣地猛攻，守軍傷亡殆盡，陳家淋南端高地失守，石門口一帶經第 88 師增援才穩住。摘要把守軍寫成「三十六軍」；同一位發電人兩天後的電報報告的是第 71 軍的戰況。',
    ),
    summary(
      sep(7),
      115.836,
      31.799,
      '宋希濂的電報報告第 71 軍的戰況：日軍第 13 師團以三千兵力猛攻富金山，第三峰一度失陷，陳瑞河親率預備隊反攻，已將其擊退。',
    ),
    summary(
      sep(11),
      115.836,
      31.799,
      '安徽省政府 9 月 16 日的電報說，富金山 11 日失守，第 71 軍第 88 師退守廟高寺。1943 年的官方手冊也記宋希濂的部隊守富金山到 9 月 11 日撤出；日軍第 2 軍的概要記第 13 師團 11 日夜奪取富金山。',
      undefined,
      [...CATALOGUE, 'china-handbook-1943'],
    ),
  ]),
  chinese('cn-55c', 'corps', 55, '第 55 軍', '55th Corps', [
    summary(
      sep(10),
      115.603,
      30.113,
      '曹福林給馮玉祥的電報說，第 55 軍已協同友軍擊退進犯白鷺山等陣地的日軍，因傷亡過鉅沒有追擊，只肅清廣濟附近的殘敵。日軍的戰鬥詳報記 9 月 6 日占領廣濟。',
      '摘要寫「廣濟附近」與白鷺山；另一份摘要說白鷺山在廣濟以西，沒有查到座標。標記放在廣濟縣城（梅川）。',
    ),
    summary(
      sep(14),
      115.603,
      30.113,
      '李品仙的電報說，第 55 軍第 86 旅旅長陳德馨在廣濟以西的白鷺山重傷殉國。',
      '白鷺山沒有查到座標；標記留在廣濟縣城（梅川）。這一天是報告旅長殉國的電報日期，不是作戰的日期。日軍的戰鬥詳報記 9 月 6 日占領廣濟。',
    ),
  ]),
  division(38, '38th Division', [
    summary(
      sep(13),
      115.055,
      32.13,
      '張自忠的電報說，遵令以一個旅團守潢川城防，第 38 師與由春河集西竄的日軍在黃寺角激戰。',
      '摘要寫的黃寺角、春河集沒有查到座標；標記放在潢川。',
    ),
    summary(
      sep(15),
      115.055,
      32.13,
      '李宗仁轉孫連仲的報告，張自忠部以一個旅團守潢川，春和集以南的日軍正與第 38 師激戰，已飭固守潢川。',
      '摘要寫的春和集沒有查到座標；標記留在潢川。',
    ),
    summary(
      sep(17),
      115.055,
      32.13,
      '張自忠轉劉振山的報告，日軍猛攻潢川、切斷「信潢公路」，第 38 師與第 180 師仍浴血奮戰。日軍第 2 軍的概要記第 10 師團這一天攻略光州（潢川）；李宗仁 9 月 19 日的電報仍說潢川城內由第 59 軍的一個旅防守、主力轉進光山。',
      '摘要沒有寫兩個師各在潢川的哪一面；標記留在潢川。',
    ),
  ]),
  chinese('cn-17ag', 'corps', 17, '第 17 軍團', '17th Army Corps', [
    summary(
      sep(26),
      114.525,
      32.203,
      '王天任的電報說，第 17 軍團總攻羅山，已奪取小羅山。日軍第 2 軍的概要記岡田支隊 9 月 21 日占領羅山。',
      '摘要寫的小羅山沒有查到座標；標記放在羅山。',
    ),
    summary(
      oct(3),
      114.525,
      32.203,
      '王天任的電報說，第 17 軍團的陣地中央在「羅信公路」的八里廟被日軍突破，右翼在「羅宣公路」的羅堂、槐店之線不守，全般處於不利。',
      '摘要寫的八里廟、羅堂、槐店沒有查到座標；標記留在羅山。日軍第 2 軍的概要記岡田支隊 9 月 21 日占領羅山。',
    ),
  ]),
  division(79, '79th Division', [
    summary(
      sep(27),
      115.886,
      29.41,
      '葉肇的電報說，第 79 師胡思嘴與招賢觀的陣地不敵日軍海陸空兵力猛攻，已經失守。俞濟時同一天的電報說，日軍 26 日砲擊隘口以東第 29 軍胡思嘴、招賢觀、金輪峰各陣地，已調第 40 師第 235 團趕赴隘口增防。',
      '摘要說胡思嘴、招賢觀在隘口以東，沒有查到座標；標記放在隘口。',
    ),
    summary(
      sep(29),
      115.886,
      29.41,
      '陳安寶的電報請求速派隊接替第 79 師，以免日軍猛撲隘口。',
      '摘要沒有寫第 79 師這一天的陣地；標記留在隘口。',
    ),
    summary(
      oct(1),
      115.886,
      29.41,
      '陳安寶的電報說，第 79 師在隘口以東與陸海空聯合的日軍激戰，請派隊接替。',
      '摘要寫「隘口以東」，沒有寫多遠；標記留在隘口。',
    ),
    summary(
      oct(12),
      115.886,
      29.41,
      '俞濟時轉陳安寶的報告，進犯隘口的日軍連日猛攻，盆石嶺的守兵殉國，仍督飭第 79 師與第 40 師的戚旅死守馬鞍山、望嶺、涂家嶺等要點。日軍第 11 軍的概要記第 101 師團 10 月 9 日突破隘口街。',
      '摘要寫的馬鞍山、望嶺、涂家嶺沒有查到座標；標記留在隘口。',
    ),
  ]),
  division(87, '87th Division', [
    summary(
      oct(4),
      115.127,
      31.69,
      '宋希濂的電報報告第 87 師出擊沙窩、余家集的官兵傷亡情形。',
      '摘要寫出擊沙窩、余家集，沒有寫第 87 師自己的陣地；標記放在沙窩。',
    ),
    summary(
      oct(7),
      115.127,
      31.69,
      '宋希濂的電報說，沙窩的日軍向第 71 軍陣地砲擊，並與第 87 師激戰；孫連仲同一天轉宋希濂的報告，日軍砲轟第 87 師的李家山陣地。',
      '摘要寫的李家山沒有查到座標；標記留在沙窩。',
    ),
  ]),
  chinese(
    'cn-yu-jishi',
    'corps',
    undefined,
    '俞濟時部',
    "Yu Jishi's troops",
    [
      summary(
        oct(9),
        115.581,
        29.315,
        '俞濟時轉王耀武的報告，王耀武的師協同友軍由張古山出擊，第 58 師在萬家嶺等處與日軍惡戰，請准撤至後方補充。',
        '摘要寫萬家嶺「等處」與張古山，張古山沒有查到座標；標記放在萬家嶺。',
      ),
      summary(
        oct(11),
        115.581,
        29.315,
        '葉肇轉俞濟時的報告，奮勇隊與張古山的日軍接觸。',
        '摘要只寫張古山，沒有查到座標；標記留在萬家嶺。',
      ),
    ],
    '兩件摘要都是俞濟時的報告（一件由他轉報王耀武，一件由葉肇轉報他），沒有寫他所部的番號，也沒有寫報告裡的幾個師和他的關係；棋子照發電人的名字取名。',
  ),
  division(190, '190th Division', [
    summary(
      oct(16),
      115.766,
      29.315,
      '梁華盛 10 月 20 日的電報說，第 190 師 11 日拂曉在青石橋之線與日軍接觸，奉令於 16 日轉進德安。',
    ),
    summary(
      oct(26),
      115.766,
      29.315,
      '王敬久的電報報告日軍與第 190 師、第 102 師等在德安附近激戰。',
      '摘要寫「德安附近」；標記留在德安。',
    ),
    summary(
      oct(28),
      115.766,
      29.315,
      '薛岳的電報說，日軍飛機與火砲猛擊德安城，城內大火並激烈巷戰，第 190 師的宣團現在老虎山與日軍對峙。日軍第 11 軍的戰鬥詳報記第 101 師團 27 日攻略德安。',
      '摘要寫的老虎山沒有查到座標；標記留在德安。',
    ),
  ]),
];
