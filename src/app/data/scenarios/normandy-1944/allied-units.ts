import { Faction, MilitaryUnit, UnitPosition, UnitType } from '../../../core/history/scenario';
import { ALLIED_MAP_POSITIONS } from './allied-map-positions';
import { RELAYED, jun, placed, withMapSymbols } from './unit-positions';

/**
 * The American, British and Canadian divisions ashore in Normandy in June 1944.
 * - 6 June: where the official histories place the nine divisions that landed that day, written
 *   out below.
 * - 7 to 30 June: where the 12th Army Group situation map draws the division's symbol each
 *   evening, read by two groups of readers; generated (allied-map-positions.ts) and marked as
 *   estimates, because a symbol on a 1:500,000 sheet says only roughly where a division is.
 * A division is not on the map before its first position. Every row comes from
 * docs/research/normandy-unit-positions.md: change that document first.
 */

const HARRISON = ['harrison-cca'];
const ELLIS = ['ellis-victory'];
const STACEY = ['stacey-victory'];
const AFA_UTAH = ['afa-utah'];
const AFA_OMAHA = ['afa-omaha'];

const ON_THE_MAPS =
  '標記放在第 12 集團軍群每晚態勢圖上這個師的符號所在，只表示它大致在哪一帶；圖上讀不到的晚上是前後兩筆之間的直線推算。';

function allied(
  id: string,
  faction: Faction,
  type: UnitType,
  ordinal: number,
  name: string,
  englishName: string,
  placement: string,
  interpolatesGaps: boolean,
  stated: readonly UnitPosition[],
): MilitaryUnit {
  return {
    id,
    name: { 'zh-TW': name, en: englishName },
    faction,
    type,
    ordinal,
    placement: { 'zh-TW': stated.length > 0 ? `${placement}7 日起，${ON_THE_MAPS}` : placement },
    interpolatesGaps,
    positions: withMapSymbols(stated, ALLIED_MAP_POSITIONS[id] ?? []),
  };
}

/** A division the official histories do not place on 6 June: on the map from its first symbol. */
const fromTheMaps = (
  id: string,
  faction: Faction,
  type: UnitType,
  ordinal: number,
  name: string,
  englishName: string,
): MilitaryUnit =>
  allied(
    id,
    faction,
    type,
    ordinal,
    name,
    englishName,
    `${ON_THE_MAPS}符號第一次出現在陸上以前不顯示。`,
    true,
    [],
  );

