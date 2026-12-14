# Past Forward 歷史進行式

3D 互動式歷史故事書：把歷史戰役紀錄片裡的立體戰略地圖、部隊移動與戰線變化，
變成可以自己操作時間軸與地圖的網頁。

| 項目 | 名稱 |
| --- | --- |
| 英文品牌 | Past Forward |
| 中文品牌 | 歷史進行式 |
| 第一個歷史章節 | Past Forward: Operation Barbarossa／歷史進行式：巴巴羅薩行動 |
| 第二個歷史章節 | Past Forward: The Fall of France／歷史進行式：法國戰役 |
| 第三個歷史章節 | Past Forward: Operation Typhoon／歷史進行式：颱風行動 |
| 第四個歷史章節 | Past Forward: The Battle of Shanghai／歷史進行式：淞滬會戰 |
| 長期方向 | 歷史探索、架空歷史、AI 戰略模擬 |

目前有八章，在標題下方的「章節」切換（第五至七章在 2026-12-06 上線；第八章諾曼第登陸 2026-12-14 做完）：

| 章節 | 範圍 | 網址 |
| --- | --- | --- |
| 巴巴羅薩行動：明斯克 | 1941 年 6 月 22 日至 7 月 9 日，中央集團軍群在明斯克方向的攻勢 | 預設，或 `?chapter=minsk-1941` |
| 法國戰役：黃色方案 | 1940 年 5 月 10 日至 6 月 4 日，從入侵荷比盧到敦克爾克撤退結束 | `?chapter=france-1940` |
| 颱風行動：維亞濟馬與布良斯克 | 1941 年 9 月 30 日至 10 月 16 日，從第 2 裝甲集群進攻到莫斯科開始疏散 | `?chapter=vyazma-1941` |
| 淞滬會戰 | 1937 年 8 月 13 日至 11 月 12 日，從閘北開火到南市陷落 | `?chapter=shanghai-1937` |
| 南京保衛戰 | 1937 年 11 月 13 日至 12 月 17 日，從上海向西追擊到日軍入城式 | `?chapter=nanjing-1937` |
| 武漢會戰 | 1938 年 6 月 12 日至 10 月 31 日，從安慶到退出武漢的文告 | `?chapter=wuhan-1938` |
| 史達林格勒戰役 | 1942 年 7 月 17 日至 1943 年 2 月 2 日，從頓河到包圍圈裡最後一份電報 | `?chapter=stalingrad-1942` |
| 諾曼第登陸 | 1944 年 6 月 6 日至 30 日，從五個海灘到瑟堡投降、埃普索姆作戰停下 | `?chapter=normandy-1944` |

各章的功能相同，史料的條件不同：第一章有逐日的德軍圖集，第二章沒有，所以第二章有比較多標示為推算或估計的內容，見下面「第二章：法國戰役」；第三章用同一本圖集，但 17 天裡只有 9 個晚上有圖，而且只畫德軍，見「第三章：維亞濟馬—布良斯克」；第四章沒有參考影片，也沒有任何逐日的態勢圖，戰線全是估計，國軍只有 14 個部隊有棋子，見「第四章：淞滬會戰」；後三章同樣沒有參考影片，各自的條件見「第五至七章」。

第一章的進度：**Milestone 1 至 6 完成**：MVP 的五個里程碑做完後，Milestone 6 打磨了第一章（圖層開關、面板不擋地圖、棋子避讓、載入更快、倒轉播放）。時間軸上有 12 個對照過史料的事件，地圖上有 11 支部隊的棋子（德軍 5 個摩托化軍與 2 個集團軍、蘇軍 4 個集團軍），每一筆位置都附來源與核對程度；換日期時棋子會滑行，後面留下軌跡線。另有每晚的德軍前緣與推進範圍、前緣後方的蘇軍（兩個包圍圈），以及圖集上每晚的德軍藍色箭頭；前兩者標為估計。底圖上另有 1941 年已通車的 10 條主要鐵路。按標題下的「開始導覽」可以照 14 站的旁白走完這一章。

## 啟動

需要 pnpm 與 Angular CLI 22 支援的 Node.js 版本（22.22.3 以上的 22.x、24.15 以上的 24.x，或 26 以上）。

```bash
pnpm install
pnpm start        # 開發伺服器，http://localhost:4200
```

