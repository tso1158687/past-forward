# 諾曼第登陸：導覽

**狀態：15 站已寫入資料（2026-12-14），含兩題猜測題與兩個決策點。這份文件是 `src/app/data/scenarios/normandy-1944/story.ts` 的依據；要改旁白裡的事實、猜測題或決策點，先改這裡。**

## 旁白是怎麼寫的

- 每一站講一到四個事件節點；40 個節點每一個剛好在一站裡講到一次（`scenario.spec.ts` 檢查）。
- 旁白的每一句都是那一站所列節點 `summary` 的濃縮，不加節點裡沒有的事實；節點每一句的原文出處在 [normandy-events-verified.md](normandy-events-verified.md) 附錄二的「句子對照」表。有幾處用了節點以外的段落，是主持人自己在原文裡讀的，列在下面「節點以外的段落」。方位字眼（東邊、北面、兩處海灘之間等）照座標寫（decisions D103）。
- `prisoners` 一站的旁白就是節點 `prisoners-killed` 的 `summary` 三句，一字不差；規矩見 normandy-events-verified.md「殺害戰俘的一個節點」。
- 德軍一側的事照節點的寫法：是三國官方戰史依德軍日誌與戰後手稿寫的轉述。
- 不用形容詞與評價；數字寫明出自哪一本，兩本不同就並列。

## 節點以外的段落

| 站                                        | 句子                                                                                                                          | 原文（暫存區 `/tmp/pf-normandy/texts/`，不在專案裡）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `night-drop` 第 1 段                      | 登陸原訂在 6 月 5 日。月光與潮汐的條件，6 月第一週只有 5、6、7 日三天可用。                                                   | Pogue《The Supreme Command》第 9 章（`pogue-supreme-command/USA-E-Supreme-9.txt:389–392`）："only three days in early June--5, 6, and 7--filled all requirements of the invasion force. On 8 May, the Supreme Commander … selected the date of Y plus 4 (5 June)."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 同上                                      | 4 日清晨，氣象官報告 5 日的天氣不容許空軍出動，艾森豪決定延後 24 小時                                                         | 同檔 502–510："In the early morning of 4 June, the meteorological officers revealed that conditions on the following day would not permit the air forces to carry out their part of the assault program. … General Eisenhower … ordered a twenty-four-hour postponement and called for a meeting at 2130 that evening to decide whether the attack could begin on 6 June." 艾森豪的報告（`eisenhower-aef-report/AEF-Report-2.txt:10–14`）："at our meeting on the morning of the 4th I decided that a postponement of at least 24 hours would be necessary."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 同上                                      | 當晚他暫定 6 日，5 日清晨維持這個決定。                                                                                       | 同檔 555–566："The orders went out to the fleet that the attack was on, but a final meeting … was set for the early morning of 5 June. … General Eisenhower held to his decision of the previous evening."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `first-evening` 第 1、3、4 段             | 「海上登陸開始前兩個鐘頭」與倫德斯特的理由；「倫德斯特沒有爭辯，也沒有設法直接找希特勒」；「這時雲已經散了…要等天黑才能再走」 | Harrison《Cross-Channel Attack》第 8 章（`cross-channel-attack/USA-E-XChannel-8.txt:550`）："It was between 0330 and 0400, two hours before the seaborne landings … He estimated that the reported airborne landings were on such a large scale that they could not be a mere deception maneuver … The attack, whatever its character, should therefore be met with all available force. … Rundstedt apparently accepted this critical intervention by Hitler's staff without argument. He made no effort to reach Hitler himself. … But by then cloud cover had broken up. Allied fighters and bombers ranged the skies smashing at everything that moved. It was necessary to delay the move further until dark."                                                                                                                                                                                                                                                                                                                                      |
| `first-evening` 第 4 段                   | 英國官方戰史記約 14 時 30 分                                                                                                  | Ellis（`ellis-victory-in-the-west-1/VictoryWestVol1_djvu.txt:13784–13786`）："Hitler's ban had in fact been removed at about two-thirty in the afternoon, when von Rundstedt was at last authorised to move both the 12th SS and the Panzer Lehr Divisions up to the front."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `peninsula-cut` 第 2、3 段                | 隆美爾 14 日的決定、第 7 軍團的命令、第 84 軍分成兩群、法姆巴赫 16 日的電話；「十五分鐘」與「這表示第 77 師抽不出來」         | Harrison 第 10 章（`cross-channel-attack/USA-E-XChannel-10.txt:260–266`）："On 14 June it had been clear to Rommel that he must reckon with an American break-through at St. Sauveur that might cut the peninsula. He decided accordingly that two divisions (the 709th and the 243d) were sufficient for the defense of Cherbourg and that the 77th Division should be moved to defend against the Americans' westward push. Seventh Army issued orders accordingly and provided that, if the peninsula were cut … the 709th, 243d, and remnants of the 91st Division should fall back on Cherbourg. Against this contingency, LXXXIV Corps divided the Cotentin forces into two groups: Group von Schlieben, to be charged with the defense of Cherbourg … Fifteen minutes after Fahrmbacher had made his report … Seventh Army was informed by Army Group B that Hitler had forbidden the planned withdrawal of Group von Schlieben on Cherbourg. This meant that it would be impossible to shift the 77th Division from von Schlieben's right flank" |
| `epsom` 第 3 段                           | 穆昂被英軍佔領後，德軍第 21 裝甲師的戰車強力反擊，把它奪回                                                                    | Ellis 18301–18303："Further south Mouen was taken, but by a strong counter-attack tanks of the 21st Panzer Division recovered it; the close country from there to the river remained in German hands."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `first-evening`、`peninsula-cut` 的決策點 | 見下面「決策點」                                                                                                              | 見下面                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `peninsula-cut`、`epsom` 的猜測題         | 見下面「猜測題」                                                                                                              | 見下面                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## 各站的旁白（從資料印出來的）

