# 南京保衛戰：每晚態勢的配方與產生工具

這個資料夾保存「日軍每晚到達的範圍」是怎麼定出來的配方，以及產生出來的檔案。
方法、每一晚的依據與限制在 [docs/research/nanjing-front-situation.md](../../../docs/research/nanjing-front-situation.md)，這裡只講檔案、配方的格式與指令。

這一章和武漢一章（`tools/front-reading/wuhan-1938/`）用同樣的兩支共用程式，放在上一層：`../town-fronts.mjs`、`../outline-situations.mjs`。淞滬一章（`shanghai-1937/`）用的是自己的 `make-situations.mjs` 加 `fronts.json`，格式不同，不要混用。

## 檔案

| 檔案                                                      | 內容                                                                                                                                                                                                  | 誰寫的                                                                                                 |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `recipes.json`                                            | **這一章態勢的唯一依據檔。** 12 個晚上，每晚有 `basis`（依據，中文）、`sourceIds`、`areas`（每塊範圍的輪廓，用城鎮 id 寫成）；另有 `places`（5 個配方自訂的點）與 `paths`（`coast`、`bank` 兩條路徑） | 人寫、人改                                                                                             |
| `fronts.json`                                             | 把 `recipes.json` 的城鎮 id 展開成座標的結果                                                                                                                                                          | `town-fronts.mjs` 產生，不手改                                                                         |
| `final.json`                                              | 再補上河岸段落（`along`）的完整輪廓，檢查用                                                                                                                                                           | `outline-situations.mjs` 產生，不手改                                                                  |
| `../../src/app/data/scenarios/nanjing-1937/situations.ts` | 畫面實際讀的資料，匯出 `NANJING_FRONTS`                                                                                                                                                               | `outline-situations.mjs` 產生，不手改（路徑從專案根目錄算，在 `src/app/data/scenarios/nanjing-1937/`） |
| `BRIEF-COMMON.md`                                         | 這一章發給所有查證助手的共用須知                                                                                                                                                                      | —                                                                                                      |
| `EVENTS-TASK.md`                                          | 發給事件查證助手的說明                                                                                                                                                                                | —                                                                                                      |

這一章的特點：

- 5 個配方自訂的點：`zhitang`（支塘）、`kunshan`（崑山）、`qingyang`（青陽）、`shizipu`（十字舖）、`bay`（杭州灣北岸、金山衛以西），座標出處寫在各自的 `from`。
- 2 條路徑：`coast`（杭州灣北岸由西向東，再沿東緣往北到長江口南岸，9 點）與 `bank`（長江南岸由東向西，27 點，到鎮江以東）。鎮江以西的江岸改用 `along: "Yangtze"` 沿底圖的長江。
- 日期的第 0 天是 1937-11-13。
- 12 月 13、14 日各有一晚多塊範圍：長江以南一塊（主範圍）加江北一或兩小塊，江北那幾塊的輪廓是 `[座標, 城鎮, 座標]` 一小段戰線，加沿長江的一段邊。

## 配方（`recipes.json`）的格式

整份是一個 JSON 物件，有三個欄位：

```json
{ "places": {…}, "paths": {…}, "evenings": […] }
```

`town-fronts.mjs` 讀它，加上這一章 `cities.ts` 裡的城鎮座標，展開成 `fronts.json`（座標都寫出來）。

### `places`：配方自己的點

```json
"zhitang": { "name": "支塘", "at": [120.9599, 31.6123], "from": "座標的出處" }
```

只有 `at`（經度、緯度）被程式讀；`name` 與 `from` 是給人看的，座標怎麼來的一定要寫在 `from`。用在地圖城鎮表（`cities.ts`）裡沒有的地點，或需要在河上取一個點（見下 `along`）。

### 一個點怎麼寫（下稱「點」）

在下面所有「一串點」裡，每個點可以是三種之一，程式依這個順序找（`town-fronts.mjs:42-50`）：