| 指令 | 用途 |
| --- | --- |
| `pnpm start` | 開發伺服器 |
| `pnpm build` | 正式建置，輸出到 `dist/` |
| `pnpm test` | 單元測試（Vitest，跑一次） |
| `pnpm test:watch` | 單元測試（監看模式） |
| `pnpm lint` | ESLint |
| `pnpm format` / `pnpm format:check` | Prettier |
| `pnpm bake:map <章節>` | 從開放資料重新產生 `public/map/<章節>/` 的地形、河流、國界與鐵路；章節是 `minsk-1941`、`france-1940`、`vyazma-1941`、`shanghai-1937`、`nanjing-1937`、`wuhan-1938` 或 `stalingrad-1942`，設定在 `tools/map-chapters.mjs` |

### 線上版

網址：https://tso1158687.github.io/past-forward/

推送到 `main` 就會自動部署（`.github/workflows/deploy.yml`）：GitHub Actions 先跑 `format:check`、`lint`、`test`，全部通過才以 `/past-forward/` 為根路徑建置，再發布到 GitHub Pages。任何一項沒過，線上版就維持上一版。

## 操作

- 拖曳：平移
- 右鍵拖曳（觸控為雙指）：旋轉與傾斜
- 滾輪（觸控為雙指縮放）：縮放
- 「章節」：換到另一章（整頁重新載入）
- 點選城市：鏡頭聚焦，並顯示當時的名稱與歸屬
- 開始導覽：照 14 站的旁白走完這一章；按「下一站」前進，站與站之間的日子會逐日播過。動到時間軸就離開導覽，之後可以從同一站繼續
- 「回到全圖」：回到初始視角
- 時間軸：播放／暫停、倒轉播放（播放鈕左邊的小鈕）、拖曳滑桿切換日期、調整播放速度
- 「圖層」：分別關掉德軍前緣與包圍圈、德軍箭頭、部隊軌跡；軌跡關掉時仍顯示選取部隊的
- 事件：點時間軸上的色塊，或用事件面板的左右按鈕逐一瀏覽；選取後鏡頭會移到事件地點
- 部隊：把游標移到棋子上會顯示番號全名；點棋子可以看它這一天的位置依據、核對程度、來源，以及這枚棋子代表部隊的哪一點。棋子被面板蓋住時鏡頭會自動移開
- 棋子擠在一起時會在畫面上錯開，資料裡的位置不變

## 畫面上的內容從哪裡來

以下到「資料授權與署名」之前講的是第一章；其他各章不同的地方在後面的「第二章：法國戰役」、「第三章：維亞濟馬—布良斯克」、「第四章：淞滬會戰」、「第五至七章」與「第八章：諾曼第登陸」。

| 內容 | 來源 | 說明 |
| --- | --- | --- |
| 地形 | AWS Open Data 的 Terrain Tiles（zoom 8） | 真實高程，約 0.4 公里一格，存到整數公尺；高度誇張 30 倍 |
| 河流 | Natural Earth 1:10m（公有領域） | 現代河道 |
| 城市 | Natural Earth 與 OpenStreetMap；1941 年的名稱見 [docs/research/minsk-place-names.md](docs/research/minsk-place-names.md) | 地圖標籤是今日常見譯名與現代座標。資訊卡另列 1941 年 6 月 22 日的歸屬、當時的正式名稱（白俄羅斯 SSR 各城取自蘇聯命令原文；德國側四城只有維基百科；波羅的海三城查不到）與 1942 年德軍圖集上的寫法 |
| 國界 | OpenHistoricalMap（CC0），見 [docs/research/minsk-borders.md](docs/research/minsk-borders.md) | 兩條線：1941 年 6 月 22 日開戰時的德蘇邊界（對照過 1939 年 10 月德蘇劃界議定書描述的地點），以及 1921 至 1939 年的波蘇舊邊界（對照過里加條約點名的村鎮）。舊邊界在 1941 年已經不是國界，畫得較細較淡 |
| 事件 | 逐項對照史料，見 [docs/research/minsk-events-verified.md](docs/research/minsk-events-verified.md) | 每個事件附來源；地點標的是今日城鎮中心，不是橋或戰場的確切位置 |

事件的可信度有三種，畫面上用顏色區分：

| 顏色 | 意思 |
| --- | --- |
| 綠 | 主要內容已親自核對來源原文；尚未核對的細節寫在該事件的說明裡 |
| 黃 | 有學術著作記載，但尚未核對原書 |
| 橘 | 可靠來源說法不一；畫面採用其中一說，並註明其他說法 |

部隊的棋子（藍色是德軍，棋面的字是兵種：甲＝摩托化軍、步＝步兵集團軍；紅色加紅星是蘇軍集團軍；下方的數字是番號）：

