# Past Forward（歷史進行式）

3D 互動式歷史故事書，一章一場戰役。目前八章：巴巴羅薩行動的明斯克（`minsk-1941`）、法國戰役（`france-1940`）、颱風行動的維亞濟馬—布良斯克（`vyazma-1941`）、淞滬會戰（`shanghai-1937`）、南京保衛戰（`nanjing-1937`）、武漢會戰（`wuhan-1938`）、史達林格勒戰役（`stalingrad-1942`）與諾曼第登陸（`normandy-1944`）。路線圖裡武漢是第五章、史達林格勒第六章、南京第七章、諾曼第第八章（開工的順序）；選單照年代排，南京在武漢前面。Angular 22＋原生 three.js，純前端、無後端。

## 動手前先讀

| 想知道 | 看這份 |
| --- | --- |
| 專案要做什麼、不做什麼 | `docs/project-brief.md` |
| 做到哪裡、下一步是什麼 | `docs/roadmap.md` |
| 為什麼這樣選（技術與設計決策） | `docs/decisions.md` |
| 之前每次做了什麼、留下什麼沒做完 | `docs/devlog.md` |
| 史料研究：影片說了什麼、查證到哪裡 | `docs/research/` |
| 圖集是怎麼讀的、讀數與裁決在哪裡 | 第一章 `tools/atlas-reading/README.md`；第二章 `tools/front-reading/france-1940/README.md`；第三章 `tools/atlas-reading/vyazma-1941/README.md`；第四章沒有圖集，每晚態勢的依據在 `tools/front-reading/shanghai-1937/README.md`；第五至七章在 `tools/front-reading/<章節>/README.md`（南京、武漢是城鎮連線，史達林格勒讀官方戰史的附圖）；第八章讀美國第 12 集團軍群每晚的態勢圖，在 `tools/atlas-reading/normandy-1944/README.md` |
| 要再加一章，照什麼順序做 | `docs/chapter-playbook.md` |

## 文件要跟著更新

使用者要求專案內要記錄開發過程、技術選擇與目標，才能掌握狀況。每次工作結束前：

- 做了任何實質工作 → 在 `docs/devlog.md` 最上面加一筆（做了什麼／驗證／未完成或待確認／下一步）。
- 完成或調整了項目 → 更新 `docs/roadmap.md` 的勾選與現況表。
- 做了技術或設計選擇 → 在 `docs/decisions.md` 加一筆，寫選了什麼、為什麼、放棄了什麼。使用者做的決定記在「使用者決定」表，編號接續 U；實作時自己做的選擇接續 D。
- 範圍或方向改變 → 更新 `docs/project-brief.md`。

## 指令

```
pnpm start          開發伺服器 http://localhost:4200
pnpm build          正式建置
pnpm test           單元測試（Vitest，跑一次）
pnpm lint           ESLint
pnpm format         Prettier
pnpm bake:map <章節>  從開放資料重新產生 public/map/<章節>/（需要網路；章節是 minsk-1941、france-1940、vyazma-1941、shanghai-1937、nanjing-1937、wuhan-1938、stalingrad-1942 或 normandy-1944）
```

宣告完成前要跑過 `pnpm build`、`pnpm test`、`pnpm lint`、`pnpm format:check`；
畫面上看得到的改動要實際開瀏覽器確認。地圖元件在單元測試裡是替身，
「資料有沒有真的送到 3D 場景」只有在瀏覽器裡才驗得到（Milestone 2 就有一個測試全過、畫面卻不動的錯）。
用自動化工具驗證時注意：瀏覽器面板若是隱藏狀態，畫面不會自己重繪，地圖上的標籤（`.city-label`、`.place-marker` 等）
要等截一次圖之後才會出現在 DOM 裡；讀不到標籤時先截圖再讀，不要直接當成程式錯誤。

## 架構規則

依賴只能往下：`ui` 可以用 `scene`、`data`、`core`；`scene` 與 `data` 只能用 `core`；`core` 不依賴其他層。