### `night-drop`（6 月 6 日）登陸前的一夜

- 講的節點：`british-airborne`、`american-airborne`
- 來源：`ellis-victory`、`harrison-cca`、`stacey-victory`、`afa-utah`、`pogue-supreme`、`shaef-report`

1. 登陸原訂在 6 月 5 日。月光與潮汐的條件，6 月第一週只有 5、6、7 日三天可用。4 日清晨，氣象官報告 5 日的天氣不容許空軍出動，艾森豪決定延後 24 小時；當晚他暫定 6 日，5 日清晨維持這個決定。
2. 6 日午夜過後幾分鐘，英國第 6 空降師的突擊小組乘六架滑翔機越過法國海岸，十五分鐘內奪下貝努維爾與朗維爾的兩座橋。第 9 傘兵營攻進梅維爾砲台，4 時 45 分發出成功的信號。天亮時，迪沃河上的三座橋已經炸斷。
3. 西邊，美國第 82、第 101 空降師的六個傘兵團、超過 13,000 人，在海灘登陸前五小時夜間跳傘。第 82 空降師的空降遠不理想，第 507 傘兵團散落很廣；第 505 傘兵團是降得最好的之一，它的第 3 營 4 時 30 分佔領聖梅爾埃格利斯。第 101 空降師的空降也不好，跳傘的 6,600 人，到這一天結束只集結起大約 2,500 人。

### `american-beaches`（6 月 6 日）猶他與奧馬哈

- 講的節點：`utah-beach`、`omaha-beach`、`pointe-du-hoc`
- 來源：`afa-utah`、`harrison-cca`、`afa-omaha`

1. 美國第 4 步兵師在猶他海灘登陸，第一波預定 6 時 30 分上岸。登陸點比預定的位置偏南約 2,000 碼，岸上幾乎沒有抵抗。到這一天結束，超過 20,000 人與 1,700 輛車上了岸，全師傷亡 197 人。
2. 6 時 30 分，美國第 5 軍在奧馬哈海灘登陸，第 1 步兵師領頭，右邊是從第 29 步兵師配屬來的第 116 團。德軍第 84 軍與第 7 軍團大半天都以為這裡的登陸被擋在水邊。到日終，第 5 軍只佔住濱海聖洛朗與科勒維爾之間一條最深不到 1.5 英里的窄帶。當天的傷亡，一本官方戰史記約 2,000 人，另一本依後來修正的報表記約 3,000 人。
3. 兩處海灘之間的奧克角，遊騎兵第 2 營的三個連用繩索和梯子爬上崖頂，發現砲位是空的。約 9 時，兩名遊騎兵在內陸的一條小路上找到五門砲，把它們破壞。之後德軍連續反攻，遊騎兵被圍了兩天，到 8 日中午前才解圍，戰力只剩約 90 人。

### `british-beaches`（6 月 6 日）黃金、朱諾、寶劍

- 講的節點：`gold-beach`、`juno-beach`、`sword-beach`
- 來源：`ellis-victory`、`stacey-victory`、`montgomery-despatch`、`harrison-cca`

1. 英國第 50 步兵師在黃金海灘登陸，中午過後不久全師都在岸上。阿羅芒什約 21 時肅清。當晚前鋒推進到沃舒爾奧爾，午夜前佔住奧爾河上的橋；巴約還沒有攻下。
2. 加拿大第 3 步兵師在朱諾海灘登陸，H 時是第 7 旅 7 時 45 分、第 8 旅 7 時 55 分。庫爾瑟勒鎮到下午才攻下。入夜時，第 9 旅的前鋒到達維隆萊比松外圍；加拿大軍和東邊的英國第 3 步兵師之間，還隔著大約兩英里半。
3. 英國第 3 步兵師約 7 時 30 分起在寶劍海灘上岸，9 時前佔領埃爾芒維爾。傍晚，這個師決定在比耶維爾與貝維爾過夜，離卡昂大約三英里。美國陸軍官方戰史記，德軍第 21 裝甲師到 16 時才能出擊，一個營打到克雷塞龍，一部到海岸，黃昏前停止攻擊。加拿大官方戰史記，德軍師長後來說有一群戰車到了利翁的海邊，己方的證據不支持這個說法。

