# M1 6 月 6 日晚（2400 時）盟軍佔領範圍：讀圖結果

做法：美國陸軍官方戰史的四張圖（HyperWar 掃描，公有領域），每張用村鎮符號對位到今日經緯度（法文維基百科座標 API；單一仿射、六參數），再沿圖上「2400 戰線／當晚位置」描點，換成經緯度。Nominatim 在本次執行中被擋（HTTP 629），所以沒有第二來源可用，座標只用法文維基百科。檢查圖：把描出的線依經緯度再投回原圖畫上去。

## 結論先看

- 真的畫了「6 月 6 日 2400 戰線」的圖：Omaha 袋內圖 X（五個海灘全部，但英軍段與猶他段比較粗）、Cross-Channel Attack 圖 XIII（英軍三個海灘＋第 6 空降師，最細）。Utah 書內圖 9 與 Omaha 袋內圖 IX **沒有畫連續的戰線**，只畫各部隊當晚位置的橢圓，所以只能輸出成孤立多邊形。
- 沒有用的圖（已打開看過）：Cross-Channel Attack 圖 VII（Allied Assault Routes）、XI（V Corps D-Day Objectives，只有目標線與箭頭）、Utah 書內圖 2（Allied Assault Routes）。圖 XVI 是 D+1，未用。Utah 圖 9 的藍色虛線是目標線，沒有拿來當戰線。
- 範圍有：猶他（圖 X，粗略）、奧馬哈（圖 X；圖 IX 的橢圓當比對）、黃金／朱諾（圖 XIII，畫成一條連續戰線，依圖上的 50 Br／3 Cdn 師界切成兩塊）、寶劍（圖 XIII）、第 6 空降師奧恩河東岸（圖 XIII，粗略、兩端開放）、數個孤立橢圓（47 RM Cdo、45 RM Cdo、1 SS Bde 分隊、3 Para Bde 分隊、猶他段各空降／步兵單位橢圓）。
- 沒有畫戰線的：美軍空降師（82d、101st）在圖 X 只有虛線橢圓（附註說位置為概略），在圖 9 是一批小橢圓；**沒有一條「美軍空降區外框」**。圖 9 上聖梅爾埃格利斯（505th 橢圓）在圖 X 的猶他弧線之外，兩張圖畫的不是同一種東西（見比較節）。
- 圖 IX 只有 5 個控制點（不到 8 個），原因：圖上能認的只有 Vierville、St-Laurent、Colleville 三個村中心與 Louvières、Cabourg 兩個小聚落；其他是無維基座標的小村或地名（Vacqueville、Les Moulins、Hamel-au-Prêtre、Château de Vaumicel 等），Nominatim 被擋。殘差 RMS 0.11 km 只有 5 點、3 個參數，等於沒驗證到，位置只能當約 0.5 公里等級。

## 地圖與控制點

### Omaha Beachhead 袋內地圖 X "The D-Day Beachheads"

- 網址：https://www.ibiblio.org/hyperwar/USA/USA-A-Omaha/maps/USA-A-Omaha-X.jpg
- 圖例：「Allied positions at 2400, 6 June」（粗藍線）；右上框內註記 "Note: positions of airborne divisions of U.S. VII Corps, and location of German 916 and 914 infantry regiments are approximate"（原文如此，圖上註記寫 VII Corps）。
- 控制點 13 個，RMS 0.77 km，最大 1.46 km（仿射）。座標來源：法文維基百科座標 API（均為村鎮／市中心）。像素是原圖（下載的 JPEG）的座標，取村鎮符號中心。

