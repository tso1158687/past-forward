# 淞滬會戰：每晚態勢的紀錄與產生工具

這個資料夾保存「每晚的日軍戰線、到達範圍與被圍的國軍」是怎麼定出來的，以及把它變成資料檔的程式。
方法、每一晚的依據與限制在 [docs/research/shanghai-front-situation.md](../../../docs/research/shanghai-front-situation.md)，這裡只講檔案與指令。

它對應法國一章的 `tools/front-reading/france-1940/`。那一章有幾張可以讀線的態勢圖，由兩位讀圖者各自讀；
這一章連那樣的圖都沒有，每一晚的線是把來源寫明「某日占領某地」的村鎮連起來圍成的，所以這裡沒有讀圖者的讀數，只有一份 `fronts.json`。

## 檔案

| 檔案 | 內容 |
| --- | --- |
| `fronts.json` | 這一章態勢的唯一紀錄。每一晚一筆：`date`、`basis`（依據，中文）、`sourceIds`、`areas`（每一塊到達範圍的輪廓）、有包圍圈時的 `pockets` |
| `make-situations.mjs` | 讀 `fronts.json` 與底圖（`public/map/shanghai-1937/` 的地形與租界界線），補上沿岸的段落，檢查輪廓沒有自己交叉，寫出 `final.json` 與 `src/app/data/scenarios/shanghai-1937/situations.ts` |
| `final.json` | 產生的結果：每一晚補完岸線之後的完整輪廓，檢查用 |
| `BRIEF-COMMON.md` | 這一章發給所有查證助手的共用須知（來源清單、引文格式、可信度分級、上網限制） |
| `EVENTS-TASK.md` | 發給事件查證助手的說明 |

## `fronts.json` 的輪廓怎麼寫

一塊範圍的 `outline` 是依序接起來的幾段，接完剛好繞一圈：

| 寫法 | 意思 |
| --- | --- |
| `[[經度, 緯度], …]` | 一段戰線。畫面上畫成紅色虛線 |
| `{ "along": "coast" \| "huangpu", "from": […], "to": […] }` | 沿海岸（長江南岸、外海、杭州灣北岸）或沿黃浦江岸，從 `from` 到 `to`；中間的點由程式沿底圖的水陸交界補上 |
| `{ "edge": [[經度, 緯度], …] }` | 不是戰線的邊：租界界線，或一小段沒有補點的岸。畫面上不畫線 |

每一晚恰好有一塊範圍標 `"main": true`：它最長的一段戰線是畫面上的主戰線，其餘各段是次要的線。

這份檔案最初是用工作暫存區的一支小程式排出來的（幾晚共用的端點寫成常數，免得兩晚對不齊），那支程式沒有收進專案。之後要改就直接改 `fronts.json`；
相鄰兩晚共用的端點要一起改，研究文件「每一晚的依據」表也要跟著改。

## 重跑

需要 Node，不需要其他套件。以下指令在專案根目錄執行。

只印出程式算出的兩條岸線（海岸與黃浦江岸），不寫任何檔案：

```bash
node tools/front-reading/shanghai-1937/make-situations.mjs --routes
```

產生資料檔：

```bash
node tools/front-reading/shanghai-1937/make-situations.mjs
```

產生後跑一次 `pnpm format`，再跑 `pnpm test`：`scenario.spec.ts` 會檢查戰線和事件、部隊位置有沒有互相矛盾。
底圖重新烘焙過（`pnpm bake:map shanghai-1937`）之後也要重跑，因為岸線與租界界線取自底圖。
