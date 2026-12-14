# 諾曼第登陸：鐵路

**狀態：地圖上畫的六條鐵路（`src/app/data/scenarios/normandy-1944/railways.ts`、`tools/map-chapters.mjs` 裡這一章的 `railways`）依這份文件（2026-12-14，地圖資料助手整理）。要改就先改這份文件。**

格式比照 [stalingrad-railways.md](stalingrad-railways.md) 與 [shanghai-railways.md](shanghai-railways.md)。

## 畫了什麼、沒畫什麼

章節範圍是 1944-06-06 到 06-30，地圖範圍西經 2.0 至東經 0.25、北緯 48.8 至 49.9。畫的是範圍內、1944 年 6 月已經通車、而且今日在 OpenStreetMap 上還有軌道可描的幹線與支線。

| 線                                                           | 資料代號            | 通車                                                                                                   | 畫不畫                                                                                                                                                        | 說明                                                                                                                                                  |
| ------------------------------------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 巴黎—瑟堡線（利雪—梅濟東—卡昂—巴約—利宋—卡朗坦—瓦洛涅—瑟堡） | `paris-cherbourg`   | 1858（利雪—卡昂 1855-12-29／1857-09-01，卡昂—瑟堡 1858-07-17）                                         | 畫：Lisieux—Mézidon-Canon—Moult-Argences—Frénouville-Cagny—Caen—Bretteville-Norrey—Audrieu—Bayeux—Le Molay-Littry—Lison—Carentan—Valognes—Cherbourg，共 13 站 | 範圍內的主幹線，也是 1944 年六月戰鬥中被提到的線（見下）。                                                                                            |
| 利宋—聖洛—庫唐斯—福利尼（利宋—朗巴勒線）                     | `lison-folligny`    | 1879（利宋—聖洛 1860-05-01；聖洛—庫唐斯 1878-12-30；庫唐斯—阿夫朗什一段 1879-12-29，福利尼在這一段上） | 畫：Lison—Pont-Hébert—Saint-Lô—Coutances—Folligny，共 5 站                                                                                                    | 朗巴勒在範圍外，畫到福利尼為止（再往南是地圖南緣之外）。                                                                                              |
| 巴黎—格朗維爾線（弗萊爾—維爾—福利尼—格朗維爾）               | `paris-granville`   | 1870（弗萊爾—維爾 1867，維爾—格朗維爾 1870）                                                           | 畫：Flers—Vire—Saint-Sever—Villedieu-les-Poêles—Folligny—Granville，共 6 站                                                                                   | 阿讓唐（Argentan）—弗萊爾這一段在北緯 48.8 以南，不在圖內。弗萊爾站本身（北緯 48.745）也在圖外，只取弗萊爾到維爾之間越過 48.8 的部分。                |
| 勒芒—梅濟東線（梅濟東—阿讓唐）                               | `mezidon-argentan`  | 1859（阿讓唐—梅濟東 1859-02-01）                                                                       | 畫：Mézidon-Canon—Saint-Pierre-sur-Dives—Argentan，共 3 站                                                                                                    | 阿讓唐在圖外（北緯 48.738），線畫到北緯 48.8 為止。                                                                                                   |
| 利雪—特魯維爾-多維爾線                                       | `lisieux-trouville` | 1863（利雪—蓬萊韋克 1858-07-01，蓬萊韋克—特魯維爾-多維爾 1863-07-01）                                  | 畫：Lisieux—Pont-l'Évêque—Trouville-Deauville，共 3 站                                                                                                        | 今日電氣化、單線，仍有客運。                                                                                                                          |
| 迪夫—特魯維爾-多維爾（梅濟東—特魯維爾-多維爾線的海岸段）     | `dives-trouville`   | 1884（迪夫—烏爾加特 1882-09-18，特魯維爾—維萊 1882-09-18，烏爾加特—維萊 1884-07-20）                   | 畫：Trouville-Deauville—Blonville-sur-Mer—Villers-sur-Mer—Houlgate—Dives-Cabourg，共 5 站                                                                     | 今日只有夏季客運（梅濟東—迪夫段已拆，見下）。1944 年的狀況見下面「1944 年六月還通不通」。                                                             |
| 梅濟東—迪夫-卡布爾（梅濟東—特魯維爾-多維爾線的內陸段）       | —                   | 1879-06-15                                                                                             | **不畫**                                                                                                                                                      | 1969 年停貨運、1975 年拆軌（維基）；OpenStreetMap 上只剩 `railway=abandoned`，沒有可描的軌道。                                                        |
| 卡昂—弗萊爾（卡昂—瑟里西-貝勒埃圖瓦勒線，經蒂里-阿庫爾）     | —                   | 1873-05-10（卡昂—貝尤）／1868-11-09（貝尤—瑟里西-貝勒埃圖瓦勒）                                        | **不畫**                                                                                                                                                      | 今日停駛（客運 1970、貨運 1978—1991），OpenStreetMap 標 `railway=disused`／`abandoned`；範圍內沒有任何 `station`／`halt` 節點可當站序，不編造線形。   |
| 卡昂—維爾（卡昂—維爾線）                                     | —                   | 1886-08-22（卡昂—奧奈-聖若爾日）／1891-06-01（到維爾）                                                 | **不畫**                                                                                                                                                      | 維基：「déposée」（已拆軌）；OpenStreetMap 只剩 `railway=abandoned`。                                                                                 |
| 卡朗坦—卡特雷（卡朗坦—卡特雷線）                             | —                   | 1889-07-01（拉艾迪皮伊—卡特雷）／1894-07-08（卡朗坦—拉艾迪皮伊）                                       | **不畫**                                                                                                                                                      | 1976 停客運、1979／1991 停貨運、1996 年全線除籍；OpenStreetMap 標 `railway=abandoned`。卡特雷、巴納維爾、波爾巴伊一帶的觀光鐵道不與卡朗坦相連，不畫。 |
| 瑟堡—巴爾弗勒（瑟堡—巴爾弗勒線）                             | —                   | 1911-07-09                                                                                             | **不畫**                                                                                                                                                      | 1950 年 10 月停駛、1951 年 2 月除籍；OpenStreetMap 標 `railway=abandoned`。                                                                           |
| 卡昂—庫爾瑟勒（卡昂—海邊線）                                 | —                   | 1875—1876                                                                                              | **不畫**                                                                                                                                                      | 1952-12-12 除籍；OpenStreetMap 標 `railway=abandoned`。                                                                                               |