| 地名 | 像素 x,y | 經度 | 緯度 | 殘差 km |
|---|---|---|---|---|
| Cherbourg-en-Cotentin | 175,91 | -1.6250 | 49.6389 | 0.02 |
| Valognes | 280,215 | -1.4692 | 49.5092 | 0.54 |
| Montebourg | 335,238 | -1.3794 | 49.4878 | 0.28 |
| Sainte-Mère-Église | 371,312 | -1.3178 | 49.4089 | 0.20 |
| Grandcamp-Maisy | 554,329 | -1.0411 | 49.3875 | 0.58 |
| Carentan-les-Marais | 419,415 | -1.2483 | 49.3033 | 0.29 |
| Isigny-sur-Mer | 510,402 | -1.1008 | 49.3186 | 0.46 |
| Port-en-Bessin-Huppain | 731,373 | -0.7553 | 49.3442 | 0.74 |
| Bayeux | 758,442 | -0.7028 | 49.2794 | 1.46 |
| Saint-Lô | 515,594 | -1.0917 | 49.1144 | 0.30 |
| Balleroy | 688,542 | -0.8381 | 49.1806 | 1.31 |
| Caen | 995,527 | -0.3706 | 49.1822 | 1.28 |
| Périers | 313,518 | -1.4072 | 49.1864 | 0.74 |

說明：Bayeux、Balleroy、Caen 殘差 1.3 至 1.5 公里，多半是這張小比例尺圖自己把符號畫偏（約 146 公尺／像素）。Trévières 的符號比座標偏 3 公里，已排除不用。Port-en-Bessin 用的是港口小點。

### Cross-Channel Attack 袋內地圖 XIII "The Second British Army on D Day"

- 網址：https://www.ibiblio.org/hyperwar/USA/USA-E-XChannel/maps/USA-E-XChannel-XIII.jpg
- 圖例：「Front line, 2400, 6 June」（有短齒的藍線；短齒朝德軍側）；另有 Landing area、Glider landing and drop zones（虛線圈 K,N,V,W,X,Y）、Resistance nest、Strong point。
- 控制點 15 個，RMS 0.37 km，最大 0.70 km（仿射）。座標來源：法文維基百科座標 API（均為村鎮／市中心）。像素是原圖（下載的 JPEG）的座標，取村鎮符號中心。

| 地名 | 像素 x,y | 經度 | 緯度 | 殘差 km |
|---|---|---|---|---|
| Bayeux | 159,356 | -0.7028 | 49.2794 | 0.37 |
| Bazenville | 352,302 | -0.5850 | 49.3036 | 0.37 |
| Creully | 439,332 | -0.5394 | 49.2844 | 0.70 |
| Coulombs (Calvados) | 391,429 | -0.5622 | 49.2511 | 0.13 |
| Esquay-sur-Seulles | 285,375 | -0.6228 | 49.2725 | 0.37 |
| Longues-sur-Mer | 176,194 | -0.6956 | 49.3358 | 0.67 |
| Vaucelles (Calvados) | 102,334 | -0.7358 | 49.2856 | 0.16 |
| Crépon (Calvados) | 424,270 | -0.5506 | 49.3161 | 0.31 |
| Anguerny | 670,402 | -0.3969 | 49.2664 | 0.21 |
| Anisy | 680,444 | -0.3919 | 49.2514 | 0.25 |
| Bénouville (Calvados) | 870,472 | -0.2786 | 49.2417 | 0.18 |
| Lion-sur-Mer | 815,325 | -0.3189 | 49.3011 | 0.31 |
| Ouistreham | 912,375 | -0.2583 | 49.2792 | 0.21 |
| Langrune-sur-Mer | 717,267 | -0.3717 | 49.3231 | 0.26 |
| Caen | 722,606 | -0.3706 | 49.1822 | 0.42 |

說明：符號是圖上的斜線「建成區」塊，不是教堂，所以取塊的中心；殘差 0.1 至 0.7 公里。

### Utah Beach to Cherbourg 書內地圖 9 "VII Corps Beachhead, End of D Day"

- 網址：https://www.ibiblio.org/hyperwar/USA/USA-A-Utah/maps/USA-A-Utah-9.jpg
- 圖例只有「D Day objective line」（藍色虛線＝當日目標線，不是實際戰線）與「German resistance」（紅色短齒）。藍色實線橢圓是各部隊當晚位置，圖例沒解釋，部隊番號寫在橢圓旁（例：12th Inf、1/502、3/8、359th）。
- 控制點 20 個，RMS 0.14 km，最大 0.25 km（仿射）。座標來源：法文維基百科座標 API（均為村鎮／市中心）。像素是原圖（下載的 JPEG）的座標，取村鎮符號中心。

