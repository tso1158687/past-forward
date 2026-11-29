# 法國戰役事件節點查證

**狀態：16 個節點已寫入資料（2026-11-28）。這份文件是事件資料的依據；要改 `src/app/data/scenarios/france-1940/events.ts` 裡的事實，先改這裡。**

這份文件對應明斯克一章的 [minsk-events-verified.md](minsk-events-verified.md)：把參考影片對每個事件的說法
（[france-events-from-video.md](france-events-from-video.md)）逐項拿來源核對，記下來源怎麼說、引文在哪、與影片哪裡不同、最後寫進資料的是什麼。

## 結論摘要

- 16 個節點裡，13 個的主要內容有一手史料或官方戰史的原文支持（可信度「已核對」），3 個只有二手或百科的記載（「有著作記載，尚未核對原書」）：阿尼坦克戰、蒙泰梅突破、里爾包圍圈。
- 影片有幾處與來源不同，資料照來源寫：
  - 開戰是 5 月 10 日清晨。影片有一處說「5 月 9 日晚上 21:00 同時發起進攻」，沒有來源支持。
  - 亞眠是 5 月 20 日由第 1 裝甲師攻下，不是影片說的 5 月 19 日；到達海岸的是第 2 裝甲師，地點在阿布維爾。
  - 5 月 16 至 17 日的第一次暫停與 5 月 24 日的運河線停止令，都是 A 集團軍群司令倫德施泰特先決定、希特勒事後認可，不是影片說的希特勒或克萊斯特下令。5 月 26 日解除停止令才是希特勒的命令。
  - 阿拉斯反擊實際投入的步兵只有兩個營加 74 輛戰車，不是影片說的兩個師。
  - 比利時是 5 月 27 日傍晚決定投降，28 日清晨停火。
  - 發電機行動 6 月初的每日人數，影片把同一夜的數字拆成兩項。
- 影片有而查不到出處、沒有放進資料的：色當的火砲數、轟炸架次、碉堡數；「比爾松大恐慌」的細節與那位上校；阿尼「1,500 輛、史上最大坦克戰」；阿拉斯雙方的戰車損失；古德里安辭職又復職；整場戰役各國傷亡的大部分數字。
- 影片沒有或一語帶過、我們加進節點的：埃本埃美爾要塞、荷蘭投降、迪南渡河、布洛涅與加來陷落、里爾包圍圈。

## 怎麼查的

- 先把可以合法取得全文的來源抓到工作暫存區轉成純文字：哈爾德日記美軍英譯本、Ellis 的英國官方戰史（23 章、附錄、補充篇）、
  Doorman 的荷蘭作戰記述、比利時外交部 1941 年的官方報告。這些文本不放進專案。
- 三位查證助手各負責五個事件，在這些全文裡搜尋並逐字抄出引文，附「檔案:行號」；本機沒有的才上網補查，
  維基百科與一般網站只當線索，只有它們支持的內容一律列為 B 級。助手沒有下載任何受版權保護的書。
- 助手回報後，我用程式把三份報告裡的每一句引文和本機全文比對：
  第 1 至 5 項 68 段引文、第 6 至 10 項 61 段、第 11 至 16 項 90 段逐字命中；另有 11 段只差辨識雜訊或標點（相似度九成以上，我看過）。
  沒有命中的都是助手自己標明出自網頁或 London Gazette 掃描圖的句子，那些我沒有逐句打開核對，所以依賴它們的內容維持 B 級。
- 我另外親自讀過：色當段比利時報告跨頁的那一句（頁碼把句子切成兩段）、荷蘭與比利時位置表抽出的 14 句。
- 一開始抓到的「補充篇」其實是網站的錯誤頁，查到後重抓了正確的頁面，受影響的第 8、第 11 項由助手用正確版本重查過。

### 可信度分級

和明斯克一章相同：

| 等級 | 意思 | 資料裡的寫法 |
| --- | --- | --- |
| A 確認 | 引文出自一手史料、官方戰史或官方報告，而且在本機全文裡逐字找到 | `confirmed` |
| B 有來源、未親自核對 | 只有二手著作、網站或維基百科；或引文只間接支持 | `reported` |
| C 來源不一致 | 可靠來源彼此說法不同，下面列出各說與採用的一個 | `disputed`，或在說明裡註明 |

一個節點裡常常主幹是 A、細節是 B。資料的做法是：主幹是 A 就標「已核對」，B 或 C 的細節寫在該事件的「尚未確認的地方」。

## 寫進資料的節點

日期是事件所在的日曆日；「第幾天」從 5 月 10 日算第 1 天。座標是今日城鎮中心。

| # | 資料代號 | 日期 | 標題 | 可信度 | 與助手建議不同之處 |
| --- | --- | --- | --- | --- | --- |
| 1 | `invasion` | 5/10 | 德軍入侵荷蘭、比利時與盧森堡 | A | — |
| 2 | `eben-emael` | 5/10–11 | 空降突擊埃本埃美爾要塞 | A | 第三座橋的名稱各來源寫法不同，說明裡只寫「第三座橋」 |
| 3 | `hannut` | 5/12–15 | 阿尼與讓布盧的坦克戰 | B | 把讓布盧缺口的戰鬥併進同一個節點 |
| 4 | `sedan` | 5/13–14 | 色當：德軍渡過默茲河 | A | 兩天合成一個節點；三個渡口的分工寫在「尚未確認的地方」 |
| 5 | `dinant` | 5/12–13 | 迪南：第 15 摩托化軍渡過默茲河 | A | 助手建議 C；主幹（12 日第 7 裝甲師到迪南、13 日第 15 軍在西岸站穩）出自哈爾德日記，所以標 A。說明裡不寫第 5 裝甲師與渡口分工（只有維基百科） |
| 6 | `dutch-capitulation` | 5/14–15 | 鹿特丹遭轟炸，荷蘭投降 | A | 15 日簽字與各個鐘點只有後人的記述，說明裡不寫，放在「尚未確認的地方」 |
| 7 | `montherme` | 5/13–15 | 蒙泰梅突破，法第 9 集團軍瓦解 | B | — |
| 8 | `first-halt` | 5/16–19 | 德軍第一次暫停，戴高樂反擊蒙科爾內 | A | 戴高樂的反擊在說明裡只寫「這幾天向蒙科爾內一帶反擊」，依美國陸軍軍官學校戰役圖上的標註（5 月 17 至 19 日）；部隊番號、日期與戰車數是 B，寫在「尚未確認的地方」 |
| 9 | `channel` | 5/18–20 | 德軍裝甲部隊抵達英吉利海峽 | A | 不寫濱海努瓦耶勒（日期各說不一），也不寫聖康坦（哈爾德那一行的時刻辨識不清） |
| 10 | `arras` | 5/21 | 英軍在阿拉斯反擊 | A | — |
| 11 | `halt-order` | 5/24–26 | 運河線停止前進令 | A | — |
| 12 | `channel-ports` | 5/25–26 | 布洛涅與加來陷落 | A | 助手列為 11b，獨立成一個節點 |
| 13 | `dynamo-begins` | 5/26 | 發電機行動開始 | A | — |
| 14 | `belgian-capitulation` | 5/27–28 | 比利時軍投降 | A | 停火時刻採比利時官方的 4 時，註明另有 5 時之說 |
| 15 | `lille-pocket` | 5/28–6/1 | 里爾包圍圈 | B | 助手建議的說明裡有「牽制了德軍、讓更多盟軍退入敦克爾克」，查證的原文裡沒有這句，資料沒有寫 |
| 16 | `dunkirk-falls` | 6/4 | 敦克爾克陷落，撤退結束 | A | 被俘約四萬人標為估計；總數用 Ellis 的 338,226，照原文寫「撤出」（每日數字才是「在英國上岸」） |

沒有做成節點的：影片的「比爾松大恐慌」（只有維基百科一句話，細節查不到）、佩羅訥與亞眠（併入第 9 項）、第 16 項結尾的數字（只在最後一個節點與導覽裡用 Ellis 有的幾個）。

## 獨立驗證（2026-11-28）

資料寫好後，由一位沒有前文的驗證者拿事件資料、導覽旁白與這份文件，回頭對原文全文。他打開了 70 處原文，結果與處理如下。

| 驗證者指出的 | 處理 |
| --- | --- |
| 戴高樂 17 日攻蒙科爾內只見於維基百科，卻寫在標為「已核對」的事件說明與旁白裡 | 說明與旁白改成「這幾天向蒙科爾內一帶反擊」，依據改為美國陸軍軍官學校戰役圖上的標註；番號、日期、戰車數移到「尚未確認的地方」 |
| 迪南：哈爾德只寫第 7 裝甲師與第 15 軍，沒有第 5 裝甲師與霍特 | 說明改成只寫第 7 裝甲師與第 15 軍；霍特與兩個師的編制註明出處（戰役圖、英國官方戰史引的德軍日誌） |
| 5 月 18 日「到達聖康坦」：哈爾德那一行時刻辨識不清，英國官方戰史只有命令 | 說明與旁白拿掉聖康坦 |
| 里爾守軍「牽制德軍、讓更多部隊退進敦克爾克」沒有原文依據 | 刪掉。說明改寫成英國官方戰史與哈爾德日記有的內容 |
| 阿尼：12 日的哈爾德只寫第 6 集團軍，第 16 軍與兩個裝甲師是 13 日的條目 | 說明與「尚未確認的地方」分開寫兩天的出處 |
| 法第 1 集團軍 15 日是「下午得知缺口後決定後撤」，不是「傍晚奉命」 | 照原文改 |
| 比軍 4 時停火不是全線：魯瑟拉勒到伊珀爾一段打到 6 時左右 | 照原文改 |
| 15 日簽署投降書只有網站依據 | 從說明移到「尚未確認的地方」 |
| 338,226 是「撤出」，不是「在英國上岸」 | 照原文改 |
| 旁白把哈爾德 13 日清晨「克萊斯特集群聚集在色當附近」說成 12 日傍晚 | 旁白改成「隔天清晨哈爾德記下」 |

驗證者另外發現這份文件自己的兩處錯，照原文更正如下，下面第二部分的助手報告保留原樣：

- 第二部分第 9 項說英國官方戰史第 5 章寫德軍「5 月 19 日」占領佩羅訥。原文（`ellis-5.txt:185-187`）是 18 日傍晚第 1 裝甲師的先頭占領佩羅訥，19 日是在佩羅訥以西建立橋頭堡。資料採 18 日傍晚。
- 第二部分第 7 項把「15 日晚到蒙科爾內」列為推論。原文（`ellis-4.txt:138-139`）寫明 16 日清晨前第 6 裝甲師已到利亞爾與蒙科爾內，這一點是 A。

驗證者沒辦法驗的：依據是網頁或掃描圖的內容（鹿特丹的各個鐘點、色當與迪南的渡口分工、里爾投降的日期與人數、蒙泰梅 15 日突破）。這些在資料裡都寫在「尚未確認的地方」，沒有寫進說明當成確定的事。

以下三部分是三位助手的查證報告原文（引文已由我用程式比對過），依事件編號排列。
各部分末尾有自己的「來源一覽」與「未證實的線索」；後者是助手記得但沒找到出處的東西，**不能進資料**。

---

## 第一部分：第 1 至 5 項

查證日期 2026-11-28。「影片說法」出自 `docs/research/france-events-from-video.md` 的事件清單（# 是列號）。

### 怎麼查的

- 本機全文（工作暫存區的 `src/`）：哈爾德日記 `halder.txt`（H）、Ellis 官方戰史第 3 章 `ellis-3.txt`（E3）、比利時外交部官方報告 `belgium-3.txt`／`belgium-4.txt`（BE3／BE4）、Doorman `doorman.txt`（D）。引文一律照檔案原樣抄，行號是該檔的行號。
- 哈爾德是 OCR，雜訊多（雙空格、`*`、`^`、數字被拆開）。我引的是能讀的片段；有歧義的地方在引文後說明。
- **`ellis-Supp.txt` 是 ibiblio 的「404 Page not found」頁，不是補充篇**（檔頭是網站導覽與 404 訊息）。所以 Ellis 補充篇（德軍計畫、A 集團軍群日誌）這次沒有可用。`ellis-II.txt` 有補充篇引用的德文原文片段，但只涉及戰前計畫（11 月 3 日、2 月 13 日的討論），與這五項的日期時刻無關。
- 網路：只有維基百科（英、法）當線索（B 級，並註明）。`warhistory.org` 是通俗文章，同樣只當線索。法國國防部 Chemins de mémoire 的網頁抓不到內容（回傳空白／無法連線），沒用到。維基百科頁面是用 WebFetch 讀的，它回給我的是摘要，所以維基的引文我只在「他們寫了什麼」的層次使用，不放進逐字引文欄。
- 沒有下載或保留任何書籍檔案。Frieser、Doughty、Jentz、Dunstan 等現代專書沒有取得，只在維基百科轉引時註明「據維基百科轉引」。
- 座標：Natural Earth 檔案只有大城市；其餘用 OSM Nominatim（中途被限流，錯誤 629），仍查不到的用維基百科頁面座標（B）。

### 1. 開戰：德軍入侵荷蘭、比利時、盧森堡（5 月 10 日）

**影片說法**：#1 5 月 9 日晚比利時官員示警；#2 5 月 9 日 21:00（畫面確認）德軍對荷比盧「同時發起進攻」，影片自己標了「與下一項不一致」；#3 5 月 10 日凌晨 1:30 比利時戒備；#4 約 4 點空襲；#6 5 月 10 日上午盟軍第 1 集團軍群開拔執行 D 計畫；#12 5 月 10 日 5:30 古德里安進盧森堡。

**來源說法**

- 德軍地面進攻是 **5 月 10 日清晨**，不是 9 日晚上。9 日晚上只有預警跡象：比利時邊防哨在約 22:00 聽到德境內的動靜；哈爾德 9 日 22:15 記的是一則電話暗號，沒有寫發動進攻。
- 跨過國界的時間：哈爾德記第 16 集團軍「邊境橋樑 05:35 前奪得」（OCR 把數字拆在兩行，我把 `0`／`535` 讀成 05:35，列為 B）。荷蘭 Doorman：德軍「在 5 月 10 日清晨」越過荷蘭邊境。Ellis：德軍前鋒「清晨」越過比、荷、盧東界。
- 空襲：比利時報告「4:30 起」有情報、「5 點」得知荷蘭機場被炸、布魯塞爾 5:17 警報（BE3）。Ellis 的阿拉斯總部「天亮前」被炸。維基百科英文版轉引 Sebag-Montefiore 說 01:30 全面戒備、轉引比利時外交部說「約 04:00」首批空襲；**這兩個時間不在我手上的比利時報告原文裡**（BE3 只有「約 1 點」「2 點起荷蘭電台廣播」「4.30 起」「5 點」），所以影片 #3 的 1:30 只有維基百科這一個支持，B。
- 三個集團軍群（Ellis）：B 集團軍群（博克）面向荷蘭與列日以北、28 個師含 3 個裝甲師；A 集團軍群（倫德施泰特）面向盧森堡與阿登、44 個師含 7 個裝甲師；C 集團軍群（勒布）面向馬奇諾防線、17 個師、無裝甲。影片說 A 群「43 個師」，Ellis 是 44，差一個，不採影片數字。
- 盟軍：Plan D（D 計畫，即迪爾河計畫）的執行命令 5 月 10 日清晨下達（Ellis：約 5:45 收到全面警戒，約半小時後收到執行 D 計畫的通知）；英軍「零時」13:00，第 12 槍騎兵團 13:00 越過比利時西界。迪爾河線的範圍（Ellis）：從色當沿默茲河經日韋、迪南到那慕爾，那慕爾到瓦夫爾之間是無河流屏障的讓布盧缺口，再沿迪爾河到魯汶，之後循運河到安特衛普。10 日傍晚英軍機動部隊已在瓦夫爾—魯汶的迪爾河上，普里烏騎兵軍到達瓦夫爾—那慕爾線（BE4）；第 2 集團軍的輕裝師進入比屬盧森堡，被擋回，晚間退到埃塔勒—納沙托線（BE4）。第 7 集團軍（吉羅）向荷蘭布雷達、蒂爾堡前進（BE4）。

**逐字引文**

- H 13040：`2215  Nordhausen:  Telephone  signal  'Danzig11  Nothing  dels  o-  happe*is  *`（9 日 22:15 的暗號電話，OCR 後半句破碎；這是德軍高層的確認訊號，不是開火）
- H 13066–13071（跨行）：`Sixteenth  Army  reports:  Border  bridges  were` … `captured  by  0` … `535^`（05:35 的讀法見上）
- H 13082–13084：`About  1000  Report  that  Luxembourg  RR  station  was  seized  at  08l5j` … `Group  Kleist  apparently  continues` / `advance  according  to  plan.`（盧森堡火車站 08:15 被佔；OCR `08l5`＝08:15）
- E3 48–49：`In the early morning the leading German troops had crossed the eastern frontiers of Belgium, Holland and Luxembourg.`
- D 1545–1546：`the German troops passed over the Dutch frontier on a broad front in the early morning of the 10th May.`
- D 1385–1386：`On the evening of the 9th May, headquarters had already received reports from various quarters, from which it was to be inferred that an attack on the early morning of the 10th May was highly probable.`
- BE3 22–24：`that the aggression would occur at dawn on the following day.`（9 日晚的情報）
- BE3 65–67：`From 4.30, information wsa received which left no shadow of doubt: the hour had struck.`（原文錯字 wsa 照抄）
- E3 36：`D.J.1. today. Zero hours 1300 hours.`
- E3 475–481：`the German Army Group B (Colonel-General von Bock) facing Holland and the Belgian plain north of Li` … `Army Group A (Colonel-General von Rundstedt) facing Luxembourg and the Ardennes had forty-four divisions, including seven armoured.`
- E3 148–155：`From Sedan the front follows the Meuse through Givet and Dinant to the fortress of Namur.`（行 150–151）／`known as the Gembloux gap`（152–153）
- BE4 147–150：`In the evening, mobile troops of the B.E.F. (General Gort) took up a position on the Dyle between Wavre and Louvain`

**與影片不同**

- #2「5 月 9 日 21:00 同時發起進攻」：**沒有來源支持**。來源都說進攻在 10 日清晨；9 日晚上只有預警與前進集結。影片自己標示過這處矛盾，查證結果是 #2 錯、#3–#4 的時序才對。
- #3 的 1:30 戒備：只有維基百科（轉引 Sebag-Montefiore）支持。
- #12 的 5:30 與哈爾德的 05:35 相近，量級一致；細到分鐘不能保證。

**建議寫進資料**

- 日期：1940-05-10（起迄同一天；荷蘭、比利時的戰鬥延續，不在這個節點裡）。
- 標題：「德軍入侵荷蘭、比利時與盧森堡」。
- 說明（自寫）：「5 月 10 日清晨，德軍在西線全面發動進攻。B 集團軍群攻荷蘭與比利時北部，A 集團軍群穿過盧森堡與阿登，C 集團軍群留在馬奇諾防線對面。盟軍得知後當天上午執行迪爾河計畫，法英主力隨即北上進入比利時。」
- 時刻：可寫「清晨」；不建議寫 05:35（B 級）。

**可信度：A**（日期與「清晨」）；分鐘級時刻與 1:30 戒備為 B。

**查不到的細節**：影片 #2 的 21:00 出處；#4 的「第 4 航空隊 1,375 架」與比利時空軍「377 架」（本機來源沒有，Ellis 只說比利時空軍「一半」在地面被毀）；#7 荷軍炸 236 座橋；#10–#11 的 20:30、22:00（本題沒查）；B 集團軍群 808 輛坦克等數字。

**座標**

| 地名 | 原文 | lon | lat | 來源 |
| --- | --- | --- | --- | --- |
| 盧森堡 | Luxembourg | 6.130 | 49.612 | Natural Earth |
| 馬斯特里赫特 | Maastricht | 5.677 | 50.853 | Natural Earth |
| 布魯塞爾 | Brussels | 4.331 | 50.835 | Natural Earth |
| 鹿特丹 | Rotterdam | 4.478 | 51.922 | Natural Earth |
| 安特衛普 | Antwerpen | 4.413 | 51.222 | Natural Earth |
| 那慕爾 | Namur | 4.870 | 50.470 | Natural Earth |
| 列日 | Liège | 5.580 | 50.630 | Natural Earth |
| 瓦夫爾 | Wavre | 4.610 | 50.717 | OSM Nominatim |
| 魯汶 | Leuven | 4.701 | 50.879 | OSM Nominatim |
| 阿隆 | Arlon | 5.817 | 49.683 | Natural Earth |

### 2. 埃本埃美爾要塞與艾伯特運河橋樑（5 月 10–11 日）

**影片說法**：事件清單裡**沒有這個事件**。只有兵力表（「比利時軍」列）一句「計畫在阿爾伯特運河拖延德軍」。影片未提，照樣查證。

**來源說法**