不在候選清單、也沒有查的線：瓦洛涅—聖瓦斯特（1886，CFD 支線）、巴約—瑟堡以外的海岸窄軌線。

**所有通車年份都只有法文維基百科（B）。** 條目引用的原始文件（法令、Palau 的書）沒有核對；每條畫出的線都只有一條維基條目支持，沒有第二個來源。

## 通車年份的可信度

下面的引文是用 MediaWiki API 讀到的法文維基百科純文字（2026-12-14，User-Agent `map-research/1.0`，請求間隔 6 秒以上），逐字抄錄。

| 線                  | 原句（法文維基百科）                                                                                                                                                                                                                                                                                                 | 備註                                                                                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `paris-cherbourg`   | 〈Ligne de Mantes-la-Jolie à Cherbourg〉：「29 décembre 1855 : ouverture de Lisieux à Mondeville (gare provisoire)」「1er septembre 1857 : ouverture de Mondeville à Caen」「17 juillet 1858 : ouverture de Caen à Cherbourg」                                                                                       | 同條目另寫：「Finalement, la ligne entre Mantes-la-Jolie et Cherbourg a été ouverte en quatre étapes :」。1944 年六月的狀況見下。                                                         |
| `lison-folligny`    | 〈Ligne de Lison à Lamballe〉：「La liaison de Lison à Saint-Lô est ouverte à l’exploitation le 1er mai 1860.」「Le 30 décembre 1878, ouverture de la section Saint-Lô - Coutances et Avranches - Dol-de-Bretagne」「Le 29 décembre 1879, ouverture du tronçon Coutances - Avranches et Dol-de-Bretagne - Lamballe」 | 福利尼在庫唐斯—阿夫朗什之間（由座標與站序推得，條目這幾句沒有點名福利尼），所以取 1879。                                                                                                  |
| `paris-granville`   | 〈Ligne de Paris à Granville〉：「La ligne est ouverte en trois étapes : de Flers à Vire en 1867, puis de Vire à Granville en 1870.」                                                                                                                                                                                | 同條目另寫：「Ouvert le 2 juillet 1866, le premier tronçon permet de relier Argentan et Flers」——與前一句的「Flers à Vire en 1867」年份上是兩段（阿讓唐—弗萊爾 1866，弗萊爾—維爾 1867）。 |
| `mezidon-argentan`  | 〈Ligne du Mans à Mézidon〉：「Le 1er février 1859 entre Argentan et Mézidon. avec embranchement entre la gare de Coulibœuf et la gare de Falaise (1er novembre)」                                                                                                                                                   | 條目這句前面有「La ligne a été ouverte aux dates suivantes :」。                                                                                                                          |
| `lisieux-trouville` | 〈Ligne de Lisieux à Trouville - Deauville〉：「1er juillet 1858 : ouverture du tronçon de Lisieux à Pont-l'Évêque」「1er juillet 1863 : ouverture du prolongement de Pont-l'Évêque à Trouville - Deauville」                                                                                                        |                                                                                                                                                                                           |
| `dives-trouville`   | 〈Ligne de Mézidon à Trouville - Deauville〉：「18 septembre 1882 : Dives-Cabourg - Beuzeval-Houlgate (2,8 km) et Trouville - Villers-sur-Mer (10,8 km)」「20 juillet 1884 : Beuzeval-Houlgate - Villers-sur-Mer (9,2 km)」                                                                                          | Beuzeval-Houlgate 就是今日的 Houlgate 站（條目寫「Dives à Beuzeval (Houlgate)」）。                                                                                                       |