### `first-evening`（6 月 6 日）兩個裝甲師等了一個白天

- 講的節點：`german-reserves`、`d-day-evening`
- 來源：`harrison-cca`、`ellis-victory`、`stacey-victory`、`afa-omaha`

1. 6 月 6 日 3 時 30 分到 4 時之間，海上登陸開始前兩個鐘頭，德軍西線總司令倫德斯特下令黨衛軍第 12 裝甲師立即向卡昂移動，裝甲教導師準備移動。美國陸軍官方戰史記他的理由：空降的規模這麼大，不會只是佯動，後面一定有海上登陸；不管這裡是主攻還是助攻，都要立刻用全部兵力打回去。
2. 這兩個師不歸他指揮，是國防軍最高統帥部的預備隊。為了搶時間，他先下命令，再通知統帥部，請求核准。
3. 統帥部沒有核准。約 7 時 30 分，約德爾通知倫德斯特：兩個師要等希特勒的命令才能投入，第 12 師停在利雪，裝甲教導師不動。美國陸軍官方戰史記，倫德斯特沒有爭辯，也沒有設法直接找希特勒。英國官方戰史的說法略有不同：10 時通知的是第 12 師可以移動、裝甲教導師不動，沒有統帥部的命令兩個師都不得投入。
4. 美國陸軍官方戰史記，希特勒 16 時才放行；英國官方戰史記約 14 時 30 分。這時雲已經散了，盟軍的飛機攻擊路上一切會動的東西，兩個師要等天黑才能再走。
5. 到 6 日入夜，從海上上岸的盟軍超過 13 萬人，加上空降部隊 2 萬 3 千餘人，一共 15 萬 6 千餘人。五處灘頭還沒有連成一片：猶他的灘頭沒有向南接到奧馬哈，奧馬哈一帶的縱深不超過 1.5 英里，英國第 3 師與加拿大第 3 師之間還有一個大缺口。

### `inland`（6 月 8 日）巴約、貝桑港與卡昂以西

- 講的節點：`bayeux`、`canadians-12ss`、`port-en-bessin`
- 來源：`ellis-victory`、`harrison-cca`、`stacey-victory`、`afa-omaha`

1. 6 月 7 日上午，英國第 50 步兵師第 56 旅的兩個營進入巴約，中午前肅清全城。
2. 東邊，加拿大第 3 步兵師 7 日中午前到達皮托、布雷特維爾與諾雷，第 9 旅的前衛佔領比隆，隨後攻下奧蒂。黨衛軍第 12 裝甲師下午才到戰場，先頭由庫爾特·邁爾率領。比隆這一天的結局，兩本官方戰史說法不同：加拿大的一本記下午稍晚被德軍奪走、經反擊奪回，英國的一本記德軍戰車被擊退、日落後那裡成為雙方之間的無人地帶。8 日皮托一度失守，晚上 8 時 30 分的反擊把它奪回。
3. 西邊，英國第 47 皇家海軍陸戰隊突擊隊 8 日 4 時攻下貝桑港，守軍指揮官帶約三百人投降。同一天，英軍在貝桑港附近第一次與向東進攻的美軍接觸；德軍仍守著德羅姆河西岸，想阻止兩個橋頭堡連在一起。

### `prisoners`（6 月 8 日）加拿大官方戰史記下的殺害戰俘

- 講的節點：`prisoners-killed`
- 來源：`stacey-victory`

1. 加拿大官方戰史記：6 月 7 日，一些已經投降的加拿大士兵被黨衛軍部隊殺害；日後對庫爾特·邁爾提出的控訴中，有一項載明 6 月 7 日在奧蒂與比隆一帶有 23 起殺害，這一項他獲判無罪。
2. 同書記，6 月 8 日皇家溫尼伯步槍團的 256 名傷亡裡有 105 人死亡，其中包括許多被俘後遭殺害的人；調查人員後來的結論是，6 月 8 日約有 45 名加拿大士兵被殺害，主要是這個團的人。
3. 同書記，邁爾 1945 年 12 月受加拿大軍事法庭審判，五項控訴中三項有罪，判處槍決，後由有覆核權的沃克斯將軍改為無期徒刑，1954 年 9 月獲釋。

### `link-up`（6 月 10 日）兩處美軍灘頭接上

- 講的節點：`isigny-trevieres`、`beachheads-join`
- 來源：`harrison-cca`、`afa-omaha`、`afa-utah`、`ellis-victory`