- `src/app/core/`：純 TypeScript，不可 import Angular 或 three.js。時間軸（`core/timeline`）與世界狀態（`core/history`）的邏輯放這裡，用純函式並寫單元測試。
- `src/app/data/`：靜態資料與資產載入，只依賴 `core`。每一章的資料在 `data/scenarios/<章節>/`，章節清單在 `data/chapters/`。
- `src/app/scene/`：three.js 呈現層，不可 import Angular，不可包含歷史邏輯。對外入口只有 `map-scene.ts`。
- `src/app/ui/`：Angular 元件與介面文字。
- 所有位置一律存經緯度，只有 `core/geo/map-projection.ts` 知道如何轉成場景座標。
- 地形的高度誇張預設 30 倍；山高的章節在 `chapter.ts` 用 `verticalExaggeration` 調低（武漢 10、南京 12、淞滬 6）。地形圖磚的級數與「平地抹平」在 `tools/map-chapters.mjs` 每一章的 `tileZoom`、`calmFlats`（decisions D151）。
- 資料裡的距離一律是真實的公里。場景裡的單位是「公里乘以這一章的 `mapScale`」（前三章是 1，淞滬會戰與諾曼第是 5，南京是 2，武漢與史達林格勒是 1.5，decisions D105）；以公里寫的門檻（猜測題多近算答對等）要除以它。
- 介面文字放 `ui/i18n/messages.zh-TW.ts`，不要寫死在模板裡；資料裡的名稱用 `LocalizedText`。只屬於某一章的文字放在 `chapters` 底下，不要放進共用的部分。
- 畫面上是哪一章由網址的 `chapter` 參數決定，元件從 `CURRENT_CHAPTER`（`ui/chapters/current-chapter.ts`）取得，不要直接 import 某一章的資料。每一章的資料用到才載入：`main.ts` 先呼叫 `loadChapter`（`data/chapters/chapters.ts`）再啟動畫面；加新章節要同時加進 `ChapterId`、`CHAPTER_IDS` 與 `LOADERS`。測試透過 `src/test-providers.ts` 拿到明斯克一章。
- 不使用 `any`。

## 史料規則