不畫的線所依據的原句（同一天讀的法文維基百科）：

- 梅濟東—迪夫：「La SNCF renonce une fois pour toutes au trafic de marchandises entre Mézidon et Dives-Cabourg le 3 novembre 1969. Cette section est déclassée en 1975 (entre les PK 0,571 et 27,067) pour être déferrée la même année.」
- 卡昂—弗萊爾：「31 mai 1970 : fermeture au service voyageurs de la ligne Caen - Cerisy-Belle-Étoile」「Le 19 mars 2003, Réseau ferré de France décréta la fermeture administrative de la ligne Caen-Flers.」
- 卡昂—維爾：「La ligne a été fermée au trafic voyageurs en 1938.」（條目第一段另寫「Par la suite, elle a été déclassée, puis déposée.」）
- 卡朗坦—卡特雷：「Elle a été déclassée en totalité (PK 313,109 à 356,200) le 10 avril 1996.」
- 瑟堡—巴爾弗勒：「La ligne Cherbourg-Barfleur est fermée en octobre 1950 à cause de sa vétusté et finalement déclassée en février 1951.」
- 卡昂—庫爾瑟勒：「La section entre la gare Saint-Julien à Caen (PN du CD n°22 inclus) et la gare de Courseulles, ainsi que le tronçon entre le dépôt de Saint-Julien et l'ancienne gare Saint-Martin, à Caen sont déclassés le 12 décembre 1952.」

**OpenStreetMap 現況的查法（2026-12-14，Overpass）：** 在六條不畫的線的中段各取一個約 4 公里見方的小範圍（Troarn、蒂里-阿庫爾、奧奈-蘇爾-敖東、巴普特、費爾芒維爾、杜夫爾），列出 `railway=rail|disused|abandoned|preserved|light_rail|narrow_gauge` 的路段。六處都沒有 `railway=rail`：Troarn 2 段 `abandoned`；蒂里-阿庫爾 7 段（`disused`／`abandoned`，條目名稱「Ligne de Caen à Cerisy-Belle-Étoile」）；奧奈 1 段 `abandoned`（「Ancienne ligne de Caen à Vire」）；巴普特 9 段 `abandoned`；費爾芒維爾 6 段 `abandoned`／`disused`；杜夫爾 4 段 `abandoned`。這只抽查了每條線的一個位置，**不等於整條線沒有軌道**；但烘焙程式只描 `railway=rail`，這幾條線在今日資料裡沒有現行軌道可描。

