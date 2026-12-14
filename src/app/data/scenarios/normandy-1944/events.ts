import { HistoricalEvent } from '../../../core/history/historical-event';
import { jun } from './unit-positions';

/**
 * Event nodes of the Normandy 1944 chapter, in chronological order. Day 0 is 6 June 1944.
 *
 * Every statement here follows docs/research/normandy-events-verified.md, which records what each
 * source says, the quotations that were checked and where the sources disagree. Events whose
 * sources disagree are marked 'disputed'. Do not add or change a fact here without updating that
 * document first.
 *
 * `prisoners-killed` has rules of its own (the document's "殺害戰俘的一個節點"): it holds only
 * sentences of the Canadian official history, each attributed, the figures side by side, and it is
 * changed only by someone who has read the passage.
 *
 * The German side is told through the Allied official histories, which rest on German war diaries
 * and post-war manuscripts; no German record was read first-hand apart from the naval war diary.
 * Coordinates are present-day locations. Camera distances are a presentation choice: far enough
 * that every place of the event is in view.
 */
export const NORMANDY_EVENTS: readonly HistoricalEvent[] = [
  {
    id: 'american-airborne',
    startDay: jun(6),
    title: { 'zh-TW': '美國第 82、第 101 空降師夜間空降科唐坦' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，第 82、第 101 空降師的 6 個傘兵團、超過 13,000 人，搭約 925 架 C-47，6 月 6 日凌晨在海灘登陸前五小時夜間跳傘。該書記第 82 空降師的空降遠不理想，第 507 傘兵團散落很廣，第 508 傘兵團不少人落在梅德列河以東，第 505 傘兵團降在聖梅爾埃格利斯西北，該書說它是所有空降部隊裡降得最好的之一，其第 3 營 4 時 30 分佔領該鎮。第 101 空降師的空降也不好，約 1,500 人陣亡或被俘；兩本官方戰史都記該師日終只集結約 2,500 人，原本跳傘的有 6,600 人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '聖梅爾埃格利斯的時刻，《Utah Beach to Cherbourg》記 4 時 30 分佔領、9 時 30 分全鎮清乾淨；美國陸軍官方戰史《Cross-Channel Attack》只寫破曉前陷落。兩個師實際的落點範圍，來源的附圖未取得，地圖不標落點，只標聖梅爾埃格利斯與歐杜維爾拉于貝爾，座標取今日同名村落的位置。',
    },
    places: [
      {
        name: { 'zh-TW': '聖梅爾埃格利斯', en: 'Sainte-Mère-Église' },
        location: { lon: -1.318, lat: 49.409 },
      },
      {
        name: { 'zh-TW': '歐杜維爾拉于貝爾', en: 'Audouville-la-Hubert' },
        location: { lon: -1.242, lat: 49.411 },
      },
    ],
    camera: { target: { lon: -1.28, lat: 49.41 }, distanceKm: 25 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'british-airborne',
    startDay: jun(6),
    title: { 'zh-TW': '英國第 6 空降師在奧恩河奪橋並毀梅維爾砲台' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 6 日午夜過後數分鐘，牛津郡與白金漢郡輕步兵團第 2 營的突擊小組乘六架霍薩滑翔機越過法國海岸。貝努維爾橋完整奪取，另兩架滑翔機降在朗維爾橋一百五十碼外，也很快奪下，十五分鐘內兩座橋都在手中。第 9 傘兵營的任務是毀掉梅維爾砲台，成功信號在 4 時 45 分發出，守軍被制服，砲（75 毫米）被破壞。天亮時，迪沃河上有三座橋，以及瓦拉維爾附近支流上的一座橋，已經炸斷。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '美國陸軍官方戰史也寫第 6 空降師的兩個傘兵旅完成了奪取貝努維爾的橋與毀梅維爾砲台的任務，與英國官方戰史一致。滑翔機降落的細節與成功信號的時刻取自英國官方戰史。加拿大官方戰史也寫迪沃河上的橋被炸毀；突擊小組的兵力兩本不同，英國的一本寫五個排，加拿大的一本寫六個排。座標取今日的貝努維爾橋（飛馬橋）、朗維爾村與梅維爾砲台；迪沃河各橋沒有座標，不標。',
    },
    places: [
      {
        name: { 'zh-TW': '貝努維爾橋（飛馬橋）', en: 'Pegasus Bridge' },
        location: { lon: -0.274, lat: 49.242 },
      },
      {
        name: { 'zh-TW': '朗維爾', en: 'Ranville' },
        location: { lon: -0.256, lat: 49.232 },
      },
      {
        name: { 'zh-TW': '梅維爾砲台', en: 'Batterie de Merville' },
        location: { lon: -0.198, lat: 49.269 },
      },
    ],
    camera: { target: { lon: -0.236, lat: 49.251 }, distanceKm: 25 },
    sourceIds: ['ellis-victory', 'harrison-cca', 'stacey-victory'],
  },
  {
    id: 'utah-beach',
    startDay: jun(6),
    title: { 'zh-TW': '美國第 4 步兵師在猶他海灘登陸' },
    summary: {
      'zh-TW':
        '6 月 6 日，美國第 4 步兵師在猶他海灘登陸，第一波預定 6 時 30 分上岸。《Utah Beach to Cherbourg》記，除了海上幾發空爆砲彈，沒有敵軍抵抗，登陸點在出口 2 兩側，比預定的位置偏南約 2,000 碼；另一本官方戰史《Cross-Channel Attack》記偏南近 2,000 碼。前一書記全師除一個野戰砲兵營外，15 小時內全部上岸，到 6 日止共有超過 20,000 人與 1,700 輛車上岸，全師傷亡 197 人，其中 60 人是海上損失而失蹤；後一書記傷亡少於 200 人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本的傷亡數字寫法不同，一本是 197 人，一本是少於 200 人，並不矛盾，這裡不相加。偏南的距離一本寫約 2,000 碼，一本寫近 2,000 碼。20,000 人與 1,700 輛車是猶他海灘全部上岸的部隊，同段列出第 4 師以外的單位，來源沒有單獨給第 4 師的人數。座標取今日海灘條目的中心位置。',
    },
    places: [
      { name: { 'zh-TW': '猶他海灘', en: 'Utah Beach' }, location: { lon: -1.175, lat: 49.416 } },
    ],
    camera: { target: { lon: -1.175, lat: 49.416 }, distanceKm: 15 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'omaha-beach',
    startDay: jun(6),
    title: { 'zh-TW': '美國第 1 步兵師與第 116 團在奧馬哈登陸' },
    summary: {
      'zh-TW':
        '6 月 6 日 6 時 30 分，美國第 5 軍以第 1 步兵師領頭，兩個團並排登陸奧馬哈海灘，右邊的第 116 團從第 29 步兵師配屬而來。《Omaha Beachhead》記第一波有 96 輛戰車、特種工兵任務部隊與 8 個突擊步兵連（1,450 人）；《Cross-Channel Attack》記德軍第 84 軍與第 7 軍團大半天都以為登陸被擋在水邊。日終第 5 軍在濱海聖洛朗與科勒維爾之間的窄帶上，最深不到 1.5 英里，該書記當天傷亡約 2,000 人；《Omaha Beachhead》依後來修正的報表，記約 3,000 人。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '傷亡兩本不同：《Cross-Channel Attack》約 2,000 人，註腳自承是推測，並引第 5 軍戰史的 2,374 人（第 1 師 1,190、第 29 師 743、軍部直屬 441）；《Omaha Beachhead》依後來修正的報表約 3,000 人。口徑不同，不相加。座標取今日同名村落的位置。',
    },
    places: [
      {
        name: { 'zh-TW': '奧馬哈海灘', en: 'Omaha Beach' },
        location: { lon: -0.869, lat: 49.369 },
      },
      {
        name: { 'zh-TW': '濱海聖洛朗', en: 'Saint-Laurent-sur-Mer' },
        location: { lon: -0.876, lat: 49.359 },
      },
      {
        name: { 'zh-TW': '科勒維爾', en: 'Colleville-sur-Mer' },
        location: { lon: -0.844, lat: 49.348 },
      },
    ],
    camera: { target: { lon: -0.863, lat: 49.359 }, distanceKm: 25 },
    sourceIds: ['harrison-cca', 'afa-omaha'],
  },
  {
    id: 'pointe-du-hoc',
    startDay: jun(6),
    endDay: jun(8),
    title: { 'zh-TW': '遊騎兵攀上奧克角，砲在內陸被找到並破壞' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史《Cross-Channel Attack》記，遊騎兵第 2 營三個連在魯德爾（Rudder）中校指揮下，6 月 6 日因船隻東漂遲了 40 分鐘上岸，用繩索和梯子登上奧克角的崖。兩本官方戰史都記砲位是空的；《Omaha Beachhead》記約 9 時兩名遊騎兵在內陸離公路 200 碼的小路找到 5 門砲，用燃燒手榴彈等破壞。《Cross-Channel Attack》另記德軍第 914 團第 1 營連續反攻，遊騎兵被圍兩天，戰力剩約 90 人；兩本都記中午前解圍，《Omaha Beachhead》寫明是 8 日。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '《Omaha Beachhead》記 8 日中午前肅清奧克角；《Cross-Channel Attack》也記中午前解圍，該句沒有寫日期，8 日是依上下文推出。登陸時的傷亡，《Cross-Channel Attack》記 30 至 40 人，本節不寫。座標取今日岬角條目的位置。',
    },
    places: [
      { name: { 'zh-TW': '奧克角', en: 'Pointe du Hoc' }, location: { lon: -0.989, lat: 49.398 } },
    ],
    camera: { target: { lon: -0.989, lat: 49.398 }, distanceKm: 15 },
    sourceIds: ['harrison-cca', 'afa-omaha'],
  },
  {
    id: 'gold-beach',
    startDay: jun(6),
    title: { 'zh-TW': '英國第 50 步兵師在黃金海灘登陸，6 日夜攻下阿羅芒什' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 6 日，英國第 50 步兵師的兩個突擊旅（第 231 旅與第 69 旅）在黃金區登陸，第 151 旅與第 56 旅約 11 時起接著上岸，全師在中午過後不久都在岸上。阿羅芒什的西半部在砲擊後攻下，約 21 時才肅清。當晚第 56 旅的前鋒推進到沃舒爾奧爾，午夜前占住奧爾河橋，巴約尚未攻下；第 151 旅的先頭約 20 時 30 分到達巴約至卡昂的公路；第 69 旅推進最深，到達庫隆與布雷西。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '各旅當晚的位置只有英國官方戰史一本寫得詳細。加拿大官方戰史的概述只說傍晚第 50 師已逼近巴約與巴約至卡昂的公路，也還沒有接上奧馬哈的美軍，與英國官方戰史沒有衝突。座標取今日阿內勒與阿羅芒什鎮的位置，不是灘頭；沃舒爾奧爾、庫隆、布雷西沒有座標，不標。',
    },
    places: [
      {
        name: { 'zh-TW': '阿內勒', en: 'Asnelles' },
        location: { lon: -0.583, lat: 49.338 },
      },
      {
        name: { 'zh-TW': '阿羅芒什', en: 'Arromanches-les-Bains' },
        location: { lon: -0.623, lat: 49.339 },
      },
    ],
    camera: { target: { lon: -0.603, lat: 49.339 }, distanceKm: 20 },
    sourceIds: ['ellis-victory', 'stacey-victory'],
  },
  {
    id: 'juno-beach',
    startDay: jun(6),
    title: { 'zh-TW': '加拿大第 3 步兵師在朱諾海灘登陸並向內陸推進' },
    summary: {
      'zh-TW':
        '加拿大官方戰史記，加拿大第 3 步兵師的 H 時是第 7 旅 7 時 45 分、第 8 旅 7 時 55 分。英國官方戰史記，第 7 旅在庫爾瑟勒港兩側上岸，庫爾瑟勒鎮到下午才攻下。英國官方戰史記，入夜時，第 7 旅停在克勒伊南方高地等處，第 9 旅的前鋒到達維隆萊比松外圍。英國官方戰史另記，加拿大軍與英國第 3 步兵師之間還隔約兩英里半，加拿大官方戰史也寫兩軍到入夜時還沒有接上。加拿大官方戰史記，第 3 師海運部隊 6 日陣亡或傷重而死 340、受傷（含「戰鬥傷害」）574、被俘 47；英國官方戰史估計，英軍與加軍的海運登陸部隊傷亡約三千人，其中約三分之一是加軍。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '傷亡數字兩本口徑不同：加拿大官方戰史數的是第 3 師海運部隊的陣亡、受傷、被俘，英國官方戰史是估計，範圍是英軍與加軍的海運登陸部隊，兩者不相加、不換算。加拿大官方戰史另記，全加拿大軍 6 日的損失（含陣亡、受傷、被俘）是 1074。H 時兩本不同：英國官方戰史寫朱諾是 7 時 35 分與 7 時 45 分，加拿大官方戰史寫兩個突擊群各再延後十分鐘，最後是 7 時 45 分與 7 時 55 分。座標取今日同名村鎮。',
    },
    places: [
      {
        name: { 'zh-TW': '庫爾瑟勒', en: 'Courseulles-sur-Mer' },
        location: { lon: -0.458, lat: 49.333 },
      },
      {
        name: { 'zh-TW': '克勒伊', en: 'Creully' },
        location: { lon: -0.539, lat: 49.284 },
      },
      {
        name: { 'zh-TW': '維隆萊比松', en: 'Villons-les-Buissons' },
        location: { lon: -0.409, lat: 49.24 },
      },
    ],
    camera: { target: { lon: -0.474, lat: 49.287 }, distanceKm: 30 },
    sourceIds: ['stacey-victory', 'ellis-victory'],
  },
  {
    id: 'sword-beach',
    startDay: jun(6),
    title: { 'zh-TW': '英國第 3 步兵師在寶劍海灘登陸並向卡昂推進' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 6 日約 7 時 30 分，英國第 3 步兵師第 8 旅最先上岸的是南蘭開夏團與東約克郡團的前導連，南蘭開夏團在 9 時前佔領埃爾芒維爾。傍晚，該師決定在比耶維爾與貝維爾過夜，離卡昂約三英里。美國陸軍官方戰史記，德軍第 21 裝甲師到 16 時才能出擊，一個營打到克雷塞龍，一部到海岸，黃昏前停止攻擊。加拿大官方戰史記，福伊希廷格後來說有一群戰車到利翁的海邊，該書寫道己方的證據不支持這個說法，英軍也沒有在這一帶與德軍戰車接觸的紀錄。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '登陸時刻：英國官方戰史寫約 7 時 30 分，蒙哥馬利的報告寫 H 時 7 時 25 分。離卡昂的距離：英國官方戰史寫約三英里，美國陸軍官方戰史寫約兩英里。德軍戰車到海岸只有德方說法，加拿大官方戰史寫己方的證據不支持，英軍也沒有接觸紀錄。比耶維爾與貝維爾沒有座標，不標；座標取今日埃爾芒維爾與利翁。',
    },
    places: [
      {
        name: { 'zh-TW': '埃爾芒維爾', en: 'Hermanville-sur-Mer' },
        location: { lon: -0.314, lat: 49.284 },
      },
      {
        name: { 'zh-TW': '利翁', en: 'Lion-sur-Mer' },
        location: { lon: -0.319, lat: 49.301 },
      },
    ],
    camera: { target: { lon: -0.316, lat: 49.293 }, distanceKm: 20 },
    sourceIds: ['ellis-victory', 'montgomery-despatch', 'harrison-cca', 'stacey-victory'],
  },
  {
    id: 'german-reserves',
    startDay: jun(6),
    title: { 'zh-TW': '倫德斯特下令調動預備裝甲師，統帥部到下午才放行' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史依德軍戰後手稿記，倫德斯特在 6 月 6 日 3 時 30 分至 4 時之間下令黨衛軍第 12 裝甲師立即向卡昂移動，裝甲教導師準備移動。兩師屬國防軍最高統帥部預備隊，他先下令再通知請求核准，沒有獲准。約 7 時 30 分約德爾通知，要等希特勒的命令才能投入；第 12 師停在利雪，裝甲教導師不動。同書記，希特勒 16 時才下令兩師投入戰鬥，第 21 裝甲師在 5 時由 B 集團軍群交第 7 軍團指揮。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '時刻各書不同。下令：美國陸軍官方戰史記 3 時 30 分至 4 時，英國官方戰史記 5 時前。被拒：美國陸軍官方戰史記約 7 時 30 分，英國官方戰史記 10 時通知第 12 師可動、裝甲教導師不動。放行：美國陸軍官方戰史記 16 時，英國官方戰史記約 14 時 30 分。第 21 裝甲師：英國官方戰史記 7 時歸第 84 軍。下令地點來源未寫，地圖標預備隊被調往的卡昂與停下的利雪。',
    },
    places: [
      {
        name: { 'zh-TW': '卡昂', en: 'Caen' },
        location: { lon: -0.371, lat: 49.182 },
      },
      {
        name: { 'zh-TW': '利雪', en: 'Lisieux' },
        location: { lon: 0.226, lat: 49.146 },
      },
    ],
    camera: { target: { lon: -0.073, lat: 49.164 }, distanceKm: 60 },
    sourceIds: ['harrison-cca', 'ellis-victory'],
  },
  {
    id: 'd-day-evening',
    startDay: jun(6),
    title: { 'zh-TW': '6 月 6 日入夜，盟軍五處灘頭尚未連成一片' },
    summary: {
      'zh-TW':
        '英國官方戰史依計算記，6 月 6 日當天從海上上岸的盟軍超過 13 萬人，另有空降部隊 2 萬 3 千餘人，共 15 萬 6 千餘人。灘頭尚未連成一片：英國官方戰史記，美國第 7 軍在猶他的灘頭還沒有向西過梅德列河，也沒有向南連到奧馬哈；加拿大官方戰史記，英國第 3 師與加拿大第 3 師之間有大缺口。美國陸軍官方戰史記，奧馬哈一帶縱深不超過 1.5 英里。英國官方戰史記，英加海上部隊傷亡約 3 千，美軍空降與海上合計約 6 千。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '上岸人數只用了英國官方戰史這一組。傷亡各書算法不同，並列不相加：加拿大官方戰史記盟軍陸軍損失約 9000 人（含陣亡、負傷、被俘），美國陸軍官方戰史記美國第 5 軍約 2,000 人，《Omaha Beachhead》記第 5 軍約 3,000 人。座標取今日五處海灘的位置，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '猶他海灘', en: 'Utah Beach' },
        location: { lon: -1.175, lat: 49.416 },
      },
      {
        name: { 'zh-TW': '奧馬哈海灘', en: 'Omaha Beach' },
        location: { lon: -0.869, lat: 49.369 },
      },
      {
        name: { 'zh-TW': '黃金海灘', en: 'Gold Beach' },
        location: { lon: -0.567, lat: 49.343 },
      },
      {
        name: { 'zh-TW': '朱諾海灘', en: 'Juno Beach' },
        location: { lon: -0.453, lat: 49.336 },
      },
      {
        name: { 'zh-TW': '寶劍海灘', en: 'Sword Beach' },
        location: { lon: -0.321, lat: 49.306 },
      },
    ],
    camera: { target: { lon: -0.748, lat: 49.361 }, distanceKm: 110 },
    sourceIds: ['ellis-victory', 'stacey-victory', 'harrison-cca', 'afa-omaha'],
  },
  {
    id: 'bayeux',
    startDay: jun(7),
    title: { 'zh-TW': '英國第 50 步兵師第 56 旅進入巴約' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 6 日，英國第 50 步兵師第 56 旅集結後用四到五小時前進約三英里，幾乎沒有遇到抵抗；晚上前鋒推進到沃舒爾奧爾，午夜前占住奧爾河橋，巴約尚未攻下。第 151 旅的先頭約 20 時 30 分到達巴約至卡昂的公路。6 月 7 日，第 56 旅攻下巴約。美國陸軍官方戰史記，7 日上午第 56 旅的兩個營進入巴約，中午前肅清全城；7 日夜裡，巴約以東就算還有德軍，也只是殘部。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本官方戰史都寫巴約在 7 日攻下，沒有衝突。進入的時刻（上午進入、中午前肅清）只有美國陸軍官方戰史寫，英國官方戰史在這處只寫 7 日。座標取今日巴約市區；沃舒爾奧爾沒有座標，不標。',
    },
    places: [
      {
        name: { 'zh-TW': '巴約', en: 'Bayeux' },
        location: { lon: -0.703, lat: 49.279 },
      },
    ],
    camera: { target: { lon: -0.703, lat: 49.279 }, distanceKm: 15 },
    sourceIds: ['ellis-victory', 'harrison-cca'],
  },
  {
    id: 'canadians-12ss',
    startDay: jun(7),
    endDay: jun(8),
    title: { 'zh-TW': '加拿大軍與黨衛軍第 12 裝甲師在奧蒂至皮托一帶交戰' },
    summary: {
      'zh-TW':
        '加拿大官方戰史記，6 月 7 日中午前，加拿大第 3 步兵師第 7 旅的皇家溫尼伯步槍團到達皮托，里賈納步槍團到達布雷特維爾與諾雷；第 9 旅的前衛在 11 時 50 分前佔領比隆，隨後攻下奧蒂。加拿大官方戰史記，黨衛軍第 12 裝甲師下午才到戰場，先頭由庫爾特·邁爾率領。比隆，加拿大官方戰史記下午稍晚被德軍奪走、經反擊奪回，英國官方戰史記德軍戰車被擊退、日落後成為雙方之間的無人地帶。加拿大官方戰史記，8 日皮托一度失守，晚上 8 時 30 分的反擊把它奪回。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '比隆兩本說法不同：加拿大官方戰史寫比隆下午稍晚被奪、再被奪回；英國官方戰史寫德軍戰車打到村邊被擊退，日落後比隆成為無人地帶。第 7 旅的位置兩本也略有不同，英國官方戰史寫在諾雷只設前哨。德軍一側只經兩本官方戰史轉述。',
    },
    places: [
      { name: { 'zh-TW': '比隆', en: 'Buron' }, location: { lon: -0.426, lat: 49.219 } },
      {
        name: { 'zh-TW': '奧蒂', en: 'Authie' },
        location: { lon: -0.432, lat: 49.206 },
      },
      {
        name: { 'zh-TW': '皮托', en: 'Putot-en-Bessin' },
        location: { lon: -0.541, lat: 49.212 },
      },
      {
        name: { 'zh-TW': '布雷特維爾', en: "Bretteville-l'Orgueilleuse" },
        location: { lon: -0.514, lat: 49.211 },
      },
      {
        name: { 'zh-TW': '諾雷', en: 'Norrey-en-Bessin' },
        location: { lon: -0.513, lat: 49.198 },
      },
    ],
    camera: { target: { lon: -0.487, lat: 49.205 }, distanceKm: 25 },
    sourceIds: ['stacey-victory', 'ellis-victory'],
  },
  {
    id: 'prisoners-killed',
    startDay: jun(7),
    endDay: jun(8),
    title: { 'zh-TW': '加拿大官方戰史記：已投降的加拿大士兵被黨衛軍部隊殺害' },
    summary: {
      'zh-TW':
        '加拿大官方戰史記：6 月 7 日，一些已經投降的加拿大士兵被黨衛軍部隊殺害；日後對庫爾特·邁爾提出的控訴中，有一項載明 6 月 7 日在奧蒂與比隆一帶有 23 起殺害，這一項他獲判無罪。同書記，6 月 8 日皇家溫尼伯步槍團的 256 名傷亡裡有 105 人死亡，其中包括許多被俘後遭殺害的人；調查人員後來的結論是，6 月 8 日約有 45 名加拿大士兵被殺害，主要是這個團的人。同書記，邁爾 1945 年 12 月受加拿大軍事法庭審判，五項控訴中三項有罪，判處槍決，後由有覆核權的沃克斯將軍改為無期徒刑，1954 年 9 月獲釋。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '只照加拿大官方戰史的原句寫，沒有另外對照別的來源。「23」是控訴書一項所載（該書註明出自邁爾審判的紀錄），「約 45」是調查人員的結論（註明出自一份補充報告），兩個數字不相加。同書記，沃克斯覆核證據後認為邁爾對這些殺害的責任是間接的，不是直接的。同書一則註腳引了邁爾對法庭的最後陳述，這裡沒有用；德方的紀錄沒有取得。8 日的地點這幾句沒有寫，地圖只標 7 日的奧蒂與比隆。',
    },
    places: [
      {
        name: { 'zh-TW': '奧蒂', en: 'Authie' },
        location: { lon: -0.432, lat: 49.206 },
      },
      {
        name: { 'zh-TW': '比隆', en: 'Buron' },
        location: { lon: -0.426, lat: 49.219 },
      },
    ],
    camera: { target: { lon: -0.432, lat: 49.206 }, distanceKm: 12 },
    sourceIds: ['stacey-victory'],
  },
  {
    id: 'port-en-bessin',
    startDay: jun(7),
    endDay: jun(8),
    title: { 'zh-TW': '英軍突擊隊攻下貝桑港，英美兩軍橋頭堡首次接觸' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 6 日晚，英國第 47 皇家海軍陸戰隊突擊隊到達貝桑港以南一英里半的 72 高地；7 日清晨起與港口守軍交戰，8 日 4 時攻下，守軍指揮官率約三百人投降。第 231 旅 8 日在貝桑港附近的德羅姆河上攻下一處堅固陣地，第一次與向東進攻的美軍接觸；英國官方戰史也記，美國第 1 步兵師在 8 日傍晚於貝桑港附近與英軍接觸，但德軍仍守著德羅姆河西岸，想阻止英美橋頭堡連在一起。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '貝桑港開打時刻：英國官方戰史寫 7 日清晨，美國陸軍官方戰史寫約 16 時；攻下在 8 日清晨，這兩本一致。《Omaha Beachhead》寫 7 日結束時德軍仍守著貝桑港，突擊隊 8 日約 8 時進入，打了一整天。英美接觸只有英國官方戰史寫 8 日傍晚。美國陸軍官方戰史寫 8 日美軍的接合攻擊始終沒有積聚動能，《Omaha Beachhead》寫 7 日晚兩軍接上「在望」。72 高地與德羅姆河沒有座標，不標。',
    },
    places: [
      {
        name: { 'zh-TW': '貝桑港', en: 'Port-en-Bessin-Huppain' },
        location: { lon: -0.755, lat: 49.344 },
      },
    ],
    camera: { target: { lon: -0.755, lat: 49.344 }, distanceKm: 15 },
    sourceIds: ['ellis-victory', 'harrison-cca', 'afa-omaha'],
  },
  {
    id: 'isigny-trevieres',
    startDay: jun(8),
    endDay: jun(10),
    title: { 'zh-TW': '美國第 5 軍向內陸推進，進入伊西尼與特雷維耶爾' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史《Cross-Channel Attack》記，艾森豪 6 月 7 日下令優先連通伊西尼與卡朗坦，攻伊西尼的任務交給第 29 步兵師第 175 團。該書記伊西尼在 8 至 9 日夜被進入並肅清；《Omaha Beachhead》記 9 日 2 時第 3 營離城半英里，坦克其後一小時內進城。特雷維耶爾，前一書記第 38 團第 2 營 9 日午夜前佔了鎮子，後一書記 9 日入夜打進村內，10 日 8 時 45 分前肅清；前一書另記德軍第 352 步兵師師長克萊斯（Kraiss）9 日約 19 時獲令向南撤到埃勒河（Elle）一線。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '伊西尼進城的時刻，一本寫 8 至 9 日夜，一本寫 9 日 2 時之後；特雷維耶爾，一本寫 9 日午夜前佔鎮、南緣據點次晨清除，一本寫 9 日入夜進村、10 日 8 時 45 分前肅清。《Cross-Channel Attack》有一處把攻伊西尼的任務寫給第 9 師，與下文的第 175 團不合，這裡採第 175 團。座標取今日鎮中心。',
    },
    places: [
      { name: { 'zh-TW': '伊西尼', en: 'Isigny-sur-Mer' }, location: { lon: -1.101, lat: 49.319 } },
      { name: { 'zh-TW': '特雷維耶爾', en: 'Trévières' }, location: { lon: -0.904, lat: 49.309 } },
    ],
    camera: { target: { lon: -1.003, lat: 49.314 }, distanceKm: 55 },
    sourceIds: ['harrison-cca', 'afa-omaha'],
  },
  {
    id: 'la-fiere',
    startDay: jun(9),
    endDay: jun(13),
    title: { 'zh-TW': '拉菲耶爾堤道強渡，第 90 步兵師進攻受阻' },
    summary: {
      'zh-TW':
        '兩本官方戰史都記，6 月 9 日 10 時 45 分，美國第 82 空降師第 325 滑翔機步兵團第 3 營發起強渡拉菲耶爾（la Fière）堤道的攻擊；同日，柯林斯口頭下令第 90 步兵師從梅德列河橋頭堡向西突破。《Utah Beach to Cherbourg》記，10 日第 357 團開始過堤道，在勒莫泰（le Motey）一帶被德軍第 91 師第 1057 團擋住，第 2 營退回；《Cross-Channel Attack》記該團傷亡 99 人。兩本都記，13 日第 90 師師長麥凱爾維（MacKelvie）被撤換，蘭德魯姆（Landrum）接任，兩名團長同時被撤換。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        "日期兩本一致：9 日強渡、10 日進攻、13 日撤換。《Cross-Channel Attack》有一句把 Pont l'Abbé 寫成第 38 團攻下，與另一本的第 358 團不同，疑為印刷錯誤，本節不用。撤換的原因，《Utah Beach to Cherbourg》寫該師沒有達到軍長預期的進度，本節不寫其他原因。",
    },
    places: [
      { name: { 'zh-TW': '拉菲耶爾', en: 'La Fière' }, location: { lon: -1.364, lat: 49.402 } },
    ],
    camera: { target: { lon: -1.364, lat: 49.402 }, distanceKm: 15 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'azeville-quineville',
    startDay: jun(9),
    endDay: jun(14),
    title: { 'zh-TW': '美國第 4 師北進，佔阿澤維爾與基內維爾' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，6 月 9 日午後阿澤維爾（Azeville）被攻下，守軍共 169 人投降。同書記，12 日一早第 39 團向克里斯貝克（Crisbecq）派出巡邏隊，發現砲台已被放棄，8 時 20 分佔領。14 日 9 時 30 分，第 22 團三個營出擊，13 時取得山脊鼻部與兩座山頭，基內維爾（Quinéville）的戰鬥 21 時 30 分結束；同日第 39 團第 1 營取得聖馬爾庫夫堡（Fort St. Marcouf）。《Cross-Channel Attack》記，蒙特堡（Montebourg）12 日夜仍在德軍手裡。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '阿澤維爾、克里斯貝克、基內維爾的日期，《Cross-Channel Attack》與《Utah Beach to Cherbourg》寫法一致，前者寫克里斯貝克無人佔據。169 人與各個時刻只出自《Utah Beach to Cherbourg》。座標取今日位置：阿澤維爾取砲台，克里斯貝克取聖馬爾庫夫（Saint-Marcouf）的小村，都是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '阿澤維爾', en: 'Azeville' },
        location: { lon: -1.306, lat: 49.461 },
      },
      {
        name: { 'zh-TW': '克里斯貝克', en: 'Crisbecq' },
        location: { lon: -1.291, lat: 49.481 },
      },
      {
        name: { 'zh-TW': '基內維爾', en: 'Quinéville' },
        location: { lon: -1.297, lat: 49.512 },
      },
      {
        name: { 'zh-TW': '蒙特堡', en: 'Montebourg' },
        location: { lon: -1.379, lat: 49.488 },
      },
    ],
    camera: { target: { lon: -1.335, lat: 49.487 }, distanceKm: 25 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'tilly',
    startDay: jun(9),
    endDay: jun(19),
    title: { 'zh-TW': '英軍在蒂伊攻打裝甲教導師，不晚於 19 日拿下' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 9 日 18 時前後英軍攻下蒂伊對岸、瑟勒河右岸的聖皮埃爾（Saint-Pierre）村，德軍裝甲教導師的先頭部隊此時開始投入戰鬥；10 日英國第 7 裝甲師從 6 時 30 分起進攻；11 日第 56 旅傍晚攻進鎮中心，天黑時德軍仍占鎮的主要部分；14 日英國第 50 步兵師再攻，哪裡都突破不了德軍正面；到 19 日第 50 師把德軍趕出蒂伊。美國陸軍官方戰史記，裝甲教導師損失重大，仍在 10 至 11 日於蒂伊擋住了英國第 7 裝甲師。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '拿下蒂伊的日子，只有英國官方戰史寫「到 19 日」，所以只能說不晚於 6 月 19 日。《Omaha Beachhead》寫蒂伊與維萊博卡日在 7 月下旬的大攻勢前，一直是德軍防守卡昂至奧恩河谷一帶的西側堡壘，兩書說法不一。6 月 9 日當天打的是蒂伊對岸的聖皮埃爾，不是蒂伊本身。座標取今日蒂伊鎮。',
    },
    places: [
      {
        name: { 'zh-TW': '蒂伊', en: 'Tilly-sur-Seulles' },
        location: { lon: -0.627, lat: 49.175 },
      },
    ],
    camera: { target: { lon: -0.627, lat: 49.175 }, distanceKm: 15 },
    sourceIds: ['ellis-victory', 'harrison-cca', 'afa-omaha'],
  },
  {
    id: 'beachheads-join',
    startDay: jun(10),
    title: { 'zh-TW': '兩處灘頭的美軍在歐維爾首次接觸' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，6 月 10 日 1 時 45 分第 327 滑翔機步兵團 C 連渡過杜沃河（Douve），6 時前三個營都已過河。正午，第 401 滑翔機步兵團第 1 營 A 連從布雷旺（Brévands）往東南偵察，在歐維爾（Auville-sur-le-Vey）與第 29 偵察隊和第 175 團 K 連接觸。該書稱 A 連擊潰的那支德軍，是隔開第 7 軍與第 5 軍的最後一道障礙。《Omaha Beachhead》記，同日 15 時第 29 偵察中隊的巡邏隊在卡茨（Catz）附近，與第 101 空降師的巡邏隊第一次接觸，連結很薄。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '接觸的地點與時刻兩書不同：《Utah Beach to Cherbourg》寫正午後在歐維爾，《Omaha Beachhead》寫 15 時在卡茨附近。歐維爾渡口何時拿下，美國陸軍官方戰史寫 9 日下午，《Omaha Beachhead》寫 10 日 18 時。兩軍牢固連成一片的日子，英國官方戰史寫 12 日，美國陸軍官方戰史寫在 13 日，《Utah Beach to Cherbourg》寫 14 日。地圖標今日的同名村落。',
    },
    places: [
      {
        name: { 'zh-TW': '歐維爾', en: 'Auville-sur-le-Vey' },
        location: { lon: -1.145, lat: 49.308 },
      },
      {
        name: { 'zh-TW': '卡茨', en: 'Catz' },
        location: { lon: -1.18, lat: 49.311 },
      },
      {
        name: { 'zh-TW': '布雷旺', en: 'Brévands' },
        location: { lon: -1.183, lat: 49.332 },
      },
    ],
    camera: { target: { lon: -1.164, lat: 49.32 }, distanceKm: 20 },
    sourceIds: ['afa-utah', 'afa-omaha', 'harrison-cca', 'ellis-victory'],
  },
  {
    id: 'carentan',
    startDay: jun(10),
    endDay: jun(12),
    title: { 'zh-TW': '空降兵攻入卡朗坦，德軍第 6 傘兵團先撤出' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，第 502 傘兵團 6 月 10 至 11 日在卡朗坦堤道上進行戰鬥。《Cross-Channel Attack》記，德軍第 6 傘兵團的海特（von der Heydte）11 日天黑前不被察覺地撤出卡朗坦，在西南建立防線。海特戰後手稿（FMS B-839）寫，他在 11 日傍晚撤出，沒有遭到美軍干擾。《Utah Beach to Cherbourg》記，卡朗坦 12 日陷落：第 506 傘兵團第 2 營從西南攻入，與從東北進城的第 401 滑翔機步兵團第 1 營會合，美國陸軍官方戰史記會合約在 7 時 30 分，城裡只剩德軍散兵。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '卡朗坦何時失守，英國官方戰史一處寫 12 日，另一處寫 11 日；《Omaha Beachhead》記德軍第 7 軍團得到的消息是 11 日已失。美國陸軍官方戰史與 《Utah Beach to Cherbourg》都寫美軍 12 日進城。堤道上德軍防線何時打破，原文只給 10 至 11 日。海特的手稿是戰後回憶，原檔掃描錯字多。座標取今日卡朗坦。',
    },
    places: [
      {
        name: { 'zh-TW': '卡朗坦', en: 'Carentan' },
        location: { lon: -1.248, lat: 49.303 },
      },
    ],
    camera: { target: { lon: -1.248, lat: 49.303 }, distanceKm: 15 },
    sourceIds: ['afa-utah', 'harrison-cca', 'fms-b839', 'ellis-victory', 'afa-omaha'],
  },
  {
    id: 'breville',
    startDay: jun(10),
    endDay: jun(12),
    title: { 'zh-TW': '英國空降部隊 6 月 12 日夜攻下布雷維爾' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 10 日夜，第 51 師第 153 旅渡過奧恩河，其中只有第 5 黑衛士營歸第 3 傘兵旅指揮，準備 11 日攻布雷維爾。11 日 4 時 30 分，黑衛士營在砲擊後從城堡出擊，傷亡約兩百人後撤回城堡。12 日 15 時左右，德軍第 858 團第 3 營出擊，英軍守住陣地。蓋爾決定當晚進攻，22 時第 12 傘兵營與戰車從昂弗雷維爾的突擊隊陣地出擊，午夜前全村在手；德軍第 3 營三天前投入戰鬥的 564 人，這時只剩 146 人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '布雷維爾之戰只有英國官方戰史一本寫；查加拿大官方戰史第 5、6 章與美國陸軍官方戰史第 8 至 10 章，都找不到布雷維爾的記述。德軍傷亡的數字只有英國官方戰史一家，沒有德方原件。10 日的日期是由上下文推出。座標取今日的布雷維爾（Bréville-les-Monts）。',
    },
    places: [
      {
        name: { 'zh-TW': '布雷維爾', en: 'Bréville-les-Monts' },
        location: { lon: -0.225, lat: 49.241 },
      },
    ],
    camera: { target: { lon: -0.225, lat: 49.241 }, distanceKm: 15 },
    sourceIds: ['ellis-victory'],
  },
  {
    id: 'panzer-group-west-bombed',
    startDay: jun(10),
    title: { 'zh-TW': '西線裝甲集群司令部在蒂里阿爾庫爾附近遭轟炸' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史記，6 月 10 日，西線裝甲集群司令蓋爾打算用黨衛軍第 12 裝甲師與第 21 裝甲師各一半，對卡昂正北發動有限目標的攻擊，因裝甲教導師已嚴重削弱而取消；不到一小時後，司令部遭戰鬥轟炸機攻擊，全體參謀被消滅，防區回到黨衛軍第 1 裝甲軍與第 7 軍團。英國官方戰史記，司令部新設在蒂里阿爾庫爾附近，傍晚遭火箭颱風式戰鬥機與米切爾轟炸機攻擊，17 名軍官含參謀長死亡。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '三本官方戰史對損失的寫法不同：美國陸軍官方戰史寫全體參謀被消滅，加拿大官方戰史寫幾乎全部參謀被消滅，英國官方戰史寫建築損害不大、停車的果園被炸。時序上，美國陸軍官方戰史寫在取消攻擊後不到一小時，英國官方戰史寫傍晚。美國與加拿大官方戰史在這段沒有寫地點，英國官方戰史寫「蒂里阿爾庫爾附近」，座標取該村，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '蒂里阿爾庫爾附近', en: 'Thury-Harcourt-le-Hom' },
        location: { lon: -0.474, lat: 48.984 },
      },
    ],
    camera: { target: { lon: -0.474, lat: 48.984 }, distanceKm: 15 },
    sourceIds: ['harrison-cca', 'ellis-victory', 'stacey-victory'],
  },
  {
    id: 'caumont',
    startDay: jun(12),
    endDay: jun(13),
    title: { 'zh-TW': '第 1 師到科蒙，第 2 師攻 192 高地受阻' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史《Cross-Channel Attack》記，6 月 12 日 8 時第 1 步兵師的第 18、第 26 團出擊，傍晚第 18 團到達科蒙至聖洛的公路，巡邏隊進入科蒙。第 26 團一個營在科蒙邊遇到德軍第 2 裝甲師偵察營約兩個連，科蒙到 13 日清晨才清完。同書記，10、11 日德軍防線有個從貝里尼（Berigny）向東到朗格雷（Longraye）、寬逾十英里的缺口，10 日守科蒙缺口的只有黨衛軍第 17 師的偵察營。第 2 步兵師第 23 團 12 日攻 192 高地，被擋在埃勒河；《Omaha Beachhead》記 13 日下午師令該團與第 38 團轉入防守。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '缺口與德軍部隊的位置出自美國陸軍官方戰史。《Omaha Beachhead》寫第 2 裝甲師主力 13 日白天自西向東越過第 1 師正面、投入科蒙以東，美國陸軍官方戰史寫該師 13 日以兩個步兵團、沒有戰車，在卡阿涅（Cahagnes）與維萊博卡日之間反攻。《Omaha Beachhead》記，第 2 師 13 日止仍在 192 高地以北約兩英里。座標取今日科蒙（合併後新鎮的位置）與貝里尼。',
    },
    places: [
      {
        name: { 'zh-TW': '科蒙', en: 'Caumont-sur-Aure' },
        location: { lon: -0.805, lat: 49.09 },
      },
      {
        name: { 'zh-TW': '貝里尼', en: 'Bérigny' },
        location: { lon: -0.941, lat: 49.143 },
      },
    ],
    camera: { target: { lon: -0.873, lat: 49.117 }, distanceKm: 40 },
    sourceIds: ['harrison-cca', 'afa-omaha'],
  },
  {
    id: 'carentan-counterattack',
    startDay: jun(13),
    title: { 'zh-TW': '黨衛軍第 17 師反攻卡朗坦，美軍裝甲趕到擊退' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史《Cross-Channel Attack》記，德軍計畫在卡朗坦陷落後，用黨衛軍第 17 裝甲擲彈兵師反攻奪回；6 月 13 日上午火砲就位，奧斯騰多夫（Ostendorff）發動攻擊，約 6 時 30 分同時打到第 506、第 501 傘兵團。《Utah Beach to Cherbourg》記，攻擊逼到離卡朗坦邊緣 500 碼，參加的有第 37、第 38 裝甲擲彈兵團的一部、第 17 戰車營，以及第 6 傘兵團的殘部。10 時 30 分第 2 裝甲師 A 戰鬥群一部到達卡朗坦，下午第 101 空降師恢復主動，德軍被擊退，美軍估計德軍損失 500 人。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '500 人是美軍的估計，兩本美國陸軍戰史相同，沒有德軍自己的數字。英國官方戰史記，這個師因突擊砲與汽油沒有及時到，13 日反攻時城已被穩固佔領，反攻被決定性擊退。A 戰鬥群原本另有任務，因德軍從西南威脅卡朗坦而改調（《Utah Beach to Cherbourg》）。座標取今日卡朗坦。',
    },
    places: [
      {
        name: { 'zh-TW': '卡朗坦', en: 'Carentan' },
        location: { lon: -1.248, lat: 49.303 },
      },
    ],
    camera: { target: { lon: -1.248, lat: 49.303 }, distanceKm: 15 },
    sourceIds: ['harrison-cca', 'afa-utah', 'ellis-victory'],
  },
  {
    id: 'villers-bocage',
    startDay: jun(13),
    endDay: jun(14),
    title: { 'zh-TW': '英國第 7 裝甲師攻入維萊博卡日後被德軍擊退' },
    summary: {
      'zh-TW':
        '6 月 13 日清晨，英國第 7 裝甲師第 22 裝甲旅轉向維萊博卡日，英國官方戰史記進鎮沒遇到困難，穿過鎮的車隊被路旁樹林裡的 虎式（Tiger）戰車擊毀。撤出的說法不同：英國官方戰史記，師長厄斯金（Erskine）決定放棄鎮內戰鬥，14 日夜收回突出的部隊；美國陸軍官方戰史記，13 日午後退到鎮西約 2 英里，14 日午後再退約 5 英里；加拿大官方戰史記，13 日傍晚德軍第 2 裝甲師反擊，把英軍趕出鎮。蒙哥馬利原定把英國第 1 空降師降在卡昂以南，空軍總司令李馬洛里（Leigh-Mallory）反對；加拿大官方戰史記，幾天內這個構想被放棄。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '撤出的日期與退到哪裡，英、美、加三本書不同，已在摘要並列。空降構想的來源用字是「反對」與「放棄」。座標取今日維萊博卡日鎮。',
    },
    places: [
      {
        name: { 'zh-TW': '維萊博卡日', en: 'Villers-Bocage' },
        location: { lon: -0.656, lat: 49.079 },
      },
    ],
    camera: { target: { lon: -0.656, lat: 49.079 }, distanceKm: 15 },
    sourceIds: ['ellis-victory', 'harrison-cca', 'stacey-victory'],
  },
  {
    id: 'st-lo-halted',
    startDay: jun(13),
    endDay: jun(18),
    title: { 'zh-TW': '布萊德雷叫停第 5 軍，聖洛前攻勢 18 日停下' },
    summary: {
      'zh-TW':
        '美國陸軍官方戰史《Cross-Channel Attack》記，6 月 13 日結束時，第 5 軍向聖洛的攻勢被布萊德雷下令停止，原因之一是卡朗坦與伊西尼之間兩個軍的連結仍然薄弱。第 19 軍開始作戰的日期，美國陸軍官方戰史一處記 13 日，《Omaha Beachhead》記 14 日正午。15 日第 30 師只以一個團攻擊，第 120 團佔領蒙馬丹昂格雷涅（Montmartin-en-Graignes）與維爾至托特運河北岸的高地；16 日第 38 團第 3 營推到離 192 高地頂 700 碼。18 日正午第 115 團報告攻勢已停止，第 5 軍各部 18 日佔的位置守了接下來兩週。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '第 19 軍開始作戰：美國陸軍官方戰史一處寫 13 日，另一處寫 13 日交付任務、翌日開始運作；《Omaha Beachhead》兩處都寫 14 日正午。美國陸軍官方戰史另寫停止的原因還有布萊德雷想避免第 5 軍捲入大戰，把資源留給第 1 軍團的主攻。座標取今日聖洛與蒙馬丹昂格雷涅。',
    },
    places: [
      {
        name: { 'zh-TW': '聖洛', en: 'Saint-Lô' },
        location: { lon: -1.092, lat: 49.114 },
      },
      {
        name: { 'zh-TW': '蒙馬丹昂格雷涅', en: 'Montmartin-en-Graignes' },
        location: { lon: -1.147, lat: 49.275 },
      },
    ],
    camera: { target: { lon: -1.12, lat: 49.195 }, distanceKm: 45 },
    sourceIds: ['harrison-cca', 'afa-omaha'],
  },
  {
    id: 'st-sauveur',
    startDay: jun(16),
    title: { 'zh-TW': '美國第 82 空降師到達聖索沃勒維孔特' },
    summary: {
      'zh-TW':
        "《Utah Beach to Cherbourg》記，布萊德雷 6 月 9 日指示先切斷科唐坦半島，再攻瑟堡；12 日第 358 團奉令繞過並圍堵蓬拉貝（Pont-l'Abbé），後來改為攻鎮，19 時 25 分起攻，入鎮後當晚在鎮周圍轉入防禦。16 日第 82 空降師與第 9 步兵師的部隊在 5 時到 8 時之間出擊，正午時已在杜沃河東岸，俯瞰聖索沃勒維孔特。美國陸軍官方戰史記，李奇威（Ridgway）看見德軍自該城撤出，請求並獲得軍部同意繼續前進，城被輕易佔領；《Utah Beach to Cherbourg》記天黑前橋頭堡已建立。",
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩書只記布萊德雷下令，查到的段落沒有寫他的理由。蓬拉貝一戰由第 358 團進行；第 82 師 14 日起沿蓬拉貝至聖索沃勒維孔特的公路西進。美國陸軍官方戰史記 11 日夜第 358 團圍住該地但未攻下。座標取今日聖索沃勒維孔特；蓬拉貝取今日皮科維爾（Picauville）一帶的同名地點，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '聖索沃勒維孔特', en: 'Saint-Sauveur-le-Vicomte' },
        location: { lon: -1.532, lat: 49.387 },
      },
      {
        name: { 'zh-TW': '蓬拉貝', en: "Pont-l'Abbé" },
        location: { lon: -1.421, lat: 49.38 },
      },
    ],
    camera: { target: { lon: -1.477, lat: 49.384 }, distanceKm: 25 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'peninsula-cut',
    startDay: jun(17),
    endDay: jun(18),
    title: { 'zh-TW': '美國第 9 師到巴訥維爾，切斷科唐坦半島' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，6 月 17 日 22 時第 9 步兵師第 47 團第 1 營到達格蘭德于昂維爾，切斷通往巴訥維爾的公路，即半島最後一條主要出口；第 60 團第 3 營 18 日清晨到達巴訥維爾。《Cross-Channel Attack》記，德軍第 77 師部分單位 17 日夜到 18 日早晨試圖南撤，逃路被擋住；19 日代理師長的巴赫雷爾上校（Bacherer）帶約 1,400 人向南通過。《Utah Beach to Cherbourg》另記，第 77 師師長施特格曼（Stegmann）被美軍戰鬥轟炸機擊斃，大批第 77 師人員被困在半島。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '切斷的日期各書不同：《Utah Beach to Cherbourg》寫 17 日夜完成，加拿大官方戰史寫 17 至 18 日夜，英國官方戰史寫 18 日，艾森豪的報告寫 17 日第 9 師到達巴訥維爾南北兩側的西岸。被切在北邊的兵力，艾森豪的報告寫兩個步兵師的大部分與另兩個師的一部分；美國陸軍官方戰史列第 709、243、91、77 師的殘部。座標取今日巴訥維爾；格蘭德于昂維爾沒有座標。',
    },
    places: [
      {
        name: { 'zh-TW': '巴訥維爾', en: 'Barneville-Carteret' },
        location: { lon: -1.753, lat: 49.381 },
      },
    ],
    camera: { target: { lon: -1.753, lat: 49.381 }, distanceKm: 15 },
    sourceIds: ['afa-utah', 'harrison-cca', 'shaef-report', 'stacey-victory', 'ellis-victory'],
  },
  {
    id: 'margival-orders',
    startDay: jun(17),
    title: { 'zh-TW': '希特勒在馬日瓦勒會見倫德斯特與隆美爾' },
    summary: {
      'zh-TW':
        '英國與加拿大官方戰史記，6 月 17 日，希特勒在蘇瓦松附近的馬日瓦勒（Margival）會見倫德斯特與隆美爾。美國陸軍官方戰史依德軍第 7 軍團電話紀錄記，前一天 B 集團軍群轉告，希特勒禁止施利本戰鬥群撤往瑟堡；同書記，17 日他仍不准第 77 師向南移，要隆美爾在一切情況下盡可能久地守住瑟堡，施利本只能在壓力下撤退。德國海軍作戰日誌英譯本則記，元首命令西面戰線向北與向南撤開，讓敵軍切斷半島。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '美國陸軍官方戰史與德國海軍日誌（海軍轉述，不是會議紀錄）對那道命令的說法互相衝突，並列不裁決。英國官方戰史寫沒有任何撤退許可，加拿大官方戰史寫會議無結論。會議地點在地圖範圍外，地圖標的是命令所指的瑟堡。',
    },
    places: [
      { name: { 'zh-TW': '瑟堡', en: 'Cherbourg' }, location: { lon: -1.625, lat: 49.639 } },
    ],
    camera: { target: { lon: -1.625, lat: 49.639 }, distanceKm: 25 },
    sourceIds: ['harrison-cca', 'ellis-victory', 'stacey-victory', 'skl-ktb-58'],
  },
  {
    id: 'douvres-radar',
    startDay: jun(17),
    title: { 'zh-TW': '英軍突擊隊 6 月 17 日攻下杜夫爾的雷達站據點' },
    summary: {
      'zh-TW':
        '6 月 6 日入夜，蒙哥馬利的報告寫，突擊隊尚未攻下杜夫爾設防堅固的據點；美國陸軍官方戰史記，有幾名德軍散兵進入杜夫爾附近的空軍通信地堡，守到 17 日。7 日，加拿大官方戰史記，杜夫爾以西兩處設防的雷達站仍在德軍手中，北岸團受命去攻，到傍晚沒有進展，圍困的任務移交第 51（高地）師。加拿大官方戰史記，17 日第 41 皇家海軍陸戰隊突擊隊進攻，攻下兩處雷達站，俘虜 6 名軍官與 214 名其他官兵。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '17 日這個日期，加拿大、美國的官方戰史與艾森豪報告一致。據點的說法不同：加拿大官方戰史寫兩處雷達站，美國陸軍官方戰史寫空軍通信地堡，艾森豪報告寫杜夫爾是最大的據點。俘虜：加拿大官方戰史依軍級情報摘要寫 6 名軍官 214 人，註明突擊隊的日記是 5 名軍官 222 人；英國官方戰史寫約兩百人。座標是今日鎮中心，雷達站在鎮西。',
    },
    places: [
      {
        name: { 'zh-TW': '杜夫爾', en: 'Douvres-la-Délivrande' },
        location: { lon: -0.379, lat: 49.293 },
      },
    ],
    camera: { target: { lon: -0.379, lat: 49.293 }, distanceKm: 15 },
    sourceIds: [
      'montgomery-despatch',
      'harrison-cca',
      'stacey-victory',
      'ellis-victory',
      'shaef-report',
    ],
  },
  {
    id: 'channel-storm',
    startDay: jun(19),
    endDay: jun(22),
    title: { 'zh-TW': '暴風毀奧馬哈外人工港，阿羅芒什的人工港續用' },
    summary: {
      'zh-TW':
        '6 月 19 日，一場暴風襲擊英吉利海峽的登陸區。美國陸軍官方戰史記，暴風持續四天，奧馬哈外的人工港全毀，海軍指揮官霍爾（Hall）判定不重建。加拿大官方戰史記，美方人工港受損嚴重，工作已放棄。英國官方戰史記，暴風 22 日減弱，約 800 艘船艇擱淺；阿羅芒什的防波堤承受住，西臂 6 個沉箱解體留下缺口，港內約 500 艘船艇得到掩護。艾森豪的報告記，受損較輕的英方人工港修復後繼續運作。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '卸載中斷多久各書不同：美國陸軍官方戰史寫奧馬哈到 23 日才恢復卸載，英國官方戰史寫暴風持續三天，加拿大官方戰史寫卸載幾乎停了三天半，《The Supreme Command》寫幾乎 48 小時沒有卸載。座標取今日的濱海聖洛朗與阿羅芒什，人工港在海上，是約略位置。',
    },
    places: [
      {
        name: { 'zh-TW': '濱海聖洛朗（奧馬哈外的人工港）', en: 'Saint-Laurent-sur-Mer' },
        location: { lon: -0.876, lat: 49.359 },
      },
      {
        name: { 'zh-TW': '阿羅芒什', en: 'Arromanches-les-Bains' },
        location: { lon: -0.623, lat: 49.339 },
      },
    ],
    camera: { target: { lon: -0.75, lat: 49.349 }, distanceKm: 45 },
    sourceIds: ['harrison-cca', 'ellis-victory', 'shaef-report', 'stacey-victory', 'pogue-supreme'],
  },
  {
    id: 'montebourg-valognes',
    startDay: jun(19),
    endDay: jun(21),
    title: { 'zh-TW': '美國第 4 步兵師進入蒙特堡與瓦洛涅，抵瑟堡外圍防線' },
    summary: {
      'zh-TW':
        '6 月 19 日 18 時，美國第 4 步兵師第 22 步兵團第 3 營進入蒙特堡，德軍已放棄這座城。《Utah Beach to Cherbourg》記，約 300 名法國平民從地窖走出來；施利本 19 日決定脫離接觸，夜間開始撤退。20 日第 8 步兵團的巡邏隊發現瓦洛涅已無德軍，街道被瓦礫堵住。《Utah Beach to Cherbourg》記，21 日是向瑟堡推進第一階段的結束，德軍在離港 4 至 6 英里的半圓上築有防線。21 日夜，柯林斯以無線電與信使向施利本送出最後通牒，22 日 9 時到期。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '兩本書寫蒙特堡進城的那一句都沒有日期，19 日是從上文「19 日出擊」推出。「19 日決定」是《Utah Beach to Cherbourg》的寫法；《Cross-Channel Attack》寫施利本在 19 日夜間下令全面脫離接觸。座標取今日蒙特堡、瓦洛涅與瑟堡市中心。',
    },
    places: [
      {
        name: { 'zh-TW': '蒙特堡', en: 'Montebourg' },
        location: { lon: -1.379, lat: 49.488 },
      },
      {
        name: { 'zh-TW': '瓦洛涅', en: 'Valognes' },
        location: { lon: -1.469, lat: 49.509 },
      },
      {
        name: { 'zh-TW': '瑟堡', en: 'Cherbourg' },
        location: { lon: -1.625, lat: 49.639 },
      },
    ],
    camera: { target: { lon: -1.491, lat: 49.545 }, distanceKm: 55 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'cherbourg-assault',
    startDay: jun(22),
    endDay: jun(25),
    title: { 'zh-TW': '美軍進攻瑟堡，25 日海軍砲擊並奪魯勒堡上層' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，6 月 22 日上午最後通牒到期，沒有回音，轟炸從 12 時 40 分開始，地面進攻 14 時出擊。同書記，當天沒有任何地方真正突破，主防線到 24 日才被突破。原定 24 日支援的 3 艘戰艦、4 艘巡洋艦因部隊位置不明沒有開火，25 日下午靠近射擊，阿格角（Cap de la Hague）一帶的岸砲還擊，艦隊轉為反砲兵射擊。《Utah Beach to Cherbourg》記，25 日最大的事是攻奪魯勒堡（Fort du Roule），上層約 22 時攻下。英國官方戰史記，25 日海軍轟擊防禦工事 3 小時，美軍入城。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '魯勒堡上層攻下的時刻，《Cross-Channel Attack》寫午夜前由第 314 團占有。兩本書都記下層到 26 日才攻下，所以摘要只寫上層。座標取今日魯勒堡與瑟堡市中心。',
    },
    places: [
      {
        name: { 'zh-TW': '魯勒堡', en: 'Fort du Roule' },
        location: { lon: -1.614, lat: 49.631 },
      },
      {
        name: { 'zh-TW': '瑟堡', en: 'Cherbourg' },
        location: { lon: -1.625, lat: 49.639 },
      },
    ],
    camera: { target: { lon: -1.619, lat: 49.635 }, distanceKm: 15 },
    sourceIds: ['afa-utah', 'harrison-cca', 'ellis-victory'],
  },
  {
    id: 'fontenay-rauray',
    startDay: jun(25),
    endDay: jun(27),
    title: { 'zh-TW': '英國第 49 步兵師攻豐特奈與勞雷' },
    summary: {
      'zh-TW':
        '英國官方戰史記，6 月 25 日英國第 30 軍發動代號 Dauntless 的作戰，目的是保護第 8 軍的右翼，第一個任務是奪取勞雷（Rauray）所在的高地。同書記，凌晨 4 時過後，第 49 步兵師在濃霧中以兩個旅並列進攻，9 時 15 分前第 146 旅攻下下豐特奈（Bas de Fontenay）。第 147 旅在豐特奈村打不過北緣，夜間村子大部分被占，但沒有肅清，戰鬥持續整夜。勞雷高地 25 日仍在德軍手中；同書記，第 30 軍 26 日只奪得它的北部，27 日午後攻下勞雷，南面的高地仍被德軍強守。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '讀過的官方戰史裡沒有「Martlet」這個名稱；英國官方戰史把 6 月 25 日第 30 軍的作戰叫 Dauntless，標題與摘要照它寫，沒有用「馬特雷」。',
    },
    places: [
      {
        name: { 'zh-TW': '豐特奈', en: 'Fontenay-le-Pesnel' },
        location: { lon: -0.58, lat: 49.17 },
      },
      { name: { 'zh-TW': '勞雷', en: 'Rauray' }, location: { lon: -0.561, lat: 49.152 } },
    ],
    camera: { target: { lon: -0.571, lat: 49.161 }, distanceKm: 15 },
    sourceIds: ['ellis-victory'],
  },
  {
    id: 'epsom',
    startDay: jun(26),
    endDay: jun(28),
    title: { 'zh-TW': '英國第 8 軍發動埃普索姆，27 日奪奧東河橋' },
    summary: {
      'zh-TW':
        '加拿大官方戰史記，6 月 19 日起的暴風使卸載停了三天半，第 8 軍 26 日清晨發動埃普索姆（Epsom）作戰。英國官方戰史記，26 日 7 時 30 分第 15 蘇格蘭師出發，要奪取南面 5 英里的奧東河橋；加拿大官方戰史記，舍（Cheux）被攻下，但沒有到達奧東河。英國官方戰史記，27 日 5 時續攻，第 2 阿蓋爾與薩瑟蘭高地人營奪得圖爾莫維爾（Tourmauville）附近完好的橋，第 11 裝甲師的坦克隨後過河；28 日第 29 裝甲旅從巴龍（Baron）一帶攻 112 高地，上午沒有結果，中午後第 11 裝甲師奉令守住橋頭堡，不向奧恩河前進。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '加拿大官方戰史寫 27 日第 15 師在埃斯凱（Esquay）西北建立淺橋頭堡，英國官方戰史寫橋在圖爾莫維爾附近，兩處地名不同。座標取今日圖爾維爾蘇奧東，用來約略代表橋的位置；112 高地與舍取今日位置。',
    },
    places: [
      {
        name: { 'zh-TW': '舍', en: 'Cheux' },
        location: { lon: -0.526, lat: 49.166 },
      },
      {
        name: { 'zh-TW': '奧東河橋一帶（圖爾維爾）', en: 'Tourville-sur-Odon' },
        location: { lon: -0.502, lat: 49.141 },
      },
      {
        name: { 'zh-TW': '112 高地', en: 'Cote 112' },
        location: { lon: -0.46, lat: 49.124 },
      },
    ],
    camera: { target: { lon: -0.496, lat: 49.144 }, distanceKm: 25 },
    sourceIds: ['stacey-victory', 'ellis-victory'],
  },
  {
    id: 'cherbourg-surrender',
    startDay: jun(26),
    endDay: jun(29),
    title: { 'zh-TW': '施利本與亨內克被俘，兵工廠與港外堡壘相繼投降' },
    summary: {
      'zh-TW':
        '6 月 26 日，約 800 人在奧克特維爾（Octeville）外緣聖索沃爾（St. Sauveur）的地下掩蔽所投降，包括施利本與海軍的亨內克（Hennecke）；《Utah Beach to Cherbourg》記，美國第 39 步兵團的兩個連午後到達掩蔽所。同書記，艾迪（Eddy）要求施利本下令全面投降時，他拒絕，說通訊太差。27 日上午兵工廠投降，副司令薩特勒（Sattler）交出直接掌握的 400 人。美國陸軍官方戰史記，最後的港口堡壘 29 日投降，全部港池被沉船堵塞；第一批貨物 7 月 16 日由 DUKW 上岸。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        "港外堡壘投降的日子，英國官方戰史的掃描文字是「goth」，可能是 30 日，《Utah Beach to Cherbourg》只寫「兩天」。亨內克的職稱，《Utah Beach to Cherbourg》寫瑟堡港司令，《Cross-Channel Attack》寫諾曼第海軍司令。座標取今日奧克特維爾，掩蔽所的確切位置不明；兵工廠有兩個候選點，相距約 1.5 公里；堡壘用 Fort de l'Ouest 代表，來源沒寫是哪幾座。",
    },
    places: [
      {
        name: { 'zh-TW': '奧克特維爾', en: 'Octeville' },
        location: { lon: -1.645, lat: 49.625 },
      },
      {
        name: { 'zh-TW': '瑟堡兵工廠', en: 'Arsenal de Cherbourg' },
        location: { lon: -1.633, lat: 49.653 },
      },
      {
        name: { 'zh-TW': '港外堡壘（西堡）', en: "Fort de l'Ouest" },
        location: { lon: -1.647, lat: 49.674 },
      },
    ],
    camera: { target: { lon: -1.642, lat: 49.651 }, distanceKm: 25 },
    sourceIds: ['afa-utah', 'harrison-cca', 'ellis-victory'],
  },
  {
    id: 'cap-de-la-hague',
    startDay: jun(27),
    endDay: jun(30),
    title: { 'zh-TW': '萊維角的據點投降，阿格角防線被突破' },
    summary: {
      'zh-TW':
        '《Utah Beach to Cherbourg》記，6 月 26 至 27 日美國第 22 步兵團攻下萊維角（Cap Lévy）最後的據點；該處指揮官考珀斯（Kauppers）少校 27 日午夜前率 990 人投降。第 9 步兵師 29 日上午起進攻阿格角；《Utah Beach to Cherbourg》記，30 日第 60、47 步兵團突破最後的有組織防線。同書記，7 月 1 日 2 時 30 分第 47 步兵團報告俘獲岬上德軍最高指揮官凱爾（Keil）上校，15 時第 9 師報告岬上有組織的抵抗已停止；岬上被俘超過 6,000 人。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '凱爾上校被俘的時刻，《Cross-Channel Attack》寫 6 月 30 日約午夜，《Utah Beach to Cherbourg》寫 7 月 1 日 2 時 30 分，摘要用後者。《Cross-Channel Attack》寫掃蕩淨得約 6,000 名俘虜；990 人投降的是「漢堡」砲台，沒寫人名與日期。另一本沒寫砲台名；兩本都寫第 44 野戰砲兵營與 990 人，當作同一處。阿格角以若堡之鼻代表。',
    },
    places: [
      {
        name: { 'zh-TW': '若堡之鼻（阿格角）', en: 'Nez de Jobourg' },
        location: { lon: -1.94, lat: 49.672 },
      },
      { name: { 'zh-TW': '萊維角', en: 'Cap Lévi' }, location: { lon: -1.473, lat: 49.696 } },
    ],
    camera: { target: { lon: -1.707, lat: 49.684 }, distanceKm: 50 },
    sourceIds: ['afa-utah', 'harrison-cca'],
  },
  {
    id: 'german-command-crisis',
    startDay: jun(28),
    endDay: jun(30),
    title: { 'zh-TW': '多爾曼病逝，豪塞爾接任；兩名將領建議撤出卡昂' },
    summary: {
      'zh-TW':
        '美國、英國與加拿大官方戰史一致記，第 7 軍團司令多爾曼 6 月 28 日死於心臟病發。美國陸軍官方戰史記，黨衛軍第 2 裝甲軍司令豪塞爾接替他。美國與加拿大官方戰史記，6 月 29 日倫德斯特與隆美爾到貝希特斯加登（Berchtesgaden）見希特勒；美國陸軍官方戰史記，希特勒重申固守的做法。美國陸軍官方戰史記，西線裝甲集群司令蓋爾·馮·施韋彭堡與豪塞爾建議撤出卡昂口袋，退到艦砲射程外的較短防線；加拿大官方戰史記，這項建議在 6 月 30 日送出。同書記，7 月 1 日倫德斯特背書並請求自由行動，希特勒決定就地死守。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '豪塞爾的職權各書寫法不同：美國陸軍官方戰史先寫暫時接管全戰線，後稱新任第 7 軍團司令。貝希特斯加登會議，英國官方戰史記傍晚 6 時開始、起初五人、後來又叫進數名將領與參謀，德國海軍日誌英譯本記 29 日下午。會議在地圖範圍外，地圖標的是被建議撤出的卡昂。',
    },
    places: [
      {
        name: { 'zh-TW': '卡昂', en: 'Caen' },
        location: { lon: -0.371, lat: 49.182 },
      },
    ],
    camera: { target: { lon: -0.371, lat: 49.182 }, distanceKm: 15 },
    sourceIds: ['harrison-cca', 'ellis-victory', 'stacey-victory', 'skl-ktb-58'],
  },
  {
    id: 'epsom-counterattack',
    startDay: jun(29),
    endDay: jun(30),
    title: { 'zh-TW': '黨衛軍第 2 裝甲軍反擊，英軍撤出 112 高地' },
    summary: {
      'zh-TW':
        '6 月 29 日，黨衛軍第 2 裝甲軍（第 9、10 黨衛軍裝甲師）反擊奧東河橋頭堡；美國陸軍官方戰史記反擊下午開始、天黑前大致耗盡，加拿大官方戰史記它把橋頭堡縮小了一些。英國官方戰史記，鄧普西下令第 11 裝甲師把裝甲部隊撤回突出部，天黑後第 29 裝甲旅離開 112 高地，河南橋頭堡增派一個旅。30 日，加拿大官方戰史記蓋爾·馮·施韋彭堡建議撤出奧恩河北與西的卡昂部分；美國陸軍官方戰史記，B 集團軍群約在 30 日午夜批准開始撤出卡昂。蒙哥馬利的報告寫，英國第 2 軍團的方針是吸收敵軍預備師，卡昂與科蒙間有不少於 8 個德軍裝甲師的部分單位。',
    },
    certainty: 'disputed',
    certaintyNote: {
      'zh-TW':
        '反擊開始的時刻，英國官方戰史引德軍第 7 軍團電話紀錄寫要到下午，另寫約 18 時有一次反擊自西南方開始（那一句沒有寫部隊番號），並說被擊退；黨衛軍司令豪塞爾戰後說下午 2 時 30 分才開始。英國官方戰史與美國陸軍官方戰史寫反擊落空，加拿大官方戰史寫它縮小了橋頭堡，三本語氣不同。座標取今日 112 高地與卡昂。',
    },
    places: [
      {
        name: { 'zh-TW': '112 高地', en: 'Cote 112' },
        location: { lon: -0.46, lat: 49.124 },
      },
      {
        name: { 'zh-TW': '卡昂', en: 'Caen' },
        location: { lon: -0.371, lat: 49.182 },
      },
    ],
    camera: { target: { lon: -0.415, lat: 49.153 }, distanceKm: 25 },
    sourceIds: ['ellis-victory', 'harrison-cca', 'stacey-victory', 'montgomery-despatch'],
  },
  {
    id: 'end-of-june',
    startDay: jun(30),
    title: { 'zh-TW': '6 月 30 日盟軍累計上岸人數、傷亡與橋頭堡' },
    summary: {
      'zh-TW':
        '英國官方戰史記，到 6 月 30 日，上岸 850,279 人、車輛 148,803 輛、物資 570,505 噸，加上空降與空運共約 875,000 人。同書傷亡表列英加 24,698、美軍 37,034，並記德軍到 6 月 18 日約 26,000 人陣亡、負傷或失蹤。英國官方戰史記，戰前預測曾設想 7 月 1 日（登陸後第 25 日）的占領區可達利雪、阿朗松、雷恩與聖馬洛，實際不到該區的五分之一，英國第 2 軍團月底仍缺三個師。美國陸軍官方戰史記，瑟堡預計陷落日訂在登陸後第 15 日，實際第 21 日攻下。',
    },
    certainty: 'confirmed',
    certaintyNote: {
      'zh-TW':
        '美國陸軍官方戰史引 SHAEF 表，記自 D 日起上岸 929,000 人、586,000 噸、177,000 輛，註腳寫出自 SHAEF 截至登陸後第 27 日的每日摘要，截止日比英國官方戰史的 6 月 30 日晚，兩組數字不相加。傷亡表已扣除先報失蹤後歸隊的人。德軍傷亡只有到 6 月 18 日的數字。地圖標卡昂與瑟堡兩處。',
    },
    places: [
      {
        name: { 'zh-TW': '卡昂', en: 'Caen' },
        location: { lon: -0.371, lat: 49.182 },
      },
      { name: { 'zh-TW': '瑟堡', en: 'Cherbourg' }, location: { lon: -1.625, lat: 49.639 } },
    ],
    camera: { target: { lon: -0.998, lat: 49.41 }, distanceKm: 110 },
    sourceIds: ['ellis-victory', 'harrison-cca'],
  },
];
