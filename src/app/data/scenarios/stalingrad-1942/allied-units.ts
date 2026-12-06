import { Faction, MilitaryUnit, UnitPosition, UnitType } from '../../../core/history/scenario';
import { RELAYED, dec, jul, nov, oct, placed } from './unit-positions';

/**
 * The Rumanian Third Army and the Italian Eighth Army, which held the Don front north and west of
 * the German Sixth Army. The sources place them by the stretch of river they held, so their
 * positions are estimates. Every row comes from docs/research/stalingrad-unit-positions.md:
 * change that document first.
 */

const MOSCOW_TO_STALINGRAD = ['ziemke-bauer-moscow-to-stalingrad'];

function allied(
  id: string,
  faction: Faction,
  type: UnitType,
  ordinal: number,
  name: string,
  englishName: string,
  placement: string,
  interpolatesGaps: boolean,
  positions: readonly UnitPosition[],
): MilitaryUnit {
  return {
    id,
    name: { 'zh-TW': name, en: englishName },
    faction,
    type,
    ordinal,
    placement: { 'zh-TW': placement },
    interpolatesGaps,
    positions,
  };
}

export const ALLIED_UNITS: readonly MilitaryUnit[] = [
  allied(
    'ro-3a',
    'romanian',
    'army',
    3,
    '羅馬尼亞第 3 集團軍',
    'Rumanian Third Army',
    '標記放在羅馬尼亞第 3 集團軍防守的頓河防線上來源寫到的一帶。它的防線在頓河上，來源沒有給起訖地點，標記放在那一帶的一點；11 月 19 日以後它的防線崩潰，來源沒有再寫它的位置。',
    true,
    [
      placed(
        oct(10),
        43.059,
        49.312,
        '官方戰史記：10 月 10 日，羅馬尼亞第 3 集團軍接下霍皮奧爾河以東的頓河防線。',
        RELAYED,
        MOSCOW_TO_STALINGRAD,
        '來源只說「霍皮奧爾河以東的頓河防線」；霍皮奧爾河口沒有查到座標，標記放在頓河防線上的克列茨卡亞，是那一帶的一點。',
      ),
      placed(
        nov(19),
        42.733,
        49.584,
        '官方戰史記：11 月 19 日，蘇軍第 5 坦克集團軍與第 21 集團軍的第一波攻擊下，羅馬尼亞第 3 集團軍幾乎崩潰。',
        RELAYED,
        MOSCOW_TO_STALINGRAD,
        '來源說的是第 3 集團軍的防線（蘇軍在綏拉菲莫維奇橋頭堡與克列茨卡亞以西出擊的兩處），沒有單一地點；標記放在綏拉菲莫維奇。',
      ),
    ],
  ),
  allied(
    'it-8a',
    'italian',
    'army',
    8,
    '義大利第 8 集團軍',
    'Italian Eighth Army',
    '標記放在義大利第 8 集團軍來源寫到的所在：7 月底是行軍經過的米列羅沃，12 月是頓河防線上被突破的一帶。這中間讀過的來源沒有寫它的位置，所以標記不推算，只在有記載的日子出現。',
    false,
    [
      placed(
        jul(29),
        40.397,
        48.938,
        '官方戰史記：義大利第 8 集團軍正經米列羅沃行軍，去接管巴甫洛夫斯克到霍皮奧爾河口之間的頓河防線，這樣保盧斯就能抽出兩個步兵師向東。',
        RELAYED,
        MOSCOW_TO_STALINGRAD,
        '來源只說「經米列羅沃」行軍中，沒有給當天的位置；標記放在米列羅沃。日期取這一段談 7 月底補給與兵力的上下文，沒有逐字寫「29 日」。',
      ),
      placed(
        dec(16),
        40.014,
        50.077,
        '官方戰史記：12 月 16 日，蘇軍第 6 集團軍與近衛第 1 集團軍打進義大利第 8 集團軍在頓河上、新卡利特瓦以東的防線。',
        RELAYED,
        MOSCOW_TO_STALINGRAD,
        '來源只說「新卡利特瓦以東」，沒有距離；標記放在新卡利特瓦。',
      ),
    ],
  ),
];
