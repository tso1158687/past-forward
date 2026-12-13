import { MilitaryUnit, UnitPosition, UnitType } from '../../../core/history/scenario';
import { dec, nov, placed, RELAYED } from './unit-positions';

/**
 * The Chinese pieces: the Nanjing Garrison Command, and the three formations that the catalogue of
 * Academia Historica places by number, by a town on the map and on two evenings. The catalogue
 * gives one line for each telegram: the line is the cataloguer's summary, and the telegrams
 * themselves could not be opened without an account. The author read every line used here in the
 * catalogue himself, but none of the telegrams, so those rows are `RELAYED`. Far more divisions
 * defended the city than are shown. Every row comes from docs/research/nanjing-unit-positions.md,
 * where each catalogue row has its number: change that document first.
 */

const CATALOGUE = ['drnh-catalogue'];

const FEW_PIECES =
  '有國軍棋子的只有南京衛戍司令長官部與三個部隊，守軍遠多於此：只畫國史館目錄的摘要裡同時有番號、找得到的地點與兩個以上日期的。沒有畫出來的不代表不在場。';
const PLACEMENT = `標記放在國史館目錄的摘要那一天寫到的地方，是這個部隊作戰或防守的地點，不是司令部。摘要是館方替電報寫的一行提要，電報本身沒有讀到。來源沒有記載的日子是直線推算；第一筆之前、最後一筆之後不顯示。${FEW_PIECES}`;

function fromCatalogue(
  id: string,
  type: UnitType,
  ordinal: number,
  name: string,
  englishName: string,
  positions: readonly UnitPosition[],
): MilitaryUnit {
  return {
    id,
    name: { 'zh-TW': name, en: englishName },
    faction: 'chinese',
    type,
    ordinal,
    placement: { 'zh-TW': PLACEMENT },
    interpolatesGaps: true,
    positions,
  };
}

/** A summary of one telegram in the catalogue: where it puts the unit, and what it says. */
const summary = (
  day: number,
  [lon, lat]: readonly [number, number],
  description: string,
  estimateNote?: string,
): UnitPosition =>
  placed(day, lon, lat, `國史館目錄的摘要：${description}`, RELAYED, CATALOGUE, estimateNote);

const JIAXING = [120.749, 30.762] as const;
const HUZHOU = [120.085, 30.894] as const;
const CHUNHUA = [118.929, 31.937] as const;
const CHUXIAN = [118.314, 32.303] as const;

export const CHINESE_UNITS: readonly MilitaryUnit[] = [
  {
    id: 'cn-nanjing-garrison',
    name: { 'zh-TW': '南京衛戍司令長官部', en: 'Nanjing Garrison Command' },
    faction: 'chinese',
    type: 'army-group',
    placement: {
      'zh-TW':
        '標記放在南京市區，不是任何一個指揮所；來源沒有指明城內的地點。12 月 14 日的標記在滁縣，出自國史館目錄的摘要，電報本身沒有讀到。守軍各師裡，只有摘要同時寫出番號、地點與兩個以上日期的才另外畫棋子。',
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
        '來源沒有指明城內的地點；標記放在南京市區。撤退的經過，讀過的只有國史館目錄裡的幾行摘要（見 12 月 14 日一筆）。',
      ),
      summary(
        dec(14),
        CHUXIAN,
        '唐生智、羅卓英 12 月 14 日的電報說，南京雨花臺與紫金山等地被日軍攻陷，原定分頭突圍也難實施，該部已撤至滁縣等地，並在六合、烏江分頭收容殘部。康澤 15 日的電報說唐生智已脫險到滁縣。蔣中正的事略稿本 13 日一則說法不同：深夜得報唐生智已到臨淮關。',
        '摘要寫「撤至滁縣等」；標記放在滁縣。',
      ),
    ],
  },
  fromCatalogue('cn-128d', 'division', 128, '第 128 師', '128th Division', [
    summary(
      nov(13),
      JIAXING,
      '顧家齊、戴季韜 12 月 3 日的電報報告第 128 師「嘉興戰役」11 月 10 日到 15 日官兵傷亡二千餘，以及武器的損失。這一筆是本章的第一天，在摘要所寫的幾天之內。',
      '摘要只說嘉興戰役，沒有說陣地在哪裡；標記放在嘉興。',
    ),
    summary(
      nov(15),
      JIAXING,
      '同一份電報；這一筆是摘要所寫戰役的最後一天。劉建緒 11 月 21 日的電報說，這個師在「乍平嘉方面」（摘要的寫法，這裡讀成乍浦、平湖、嘉興）的前進陣地受日軍主力進攻，已退守本陣地。日軍紀錄記 19 日占領嘉興。',
      '摘要只說嘉興戰役，沒有說陣地在哪裡；標記放在嘉興。',
    ),
  ]),
  fromCatalogue('cn-7c', 'corps', 7, '第 7 軍', '7th Corps', [
    summary(
      nov(22),
      HUZHOU,
      '張發奎 11 月 22 日給唐生智的電報說，奉命暫時指揮第 7 軍第 170 等師，在德清、吳興以北之線布防，拒止日軍西進。前一天蔣中正的條諭說，吳興是抗戰全局的重心，第 7 軍應死守陣地。',
      '摘要寫德清、吳興以北之線；標記放在湖州（吳興縣城）。',
    ),
    summary(
      nov(23),
      HUZHOU,
      '張發奎 11 月 23 日的電報說，據報第 7 軍陣地兩翼受損嚴重，中央尤甚；劉建緒同一天的電報說，南潯的日軍西進吳興，與第 7 軍激戰。徐啟明、周祖晃 26 日的電報報告，第 7 軍在吳興附近的陣地 24 日被擊破，部隊潰退。日軍紀錄記 24 日占領湖州。',
      '摘要寫吳興附近的陣地；標記放在湖州（吳興縣城）。',
    ),
  ]),
  fromCatalogue('cn-51d', 'division', 51, '第 51 師', '51st Division', [
    summary(
      dec(4),
      CHUNHUA,
      '王耀武 12 月 9 日的電報說，該師自 4 日晚起與兩倍的日軍在淳化鎮交戰五晝夜，守著陣地。摘要沒有寫番號；唐生智等 10 日的電報說，日軍主力連日進攻淳化鎮，第 51 師傷亡頗重，不能支持。',
    ),
    summary(
      dec(7),
      CHUNHUA,
      '同一份電報所說五晝夜的第四天。王耀武的電報另說，8 日七八百名日軍由左翼進攻，撤到鐵路之線布置。日軍紀錄記 8 日下午突破淳化鎮。',
      '這一天的位置是由「自 4 日晚起交戰五晝夜」推出的，摘要沒有逐日記。',
    ),
  ]),
];