export const ALLIED_UNITS: readonly MilitaryUnit[] = [
  allied(
    'us-4',
    'american',
    'division',
    4,
    '美國第 4 步兵師',
    'US 4th Infantry Division',
    '標記放在第 4 師 6 月 6 日的師指揮所所在的歐杜維爾拉于貝爾。',
    true,
    [
      placed(
        jun(6),
        -1.242,
        49.411,
        '《Utah Beach to Cherbourg》記：6 月 6 日傍晚與午夜，第 4 師的師部（指揮所）在歐杜維爾拉于貝爾。美國陸軍官方戰史記：第 12 團到了第 502 傘兵團的左側，後者在伯茲維爾奧普蘭附近守著第 101 空降師的北翼；第 22 團停在聖熱爾曼德瓦爾維爾一帶，第 8 團第 1 營到蒂爾克維爾。標記放在歐杜維爾拉于貝爾。',
        RELAYED,
        [...HARRISON, ...AFA_UTAH],
        '標記取今日歐杜維爾拉于貝爾村的位置，是約略位置。',
      ),
    ],
  ),
  allied(
    'us-82ab',
    'american',
    'airborne-division',
    82,
    '美國第 82 空降師',
    'US 82nd Airborne Division',
    '標記放在第 82 空降師 6 月 6 日結束時據守的聖梅爾埃格利斯一帶，來源沒有寫師部確切所在。',
    true,
    [
      placed(
        jun(6),
        -1.318,
        49.409,
        '美國陸軍官方戰史記：6 月 6 日結束時，第 82 空降師據守聖梅爾埃格利斯一帶，在第 7 軍灘頭之外，與第 101 空降師和第 4 師沒有接觸；雷夫特遣隊在勒福爾日一帶過夜。標記放在聖梅爾埃格利斯。',
        RELAYED,
        HARRISON,
        '來源寫的是全師「在聖梅爾埃格利斯一帶」，沒有寫師部確切位置，標記取聖梅爾埃格利斯鎮中心，是約略位置。',
      ),
    ],
  ),
  allied(
    'us-101ab',
    'american',
    'airborne-division',
    101,
    '美國第 101 空降師',
    'US 101st Airborne Division',
    '標記放在第 101 空降師 6 月 6 日設師指揮所的伊斯維爾附近；來源沒有另寫當晚師部是否移動。',
    true,
    [
      placed(
        jun(6),
        -1.263,
        49.372,
        '美國陸軍官方戰史記：6 月 6 日，第 501 團第 3 營與師部約 300 人在伊斯維爾附近設指揮所。《Utah Beach to Cherbourg》記：D 日結束時，第 502 團守富卡維爾一帶，拉巴凱特水閘已佔領，但不穩固。標記放在伊斯維爾。',
        RELAYED,
        [...HARRISON, ...AFA_UTAH],
        '來源寫師指揮所設在伊斯維爾附近（6 時已從那裡派出部隊），當晚沒有另寫師部位置，標記取伊斯維爾鎮中心，是約略位置。',
      ),
    ],
  ),
  allied(
    'us-1',
    'american',
    'division',
    1,
    '美國第 1 步兵師',
    'US 1st Infantry Division',
    '標記放在第 1 師 6 月 6 日 19 時之後的師指揮所（E-1 谷口入口）。',
    true,
    [
      placed(
        jun(6),
        -0.876,
        49.359,
        '《Omaha Beachhead》記：6 月 6 日 19 時，師長休伯納與指揮組上岸，師指揮所在 E-1 谷口入口；第 18 團第 2 營入夜在科勒維爾南面高地邊緣。標記放在濱海聖洛朗。',
        RELAYED,
        AFA_OMAHA,
        '來源寫的是師指揮所在 E-1 谷口入口，海灘谷口沒有單獨座標，標記取谷口所屬的濱海聖洛朗鎮中心當參考點。',
      ),
    ],
  ),
  allied(
    'us-29',
    'american',
    'division',
    29,
    '美國第 29 步兵師',
    'US 29th Infantry Division',
    '標記放在第 29 師師長格哈特 6 月 6 日傍晚上岸後設的指揮所（維耶維爾谷口附近）。',
    true,
    [
      placed(
        jun(6),
        -0.905,
        49.374,
        '《Omaha Beachhead》記：6 月 6 日傍晚師長格哈特上岸，指揮所設在維耶維爾谷口附近；第 115 團第 2 營在濱海聖洛朗南面過夜，第 175 團 7 日才登陸。標記放在維耶維爾。',
        RELAYED,
        AFA_OMAHA,
        '來源寫的是指揮所在維耶維爾谷口附近，標記取維耶維爾鎮中心當參考點。',
      ),
    ],
  ),
  allied(
    'gb-3',
    'british',
    'division',
    3,
    '英國第 3 步兵師',
    'British 3rd Infantry Division',
    '標記放在第 3 師第 9 旅 6 月 6 日夜的高地陣地，來源沒有寫師部在哪、只寫各旅位置，所以是估計。',
    true,
    [
      placed(
        jun(6),
        -0.343,
        49.258,
        '英國官方戰史記：6 月 6 日夜，第 3 師第 9 旅在丹河畔佩里耶（Périers-sur-le-Dan）與聖歐班達爾克奈之間的高地，前方是第 185 旅，後方的第 8 旅集中在埃爾芒維爾一帶。標記放在丹河畔佩里耶（Périers-sur-le-Dan）。',
        RELAYED,
        ELLIS,
        '來源沒有寫第 3 師師部在哪、只寫各旅位置，標記取居中的第 9 旅所在高地兩個村之一的丹河畔佩里耶（Périers-sur-le-Dan），是約略位置。',
      ),
    ],
  ),
  allied(
    'gb-6ab',
    'british',
    'airborne-division',
    6,
    '英國第 6 空降師',
    'British 6th Airborne Division',
    '標記放在第 6 空降師 6 月 6 日夜奧恩河東岸橋頭堡的朗維爾一帶，來源沒有寫師部位置，所以是估計。',
    true,
    [
      placed(
        jun(6),
        -0.256,
        49.232,
        '英國官方戰史記：6 月 6 日夜，空降師守奧恩河東岸橋頭堡，傘兵陣地在下朗維爾（le Bas de Ranville），加拿大傘兵營守勒梅斯尼爾十字路口，德軍仍占布雷維爾。標記放在朗維爾。',
        RELAYED,
        ELLIS,
        '來源沒有寫第 6 空降師師部在哪，只寫傘兵陣地在下朗維爾與勒馬里凱（le Mariquet），標記取朗維爾鎮中心當橋頭堡的參考點。',
      ),
    ],
  ),
  allied(
    'gb-50',
    'british',
    'division',
    50,
    '英國第 50 步兵師',
    'British 50th Infantry Division',
    '標記放在第 50 師第 151 旅先頭部隊 6 月 6 日夜奉令停下的索梅維厄一帶，來源沒有寫師部在哪、只寫各旅位置，所以是估計。',
    true,
    [
      placed(
        jun(6),
        -0.646,
        49.294,
        '英國官方戰史記：6 月 6 日夜，第 50 師第 151 旅先頭部隊奉令在索梅維厄一帶過夜，第 69 旅到庫隆，第 56 旅先頭到沃舒爾奧爾。標記放在索梅維厄。',
        RELAYED,
        ELLIS,
        '來源沒有寫第 50 師師部在哪、只寫各旅位置，標記取居中的第 151 旅停下過夜的索梅維厄鎮中心，是約略位置。',
      ),
    ],
  ),
  allied(
    'ca-3',
    'canadian',
    'division',
    3,
    '加拿大第 3 步兵師',
    'Canadian 3rd Infantry Division',
    '標記放在加拿大第 3 師師部，6 月 6 日師長上岸後設在貝爾尼耶爾的一座小果園。',
    true,
    [
      placed(
        jun(6),
        -0.422,
        49.332,
        '加拿大官方戰史記：6 月 6 日 11 時 45 分師長離艦後，師部設在貝爾尼耶爾一座小果園；21 時 15 分令第 7 旅守勒弗雷訥卡米利一帶、第 8 旅守科隆比塔翁一帶。標記放在貝爾尼耶爾。',
        RELAYED,
        STACEY,
      ),
    ],
  ),
  fromTheMaps('us-2', 'american', 'division', 2, '美國第 2 步兵師', 'US 2nd Infantry Division'),
  fromTheMaps('us-9', 'american', 'division', 9, '美國第 9 步兵師', 'US 9th Infantry Division'),
  fromTheMaps('us-30', 'american', 'division', 30, '美國第 30 步兵師', 'US 30th Infantry Division'),
  fromTheMaps('us-79', 'american', 'division', 79, '美國第 79 步兵師', 'US 79th Infantry Division'),
  fromTheMaps('us-83', 'american', 'division', 83, '美國第 83 步兵師', 'US 83rd Infantry Division'),
  fromTheMaps('us-90', 'american', 'division', 90, '美國第 90 步兵師', 'US 90th Infantry Division'),
  fromTheMaps(
    'us-2ad',
    'american',
    'armoured-division',
    2,
    '美國第 2 裝甲師',
    'US 2nd Armored Division',
  ),
  fromTheMaps(
    'us-3ad',
    'american',
    'armoured-division',
    3,
    '美國第 3 裝甲師',
    'US 3rd Armored Division',
  ),
  fromTheMaps(
    'gb-7ad',
    'british',
    'armoured-division',
    7,
    '英國第 7 裝甲師',
    'British 7th Armoured Division',
  ),
  fromTheMaps(
    'gb-11ad',
    'british',
    'armoured-division',
    11,
    '英國第 11 裝甲師',
    'British 11th Armoured Division',
  ),
  fromTheMaps(
    'gb-15',
    'british',
    'division',
    15,
    '英國第 15 步兵師',
    'British 15th Infantry Division',
  ),
  fromTheMaps(
    'gb-43',
    'british',
    'division',
    43,
    '英國第 43 步兵師',
    'British 43rd Infantry Division',
  ),
  fromTheMaps(
    'gb-49',
    'british',
    'division',
    49,
    '英國第 49 步兵師',
    'British 49th Infantry Division',
  ),
  fromTheMaps(
    'gb-51',
    'british',
    'division',
    51,
    '英國第 51 步兵師',
    'British 51st Infantry Division',
  ),
];