| 地名 | 像素 x,y | 經度 | 緯度 | 殘差 km |
|---|---|---|---|---|
| Ravenoville | 497,295 | -1.2706 | 49.4567 | 0.12 |
| Foucarville | 530,353 | -1.2556 | 49.4425 | 0.11 |
| Beuzeville-au-Plain | 445,402 | -1.2861 | 49.4306 | 0.05 |
| Neuville-au-Plain | 320,409 | -1.3300 | 49.4275 | 0.12 |
| Émondeville | 295,279 | -1.3428 | 49.4589 | 0.10 |
| Azeville | 370,280 | -1.3128 | 49.4594 | 0.16 |
| Éroudeville | 157,198 | -1.3897 | 49.4767 | 0.19 |
| Gourbesville | 99,431 | -1.4100 | 49.4208 | 0.03 |
| Amfreville (Manche) | 155,480 | -1.3928 | 49.4100 | 0.21 |
| Audouville-la-Hubert | 570,497 | -1.2417 | 49.4106 | 0.11 |
| Sainte-Mère-Église | 357,493 | -1.3178 | 49.4089 | 0.05 |
| Chef-du-Pont | 280,593 | -1.3442 | 49.3844 | 0.04 |
| Carquebut | 313,648 | -1.3286 | 49.3733 | 0.24 |
| Hiesville | 502,660 | -1.2633 | 49.3717 | 0.07 |
| Sainte-Marie-du-Mont (Manche) | 608,632 | -1.2261 | 49.3783 | 0.05 |
| Vierville (Manche) | 548,710 | -1.2467 | 49.3603 | 0.06 |
| Angoville-au-Plain | 523,755 | -1.2542 | 49.3483 | 0.09 |
| Saint-Côme-du-Mont | 473,811 | -1.2711 | 49.3367 | 0.16 |
| Carentan-les-Marais | 540,943 | -1.2483 | 49.3033 | 0.23 |
| Montebourg | 200,142 | -1.3794 | 49.4878 | 0.25 |

說明：這張的底圖很精確（約 26 公尺／像素），殘差全在 0.25 公里內。

### Omaha Beachhead 袋內地圖 IX "Evening of D Day"

- 網址：https://www.ibiblio.org/hyperwar/USA/USA-A-Omaha/maps/USA-A-Omaha-IX.jpg
- 圖例：「Positions as of 2400」（藍色橢圓）、「Movements of support regiments (afternoon)」（粗藍箭頭）、「Movement of A Co (-), 5th Rangers」（藍色虛線箭頭）、「Enemy resistance areas in the evening」（紅短齒）。
- 控制點 5 個，RMS 0.11 km，最大 0.22 km（仿射）。座標來源：法文維基百科座標 API（Cabourg 小聚落除外，取自 Nominatim 本次唯一成功的一筆（OSM neighbourhood））。像素是原圖（下載的 JPEG）的座標，取村鎮符號中心。

| 地名 | 像素 x,y | 經度 | 緯度 | 殘差 km |
|---|---|---|---|---|
| Vierville-sur-Mer | 265,177 | -0.9050 | 49.3742 | 0.06 |
| Saint-Laurent-sur-Mer | 588,335 | -0.8764 | 49.3594 | 0.22 |
| Colleville-sur-Mer | 1008,367 | -0.8436 | 49.3483 | 0.08 |
| Louvières (Calvados) | 170,404 | -0.9189 | 49.3639 | 0.05 |
| Cabourg (hameau, Colleville-sur-Mer; OSM) | 1071,310 | -0.8365 | 49.3509 | 0.06 |

## 範圍：每個是從哪張圖哪條線描的

