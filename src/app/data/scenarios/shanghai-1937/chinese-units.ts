import { MilitaryUnit, UnitPosition, UnitType } from '../../../core/history/scenario';
import { aug, nov, oct, placed, RELAYED, replacing, SEEN, sep } from './unit-positions';

/**
 * The Chinese formations the sources read place by number, town and date: fourteen, out of the
 * dozens that fought here. The Chinese press of the time masked unit numbers ("a certain
 * division"), the Chinese official history could not be read lawfully in full, and the Japanese
 * records give only estimates of the forces opposite. Five divisions come from a thesis and the
 * press; the rest, and some later rows of those five, come from the catalogue of Academia
 * Historica, which gives one line for each telegram or diary entry: the line is the cataloguer's
 * summary, and the documents themselves could not be opened without an account. The author read
 * every line used here in the catalogue himself, but none of the documents, so those rows are
 * `RELAYED` too. Every row comes from docs/research/shanghai-unit-positions.md, where each
 * catalogue row has its number: change that document first.
 */

const THESIS = ['whitney-thesis'];
const PRESS = ['shenbao'];
const CATALOGUE = ['drnh-catalogue'];

/**
 * `interpolatesGaps` is false for a division whose rows are weeks apart and stand for different
 * bodies of troops: its piece is then on the map only on the days the rows are dated to.
 */
function division(
  ordinal: number,
  placement: string,
  positions: readonly UnitPosition[],
  interpolatesGaps = true,
): MilitaryUnit {
  return {
    id: `cn-${ordinal}d`,
    name: { 'zh-TW': `第 ${ordinal} 師`, en: `${ordinal}th Division` },
    faction: 'chinese',
    type: 'division',
    ordinal,
    placement: { 'zh-TW': placement },
    interpolatesGaps,
    positions,
  };
}

const FEW_PIECES =
  '日軍戰後的估計：8 月 20 日上海一帶約有十四、五個國軍的師，此後每天再到一兩個，到戰事末期有八十五個。地圖上只有讀過的來源同時寫出番號、地點與日期的 14 個部隊，沒有畫出來的不代表不在場。';

const CATALOGUE_PLACEMENT = `標記放在國史館目錄的摘要那一天寫到的地方，是這個部隊作戰或防守的地點，不是司令部。摘要多半只寫到宅名或小村，查不到座標的就放在摘要點名的鎮上，標為約略。摘要是館方替電報寫的一行提要，電報本身沒有讀到。來源沒有記載的日子是直線推算。${FEW_PIECES}`;

/** A formation placed from the archive catalogue alone. */
function fromCatalogue(
  id: string,
  type: UnitType,
  ordinal: number,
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
    ordinal,
    placement: { 'zh-TW': `${placementNote}${CATALOGUE_PLACEMENT}` },
    interpolatesGaps: true,
    positions,
  };
}

const catalogueDivision = (
  ordinal: number,
  englishName: string,
  positions: readonly UnitPosition[],
  placementNote = '',
) =>
  fromCatalogue(
    `cn-${ordinal}d`,
    'division',
    ordinal,
    `第 ${ordinal} 師`,
    englishName,
    positions,
    placementNote,
  );

/** A summary of one telegram or diary entry in the catalogue: where it puts the unit, and what it says. */
const summary = (
  day: number,
  [lon, lat]: readonly [number, number],
  description: string,
  estimateNote?: string,
): UnitPosition =>
  placed(day, lon, lat, `國史館目錄的摘要：${description}`, RELAYED, CATALOGUE, estimateNote);