1. 艾森豪 6 月 7 日下令，優先把伊西尼與卡朗坦之間連起來。美國第 29 步兵師的第 175 團 8 日夜到 9 日凌晨進入伊西尼；特雷維耶爾在 9 日夜到 10 日上午拿下。9 日傍晚，德軍第 352 步兵師奉令向南撤到埃勒河一線。
2. 10 日清晨 6 時前，第 327 滑翔機步兵團的三個營都渡過杜沃河。這一天，從猶他來的部隊與從奧馬哈來的部隊第一次接觸。地點與時刻兩本書不同：一本寫正午後在歐維爾，另一本寫 15 時在卡茨附近。連結還很薄。

### `caen-front`（6 月 12 日）蒂伊、布雷維爾與一次空襲

- 講的節點：`tilly`、`panzer-group-west-bombed`、`breville`
- 來源：`ellis-victory`、`harrison-cca`、`afa-omaha`、`stacey-victory`

1. 6 月 9 日傍晚，英軍攻下蒂伊對岸的聖皮埃爾村，德軍裝甲教導師的先頭這時開始投入戰鬥。10 日英國第 7 裝甲師進攻；11 日一個旅攻進鎮中心，天黑時德軍仍佔著鎮的主要部分。英國官方戰史記，到 19 日第 50 步兵師把德軍趕出蒂伊。
2. 10 日，西線裝甲集群司令蓋爾打算在卡昂正北發動一次有限目標的攻擊，因為裝甲教導師已經嚴重削弱而取消。當天傍晚，他設在蒂里阿爾庫爾附近的司令部遭盟軍飛機攻擊，參謀長等 17 名軍官死亡，防區交回黨衛軍第 1 裝甲軍與第 7 軍團。
3. 奧恩河東岸，英軍 11 日清晨攻布雷維爾失敗，傷亡約兩百人。12 日 22 時，第 12 傘兵營與戰車再攻，午夜前拿下全村。

### `carentan`（6 月 14 日）卡朗坦

- 講的節點：`carentan`、`carentan-counterattack`、`azeville-quineville`、`la-fiere`
- 來源：`afa-utah`、`harrison-cca`、`fms-b839`、`ellis-victory`、`afa-omaha`

1. 美國第 101 空降師的第 502 傘兵團 6 月 10 至 11 日在卡朗坦的堤道上作戰。守城的德軍第 6 傘兵團在海特帶領下 11 日傍晚撤出，在西南建立防線；海特戰後的手稿寫，撤出時沒有遭到美軍干擾。12 日早晨，美軍從西南與東北兩面進城會合，城裡只剩德軍散兵。
2. 13 日清晨，黨衛軍第 17 裝甲擲彈兵師反攻，打到離卡朗坦邊緣 500 碼。10 時 30 分，美國第 2 裝甲師的一部趕到；下午第 101 空降師恢復主動，把德軍擊退。
3. 猶他灘頭的北面，美軍 9 日攻下阿澤維爾，12 日佔領被放棄的克里斯貝克砲台，14 日拿下基內維爾。西面，第 82 空降師 9 日發起強渡拉菲耶爾堤道的攻擊；接著進攻的第 90 步兵師 10 日被德軍第 91 師擋住，13 日師長與兩名團長被撤換。

### `caumont`（6 月 14 日）科蒙的缺口與維萊博卡日

- 講的節點：`caumont`、`villers-bocage`、`st-lo-halted`
- 來源：`harrison-cca`、`afa-omaha`、`ellis-victory`、`stacey-victory`

1. 6 月 10、11 日，德軍防線在貝里尼與朗格雷之間有一個寬逾十英里的缺口。美國第 1 步兵師 12 日出擊，巡邏隊當晚進入科蒙，13 日清晨把它清完。旁邊的第 2 步兵師攻 192 高地，被擋在埃勒河。
2. 13 日清晨，英國第 7 裝甲師的第 22 裝甲旅轉向維萊博卡日。進鎮沒有遇到困難，穿過鎮的車隊卻被路旁樹林裡的虎式戰車擊毀。英軍什麼時候、怎麼退出，三本官方戰史說法不同；英國的一本記，師長決定放棄鎮內的戰鬥，14 日夜收回突出的部隊。
3. 13 日結束時，布萊德雷下令停止美國第 5 軍向聖洛的攻勢，原因之一是卡朗坦與伊西尼之間兩個軍的連結還很薄。到 18 日，聖洛前面的攻勢全部停下，各部佔的位置守了接下來兩週。

### `peninsula-cut`（6 月 18 日）切斷科唐坦半島

- 講的節點：`st-sauveur`、`peninsula-cut`、`margival-orders`、`douvres-radar`
- 來源：`afa-utah`、`harrison-cca`、`shaef-report`、`stacey-victory`、`ellis-victory`、`skl-ktb-58`、`montgomery-despatch`