每個 `line` 都是依圖上畫的順序描的點（原圖約每 8 至 15 像素一點，XIII 約每 300 至 500 公尺一點，X 約每 1 至 1.5 公里一點）。`closesAlong: coast` 表示線的兩端都落在海岸，要成多邊形就沿海岸補回去（我沒有畫海岸，只有猶他給了圖上量的 `coastHelper` 供參考）。

| id | 取自 | 原文圖例 | 可信 | 閉合方式 | 備註 |
|---|---|---|---|---|---|
| utah | Omaha Beachhead X | "Allied positions at 2400, 6 June" (thick blue line) | rough | coast | Arc from the coast N of Ste-Mere-Eglise round to the Douve-estuary shore at the Veys. Both ends touch the coast; close along the coast. Map X is about 150 m per pixel so the line is good to about 1 km. |
| utah-carentan-line | Omaha Beachhead X | "Allied positions at 2400, 6 June" (thick blue line) | unsure | none | Separate thick blue line on map X: runs SW from the estuary to Carentan, then S. It is NOT joined to the Utah arc on the map and has open ends. Cannot tell from the map what part of it is held; it may represent the 101st front on the lower Douve. Do not close it. |
| omaha | Omaha Beachhead X | "Allied positions at 2400, 6 June" (thick blue line) | rough | coast | Salient on map X between the Pointe du Hoc ring (W) and the US/British boundary (E); both ends on the coast. Close along the coast. Compare omaha-ix-* ellipses from map IX. |
| pointe-du-hoc | Omaha Beachhead X | "Allied positions at 2400, 6 June" (thick blue line) small blue ring open to the sea | unsure | coast | Tiny blue U drawn on the coast at Grandcamp side with label "2 RN I-1". Size is below the map resolution; treat as a marker not an outline. |
| gold | Cross-Channel Attack XIII | "Front line, 2400, 6 June" (hatched blue line) plus 50 Br / 3 Cdn divisional boundary | clear | coast+boundary | The map draws Gold and Juno as ONE continuous front line. Split here at the 50 Br / 3 Cdn divisional boundary drawn on the same map. line = front from the west coast end (near Arromanches W side) to the junction at Creully S; "closure" = boundary segment listed junction -> coast at La Riviere; then close along the coast back to the start. Hatching ticks (enemy side) point outward on the W/S side, so held side is E/N toward the coast. |
| juno | Cross-Channel Attack XIII | "Front line, 2400, 6 June" plus 50 Br / 3 Cdn divisional boundary | clear | coast+boundary | Continuation of the front from the Gold junction at Creully S, round S of Courseulles, down the W side of the Anisy-Anguerny salient, back up the E side and N past Douvres-la-Delivrande to the coast at Langrune (the line ends at Langrune; the coast between Langrune and Lion-sur-Mer is open = Juno/Sword gap). after the line ends at Langrune close along the coast W to La Riviere, then "closure" (listed coast at La Riviere -> junction) back to the start. |
| sword | Cross-Channel Attack XIII | "Front line, 2400, 6 June" (hatched blue line) | clear | coast | Narrow corridor: W line from the coast at Lion-sur-Mer S round the Bieville salient to the Benouville bridges, then N along the W bank of the canal/Orne to the coast at Ouistreham. Both ends on the coast. The line is listed from the Ouistreham end counter-clockwise; close along the coast. |
| airborne-6th-east | Cross-Channel Attack XIII | "Front line, 2400, 6 June" hatched dark-blue line E of the canal/Orne | rough | none | Open line: starts at Sallenelles side of the Orne, goes round the N-landing-zone area and Ranville ridge to the S edge and back W to the canal S of Benouville (Herouvillette stays outside). Both ends open at the canal/Orne. Dashed loops W, N, V, K are landing zones, NOT traced. |