- 10 日清晨，滑翔機部隊降在維爾德韋澤爾（Veldwezelt）、弗羅恩霍芬（Vroenhoven）、布里德亨（Briedgen）三座橋後方，從背後奪橋；同時有滑翔機在天黑中降在埃本埃美爾要塞（Fort Eben-Emael）頂上，用炸藥癱瘓火砲，傘兵隨後增援（BE4）。Ellis 同意：空降部隊「幾乎在守軍察覺戰鬥開始之前」就奪橋並癱瘓要塞；比軍奪回並炸毀了布里德亨橋，其餘（維爾德韋澤爾、弗羅恩霍芬）留在德軍手中。
- 哈爾德 10 日 07:00 的第一批報告：馬斯特里赫特兩側的 Lanaken（OCR `I anaeken`）與 Kanne 橋被炸毀；維爾德韋澤爾與弗羅恩霍芬橋「情況尚不確定」。同日 18:00：「默茲河（運河）在埃本埃美爾以南被渡過」，20:00：第 269 師已渡過默茲河與運河。
- 要塞何時陷落：BE4 把它放在 11 日，說第 7 步兵師「苦戰 36 小時後撤退，要塞陷落」，沒給鐘點。維基百科英文版（引 Witzig 的 *History of the Second World War* 文章）給 **11 日 12:30 投降**；這是唯一給鐘點的，且是參戰德軍軍官的文章，但我只透過維基百科看到，B。注意 BE4 的「36 小時」若從 10 日清晨起算是 11 日傍晚，與 12:30 有出入；BE4 說的是師撤退與要塞陷落連在一起，不一定指同一刻。
- 橋名對不上：BE4 與 Ellis 寫 Briedgen；哈爾德與維基百科寫 Kanne，且維基百科說 Kanne 橋在被奪前就被比軍炸毀。Briedgen（比利時語 Briegden）與 Kanne 是否同一座橋，**我手上的來源都沒有明說**，不要寫成確定。
- 維基百科英文版給了各橋降落時刻（弗羅恩霍芬 05:15、維爾德韋澤爾 05:20、Kanne 05:28，計畫是 05:30 前）；全是維基百科，B。

**逐字引文**

- BE4 93–95：`Troops transported by gliders were landed behind the bridges of Vroenhoven, Veldwezelt, and Briedgen`
- BE4 100–101：`The glider troops, reinforced by parachutists, surprised the detachments guarding the bridges and captured them from the rear.`
- BE4 104–105：`A few gliders, taking advantage of the dark, landed on the roof of the fort.`
- BE4 205–206：`After resisting desperately for thirty-six hours, the 7th Infantry Division withdrew. The fort of Eben-Emael fell.`
- E3 311–317：`loss of the bridges at Briedgen, Veldwezelt and Vroenhoven` … `although the Belgians won back and destroyed the bridge at Briedgen, the others remained firmly in German hands.`（跨行節錄）
- H 13050–13053：`Bridges  at  I anaeken` / `and  Canne  (north  and  south  of  Maastricht)  destro^red*.  Status` / `of  "bridges  at  Veldwezelt  and  Vroenhoven  still  uncertain.`
- H 13108：`Meuse  reported  crossed  south  of` / `Eben-Smael*`（18:00；OCR 把 Emael 拼成 Smael）
- H 13142：`crossed  Meuse  and  Canal  south  of . Eben-Emael^`（20:00 的報告，指第 269 師）

**與影片不同**：影片沒有這個事件，無可比。

**建議寫進資料**

- 日期：1940-05-10 至 1940-05-11。
- 標題：「空降突擊埃本埃美爾要塞與艾伯特運河橋」。
- 說明（自寫）：「5 月 10 日清晨，德軍滑翔機部隊降在比利時艾伯特運河上的三座橋與埃本埃美爾要塞頂部，奪下兩座完好的橋並癱瘓要塞的火砲。比軍反擊奪回並炸毀了第三座橋，但運河防線已被打開，11 日要塞投降。」
- 「11 日要塞投降」可寫；不建議寫 12:30。

**可信度：A**（10 日突擊與橋的結果，BE4、E3、H 三個獨立來源）；要塞投降鐘點 B；Briedgen＝Kanne 與否：不確定。

**查不到的細節**：要塞投降的確切時間（官方報告沒給）；駐軍與傷亡數；各橋被奪的時刻（官方報告只有「清晨」）；Briedgen 與 Kanne 是不是同一座。

**座標**

| 地名 | 原文 | lon | lat | 來源 |
| --- | --- | --- | --- | --- |
| 埃本埃美爾要塞 | Fort Eben-Emael | 5.673 | 50.797 | OSM Nominatim（要塞旁的告示牌節點，約數） |
| 維爾德韋澤爾 | Veldwezelt | 5.632 | 50.866 | OSM Nominatim |
| 弗羅恩霍芬 | Vroenhoven | 5.637 | 50.828 | OSM Nominatim |
| 坎訥（Kanne，疑即 Briedgen 橋所在） | Kanne | 5.674 | 50.814 | 維基百科頁面座標（B） |
| 馬斯特里赫特 | Maastricht | 5.677 | 50.853 | Natural Earth |

### 3. 阿尼（Hannut）坦克戰與讓布盧缺口（5 月 12–15 日）

**影片說法**：#23 5 月 12–14 日阿尼戰役；德軍第 6 集團軍的第 16 軍為矛頭（2 個裝甲師）、第 4 步兵軍北翼、第 27 步兵軍南翼；對手法國第 1 集團軍（2 個輕機械化師、7 個步兵師）；雙方坦克與裝甲車共 1,500 輛、「人類戰爭史上最大的裝甲對抗」；德軍的佯攻。#24 法第 1 集團軍後來被打崩撤退；甘末林令第 7 集團軍的第 1 輕機械化師撤出蒂爾堡南下。

**來源說法**

- 德軍：哈爾德 13 日記：「第 16 軍（第 3、第 4 裝甲師、第 35 步兵師、第 30 摩托化師）在第 4 軍以南」。**與影片對得上的只有「第 16 軍、兩個裝甲師」**；影片寫的「第 16 裝甲軍」是 XVI Armeekorps（霍普納），這裡的 Corps 是哈爾德的寫法。影片說的「第 4 步兵軍北翼、第 27 步兵軍南翼」本機沒有查到（哈爾德 13 日有第 4 軍、第 11 軍、第 9 軍，沒有第 27 軍）。
- 日期：哈爾德 5 月 12 日條：賴歇瑙（第 6 集團軍）與法國坦克在阿尼附近交火，打算「明天」攻讓布盧。Ellis：法國騎兵軍（在第 1 集團軍前方、讓布盧缺口一帶）「被迫逐步後退」到第 1 集團軍步兵的主陣地，主陣地一處曾被突破、被反擊擊退；14 日下午英軍與全線接觸。BE4：普里烏騎兵軍 10 日到達瓦夫爾—那慕爾線；12 日第 1 集團軍到達瓦夫爾—讓布盧—那慕爾線。
- 讓布盧缺口：Ellis 說 15 日下午得知法第 1 集團軍當面有一個「5,000 碼」缺口，法軍司令決定把第 1 集團軍撤到沙特萊—奧蒂尼線，英軍 I 軍右翼跟著後撤，瓦夫爾段在 15/16 日夜撤出。哈爾德 14 日：前哨「現在退回主線」；15 日晨：「沒有看到敵軍撤離迪爾—那慕爾線」，16 日夜：敵「在瓦夫爾和以南讓出陣地」。維基百科英文版：阿尼 12–14 日、讓布盧 14–15 日（B）。
- 法軍部隊番號有分歧（**C**）：哈爾德 12 日寫對手是「第 1 機械化師（First Mcz. Div.）」；但哈爾德 13 日 13:30 又寫「第 1 機械化師在圖爾恩豪特以南」（即北邊、荷蘭方向），可見他 12 日的辨認可能有誤。維基百科英文版寫阿尼的法軍是騎兵軍的第 2、第 3 輕機械化師（B）；影片 #24 說第 1 輕機械化師在蒂爾堡一帶，與哈爾德 13 日的位置一致。我建議採第 2、第 3 DLM（維基）並註明哈爾德當時的記錄不同。
- 影片的「1,500 輛」與「最大的裝甲對抗」：本機來源沒有。維基百科英文版給法軍約 600 輛、德軍約 618 輛（有的說 674），總數約 1,200，與影片不同（B）；Ellis 與哈爾德完全沒給坦克數。
- 「佯攻」：哈爾德 13 日估計：「我們現在發動攻勢，除了為霍普納（Hoeppner）爭取地面外沒有收穫」，且「強得足以擋住任何敵軍進攻」，即德軍重心不在這裡；但「這是一場佯攻」這個定性是影片與後人的詮釋，哈爾德日記沒有寫「佯攻」。

**逐字引文**

- H 13424–13425：`d)  Reichenau  has  clashed  with  French  tanks  (First  Mcz,  Div.)` / `near  Hannut;  intends  driving  on  Gembloux  tomorrow.`
- H 13566–13568：`Thirty-first  Div.  joins  drive  of  IV  Corps  on  Tirlemont;  XVI` / `Corps  (Third  Amid.  Div.,  Fourth  Amid.  Div.,  35th  Inf,  Div.  and` / `30th  not.  Di'v.)`（`Amid.` 是 Armd. 的 OCR 錯誤；13 日 13:30 的命令）
- H 13561：`1330  Paulus  reports:  First  French  Mcz,  Div.  south  of  Turnhout.`
- H 13648–13650：`Outposts  of  advance,  elements  were` / `holding  Turnhout  Canal  and  Ghe el' .  Line  until  this  morning;  as` / `a  result  of  gains  by  Third  and  Fourth  Armd*  Divs,  they  are  now`（14 日條）
- E3 542–546：`Meanwhile the French Cavalry Corps, out in front of the French First Army astride the Gembloux gap, were heavily engaged and gradually forced back, fighting hard, till the main position held by the infantry was reached.`
- E3 166–169：`the Gembloux gap held a front of approximately twenty-five miles with eight infantry divisions and two light armoured divisions of the Cavalry Corps operating out in front.`
- E3 806–811：`the French Commander decided to withdraw the First Army to a line between Ch` … `telet and Ottignies`（OCR 把 â 變成 �）
- BE4 251–253：`The First French Army, covered in the direction of Tirlemont-Huy by a cavalry corps, reached its dispositions on the Wavre-Gembloux-Namur front.`

**與影片不同**

- 第 1 集團軍的編制：影片「2 輕機械化師＋7 步兵師」，Ellis「8 個步兵師＋騎兵軍 2 個輕機械化師」。差一個步兵師。
- 「1,500 輛」：找不到出處；維基百科給的總數較小。
- #24 的「第 1 集團軍被打崩」：Ellis 說的是 15 日因默茲河突破與缺口被迫後撤；不是被阿尼的坦克擊潰。影片的因果說法本機來源不支持。
- 影片的 12–14 日：哈爾德與維基一致，12 日起；官方戰史沒給區間。

**建議寫進資料**

- 日期：1940-05-12 至 1940-05-14（阿尼）；另可加 1940-05-14 至 1940-05-15（讓布盧缺口），15 日傍晚法第 1 集團軍後撤。
- 標題：「阿尼坦克戰」；「讓布盧缺口之戰」。
- 說明（自寫）：「德軍第 6 集團軍的兩個裝甲師在阿尼一帶與掩護法第 1 集團軍的騎兵軍交戰，法軍邊打邊退，爭取到第 1 集團軍就位的時間。14 至 15 日戰鬥移到讓布盧缺口，15 日傍晚法軍在默茲河戰線崩潰的壓力下開始後撤。」不要寫「最大的坦克戰」。

**可信度：B**（12 日交火、第 16 軍兩個裝甲師是 A 級，哈爾德直接支持；法軍番號、結束日期、坦克數是 B 或 C）。

**查不到的細節**：阿尼戰的確切起迄與各日戰況（官方戰史幾乎沒寫）；雙方損失；法軍具體番號（C，見上）；影片的 1,500 輛；第 27 步兵軍的存在。

**座標**

| 地名 | 原文 | lon | lat | 來源 |
| --- | --- | --- | --- | --- |
| 阿尼 | Hannut | 5.083 | 50.667 | 維基百科頁面座標（B） |
| 讓布盧 | Gembloux | 4.683 | 50.567 | 維基百科頁面座標（B） |
| 佩爾韋（缺口西緣） | Perwez | 4.817 | 50.617 | 維基百科頁面座標（B） |
| 瓦夫爾 | Wavre | 4.610 | 50.717 | OSM Nominatim |
| 那慕爾 | Namur | 4.870 | 50.470 | Natural Earth |

### 4. 色當（Sedan）渡過默茲河（5 月 13–14 日）

**影片說法**：#28 第 1、第 10 裝甲師抵默茲河北岸，古德里安攻下色當城；#31 河寬約 40 米、105 座混凝土掩體；#32–#35 5 月 13 日凌晨三個師到齊，三個渡口：第 10 裝甲師瓦德林科特、第 2 裝甲師棟什里、第 1 裝甲師戈利耶（主攻）；#36 德軍 141 門炮、法軍 174 門；#38 5 月 13 日 8:00 轟炸開始；#39 16:00 法軍後備軍出發；#40–#41 當晚第 1 裝甲師的大德意志團等先渡河，只過來兩個團加一個工兵營；#42 法軍原計畫夜間反擊但援軍遲到；#43 19:00 比爾松大恐慌；#44 20:00、#45 22:20；#46 14 日 1:00 浮橋、1:20–7:30 坦克未過河、7:30 第 1 裝甲師 248 輛過橋；#47–#54 14 日空襲與比爾松山脊戰；#30 法第 2 集團軍（亨茨格）、第 55 步兵師、第 71 步兵師。

**來源說法**

- **日期 5 月 13 日（A）。** 哈爾德 13 日晨：「克萊斯特集群在色當附近擠成一團，打算在 16:00 進攻」；晚間：「第 16 軍（OCR，依上下文指古德里安的第 19 軍）已越到默茲河西岸，色當南北」，稍後「第 2 裝甲師也報告已推過默茲河」。Ellis：德軍「5 月 12/13 日夜」抵達默茲河，用橡皮艇的步兵夜裡建立小橋頭堡，但第一次載甲渡河被守軍擊退；於是下令**隔天下午**全面進攻，**由空中而不是砲兵做預備轟炸**，轟炸對守軍、砲兵陣地與指揮部「完全有效」。BE4：德軍 13 日下午 5 點拿下色當，打開缺口。
- **Ellis 與其他來源的時序有出入（C）：** Ellis 一處說 12/13 日夜橡皮艇步兵已在色當與迪南建立橋頭堡（E3 333–336），另一處又說全面進攻在「隔天下午」（E3 444–447）。哈爾德 13 日晨說 16:00 才進攻，BE4 說 17:00 色當被攻佔，維基百科英文版說空襲 08:00–16:00、步兵在空襲後渡河。我建議採「13 日午後渡河，夜間擴大」，12/13 日夜的小規模接觸 Ellis 單獨主張。
- **渡口與部隊（B，只有維基百科英文版）：** 第 1 裝甲師（師長 Kirchner）在戈利耶／弗洛瓦（Floing）一帶，配大德意志步兵團與突擊工兵，13 日 20:00 前拿下 247 高地、22:40 最後一座碉堡投降、14 日 01:00 浮橋完成、第一批坦克 07:20 過河；第 10 裝甲師在瓦德林科特，後續部隊（第 86 步兵團第 1 營）21:00 前過河；第 2 裝甲師在棟什里，左翼 20:00 滲透、22:20 起才有規律擺渡。**哈爾德與 Ellis 都沒給三個渡口的名稱與各師的分工**，所以這一整組只有維基百科（轉引 Frieser 等）。影片的分工（第 1＝戈利耶、第 10＝瓦德林科特、第 2＝棟什里）與維基一致。
- 法軍：第 2 集團軍（亨茨格）。Ellis：第 2 集團軍在隆維—色當之間約 40 英里正面、5 個步兵師，前方有 2 個騎兵師與 1 個騎兵旅；承擔主要攻擊的是兩個 B 類師，「幾乎沒有正規軍官」。守色當的第 55 步兵師與第 71 步兵師、第 10 軍（軍長 Grandsard），本機來源沒有師番號，只有維基百科（B）。
- **比爾松（Bulson）大恐慌（B，僅維基百科）：** 維基百科說 13 日約 19:00 一份法軍炮兵觀察員的報告被誤傳；影片的細節（德軍坦克逼近的錯誤報告、第 10 軍炮兵指揮官龐塞萊特上校下令撤砲、數日後自殺）**查不到**。我讀了維基百科色當頁的比爾松段，沒有龐塞萊特或自殺；另外網路搜尋也沒有找到任何來源提到這個人。
- 14 日橋頭堡：哈爾德 14 日記：「突破的楔子已在默茲河對岸取得一小塊橋頭堡」、法第 9 集團軍「很弱」、第 2 集團軍「顯然頂不住我們的猛攻」。維基百科英文版：14 日 01:20–07:30 坦克延遲約 7 小時、15:00–16:00 盟軍轟炸機攻擊、英軍損失慘重（B）。
- 影片的 8:00 起轟炸：維基百科英文版同意「08:00–16:00，八小時」（影片 #38 自己標了 5 小時與 8 小時不一致，8 小時與維基一致）；哈爾德與 Ellis 沒給鐘點。

**逐字引文**

- H 13517–13518：`Group` / `Kleist  bunched  together  near  Sedan,  intends  attacking  at  I6QQ,`（OCR `I6QQ`＝16:00）
- H 13635–13638：`XV  Corps  ,  has  secured  lodgement` / `on  west  bank  of  river  near  Yvoir  and  Givet>  XXXXI  Corps  has  crossed` / `Meuse  near  Montheme  |  XVI  Corps  has  passed  to  west  bank  north  and` / `south  of  Sedan,`（13635 行首另有 OCR 雜訊 `A his,`）（13 日晚。`XVI` 在原稿應是 XIX，OCR 或原文誤；這是我的判斷，不是來源明說）
- H 13640–13641：`Later  in  the  evening  Second  Armd,  Div,  also  reports  to  have  pushed` / `across  Meuse,`
- H 13654–13655：`French  Ninth  Army,  opposing  our  breakthrough  wedge  which  now  has` / `gained  a  small  bridgehead  across  Meuse,  is  weak,`（14 日）
- E3 440–447：`Vigorous action brought them to the Meuse on the night of the 12th/13th. Infantry using rubber dinghies to cross the river established small bridgeheads in the night, but the first attempt to get armour across was frustrated by the defenders. A full attack was therefore ordered for the following afternoon, the preliminary bombardment being undertaken not by artillery but from the air.`
- E3 199–202：`The Second Army holding about forty miles had five infantry divisions between Longwy and Sedan with two cavalry divisions and a cavalry brigade in front`
- BE4 329–337：`An enemy attack supported by artillery and a very powerful air force on the Second Army front seized Sedan at 5 p.m. and made a breach in which a formidable mass of armoured divisions concentrated.`（中間隔著頁碼行）

**與影片不同**

- 影片 #32「13 日凌晨三個師全抵色當附近」：維基百科說第 10 裝甲師「13 日清晨」就位，第 2 裝甲師到得晚；影片 #28 自己也說第 2 裝甲師還堵在森林裡。哈爾德 12 日記（H 13345–13346）：`Tenth  Amid.  Div,  ,  contrary  to  orders` / `by  Group  Kleist,  has  swerved  northward`，第 10 裝甲師違令轉向北、擠在第 1、第 2 裝甲師後面，所以它「13 日凌晨已就位」不是影片說得那麼確定。
- 影片「5 小時 Ju-87 300 架次、其他轟炸機 8 小時 3,940 架次」、「德軍 141 門炮、法軍 174 門」、「105 座碉堡」、「默茲河寬 40 米」：本機來源沒有，維基百科頁面我讀的範圍也沒有。
- 影片 #46 的「1:00 浮橋、7:30 才過橋」與維基百科的 01:00／07:20、延遲 01:20–07:30 一致，但那是 14 日，且只有維基。
- Ellis 說「12/13 日夜已有橋頭堡」與影片及維基「13 日午後才渡河」不一致，見上。

**建議寫進資料**

- 日期：1940-05-13（渡河）至 1940-05-14（橋頭堡擴大、坦克過河）。建議分兩個節點：「色當：空襲與渡河」（5 月 13 日）、「色當：橋頭堡守住並擴大」（5 月 14 日）。
- 說明（自寫，13 日）：「5 月 13 日，古德里安的第 19 裝甲軍在色當一帶抵達默茲河。德軍以大規模空襲代替砲兵轟炸，午後步兵搭橡皮艇強渡，法第 2 集團軍裡缺乏經驗的 B 類師頂不住，傍晚德軍在南岸站穩，並打開一個缺口。」
- 說明（自寫，14 日）：「14 日清晨起浮橋架好，裝甲部隊陸續過河，法軍的反擊來得太慢也太散，德軍的橋頭堡由此站穩，盟軍空襲損失慘重。」
- 不要寫的：比爾松恐慌的細節、火炮與架次數字（查不到）。