## 1944 年六月還通不通

- `paris-cherbourg`：條目寫「En juin et juillet 1944, la section de la ligne entre Cherbourg et Caen se retrouve au milieu des combats de la bataille de Normandie.」「La section de Cherbourg à Carentan est remise en fonction par les troupes américaines du génie à la fin de juillet 1944」。所以六月的卡朗坦—瑟堡一段不是通車運轉，而是在戰區；這一章畫的是「通車年份」，不代表六月每一天都有列車。
- `lisieux-trouville`：條目寫「La Seconde Guerre mondiale provoque une forte réduction de l'offre, puis les installations ferroviaires de Lisieux sont bombardées avec la ville par les Alliés et rendues inutilisables. Il faut attendre janvier 1945 pour retrouver un minimum de circulations.」利雪的轟炸日期條目沒寫。
- `dives-trouville`：條目寫「En 1944, la ligne est endommagée lors de la bataille de Normandie ; les trains reprennent leurs circulation à partir du 1er août 1945.」（這句在「梅濟東—迪夫」一節，說的是整條梅濟東—特魯維爾線。）
- `lison-folligny`、`paris-granville`、`mezidon-argentan`：條目沒有任何 1944 年的敘述，**查不到** 1944 年六月的運轉狀況。
- 空襲（盟軍登陸前的運輸計畫）把哪些線、哪一天切斷：沒有查，**不確定**。這份資料裡的線不標中斷。
- 卡昂—弗萊爾（不畫）：條目寫「À partir du 11 avril 1944, la circulation est restreinte à La Lande-Clécy au départ de Caen. Par ailleurs, c'est la seule ligne encore utilisable par les occupants au matin du 5 juin.」

## 線形和當年的差別

- 所有線形都是今日的軌道，不是 1944 年的。車站與線路 1944 年是否在今日位置：卡昂站（1944 年被炸毀後重建）、瑟堡站、利雪站（1956 年新站房）的位置與當年是否相同，沒有查。
- 車站節點：卡朗坦、瓦洛涅、瑟堡、聖洛、蓬萊韋克、蓬-埃貝爾在 OpenStreetMap 上不是節點而是站房建築（`way`）。這幾站的站序用的是站房輪廓上最接近中心的一個節點（卡朗坦用主入口節點），烘焙時程式再找最近的軌道。節點沒有名字，`railways.json` 的 `stations` 欄裡這幾站只顯示節點 id。
- 範圍外的站：阿讓唐、弗萊爾在圖外（北緯 48.8 以南），只當作線的端點；烘焙的結果會裁到地圖邊界內。

## 怎麼烘焙的

`node tools/bake-map-data.mjs normandy-1944 railways`：程式照 `map-chapters.mjs` 裡每條線的車站節點順序，向 OpenStreetMap 的 Overpass 服務取相鄰兩站之間的軌道，沿軌道找最短路徑接起來。沒有設 `trackFilter`（法國這一帶沒有高速新線，而且支線沒有標 `usage=main`），也沒有 `formerTrackAfter`。

烘焙時改過兩處（2026-12-14），都是補一個中間節點，不是車站：