1. 布萊德雷 6 月 9 日指示：先切斷科唐坦半島，再攻瑟堡。16 日，美國第 82 空降師與第 9 步兵師到達杜沃河，佔領聖索沃勒維孔特，天黑前在對岸建立橋頭堡。
2. 德軍這一邊，美國陸軍官方戰史記，隆美爾 14 日就料到半島可能被切斷，決定第 709、第 243 兩個師足夠守瑟堡，第 77 師要調去擋美軍向西的推進。第 7 軍團據此下令：半島一旦被切斷，這兩個師與第 91 師的殘部退守瑟堡。第 84 軍把半島上的部隊分成兩群，施利本戰鬥群負責守瑟堡。16 日上午，第 84 軍軍長法姆巴赫打電話給軍團：預定的兵力分割必須立刻執行。
3. 法姆巴赫報告後十五分鐘，B 集團軍群通知第 7 軍團：希特勒禁止施利本戰鬥群撤往瑟堡。美國陸軍官方戰史記，這表示第 77 師抽不出來。17 日，希特勒在蘇瓦松附近的馬日瓦勒會見倫德斯特與隆美爾；這一天他的新命令仍然不准第 77 師南移，要隆美爾盡可能久地守住瑟堡，施利本只能在壓力下後撤。德國海軍作戰日誌的英譯本卻記，元首命令西面戰線向北與向南撤開。英國官方戰史寫沒有任何撤退許可，加拿大官方戰史寫會議沒有結論；幾種說法並列。
4. 《Utah Beach to Cherbourg》記，17 日 22 時美國第 9 步兵師切斷通往巴訥維爾的公路，那是半島最後一條主要出口，18 日清晨到達巴訥維爾；切斷的日子各書寫法不同，從 17 日到 18 日都有。德軍第 77 師的部隊 17 日夜到 18 日早晨試圖南撤，逃路被擋住，師長施特格曼被美軍戰鬥轟炸機擊中身亡。19 日，接手的巴赫雷爾上校帶約 1,400 人向南通過。
5. 同一天在東邊，英軍突擊隊攻下杜夫爾的兩處雷達站，俘虜 6 名軍官與 214 名其他官兵。這個據點從 6 月 6 日守到 17 日。

### `storm`（6 月 22 日）暴風

- 講的節點：`channel-storm`、`montebourg-valognes`
- 來源：`harrison-cca`、`ellis-victory`、`shaef-report`、`stacey-victory`、`pogue-supreme`、`afa-utah`

1. 6 月 19 日，一場暴風襲擊英吉利海峽的登陸區，到 22 日才減弱。奧馬哈外的美方人工港全毀，不再重建；阿羅芒什的英方人工港受損較輕，修復後繼續使用。約 800 艘船艇擱淺。卸載停了多久，各書說法不同，從將近 48 小時到三天半都有。
2. 暴風這幾天，美國第 4 步兵師繼續向北：19 日傍晚進入德軍已經放棄的蒙特堡，20 日發現瓦洛涅也沒有德軍。施利本 19 日決定脫離接觸，退進瑟堡外圍離港 4 至 6 英里的半圓防線。21 日夜，柯林斯向他送出最後通牒，22 日 9 時到期。

### `epsom`（6 月 28 日）埃普索姆

- 講的節點：`fontenay-rauray`、`epsom`
- 來源：`ellis-victory`、`stacey-victory`

1. 6 月 25 日，英國第 30 軍先攻，目的是保護第 8 軍的右翼。第 49 步兵師在濃霧中進攻，上午攻下下豐特奈；勞雷到 27 日午後才攻下。
2. 26 日清晨，英國第 8 軍發動埃普索姆作戰。第 15 蘇格蘭師 7 時 30 分出發，要奪取南面 5 英里的奧東河橋；當天攻下舍，沒有到達奧東河。27 日，一個營奪得圖爾莫維爾附近一座完好的橋，第 11 裝甲師的戰車隨後過河。
3. 28 日，第 29 裝甲旅從巴龍一帶攻 112 高地，上午沒有結果；中午過後，第 11 裝甲師奉令守住橋頭堡，不向奧恩河前進。奧東河北面的穆昂被英軍佔領後，德軍第 21 裝甲師的戰車強力反擊，把它奪回。

### `cherbourg`（6 月 29 日）瑟堡

- 講的節點：`cherbourg-assault`、`cherbourg-surrender`、`cap-de-la-hague`
- 來源：`afa-utah`、`harrison-cca`、`ellis-victory`

