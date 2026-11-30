import { MilitaryUnit, UnitPosition } from '../../../core/history/scenario';
import { oct, placed, RELAYED, sept } from './unit-positions';

/**
 * The three infantry armies of Army Group Centre, placed at their headquarters flag in the 1942
 * General Staff atlas. Every row comes from the headquarters table of
 * docs/research/vyazma-unit-positions.md: change that document first.
 */

const PLACEMENT = {
  'zh-TW':
    '標記是集團軍司令部的旗在德軍圖集上的位置，不是它轄下各軍、各師所在。圖集只有九個晚上有圖；其餘各晚的位置是前後兩晚之間的推算。旗的位置是兩位讀圖者讀數的平均，誤差約十多公里。',
};

const ATLAS = ['okh-atlas'];

/** The flag stands by the same place name on each of these evenings. */
const flagAt = (
  days: readonly number[],
  lon: number,
  lat: number,
  atlasName: string,
  place: string,
): UnitPosition[] =>
  days.map((day) =>
    placed(
      day,
      lon,
      lat,
      `司令部的旗在${place}（圖集寫作 ${atlasName}）。兩位讀圖者讀到同一個地名。`,
      RELAYED,
      ATLAS,
    ),
  );

function army(
  id: string,
  ordinal: number,
  name: string,
  englishName: string,
  positions: readonly UnitPosition[][],
): MilitaryUnit {
  return {
    id,
    name: { 'zh-TW': name, en: englishName },
    faction: 'german',
    type: 'army',
    ordinal,
    placement: PLACEMENT,
    interpolatesGaps: true,
    positions: positions.flat(),
  };
}

export const GERMAN_ARMIES: readonly MilitaryUnit[] = [
  army('german-9th-army', 9, '第 9 集團軍', '9th Army', [
    flagAt(
      [sept(30), oct(1), oct(2), oct(4), oct(6), oct(7), oct(9), oct(13), oct(16)],
      32.22,
      55.25,
      'Tjapolowo',
      '佳波洛沃，杜霍夫希納以西',
    ),
  ]),
  army('german-4th-army', 4, '第 4 集團軍', '4th Army', [
    flagAt([sept(30), oct(1)], 32.0, 54.82, 'Smolensk', '斯摩稜斯克，和集團軍群的旗在一起'),
    flagAt([oct(2), oct(4)], 32.82, 53.95, 'Rosslawl', '羅斯拉夫爾'),
    flagAt([oct(6), oct(7)], 33.96, 54.4, 'Spass Demensk', '斯帕斯—傑緬斯克'),
    flagAt([oct(9), oct(13), oct(16)], 35.2, 54.75, 'Juchnoff', '尤赫諾夫'),
  ]),
  army('german-2nd-army', 2, '第 2 集團軍', '2nd Army', [
    flagAt(
      [sept(30), oct(1), oct(2), oct(4), oct(6), oct(7), oct(9), oct(13)],
      33.32,
      53.66,
      'Dubrowka',
      '杜布羅夫卡，羅斯拉夫爾與布良斯克之間',
    ),
    [
      placed(
        oct(16),
        34.27,
        53.2,
        '布良斯克（圖集寫作 Brjansk）多了一面「2.」的旗，杜布羅夫卡的那一面不見了，兩位讀圖者都這樣讀。把它當成第 2 集團軍的司令部是推斷：圖上沒有別的字可以證明。',
        RELAYED,
        ATLAS,
      ),
    ],
  ]),
];