**可信度：A**（13 日午後強渡、空中轟炸、法軍抵擋不住：哈爾德、Ellis、BE4 三個獨立來源）；**三個渡口與各師分工、各時刻（20:00／22:20／01:00／07:20）B**（僅維基百科）；比爾松恐慌 B；龐塞萊特自殺：查不到。

**查不到的細節**：三個渡口的官方名稱（本機沒有）；各團渡河的開始時刻；第 55、第 71 步兵師的番號與軍長在官方戰史的對應；比爾松恐慌的細節；影片的各項數字；14 日英軍轟炸的架數與損失（只有影片與維基）。

**座標**

| 地名 | 原文 | lon | lat | 來源 |
| --- | --- | --- | --- | --- |
| 色當 | Sedan | 4.939 | 49.703 | 維基百科頁面座標（B） |
| 瓦德林科特 | Wadelincourt | 4.940 | 49.686 | OSM Nominatim |
| 棟什里 | Donchery | 4.875 | 49.697 | 維基百科頁面座標（B） |
| 弗洛瓦（戈利耶橋頭堡一帶） | Floing | 4.931 | 49.723 | OSM Nominatim |
| 戈利耶（色當的區） | Gaulier | 查不到 | 查不到 | Nominatim 被限流；請用色當座標 |
| 比爾松 | Bulson | 4.917 | 49.628 | 維基百科頁面座標（B） |

### 5. 迪南（Dinant）／霍（Houx）渡過默茲河（5 月 12–13 日）

**影片說法**：#29 迪南是第三個渡河點，距蒙泰梅 50 公里，由霍特第 15 裝甲軍（第 5、第 7 裝甲師，隸屬克魯格第 4 集團軍；第 7 師師長隆美爾）渡河；#56 兩個裝甲師「同時從烏鎮（原文待查）渡河」，法第 1 後備裝甲師阻擊慘敗；#61 5 月 15 日起隆美爾日夜兼程，16 日到博蒙；#30 法第 9 集團軍（科拉普）守那慕爾—沙勒維爾。

**來源說法**

- **日期（B 到 C）：** 哈爾德 12 日傍晚：第 7 裝甲師已到迪南；13 日晨：「第 7 …（OCR：Seventh Army）已在迪南附近渡過，橋被炸毀」，同一段說伊沃爾（Yvoir）的渡河報告未獲證實；13 日晚：第 15 軍已在伊沃爾與日韋（Givet）一帶取得西岸據點。**哈爾德這一行的「Seventh Army」，從上下文判斷指第 7 裝甲師，但原文沒這樣寫，這是我的推測。**BE4：13 日 7 點，德軍在霍（Houx）攻擊法第 9 集團軍，滲入伊沃爾到日韋之間的默茲河谷（當時只有前衛部隊在位）。Ellis：德軍在 12/13 日夜用橡皮艇於多處渡河，13 日在色當與迪南形成小橋頭堡。
- **地點與師的分工有出入（C）：** 
  - 法文維基百科（轉引 Jean-Yves Mary、Frieser 等）：12 日迪南橋被比軍炸毀（16:00 後）、第 7 裝甲師當晚到東岸；霍的鐵路橋 12 日 14:45 被炸、16:30 德軍到達；13 日 03:30 起在 Bouvignes 渡河；**第 7 裝甲師負責迪南、Leffe、Bouvignes，第 5 裝甲師在霍**；法軍是第 9 集團軍的第 2 軍（5e DIM）與第 11 軍（18e DI），另有第 1、第 4 輕騎兵師。（B）
  - 英文的 warhistory.org 通俗文章：「13 日第一批渡過默茲河的德軍不是在色當而是在霍」，且是隆美爾的第 7 裝甲師夜間沿一條舊堰過河，13 日清晨已有人在對岸，霍是兩個法軍師的交界。（B，通俗文章）
  - **兩者矛盾**：霍究竟是第 5 還是第 7 裝甲師先過河？BE4 的 07:00 與法文維基的 03:30 也有時間差。官方戰史沒有分工，我不能裁決。**建議只寫「13 日清晨起，第 15 裝甲軍的第 5、第 7 裝甲師在迪南與霍一帶渡過默茲河」，不指定哪個師在哪個渡口**，這與影片 #29 的寫法一致（影片 #56 說兩個師都從烏鎮渡河，這點不採）。
- 法軍：BE4 與 Ellis 都說是第 9 集團軍（科拉普）。Ellis：該集團軍正面 50 多英里、7 個步兵師、2 個輕騎兵師與 1 個斯帕希旅在前；「連前導部隊都剛到位，德軍就到了河邊」；左翼接連變更部署、聯絡不良。第 9 集團軍的「第 1 後備裝甲師」與影片 #56 的阻擊：本機沒有；法文維基只在地圖說明提到 1re DCR 反擊霍特橋頭堡（B），細節查不到。
- 15–16 日：哈爾德 16 日 22:00：「（德軍）前鋒已到法比邊界的博蒙—伊爾松（Beaumont–Hirson；OCR `Hirscn`）一帶」，文字寫的是「AGp. B」（原文如此，B 集團軍群，可能是 OCR 或原稿之誤，因為這一帶是第 4 集團軍／霍特的地帶，這是我的推測）。這支持影片 #61「16 日到博蒙」，但沒有點名第 7 裝甲師與隆美爾（B）。隆美爾「24 小時推進 50 公里」「俘 1 萬、陣亡 36」等數字：本機沒有。

**逐字引文**

- H 13403–13404：`Charleville*  Seventh  Armd,  Div,  reached  Dinant;  Bioul  on  west` / `side  of  Meuse,  western  bridge  in  Godinne  reported  in  our  -' hands.`（12 日 19:04 前後；Bioul 與 Godinne 在迪南以北、那慕爾以南，這句 OCR 破碎，只引能讀的）
- H 13512–13513：`Report  of  crossing  at  Yvoir,  south  of  Namur,  has  not  been  confirmed#` / `On  the  other  hand,  Seventh  Army  has  got  across  near  Dinant.  Bridge`（13 日晨；`#` 是 OCR 的 `.`；`Seventh  Army` 的解讀見上）
- H 13635–13637：`XV  Corps  ,  has  secured  lodgement` / `on  west  bank  of  river  near  Yvoir  and  Givet>`（13 日晚）
- BE4 325–328：`Alarming news came from the French front. At seven o'clock the Germans had attacked the Ninth French Army at Houx--where only the advanced troops were in position--and infiltrated into the valley of the Meuse from Yvoir`
- E3 333–336：`advanced German troops crossed the Meuse in rubber dinghies at a number of points and by the 13th of May they had formed small bridgeheads on the western bank near Sedan and Dinant.`
- E3 202–206（第 9 集團軍）：`the Ninth Army held a front of over fifty miles with seven infantry divisions, two light cavalry divisions composed largely of horsed units with a few light tanks, and a brigade of Spahis out in front.`（跨行節錄）
- H 14001–14003：`giving  way  at  Wavre  and  to  the  south,  toward  Brussels,  Spearheads` / `of '  AGp.  B  have  reached  Franc o-Belgian  frontier  near  Beaumont  -` / `Hirscn;`（16 日 22:00）

**與影片不同**

- #56「兩個師都從烏鎮渡河」：法文維基把兩師分在迪南／Bouvignes 與霍，但 warhistory 說第 7 師在霍。三說各異，不採影片的「兩個師同一個渡口」。
- 日期上影片沒講日期，來源給 12 日傍晚到達、13 日渡河。
- 影片 #30「那慕爾—沙勒維爾」：Ellis 說第 9 集團軍沿默茲河守那慕爾到梅濟耶爾（BE4 寫 Namur to Mézières）；影片寫沙勒維爾，兩地相鄰，差異不大。

**建議寫進資料**

- 日期：1940-05-12（德軍到達迪南東岸，傍晚）至 1940-05-13（渡河）；節點日期建議用 1940-05-13。
- 標題：「迪南：霍特的裝甲軍渡過默茲河」。
- 說明（自寫）：「5 月 12 日傍晚，德軍第 15 裝甲軍的先頭到達迪南東岸。13 日清晨起，第 5、第 7 裝甲師在迪南與霍一帶強渡默茲河，當面是剛剛就位、尚未組織好的法第 9 集團軍，德軍很快建立橋頭堡。」

**可信度：C**（日期 5 月 13 日可信，A/B：哈爾德、BE4、Ellis 都有；渡口與兩個師的分工來源分歧；渡河的鐘點 BE4 是 07:00、法文維基是 03:30，兩說不同）。

**查不到的細節**：兩個師各從哪個渡口過河、各自的時刻；第 1 後備裝甲師的阻擊與損失；隆美爾在 15–16 日推進的里程與戰果數字（影片 #61、#70）；霍的法軍師番號在官方戰史的確認。

**座標**

| 地名 | 原文 | lon | lat | 來源 |
| --- | --- | --- | --- | --- |
| 迪南 | Dinant | 4.917 | 50.267 | 維基百科頁面座標（B） |
| 布維訥 | Bouvignes-sur-Meuse | 4.900 | 50.267 | 維基百科頁面座標（B） |
| 昂埃 | Anhée | 4.878 | 50.310 | OSM Nominatim |
| 日韋 | Givet | 4.825 | 50.139 | 維基百科頁面座標（B） |
| 霍（Houx，伊沃爾轄區，迪南以北約 4 公里，據 warhistory） | Houx | 查不到 | 查不到 | Nominatim 限流；維基百科「Houx」頁是法國同名村，不能用；請用迪南座標加上北偏 |
| 萊夫（Leffe，迪南北區） | Leffe | 查不到 | 查不到 | 同上，視為迪南 |
| 那慕爾 | Namur | 4.870 | 50.470 | Natural Earth |
| 博蒙 | Beaumont | 未查 | 未查 | 範圍外附近（法比邊界），未查座標 |

### 來源一覽

| 代號 | 完整書目 | 性質 | 網址 |
| --- | --- | --- | --- |
| H | Franz Halder, *The Halder War Diary*（美軍英譯 OCR 本，1940-05-10 起） | 一手史料（德國陸軍總參謀長日記） | https://archive.org/details/HalderWarJournal |
| E3 | L. F. Ellis, *The War in France and Flanders 1939–1940*, HMSO 1953, ch. III「Advance into Belgium」 | 官方戰史（內含 Lyet 等法方二手引文） | https://ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/UK-NWE-Flanders-3.html |
| BE3、BE4 | Belgian Ministry of Foreign Affairs, *Belgium: The Official Account of What Happened 1939–1940*, 1941, ch. III、IV | 官方報告 | https://www.ibiblio.org/hyperwar/UN/Belgium/Belgium_1939-40/Belgium-3.html（及 -4） |
| D | P. L. G. Doorman, *Military Operations in the Netherlands from 10th–17th May, 1940*, 1944 | 荷蘭參謀軍官的記述 | https://www.ibiblio.org/hyperwar/UN/Netherlands/Ops-1940/index.html |
| W-Eben | 維基百科「Battle of Fort Ében-Émael」（引 Witzig, *History of the Second World War* no. 4；Dunstan） | 維基百科，僅當線索（B） | https://en.wikipedia.org/wiki/Battle_of_Fort_Eben-Emael |
| W-Hannut | 維基百科「Battle of Hannut」「Battle of Gembloux (1940)」（引 Frieser、Gunsburg 1992 等） | 維基百科（B） | https://en.wikipedia.org/wiki/Battle_of_Hannut |
| W-Sedan | 維基百科「Battle of Sedan (1940)」（引 Frieser 等） | 維基百科（B） | https://en.wikipedia.org/wiki/Battle_of_Sedan_(1940) |
| W-Dinant | 法文維基百科「Bataille de Dinant (1940)」（引 Jean-Yves Mary, *Le Corridor des Panzers*, 2009 等） | 維基百科（B） | https://fr.wikipedia.org/wiki/Bataille_de_Dinant_(1940) |
| WH | 「Sedan – 13 May: The Germans Cross the Meuse」，warhistory.org，MSW，2015-11-26 | 通俗文章（B） | https://warhistory.org/article/sedan-13-may-the-germans-cross-the-meuse |
| NE | Natural Earth 10m populated places | 地名資料 | `tools/.cache/ne_10m_populated_places_simple.geojson` |
| OSM | OpenStreetMap Nominatim | 地名資料 | https://nominatim.openstreetmap.org |

### 未證實的線索（我記得但沒找到出處，不能進資料）

- 德軍 5 月 10 日進攻的鐘點是 05:35（我記得這是 Fall Gelb 的 X 時）。本機只有哈爾德「邊境橋樑 05:35 前奪得」的斷裂 OCR，沒有明說「進攻時間定為 05:35」。
- 埃本埃美爾突擊隊的名稱（Sturmabteilung Koch、花崗岩／鋼／混凝土／鐵四個分隊）、人數（約 77 人）、指揮官（Witzig、Koch）：我記得，但本機來源沒有；只有維基百科轉述。
- 色當三個渡口實際上各自對應的團、渡河橡皮艇的時刻、古德里安 13 日在 Floing 附近的位置：我記得 Frieser 有寫，但沒有取得。
- 隆美爾第 7 裝甲師 13 日在 Bouvignes 與霍兩處渡河，師長親自到河邊，是我的記憶，與上面的法文維基大致一致，但沒有官方來源。
- 色當守軍的炮兵數字（影片 174 門）與德軍 141 門：我記得是 Frieser 的統計，未取得。
- 比爾松恐慌的主角「龐塞萊特上校」：影片的字幕辨識本來就標「原文待查」，我的記憶裡也沒有確定的拼法；不要進資料。
- 法軍第 1 輕機械化師在 5 月 12 日從荷蘭蒂爾堡南調的時刻（影片 #24、#26：13:35 命令）：本機只有哈爾德 13 日 13:30 提到它在圖爾恩豪特以南，沒有查到調動令。

### 補充：給後續的人看的三個陷阱

1. 哈爾德 5 月 13 日的「XVI Corps has passed to west bank north and south of Sedan」，字面是第 16 軍，但這是 OCR 或原文誤植，指的是古德里安的第 19 軍；而第 16 軍（霍普納）在阿尼一帶（哈爾德 13 日 13:30）。兩個軍的代號在 OCR 裡很容易混。
2. Ellis 說 5 月 12/13 日夜德軍已在色當與迪南用橡皮艇渡河，和其他來源的「13 日午後」有出入；用 Ellis 要加註。
3. 比利時官方報告的「Briedgen」、哈爾德的「Canne」、維基百科的「Kanne」是否同一座橋，沒有來源明說。

---

## 第二部分：第 6 至 10 項

**狀態：查證助手初稿，待主對話抽查。** 影片說法一律標「影片說」，影片文字取自 `docs/research/france-events-from-video.md` 的事件清單（# 是列號）。

### 怎麼查的

- 本機全文：`halder.txt`（哈爾德日記，空格已正規化後引用）、`ellis-N.txt`、`doorman.txt`、`belgium-4.txt`。引文後面的「檔案:行號」是起始行，引文有些會跨一兩行。
- 上網：只開了 waroverholland.nl（作者自己的網站，用 curl 取得頁面全文後逐字比對）、維基百科（只當線索）、Anne Frank House 時間線、warhistory.org（雜誌型網站，轉載專書節錄，書名未見）、theatrum-belli.com（法國國防時事網站）。沒有下載任何書籍檔案。
- 引文已用腳本逐一在本機檔案或抓回的網頁文字中比對（空白正規化後），結果見文末「驗證」。
- 座標：Natural Earth 有的用 Natural Earth；其餘 Nominatim 查到的用 OSM；Nominatim 後來連續被限流，剩下的取維基百科條目的座標（逐項標明）。

---

### 6. 鹿特丹遭轟炸與荷蘭投降（5 月 12–15 日）

#### 影片說（#27，30:14）
格林堡（Grebbeberg）之戰荷軍不敵、格林堡陷落；荷軍不再反擊傘兵，德第 9 裝甲師很快抵達鹿特丹；荷蘭政府指示各級將領可在適當時機投降。影片沒有給日期，也沒有提到轟炸、簽字地點與澤蘭。

#### 來源說的
**格雷伯山（Grebbeberg）失守**：荷軍參謀軍官的記述（Doorman）說 5 月 12 日傍晚德軍從 Rhenen 附近突破山谷陣地，5 月 13 日清晨荷軍反擊失敗，當晚 21 時起全面後撤到「荷蘭堡壘」東面防線。waroverholland.nl 同意 13 日的反擊與撤退，並把 13 日稱為 Grebbe 防線（stopline）決定性失守的日子。因此「失守日」要寫成 12 日晚突破、13 日撤退，不是單一日。

- "Therefore, when night fell the attackers had succeeded in penetrating as far as the last defence line, and the chief resistance in this section had been practically broken through." — doorman.txt:2370–2372（上下文是 5 月 12 日）
- "The fact that the Valley position had been broken through over a narrow front near Rhenen on the evening of the 12th May" — doorman.txt:2482
- "When day broke on the 13th May the attack was started" — doorman.txt:2507
- "The Valley troops began their retreat at 9 p.m." — doorman.txt:2529
- "The four hours battle over the possession of the stopline had gained the Germans a decisive victory over the Dutch." — waroverholland.nl/13-may/part-ii-the-grebbeline

**鹿特丹轟炸**：5 月 14 日。英國官方戰史與荷軍記述都記為 14 日；時刻只有 waroverholland.nl 給（13:20 炸彈開始落下），維基百科「鹿特丹閃擊」條目補充 10:30 左右德軍施密特將軍發出最後通牒，且取消轟炸的電報在 12:42 才被第 2 航空隊確認收到、約在炸彈落下前 40 分鐘。

- "Rotterdam was accordingly bombed till most of the business heart of the city lay in ruins." — ellis-3.txt:838
- "the ruthless bombing of Rotterdam on May the 14th" — ellis-3.txt:1228
- "threat was carried into effect by an attack of at least fifty bombing aircraft" — doorman.txt:2703
- "Rotterdam, which was this afternoon bombed by the German air force, has suffered the wretched fate of total war." — doorman.txt:3691（溫克爾曼 5 月 14 日晚間廣播，附錄 III）
- "at 1320 hours the bombs started falling" — waroverholland.nl/14-may/rotterdam
- "At roughly 10:30 on 14 May, General Rudolf Schmidt issued an ultimatum" — en.wikipedia.org/wiki/Rotterdam_Blitz（僅維基百科）

**投降**：14 日下午荷軍總司令溫克爾曼（Winkelman）決定投降（澤蘭除外）。waroverholland.nl 給的時刻：16:50 下令各部放下武器，19:00 停火（澤蘭除外）；荷軍記述只說 14 日下午放下武器、當晚廣播。正式投降書 5 月 15 日 10:00 在鹿特丹東南的 Rijsoord 一所小學簽署（waroverholland.nl、Anne Frank House、維基百科三者一致；沒有一手史料全文）。哈爾德 5 月 15 日記「荷蘭戰事已停（澤蘭省除外）」。

- "General Winkelman, fully conscious of his responsibility, decided on the latter course (except as regards the troops in Zeeland)." — doorman.txt:2722
- "On the afternoon of the 14th May the Dutch forces, their hearts filled with despair and rage, laid down their arms." — doorman.txt:2739
- "Fighting in Holland has ceased (except in Zeeland province)," — halder.txt:13781（5 月 15 日）
- "ordered his senior commanders at 1650 hours to lay down their arms and destroy their weapons" — waroverholland.nl/14-may/part-iii-capitulation
- "At 1900 hrs all hostilities were ceased, except in the province Zeeland." — 同上
- "At 1000 hours the official capitulation of the Dutch forces in The Netherlands was signed and countersigned." — waroverholland.nl/14-may/the-capitulation-ceremony-15-may
- "The proceedings would take place in a small school along the main road (causeway) in the village." — 同上（頁面內文指村名為 Rijsoord）
- "In a school building south of Rotterdam, General Winkelman signed the capitulation agreement on 15 May." — annefrank.org/en/timeline/25/…

**澤蘭（Zeeland）不在投降範圍**：荷軍記述兩處明講，戰史說澤蘭仍在荷軍手中、之後繼續戰鬥到 5 月 16–17 日左右（記述只寫 15、16 日德軍相繼突破各陣地，沒有給最終日）。

- "(apart from Zeeland, which was still intact in Dutch hands)" — doorman.txt:2652–2653
- "On the 15th and 16th May the enemy successively penetrated the positions on the Zanddijk" — doorman.txt:2829

**鹿特丹的戰況與影片的「第 9 裝甲師很快抵達鹿特丹」**：荷軍記述說 5 月 13、14 日德軍只推進到鹿特丹的默茲河（Nieuwe Maas）南岸，沒能渡到北岸；哈爾德 14 日用的是「capture of Rotterdam」。影片這句沒有日期，細節（第 9 裝甲師）本檔沒有查。

- "the enemy had succeeded in advancing in this section to the south bank of the Meuse at Rotterdam" — doorman.txt:2666–2667
- "following our 'capture of Rotterdam," — halder.txt:13665

