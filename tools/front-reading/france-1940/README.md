# 法國戰役：戰線讀圖的讀數與產生工具

這個資料夾保存「每晚的德軍戰線、戰線後方與被切斷的盟軍」是怎麼從公開的態勢圖讀出來的：
讀圖說明、兩位讀圖者各自的讀數、我的裁決，以及把它們變成資料檔的程式。
方法與結果的說明在 [docs/research/france-front-situation.md](../../../docs/research/france-front-situation.md)，這裡只講檔案與指令。

它對應明斯克一章的 `tools/atlas-reading/`。那一章有逐日的德軍圖集，要先把每張掃描對齊再讀；
這一章只有幾張小比例尺的態勢圖，讀圖者自己用圖上的城鎮對位，所以這裡沒有對齊與裁圖的程式。

態勢圖的圖檔是工作用的暫存檔，不放進版本庫。出處列在研究文件裡。

## 檔案

| 檔案 | 內容 |
| --- | --- |
| `READING-TASK.md` | 發給每位讀圖者的說明 |
| `BRIEF-COMMON.md` | 這一章發給所有查證助手的共用須知（引文、可信度、上網限制、譯名），留作之後章節的範本 |
| `read/A.json`、`read/B.json` | 兩位讀圖者的讀數，互相獨立。每個晚上、每張圖一筆 |
| `overrides.json` | 我的裁決：每晚用哪張圖、哪位讀圖者，以及對讀數的更動，各附理由 |
| `final.json` | 產生的結果：兩份讀數的比對表、德國邊界的折線、每晚的戰線、範圍輪廓與包圍圈 |
| `make-situations.mjs` | 比對兩份讀數，套用裁決，接成封閉的輪廓，寫出 `final.json` 與 `src/app/data/scenarios/france-1940/situations.ts` |

## 重跑

需要 Node，不需要其他套件，也不需要圖檔。以下指令在專案根目錄執行。

只看兩份讀數差多少，不寫任何檔案：

```bash
node tools/front-reading/france-1940/make-situations.mjs --compare
```

套用裁決並產生資料檔：

```bash
node tools/front-reading/france-1940/make-situations.mjs
```

產生後跑一次 `pnpm format`，再跑 `pnpm test`：`scenario.spec.ts` 會檢查戰線和事件、部隊位置有沒有互相矛盾。

程式會讀 `public/map/france-1940/` 的地形與國界（判斷哪裡是海、取德國邊界的走向），所以地圖重新烘焙後也要重跑一次。

## 裁決可以做的更動

`overrides.json` 裡每個晚上可以對 `front`、`northFront`、`southFront` 各自指定：

| 寫法 | 作用 |
| --- | --- |
| `"reader": "A"` | 這條線改用另一位讀圖者的 |
| `null` | 這一晚沒有這條線（例如敦克爾克陷落後不再有北邊的口袋） |
| `"move": [[索引, [經度, 緯度]]]` | 把讀數裡的某一點移到別處 |
| `"dropFirst": n`、`"dropLast": n` | 拿掉頭尾幾點 |
| `"prepend": [...]`、`"append": [...]` | 在頭尾加點 |
| `"continueWith": "日期"` | 圖上的線沒有畫到底時，從最接近的地方接上另一晚的線 |

每一處更動都要在該晚的 `note` 寫理由。線如果自己交叉，程式會停下來。