| 部隊 | 位置怎麼來的 | 說明 |
| --- | --- | --- |
| 德軍 5 個摩托化軍 | 1942 年德軍參謀本部圖集的每日態勢圖，見 [docs/research/minsk-unit-positions-daily.md](docs/research/minsk-unit-positions-daily.md) | 每晚一個位置。標記放在該軍當晚最靠前的裝甲師主力所在，不是軍部 |
| 德軍第 4、第 9 集團軍 | 同一份圖集上的司令部旗號 | 標記是司令部，不是它轄下各軍、各師所在 |
| 蘇軍 4 個集團軍 | 蘇方的回憶錄與研究，見 [docs/research/minsk-unit-positions.md](docs/research/minsk-unit-positions.md) | 只在有蘇方記載的日子出現，所以時有時無；不使用德方對蘇軍位置的判斷 |

選一個日期，看到的是那天**晚上**的態勢。棋子的外圈：實線是來源指明的位置，虛線是約略位置（來源只給一帶，或地點對不準）。
點開棋子可以看到這一筆是我親自核對過原圖或原文，還是由他人讀出、尚未親自核對。

換日期時棋子滑到新位置，這只是畫面轉場，不代表部隊實際走的路線。棋子後面的線連的是它前幾晚有來源的位置；
標記改為代表部隊的另一部分時（例如領頭的師被調到別的軍），棋子會淡出再淡入，線也不相連。

### 每晚的態勢（估計）

| 畫面上 | 怎麼來的 | 不能當成 |
| --- | --- | --- |
| 藍色虛線：德軍前緣 | 把圖集上每個緯度最靠東的德軍部隊符號連起來，每晚一條 | 實地的戰線。它畫不出口袋的形狀，各點可能有 10 到 20 公里的出入 |
| 淡藍色：推進範圍 | 開戰到當晚為止，每一晚那條線以西的範圍合起來，只會擴大 | 佔領區。裝甲矛頭身後還有大片沒有肅清的地方 |
| 紅色斜線：前緣後方的蘇軍 | 圖集畫在那條線以西的紅色封閉圈；6 月底與 7 月初的兩處就是這場戰役的兩個包圍圈 | 蘇軍的實際範圍。這是德軍的情報判斷，而且圖集沒有畫圈的晚上就不顯示 |
| 深藍色箭頭：德軍的動向 | 照圖集每晚畫的藍色箭頭描下，兩位讀圖者都讀到的才畫，共 194 支；箭尾畫著火車或車輛的運輸箭頭不畫 | 整個戰役的進攻路線。箭頭長度中位數只有 14 公里，是個別部隊當晚的動向；實線與虛線的差別圖集沒有說明 |

18 張圖各由兩位讀圖者獨立讀過再合併，方法、每晚的一致程度與限制見 [docs/research/minsk-front-situation.md](docs/research/minsk-front-situation.md)；
箭頭的讀法與統計見 [docs/research/minsk-arrows.md](docs/research/minsk-arrows.md)。
讀圖的原始讀數與工具在 [tools/atlas-reading/](tools/atlas-reading/README.md)。換日期時色塊與箭頭淡出淡入，不畫兩晚之間的形狀。

### 鐵路

深色線加淺色短虛線是 1941 年 6 月已經通車的 10 條主要鐵路，每條都查過通車年份，見 [docs/research/minsk-railways.md](docs/research/minsk-railways.md)。
線形是今日的鐵路（© OpenStreetMap 貢獻者，ODbL 授權），和當年可能有些出入；沒有畫的鐵路不代表當年不存在。

時間軸的起訖是 1941 年 6 月 22 日至 7 月 9 日，共 18 天，依蘇方官方對這場戰役的分期。

### 第二章：法國戰役

地圖範圍是荷蘭到巴黎、英吉利海峽到萊茵河。和第一章不同的地方：