孤立多邊形（橢圓為目測量出中心、半徑、傾角後生成 24 點）：
- `isolated-47rm`：47 RM Commando position (near Port-en-Bessin/Longues)（Cross-Channel Attack，rough）
- `isolated-45rm`：45 RM Commando position (Merville area)（Cross-Channel Attack，rough）
- `isolated-1ssbde`：Det 1 SS Bde (Varaville)（Cross-Channel Attack，rough）
- `isolated-3para`：Det 3 Para Bde (Bricqueville area)（Cross-Channel Attack，rough）
- `utah9-12th-inf`：Utah map 9 unit position: 12th Inf（Utah Beach to Cherbourg，rough）
- `utah9-1st-2d-22d-inf-st-germain`：Utah map 9 unit position: 1st-2d-22d Inf (St Germain)（Utah Beach to Cherbourg，rough）
- `utah9-2502-rough`：Utah map 9 unit position: 2/502 (rough)（Utah Beach to Cherbourg，rough）
- `utah9-3d-bn-506th-brevands`：Utah map 9 unit position: 3d Bn 506th (Brevands)（Utah Beach to Cherbourg，rough）
- `utah9-38-and-28-les-forges`：Utah map 9 unit position: 3/8 and 2/8 (Les Forges)（Utah Beach to Cherbourg，rough）
- `utah9-1502-north`：Utah map 9 unit position: 1/502 (north)（Utah Beach to Cherbourg，rough）
- `utah9-359th-inf`：Utah map 9 unit position: 359th Inf（Utah Beach to Cherbourg，rough）
- `utah9-1502-south-audouville`：Utah map 9 unit position: 1/502 (south, Audouville)（Utah Beach to Cherbourg，rough）
- `utah9-18`：Utah map 9 unit position: 1/8（Utah Beach to Cherbourg，rough）
- `utah9-ste-mere-eglise-2d3d-bns-505th`：Utah map 9 unit position: Ste-Mere-Eglise (2d/3d Bns 505th)（Utah Beach to Cherbourg，rough）
- `utah9-3501`：Utah map 9 unit position: 3/501（Utah Beach to Cherbourg，rough）
- `utah9-1st-2d-bns-506th`：Utah map 9 unit position: 1st-2d Bns 506th（Utah Beach to Cherbourg，rough）
- `utah9-501st-small-n`：Utah map 9 unit position: 501st (small, N)（Utah Beach to Cherbourg，rough）
- `utah9-501st-small-s`：Utah map 9 unit position: 501st (small, S)（Utah Beach to Cherbourg，rough）
- `utah9-507th-pir-w-circle`：Utah map 9 unit position: 507th PIR (W circle)（Utah Beach to Cherbourg，rough）
- `utah9-507th-pir-small`：Utah map 9 unit position: 507th PIR (small)（Utah Beach to Cherbourg，rough）
- `utah9-505th-below-la-fiere`：Utah map 9 unit position: 505th (below La Fiere)（Utah Beach to Cherbourg，rough）
- `utah9-507th508th-small`：Utah map 9 unit position: 507th/508th (small)（Utah Beach to Cherbourg，rough）
- `utah9-508th-circle`：Utah map 9 unit position: 508th circle（Utah Beach to Cherbourg，rough）
- `utah9-unit-near-hamel-de-cruttes`：Utah map 9 unit position: unit near Hamel de Cruttes（Utah Beach to Cherbourg，rough）
- `omaha-ix-vierville-rangers--5-rn--2-r`：Omaha map IX position at 2400: Vierville (Rangers / 5 RN / 2 RN)（Omaha Beachhead，unsure）
- `omaha-ix-vierville-s-116th-+-elements`：Omaha map IX position at 2400: Vierville S (116th + elements)（Omaha Beachhead，unsure）
- `omaha-ix-st-laurent-116th`：Omaha map IX position at 2400: St-Laurent (116th)（Omaha Beachhead，unsure）
- `omaha-ix-115th-e-of-st-laurent`：Omaha map IX position at 2400: 115th (E of St-Laurent)（Omaha Beachhead，unsure）
- `omaha-ix-1115-s-of-st-laurent`：Omaha map IX position at 2400: 1/115 (S of St-Laurent)（Omaha Beachhead，unsure）
- `omaha-ix-3115`：Omaha map IX position at 2400: 3/115（Omaha Beachhead，unsure）
- `omaha-ix-318`：Omaha map IX position at 2400: 3/18（Omaha Beachhead，unsure）
- `omaha-ix-18th-e`：Omaha map IX position at 2400: 18th (E)（Omaha Beachhead，unsure）
- `omaha-ix-116`：Omaha map IX position at 2400: 1/16（Omaha Beachhead，unsure）
- `omaha-ix-2-16-colleville`：Omaha map IX position at 2400: 2(-)/16 Colleville（Omaha Beachhead，unsure）
- `omaha-ix-116-ne-of-colleville`：Omaha map IX position at 2400: 1/16 (NE of Colleville)（Omaha Beachhead，unsure）
- `omaha-ix-g16`：Omaha map IX position at 2400: G/16（Omaha Beachhead，unsure）
- `omaha-ix-218-se`：Omaha map IX position at 2400: 2/18 (SE)（Omaha Beachhead，unsure）