- 不把未查證的內容當史實放進資料。無法確認的標示為估計，或暫不呈現。
- 每筆事件與部隊位置都要附來源與可信度。
- 插值產生的位置要和史料確認的位置區分。
- 座標、日期、番號等事實要查證，不憑記憶填寫。
- 不複製參考影片的素材或旁白文字。
- 事件與部隊資料（`src/app/data/scenarios/`）裡的每個事實都要對得上 `docs/research/` 的查證文件。要改事實，先改查證文件，再改資料。部隊位置與文件表格的對應規則：第一章寫在 `docs/research/minsk-unit-positions-daily.md` 的「寫進資料時的對應」，第二章寫在 `docs/research/france-unit-positions.md` 的「寫進資料時的規則」，第三章寫在 `docs/research/vyazma-unit-positions.md` 的「寫進資料時的規則」，第四章寫在 `docs/research/shanghai-unit-positions.md` 的「寫進資料時的規則」（改完用 `node tools/research/units-table.mjs shanghai-1937 --check docs/research/shanghai-unit-positions.md` 確認文件裡的對照表跟上了）；第五至八章寫在各自 `docs/research/<章>-unit-positions.md` 的「寫進資料時的規則」，同樣用 `units-table.mjs <章節> --check <文件>` 檢查。說明文字裡的方位與公里數用座標算，不用眼睛估（decisions D103）。
- 每晚的態勢由程式產生，不手改。第一章（`scenarios/minsk-1941/situations.ts`）由 `tools/atlas-reading/gen_situations.py` 產生，要改就先改 `docs/research/minsk-front-situation.md` 與 `tools/atlas-reading/overrides.json`；第二章（`scenarios/france-1940/situations.ts`）由 `tools/front-reading/france-1940/make-situations.mjs` 產生，要改就先改 `docs/research/france-front-situation.md` 與同資料夾的 `overrides.json`；第三章（`scenarios/vyazma-1941/situations.ts`）由 `tools/atlas-reading/vyazma-1941/merge.py` 與 `gen_situations.py` 產生，要改就先改 `docs/research/vyazma-front-situation.md` 與同資料夾的 `overrides.json`；第四章（`scenarios/shanghai-1937/situations.ts`）由 `tools/front-reading/shanghai-1937/make-situations.mjs` 產生，要改就先改 `docs/research/shanghai-front-situation.md` 與同資料夾的 `fronts.json`（每一晚的依據與外框都在這一份檔案裡）；第五至七章由共用的 `tools/front-reading/outline-situations.mjs <章節>` 產生，要改就先改 `docs/research/<章>-front-situation.md`，再改 `tools/front-reading/<章節>/recipes.json`，然後南京與武漢跑 `node tools/front-reading/town-fronts.mjs <章節>`、史達林格勒跑 `node tools/front-reading/stalingrad-1942/make-fronts.mjs`，最後跑 `outline-situations.mjs` 與 prettier（decisions D124）；第八章（`scenarios/normandy-1944/situations.ts`）先改 `docs/research/normandy-front-situation.md` 與 `tools/atlas-reading/normandy-1944/` 的 `overrides.json`（裁決）或 `dday-evening.json`（6 月 6 日），再依序跑 `merge.py`、`tools/front-reading/normandy-1944/make-fronts.mjs`、`outline-situations.mjs normandy-1944`、`tools/atlas-reading/normandy-1944/map-symbols.mjs` 與 prettier（指令在那份文件的「要改怎麼改」）。
- 中國三章的國軍位置大半出自國史館線上目錄替電報寫的「內容描述」（來源代號 `drnh-catalogue`，decisions D152）：讀到的是摘要，不是電報，所以一律標轉述，不當猜測題的答案；說明以「國史館目錄的摘要：」開頭，只轉述摘要寫的；要用的每一件都要自己用典藏號向線上目錄重查，把典藏號、本件日期與摘要原句抄進該章的 `<章>-unit-positions.md`。不登入、不過圖形驗證去看影像，除非使用者同意。
- 諾曼第一章 6 月 7 日起的棋子位置由 `tools/atlas-reading/normandy-1944/map-symbols.mjs` 從態勢圖的部隊符號產生（`allied-map-positions.ts`、`german-map-positions.ts`），不手改；規則在 `docs/research/normandy-unit-positions.md`。圖上的德軍符號是盟軍情報當晚的判斷，不是德軍自己的紀錄：每一筆的說明與原因都要這樣寫，一律標估計，不當猜測題的答案（decisions D161、D165、D168）。
- 導覽裡的猜測題與決策點也是資料：猜測題的答案由程式取部隊資料裡那一晚的位置，只能問「親自看過、不是約略位置」的那幾筆；決策點的每個做法與說明，都要先列進該章 `docs/research/<章>-story.md` 的「決策點」並附原文出處，來源沒有記載的做法要照實標成「讀過的來源裡沒有人這樣提出」，下這個判斷之前要把來源裡那幾天的段落整段讀過。
- 每一章的 `scenario.spec.ts` 會檢查事件、態勢與部隊位置有沒有互相矛盾；改了其中一樣，三樣都要對得上。
- 查證時不下載、不保留受版權保護的書籍檔案；派助手上網查資料時要明講這一點。可以保留來搜尋的只有公有領域或作者公開的文本。
- 南京一章城破之後的兩個事件（`mopping-up`、`after-the-fall`）與導覽最後兩站有自己的規矩（decisions D144）：只用當時的外交文書、當時的文件與正式判決書的原句，每一句寫明是哪一份文書的說法，數字照各來源並列、不相加、不下結論、不加形容詞。要改這幾段，先改 `docs/research/nanjing-events-verified.md` 的「城破之後的兩個節點」，而且要自己讀過原文，不交給助手改寫；改完哪怕只動一個字，也要派沒有前文的助手拿原文只對改動的句子（三輪複審每一輪的錯都出在新改的句子）。諾曼第一章的 `prisoners-killed` 節點與導覽 `prisoners` 一站照同一套規矩（decisions D163）：只照加拿大官方戰史的原句，旁白與節點摘要一字不差，依據在 `docs/research/normandy-events-verified.md` 的「殺害戰俘的一個節點」。
- 助手回報的引文要抽查過才算數；自己沒在原文看到的，最多標為 B 級（分級見 `docs/research/minsk-events-verified.md`）。

## 範圍

目前做 V1：一章一場戰役。已有明斯克（1941 年 6 月 22 日至 7 月 9 日）、法國戰役（1940 年 5 月 10 日至 6 月 4 日）、維亞濟馬—布良斯克（1941 年 9 月 30 日至 10 月 16 日）、淞滬會戰（1937 年 8 月 13 日至 11 月 12 日）、南京保衛戰（1937 年 11 月 13 日至 12 月 17 日）、武漢會戰（1938 年 6 月 12 日至 10 月 31 日）、史達林格勒戰役（1942 年 7 月 17 日至 1943 年 2 月 2 日）與諾曼第登陸（1944 年 6 月 6 日至 30 日）八章；要不要加下一章由使用者決定。
不做遊戲、AI、後端，也不為 V2、V3 預先建立抽象層。