| 內容 | 第二章的做法 | 依據 |
| --- | --- | --- |
| 地形 | 荷蘭低於海平面的陸地照陸地畫；1940 年 5 月還是水面的東北圩田與弗萊福蘭畫成水面 | [docs/research/france-borders.md](docs/research/france-borders.md) B 部分 |
| 河流 | Natural Earth 之外，埃納河、瓦茲河、桑布爾河、代爾河、利斯河、伊瑟河、艾伯特運河等 14 條取自 OpenStreetMap | `tools/map-chapters.mjs` |
| 國界與馬其諾防線 | 國界用今日的走向（查過在這個比例尺下與 1940 年 5 月相同）；馬其諾防線是連 15 個主要工事的示意線 | [docs/research/france-borders.md](docs/research/france-borders.md) |
| 城市 | 52 個；資訊卡列 1940 年 5 月 10 日的歸屬與當時的正式名稱，德國以外多半只有維基百科的依據 | [docs/research/france-place-names.md](docs/research/france-place-names.md) |
| 事件 | 16 個，13 個的主要內容有一手史料或官方戰史的原文 | [docs/research/france-events-verified.md](docs/research/france-events-verified.md) |
| 部隊 | 16 支：德軍 4 個摩托化軍與 5 個集團軍，法軍 4 個集團軍，英國遠征軍、比利時軍、荷蘭軍。盟軍的棋面是國別（法、英、比、荷） | [docs/research/france-unit-positions.md](docs/research/france-unit-positions.md) |
| 部隊的位置 | 沒有逐日圖集。只有來源寫到的晚上才有位置（每支平均 6 筆），其餘的晚上是前後兩筆之間的直線推算，棋子外圈畫成虛線 | 同上 |
| 每晚的態勢 | 12 個晚上，讀自美國陸軍軍官學校的戰役圖與英國官方戰史的附圖；沒有圖的晚上沿用前一張並標明日期。開戰頭四天沒有 | [docs/research/france-front-situation.md](docs/research/france-front-situation.md) |
| 箭頭 | 不是照圖描的：把每個摩托化軍前後兩個有記載的位置連起來 | 同上 |
| 鐵路 | 12 條 1940 年已通車的幹線 | [docs/research/france-railways.md](docs/research/france-railways.md) |
| 導覽 | 14 站 | [docs/research/france-story.md](docs/research/france-story.md) |

讀圖的讀數、裁決與產生資料的程式在 [tools/front-reading/france-1940/](tools/front-reading/france-1940/README.md)。
時間軸的起訖是 1940 年 5 月 10 日至 6 月 4 日，共 26 天；6 月 5 日以後德軍向南的第二階段沒有做。

### 第三章：維亞濟馬—布良斯克

地圖範圍是上聶伯河到莫斯科以東、謝伊姆河到伏爾加河上游（東經 30 至 40 度、北緯 51 至 57.2 度）。和第一章不同的地方：

| 內容 | 第三章的做法 | 依據 |
| --- | --- | --- |
| 國界 | 沒有：這一帶 1941 年都在蘇聯境內 | `tools/map-chapters.mjs` |
| 莫扎伊斯克防線 | 只把來源點名的五個地方（沃洛科拉姆斯克到卡盧加）連成示意線；兩端沒有畫 | [docs/research/vyazma-borders.md](docs/research/vyazma-borders.md) |
| 河流 | Natural Earth 之外，烏格拉河、祖沙河等 14 條取自 OpenStreetMap | [docs/research/vyazma-place-names.md](docs/research/vyazma-place-names.md) |
| 城市 | 62 個，用今天的名字；加里寧（今特維爾）與格扎茨克（今加加林）用當時的名字 | 同上 |
| 事件 | 19 個：12 個確認、6 個只有維基百科等二手來源、1 個日期有爭議 | [docs/research/vyazma-events-verified.md](docs/research/vyazma-events-verified.md) |
| 部隊 | 11 支，只有德軍：8 個摩托化軍與 3 個步兵集團軍。蘇軍沒有逐日的位置來源，不畫 | [docs/research/vyazma-unit-positions.md](docs/research/vyazma-unit-positions.md) |
| 部隊的位置 | 和第一章同一本圖集，但 17 天裡只有 9 個晚上有圖；其餘的晚上是前後兩張圖之間的直線推算，棋子外圈畫成虛線 | 同上 |
| 每晚的態勢 | 9 個晚上的德軍前緣、5 個紅圈；沒有圖的晚上沿用前一張並標明日期。矛頭又深又窄時，淡藍色會多塗到兩側 | [docs/research/vyazma-front-situation.md](docs/research/vyazma-front-situation.md) |
| 箭頭 | 不是照圖描的：把每個摩托化軍前後兩個有圖的晚上的位置連起來 | 同上 |
| 鐵路 | 13 條 1941 年已通車的幹線 | [docs/research/vyazma-railways.md](docs/research/vyazma-railways.md) |
| 導覽 | 18 站，兩題猜測、一個決策點 | [docs/research/vyazma-story.md](docs/research/vyazma-story.md) |