#### 與影片不同之處
1. 影片沒有講轟炸，也沒有說明荷蘭「投降」發生在轟炸當天；來源顯示投降決定與轟炸同在 5 月 14 日。
2. 影片說「荷蘭政府指示各級將領可在適當時機投降」：本檔找不到這句。荷軍記述寫的是政府決定遷往英國、把指揮權完全交給溫克爾曼（doorman.txt:2639–2640）。查不到「指示可投降」這項指令。
3. 影片說「荷蘭大勢已去」沒日期；來源的格林堡失守是 12–13 日，不是 14 日之後。
4. 影片完全沒提澤蘭仍在抵抗。

#### 建議寫進資料
- 日期：**1940-05-14 至 05-15**
- 標題：鹿特丹遭轟炸，荷蘭投降
- 說明（自己寫）：5 月 14 日下午德軍轟炸機轟炸鹿特丹市中心，荷軍總司令溫克爾曼當天決定停止抵抗，傍晚停火。5 月 15 日上午在鹿特丹東南的 Rijsoord 簽署投降書，只有澤蘭省不在投降範圍內，仍有荷、法軍在當地繼續作戰。
- 可信度：**轟炸與投降決定在 5 月 14 日、澤蘭除外：A**（Ellis、Doorman、Halder）；**13:20 轟炸時刻、16:50/19:00、5 月 15 日 10:00 在 Rijsoord 簽字：B**（只有 waroverholland.nl 與維基百科／Anne Frank House，沒有一手史料全文）；**格林堡 12 日突破、13 日撤退：A**（Doorman）。

#### 座標表
| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 鹿特丹 | Rotterdam | 4.478 | 51.922 | Natural Earth |
| 格雷伯山（Grebbeberg） | Grebbeberg | 5.600 | 51.954 | 維基百科條目座標（Nominatim 失敗） |
| 倫恩（Rhenen） | Rhenen | 5.556 | 51.981 | OSM Nominatim |
| 賴斯瓦德（Rijsoord，簽字地） | Rijsoord | 4.594 | 51.852 | OSM Nominatim |
| 弗利辛恩（Vlissingen，澤蘭） | Vlissingen | 3.415 | 51.494 | OSM Nominatim |
| 米德爾堡（Middelburg，澤蘭） | Middelburg | 3.610 | 51.502 | Natural Earth |
| 烏得勒支 | Utrecht | 5.120 | 52.100 | Natural Earth |

#### 查不到的細節
- 5 月 14 日 13:20 是荷蘭時間還是德國時間：頁面沒寫（見「未證實的線索」）。
- 投降書簽署人逐一姓名與德方代表：waroverholland.nl 只列出出席者，我沒有逐字核對。
- 澤蘭戰鬥結束的確切日期：Doorman 只說 15、16 日各防線被突破；最終日未查。
- 影片說的「第 9 裝甲師抵達鹿特丹」的日期：未查。

---

### 7. 蒙泰梅（Monthermé）突破與法第 9 集團軍瓦解（5 月 13–15 日）

#### 影片說（#29、#60）
#29：蒙泰梅在色當西北 30 公里，由萊因哈特第 41 裝甲軍（第 6、第 8 裝甲師）渡河。#60：5 月 15 日第 6、第 8 裝甲師在蒙泰梅成功渡河，擊敗兩個法國要塞步兵師，兩師當天被「全殲」。

#### 來源說的
**渡河日期**：5 月 13 日德軍第 41 軍在蒙泰梅渡過默茲河，但只有很小的橋頭堡（warhistory.org 轉載的專書節錄：約 1.5 公里）；5 月 15 日清晨第 6 裝甲師突破法軍碉堡線（同網站）。哈爾德 13 日傍晚的總結記第 41 軍已在蒙泰梅附近渡河。

- "XXXXI Corps has crossed Meuse near Montheme" — halder.txt:13636（5 月 13 日傍晚；Montheme 是 Monthermé 的 OCR）
- "At the end of 13 May, the Germans had crossed the river but only succeeded in establishing a tiny bridgehead." — warhistory.org/2015/11/26/sedan-13-may-the-germans-cross-the-meuse/（僅雜誌型網站，書名未見，B）
- "one of barely 1.5 km at Monthermé" — 同上
- "the 6th Panzer Division broke through the French bunker line at Montherme" — warhistory.org/article/sickle-cut-through-france-iii（同上，B）
- "Success near Charleville gaining in width and depth." — halder.txt:13814（5 月 15 日晨）
- "The enemy defense position on the Meuse can now be considered definitely breached" — halder.txt:13815（5 月 15 日晨）

**第 6 裝甲師到蒙科爾內**：英國官方戰史引 A 集團軍群戰爭日誌：5 月 16 日清晨，得知第 6 裝甲師「已到」利亞爾（Liart）與蒙科爾內，倫德施泰特下令限制前進線。Ellis 沒有寫「5 月 15 日晚」；從「16 日清晨得知已到」可推 15 日晚到，但這是推論，不是來源明文。

- "troops of the 6th Armoured Division had by then reached Liart and Montcornet" — ellis-4.txt:138–139
- "Rundstedt ordered that the Sambre and the Oise should not be passed without his authorisation" — ellis-4.txt:177–179（約）

**法第 9 集團軍崩潰與換帥**：英國戰史說 5 月 15 日清晨比洛特（Billotte）向甘末林報告「第 9 集團軍處境危急，整個正面被推回」，並建議由吉羅（Giraud）接手。比利時官方報告說吉羅「剛接任」就在 16 日於拉卡佩勒（La Capelle）被俘；維基百科吉羅條目說甘末林 15 日下令以吉羅取代科拉普（Corap），吉羅當天下午接任，19 日在 Wassigny 被俘。換帥日期（15 日）兩方不矛盾；被俘日期兩份來源不同（16 日 vs 19 日，C 級），資料若要寫被俘就不要寫日期。

- "the Ninth Army is in a critical situation: all its front is pushed back" — ellis-4.txt:98
- "General Giraud was the man best fitted to 'revive this failing army'" — ellis-4.txt:99–100
- "the French Ninth Army broke up in disorder. General Giraud, who had just been given the Command, was captured on the 16th at La Capelle." — belgium-4.txt:353–356（約）
- "On 15 May, Gamelin ordered General André Corap to be replaced in command of the Ninth Army with Giraud, who assumed command that afternoon." — en.wikipedia.org/wiki/Henri_Giraud（僅維基百科）
- "He was surrounded by the Germans and taken prisoner at Wassigny on 19 May" — 同上

#### 與影片不同之處
1. 影片說 5 月 15 日是渡河日：來源是 13 日渡河（小橋頭堡）、15 日清晨才突破；「成功渡河」的日期要分開寫。
2. 影片說第 6、第 8 裝甲師「擊敗」兩個法國要塞步兵師、「5 月 15 日當天被全殲」：本檔找不到來源。法軍兵力與「全殲」都查不到（Ellis 只有「整個正面被推回」）。
3. 影片說「第 19 裝甲軍西側已無威脅」是解讀，本檔未查。
4. 影片完全沒提第 9 集團軍換帥；來源是 5 月 15 日。

#### 建議寫進資料
- 日期：**1940-05-13 至 05-15**
- 標題：蒙泰梅突破，法第 9 集團軍瓦解
- 說明（自己寫）：5 月 13 日萊因哈特的第 41 裝甲軍在蒙泰梅渡過默茲河，起初只守住很小的橋頭堡。5 月 15 日第 6 裝甲師突破法軍碉堡線，法第 9 集團軍崩潰，當天法軍統帥部決定以吉羅取代科拉普。
- 可信度：**渡河 13 日：A**（哈爾德）；**15 日突破與 15 日換帥：B**（突破來自 warhistory.org；換帥 Ellis 只寫「建議」，換人日期來自維基百科）；**5 月 15 日晚到蒙科爾內：B**（只是由 Ellis 16 日清晨的敘述推論）。整項建議：**B**。

#### 座標表
| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 蒙泰梅 | Monthermé | 4.739 | 49.884 | OSM Nominatim |
| 利亞爾 | Liart | 4.340 | 49.769 | OSM Nominatim |
| 蒙科爾內 | Montcornet | 4.018 | 49.696 | OSM Nominatim（與維基百科條目一致） |
| 拉卡佩勒 | La Capelle | — | — | 未查 |

#### 查不到的細節
- 第 6、第 8 裝甲師在蒙泰梅各自的渡河時刻與傷亡：查不到。
- 對手是哪兩個法軍師：影片說「兩個要塞步兵師」，本機全文沒有；搜尋結果摘要提到法第 102 要塞師，但沒開頁面核對（見「未證實的線索」）。
- 第 8 裝甲師是否在蒙泰梅渡河：warhistory.org 兩篇都沒有明講，查不到。

---

### 8. 第一次停止前進令與蒙科爾內反擊（5 月 16–19 日）

#### 影片說（#66–#69、#73、#76）
#66：5 月 16 日戴高樂的第 4 後備裝甲師從南面向蒙科爾內進軍，帶 90 輛戰車。#67：克萊斯特 5 月 16 日下午下令古德里安不得越過蒙科爾內，古德里安 5 月 17 日凌晨才接到令。#68：戴高樂在蒙科爾內反擊，被第 10 裝甲師與空軍瓦解。#69：5 月 17 日克萊斯特與古德里安爭吵，古德里安以辭職威脅，克萊斯特允許「強力偵察」；影片稱這是希特勒的第一個停止令。#73：第一次停止令從 5 月 16 日持續到 18 日，OKH 主張繼續前進、希特勒與 OKW 希望放慢。#76：戴高樂補充到 155 輛，對蒙科爾內發動第二次進攻，被 Ju-87 擊退，損失 80 輛。

#### 來源說的
**停止令是誰下的**：英國官方戰史（引 A 集團軍群戰爭日誌）顯示，第一次「停」其實是倫德施泰特的決定：5 月 15 日日誌提到可能要把摩托化部隊暫停在瓦茲河（Oise）；5 月 16 日清晨倫德施泰特電話下令只有前鋒部隊可越過貝蒙—伊爾松—蒙科爾內—吉尼庫爾一線；陸軍總司令布勞希奇當天到司令部，同意倫德施泰特的決定；5 月 17 日希特勒到倫德施泰特司令部，說決定性的是先穩住埃納河（Aisne）南翼，必要時寧可延後向西推進。同一天（17 日）倫德施泰特下令克萊斯特 18 日派強力先頭部隊前往康布雷—聖康坦一帶。

- "If the spearheads of the attack are temporarily halted it will be possible to effect a certain stiffening of the threatened flank within twenty-four hours." — ellis-4.txt:173–175（A 集團軍群戰爭日誌，5 月 16 日條）
- "Rundstedt ordered that the Sambre and the Oise should not be passed without his authorisation" — ellis-4.txt:177–179（約）
- "All measures taken must be based on this even if it involves temporary delay of the advance to the west." — ellis-4.txt:256–258（約，轉引希特勒 5 月 17 日在 A 集團軍群司令部的話，Ellis 引號內為戰爭日誌）
- "he ordered Kleist to push forward 'strong advanced units' next day (the 18th) to the zone Cambrai–St Quentin" — ellis-4.txt:245–247

**補充篇（ellis-Supp.txt，已用更正後的全文重新 grep）**：關鍵字 halt、Rundstedt、Oise、Guderian、16th/17th/18th May 搜過。補充篇談的是**之後的**停止令（5 月 23 日倫德施泰特「靠攏運河線」、24 日希特勒會見倫德施泰特後的停止、25 日繼續），沒有 5 月 16–18 日的記載；唯一和 16 日有關的是註腳 16 引「哈爾德日記 5 月 16 日」（ellis-Supp.txt:1043–1044，只有出處，沒有內文）。因此「5 月 16–18 日第一次停止令」的官方戰史依據仍只有 ellis-4.txt（引 A 集團軍群戰爭日誌），補充篇沒有新增。也提醒：影片 #73 所說的「3 次停止令」，補充篇對應的是 23–26 日那一次，不是第一次。

- "the 'halt and close up' order which Rundstedt had given eighteen hours" — ellis-Supp.txt:737（指 5 月 23 日倫德施泰特的命令，非第一次）

**哈爾德日記（重點）**：
- 5 月 17 日 11:30 哈爾德與 A 集團軍群參謀長談話：「不要在瓦茲河停下」。
- 5 月 17 日（當天結尾）他寫希特勒非常緊張，怕自己的成功，所以想拉住韁繩，藉口是左翼（原文如此）。
- 5 月 18 日他寫希特勒「莫名其妙」一直擔心南翼，大吼大叫說整個戰役就要毀了，並因此在元首大本營與陸軍總司令和他爭論（約 10:00）。

- "No halt on Oise. Push ahead" — halder.txt:14107–14108（5 月 17 日 11:30）
- "The Fuehrer is terribly nervous. Frightened by his own success, he is afraid to take any chance" — halder.txt:14212–14213（5 月 17 日）
- "Puts forward the excuse that it is all because of his concern for the left flank" — halder.txt:14214–14215（同日；原文如此，OCR 無誤，與 18 日的「南翼」措辭不同）
- "The Fuehrer unaccountably keeps worrying about the south flank. He rages and screams that" — halder.txt:14256–14257（5 月 18 日）
- "are leading up to a defeat" — halder.txt:14259（同段；中間有 OCR 雜訊，「we are on the best way to ruin the whole campaign and that」夾在雜訊中，不逐字引）

**古德里安被解職又復職**：本機全文（哈爾德、Ellis）沒有。搜尋結果摘要說 5 月 17 日克萊斯特令停、古德里安請辭，List 前來恢復其指揮並允許「強力偵察」，但這些是搜尋結果摘要，我沒有開啟來源頁面，所以只列在「未證實的線索」，不算查證。

**戴高樂的蒙科爾內反擊**：5 月 17 日。維基百科《蒙科爾內戰役》條目寫 17 日 4:14 第 4 裝甲師一部向蒙科爾內推進、下午 6 時前後德機介入後撤；法國國防部的 Chemins de mémoire 頁面我沒能取得內文（機器取得空白頁）。theatrum-belli.com 稱這是一次「裝甲部隊的偵察攻勢」而不是大反攻。第二次：維基百科寫 5 月 19 日再度進攻，被德軍斯圖卡與炮兵重創；「155 輛損失 80 輛」出自維基百科《阿拉斯戰役（1940）》條目一句話，影片的數字與它完全相同。「克雷西（Crécy-sur-Serre）」只在搜尋結果摘要出現，我開過的頁面都沒有，所以不能確認。

- "On 17 May, at 4:14 a.m., elements of the 4e DCr advanced on Montcornet." — en.wikipedia.org/wiki/Battle_of_Montcornet（僅維基百科）
- "De Gaulle attacked again on 19 May and his forces were once again devastated by German Stukas and artillery." — 同上
- "attacked again and was repulsed with the loss of 80 of 155 of its vehicles" — en.wikipedia.org/wiki/Battle_of_Arras_(1940)（僅維基百科）
- "n’est en fait qu’une simple reconnaissance d’éléments blindés" — theatrum-belli.com/17-mai-1940-le-colonel-de-gaulle-attaque/（部落格性質的國防時事網站，B）

#### 與影片不同之處
1. 影片把第一次停止令說成「希特勒的」且「克萊斯特 5 月 16 日下午下令」：Ellis 引的 A 集團軍群戰爭日誌顯示，是倫德施泰特在 16 日清晨以電話下令，布勞希奇同日同意；希特勒是 17 日才出現，且 Ellis 說他「沒有給新指示」。（C 級：影片與官方戰史不同。）
2. 影片說停止令「5 月 16 日到 18 日」：Ellis 說 17 日倫德施泰特已下令 18 日向康布雷—聖康坦推進；哈爾德 17 日 11:30 仍在要求不要停。所以「16–17 日」較貼近來源。
3. 影片說 OKH 與前線指揮官主張前進、OKW 與希特勒要慢：哈爾德日記支持 OKH（哈爾德）主張前進、希特勒憂慮南翼；但「OKW」這點本檔沒有找到。
4. 影片說古德里安 5 月 17 日接令與辭職威脅：本機找不到；只有搜尋摘要。
5. 影片說戴高樂出擊時「90 輛戰車」：維基百科條目寫約 85 或 90 輛；來源彼此不一，且都是維基百科。

#### 建議寫進資料
- 日期：**1940-05-16 至 05-19**（若要拆成兩個節點：5 月 16–17 日「倫德施泰特下令暫停」與 5 月 17 日「蒙科爾內反擊」）
- 標題：德軍第一次停止前進，戴高樂反擊蒙科爾內
- 說明（自己寫）：5 月 15–16 日 A 集團軍群擔心露出的南翼，倫德施泰特下令前鋒暫停，布勞希奇同意；哈爾德日記則記下希特勒對南翼的焦慮，與陸軍總部想繼續衝的看法不同。5 月 17 日戴高樂的第 4 後備裝甲師攻向蒙科爾內，是一次沒能阻止德軍的有限反擊，19 日再度進攻又被空軍擊退。
- 可信度：**倫德施泰特 16 日暫停、希特勒 17–18 日擔心南翼（哈爾德原文）：A**；**戴高樂 5 月 17 日在蒙科爾內攻擊：B**（維基百科＋國防時事網站，沒有一手史料）；**19 日第二次進攻：B**（僅維基百科）；**古德里安辭職又復職：查不到（未列入）**；**克雷西 19 日：查不到**。

#### 座標表
| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 蒙科爾內 | Montcornet | 4.018 | 49.696 | OSM Nominatim |
| 克雷西叙塞爾 | Crécy-sur-Serre | 3.622 | 49.698 | OSM Nominatim |
| 拉昂 | Laon | 3.621 | 49.564 | 維基百科條目座標 |
| 聖康坦 | Saint-Quentin | 3.286 | 49.849 | 維基百科條目座標 |
| 康布雷 | Cambrai | 3.235 | 50.176 | OSM Nominatim |

#### 查不到的細節
- 古德里安被解職與復職的日期、經過：本機全文沒有，網頁未開啟來源。
- 戴高樂 17 日參戰坦克數、損失：維基百科有數字但彼此不一致，沒有一手史料；影片的「90 輛」與維基百科的「約 90」一致，但單一來源不能升級。
- 第二次進攻的地點「克雷西」：沒開過的頁面支持。
- Chemins de mémoire 頁面（法國國防部官方）取不到內文，應由人到瀏覽器開啟核對：`https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/seconde-guerre-mondiale/operations-militaires/1939-1940-5`。

---

### 9. 德軍裝甲部隊抵達英吉利海峽（5 月 18–20 日）

#### 影片說（#75、#79）
#75：5 月 18 日古德里安抵達佩羅訥；5 月 19 日第 19 裝甲軍在索姆河擊潰英軍兩個預備步兵師，之後攻占亞眠。#79：5 月 20 日第 2 裝甲師前鋒抵達濱海努瓦耶勒，看到索姆河口與海峽。影片稱亞眠、阿布維爾由第 2 裝甲師到達。

#### 來源說的
**5 月 18 日（康布雷、聖康坦、佩羅訥）**：哈爾德 18 日的中午報告記「康布雷已到 11:30」，聖康坦的時間 OCR 破碎，不確定；同一天他的命令要先頭部隊占領 Ham 與 Péronne。Ellis 第 4 章在 5 月 18/19 日之交的敘述裡說，前導部隊「當天」接近康布雷、到達佩羅訥，但這一章該段沒有明講哪一天；第 5 章又說德軍 5 月 19 日到達北運河（Canal du Nord）並占領佩羅訥。所以佩羅訥是 18 日晚或 19 日（C 級，來源本身不一致）。

- "Cambrai reached 1130" — halder.txt:14278（5 月 18 日）
- "Advance, elements are to take. Ham and Peronne." — halder.txt:14295（5 月 18 日，OCR 標點如此）
- "Leading elements had that day approached Cambrai and reached Peronne" — ellis-4.txt:516（比洛特對戈特的敘述，約 5 月 18/19 日之交）
- "On the 19th the Germans reached the Canal du Nord in force." — ellis-5.txt:195
- "when the Germans reached the Canal du Nord and took" — ellis-5.txt:523–524（接著是佩羅訥，檔案內該字為亂碼 `P�ronne`）

**5 月 20 日（亞眠、阿布維爾）**：英國戰史：5 月 20 日（星期一）第 1 裝甲師攻取亞眠（不是第 2 裝甲師）、第 2 裝甲師直奔阿布維爾，當晚占領。哈爾德 20 日中午記空軍報告裝甲與摩托化部隊已到聖波勒與亞眠（OCR 把亞眠拼成「Aniens」）。A 集團軍群戰爭日誌 20 日最後一條：「現在我們已到達阿布維爾的海岸……第一階段已達成。」