1. 6 月 22 日上午，最後通牒到期，沒有回音。轟炸從 12 時 40 分開始，地面部隊 14 時出擊。當天沒有任何地方真正突破，主防線到 24 日才被突破。25 日下午，盟軍艦隊靠近砲擊；這一天美軍攻魯勒堡，上層約 22 時攻下。
2. 26 日午後，美軍到達奧克特維爾外緣的地下掩蔽所，約 800 人投降，包括施利本與海軍的亨內克。美軍要施利本下令全面投降，他拒絕，說通訊太差。27 日上午兵工廠投降；最後的港口堡壘 29 日投降。港池全被沉船堵住，第一批貨物要到 7 月 16 日才上岸。
3. 半島的兩個角落還在抵抗。東北的萊維角，最後的據點 26 至 27 日被攻下，那裡的指揮官 27 日午夜前帶 990 人投降。西北的阿格角，美國第 9 步兵師 29 日上午起進攻，30 日突破最後一道有組織的防線；7 月 1 日岬上的抵抗停止，被俘超過 6,000 人。

### `end-of-june`（6 月 30 日）六月的最後一天

- 講的節點：`german-command-crisis`、`epsom-counterattack`、`end-of-june`
- 來源：`harrison-cca`、`ellis-victory`、`stacey-victory`、`skl-ktb-58`、`montgomery-despatch`

1. 6 月 28 日，德軍第 7 軍團司令多爾曼死於心臟病發，黨衛軍第 2 裝甲軍司令豪塞爾接替他。29 日，倫德斯特與隆美爾到貝希特斯加登見希特勒，希特勒重申固守。
2. 29 日下午，黨衛軍第 2 裝甲軍反擊奧東河的橋頭堡，天黑前大致耗盡；加拿大官方戰史記，它把橋頭堡縮小了一些。鄧普西把第 11 裝甲師的裝甲部隊撤回突出部，天黑後第 29 裝甲旅離開 112 高地。
3. 30 日，西線裝甲集群司令蓋爾與豪塞爾建議撤出卡昂一帶，退到艦砲射程外較短的防線；美國陸軍官方戰史記，B 集團軍群約在 30 日午夜批准開始撤出。7 月 1 日倫德斯特附議，並請求自由行動；希特勒決定就地死守。
4. 英國官方戰史記，到 6 月 30 日，盟軍上岸 850,279 人、車輛 148,803 輛、物資 570,505 噸。傷亡表上，英國與加拿大 24,698 人，美軍 37,034 人；德軍到 6 月 18 日約 26,000 人陣亡、負傷或失蹤。戰前的預測曾設想，7 月 1 日的佔領區可以到利雪、阿朗松、雷恩與聖馬洛；實際不到那個範圍的五分之一。瑟堡預計在登陸後第 15 日攻下，實際是第 21 日。

## 決策點

規則（CLAUDE.md「史料規則」、decisions D89）：每個做法與說明都要有原文出處；來源沒有記載的做法照實標成「讀過的來源裡沒有人這樣提出」，下這個判斷之前把來源裡那幾天的段落整段讀過。畫面上三種標示：`taken`（實際採取的）、`urged`（來源記載有人這樣主張）、`unrecorded`（讀過的來源裡沒有人這樣提出）。

### `first-evening`：6 月 6 日清晨，統帥部怎麼回覆倫德斯特

題目：6 月 6 日清晨。倫德斯特已經先下令黨衛軍第 12 裝甲師開動、裝甲教導師準備開動，再請國防軍最高統帥部核准。統帥部要怎麼回覆？

讀過的段落：Harrison《Cross-Channel Attack》第 8 章講德軍指揮的整段（`cross-channel-attack/USA-E-XChannel-8.txt:546–558`）；Ellis 第 10 章德軍 D 日開場與下午的兩段（`ellis-victory-in-the-west-1/VictoryWestVol1_djvu.txt:13415–13445`、`14396–14420`）。

| 做法                             | 標示                | 原文                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 核准：兩個師照倫德斯特的命令行動 | `urged`（倫德斯特） | Harrison 8:550："It was between 0330 and 0400, two hours before the seaborne landings, that he ordered the 12th SS Panzer Division to move immediately toward Caen and the Panzer Lehr Division to prepare for similar movement. … Rundstedt wanted [to] have armor at hand to counterattack [in] the first hours. There was therefore no time to debate contingencies. … To save precious time Rundstedt issued his orders first and then notified OKW of the action, requesting approval." |
| 不准：等希特勒的命令             | `taken`             | 同段："OKW did not approve. At about 0730 Jodl informed Rundstedt that the two divisions would not be committed until orders were received from Hitler. … They waited until 1600 when Hitler at last gave the word to move both division[s]".                                                                                                                                                                                                                                                |
| 兩個師留給別處，防備第二次登陸   | `unrecorded`        | 上列段落裡沒有人這樣提出。Ellis 14396 起記的正好相反："Shortly before 5 p.m. the German Seventh Army's Chief of Staff was told that it was 'the desire of OKW that the enemy in the bridgehead be destroyed by the evening of June 6 as there is a danger of fresh landings by sea and air. According to General Jodl's orders all available forces must be diverted to the point of penetration in Calvados.'"                                                                              |

