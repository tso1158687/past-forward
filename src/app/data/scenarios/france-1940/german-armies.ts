import { MilitaryUnit, UnitPosition } from '../../../core/history/scenario';
import { june, may, placed, RELAYED, SEEN } from './unit-positions';

/**
 * Five German armies. No source available gives their headquarters evening by evening, so every
 * position is an estimate: the place where a situation map prints the army's name, on the few
 * evenings a map exists for. Every row comes from docs/research/france-unit-positions.md: change
 * that document first.
 */

const PLACEMENT = {
  'zh-TW':
    '標記放在態勢圖上印這個集團軍番號的地方，只表示它大約在哪一段戰線，不是司令部，所以一律標為約略位置。有圖的晚上才有記載，中間是直線推算。',
};

const USMA = ['usma-atlas'];
const BOX_NOTE = '圖上的番號是標籤，不是司令部的位置。';

function army(
  id: string,
  ordinal: number,
  name: string,
  englishName: string,
  positions: readonly UnitPosition[],
  placement = PLACEMENT,
): MilitaryUnit {
  return {
    id,
    name: { 'zh-TW': name, en: englishName },
    faction: 'german',
    type: 'army',
    ordinal,
    placement,
    interpolatesGaps: true,
    positions,
  };
}

const REGROUPED = {
  'zh-TW':
    PLACEMENT['zh-TW'] +
    '依哈爾德日記，這個集團軍在 5 月 31 日起調往南面的新戰線，準備第二階段的攻勢，之後不再出現在這張圖上。',
};

export const GERMAN_ARMIES: readonly MilitaryUnit[] = [
  army('german-18th-army', 18, '第 18 集團軍', '18th Army', [
    placed(
      may(10),
      6.18,
      51.62,
      '美國陸軍軍官學校的戰役圖：番號在德荷邊境的戈赫與亨內普之間，箭頭指向荷蘭。',
      RELAYED,
      USMA,
      BOX_NOTE,
    ),
    placed(
      may(21),
      4.76,
      51.38,
      '美國陸軍軍官學校 5 月 21 日的態勢圖：番號在布雷達與安特衛普之間。',
      SEEN,
      USMA,
      BOX_NOTE,
    ),
    placed(
      may(28),
      3.3,
      51.2,
      '讀自英國官方戰史 5 月 28 日晚的態勢圖：番號在布魯日與埃克洛之間。',
      RELAYED,
      ['ellis'],
      BOX_NOTE,
    ),
    placed(
      june(1),
      2.662,
      51.072,
      '讀自英國官方戰史 6 月 1 日晚的態勢圖：番號在弗爾訥一帶。哈爾德日記記 5 月 31 日起由它指揮對敦克爾克的圍攻。',
      RELAYED,
      ['ellis', 'halder'],
      BOX_NOTE,
    ),
  ]),
  army(
    'german-6th-army',
    6,
    '第 6 集團軍',
    '6th Army',
    [
      placed(
        may(10),
        6.1,
        51.0,
        '美國陸軍軍官學校的戰役圖：番號在馬斯垂克東北，亞琛與魯爾蒙德之間。哈爾德日記記它當天奉命強攻馬斯垂克。',
        RELAYED,
        ['usma-atlas', 'halder'],
        BOX_NOTE,
      ),
      placed(
        may(21),
        4.84,
        50.68,
        '美國陸軍軍官學校 5 月 21 日的態勢圖：番號在瓦夫爾與阿尼之間。',
        SEEN,
        USMA,
        BOX_NOTE,
      ),
      placed(
        may(28),
        3.27,
        50.83,
        '讀自英國官方戰史 5 月 28 日晚的態勢圖：番號在科特賴克與梅嫩之間。',
        RELAYED,
        ['ellis'],
        BOX_NOTE,
      ),
    ],
    REGROUPED,
  ),
  army(
    'german-4th-army',
    4,
    '第 4 集團軍',
    '4th Army',
    [
      placed(
        may(10),
        5.87,
        50.33,
        '美國陸軍軍官學校的戰役圖：番號在聖維特以西，阿登的北部。',
        SEEN,
        USMA,
        BOX_NOTE,
      ),
      placed(
        may(21),
        4.68,
        50.2,
        '美國陸軍軍官學校 5 月 21 日的態勢圖：番號在菲利普維爾一帶。',
        SEEN,
        USMA,
        BOX_NOTE,
      ),
      placed(
        may(28),
        2.7,
        50.48,
        '讀自英國官方戰史 5 月 28 日晚的態勢圖：番號在貝蒂訥與朗斯之間。',
        RELAYED,
        ['ellis'],
        BOX_NOTE,
      ),
    ],
    REGROUPED,
  ),
  army('german-12th-army', 12, '第 12 集團軍', '12th Army', [
    placed(
      may(10),
      6.0,
      50.17,
      '美國陸軍軍官學校的戰役圖：番號在阿登，巴斯托涅以北。',
      RELAYED,
      USMA,
      BOX_NOTE,
    ),
    placed(
      may(16),
      4.57,
      49.64,
      '美國陸軍軍官學校 5 月 16 日的態勢圖：番號在梅濟耶爾以南。',
      RELAYED,
      USMA,
      BOX_NOTE,
    ),
    placed(
      may(21),
      4.57,
      49.64,
      '美國陸軍軍官學校 5 月 21 日的態勢圖：番號在梅濟耶爾以南，勒泰勒與色當之間。',
      SEEN,
      USMA,
      BOX_NOTE,
    ),
    placed(
      june(4),
      4.66,
      49.61,
      '美國陸軍軍官學校 6 月 4 日的態勢圖：番號在勒泰勒與色當之間。哈爾德日記說它一直守著南面的戰線。',
      RELAYED,
      ['usma-atlas', 'halder'],
      BOX_NOTE,
    ),
  ]),
  army('german-16th-army', 16, '第 16 集團軍', '16th Army', [
    placed(
      may(10),
      6.0,
      49.86,
      '美國陸軍軍官學校的戰役圖：番號在盧森堡北部以東，比特堡以西。',
      RELAYED,
      USMA,
      BOX_NOTE,
    ),
    placed(
      may(16),
      5.8,
      49.8,
      '美國陸軍軍官學校 5 月 16 日的態勢圖：番號在阿爾隆以北。',
      RELAYED,
      USMA,
      BOX_NOTE,
    ),
    placed(
      may(21),
      5.7,
      49.69,
      '美國陸軍軍官學校 5 月 21 日的態勢圖：番號在阿爾隆一帶。',
      SEEN,
      USMA,
      BOX_NOTE,
    ),
    placed(
      june(4),
      5.5,
      49.55,
      '美國陸軍軍官學校 6 月 4 日的態勢圖：番號在維爾通與蒙梅迪一帶。',
      RELAYED,
      USMA,
      BOX_NOTE,
    ),
  ]),
];