- "the tanks went on to take Amiens" — ellis-5.txt:305（上下文是第 1 裝甲師）
- "The German 2nd Armoured Division went straight to Abbeville." — ellis-5.txt:293–294
- "The enemy occupied the town that night." — ellis-5.txt:298
- "Amiens and Abbeville—with Montreuil thrown in for good measure." — ellis-5.txt:312–313
- "Now that we have reached the coast at Abbeville the first stage of the offensive has been achieved" — ellis-5.txt:552–553（A 集團軍群戰爭日誌，5 月 20 日最後一條）
- "Air Force reports that our armd. and mot. forces" — halder.txt:14479（5 月 20 日中午，接著是「have reached St. Pol and Amiens」，OCR 有斷字）
- "the 2nd Panzer Division advanced 56 mi (90 km) to Abbeville on the English Channel" — en.wikipedia.org/wiki/Battle_of_Abbeville（僅維基百科；同頁說 20:30 占領阿布維爾）

**濱海努瓦耶勒（Noyelles-sur-Mer）**：維基百科《阿布維爾戰役》條目寫：5 月 21 日凌晨 2:00 第 2 步兵團第 3 營到達努瓦耶勒以西海岸；搜尋結果摘要說維基百科努瓦耶勒條目寫成 5 月 20 日 02:00（我沒開啟該頁）。Ellis 與哈爾德都沒有努瓦耶勒。所以「5 月 20 日到努瓦耶勒」影片說法只能算 C：來源彼此不一、都是維基百科。官方戰史說 5 月 20 日已「到海岸（阿布維爾）」，這是 A。

- "the III Battalion, Rifle Regiment 2 reached the coast, west of Noyelles-sur-Mer" — en.wikipedia.org/wiki/Battle_of_Abbeville（僅維基百科；同句前面是「at 2:00 a.m. on 21 May」）

**英軍預備師**：Ellis 說被打垮的是第 12、第 23 師（二線地方部隊），日期是 5 月 20 日，不是 19 日。

- "The 12th and 23rd Divisions, as divisions, had practically ceased to exist." — ellis-5.txt:321–322

#### 與影片不同之處
1. 影片說「5 月 19 日第 19 裝甲軍擊潰英軍兩個預備師並攻占亞眠」：Ellis 是 5 月 20 日，亞眠由第 1 裝甲師攻占。（日期與部隊都要改。）
2. 影片說（影片稱）亞眠、阿布維爾由第 2 裝甲師到達：只有阿布維爾是第 2 裝甲師（Ellis）；亞眠是第 1 裝甲師（Ellis）。
3. 影片說 5 月 20 日到濱海努瓦耶勒：Ellis 與哈爾德不見該地名；維基百科寫 21 日凌晨 2:00。官方戰史說 20 日（日誌）到海岸是在「阿布維爾」。
4. 影片說 5 月 18 日到佩羅訥：Ellis 本身前後不同（18/19 日之交 vs 19 日）。

#### 建議寫進資料
- 日期：**1940-05-18 至 05-20**
- 標題：德軍裝甲部隊抵達英吉利海峽
- 說明（自己寫）：德軍裝甲師 5 月 18 日起推進到康布雷、佩羅訥一帶，5 月 20 日第 1 裝甲師攻取亞眠，第 2 裝甲師當晚占領阿布維爾，抵達索姆河口與海峽海岸，把英、法、比的北面軍隊與南方切開。
- 可信度：**5 月 20 日到達海岸（阿布維爾）、第 2 裝甲師、第 1 裝甲師取亞眠：A**（Ellis 與 A 集團軍群戰爭日誌）；**5 月 18 日康布雷：A**（哈爾德）；**佩羅訥 18 日或 19 日：C**；**濱海努瓦耶勒的日期：B（僅維基百科，且 20 日 vs 21 日不一）**；**聖康坦 18 日：查不到**（哈爾德該處 OCR 破碎）。

#### 座標表
| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 亞眠 | Amiens | 2.300 | 49.900 | Natural Earth |
| 阿布維爾 | Abbeville | 1.836 | 50.106 | 維基百科條目座標 |
| 濱海努瓦耶勒 | Noyelles-sur-Mer | 1.710 | 50.184 | 維基百科條目座標 |
| 聖康坦 | Saint-Quentin | 3.286 | 49.849 | 維基百科條目座標 |
| 佩羅訥 | Péronne | 2.933 | 49.929 | 維基百科條目座標 |
| 康布雷 | Cambrai | 3.235 | 50.176 | OSM Nominatim |
| 杜朗斯 | Doullens | 2.341 | 50.157 | OSM Nominatim |

#### 查不到的細節
- 聖康坦 5 月 18 日的占領時刻：哈爾德該處 OCR 為「C^OO」，不可讀。
- 到達努瓦耶勒的是哪個團、確切時刻：只有維基百科，兩條目互相矛盾（我只開了其中一條）。
- 5 月 19 日當天古德里安部隊的位置：Ellis 只寫「第 1 裝甲師在佩羅訥以西開始架橋、第 2 裝甲師到 Combles」，沒給 19 日傍晚的位置；影片 #75「擊潰英軍兩個師」找不到 19 日的來源。

---

### 10. 阿拉斯（Arras）反擊（5 月 21–22 日）

#### 影片說（#82–#83）
5 月 21 日富蘭克林（Franklyn）少將從北面反擊阿拉斯，法第 3 輕機械化師在側翼掩護；富蘭克林有 2 個師加 1 個裝甲旅，只投入部分兵力與 74 輛坦克，沒有明確目標；一度得手後隆美爾調來反坦克炮擊退；英法損失坦克超過 60 輛、德軍損失 12 輛；英法放棄阿拉斯。5 月 22 日法軍從南部發動小規模攻勢，遭空襲撤退。#83：隆美爾報告遭百餘輛坦克攻擊，克魯格、倫德施泰特、克萊斯特認為威脅嚴重，OKW 由緊張變成恐慌。

#### 來源說的
**部隊與規模**：英國官方戰史說，Frankforce 的任務最初只是「支援阿拉斯守軍、封鎖阿拉斯以南道路」；常說的「第 1 陸軍坦克旅加兩個步兵師」實際投入的是：第 50 師的第 151 旅（三個營中一個營留作支援）與第 1 陸軍坦克旅，攻擊的步兵實際上是兩個營；坦克共 74 輛（58 輛 Mark I 加 16 輛 Mark II，大多機械狀況不佳）。維基百科同樣寫 74 輛（58 輛 Matilda I），Frankforce 約 15,000 人。

- "to 'support the garrison in Arras and to block the roads south of Arras" — ellis-6.txt:24
- "The attacking infantry on May the 21st were thus not two divisions but two battalions." — ellis-6.txt:144–145
- "Fifty-eight Mark I and sixteen Mark II tanks were all it could muster that day" — ellis-6.txt:149

**法軍的角色（21 日）**：Ellis 說法國騎兵軍司令普里歐（Prioux）答應派「一個機械化騎兵師的一部分」在英軍外翼行動，「這個合作承諾在時候到時兌現了」。Ellis 沒有寫「第 3 輕機械化師」這個番號（本機全文 grep 找不到）；維基百科《阿拉斯戰役（1940）》寫是第 3 輕機械化師（3e DLM）的 SOMUA S35，且協調很差，一度與英軍反坦克炮互相誤擊。

- "he would arrange for part of a mechanised cavalry division to operate on the outer flank of the British force" — ellis-6.txt:72–74
- "This promise of French cooperation was duly honoured when the time came." — ellis-6.txt:74–75
- "An advance by the 3e DLM, to screen the right flank of the British force" — en.wikipedia.org/wiki/Battle_of_Arras_(1940)（僅維基百科）

**對手與結果**：Ellis 說遇上德第 7 裝甲師（第 25 裝甲團）、第 7 步兵團（原文 "7th Infantry Regiment"）以及黨衛軍骷髏師；第 6 步兵團（第 7 裝甲師的右翼）也參與。Ellis 評價：就其一般目的有相當程度成功，直接目標因兵力太弱失敗。第 7 裝甲師戰爭日誌自承當天損失 9 輛中型坦克與數輛輕型，378 人傷亡失蹤。隆美爾認為是「數百輛敵坦克」。Ellis：這次反擊還打亂德軍計畫，倫德施泰特決定先處理阿拉斯再往加萊與布洛涅。阿拉斯後來撤離（Ellis 第 8 章，約 23 日後）。

- "the German 7th Infantry Regiment and troops of their S.S. 'T' (Totenkopf) Division" — ellis-6.txt:252–253
- "In its general purpose the action had a considerable measure of success." — ellis-6.txt:477
- "nine medium and several light tanks; and in personnel, 378 killed, wounded and missing" — ellis-6.txt:493–494
- "very heavy battle against hundreds of enemy tanks and following infantry" — ellis-6.txt:530–531
- "Our counter-attack on the 21st upset German plans still further and delayed the enemy's advance northwards." — ellis-8.txt:599
- "the evacuation of the Arras salient is not open to criticism" — ellis-8.txt:612–613（約）

**5 月 22 日法軍在康布雷方向**：Ellis 只說法軍通知 Franklyn 他們「在 22 日以前」無法對康布雷發動攻擊；沒寫 22 日的結果。維基百科寫 22 日的法軍攻擊（第 10 集團軍，以一個步兵團與兩個殘缺坦克營為主）打到康布雷邊緣被空軍擊退（僅維基百科）。

- "they could not launch their attack towards Cambrai before the 22nd" — ellis-6.txt:78–80
- "The main French attack on Cambrai took place on 22 May" — en.wikipedia.org/wiki/Battle_of_Arras_(1940)（僅維基百科）

**哈爾德 21 日**：日記只說 21 日早上傳來第 4 集團軍北翼承受重大壓力。

- "serious pressure on north flank of Fourth Army" — halder.txt:14561–14562

#### 與影片不同之處
1. 影片說「2 個師加 1 個裝甲旅」：Ellis 專門更正這是常見誤解，實際攻擊步兵只有兩個營。（A 級修正。）
2. 影片說 74 輛坦克：與 Ellis 一致（58 + 16）；影片「只投入部分兵力」一致。
3. 影片說「英法損失坦克超過 60 輛、德軍損失 12 輛」：Ellis 只有德軍 9 輛中型加數輛輕型；英軍損失在 Ellis 沒找到具體數；維基百科寫 Frankforce 88 輛中損失 60 輛，與 74 輛基數不同。「12 輛」查不到。
4. 影片說法第 3 輕機械化師在側翼掩護：Ellis 只說「一個機械化騎兵師的一部分」，番號只有維基百科。
5. 影片說「英法放棄阿拉斯」：與 Ellis 一致，但日期是之後（23 日起），不是 21 日同一天。
6. 影片的 #83（克魯格、倫德施泰特、克萊斯特的反應）：Ellis 只證實倫德施泰特於 22 日決定先清除阿拉斯，沒有查到「OKW 恐慌」字句，也沒有克魯格的記載。

#### 建議寫進資料
- 日期：**1940-05-21**（22 日的法軍行動可併入說明，不另立節點）
- 標題：英軍在阿拉斯反擊
- 說明（自己寫）：5 月 21 日英軍第 1 陸軍坦克旅（約 74 輛坦克）與第 50 師兩個步兵營，在法軍一部騎兵協同下由阿拉斯向南攻擊，一度前進數公里，打亂德軍進度，但兵力太小，傍晚撤回。德第 7 裝甲師與黨衛軍骷髏師被迫停下處理，倫德施泰特因此先清除阿拉斯，才轉向海峽港口。
- 可信度：**兵力、坦克數、日期、結果與德方反應：A**（Ellis）；**第 3 輕機械化師番號、22 日法軍康布雷攻擊：B**（僅維基百科）；**「損失 60 輛 vs 12 輛」：查不到**，不放。

#### 座標表
| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 阿拉斯 | Arras | 2.783 | 50.283 | Natural Earth |
| 博蘭（Beaurains） | Beaurains | 2.789 | 50.264 | 維基百科條目座標 |
| 貝爾訥維爾 | Berneville | 2.671 | 50.266 | OSM Nominatim |
| 康布雷 | Cambrai | 3.235 | 50.176 | OSM Nominatim |
| 杜朗斯 | Doullens | 2.341 | 50.157 | OSM Nominatim |
| 瓦利（Wailly）、阿尼（Agny）、瓦爾呂（Warlus） | Wailly、Agny、Warlus | — | — | 未查（Nominatim 中途被限流） |

#### 查不到的細節
- 英軍當天確切的坦克損失數：Ellis 只說「重大損失」。
- 5 月 22 日法軍攻擊的結果：只有維基百科。
- 克魯格建議停止前進的原文：沒有一手來源；只有維基百科轉述 Frieser 的書。

---

### 來源一覽

| 代號 | 完整書目／網址 | 性質 | 網址 |
| --- | --- | --- | --- |
| HALDER | Franz Halder, *The Halder War Diary*／哈爾德日記，美軍英譯本，OCR | 一手史料 | https://archive.org/details/HalderWarJournal |
| ELLIS | L. F. Ellis, *The War in France and Flanders 1939–1940*（1953），第 3–8 章 | 官方戰史 | https://ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/UK-NWE-Flanders-N.html |
| DOORMAN | P. L. G. Doorman, *Military Operations in the Netherlands from 10th–17th May, 1940*（1944） | 當事國軍方記述 | https://www.ibiblio.org/hyperwar/UN/Netherlands/Ops-1940/index.html |
| BELGIUM | 比利時外交部，*Belgium: The Official Account of What Happened 1939–1940*（1941），第 4 章 | 官方報告 | https://www.ibiblio.org/hyperwar/UN/Belgium/Belgium_1939-40/Belgium-4.html |
| WOH | waroverholland.nl（網站作者自己的記述，用 14-may/rotterdam、14-may/part-iii-capitulation、14-may/the-capitulation-ceremony-15-may、13-may/part-ii-the-grebbeline 四頁） | 作者公開網站（二手） | https://www.waroverholland.nl/ |
| WIKI-RB | 維基百科〈German bombing of Rotterdam〉（網址為 Rotterdam_Blitz） | 線索，僅維基 | https://en.wikipedia.org/wiki/Rotterdam_Blitz |
| AFH | Anne Frank House 時間線〈Germany bombs Rotterdam; the Netherlands surrenders〉 | 機構網站（二手） | https://www.annefrank.org/en/timeline/25/germany-bombs-rotterdam-the-netherlands-surrenders/ |
| WH13 / WH3 | warhistory.org〈Sedan – 13 May: The Germans Cross the Meuse〉、〈Sickle Cut through France III〉 | 雜誌型網站，轉載專書節錄，原書未見（B） | https://warhistory.org/2015/11/26/sedan-13-may-the-germans-cross-the-meuse/ 、 https://warhistory.org/article/sickle-cut-through-france-iii |
| TB | theatrum-belli.com〈17 mai 1940 : Le colonel de Gaulle attaque〉 | 國防時事網站（二手） | https://theatrum-belli.com/17-mai-1940-le-colonel-de-gaulle-attaque/ |
| WIKI-MONT / ARRAS / ABB / GIR | 維基百科〈Battle of Montcornet〉、〈Battle of Arras (1940)〉、〈Battle of Abbeville〉、〈Henri Giraud〉 | 線索，僅維基 | https://en.wikipedia.org/wiki/Battle_of_Montcornet 等 |
| NE / OSM | Natural Earth populated places（本機）；OpenStreetMap Nominatim | 座標 | — |

### 未證實的線索（我記得或搜尋摘要看到、但沒有查到出處；與正文分開）

- 古德里安 5 月 17 日因停止令請辭、被克萊斯特解除指揮、List 前來恢復並允許「強力偵察」：搜尋結果摘要有，來源頁（Wikipedia 之外的幾個網站）我沒有開啟；本機哈爾德與 Ellis 找不到。
- 蒙泰梅一帶對手是法第 102 要塞師：搜尋結果摘要引維基百科衍生的戰鬥序列頁，我沒有開啟。
- 5 月 14 日荷蘭使用的時間：記憶中荷蘭 1940 年 5 月 16 日才改用德國時間，所以 waroverholland.nl 的「13:20」與德國方面的時刻可能差 40 分鐘；未查。
- 5 月 19 日 4e DCR 從拉昂向北攻擊克雷西叙塞爾：搜尋結果摘要有，頁面未開啟（可能是 Chemins de mémoire 文件）。
- 吉羅被俘日期的 16 日（比利時報告）與 19 日（維基百科）彼此不同，我不知道哪個對；若要用，需第三個來源。
- 荷軍記述附錄 I、II 可能有荷軍兵力、德軍傘兵命令，沒讀。

### 驗證

共 79 條引文用腳本（`暫存的比對腳本`）在對應檔案或抓回的網頁全文中逐一比對（空白正規化）：74 條通過；其餘 5 條標「同上」的網頁引文腳本無法自動對應來源，我另外手動確認過都在頁面內。行號標「約」者是起始行的估計，可能差一兩行。

---

## 第三部分：第 11 至 16 項

查證日期 2026-11-28。對照的影片說法見 `docs/research/france-events-from-video.md`。格式比照 `minsk-events-verified.md`。

### 讀這份文件前要知道的限制

- **`ellis-Supp.txt`**：我一開始讀到的檔案是 404 錯誤頁，後來依協調者更正，改用重抓的正確補充篇（`src/ellis-Supp.txt`，1,080 行）重新查第 11 項；第 11 項已更新（見下），原先「補充篇取不到」的說法作廢。第 11 項的主要來源是補充篇、`ellis-9.txt` 與 `halder.txt`。
- **Ramsay 的 Despatch（London Gazette 38017）讀得出來**：PDF 是掃描圖，我用 macOS 內建文字辨識（Vision）轉成文字（工作檔，不在專案內），關鍵數字另外把頁面轉成圖片逐字看過。引用時標「Gazette 頁碼」（該期刊登頁 3295–3318），不標行號，因為文字檔是我的暫存。下面標「圖面確認」的，是我直接看頁面圖片讀的。
- `halder.txt` 是 OCR，原檔空格常是兩格、有雜訊字元。引文我把兩格併成一格，其餘照原檔抄（含 `B^thune`、`Rundstedtrs` 這類 OCR 錯字，後面用括號說明）。
- 維基百科只當線索；只有維基百科支持的說法標「僅維基百科」，最高 B。

### 結論摘要

| # | 事件 | 建議日期 | 可信度 | 與影片的主要差異 |
| --- | --- | --- | --- | --- |
| 11 | 運河線停止前進令 | 5 月 24 日（決定在 23 日 18:10 記錄）至 5 月 26 日（解除） | 停令、解除皆 A；解除的確切時刻 C（哈爾德 15:10 發令，影片 15:30） | 影片說「24 日倫德施泰特傳達」；補充篇與 Ellis 說決定是倫德施泰特 23 日傍晚做的，希特勒 24 日上午約 11:30 認可，25、26 日繼續停是倫德施泰特的決定，26 日由希特勒下令恢復。影片的「2,000 多輛坦克」查不到 |
| 11b | 布洛涅陷落 / 加來陷落 | 5 月 25 日 / 5 月 26 日 | A / A | 影片沒有獨立列這兩項（只在 #89 前後提到運河線） |
| 12 | 發電機行動開始 | 5 月 26 日 18:57（海軍部下令）；6 月 4 日 14:23 宣告結束 | 起訖時刻 A；總數 C | 影片逐日數字大多與 Ellis 相同，但 6 月 2–4 日三項錯位；「215,000 英軍」「3,500 陣亡」「法軍 18,000 陣亡」查不到 |
| 13 | 比利時投降 | 5 月 27 日決定並派軍使；5 月 28 日 04:00 停火 | 日期 A；停火時刻 C | 影片「5 月 28 日宣布投降」只對一半：決定在 27 日傍晚，28 日是停火生效日 |
| 14 | 里爾包圍圈 | 5 月 28 日至 6 月 1 日（5 月 31 日午夜／6 月 1 日停火） | B（僅維基百科，Ellis 只證實「被圍」） | 影片的 35,000 在維基百科是約 34,600 加 350 名軍官；Ellis、哈爾德都沒給投降數字 |
| 15 | 敦克爾克陷落、撤退結束 | 6 月 4 日 | 撤退結束與法軍投降時刻 A；約 4 萬人 C（估計值） | 影片「6 月 4 日撤走 26,000 法軍」與 Ellis 不合；影片說被俘部隊是第 2 輕機械化師與第 68 步兵師，哈爾德記的是第 25、第 68 師師長被俘 |
| 16 | 結尾的數字 | 見第 16 項表 | 多數 B、X | 英軍傷亡 68,111 與影片 6.8 萬相符（A）；其餘多沒有本機來源 |

---

### 11. 運河線停止前進令

#### 影片說法（#89；相關 #90、#91、#92、#99）

- #89：5 月 24 日倫德施泰特向前線傳達停止命令，阿拉斯西北的裝甲部隊不得越過朗斯（Lens）至格雷夫林（Gravelines）的運河線；2,000 多輛坦克同時熄火；克萊斯特裝甲集群已在運河對岸建好多個橋頭堡，英法只用很少兵力守住通往敦刻爾克的路。
- #91：5 月 24 日晚希特勒發 13 號命令，交給空軍殲滅包圍圈內的盟軍。
- #99：希特勒 5 月 26 日 15:30 命令裝甲部隊繼續前進，但多數部隊到 5 月 27 日早上才真正動。