讀圖的讀數、裁決與產生資料的程式在 [tools/atlas-reading/vyazma-1941/](tools/atlas-reading/vyazma-1941/README.md)。
時間軸的起訖是 1941 年 9 月 30 日至 10 月 16 日，共 17 天；莫扎伊斯克失守與之後的莫斯科城下之戰沒有做。

### 第四章：淞滬會戰

地圖範圍是上海與它的四周，西到蘇州、南到杭州灣（東經 120.45 至 122.05 度、北緯 30.5 至 31.9 度，約 152 × 156 公里）。這一仗打在一百五十公里以內，所以這一章的地圖在畫面上放大五倍；資料裡的距離仍是真實的公里。
這一章沒有參考影片，來源是自己找的。和前三章不同的地方：

| 內容 | 第四章的做法 | 依據 |
| --- | --- | --- |
| 來源 | 美國外交文件集 1937 年卷、日本亞洲歷史資料中心公開的陸軍檔案影像、美軍編的日本專論、美國海軍陸戰隊隊史、1939 年《中國年鑑》、《申報》逐日轉錄。國軍的官方戰史與近年的專書都還在版權期內，沒有讀：日軍一側有一手紀錄，國軍一側幾乎只有報紙與二手研究 | [docs/research/shanghai-events-verified.md](docs/research/shanghai-events-verified.md) |
| 地形 | 三十公尺以下的起伏畫成平地（高程資料量到的多半是今日的樓房）；海岸線與長江口的沙洲是今日的形狀 | [docs/research/shanghai-borders.md](docs/research/shanghai-borders.md) |
| 河流 | 黃浦江、蘇州河（吳淞江）、蘊藻浜與運河，全部取自 OpenStreetMap | 同上 |
| 界線 | 公共租界與法租界，取自 OpenHistoricalMap；越界築路區、國防工事線沒有畫 | 同上 |
| 城鎮 | 38 個，座標用老鎮的位置，名稱用 1937 年的寫法 | [docs/research/shanghai-place-names.md](docs/research/shanghai-place-names.md) |
| 事件 | 26 個：23 個確認、2 個只有二手來源、1 個有爭議。日期有出入時採日軍紀錄，中方報導寫在說明裡 | [docs/research/shanghai-events-verified.md](docs/research/shanghai-events-verified.md) |
| 部隊 | 22 個棋子、90 筆位置。日軍 8 個（海軍特別陸戰隊、6 個師團、1 個支隊）；國軍 14 個（12 個師、1 個軍、1 個集團軍的總司令部），遠少於實際，位置都是二手的：5 個師出自一篇論文與《申報》，其餘出自國史館線上目錄替前線電報寫的摘要（電報本身沒有讀到） | [docs/research/shanghai-unit-positions.md](docs/research/shanghai-unit-positions.md) |
| 每晚的態勢 | 17 個晚上的日軍戰線與到達範圍，全部是估計：把來源寫明「某日占領某地」的村鎮連起來圍成的，不是讀圖讀出來的。淡紅色是日軍到達的範圍，藍色斜線的小圈是四行倉庫 | [docs/research/shanghai-front-situation.md](docs/research/shanghai-front-situation.md) |
| 箭頭 | 程式把每個日軍棋子前後兩晚的位置連起來 | 同上 |
| 鐵路 | 京滬（原滬寧）與滬杭甬兩條；通車年份只有維基百科的依據 | [docs/research/shanghai-railways.md](docs/research/shanghai-railways.md) |
| 導覽 | 18 站，三題猜測、兩個決策點 | [docs/research/shanghai-story.md](docs/research/shanghai-story.md) |

每一晚態勢的依據與產生資料的程式在 [tools/front-reading/shanghai-1937/](tools/front-reading/shanghai-1937/README.md)。
時間軸的起訖是 1937 年 8 月 13 日至 11 月 12 日，共 92 天；之後往南京的追擊沒有做。

### 第五至七章：南京保衛戰、武漢會戰、史達林格勒戰役

三章都沒有參考影片，來源是自己找的；做法照第四章，不同的地方如下（選單的順序是南京、武漢、史達林格勒）。

