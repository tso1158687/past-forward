import { MilitaryUnit, UnitPosition } from '../../../core/history/scenario';
import { aug, nov, oct, placed, RELAYED, replacing, SEEN, sep } from './unit-positions';

/**
 * The Chinese divisions the sources read place by number, town and date: five, out of the dozens
 * that fought here. The Chinese press of the time masked unit numbers ("a certain
 * division"), the Chinese official history could not be read lawfully in full, and the Japanese
 * records give only estimates of the forces opposite. So the map shows far fewer Chinese pieces
 * than there were divisions, and every position but one is second-hand. Every row comes from
 * docs/research/shanghai-unit-positions.md: change that document first.
 */

const THESIS = ['whitney-thesis'];
const PRESS = ['shenbao'];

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
  '日軍戰後的估計：8 月 20 日上海一帶約有十四、五個國軍的師，此後每天再到一兩個，到戰事末期有八十五個。地圖上只有讀過的來源同時寫出番號、地點與日期的五個師，沒有畫出來的不代表不在場。';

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
      placed(
        oct(26),
        121.466,
        31.262,
        '主力後撤，留下部隊在閘北、北站一帶掩護。8 月中旬到這一天之間，讀過的來源沒有記這個師的位置。',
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
    `《申報》稱它「夏師」；9 月 10 日的報導寫明守寶山的姚子青營屬第 98 師。三筆位置相隔數週，各代表不同的部隊；標記只在有記載的那三天出現，其他日子來源沒有說它在哪裡。${FEW_PIECES}`,
    [
      placed(
        aug(24),
        121.336,
        31.412,
        '《申報》兩個月後的回顧：日軍登陸後奉令調往羅店，24 日趕到。報上只寫「夏師」。',
        RELAYED,
        PRESS,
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
];