兩本書的時刻不同，旁白與說明用 Harrison 的：Harrison 寫約 7 時 30 分約德爾通知不准；Ellis 13415 起寫 "At ten o'clock he was informed that the 12th could move but Panzer Lehr was not to move, and neither would be committed without orders from OKW."希特勒放行的時刻兩本也不同：Harrison 寫 16 時，Ellis 13784 行寫約 14 時 30 分；旁白與「不准」那個做法的說明並列這兩個時刻。（節點 `german-reserves` 的說明裡並列了這幾個說法。）

### `peninsula-cut`：6 月 16 日，要不要照計畫把半島上的部隊分開

題目：6 月 16 日上午。美軍快要打到西海岸，第 84 軍要求立刻照計畫把半島上的部隊分成兩群。希特勒要下什麼命令？

讀過的段落：Harrison 第 10 章從隆美爾 14 日的計畫到 17 日的新命令（`cross-channel-attack/USA-E-XChannel-10.txt:252–272`）；Ellis 講馬日瓦勒會議的一段（17540 行起）；Stacey `Victory-6.txt:1421–1422`。

| 做法                                   | 標示                                    | 原文                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 照計畫分開：第 77 師南移，其餘退守瑟堡 | `urged`（法姆巴赫；隆美爾 14 日的計畫） | Harrison 10:262："On the morning of the 16th General Fahrmbacher of LXXXIV Corps telephoned army that the planned division of forces must be carried out at once." 10:268："After Rommel had left the command post, Fahrmbacher called Seventh Army to say that he had decided to shift the whole 77th Division to the vicinity of St. Sauveur. … Army thereupon forbade the move."                                                                    |
| 不准後撤：施利本的部隊守在原地         | `taken`（希特勒）                       | Harrison 10:266："Army was informed by Army Group B that Hitler had forbidden the planned withdrawal of Group von Schlieben on Cherbourg." 10:270："On the morning of 17 June Hitler at Soissons issued a new order. He still did not authorize the 77th Division to pull out to the south. Instead he directed Rommel to defend Cherbourg under all circumstances as long as possible; Schlieben was permitted to withdraw, but only under pressure." |
| 全部南撤：放棄瑟堡，保住半島上的部隊   | `unrecorded`                            | 上列段落裡沒有人這樣提出。Harrison 10:256 記兩位元帥 17 日的主張是局部後撤："…in order to shorten their lines and mass their forces. They predicted the fall of Cherbourg and asked that future plans be made accordingly."                                                                                                                                                                                                                            |

### 沒有做成決策點的

- 艾森豪 4 日至 5 日延後與定案：這是「實際採取的做法」很清楚、但來源裡沒有一個具名的人主張別的日期的情形（Pogue 記的是空軍兩位主官認為「chancey」、蒙哥馬利主張出發），做成選項會變成猜測，只放進第一站的旁白。
- 施韋彭堡與豪塞爾建議撤出卡昂口袋：節點 `german-command-crisis` 有。加拿大官方戰史記建議在 6 月 30 日送出、7 月 1 日希特勒決定就地死守，決定落在這一章的最後一天之後，只放進最後一站的旁白。

## 猜測題

規則：答案由程式取部隊資料裡那一晚的位置，只能問「親自看過、不是約略位置」的那幾筆（`isFirmAnswer`）。這一章符合的只有兩筆，都是主持人自己讀過原文的（[normandy-unit-positions.md](normandy-unit-positions.md)「主持人審稿時的修改」）。態勢圖的符號位置一律是約略位置，不能當答案。

| 站                      | 部隊      | 題目                                                                                                           | 答案         | 原文                                                                                                                                              |
| ----------------------- | --------- | -------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `peninsula-cut`（6/18） | `de-77`   | 美軍正要切斷半島。德軍第 77 師（番號 77 的棋子）奉令南撤；6 月 18 日黎明前，它的一部在哪個村子撞上美軍的陣地？ | 聖雅克德內烏 | Harrison 10:280："Elements of the 77th Division trying to move south attacked here before daylight on 18 June"（「here」是 St. Jacques-de-Néhou） |
| `epsom`（6/28）         | `de-21pz` | 埃普索姆作戰的第三天。6 月 28 日，德軍第 21 裝甲師（番號 21 的棋子）的戰車在奧東河北面反擊，奪回了哪個村子？   | 穆昂         | Ellis 18301–18303："Further south Mouen was taken, but by a strong counter-attack tanks of the 21st Panzer Division recovered it"                 |

`scenario.spec.ts` 另外檢查：前一站棋子離答案超過 8 公里（40 公里除以這一章的 `mapScale` 5）、出題時的鏡頭中心離答案超過 5 公里、答案的地名出現在那一筆位置的說明裡、那一站列了答案的來源。

放棄的一題：`de-91` 6 月 8 日在聖科姆迪蒙。Harrison 第 9 章（194 行）記那個營當天就撤走了，所以不是當晚的位置。