| 內容 | 南京保衛戰（`nanjing-1937`） | 武漢會戰（`wuhan-1938`） | 史達林格勒戰役（`stalingrad-1942`） |
| --- | --- | --- | --- |
| 起訖 | 1937 年 11 月 13 日至 12 月 17 日，35 天 | 1938 年 6 月 12 日至 10 月 31 日，142 天 | 1942 年 7 月 17 日至 1943 年 2 月 2 日，201 天 |
| 地圖 | 蕪湖到上海，約 342 × 233 公里，放大兩倍 | 合肥、安慶到武漢以西，約 470 × 470 公里，放大 1.5 倍 | 頓河中游到伏爾加河以東，約 483 × 411 公里，放大 1.5 倍；1950 年代才有的兩個水庫不畫 |
| 來源 | 日軍檔案影像、美國外交文件集、東京審判與南京軍事法庭的判決書、帕奈號調查法庭的認定、中方的宣言與文告、《申報》 | 日軍檔案影像、戰後日本軍官替美軍寫的專論、美國外交文件集、1943 年的中方手冊、蔣中正的文告 | 美國陸軍的兩本官方戰史（依據德軍檔案寫的）、美軍的德軍作戰研究、第 227 號命令、紐倫堡審判的證詞；蘇方的逐日戰報沒有取得 |
| 事件 | 34 個：18 個確認、2 個沒有核對到原文、14 個各來源說法不一 | 43 個：20、3、20 | 47 個：33 個確認、14 個各來源說法不一 |
| 部隊 | 15 個棋子、80 筆位置。日軍八個師團、三個支隊；中方是南京衛戍司令長官部，加上國史館目錄的摘要寫到的第 128 師、第 7 軍、第 51 師（各兩個晚上） | 30 個棋子、125 筆位置。日軍九個師團、七個支隊；國軍 14 個部隊，各有兩到四天的位置，都出自國史館目錄的摘要 | 21 個棋子、76 筆位置。德軍 7、蘇軍 12、羅馬尼亞 1、義大利 1，都是集團軍與軍一級 |
| 位置的核對 | 3 筆親自看過影像，其餘是轉述；57 筆約略 | 4 筆親自看過，其餘是轉述；80 筆約略（日軍 51、國軍 29） | 11 筆親自看過原文，59 筆約略 |
| 每晚的態勢 | 12 個晚上的日軍到達範圍，把「某日占領某地」的城鎮連起來 | 15 個晚上，分三塊（長江以北、長江以南、第 2 軍）；大別山裡面留白 | 14 個晚上的德軍控制範圍，讀自官方戰史的附圖；被圍的第 6 集團軍另成一圈。11 月 19 日至 27 日不畫線 |
| 鐵路 | 京滬、滬杭甬、江南、津浦 | 平漢、粵漢 | 往利哈亞、波沃里諾、季霍列茨卡亞三條與羅索什—利哈亞 |
| 導覽 | 14 站，兩題猜測、一個決策點（三日停火的提議） | 19 站，三題猜測、一個決策點（漢口的安全區） | 19 站，三題猜測、兩個決策點（突圍還是固守；要不要下令突圍會師） |
| 查證文件 | `docs/research/nanjing-*.md` | `docs/research/wuhan-*.md` | `docs/research/stalingrad-*.md` |

南京一章寫到 12 月 17 日的入城式。城破之後城內的屠殺只用當時的外交文書、當時的日軍文件與正式判決書的原句寫：每一句寫明是哪一份文書的說法，數字照各來源並列，不相加，不替來源下結論（[docs/decisions.md](docs/decisions.md) D144）。

每一晚態勢的依據與產生資料的程式在 `tools/front-reading/<章節>/`（各有 README）；南京與武漢共用 `tools/front-reading/town-fronts.mjs`，三章共用 `tools/front-reading/outline-situations.mjs`。

### 第八章：諾曼第登陸

`normandy-1944`，1944 年 6 月 6 日至 30 日，25 天；地圖從阿格角到勒阿弗爾對岸，約 160 公里寬，畫面上放大五倍。沒有參考影片。這是第一章由盟軍進攻、也是第一章每一晚都有當時參謀地圖可讀的。