圖 9 與圖 IX 上的紅色短齒（德軍抵抗）都沒有輸出。

## 兩張圖畫同一段的差異（時間都是 2400，沒有時差，差的是比例尺與畫法）

- **奧馬哈（圖 X 對 圖 IX）**：圖 X 的外框經度 -0.9235 至 -0.8221、緯度 49.3428 至 49.3896；圖 IX 的 13 個橢圓經度 -0.9158 至 -0.8281、緯度 49.3387 至 49.3773。橢圓中心有 10 個落在圖 X 外框內；其餘 3 個（Vierville 南側的 116th 與配屬、G/16、東南角 2/18 大橢圓）落在外框外，離線 0 至 0.7 公里。兩圖的東西向範圍差不到 1 公里（圖 IX 控制點只有 5 個，這個比較的誤差約 0.5 公里以上）。結論：兩張圖一致，圖 X 是概括畫法，圖 IX 才有部隊細節。圖 X 的 Pointe du Hoc 小圈約 0.7 公里，小於圖的解析度，當標記不當外框。
- **英軍（圖 X 對 圖 XIII）**：把圖 X 的英軍線（Gold 起點到 Sword 前的一段，55 個取樣點）對圖 XIII 的戰線算最近距離：中位數 0.54 公里、平均 0.85 公里、最大 3.86 公里。最大差在西端：圖 X 的線起點在海岸 -0.689（Port-en-Bessin 以東），圖 XIII 的戰線起點在 -0.629（Arromanches 以西），差約 4 公里；（Longues 座標 -0.696、49.336，離圖 X 起點約 2 公里；圖 XIII 則把 Longues 留在線外，旁邊另畫 47 RM Cdo 橢圓。）另一差別：圖 X 的線在 Langrune 與 Lion-sur-Mer 之間沒有在海岸斷開，圖 XIII 在那裡斷開（兩個灘頭沒接上）。**英軍以圖 XIII 為準。**
- **猶他（圖 X 對 圖 9）**：圖 X 的弧線緯度 49.359 至 49.445、經度 -1.277 至 -1.190（4th Div 灘頭，東西寬約 6 公里）。圖 9 的各單位橢圓分佈在緯度 49.328 至 49.451、經度 -1.411 至 -1.203，也就是還包括弧線外西側的空降部隊（聖梅爾埃格利斯的 505th、卡里凱／Chef-du-Pont 一帶的 507th／508th，最西的橢圓離弧線約 9 公里）。弧線內側有圖 9 的 1/502、3/501、1/8 等；12th Inf、1st-2d-22d Inf（Beuzeville-au-Plain／St-Germain-de-Varreville 一帶）在弧線外約 0.2 至 1.4 公里：圖 X 弧線沒有包住 12th Inf 位置（圖 9 較準，約 26 公尺／像素，圖 X 約 146 公尺／像素）。結論：圖 X 的猶他弧線只是 4th Div 與海岸的灘頭，不是「所有佔領地」；若要含空降部隊，要另畫圖 9 的橢圓。