1. 直接寫座標 `[經度, 緯度]`；
2. 配方 `places` 裡的 id；
3. 地圖城鎮表（`src/app/data/scenarios/nanjing-1937/cities.ts`，程式用 `place('id', '名稱', '英文', 經度, 緯度` 的格式讀）裡的 id。

找不到會報錯 `no place called "…" in the recipe or on the map`。優先用 id，因為這樣線會剛好穿過地圖上標的那個點；`cities.ts` 的座標改了，重新產生就會跟著動。

### `paths`：具名的路徑（只有南京一章用）

```json
"coast": { "what": "給人看的說明", "points": [[經度, 緯度], …] }
```

一條事先排好的折線，可以在不同晚上取不同的一段重複使用。武漢一章沒有路徑（`"paths": {}`）。

### `evenings`：每一晚

```json
{
  "date": "1937-11-15",
  "basis": "這一晚的依據，中文",
  "areas": [ … ],
  "sourceIds": ["來源 id", …]
}
```

- `date` 以 `YYYY-MM-DD` 寫，必須由小到大排；第 0 天是這一章的第一天（南京 1937-11-13，武漢 1938-06-12，定義在 `outline-situations.mjs:23-26`），日期早於第 0 天、或沒有遞增都會報錯（`outline-situations.mjs:288-291`）。
- `basis` 會被抄進 `fronts.json`（不進 `situations.ts`），也是 `docs/research/nanjing-1937-front-situation.md` 每晚小節的來源，兩處要一起改。
- `sourceIds` 要用這一章 `sources.ts` 裡有的 id；spec 會檢查 `sources.ts` 裡每個來源都被引用過（`has no source that nothing refers to`）。
- `"blank": true` 的晚上（沒有任何來源給線）：什麼都不畫，直到下一個晚上；`town-fronts.mjs:77-79` 原樣放過，`outline-situations.mjs:247` 處理。這兩章沒有用。
- 每晚另有 `lines`（一段不屬於任何範圍的戰線）與 `pockets`（包圍圈）兩個欄位，`outline-situations.mjs:270、279` 讀得到，但 `town-fronts.mjs:80-91` 只複製 `date`、`basis`、`areas`、`sourceIds`，所以**從 `recipes.json` 寫這兩個欄位會被默默丟掉**。這兩章都不需要。

### `areas`：一晚裡的每一塊範圍

```json
{ "name": "日軍到達的範圍", "main": true, "outline": [ …片段… ] }
```

- `name` 給人看。
- 每一晚恰好一塊標 `"main": true`，而且它至少有一段戰線，否則報錯 `exactly one area must be "main"`（`outline-situations.mjs:262-265`）。主戰線是主範圍所有戰線裡點數最多的一段，其餘的戰線都是次要的線（`outline-situations.mjs:266-277`）。
- `outline` 是依序接起來的片段，**接完剛好繞一圈**：最後一點會自動連回第一點，所以不要重複寫第一點。輪廓不能自己交叉（報錯 `the outline crosses itself near …`，`outline-situations.mjs:227-230`），任何一點都不能在底圖範圍外（`:231-235`）。座標四捨五入到小數 4 位，連續重複的點會合併（`:224-226`）。

### `outline` 的四種片段