| 內容 | 這一章怎麼做的 |
| --- | --- |
| 事件 | 40 個節點，依據是美國、英國、加拿大的官方戰史與艾森豪、蒙哥馬利的正式報告（八份讀得到全文的官方出版品）。德軍一側幾乎都是這幾本書依德軍日誌與戰後手稿寫的轉述；德軍自己的文件只讀到德國海軍作戰日誌的英譯本與一份傘兵團長的戰後手稿 |
| 每晚的戰線 | 6 月 7 日至 30 日照美國第 12 集團軍群工兵處每晚 24 時的態勢圖（1:500,000，美國國會圖書館藏，公有領域）：25 張對位到同一個座標，兩組人各讀一遍，相差太大的地方看原圖裁決。6 月 6 日那張沒有畫戰線，改照三本官方戰史的附圖。圖是司令部當晚所知，會比實際晚一步；線旁一公里內的村鎮分不出在哪一邊 |
| 盟軍的棋子 | 23 個師。6 月 6 日的位置出自官方戰史；7 日起放在態勢圖上那個師的符號所在，只表示大致在哪一帶，全部標為估計 |
| 德軍的棋子 | 24 支。官方戰史寫到的那幾天放在書裡寫的地方；其他的晚上放在同一套態勢圖上的德軍符號所在——那是**盟軍情報當晚的判斷，不是德軍自己的紀錄**，每一筆都這樣標明 |
| 導覽 | 15 站，兩個決策點（6 月 6 日清晨預備裝甲師的調動、6 月 16 日要不要把半島上的部隊分開）、兩題猜測題 |
| 一個另有規矩的節點 | 6 月 7 至 8 日已投降的加拿大士兵被殺害：只照加拿大官方戰史的原句寫，每個數字寫明是誰的說法，不相加，不加形容（[docs/decisions.md](docs/decisions.md) D163） |
| 查證文件 | `docs/research/normandy-*.md` |

讀圖的工具與讀數在 `tools/atlas-reading/normandy-1944/`（有 README）。這一章沒有做的：7 月以後的卡昂、聖洛與突破；1944 年 6 月各條鐵路被炸斷的情形；德軍放水淹沒的河谷。

### 資料授權與署名

地圖右下角常駐一行署名，依各資料的授權要求：