## 不確定的地方

- 圖 X 的 `utah-carentan-line`：弧線南邊另有一條粗藍線從 Veys 灣畔經 Carentan 往南延伸到 Douve（兩端開放，沒與弧線相連）；我看不出它代表哪一側被佔領（可能是 101st 在 Douve 下游的前線），不確定。
- 圖 XIII 把 Gold 與 Juno 畫成一條線；Gold 與 Juno 的切點是用圖上的 50 Br／3 Cdn 師界線（點到海岸 La Rivière），不是圖上的戰線斷口。切點以東 Creully 南側有一小段兩色交接。
- 圖 XIII 的 Douvres-la-Délivrande 在朱諾線內（Anisy／Anguerny 突出部），這是圖上畫法，圖上同時在線內標了紅色強點（strong point）。這是圖上自己的畫法，我只照圖描，沒有用其他資料核對。
- 第 6 空降師奧恩河東岸線（`airborne-6th-east`）粗略：圖 XIII 上虛線圈 N、V、W、K 是降落區不是陣地，沒描；實線外圈的短齒方向我判斷是朝外（敵側），所以「佔領側」在線內，但那一帶的圈很複雜，標 rough。
- 圖 9 的橢圓為目測量中心與半徑，2/502（`utah9-2502-rough`）只有不完整的括弧形狀，標 rough；圖右上角（Hamel de Cruttes 附近）一個橢圓內的番號看不清（像是 5/32?），不確定是哪個單位。
- 圖 IX 的橢圓為目測；Vierville 北端的 Ranger 橢圓與 St-Laurent 圈，位置有約 0.5 公里的不確定度（控制點只有 5 個）。左側 A Co 5th Rangers 往 Pointe du Hoc 的虛線箭頭是移動，不是佔領範圍，沒描。
- 座標以村鎮符號中心對維基百科的（多半是教堂）座標，圖上符號是建成區塊，單點誤差 0.2 至 0.7 公里是這個方法的底線；沿線描點誤差再加約 1 至 3 像素。
- 空降兵：除上述橢圓，圖 X 附註自己說空降部隊位置是概略，圖 X 上 82d／101st 的虛線橢圓我沒有描。

## 檢查圖（我自己看過）

- /tmp/pf-normandy/maps/dday/check-X.png：圖 X：紅線（描的前線）貼合粗藍線，橘十字（控制點投影）落在城鎮點上；猶他弧線與奧馬哈、英軍線都貼上；洋紅色是猶他海岸輔助線，貼在海岸。
- /tmp/pf-normandy/maps/dday/check-XIII.png：圖 XIII：紅線完整沿著藍色短齒線走（Vaux-sur-Aure 環、Brécy、Anisy 突出部、Lion-sur-Mer、Bénouville、第 6 空降師東岸圈）；綠線是 50 Br／3 Cdn 師界，從 Creully 南往北到 La Rivière 海岸，貼在圖上的藍色師界線。
- /tmp/pf-normandy/maps/dday/check-U9.png：圖 9：紅色橢圓與藍色實線橢圓重合；橘十字落在村鎮符號上。
- /tmp/pf-normandy/maps/dday/check-IX.png：圖 IX：橢圓輪廓與藍橢圓重合，幾個大橢圓（2/18 東南角）越出圖邊，我只畫到邊界；控制點橘十字與手點綠圈接近。

## 其他檔案
- 下載的圖：/tmp/pf-normandy/maps/dday/*.jpg（USA-A-Omaha-IX/X、USA-A-Utah-2/9、USA-E-XChannel-VII/XI/XIII/XVI；請求間隔 2 秒，User-Agent map-research/1.0）。
- 工作腳本與中間檔：/tmp/pf-normandy/maps/dday/work/（trace_data.py 有所有描點的原圖像素座標）。
- 版權：圖都是美國陸軍出版品；英國官方戰史 Ellis 的圖沒有抓。