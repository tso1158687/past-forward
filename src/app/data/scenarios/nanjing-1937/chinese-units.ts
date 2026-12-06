import { MilitaryUnit } from '../../../core/history/scenario';
import { dec, nov, placed, RELAYED } from './unit-positions';

/**
 * The one Chinese piece: the Nanjing Garrison Command. The sources read give no division numbers
 * for the defenders, so no division is shown. Every row comes from
 * docs/research/nanjing-unit-positions.md: change that document first.
 */
export const CHINESE_UNITS: readonly MilitaryUnit[] = [
  {
    id: 'cn-nanjing-garrison',
    name: { 'zh-TW': '南京衛戍司令長官部', en: 'Nanjing Garrison Command' },
    faction: 'chinese',
    type: 'army-group',
    placement: {
      'zh-TW':
        '標記放在南京市區，不是任何一個指揮所；來源沒有指明城內的地點，也沒有記守軍各師的番號，所以只畫這一個標記。',
    },
    interpolatesGaps: true,
    positions: [
      placed(
        nov(27),
        118.779,
        32.044,
        '美國使館的電報記：外國人的例會上，衛戍司令唐生智（defense commander）說話；電報 11 月 28 日發出，同電另記蔣中正夫婦「昨晚」見面。《申報》記路透社 28 日電：唐生智「昨晚」接見外人，並聲明最高軍事當局擬死守首都。談話日定為 27 日晚，是由兩份文字推出的。',
        RELAYED,
        ['frus-1937-v3', 'shenbao'],
        '來源沒有指明城內的地點；標記放在南京市區。談話日期由電報發出時間與《申報》的「昨晚」推出。',
      ),
      placed(
        dec(12),
        118.779,
        32.044,
        '美國方面 12 日晚 9 時 10 分的電報記：南京的情況不明，但中國軍隊似乎仍據有該城。蔣中正 13 日的通電說，已令南京駐軍退守其他陣地。通電只寫 13 日發，沒有寫守軍哪一天離開。',
        RELAYED,
        ['frus-1937-v4', 'chiang-telegram-1937-12-13'],
        '來源沒有指明城內的地點；標記放在南京市區。撤退的日期與經過讀過的來源沒有記載。',
      ),
    ],
  },
];