const JIADING = [121.246, 31.386] as const;
const LUODIAN = [121.336, 31.412] as const;
/** About 2.5 km south-west of Luodian, outside the area the Japanese held around the town. */
const SOUTH_WEST_OF_LUODIAN = [121.317, 31.396] as const;
const BETWEEN_WUSONG_AND_BAOSHAN = [121.494, 31.395] as const;
const BAOSHAN = [121.489, 31.412] as const;
const YUEPU = [121.417, 31.422] as const;
const GUANGFU = [121.338, 31.35] as const;
const WEST_OF_GUANGFU = [121.325, 31.352] as const;
const NANXIANG = [121.312, 31.294] as const;
const LIUHANG = [121.368, 31.359] as const;
const DACHANG = [121.412, 31.289] as const;
const JIANGQIAO = [121.341, 31.26] as const;

const NEAR_LUODIAN_NOTE =
  '摘要只寫到羅店或羅店附近的小地名；羅店鎮這時在日軍到達的範圍內。標記放在鎮西南約 2.5 公里、範圍之外：另一件摘要說 8 月 30 日國軍占著羅店西南的周家橋一帶。';

export const CHINESE_UNITS: readonly MilitaryUnit[] = [
  division(
    88,
    `開戰前一天開進閘北，守到 10 月 26 日撤退。標記在這段期間放在北站以北，來源沒有逐日記它的位置；10 月 27 至 30 日的標記只代表留在四行倉庫的一個營。${FEW_PIECES}`,
    [
      placed(
        aug(13),
        121.466,
        31.262,
        '美國陸戰隊隊史：8 月 12 日開進閘北，佔據夜間築好的沙包工事。《申報》記 14 日該師第 26 旅在江灣作戰，旅長黃梅興陣亡。',
        SEEN,
        ['hold-high-the-torch', ...PRESS],
        '來源只說閘北；標記放在北站與八字橋之間。',
      ),
      summary(
        oct(3),
        [121.466, 31.262],
        '朱紹良 10 月 4 日的電報報告 3 日的情況：日軍向第 88 師的寶山路（摘要寫作「保山路」）、廣輸街與北站攻擊，都被擊退。',
        '摘要寫寶山路、廣輸街與北站；標記放在北站與八字橋之間。',
      ),
      placed(
        oct(26),
        121.466,
        31.262,
        '主力後撤，留下部隊在閘北、北站一帶掩護。8 月中旬到這一天之間，讀過的來源只有 10 月 3 日一筆記這個師的位置。',
        RELAYED,
        THESIS,
        '來源只說閘北、北站一帶；標記放在北站與八字橋之間。',
      ),
      replacing(
        placed(
          oct(27),
          121.466,
          31.242,
          '該師第 262 旅第 524 團團附謝晉元帶一個營（營長楊瑞符）留守蘇州河北岸的四行倉庫。《申報》另一則寫他們 26 日凌晨一時就退進倉庫。標記這一天起只代表這個營。',
          RELAYED,
          PRESS,
        ),
      ),
      placed(
        oct(30),
        121.466,
        31.242,
        '仍守在四行倉庫；《申報》記 31 日凌晨 2 時許奉令撤出。',
        RELAYED,
        PRESS,
      ),
    ],
  ),
  division(
    87,
    `《申報》把師的番號遮掉，只寫師長王敬久；王敬久是第 87 師師長這一點是照同一份報紙的舊報導推定的。9 月 1 日以後讀過的來源沒有再記它的位置，標記從地圖上拿掉，不代表它離開了戰場。${FEW_PIECES}`,
    [
      placed(
        aug(13),
        121.52,
        31.285,
        '一篇碩士論文依中方作戰地圖推論：13 日傍晚面向東，對著楊樹浦一帶的黃浦江岸。',
        RELAYED,
        THESIS,
        '來源只說面向東、對著江岸；標記放在楊樹浦以北。',
      ),
      placed(
        aug(28),
        121.48,
        31.355,
        '《申報》：這一晚國軍向張華浜與蘊藻浜方面的日軍進攻，「王師長敬久」親臨前線指揮。',
        RELAYED,
        PRESS,
        '來源寫張華浜、蘊藻浜方面；標記放在張華浜以西。番號是推定的。',
      ),
      placed(
        sep(1),
        121.48,
        31.355,
        '《申報》轉述英文報紙的訪員：某師駐在張華浜、蘊藻浜，這一晚兩處都有惡戰。內文把師名與將軍名都遮掉，標題寫「訪王師長」。',
        RELAYED,
        PRESS,
        '來源寫張華浜、蘊藻浜；標記放在張華浜以西。番號是推定的。',
      ),
    ],
  ),
  division(
    98,
    `《申報》稱它「夏師」；9 月 10 日的報導寫明守寶山的姚子青營屬第 98 師。七筆位置前後相隔數週，有的只代表一個營或一支突擊隊；標記只在有記載的那七天出現，其他日子來源沒有說它在哪裡。8 月 27 日、9 月 11 日、10 月 29 日與 11 月 4 日四筆出自國史館目錄的摘要，電報本身沒有讀到。${FEW_PIECES}`,
    [
      placed(
        aug(24),
        121.336,
        31.412,
        '《申報》兩個月後的回顧：日軍登陸後奉令調往羅店，24 日趕到。報上只寫「夏師」。國史館目錄的一件摘要說法不同：羅卓英 8 月 24 日的電報說第 98 師到達劉行，一部進到楊行（摘要寫作「揚行」）。',
        RELAYED,
        [...PRESS, ...CATALOGUE],
      ),
      summary(
        aug(27),
        BAOSHAN,
        '《淞滬戰役陣中日記》8 月 27 日一則說，第 98 師在寶山、獅子林之線構築陣地。',
        '摘要寫的是寶山到獅子林的一條線；獅子林不在本章的地名表，標記放在寶山。',
      ),
      replacing(
        placed(
          sep(5),
          121.489,
          31.412,
          '該師某團的姚子青營守寶山縣城。《申報》記全營陣亡，一處寫 6 日，一處寫 7 日；日軍紀錄是 6 日佔領寶山城。標記這一天只代表這個營。',
          RELAYED,
          [...PRESS, 'jacar-china-incident-history'],
        ),
      ),
      replacing(
        summary(
          sep(11),
          YUEPU,
          '夏楚中 9 月 11 日的電報說，第 98 師一個月來犧牲軍官一百九十餘名、士兵四千餘名，為的是保持月浦現有的陣地，情勢危急。日軍紀錄記天谷支隊同一天進入月浦鎮。摘要寫的是整個師，標記這一天不再只代表前一筆的那個營。',
        ),
      ),
      replacing(
        placed(
          oct(21),
          121.325,
          31.352,
          '一篇碩士論文：第 48、97、98 師「21 日」組成突擊隊攻擊廣福的日軍。論文這一句接在 9 月 20 日之後，下一句卻是 10 月 23 日；《申報》記國軍 10 月 21 日晚全線反攻，這裡當成 10 月 21 日。',
          RELAYED,
          THESIS,
          '來源只說攻擊廣福的日軍；標記放在廣福以西。',
        ),
      ),
      replacing(
        summary(
          oct(29),
          WEST_OF_GUANGFU,
          '顧祝同 10 月 29 日的電報說，第 98 師在廣福東方發現日軍的一個聯隊，並得到日記一本。標記這一天起代表師的主力。',
          '摘要只說在廣福東方發現日軍，沒有說師的位置；標記放在廣福以西。',
        ),
      ),
      summary(
        nov(4),
        WEST_OF_GUANGFU,
        '羅卓英 11 月 4 日的電報說，第 98 師方面在廣福以北與日軍激戰，奪獲步槍二十一枝。',
        '摘要只說在廣福以北激戰；標記放在廣福以西。',
      ),
    ],
    false,
  ),
  division(36, `只有 8 月 19 日與 21 日兩天有來源記它的位置，標記只在這幾天出現。${FEW_PIECES}`, [
    placed(
      aug(19),
      121.475,
      31.302,
      '一篇碩士論文：這一天主力仍在江灣一帶。',
      RELAYED,
      THESIS,
      '來源只說江灣一帶；標記放在江灣鎮。',
    ),
    placed(
      aug(21),
      121.512,
      31.279,
      '同一篇論文：這一天由江灣向匯山碼頭方向進攻。《申報》記國軍 19 日夜已衝到匯山碼頭，番號被遮掉。',
      RELAYED,
      [...THESIS, ...PRESS],
      '來源只說向匯山碼頭方向進攻；標記放在碼頭以北、租界北界之外。',
    ),
  ]),
  division(
    55,
    `來源說它在浦東，沒有指明地點；標記放在南市對岸。11 月 9 日起的標記只代表調到南市的一個旅。${FEW_PIECES}`,
    [
      placed(
        aug(14),
        121.52,
        31.225,
        '一篇碩士論文：這一天企圖控制黃浦江東岸，被日艦砲火壓制。美國領事 8 月 18 日的電報則說，據報第 55、第 85 師在瀏河、南翔一帶。',
        RELAYED,
        [...THESIS, 'frus-1937-v3'],
        '來源只說浦東；標記放在南市對岸。',
      ),
      placed(
        nov(8),
        121.52,
        31.225,
        '《申報》事後的回顧：原駐浦東，後來抽出張彬旅六個營移守南市，沒有寫是哪一天。這一筆只是讓標記在移守南市的前一天仍留在浦東。',
        RELAYED,
        PRESS,
        '來源只說浦東；標記放在南市對岸。',
      ),
      replacing(
        placed(
          nov(9),
          121.488,
          31.222,
          '張彬旅六個營防守南市，從日暉港到黃浦江邊。標記這一天起只代表這個旅。',
          RELAYED,
          PRESS,
          '來源寫的是一段防線；標記放在南市城區的南部。',
        ),
      ),
      placed(
        nov(10),
        121.488,
        31.222,
        '日軍砲擊、轟炸南市，11 日攻入。《申報》記旅長張彬下落不明。',
        RELAYED,
        PRESS,
        '來源寫的是一段防線；標記放在南市城區的南部。',
      ),
    ],
  ),
  fromCatalogue(
    'cn-15ag',
    'army-group',
    15,
    '第 15 集團軍',
    '15th Army Group',
    [
      summary(
        sep(1),
        JIADING,
        '陳誠 8 月 26 日的電報說，定於 9 月 1 日在嘉定防次就第 15 集團軍總司令職。這是事前報告的日期，就職當天的電報沒有讀到。',
        '摘要寫「嘉定防次」，沒有指明地點；標記放在嘉定。',
      ),
      summary(
        nov(9),
        JIADING,
        '羅卓英 11 月 13 日的電報說，9 日已在嘉定防次就任第 15 集團軍總司令職。',
        '摘要寫「嘉定防次」，沒有指明地點；標記放在嘉定。',
      ),
    ],
    '標記代表集團軍的總司令部，不是它指揮的各師。前後兩任總司令（陳誠、羅卓英）都報告在「嘉定防次」就職，相隔兩個多月；中間的日子讀過的摘要沒有記總司令部在哪裡，標記留在嘉定是推算的。',
  ),
  catalogueDivision(11, '11th Division', [
    summary(
      aug(24),
      LUODIAN,
      '羅卓英 8 月 24 日的電報說，第 11 師擊退羅店的日軍，確實占領。同一份電報說，據報寶山已被日軍占領。',
    ),
    summary(
      aug(30),
      SOUTH_WEST_OF_LUODIAN,
      '羅卓英 8 月 30 日的電報說，第 67 師退出羅店之後，彭善師與第 14 師正與日軍激戰，以圖奪回羅店。摘要沒有寫彭善師的番號；別的幾件摘要裡，彭善報告的都是第 11 師。',
      NEAR_LUODIAN_NOTE,
    ),
    summary(
      sep(6),
      SOUTH_WEST_OF_LUODIAN,
      '羅卓英 9 月 7 日的電報說，右翼協同左翼軍 6 日晚開始攻擊，第 11 師以主力向羅店東北的長街攻擊，激戰徹夜，仍在膠著。',
      NEAR_LUODIAN_NOTE,
    ),
  ]),
  catalogueDivision(
    67,
    '67th Division',
    [
      summary(
        aug(24),
        JIADING,
        '羅卓英 8 月 24 日的電報說，第 67 師集結在嘉定附近。',
        '摘要寫嘉定附近；標記放在嘉定。',
      ),
      summary(
        aug(28),
        SOUTH_WEST_OF_LUODIAN,
        '《淞滬戰役陣中日記》8 月 28 日一則：霍揆彰來電說日軍以砲火、飛機猛攻羅店，第 67 師已放棄原陣地，退到羅店外。羅卓英 8 月 30 日的電報說，該師守備羅店，屢遭轟炸而退出。',
        NEAR_LUODIAN_NOTE,
      ),
      summary(
        sep(20),
        SOUTH_WEST_OF_LUODIAN,
        '李樹森 9 月 23 日的電報報告第 67 師 8 月 23 日至 9 月 20 日羅店戰役的武器損失。這一筆是摘要所寫戰役的最後一天；8 月底到這一天之間，讀過的摘要沒有逐日記它的位置。',
        NEAR_LUODIAN_NOTE,
      ),
    ],
    '8 月 28 日到 9 月 20 日之間標記留在羅店西南，依據只有一句「8 月 23 日至 9 月 20 日羅店戰役」；另一件摘要說 9 月 9 日它奉令在劉家行西北到施相公廟之間構築陣地，那些地點沒有查到座標。',
  ),
  catalogueDivision(14, '14th Division', [
    summary(
      aug(30),
      SOUTH_WEST_OF_LUODIAN,
      '羅卓英 8 月 30 日的電報說，第 67 師退出羅店之後，彭善師與第 14 師正與日軍激戰，以圖奪回羅店。另一件摘要說，這一天第 6 師的一個旅占領羅店西南的周家橋一帶，與第 14 師的右翼取得連絡。',
      NEAR_LUODIAN_NOTE,
    ),
    summary(
      sep(6),
      SOUTH_WEST_OF_LUODIAN,
      '羅卓英 9 月 7 日的電報說，右翼協同左翼軍 6 日晚開始攻擊，第 14 師由楊家橋攻擊陸家村，激戰徹夜，仍在膠著。顧祝同同一天的電報說，羅店方面第 11、第 14 師與日軍數次白刃衝鋒。',
      NEAR_LUODIAN_NOTE,
    ),
  ]),
  catalogueDivision(6, '6th Division', [
    summary(
      sep(1),
      BETWEEN_WUSONG_AND_BAOSHAN,
      '顧祝同 9 月 1 日的電報說，吳淞方面經第 6 師增援，占領自蘊藻浜經沈家宅、陳家大藥庫到寶山城的一線，今晨被日機與艦砲轟擊，傷亡甚眾。',
      '摘要寫的是蘊藻浜到寶山城的一條線；標記放在吳淞與寶山之間，離吳淞約 1.9 公里。日軍紀錄記 8 月 31 日已占領吳淞鎮。',
    ),
    summary(
      sep(4),
      BETWEEN_WUSONG_AND_BAOSHAN,
      '胡宗南 9 月 6 日的電報說，吳淞的日軍 5 日向第 6 師攻擊，企圖打通吳淞、月浦之線；羅卓英同一天的電報說第 6 師 5 日開始撤退。這一筆是撤退的前一天，只是讓標記留在原來的線上。',
      '摘要寫的是蘊藻浜到寶山城的一條線；標記放在吳淞與寶山之間，離吳淞約 1.9 公里；日軍紀錄記 8 月 31 日已占領吳淞鎮。這一天的位置是由「5 日開始撤退」推出的。',
    ),
    summary(
      sep(6),
      GUANGFU,
      '羅卓英 9 月 6 日的電報說，第 6 師 5 日開始撤退，奉令集結在廣福附近整理待命；胡宗南同一天的電報說該師已撤到廣福附近整理。',
      '摘要寫廣福附近；標記放在廣福。',
    ),
    summary(
      sep(25),
      NANXIANG,
      '一張 9 月 25 日的要圖，題名是第 6 師構築馬陸鎮、南翔間陣地的編成要圖。只讀到題名，圖沒有看到。',
      '題名寫馬陸鎮與南翔之間；馬陸鎮不在本章的地名表，標記放在南翔。',
    ),
  ]),
  catalogueDivision(51, '51st Division', [
    summary(
      sep(3),
      SOUTH_WEST_OF_LUODIAN,
      '王耀武 9 月 3 日的電報說，第 51 師兩個團各一營夜襲盤據羅店的日軍，占領小堂子及其東北的四個小村落，隔三百公尺對峙。前一天羅卓英的電報說，這個師由施相公廟之線佯攻日軍的側面。',
      NEAR_LUODIAN_NOTE,
    ),
    summary(
      sep(15),
      SOUTH_WEST_OF_LUODIAN,
      '王耀武 9 月 15 日的電報報告第 51 師攻擊羅店以北等地的日軍，以及虜獲與傷亡的統計。',
      NEAR_LUODIAN_NOTE,
    ),
    summary(
      sep(19),
      SOUTH_WEST_OF_LUODIAN,
      '王耀武 9 月 20 日的電報說，昨日在第 51 師的陣地激戰，日軍不支，退回羅店。',
      NEAR_LUODIAN_NOTE,
    ),
  ]),
  fromCatalogue('cn-66c', 'corps', 66, '第 66 軍', '66th Corps', [
    summary(
      sep(15),
      LIUHANG,
      '葉肇 10 月 9 日的電報說，第 66 軍第 159、第 160 兩師自 9 月 15 日至 10 月 1 日參加劉行戰役，並報告傷亡與武器耗損。這一筆是摘要所寫戰役的第一天。',
      '摘要只說劉行戰役；標記放在劉行。',
    ),
    summary(
      sep(21),
      LIUHANG,
      '顧祝同 9 月 23 日的電報說，21 日晨日軍砲擊陸福橋附近，與葉肇第 66 軍的教導旅對戰，雙方傷亡都重。',
      '陸福橋沒有查到座標；標記放在同一份摘要點名的劉行。',
    ),
  ]),
  catalogueDivision(26, '26th Division', [
    summary(
      oct(22),
      DACHANG,
      '朱紹良 10 月 24 日的電報說，22、23 兩日第 26 師在陳家宅、俞家宅、朱家宅的陣地受日軍攻擊，並報告為保衛大場、南翔一帶陣線所做的部署。',
      '三個宅名沒有查座標；標記放在摘要點名的大場。',
    ),
    summary(
      oct(23),
      DACHANG,
      '同一份電報：23 日第 26 師的陣地仍受攻擊。顧祝同 10 月 27 日的電報說，該師接替的是大場以北、沿滬太公路黃家宅一帶的陣地。日軍紀錄記 26 日占領大場。',
      '三個宅名沒有查座標；標記放在摘要點名的大場。',
    ),
  ]),
  catalogueDivision(105, '105th Division', [
    summary(
      nov(6),
      JIANGQIAO,
      '薛岳 11 月 6 日的電報說，日軍以重砲攻擊姚家渡、江橋，工事全毀，第 105 師的守兵固守該線。',
      '摘要寫姚家渡、江橋一線；姚家渡不在本章的地名表，標記放在江橋。',
    ),
    summary(
      nov(7),
      JIANGQIAO,
      '陳誠 11 月 7 日的電報說，蘇州河北岸自中午起日軍砲火集中姚家渡、江橋鎮，第 105 師迎敵，傷亡甚多。',
      '摘要寫姚家渡、江橋鎮；姚家渡不在本章的地名表，標記放在江橋。',
    ),
  ]),
];