#### 來源怎麼說

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 誰先決定 | 倫德施泰特 5 月 23 日傍晚的態勢判斷：要與南面索姆河的威脅、前進部隊的集結、側翼鞏固一起考慮，先讓先頭部隊守住運河線、不要渡過 | "should deny the Canal Line to the enemy but should not cross it"（`ellis-9.txt:181-182`）；"About six o'clock on the evening of the 23rd a directive in this sense was given by Army Group A to the Fourth Army"（`ellis-9.txt:184-185`） | A |
| 第 4 集團軍的轉達 | 霍特集群次日停下，克萊斯特集群也停，「澄清態勢、集結」 | "in the main Hoth Group will halt tomorrow; Kleist Group will also halt, thereby clarifying the situation and closing up"（`ellis-9.txt:185-187`） | A |
| 希特勒的角色 | 約 18 小時後，也就是 24 日上午約 11:30，希特勒到倫德施泰特司令部，**同意**；並說機動部隊可停在 Lens–Béthune–Aire–St Omer–Gravelines 一線，要保存裝甲兵力供日後作戰 | "that is at about 11.30 on the morning of the 24th—Hitler visited Rundstedt at his headquarters"（`ellis-9.txt:189-191`）；"the mobile forces could be halted on the line reached—Lens–Béthune–Aire–St Omer–Gravelines"（`ellis-9.txt:193-196`） | A |
| Ellis 的結論 | 停止裝甲部隊的決定「原本是倫德施泰特的決定」，希特勒是前一天決定之後才到並認可 | "was originally Rundstedt's decision"（`ellis-9.txt:207`） | A |
| 下達的文字 | 希特勒離開後，倫德施泰特發出的指令寫成「依元首命令」；裝甲師要在運河線集結、利用這一天維修 | "the general line Lens–Béthune–Aire–St Omer–Gravelines (Canal Line) will not be passed"（`ellis-9.txt:209-211`，此句 Ellis 轉引戰爭日誌，來源註腳 [18]） | A |
| 為什麼停（Ellis 歸納倫德施泰特當晚的考量） | 須提防盟軍南北協同；要先集結機動部隊；第 19 裝甲軍尚未拿下布洛涅與加來；索姆河側翼未穩 | "The XIX Corps having so far failed to take Boulogne and Calais"（`ellis-9.txt:179`） | A |
| 哈爾德 5 月 24 日 | 希特勒當天上午到倫德施泰特司令部；他本人（哈爾德）當天對局勢樂觀；晚上 20:20 下新令，取消前一天的命令，指示在敦克爾克—埃斯泰爾—里爾—鹿特丹…（OCR 地名破碎）一線合圍，左翼裝甲與摩托化部隊「停在原地」，收拾被圍敵軍交給空軍 | "The Fuehrer arrived at Rundstedtrs Hq this morning"（`halder.txt:15418`，OCR：Rundstedtrs = Rundstedt's）；"will so be stopped dead in its tracks upon direct orders of the Fuehrer"（`halder.txt:15485-15486`，中間有 OCR 雜訊標點，原檔為 "will so be stopped dead in its - tracks upon direct. orders"）；"Finishing off the encircled enemy army is to be left to Air Force"（`halder.txt:15486-15487`，OCR 把 Air Force 寫成 "Air Fcrcell"，此處為辨讀） | A |
| 哈爾德 5 月 25 日 | 希特勒要求「決戰不能在法蘭德斯打，要在法國北部打」；所有戰車與摩托化部隊在 St. Omer—Béthune 一線前「要停住」；哈爾德反對，稱這使 B 集團軍群成為鎚、A 集團軍群成為砧 | "brought up short on reaching the line St. Gmer — B^thune"（`halder.txt:15506`，OCR：Gmer = Omer，B^thune = Béthune）；"This is a complete reversal of the elements of the plan"（`halder.txt:15508`） | A |
| 哈爾德 5 月 26 日（解除前） | 上午裝甲與摩托化部隊「像癱瘓一樣」停在 Béthune 與 St. Omer 之間的高地，奉「最高層命令」不得攻擊；哈爾德認為這些命令毫無道理 | "high ground between B^thune and St. Omer in compliance with top level orders"（原檔 `halder.txt:15616-15617`，分兩行：行 15616 結尾 "high ground between"，行 15617 "top level orders"；中間 "B^thune and St. Omer in compliance with" 在同一段，OCR 斷行，位置以 15615-15617 為準） | A |
| 解除 | 約中午接獲電話：希特勒授權左翼進到可用火炮打到敦克爾克的位置；13:30 總司令布勞希奇被召見，14:30 回來「笑容滿面」，說「元首終於准許向敦克爾克前進，以阻止後續撤退」；15:10 發出命令 | "At last the Fuehrer has given permission to move on Dunkirk in order to prevent further evacuations"（`halder.txt:15636-15639`，原檔分三行：「At last / the Fuehrer has given permission to move on Dunkirk in order / to prevent further evacuations」）；"Orders to this effect are issued at 1510"（`halder.txt:15651`） | A |
| 解除（Ellis 第 12 章） | 德軍原本限定在運河線的命令被另一道命令取代，裝甲部隊的前進「獲准」；27 日各處戰鬥全面打響 | "the German order which had held the divisions of Army Group A to the Canal Line was superseded by another; their advance was now authorised"（`ellis-12.txt:151-153`） | A（沒給日期與時刻） |
| **補充篇：23 日的決定與時刻** | 倫德施泰特 5 月 23 日決定先把裝甲部隊靠攏到運河線、暫不渡河；與第 4 集團軍司令克魯格談過後同意；第 4 集團軍戰爭日誌記「依倫德施泰特上將之命，大致停止前進」，該條記錄時刻為 5 月 23 日 18:10 | "Fourth Army 'will, in the main, halt tomorrow in accordance with Colonel-General von Rundstedt's order'. This entry is timed 6.10 p.m. on May the 23rd"（`ellis-Supp.txt:686-688`）；"Rundstedt's decision on may the 23rd to close up his armour on the Canal front"（`ellis-Supp.txt:605-607`） | A |
| **補充篇：希特勒只是認可** | 希特勒 24 日拜訪倫德施泰特，得知 18 小時前已下的「停止並靠攏」令，聽取意見後**認可**，並撤銷布勞希奇將第 4 集團軍轉隸 B 集團軍群的命令 | "Hitler endorsed Rundstedt's order and countermanded the order of Brauchitsch"（`ellis-Supp.txt:740-741`）；"He did not initiate it on the 24th, for Rundstedt had ordered it on the 23rd: Hitler merely endorsed it"（`ellis-Supp.txt:807-808`） | A |
| **補充篇：25、26 日的停頓是誰的決定** | 5 月 25 日一早陸軍總司令部已發令准許裝甲部隊渡過運河線，倫德施泰特不理；布勞希奇當天上午向希特勒請求，希特勒反對但把決定留給 A 集團軍群，A 集團軍群暫時拒絕；所以 25、26 日繼續停頓是倫德施泰特的決定 | "Very early on the 25th O.K.H. issued an order authorising the armour to cross the Canal Line but Rundstedt ignored it"（`ellis-Supp.txt:780-782`）；"So the halt continued on the 25th and 26th by Rundstedt's decision"（`ellis-Supp.txt:791-792`） | A |
| **補充篇：誰解除** | 希特勒 26 日介入，下令恢復攻擊；倫德施泰特當時正去找克魯格討論恢復前進，在場時接到電話，得知希特勒已授權渡過運河線；Ellis 總結：希特勒本人負責終止停頓並下令 27 日恢復攻擊 | "It was Hitler who intervened on the 26th to order a resumption of the attack"（`ellis-Supp.txt:794-795`）；"personally responsible for terminating the halt and for the order to resume the attack on the 27th"（`ellis-Supp.txt:814-816`，中間有頁碼分隔） | A |
| 補充篇：哈爾德的原話 | 補充篇引哈爾德：「左翼的裝甲與摩托化部隊……將『依元首直接命令』停在原地」 | "will thus be stopped dead in its tracks by the direct orders of the F"（`ellis-Supp.txt:765-766`；原文為 "Führer"，檔案內是 F�hrer 亂碼） | A |
| 補充篇：不攻敦克爾克的裝甲命令 | 坦克不用於敦克爾克近戰，是希特勒開戰前就定下的一般原則；Ellis 認為當地地形本就不適合坦克 | "Under no circumstances must the tanks be permitted to become entangled in the endless confusion of rows of houses in Belgian towns"（`ellis-Supp.txt:847-849`） | A |

#### 與影片不同之處

1. **誰下令、何時**：影片寫「5 月 24 日倫德施泰特向前線傳達」，把命令放在 24 日。補充篇與 Ellis 第 9 章都說決定與傳達在 23 日傍晚（第 4 集團軍記錄時刻 18:10），24 日上午希特勒到場後認可，之後的指令加註「依元首命令」。影片的「24 日」只是第二道。
2. **希特勒的角色**：影片暗示命令出自希特勒。補充篇明說「希特勒並未發動這個停頓，只是認可」，25、26 日繼續停頓是倫德施泰特的決定，**解除（26 日）才是希特勒下的令**，與影片 #99 的方向一致，與 #90「希特勒一派認為…」的敘述不符。建議不要寫「希特勒下令停止」，寫「經希特勒認可」。補充篇另指出，戰後德國將領把責任推給希特勒（`ellis-Supp.txt:610-616`）。
3. **哈爾德日記的時刻**：哈爾德 24 日條目的「1530 The Fuehrer arrived at Rundstedt's Hq this morning」中，1530 與「this morning」互相矛盾（OCR 或原稿誤植），Ellis 寫約 11:30。時刻採 Ellis 的 11:30，標 C。
4. **#91 的「13 號命令」**：本機來源沒有 Directive 13 全文。網路搜尋只找到片段與轉述（見「未證實的線索」）。哈爾德 24 日 20:20 的紀錄是新命令、取消昨天的命令，並說收拾被圍敵軍留給空軍，與影片「交給空軍」相符，但他沒有寫「13 號」。
5. **#99 的 15:30**：哈爾德寫的是命令 15:10 發出（元首同意約 14:30 前後），與影片的 15:30 差 20 分鐘。影片可能是別處的說法，沒找到出處。
6. **「2,000 多輛坦克同時熄火」**：本機來源沒有這個數字。Ellis 提到的是倫德施泰特已損失近半數裝甲兵力（"lost nearly fifty percent of his armoured strength"，`ellis-15.txt:140` 附近，我只讀到該句，沒查腳註），沒有「2,000 輛」。建議不放。
7. **橋頭堡**：Ellis 24 日有記敵軍在運河對岸有橋頭堡（"enemy held a small bridgehead across the canal at St Pierre Brouck"，`ellis-9.txt:255-256`），與影片「已建好多個橋頭堡」大致相符，但說的是聖皮埃爾—布魯克一處、再加另一處，沒有「多個」。
8. 影片 #94 說「德軍 10 個裝甲師 9 個已抵運河沿線」：查不到。

#### 建議寫進資料

- **日期**：5 月 24 日至 5 月 26 日。
- **標題**：德軍裝甲部隊在運河線停止前進
- **說明（自己寫）**：5 月 23 日傍晚，A 集團軍群為了集結並穩住側翼，決定讓先頭裝甲部隊停在運河線前；24 日上午希特勒到倫德施泰特司令部認可，裝甲師奉令不得越過朗斯—貝蒂訥—艾爾—聖奧梅爾—格雷夫林一線，25 日陸軍總司令部准許渡河也被擱置。5 月 26 日下午希特勒同意恢復前進，部隊 27 日全面動作。
- **可信度**：停令 A；解除（26 日）A（補充篇＋哈爾德 15:10 發令）。把「24 日約 11:30」標為 Ellis 說法。
- **起迄日**：建議停止令 5 月 24 日起（決定在 23 日傍晚）；解除 5 月 26 日。

#### 查不到的細節

- Directive 13 全文與發出時刻。
- 倫德施泰特 23 日傍晚命令的原文（只有 Ellis 轉述戰爭日誌）。
- 各裝甲師確切何時、從哪一條線重新出發（哈爾德只說命令 15:10 發出，補充篇說 27 日恢復攻擊）。
- 補充篇的註腳 [31]、[32]（26 日倫德施泰特接電話的確切時刻）我沒有展開核對。

---

### 11b. 布洛涅陷落與加來陷落

#### 影片說法

影片清單沒有獨立的布洛涅、加來列（只在運河線一段提到）。本項依交辦補查。

#### 來源怎麼說

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 布洛涅：英軍撤出 | 5 月 23 日傍晚約 18:30 陸軍部下令第 20 禁衛旅立即撤出；驅逐艦夜間入港，最後一艘「維米拉」號 24 日約 01:40 入港 | "At about half past six that evening fresh orders were received from the War Office"（`ellis-10.txt:255-256`）；"she entered the harbour at about 1.40 on the morning of the 24th"（`ellis-10.txt:276-277`） | A |
| 布洛涅：守軍投降 | 威爾斯禁衛團殘部在防波堤端又撐了 36 小時才投降；法軍城堡守軍差不多同時投降；5 月 25 日德軍可以報告布洛涅已被占領 | "held out for a further thirty-six hours"（`ellis-10.txt:295-296`）；"On May the 25th the enemy could report that Boulogne was captured"（`ellis-10.txt:301-302`） | A |
| 加來：德軍傳單與炮擊 | 5 月 24 日傍晚德機空投傳單，謊稱布洛涅已陷落，勸加來守軍投降 | "calling on the Calais garrison to surrender"（`ellis-10.txt:739-740`） | A |
| 加來：陷落 | 5 月 26 日一早炮擊與空襲加劇；傍晚前德軍攻入並占領城堡，旅長尼科爾森連同司令部被俘；夜幕降臨後戰鬥逐漸停止 | "In the late afternoon the enemy broke into and captured the Citadel with Brigadier Nicholson and his headquarters"（`ellis-10.txt:869-870`）；"Gradually the fighting ceased"（`ellis-10.txt:873`）；"Early in the morning of May the 26th the German bombardment was resumed with greater violence"（`ellis-10.txt:850` 起） | A |
| 兩地的牽制效果 | 兩個小守軍牽制了古德里安 3 個裝甲師中的 2 個，讓英軍第 3 軍有時間西移，掩護撤往敦克爾克的路線 | "They engaged two of Guderian's three armoured divisions and held them during most critical days"（`ellis-10.txt:881-882`） | A |
| 德方日記（哈爾德 5 月 23 日） | 「左翼裝甲正接近加來」 | "The left wing of our armored forces is approaching Calais"（`halder.txt:15137-15138`，原檔 "approaching Calais*"） | A |

#### 建議寫進資料

- 布洛涅：5 月 25 日，標題「布洛涅陷落」，兩三句說明：英國禁衛旅 23 日夜裡已乘艦撤出，留下的威爾斯禁衛團殘部與法軍守軍 24 日到 25 日相繼放棄，德軍報告 25 日占領。可信度 A。
- 加來：5 月 26 日，標題「加來陷落」，說明：英國第 30 旅與法軍守軍堅守到最後，5 月 26 日傍晚前城堡被攻下，旅長被俘。可信度 A。
- 兩項都不是影片原本的節點，是否放由使用者定。

#### 查不到的細節

- 布洛涅守軍投降確切時刻（只有「25 日」）。
- 兩地俘虜人數（我沒找）。

---

### 12. 發電機行動（Operation Dynamo）開始與結束

#### 影片說法（#98、#101、#102、#103、#105、#106、#108、#109、#110、#111；「結尾的數字」）

見下面對照表；總數 338,226，其中 215,000 英軍；行動前先撤 28,000 非戰鬥人員；開始於 5 月 26 日晚、結束 6 月 4 日；5 月 27 日英國動用 1 艘巡洋艦、8 艘驅逐艦、26 艘其他船；6 艘驅逐艦被擊沉（皆在 5 月 29 日與 6 月 1 日）。

#### 來源怎麼說：起訖

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 下令時刻 | 5 月 26 日（星期日）18:57（傍晚近七點）海軍部發出訊號；此前 15:00 已開始派客船往敦克爾克 | "Admiralty ordered Operation "Dynamo" to commence at 1857"（Ramsay Despatch，Gazette p.3299，OCR 文字，我未逐字看圖）；"on this Sunday evening, May the 26th, shortly before seven o'clock the Admiralty sent the signal"（`ellis-11.txt:649-651`）；"'Operation Dynamo is to commence'"（`ellis-11.txt:654-655`） | A |
| 第一艘船 | 訊號發出 2 小時後第一艘船啟航 | "the first vessel sailed for Dunkirk two hours after the Admiralty made the signal"（`ellis-12.txt:39-40`，原文跨兩行） | A |
| 最後離開的船 | Ramsay：「快捷」號（Express）與「希卡里」號（Shikari）03:18 與 03:40 離開敦克爾克，載約 1,000 名部隊與英軍碼頭人員；Ellis：「希卡里」載 383 名法軍，是最後一艘 | "The EXPRESS and SHIKARI were the last ships to leave Dunkirk at 0318 and 0340"（Gazette p.3311 第 90 段，圖面確認）；"was the last ship to leave Dunkirk"（`ellis-16.txt:409-410`） | A |
| 結束 | 6 月 4 日 10:30 令救援艦隊解散；海軍部電報 14:23 宣告行動正式結束 | "Operation Dynamo was officially ended by an Admiralty message timed 2.23 p.m. on that day"（`ellis-16.txt:413-414`）；"terminated by Admiralty Message 1423/4"（Gazette p.3311 第 91 段，圖面確認） | A |
| 起始時的預期 | 開始時倫敦估計只能守住 2 天、撤回約 45,000 人 | "about 45,000 men might be brought home"（`ellis-12.txt:37`） | A |
| 行動前先撤出 | 5 月 20 日起依命令先撤的非戰鬥人員：英軍 26,402 人（含 4,992 傷員）加盟軍 1,534 人，合計 27,936 | "27,936"（`ellis-16.txt:509`）；"26,402 British troops (including 4,992 casualties) and 1,534 of our Allies"（`ellis-16.txt:502-503`） | A |

#### 來源怎麼說：總數

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 總數 | 行動結束時共撤出 338,226 人，其中 308,888 人由拉姆齊指揮的艦船運送，近 10 萬人從海灘直接上船；英軍傷病員 8,061，盟軍 1,230 | "When the operation ended 338,226 had been evacuated—308,888 of them in the ships under Admiral Ramsay's orders"（`ellis-16.txt:449-450`） | A |
| 總數加行動前 | 加上行動前的 27,936，總計 366,162；其中英國遠征軍 224,320 人 | "366,162"（`ellis-16.txt:510`）；"224,320 men of the British Expeditionary Force"（`ellis-16.txt:511`） | A |
| 前三天與其後 | 開始 3 天後，已撤 58,583 英軍與 814 盟軍；之後再撤 139,782 英軍與 139,097 盟軍 | "58,583 British troops and 814 of our Allies"（`ellis-16.txt:440-441`）；"a further 139,782 British troops and 139,097 of our Allies"（`ellis-16.txt:448-449`） | A |
| Ramsay 附錄二（每日、按船種）的合計 | 338,682（附註：此表不完整，因有些船沒記錄人數） | 附錄 II "Daily List of Disembarkation in U.K. Ports"（Gazette p.3316，圖面確認；加總我自己驗算符合表底總數 338,682） | A |
| 其中法軍 | 登岸英國的法軍：Ramsay 附錄 IV(d) 合計 123,095（含法國船運送 20,525）；另有未知數直接送回法國港口 | "Besides the above 20,525 troops landed in U.K., an unknown number was transported direct to French ports"（Gazette p.3318，圖面確認，該句在表下） | A |
| 船艦損失 | Ellis：228 艘艦船沉沒、45 艘重創（另有大量小船）；皇家空軍毀損 177 架。Ramsay：驅逐艦 41 艘參與，6 沉 23 傷；法軍驅逐艦 3 沉（Bourrasque、Foudroyant、Sirocco）、2 傷 | "228 ships were lost and 45 badly damaged"（`ellis-16.txt:427-428`）；"Total 41, of which 6 were sunk and 23 damaged"（驅逐艦，Gazette p.3314）；法艦見 Gazette p.3317 附錄 IV(b) | A |
| 6 艘驅逐艦沉沒日期 | 附錄 I 逐艦註記：Grafton、Grenade、Wakeful 於 5 月 29 日；Basilisk、Havant、Keith 於 6 月 1 日（Gazette p.3314；OCR 欄位錯亂，我對照 Ellis `ellis-16.txt:277` 一帶「Basilisk」與 `ellis-14.txt` 的 Wakeful、Grafton、Grenade 記述，但沒有逐艦用圖面核對） | — | B（日期歸屬未逐艦驗證） |

#### 每日撤出人數對照表