| 寫法                                                              | 意思                                                                                                                                                                               | 是戰線嗎   | 程式                                                      |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------------------------------------------------------- |
| `["a", "b", [lon, lat], …]`                                       | 一串點，至少 2 點。一段戰線                                                                                                                                                        | 是         | `town-fronts.mjs:63-64`、`outline-situations.mjs:210-213` |
| `{ "edge": ["a", "b", …] }`                                       | 一串點，只是範圍的邊（地圖邊緣、直線收邊、湖岸、沒有記載的那一邊）                                                                                                                 | 否         | `town-fronts.mjs:65`、`outline-situations.mjs:214-215`    |
| `{ "path": "coast", "from": 0, "to": 3 }`                         | 取一條具名路徑的一段，`from` 預設 0、`to` 預設到最後一點；`from` 比 `to` 大就反方向走。展開後等於 `edge`                                                                           | 否         | `town-fronts.mjs:53-61、66`                               |
| `{ "along": "Yangtze", "from": "點", "to": "點", "front": true }` | 沿底圖上那條河（名字是 `public/map/nanjing-1937/rivers.json` 裡的 `name`）從 `from` 走到 `to`，中間的點由程式補。沒有 `front: true` 就只是範圍的邊；有才算戰線（河的兩岸互相面對） | 看 `front` | `town-fronts.mjs:67-73`、`outline-situations.mjs:216-219` |

`along` 的細節：

- 河的名字要和底圖相符；這一章有哪些河，用 `node tools/front-reading/outline-situations.mjs nanjing-1937 --routes` 列出（會印出每條河的折線，不寫任何檔案，`outline-situations.mjs:141-144`）。每條河是把底圖裡同名的幾段，端點相距 25 公里以內的接成一條（`:99、106-139`）。
- `from`、`to` 兩個點都要離那條河不到 6 公里，否則報錯 `"from" is … km from the Yangtze; move it onto the river`（`:164、167-181`）。所以要沿江畫時，先在 `places` 裡取河上離城鎮最近的一點（這兩章都叫 `r-…`，例如武漢的 `r-anqing`），再把那個點當 `from` 或 `to`。
- 取得的一段包含兩端；`from` 在 `to` 的上游或下游都可以，程式依兩點在河上的先後決定走哪個方向（`:182-192`）。

一個例子（南京 1937-11-15，只列片段）：

```json
"outline": [
  ["baimaokou", "zhitang", "kunshan", [121.095, 31.145], [121.1, 31.08], …],
  { "path": "coast" },
  { "path": "bank", "from": 0, "to": 6 }
]
```

意思是：戰線從白茆口經支塘、崑山，接到直接寫的 11 個座標（這裡只列前兩個）；然後沿杭州灣北岸整條路徑（邊）；最後沿長江南岸路徑的前 7 點（邊）回到起點。

## 怎麼重新產生

需要 Node，不需要其他套件。以下指令在專案根目錄執行，`nanjing-1937` 是這個資料夾的名字：

```bash
node tools/front-reading/town-fronts.mjs nanjing-1937 && node tools/front-reading/outline-situations.mjs nanjing-1937 && npx prettier --write src/app/data/scenarios/nanjing-1937/situations.ts
```

三步各做的事：

1. `town-fronts.mjs nanjing-1937`：`recipes.json` ＋ `cities.ts` → `fronts.json`。
2. `outline-situations.mjs nanjing-1937`：`fronts.json` ＋ 底圖（`public/map/nanjing-1937/terrain.json`、`rivers.json`）→ `final.json` 與 `src/app/data/scenarios/nanjing-1937/situations.ts`；終端機會印出 `wrote N evenings: …`，括號裡是每晚的範圍塊數。
3. `prettier`：程式寫出的 `situations.ts` 沒有排版，要排過才會和專案風格一致（並通過 `pnpm format:check`）。

只要配方、`cities.ts` 與底圖沒變，重新產生的結果逐位元組相同。底圖重新烘焙（`pnpm bake:map nanjing-1937`）之後，河道與範圍邊界會變，也要重新產生。

## 改完要跑哪個測試

```bash
npx vitest run --globals src/app/data/scenarios/nanjing-1937/scenario.spec.ts
```

`scenario.spec.ts` 的 `front situations` 與 `units` 兩段會檢查外框和事件、部隊位置有沒有互相矛盾（檢查了什麼、哪些是例外，見研究文件「程式檢查了什麼」一節）。新增、刪除或改日期的晚上時，spec 裡的 `situationDays`（以及塊數的檢查）要同步改。
