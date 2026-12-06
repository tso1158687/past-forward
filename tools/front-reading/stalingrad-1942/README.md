# 史達林格勒戰役：每晚態勢的讀圖紀錄與產生工具

這個資料夾保存「每晚的德軍戰線、到達範圍與被圍的第 6 集團軍」是怎麼定出來的，以及把它變成資料檔的程式。
方法、每一晚的依據與限制在 [docs/research/stalingrad-front-situation.md](../../../docs/research/stalingrad-front-situation.md)，這裡只講檔案與指令。

它和上海一章（[`tools/front-reading/shanghai-1937/`](../shanghai-1937/README.md)）不同：上海沒有可以讀線的態勢圖，這一章有幾張美國陸軍官方戰史裡標了日期的圖，
所以像法國一章那樣由兩位讀圖者各自讀圖，再由配方把讀數組成外框。

## 檔案

| 檔案                           | 內容                                                                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `READING-TASK.md`              | 發給讀圖者的說明：要讀哪幾張圖與哪幾個晚上、範圍、怎麼對位、輸出格式、完成前的自我檢查                                                                 |
| `read/A1.json`、`read/B1.json` | 讀圖者 A、B 的批次一讀數（1942 年 7 月至 9 月：`stb-map3`、`mts-map31`、`mts-map33`）                                                                  |
| `read/A2.json`、`read/B2.json` | 讀圖者 A、B 的批次二讀數（11 月至 1943 年 1 月：`mts-map42`、`stb-map4`、`mts-map43`、`stb-map5`、`mts-map44`、`stb-map7`）                            |
| `recipes.json`                 | 配方：每一晚的 `date`、`basis`（依據，中文）、`sourceIds`、`areas`（每一塊範圍的外框由哪些部分組成）、沒有圖的晚上標 `blank`、只畫線不圍範圍的 `lines` |
| `make-fronts.mjs`              | 讀 `recipes.json` 與 `read/*.json`，把線切在地圖範圍內，寫出 `fronts.json`                                                                             |
| `fronts.json`                  | `make-fronts.mjs` 的輸出，`outline-situations.mjs` 的輸入。**不要手改**，重跑會被覆蓋                                                                  |
| `final.json`                   | `outline-situations.mjs` 的輸出：每一晚補完河線之後的完整外框，檢查用                                                                                  |
| `BRIEF-COMMON.md`              | 這一章發給所有查證助手的共用須知（來源清單、引文格式、可信度分級）                                                                                     |
| `EVENTS-TASK.md`               | 發給事件查證助手的說明                                                                                                                                 |

產生的資料檔是 `src/app/data/scenarios/stalingrad-1942/situations.ts`；產生它的共用程式是 [`../outline-situations.mjs`](../outline-situations.mjs)（南京、武漢、史達林格勒三章共用）。

## 讀數檔（`read/*.json`）

格式在 `READING-TASK.md` 的「輸出格式」。每個檔有 `reader`、`batch`、`mapNotes`（每張圖的圖例、比例尺與對位誤差）與 `evenings`（每個晚上一筆：`date`、`map`、`confidence`、`front`（一段一段的點）、`pocket`（包圍圈，順時針一圈）、`arrowTips`、`notes`）。
讀圖用的圖放在暫存區（`/tmp/pf-stalingrad-1942/maps/ziemke/`，不在專案裡，會消失）；專案裡只留讀出的經緯度。

## `recipes.json` 的外框怎麼寫

一塊範圍（`areas[]`）的 `outline` 是依序接起來的幾個部分，接完剛好繞一圈：

| 寫法                                                                          | 意思                                                                                                                                                                                      |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{ "read": [檔, 日期, 圖名開頭, 段號], "from": n, "to": m, "reverse": true }` | 取某位讀圖者某晚某張圖的第 `段號` 段（`"pocket"` 表示包圍圈），可只取第 `from` 到第 `to` 個點、可反向。落在地圖範圍外的部分由程式切掉                                                     |
| `{ "along": "Don", "from": […], "to": […] }`                                  | 沿底圖的某條河（目前只用到 `Don`）從 `from` 到 `to`；沒寫的一端接鄰近那一部分的端點。程式要求端點離河不超過 30 公里。預設這一段算戰線（兩側隔河對峙），寫 `"front": false` 才只是範圍的邊 |
| `{ "points": [[經度, 緯度], …] }`                                             | 直接寫出的點                                                                                                                                                                              |
| `{ "edge": [[經度, 緯度], …] }`                                               | 不是戰線的邊：地圖邊緣                                                                                                                                                                    |

包圍圈整圈取用時程式會自動把頭尾接上；只取其中一段（寫了 `from` 或 `to`）時不接，好讓它和別張圖的讀數拼成一圈（11 月 28 日到 12 月 24 日的包圍圈就是這樣拼的，原因見研究文件的「已知的限制」）。

每一晚恰好有一塊 `"main": true`，它最長的一段戰線是畫面上的主戰線。沒有圖的晚上寫 `"blank": true`，這一晚不畫線。

## 重跑

需要 Node，不需要其他套件；底圖要先烘焙好（`public/map/stalingrad-1942/`）。以下指令在專案根目錄執行。

重新產生 `fronts.json`：

```bash
node tools/front-reading/stalingrad-1942/make-fronts.mjs
```

產生 `final.json` 與資料檔 `situations.ts`：

```bash
node tools/front-reading/outline-situations.mjs stalingrad-1942
```

只印出程式算出來的河線、不寫任何檔案：

```bash
node tools/front-reading/outline-situations.mjs stalingrad-1942 --routes
```

要改哪一晚、為什麼改，先寫進研究文件，再改 `recipes.json`（或 `read/` 裡的讀數）；不要直接改 `fronts.json`。