說明：Ellis 的數字是「當日在英國登岸人數」（"landed in England"，到午夜）；Ramsay 附錄二是按登岸港統計，「不完整」。兩者口徑不同，所以不能互相抵銷。影片的數字與 Ellis 相同的日子標「=」。

| 日期 | 影片數字 | Ellis 數字 | Ramsay 附錄二（圖面確認） | 引文位置 |
| --- | --- | --- | --- | --- |
| 5 月 26 日 | 28,000（影片把行動前撤出的非戰鬥人員放在此處說） | 查不到單日數字；行動前合計 27,936 | 4,247 | `ellis-16.txt:509`；Gazette p.3316 |
| 5 月 27 日 | 7,669 | 7,669（=） | 5,718 | `ellis-12.txt:142`："By midnight only 7,669 men had been landed" |
| 5 月 28 日 | 17,804（說是英國士兵） | 17,804（=，但 Ellis 說「men」，未限英軍） | 18,527 | `ellis-13.txt:801-802`："The number landed in England on this day (17,804)" |
| 5 月 29 日 | 47,310（說是英國士兵） | 47,310（=，同上） | 50,331 | `ellis-14.txt:479`："47,310 men were landed in England by midnight" |
| 5 月 30 日 | 53,823（含第一批法軍） | 53,823（=） | 53,227 | `ellis-15.txt:414`："By midnight 53,823 had been landed safely in England" |
| 5 月 31 日 | 68,014 | 68,014（=；Ellis 稱全行動單日最多） | 64,141 | `ellis-15.txt:705`："68,014 men were landed in England by midnight—the largest number for a single day" |
| 6 月 1 日 | 64,429 | 64,429（=；港口 47,081＋海灘 17,348） | 61,557 | `ellis-16.txt:285`："on June the 1st 64,429 men were landed in England" |
| 6 月 2 日 | （影片把「6 月 2、3 日夜間約 53,000」合併成一項） | 查不到單日數字 | 23,604 | `ellis-16.txt:322`：Ramsay 停止白天撤退 |
| 6 月 3 日 | 同上 | 查不到單日數字 | 29,641 | — |
| 6 月 3 日夜至 4 日凌晨 | 影片把它說成「6 月 4 日 26,000 法軍」與「2、3 日夜 53,000」 | 午夜前 26,476 人，4 日凌晨再 26,175 人，合計 52,651（皆為法軍為主的夜間撤離） | 6 月 4 日 27,689 | `ellis-16.txt:376`："Up to midnight, however, 26,476 were embarked, and a further 26,175 in the early hours of the 4th" |
| 合計 | 影片八項加總 338,049（已寫在影片清單；與其 338,226 差 177） | 338,226 | 338,682 | `ellis-16.txt:449`；Gazette p.3316 |

觀察：

1. 影片 5 月 27 日至 6 月 1 日 6 個數字**全部與 Ellis 一致**，應是出自 Ellis 或同一來源。可信度 A。
2. 影片 6 月段錯位：Ellis 的 52,651 是 6 月 3 日夜至 4 日凌晨那一夜，影片把它當成「6 月 2、3 日夜 53,000」，又另外放了一個「6 月 4 日 26,000 法軍」。後者很可能是 Ellis 同一夜「午夜前 26,476」的取整。建議不要照影片的「6 月 2、3 日」與「6 月 4 日」兩項，改寫為「6 月 3 日夜至 4 日凌晨約 5.3 萬，以法軍為主」。可信度 C。
3. 影片說 6 月 2 日起撤退只能夜間進行：Ramsay 附錄二註記 "Evacuation after 1st June was by night only"（Gazette p.3316 表下註 2，圖面確認），Ellis 說 Ramsay 停止日間撤離（`ellis-16.txt:322`）。A。
4. 影片說「5 月 30 日含第一批法軍」：Ramsay 附錄 IV(d) 顯示 5 月 29 日登岸的法軍 655 人，30 日 8,616 人（Gazette p.3318，圖面確認）。Ellis 說 5 月 29 日魏剛批准全面撤出法軍（`ellis-16.txt:441-442`，「three days after it had started」）。影片晚一天。
5. 加總差：Ellis 自己的英軍／盟軍分項（58,583＋139,782＝198,365；814＋139,097＝139,911）相加是 338,276，比 Ellis 同段寫的總數 338,226 多 50，我沒找到原因（可能是我手上 HyperWar 轉錄的誤植，也可能是原書的四捨五入），所以**不要引用英軍「約 198,000」這種自己加出來的數字**。影片的「215,000 英軍」在 Ellis 找不到（Ellis 的 224,320 包含行動前先撤的人，且是 BEF）。

#### 與影片不同或查不到

- **#101 第一天的艦隊組成**：影片「1 艘巡洋艦、8 艘驅逐艦、26 艘其他船」。Ellis 寫的是奉命開往海灘的艦船：防空巡洋艦 Calcutta 1 艘、運兵船 2、驅逐艦 9、掃雷艦 4、漂網漁船 17、加上若干荷蘭小貨船（`ellis-12.txt:134-137`）。兩者不同，也不是同一個口徑。建議不放影片的組成數字。
- **#101 的 850 艘民船**：Ellis 與 Ramsay 都沒有這個數。Ramsay 說約 400 艘小船出海（Gazette p.3311 第 93 段「About 400 small craft」，圖面確認）。查不到影片 850；僅維基百科常見，未取得。
- **#101 的 12 次空襲**：Ellis 說 5 月 27 日德機「bombed Dunkirk heavily that day twelve separate occasions」（`ellis-12.txt:118-119`）。與影片一致（A）。1.5 萬枚高爆彈、3 萬枚燃燒彈、300 架轟炸機、550 架次戰鬥機：查不到。
- **#102 5 月 28 日「厚雲層不利德軍」**：沒有檢查。
- **#103 5 月 29 日「遭重創」**：Ellis 說這天是「損失最重的一天」的證據在 `ellis-14.txt:473-479`（"they suffered greater losses"）。大致支持。
- **#98 皇家海軍 6 艘驅逐艦沉沒、都在 5 月 29 日與 6 月 1 日**：Ramsay 附錄 I 支持「6 艘沉沒」，日期見上，未逐艦驗證（B）。
- **「英軍陣亡 3,500」「法軍陣亡 18,000」**：行動期間的分項陣亡數查不到（Ellis 只給 8,061 英軍傷病員撤出、與傷亡不同）。X。
- **德軍飛機損失 17 架（5 月 31 日）、英國 28 架**：沒查。
- Ellis 說全行動皇家空軍損失 177 架（毀損）、德軍同期各戰場 240 架（`ellis-16.txt:430-434`），與影片的單日數字無法比較。

#### 建議寫進資料

- **開始節點**：5 月 26 日，18:57。標題「發電機行動開始」。說明：海軍部在 5 月 26 日傍晚下令實施撤退計畫，目標是把被圍在敦克爾克一帶的部隊從海上撤回英國；當時英國估計只能撤出約四萬五千人。可信度 A。
- **結束節點**：6 月 4 日，14:23。標題「發電機行動結束」（可與第 15 項合併成同一日的兩條）。可信度 A。
- **總數**：建議放 338,226（Ellis，註明是 Ellis 的數字；Ramsay 附錄二合計 338,682，兩者不同，原因查不到）。可信度 C（兩個官方說法差 456 人）。

#### 座標

| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 敦克爾克 | Dunkerque | 2.377 | 51.035 | OSM Nominatim |
| 多佛 | Dover | 1.300 | 51.134 | Natural Earth（UK） |
| 拉帕訥 | De Panne（La Panne） | 2.592 | 51.099 | OSM Nominatim |

（海灘撤退區為敦克爾克港往東約 10 英里的海岸，Ramsay 第 2 段 "beach stretching 10 miles eastward from the entrance to Dunkirk Harbour"，Gazette p.3295。）

#### 查不到的細節

- 5 月 26 日當日的撤出數字（Ramsay 有 4,247，那是客船運回的人數，未必含在影片 28,000 內）。
- 6 月 2 日與 6 月 3 日在 Ellis 的單日數字。
- Ramsay 附錄二與 Ellis 為何差 456 人。

---

### 13. 比利時投降

#### 影片說法（#102；#92、#93、#95 相關）

5 月 26、27 日戰鬥讓比軍崩潰邊緣；5 月 28 日利奧波德三世宣布投降；戈特與波納爾憤怒；比軍投降在敦克爾克以東留下缺口，戈特被迫派 3 個師填補。（#92：5 月 24 日德第 6 集團軍攻利斯河防線，比軍沿利斯河守 90 公里。）

#### 來源怎麼說

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 比軍防線 | 5 月 21 日盟軍總司令在伊珀爾開會，決定比軍守利斯河（Lys）一線，北到埃斯科河口，必要時撤到伊瑟河；5 月 24 日德軍在科特賴克（Courtrai）兩側渡過利斯河，大戰開始 | "holding the line of the Lys, extending in the north to the mouth of the Escaut"（`belgium-4.txt:486-487`）；"A heavy German attack forced a crossing over the Lys on both sides of Courtrai"（`belgium-4.txt:574-575`） | A |
| 27 日上午的態勢 | 約 11:00 前戰線在馬爾德海姆以北、于爾塞勒（Ursel）附近、蒂爾特（Thielt）、魯瑟拉勒（Roulers）出現大缺口，蒂爾特一帶 6 至 7 公里無人防守 | "large gaps were made on the front north of Maldegem"（`belgium-4.txt:792-793`） | A |
| 國王致戈特電 | 約 12:30 國王電告戈特：比軍士氣衰退，「國王將被迫投降以避免崩潰」 | "The King will be forced to capitulate to avoid a collapse"（`belgium-4.txt:813`） | A |
| 決定派軍使 | 5 月 27 日 16:00 前，比軍統帥部認定軍隊無法再戰，派軍使求停火可讓盟軍多出 27 至 28 日夜與 28 日上午的時間；17:00 國王決定派軍使到德軍求停火 | "At 5 p.m., the King decided that an envoy should be sent to the German Command to ask for an armistice"（`belgium-4.txt:853-857`） | A |
| 德方答覆 | 副總參謀長德魯索（Derousseaux）17:00 出發，22:00 帶回德第 18 集團軍司令部的答覆：「元首要求無條件放下武器」 | "The Führer demands that arms be laid down unconditionally"（`belgium-4.txt:883-884`） | A |
| 接受 | 23:00 國王同意，提議 28 日 04:00 停火 | "the King, in full agreement with his Chief of Staff, decided to accept the terms and proposed that firing should cease at 4 a.m."（`belgium-4.txt:886-888`） | A |
| 停火生效 | 28 日 01:30 通知法軍代表；04:00 全線停火，魯瑟拉勒—伊珀爾地段因部隊未獲通知，戰至約 06:00 | "At 4 a.m., firing ceased along the whole of the Belgian front"（`belgium-4.txt:894-895`） | A |
| 議定書 | 德軍代表賴歇瑙（Reichenau）與德魯索簽署；內文寫「停火自今晨 5 時起」，比軍無條件放下武器，視為戰俘 | "An armistice was entered into this morning at 5 a.m."（`belgium-4.txt:916-917`，原檔後有註腳 4，內容未轉錄進來） | A |
| Ellis 的時間 | 比軍軍使 19:30 到達德軍陣地問停戰條件；德方答「無條件投降」；戈特 23:00 才從法國海軍司令部得知「投降定在午夜」；午夜時國王已接受、比軍奉令停火 | "that Belgian emissary had arrived in the German lines at seven-thirty in the evening"（`ellis-12.txt:828-830`）；"the Belgian surrender was timed for midnight"（`ellis-12.txt:827-828`）；"The German reply was 'unconditional surrender'"（`ellis-12.txt:830-831`） | A |
| 對英軍的後果 | 英軍東線左翼與海岸之間出現約 20 英里空隙；投降使德軍可以調兵往海岸 | "a twenty-mile open gap between the left of II Corps and the coast near Nieuport"（`ellis-12.txt:838-839`） | A |

#### 與影片不同之處

1. **日期**：影片說 5 月 28 日宣布投降。來源是：**決定與軍使在 5 月 27 日**（16:00 前認定、17:00 決定、22:00 得德方答覆、23:00 接受），**停火在 5 月 28 日 04:00**。建議兩者都寫，節點日期用 27 至 28 日。
2. **停火時刻有三說**：比利時官方 04:00（`belgium-4.txt:894`）；議定書文字 05:00（`belgium-4.txt:916-917`）；Ellis 寫「午夜」是投降的決定時間（`ellis-12.txt:827`，指 Gort 聽說的時間）。我沒有找到時差解釋，所以停火時刻標 C，採比利時官方的 04:00。
3. **比軍投降時的狀態**：影片「5 月 26、27 日戰鬥讓比軍處於崩潰邊緣」與比方官方敘述相符（`belgium-4.txt:785-805`）。
4. **#92 的 90 公里利斯河防線**與「5 月 24 日下午第 6 集團軍進攻」：比方說 24 日德軍在科特賴克兩側渡河（A），「90 公里」查不到。
5. **戈特派 3 個師**：Ellis 另有說明，不在本項範圍；未核對。
6. 附帶：附錄 A21 一位來訪者寫「利奧波德的投降是 5 月 29 日」（`belgium-A21.txt:29`），那是私人證言、日期有誤，不採。

#### 建議寫進資料

- **日期**：5 月 27 日至 5 月 28 日（停火 28 日 04:00）。
- **標題**：比利時軍投降
- **說明（自己寫）**：5 月 27 日傍晚，利奧波德三世見軍隊在利斯河一線已無力再戰，派軍使向德軍求停火，德方要求無條件投降；國王當晚接受，比軍在 5 月 28 日清晨停火，英軍東線與海岸之間因此出現約 20 英里的缺口。
- **可信度**：日期與經過 A；停火確切時刻 C（04:00 與 05:00 兩說）。

#### 座標

| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 科特賴克 | Kortrijk（Courtrai） | 3.266 | 50.828 | OSM Nominatim |
| 梅嫩 | Menen（Menin） | 3.167 | 50.794 | OSM Nominatim |
| 伊珀爾 | Ieper（Ypres） | 2.885 | 50.852 | OSM Nominatim |
| 蒂爾特 | Tielt（Thielt） | 3.327 | 51.000 | OSM Nominatim |
| 馬爾德海姆 | Maldegem | 3.445 | 51.209 | OSM Nominatim |
| 布魯日 | Brugge（Bruges） | 3.230 | 51.220 | Natural Earth |
| 讓特 | Gent（Ghent） | 3.700 | 51.030 | Natural Earth |
| 奧斯坦德 | Oostende（Ostend） | 2.919 | 51.226 | OSM Nominatim |
| 魯瑟拉勒 | Roeselare（Roulers） | 未取得 | 未取得 | Nominatim 連線失敗 |
| 紐波特 | Nieuwpoort（Nieuport） | 未取得 | 未取得 | Nominatim 連線失敗 |
| 利斯河 | Leie（Lys） | 河流，不取單點 | — | — |

#### 查不到的細節

- 國王決定投降與簽署時，比軍司令部的所在地。
- 議定書中 5 時與 4 時的差異原因（原檔註腳 4 沒有轉錄）。
- 比軍當時剩餘兵力（影片 #92 的 8 個軍約 20 個師）。

---

### 14. 里爾（Lille）包圍圈

#### 影片說法（#96、#107；#94 的運河沿線）

#96：英軍撤走後，利斯河與里爾之間形成數十公里的缺口，德軍南北夾擊，法第 1 集團軍部分兵力被圍在里爾。#107：被圍的法軍彈盡糧絕，35,000 人投降，時間說「5 月底最後 3 天」。

#### 來源怎麼說

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 5 月 28 日晨的態勢 | 夾在英軍與東線英軍之間的法第 1 集團軍，只有第 3 軍與騎兵軍退到了利斯河，其餘仍在里爾一帶，「幾乎被德軍師包圍」 | "the rest were still in the Lille area nearly surrounded by German divisions"（`ellis-13.txt:482-484`） | A（被圍）；不涉及投降 |
| 指揮官 | 法第 1 集團軍此時由普里歐（Prioux）指揮；他認為部隊無法再撤，打算留在貝蒂訥與里爾之間，以運河四邊形為屏障 | "General Prioux, now in command of the French 1st Army"（`ellis-13.txt:525`）；"protected by the quadrangle of canals"（`ellis-13.txt:528-529`） | A |
| 戈特要求再三 | 戈特曾請布朗夏爾下令普里歐退走，沒有成功 | "to order General Prioux back"（`ellis-13.txt:534`） | A |
| 德方混亂 | 5 月 28 日德軍第 4 集團軍與第 6 集團軍的部隊在里爾一帶互相混在一起，「一片混亂」 | "In the Lille area there was chaos"（`ellis-13.txt:845-846`） | A |
| 哈爾德 5 月 29 日 | 敵人的口袋又縮小；「即使里爾、魯貝、圖爾寬已在我手中，敵人仍拚命抵抗」 | "Even now, with Lille, Roubrix, Tourcoing in our hands, the enemy is still fighting desperately"（`halder.txt:15934-15936`，OCR：Roubrix = Roubaix） | A（德方說法，且與 5 月 31 日的記載不一致，見下） |
| 哈爾德 5 月 30 日 | 預備隊可抽調：「里爾的西口袋：8 個師加 1 個裝甲師」 | "Western pocket around Lille 8 Divs, plus 1 Armd, Div"（`halder.txt:16045`） | A |
| 哈爾德 5 月 31 日 | 「里爾口袋看來還有相當多的敵軍」 | "The Lille pocket seems to contain substantial enemy forces"（`halder.txt:16075`） | A |
| 哈爾德 6 月 1 日 | 哈爾德沒有提到里爾投降；該日記「5 月 10 日開始的作戰現已結束」 | "the operation started on 10 May is now concluded"（`halder.txt:16168-16169`，原檔 "operation started on 10 May is now concluded."） | A（只證明哈爾德 6 月 1 日記無里爾投降紀錄，不證明沒發生） |
| 投降、人數、指揮官 | Ellis 與哈爾德都**沒有**。僅維基百科：里爾包圍圈（5 月 28 至 31 日），被圍的是法第 1 集團軍第 4 軍與第 5 軍，約 4 萬人，指揮官莫利尼埃（Molinié）；5 月 31 日／6 月 1 日午夜停火；莫利尼埃、350 名軍官與約 34,600 名士兵在大廣場投降，德軍指揮官瓦格（Wäger）給予軍禮；此項數字維基百科引自 Lloyd Clark（2016）。 | 維基百科 Siege of Lille (1940)（`https://en.wikipedia.org/wiki/Siege_of_Lille_(1940)`，以 API 取得純文字）："hostilities ended at midnight on Friday 31 May/Saturday 1 June" | B（僅維基百科） |

#### 與影片不同之處

1. 影片「35,000 名法國士兵投降」：維基百科（引 Clark）是 34,600 名士兵加約 350 名軍官，與影片 35,000 接近，是合理的取整；但**只有維基百科**。
2. 影片「5 月底最後 3 天」模糊：維基百科把包圍圈期間定為 28 至 31 日、停火 31 日午夜至 6 月 1 日。哈爾德日記 29 日已寫里爾在德軍手中，5 月 31 日又說口袋裡還有敵軍，可見德方 29 日的話是提前下的結論，不能當作投降日。
3. 影片沒講指揮官；維基百科：莫利尼埃（Molinié，第 4 軍與第 5 軍在口袋內的最高指揮），Ellis 沒提。
4. 維基百科這篇本身有可疑處（例如把第 3 軍列入口袋的戰鬥序列，又把「法軍從運河線出擊」寫成 28 日 19:30），不能據此建立細節。

#### 建議寫進資料

- **日期**：5 月 28 日至 6 月 1 日。
- **標題**：里爾包圍圈
- **說明（自己寫）**：英軍 5 月 27 日夜裡退到利斯河後，法第 1 集團軍來不及全數跟上，部分兵力被德軍圍在里爾一帶，連日突圍不成；他們牽制了德軍的攻勢，讓更多盟軍得以退入敦克爾克防禦圈，最後在 5 月底至 6 月 1 日彈盡投降。
- **可信度**：被圍 A；日期、指揮官、人數 B（僅維基百科，引 Lloyd Clark，未取得原書）。
- 建議把「35,000」標為估計，來源註明為二手。

#### 座標

| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 里爾 | Lille | 3.078 | 50.652 | Natural Earth |
| 魯貝 | Roubaix | 3.174 | 50.692 | OSM Nominatim |
| 圖爾寬 | Tourcoing | 3.161 | 50.724 | OSM Nominatim |
| 貝蒂訥 | Béthune | 2.639 | 50.531 | OSM Nominatim |
| 拉巴塞 | La Bassée | 2.805 | 50.532 | OSM Nominatim |

#### 查不到的細節

- 投降確切日期與時刻的一手來源（法方 SHD 檔案、德軍戰爭日誌）。
- 被俘人數的一手來源。
- 莫利尼埃是否為最高指揮官的第二來源。
- 被圍各師的確切番號（我只看到維基百科列表，沒有核對）。

---

### 15. 敦克爾克陷落、撤退結束（6 月 4 日）