- **巴黎—瑟堡線，瓦洛涅—瑟堡。** 第一次烘焙在這一段停下：軌道 28 公里、直線 17 公里，超過 1.5 倍。原因是今日的軌道在瓦洛涅之後先往西南繞過 Sottevast 一帶（北緯 49.529、西經 1.598 附近）再折向北到瑟堡，不是走錯線——兩端的站節點都落在 `Ligne de Mantes-la-Jolie à Cherbourg` 的軌道上。在兩站之間加一個這條線上的軌道節點 `2603501473`（沒有站），兩段變成 10 與 17 公里。
- **迪夫—特魯維爾-多維爾，特魯維爾—布隆維爾。** 第一次烘焙在這一段停下：軌道 8 公里、直線 5 公里。軌道從特魯維爾往東南出站再折回西邊（經過北緯 49.346 東經 0.094，再到北緯 49.329 東經 0.078），同樣是線本來的走法。加軌道節點 `6237206665`（沒有站），兩段變成 4 與 3 公里。
- 這兩個節點出自烘焙程式快取的 Overpass 回應（`tools/.cache/osm/rail-…json`）裡該線的軌道節點，選在兩站之間離折點最近處；它們在 `railways.json` 的 `stations` 欄只顯示節點 id。
- 程式把車站清單快取在 `tools/.cache/osm/stations-<站數>.json`，檔名只看站數。這一章第二次烘焙時站數是 31，撞上武漢一章的舊快取（內容是武漢的站），程式回報「找不到某個站」。照第六章的做法把那個檔移走（備份在 `/tmp/pf-normandy/stations-31.wuhan-cache.json`，原檔已不在），重跑時程式為這一章重新抓了一份同名檔；**下次烘焙武漢時，這個檔裡是諾曼第的站，會再撞一次，需要再移走。**
- 沒有任何一段用到「改用全部軌道」的退路（沒有 `trying every track` 的警告）；沒有設 `trackFilter`。

烘焙結果（2026-12-14，最後一次執行成功結束）：6 條線全部接上，每條線裁到地圖範圍內是一整段。各段的長度（公里）：

- `paris-cherbourg`：27、9、6、8、13、6、10、14、13（Lisieux 到 Lison）、18（到卡朗坦）、29（到瓦洛涅）、10、17（到瑟堡）。
- `lison-folligny`：10、8、29、27。
- `paris-granville`：28、13、14、15、14。
- `mezidon-argentan`：7、37。
- `lisieux-trouville`：17、12。
- `dives-trouville`：4、3、3、9、3。

`public/map/normandy-1944/railways.json` 裡 6 條線的座標點數（簡化後）：125、101、85、34、21、33。

## 獨立驗證

一位沒有前文的查核助手（2026-12-14）用維基百科的 API 重讀了六個法文條目，拿原句對 `railways.ts`；報告原文在暫存區 `/tmp/pf-normandy/check/V7.md`，不在專案裡。

| 線                                    | 資料裡的年份 | 查核讀到的原句                                                    | 結果                                                     |
| ------------------------------------- | ------------ | ----------------------------------------------------------------- | -------------------------------------------------------- |
| 巴黎—瑟堡（`paris-cherbourg`）        | 1858         | "17 juillet 1858 : ouverture de Caen à Cherbourg"                 | 相符（範圍內最後一段）                                   |
| 利宋—福利尼（`lison-folligny`）       | 1879         | "Le 29 décembre 1879, ouverture du tronçon Coutances - Avranches" | 相符；福利尼在這一段上是推論，條目沒有點名（上文已寫明） |
| 巴黎—格朗維爾（`paris-granville`）    | 1870         | "de Vire à Granville en 1870"                                     | 相符                                                     |
| 梅濟東—阿爾讓唐（`mezidon-argentan`） | 1859         | "Le 1er février 1859 entre Argentan et Mézidon"                   | 相符                                                     |
| 利雪—特魯維爾（`lisieux-trouville`）  | 1863         | "1er juillet 1863 : … Pont-l'Évêque à Trouville - Deauville"      | 相符                                                     |
| 迪沃—特魯維爾（`dives-trouville`）    | 1884         | "20 juillet 1884 : Beuzeval-Houlgate - Villers-sur-Mer"           | 相符（全線到 1884 年才通）                               |

六條的通車年份都早於 1944 年。這份文件引的三句 1944 年的話，查核助手也在條目裡讀到；另外三個條目沒有提 1944 年。沒有重查的：「卡昂—弗萊爾」那一句（不在畫的六條之內）。

自己可以重讀的指令（換條目名稱即可）：`curl -s -A "map-research/1.0" "https://fr.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&titles=Ligne_de_Lison_à_Lamballe"`