## 獨立查核

一位沒有前文的查核助手（2026-12-14）拿 15 站的旁白、兩個決策點與兩題猜測題對節點與原文；報告原文在暫存區 `/tmp/pf-normandy/check/V6.md`，不在專案裡。

通過的：40 個節點每個剛好在一站出現一次；`prisoners` 一站與節點摘要一字不差；沒有評價式的形容詞或節點沒有的因果；兩個決策點每個做法的事實都有原文，兩個「讀過的來源裡沒有人這樣提出」成立；兩題猜測題的答案正確。

不合的都改了：

| 站                                        | 查核意見                                                                                                         | 改法                                                                    |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `first-evening`、`peninsula-cut`、`epsom` | 有七處句子不在節點裡，也沒有登記在「節點以外的段落」（原文裡查得到）                                             | 補登記在上面的表                                                        |
| `peninsula-cut` 第 2 段                   | 「歸施利本指揮」原文沒有這個字樣                                                                                 | 照 Harrison 10:260 改寫：第 84 軍把部隊分成兩群，施利本戰鬥群負責守瑟堡 |
| `caen-front` 第 1 段                      | 「蒂伊要到 19 日才拿下」把「不晚於 19 日」說成確切日期                                                           | 改成「英國官方戰史記，到 19 日…趕出蒂伊」                               |
| `night-drop` 第 3 段                      | 「兩個師都散得很開」節點沒有                                                                                     | 照節點改寫                                                              |
| `british-beaches` 第 2、3 段              | 7 時 45 分、7 時 55 分是 H 時，不是上岸時刻；第 21 裝甲師「一部到了海岸」沒有保留加拿大官方戰史的保留意見        | 兩處都改                                                                |
| `first-evening` 第 4 段與決策點           | 希特勒放行只寫 16 時，英國官方戰史寫約 14 時 30 分；題目寫「兩個師開動」，原文是一個師開動、一個師準備           | 並列兩個時刻；題目與選項照原文改                                        |
| `peninsula-cut` 第 3、4 段                | 「兩種說法並列」漏了英國與加拿大官方戰史的說法；切斷的時刻沒有寫是哪一本                                         | 補上                                                                    |
| `carentan`、`link-up`、`american-beaches` | 幾處單位、職稱與時刻的寫法節點沒有（「第 4 步兵師」「團長」「強渡」「第 101 空降師的滑翔機步兵」、少了「預定」） | 照節點改                                                                |
| `cherbourg`、`end-of-june`                | 「漢堡」砲台（見事件文件）；上岸人數沒有寫是哪一本                                                               | 改                                                                      |

方位字眼（「兩處海灘之間」「東邊」「奧恩河東岸」「東北」「西北」）是照座標寫的，不是來源的話，留用（decisions D103）。「奧東河北面的穆昂」：Ellis 18301–18303 行寫穆昂被奪回後 "the close country from there to the river remained in German hands"，穆昂的座標也在奧東河以北。

查核提醒的一點留作紀錄：`first-evening` 第三個做法「兩個師留給別處」，來源裡最接近的是 Harrison 8:558 隆美爾認為把第 77 師等調離布列塔尼為時過早，對象不是這兩個裝甲師，所以仍標「讀過的來源裡沒有人這樣提出」。

**改後複查。** 另一位沒有前文的助手（報告在暫存區 `/tmp/pf-normandy/check/R2.md`）拿原文只對改過的各段：沒有不合的；兩個決策點的題目、三個做法的標題與標示，和這份文件的「決策點」逐字相同。它指出兩句比原文寬，照它的意見收窄了：

| 站                        | 原來的句子                                                   | 原文                                                                                                                            | 改成                                                                               |
| ------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `british-beaches` 第 3 段 | 到海岸這一點只有德方的說法，加拿大官方戰史寫己方的證據不支持 | Stacey 第 5 章 1320–1323 行：不支持的是師長日後說的「一群戰車到了 Lion-sur-Mer 的海邊」；同句接著寫往呂克一帶的海岸當時是敞開的 | 加拿大官方戰史記，德軍師長後來說有一群戰車到了利翁的海邊，己方的證據不支持這個說法 |
| `link-up` 第 2 段         | 10 日清晨，第 327 滑翔機步兵團渡過杜沃河                     | 《Utah Beach to Cherbourg》第 5 章 384–387 行：1 時 45 分 C 連先過河，6 時前三個營都過了河                                      | 10 日清晨 6 時前，第 327 滑翔機步兵團的三個營都渡過杜沃河                          |

`peninsula-cut` 第 4 段（杜夫爾雷達站）不在改動清單裡，這一輪沒有再對。

收窄後的四句（導覽兩句、部隊說明兩句）再由一位沒有前文的助手拿原文對過（報告在暫存區 `/tmp/pf-normandy/check/R4.md`）：四句都與原文相符，新句在資料裡各出現一次。