#### 影片說法（#111、#112、#113）

#111：6 月 4 日皇家海軍回來接走 26,000 名法軍；最後一支約 4 萬人的法軍殿後部隊（第 2 輕機械化師與第 68 步兵師）來不及撤。#112：敦克爾克被德軍攻陷，4 萬法軍全部投降。#113（6 月 5 日，超出範圍）：希特勒宣布敦克爾克淪陷；OKW 稱是最偉大的殲滅戰；倫德施泰特稱是戰爭中最偉大的轉折點之一；古德里安、曼施坦因事後評價停止令是德國主要錯誤；丘吉爾演說稱「拯救的奇蹟」。

#### 來源怎麼說

| 項目 | 來源說法 | 引文與位置 | 可信度 |
| --- | --- | --- | --- |
| 最後一批撤退 | 6 月 3 日傍晚起開始的最後夜間撤退，到午夜前登船 26,476 人，4 日凌晨再 26,175 人；天亮結束 | "Up to midnight, however, 26,476 were embarked, and a further 26,175 in the early hours of the 4th"（`ellis-16.txt:376-377`） | A |
| 艦船離港 | 碼頭上最後 1,000 名法軍整隊，軍官敬禮後上船；Troup 03:20 隨小艇離開；Ramsay：快捷與希卡里 03:18 與 03:40 離開，載約 1,000 名部隊與英軍碼頭人員 | "we left at 0320"（`ellis-16.txt:391-392`）；Gazette p.3311 第 90 段，圖面確認 | A |
| 法軍高層撤離 | 阿布里亞爾（Abrial）、法加爾德（Fagalde）、拉洛朗西（de la Laurencie）、貝特萊米（Berthélemy）夜間已到英國；拉姆齊與阿布里亞爾討論再撤一夜，阿布里亞爾認為不可能 | "the French Admiral held, however, that further evacuation was impossible"（`ellis-16.txt:400`） | A |
| Ramsay 的記述 | 6 月 4 日行動結束；晚上海軍上將 Nord 同意宣告結束，說彈藥已盡，留下的人數很少，主要是非戰鬥人員；當晚撤出約 27,000 人 | "27,000 troops had been evacuated as a result of the night's operation"（Gazette p.3311 第 91 段，圖面確認） | A |
| 法軍投降 | 留下的法軍在 6 月 4 日 09:00 投降；沒有權威的人數紀錄，最詳細的估計約 40,000 | "the remaining French troops surrendered at nine o'clock that morning, June the 4th"（`ellis-16.txt:401-402`）；"No authoritative record of their number is available. The most detailed estimate is that there were approximately 40,000"（`ellis-16.txt:403-404`，原檔後有註腳 4，內容未轉錄進來） | A（時刻）；C（人數，估計值） |
| 行動宣告結束 | 6 月 4 日 10:30 令救援艦隊解散；海軍部電報 14:23 宣告結束 | `ellis-16.txt:413-414`；Gazette p.3311 | A |
| 德方：12:00 | 德第 18 軍（von Salmuth 報告，哈爾德日記）：「敦克爾克已拿下。海岸已到，法軍已走」 | "Dunkirk taken. Coast has been reached, French are gone."（`halder.txt:16504`，原檔 "a) Dunkirk taken. Coast has been' reached, French are gone."） | A |
| 德方：15:00 | 兩名法軍師長（第 25、第 68 師）在敦克爾克被俘；另有數名將領，連同約 4 萬人與大量物資 | "Two French Divisional Commanders (25th arid 68th) have been captured at Dunkirk"（`halder.txt:16543-16544`，OCR：arid = and）；"are claimed together with 40,000 men and immense quantities of materiel"（`halder.txt:16546`，原檔 "40., .000"，OCR 把逗點與句點混入，辨讀為 40,000） | A（德方報告，不是核實值） |
| 德軍進城時刻 | Ellis 與哈爾德都沒有。哈爾德只記 12:00 的報告 | — | 查不到 |

#### 與影片不同之處

1. **26,000 名法軍 6 月 4 日撤走**：Ellis 的數字是 3 日夜至 4 日凌晨共 52,651 人（見第 12 項）。影片的 26,000 應是其中的前半（午夜前 26,476），日期歸在 4 日不對（登船在 3 日夜）。
2. **殿後部隊的番號**：影片說是第 2 輕機械化師與第 68 步兵師。哈爾德記的是第 25 與第 68 師師長被俘（第 25 師是摩托化步兵師，這一句我沒在本機來源查證，是哈爾德原文只寫「25th」與「68th」）。所以第 68 師有兩個來源（影片與哈爾德），第 2 輕機械化師只有影片。建議寫「包括第 68 步兵師」，不寫第 2 輕機械化師。Ellis 在 5 月 28 日提到 2nd Light Mechanised Division 的騎兵在守比利時邊的缺口（`ellis-13.txt:26-28`），與敦克爾克最後守軍無關。
3. **4 萬人**：Ellis 與哈爾德都給 40,000，但 Ellis 明說是「最詳細的估計」，哈爾德記的是德軍的「聲稱」。影片的「4 萬」可用，但必須標為估計。
4. **德軍進城時刻**、**「6 月 4 日被攻陷」**：Ellis 用的是「09:00 投降」，哈爾德 12:00 報告「已拿下」。建議用「6 月 4 日上午」。
5. **#113**：OKW 公報、倫德施泰特與古德里安、曼施坦因的事後評價、丘吉爾演說在本機來源都沒有。哈爾德 6 月 1 日記的是「5 月 10 日開始的作戰現已結束」（`halder.txt:16168-16169`），與影片的氣氛相符，但沒有影片那些措辭。Ellis 有 "So much for the story, propounded later, that Hitler wished to let the British Expeditionary Force escape"（`ellis-15.txt:243-244`），是 Ellis 的看法，不是影片的說法。丘吉爾 6 月 4 日演說是公開文獻，我沒有在本機取得（見「未證實的線索」）。

#### 建議寫進資料

- **日期**：6 月 4 日。
- **標題**：敦克爾克陷落，撤退結束
- **說明（自己寫）**：6 月 4 日凌晨，最後一批盟軍船隻在 03:20 前後離開敦克爾克；上午 9 時，留下的法軍殿後部隊（估計約四萬人）投降，德軍當天宣稱占領港口。英國海軍部下午 14:23 宣告發電機行動正式結束，九天內共撤出三十三萬餘人。
- **可信度**：撤退結束與投降時刻 A；被俘約 4 萬 C（估計值）；影片的 #113 說法 X（本機無來源）。

#### 座標

| 地名 | 原文 | lon | lat | 座標來源 |
| --- | --- | --- | --- | --- |
| 敦克爾克 | Dunkerque | 2.377 | 51.035 | OSM Nominatim |
| 格雷夫林 | Gravelines | 2.127 | 50.987 | OSM Nominatim |
| 拉帕訥 | De Panne | 2.592 | 51.099 | OSM Nominatim |
| 多佛 | Dover | 1.300 | 51.134 | Natural Earth |

#### 查不到的細節

- 德軍進入敦克爾克的確切時刻。
- 被俘法軍的確實人數。
- 殿後部隊的完整番號。
- OKW 公報、倫德施泰特與古德里安等人評語的出處。

---

### 16. 結尾的數字

僅列與 5 月 10 日至 6 月 4 日有關或影片當結論用的項目。

#### 發電機行動

| 數字 | 影片說法 | 來源說法 | 建議 |
| --- | --- | --- | --- |
| 撤出總數 | 338,226 | Ellis 338,226（`ellis-16.txt:449`）；Ramsay 附錄二合計 338,682（Gazette p.3316） | 放 338,226，註明來源 Ellis；A／C |
| 其中英軍 | 215,000 | Ellis 沒給單一數字；分項相加約 198,365（見第 12 項說明，總和與 Ellis 自己的總數差 50）；Ellis 另說含行動前撤出者共 224,320 為 BEF | 不放 215,000；X |
| 行動前先撤出 | 28,000 非戰鬥人員 | 27,936（Ellis，`ellis-16.txt:509`） | 放「約 28,000」，A |
| 英軍陣亡 | 3,500（整個行動） | 本機來源沒有。Ellis 第 23 章給整場戰役英軍傷亡 68,111（`ellis-23.txt:631-632`）；維基百科引 Frieser 與 French：英軍陣亡 3,500–5,000（整場法國戰役，不是行動期間） | 不放「行動期間陣亡 3,500」；X。若要放整場戰役數字，用 Ellis 的 68,111 |
| 法軍陣亡 | 18,000 | 沒有 | X |
| 傷亡總數（英法，敦克爾克戰役） | 約 60,000 | 沒有 | X |
| 法軍被俘 | 約 75,000（里爾與敦克爾克） | 里爾約 34,600 加 350 軍官（僅維基百科）；敦克爾克約 40,000（Ellis 估計）；合計約 75,000，可能是影片自己的加總 | 不放，或標為「兩項估計相加」；B |
| 6 月 4 日投降法軍 | 約 4 萬 | 約 40,000（Ellis 估計；哈爾德記德方聲稱 40,000） | 放，標估計，C |
| 里爾投降 | 35,000 | 約 34,600 士兵加約 350 軍官（僅維基百科引 Clark） | 放，標估計，B |
| 船艦損失 | 6 艘驅逐艦 | Ramsay：英軍驅逐艦 6 沉（Gazette p.3314）；Ellis：228 艘艦船沉沒（`ellis-16.txt:427-428`） | 放「6 艘英軍驅逐艦」，A；不放影片未提的其他分項 |

#### 整場戰役

| 數字 | 影片說法 | 來源說法 | 建議 |
| --- | --- | --- | --- |
| 英軍傷亡 | 6.8 萬，其中約 1 萬陣亡 | Ellis：68,111 人（陣亡、傷重、失蹤、受傷與被俘合計），另 599 人因傷病死亡（`ellis-23.txt:631-633`）。「約 1 萬陣亡」查不到 | 放 68,111，A；不放「約 1 萬陣亡」，X |
| 皇家空軍 | 影片沒說 | Ellis：傷亡 1,526 人；931 架飛機未返航、地面被毀或無法修復（`ellis-23.txt:545-549`） | 影片未提；可備用，A |
| 英軍裝備 | 影片沒說 | Ellis：運往法國火炮 2,794 門，帶回 322（`ellis-23.txt` 約 697-702 表） | 影片未提；可備用 |
| 法軍傷亡 | 20 多萬，陣亡 8.5 萬 | 本機沒有。維基百科（引 Gorce、Quellien）：約 6 萬陣亡、20 萬傷、1.2 萬失蹤；與影片 8.5 萬不合 | 不放影片的 8.5 萬；B（僅維基百科） |
| 法軍被俘 | 154 萬 | 哈爾德 6 月 2 日估計「敵人已損失約 150 萬人，裝備相當於約 70 個師」（`halder.txt:16263-16266`，OCR："has lost about 1,5 million men and equipment equivalent to that of about 70 Divs"），那是德方在戰役中途的估計，不是戰後統計 | 影片數字在本機無來源；B／X |
| 德軍傷亡 | 約 18 萬，陣亡 4.5 萬（後又說約 20 萬） | 本機沒有。維基百科（引 Frieser）：27,074 陣亡、111,034 傷、18,384 失蹤，合計 156,547 | 影片的 4.5 萬陣亡與維基百科的 2.7 萬差很多，不放；X |
| 義大利傷亡 | 6,000 | 維基百科：6,029–6,040（引 Sica 等） | 本章不處理義大利（超出 6 月 4 日）；B |
| 比利時軍傷亡 | 約 2 萬 | 維基百科（引 Dear、Foot、Ellis 1993）：6,093 陣亡、15,850 傷、500 失蹤 | 與影片約 2 萬相近；B |
| 比利時軍被俘 | 20 萬 | 本機沒有 | X |
| 波蘭軍 | 傷亡 5,500、被俘 1.6 萬 | 維基百科：5,500 陣亡或負傷 | B |
| 盟軍總傷亡 37 萬、被俘 175 萬、損兵 226 萬 | 影片自己的加總，不一致（見影片清單） | 沒有 | X |
| 希特勒戰前估計「沒有 100 萬傷亡打不贏」 | 影片說 | 沒有 | X |

#### 說明

- 本機能核對的只有英軍數字（Ellis 第 16、23 章）與德方在戰役中的片面說法（哈爾德）。法軍、比軍、德軍的整場戰役傷亡，本機沒有來源，上網補查也只找到維基百科（引現代專書，未取得）。
- 如果要把整場戰役數字放在結尾畫面，建議只放：英軍傷亡 68,111（Ellis）、發電機行動 338,226 人（Ellis）與德方哈爾德的 150 萬估計（明寫「德方估計」）。其餘寫「數字因來源而異」或不放。

---

### 座標總表（本文用到的地點）

| 地名（中文） | 原文 | lon | lat | 座標來源 | 備註 |
| --- | --- | --- | --- | --- | --- |
| 里爾 | Lille | 3.078 | 50.652 | Natural Earth | |
| 魯貝 | Roubaix | 3.174 | 50.692 | OSM Nominatim | |
| 圖爾寬 | Tourcoing | 3.161 | 50.724 | OSM Nominatim | |
| 貝蒂訥 | Béthune | 2.639 | 50.531 | OSM Nominatim | |
| 拉巴塞 | La Bassée | 2.805 | 50.532 | OSM Nominatim | |
| 艾爾（利斯河畔） | Aire-sur-la-Lys | 2.396 | 50.638 | OSM Nominatim | |
| 格雷夫林 | Gravelines | 2.127 | 50.987 | OSM Nominatim | |
| 阿拉斯 | Arras | 2.783 | 50.283 | Natural Earth | |
| 加來 | Calais | 1.833 | 50.950 | Natural Earth（France） | 同名美國 Calais 已排除 |
| 布洛涅 | Boulogne-sur-Mer | 1.612 | 50.726 | OSM Nominatim | |
| 敦克爾克 | Dunkerque | 2.377 | 51.035 | OSM Nominatim | |
| 阿茲布魯克 | Hazebrouck | 2.536 | 50.723 | OSM Nominatim | |
| 拉帕訥 | De Panne | 2.592 | 51.099 | OSM Nominatim | |
| 菲爾訥 | Veurne（Furnes） | 2.662 | 51.072 | OSM Nominatim | |
| 多佛 | Dover | 1.300 | 51.134 | Natural Earth（UK） | 在地圖範圍（東經 0.3–8.8）內，緯度 51.1 也在範圍內 |
| 伊珀爾 | Ieper | 2.885 | 50.852 | OSM Nominatim | |
| 科特賴克 | Kortrijk | 3.266 | 50.828 | OSM Nominatim | |
| 梅嫩 | Menen | 3.167 | 50.794 | OSM Nominatim | |
| 蒂爾特 | Tielt | 3.327 | 51.000 | OSM Nominatim | |
| 馬爾德海姆 | Maldegem | 3.445 | 51.209 | OSM Nominatim | |
| 奧斯坦德 | Oostende | 2.919 | 51.226 | OSM Nominatim | |
| 布魯日 | Brugge | 3.230 | 51.220 | Natural Earth | |
| 讓特 | Gent | 3.700 | 51.030 | Natural Earth | |
| 聖奧梅爾 | Saint-Omer | 未取得 | 未取得 | Nominatim 回應 code 629 連續失敗；Natural Earth 檔無此地 | 需補 |
| 朗斯 | Lens | 未取得 | 未取得 | 同上 | 需補 |
| 魯瑟拉勒 | Roeselare | 未取得 | 未取得 | 同上 | 需補 |
| 紐波特 | Nieuwpoort | 未取得 | 未取得 | 同上 | 需補 |
| 澤布呂赫 | Zeebrugge | 未取得 | 未取得 | 同上 | 需補（本文未用到） |

上述 Nominatim 取得的座標都是城鎮中心，不是戰場或橋的確切位置。以上地點除多佛外都在地圖範圍內（0.3–8.8E、48.5–53.6N）。

---

### 來源一覽

| 代號 | 來源 | 性質 | 網址或位置 |
| --- | --- | --- | --- |
| ELLIS-9 | Ellis 第 9 章（5 月 23–24 日，運河線） | 官方戰史 | `src/ellis-9.txt`；https://ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/UK-NWE-Flanders-9.html |
| ELLIS-10 | Ellis 第 10 章（布洛涅與加來） | 官方戰史 | `src/ellis-10.txt` |
| ELLIS-11/12/13/14/15/16 | Ellis 第 11 至 16 章（發電機行動與撤退） | 官方戰史 | `src/ellis-11.txt` … `ellis-16.txt` |
| ELLIS-23 | Ellis 第 23 章（結論與傷亡） | 官方戰史 | `src/ellis-23.txt` |
| ELLIS-SUPP | Ellis 補充篇（德軍計畫與停止令） | 官方戰史 | `src/ellis-Supp.txt`（協調者重抓版，1,080 行）；https://ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/UK-NWE-Flanders-Supplement.html |
| HALDER | 哈爾德日記，美軍英譯本（OCR） | 一手史料 | `src/halder.txt`；https://archive.org/details/HalderWarJournal |
| BELGIUM-4 | 比利時外交部官方報告第 4 章 | 官方報告 | `src/belgium-4.txt`；https://www.ibiblio.org/hyperwar/UN/Belgium/Belgium_1939-40/Belgium-4.html |
| RAMSAY | Ramsay 的 Despatch，London Gazette 增刊 38017（1947 年 7 月 17 日，頁 3295–3318） | 官方文件（海軍） | https://www.ibiblio.org/hyperwar/UN/UK/LondonGazette/38017.pdf（掃描圖，我用 OCR＋看圖片讀取，頁面圖與 OCR 文字存在我的暫存資料夾，不在專案內） |
| WIKI-LILLE | Siege of Lille (1940) | 維基百科（線索） | https://en.wikipedia.org/wiki/Siege_of_Lille_(1940)（用 MediaWiki API 取純文字） |
| WIKI-BOF | Battle of France（infobox 傷亡） | 維基百科（線索） | https://en.wikipedia.org/wiki/Battle_of_France（用 API 取 wikitext 開頭） |

網路搜尋找過但**沒有採用內容**：Directive 13 全文（只找到片段）；里爾投降的法方檔案（SHD 數位館藏有若干條目，但我沒有打開）。

---

### 未證實的線索（我記得或搜尋時看到，但沒有找到可核對的出處；與上面正文分開）

1. **Directive 13（Weisung Nr. 13）**：我記得日期是 5 月 24 日、內容要空軍殲滅盟軍並阻止其渡海；搜尋結果（Spartacus Educational、維基百科的摘述）只有片段與轉述，沒有取得全文。
2. **倫德施泰特 5 月 24 日 12:45 或晚間發出的停止令時刻**：我記得有「12:45」這個說法；本機來源只有 Ellis 的「約 11:30 希特勒到場」，沒有發令時刻。
3. **德國國防軍公報（OKW）稱敦克爾克是「歷史上最大的殲滅戰」**：我記得是 6 月 4 日或 5 日的公報用語（Wehrmachtbericht），沒有找到原文。
4. **丘吉爾 6 月 4 日下議院演說的「拯救的奇蹟」（deliverance）與「戰爭不是靠撤退贏的」**：我記得；演說全文沒有在本機取得，可在 Hansard 或官方文件核對。
5. **里爾守軍獲德軍給予軍禮（honours of war）**：維基百科寫到，說 Wäger 因此受申斥；我沒有找到其他來源。
6. **敦克爾克德軍進城時刻**（約上午 10:30）：我記得有這個說法，沒有出處。
7. **法第 25 摩托化步兵師與第 68 步兵師在敦克爾克投降、師長被俘**：哈爾德記下兩位師長被俘（第 25、第 68 師）；第 25 師的名稱（摩托化步兵師）是我的記憶，哈爾德沒寫。
8. **第 2 輕機械化師在敦克爾克的最後戰鬥**：影片說法，我沒有找到來源。
9. **Ellis 第 15 章 "lost nearly fifty percent of his armoured strength"**（`ellis-15.txt:140`）：行號是我讀到的位置，未對照腳註查明損失數字的基準日期。

---

## 還沒做到的

- 色當三個渡口各由哪個師負責、各時刻，以及迪南與烏鎮（Houx）的渡口分工，只有維基百科轉引的專書（Frieser、Mary），沒有取得原書。
- 古德里安 5 月 17 日被解職又復職、戴高樂第二次進攻的地點，本機全文沒有；法國國防部的網頁自動程式讀不到，需要用瀏覽器開。
- 里爾包圍圈的投降日期、人數與指揮官只有維基百科。
- 荷蘭投降的各個鐘點與簽字地點，只有 waroverholland.nl 等二手網站；沒有查證 5 月 14 日用的是荷蘭時間還是德國時間。
- London Gazette 上 Ramsay 的報告是掃描圖，助手用文字辨識讀出並看過關鍵幾頁的圖，我自己沒有逐頁看圖。
- 整場戰役法、比、德三方的傷亡與俘虜數字沒有可核對的來源，資料裡沒有放。