- 鐵路、第二、三章與第五至七章補的河流與運河、第四章的全部河流、部分城市座標：© OpenStreetMap 貢獻者，[ODbL](https://www.openstreetmap.org/copyright)。
- 地形：[Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。適用於這張地圖範圍的署名原文：
  - Europe terrain data produced using Copernicus data and information funded by the European Union - EU-DEM layers
  - Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration
  - United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey
- 國界：第一章取自 OpenHistoricalMap（CC0），第二章取自 Natural Earth（公有領域）；第四章的租界界線取自 OpenHistoricalMap（CC0）；河流：Natural Earth。第二章的馬其諾防線工事座標取自 Wikidata（CC0）。
- 第一章的部隊位置與態勢讀自 1942 年德軍圖集，掃描檔在維基共享資源標為公有領域。第二章的態勢讀自美國陸軍軍官學校戰史系的戰役圖與英國官方戰史的附圖；我們只讀圖上的線，沒有重製圖。第三章讀的是同一本 1942 年德軍圖集，掃描取自美國國會圖書館（公有領域）。第四章的日軍位置讀自日本防衛省防衛研究所收藏、亞洲歷史資料中心公開的檔案影像；我們只讀內容，沒有重製影像。第五、七章（武漢、南京）的日軍位置同樣讀自亞洲歷史資料中心公開的檔案影像；第六章（史達林格勒）的態勢讀自美國陸軍官方戰史的附圖（美國政府出版品），只讀圖上的線，沒有重製圖。

## 專案結構

分成四層，依賴只能往下：`ui` 可以用 `scene`、`data`、`core`；`scene` 與 `data` 只能用 `core`；`core` 不依賴其他層。

```
src/app/
  core/     純 TypeScript，不依賴 Angular 與 three.js（可單獨測試）
    geo/      經緯度型別、地圖投影、高度格網取樣
    timeline/ 日曆換算、時間軸狀態（播放、暫停、跳轉、推進）
    history/  劇本、事件、來源與部隊的型別；由日期推導世界狀態
    i18n/     多語系文字型別
  data/     靜態資料：章節清單（chapters/）、地圖資產載入（map/），以及每一章自己的資料
            （scenarios/ 底下每章一個資料夾：minsk-1941、france-1940、vyazma-1941、shanghai-1937、nanjing-1937、wuhan-1938、stalingrad-1942；內容是城市、河流名稱、事件、部隊、態勢、國界、鐵路、導覽與來源）
  scene/    three.js 呈現層：地形、河流、國界、標籤、單位與事件地點標記、鏡頭。不含歷史邏輯，也不依賴 Angular
  ui/       Angular 元件（地圖、時間軸、事件面板）、目前章節（chapters/）、時間軸狀態管理與介面文字
tools/      離線資料烘焙腳本（bake-map-data.mjs，各章的設定在 map-chapters.mjs）；
            atlas-reading/ 是第一章讀圖集的工具、讀數與裁決（第三章的在 atlas-reading/vyazma-1941/）；front-reading/france-1940/ 是第二章讀戰線的，front-reading/shanghai-1937/ 是第四章每晚態勢的紀錄與產生器，front-reading/nanjing-1937/、wuhan-1938/、stalingrad-1942/ 是後三章的（共用 front-reading/ 底下的 town-fronts.mjs 與 outline-situations.mjs）；research/ 是查證用的小工具
public/map/ 烘焙產生的地圖資產，每章一個資料夾
docs/       專案概要、路線、決策紀錄、開發日誌、史料研究
```

- 所有資料一律以經緯度儲存，只有 `core/geo/map-projection.ts` 知道經緯度如何對應到場景座標。
- `scene/map-scene.ts` 是 3D 層唯一對外的入口，介面只有 `focusOn`、`resetView`、`setUnits`、`setPlaces`、`dispose` 與事件回呼。
- 時間以「戰役日」表示：距章節起始日的天數，可帶小數。某一刻地圖上有什麼，完全由 `core/history/world-state.ts` 的純函式從劇本與日期算出來。
- 介面文字集中在 `ui/i18n/messages.zh-TW.ts`，章節專屬的文字在其中的 `chapters`；新增語系時補一份同樣形狀的物件即可。
- 畫面上是哪一章，由網址的 `chapter` 參數在載入時決定（`ui/chapters/current-chapter.ts`）；`main.ts` 只載入那一章的資料（`data/chapters/chapters.ts` 的 `loadChapter`），再啟動畫面。加新章節的流程見 [docs/chapter-playbook.md](docs/chapter-playbook.md)。

## 已知限制

第二章特有的限制（沒有逐日圖集、部隊位置稀疏、戰線只有 12 個晚上等）列在 [docs/roadmap.md](docs/roadmap.md) 的 Milestone 7；第三章的（只畫德軍、圖集只有 9 個晚上、蘇方的經過大半只有維基百科等）列在 Milestone 10；第四章的（戰線全是估計、國軍只有 14 個部隊、國軍一側沒有讀到一手來源本身等）列在 Milestone 11；第五至七章的（中方的棋子很少、位置多半是約略的、史達林格勒幾乎只有一個來源等）列在 Milestone 12 至 14。以下是共通的與第一章的：

- 地形解析度約 0.4 公里，拉到最近時會看得出模糊。
- 投影是簡單的等距圓柱投影，區域南北邊緣的東西向比例誤差約 6%。
- 河流線與低解析度地形不完全貼合，因此河流不做深度遮蔽，一律畫在地形之上。
- 國界畫了兩條：1941 年 6 月的德蘇邊界與 1939 年以前的波蘇舊邊界。邊界兩側的行政區界（東普魯士、總督府、各加盟共和國）沒有畫，地圖上也沒有標出哪一側是誰的領土。
- 兩條邊界的走向都取自志工編輯的 OpenHistoricalMap，只對照過條約點名的地點，沒有逐公里比對條約附圖。
- 第 57 摩托化軍的棋子 6 月 28 日會在明斯克附近淡出、在西邊約 100 公里處淡入：領頭的裝甲師從這天起在圖集上改畫在另一個軍旁邊（decisions U10、D31）。
- 開發伺服器關閉了熱更新，改檔後是整頁重新載入（原因見 decisions D18）。

## 文件

| 想知道 | 看這份 |
| --- | --- |
| 專案要做什麼、不做什麼 | [docs/project-brief.md](docs/project-brief.md) |
| 做到哪裡、下一步是什麼 | [docs/roadmap.md](docs/roadmap.md) |
| 為什麼這樣選（技術與設計決策） | [docs/decisions.md](docs/decisions.md) |
| 每次做了什麼、留下什麼沒做完 | [docs/devlog.md](docs/devlog.md) |
| 史料研究：影片說了什麼、查證到哪裡 | [docs/research/](docs/research/)（`minsk-` 開頭是第一章，`france-` 開頭是第二章，`vyazma-` 開頭是第三章，`shanghai-` 開頭是第四章，`wuhan-`、`stalingrad-`、`nanjing-` 開頭是第五、六、七章，`normandy-` 開頭是第八章） |
| 要再加一章，照什麼順序做 | [docs/chapter-playbook.md](docs/chapter-playbook.md) |

`CLAUDE.md` 是給 AI 協作工具看的專案規則，內容包含「每次工作結束前要更新上面哪些文件」。
