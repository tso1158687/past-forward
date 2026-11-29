# 參與感的參考：別人怎麼讓歷史地圖好看、讓人想回來

**狀態：2026-11-29 的調查筆記，不是史料。這份文件不支持任何寫進資料的事實；它是「要不要、怎麼加一點玩的成分」的參考。**

起因：使用者看過兩章後覺得成品不錯，但少了點娛樂性，看完一次就沒了（decisions U37）。
我派了兩位助手上網找類似作品與相關的做法，下面是他們的筆記，內容照原樣收錄，只調整了標題層級。

怎麼讀這份文件：

- 每一項後面標的「已打開確認」是**助手**自己開過頁面；「只看到搜尋摘要」「打不開」的不要當成事實引用。
- 我自己另外用瀏覽器開過、確認和助手描述相符的有五個：WarAtlas（含它的每日猜題面板）、TASS 的 1812、Purdue 的 OPMAPS、Project '44、Flourish 的 Draw the Line。其餘我沒有複查。
- 效果的證據很薄：只有 WarAtlas 找到觀眾留言；「先猜能幫助記憶」的研究是課堂實驗，不是歷史互動頁。影片頻道的敘事手法沒有查到創作者本人的說法，中文圈的頻道沒有查到可用的資料。
- 助手只讀網頁，沒有下載或保存任何檔案。

用到這份筆記的決定：先在法國一章試做「先猜再揭曉」與改寫開場（U37、D85 至 D87）。沒有做的方向列在 [decisions.md](../decisions.md) 的 U37。

---

## 第一部分：網頁上的互動歷史地圖與歷史敘事作品

調查範圍：可互動的歷史地圖、戰役地圖、資料視覺化敘事。只讀網頁，未下載任何檔案。
「已打開確認」＝我用瀏覽器面板實際載入該網址並讀到頁面文字或截圖；但我沒有逐一拖時間軸或點擊每個功能，所以「機制」欄中沒親眼操作到的部分，已標明資料來源是頁面文字或製作者／報導的描述。

### 作品清單（12 個）

#### 1. Ulysses S. Grant: His Key Battles（Axis Maps，為 History 頻道製作）
- 網址：https://grant.axismaps.io/ （嵌入於 https://www.history.com/shows/grant/interactives/ulysses-s-grant-battle-map ）；製作說明 https://axismaps.com/projects/grant
- 製作者：Axis Maps（為 History Channel 紀錄片「Grant」）
- 狀態：已打開確認（直接打開 iframe 網址，讀到頁面文字與封面截圖；地圖底圖在我的視窗中沒完整渲染，捲動動畫未親眼看到）
- 看到的東西：封面寫「Scroll to start」，往下捲依序出現一場場戰役，每站有日期、地點、勝負標籤、一小段故事，再有「LEARN MORE」展開兵力、將領、傷亡數字。
- 手法：(a) 捲動驅動：往下捲就推進故事，鏡頭自動平移、放大到戰場；(b) 部隊移動用動畫路徑；(c) 每場戰役結束有爆炸動畫與勝負色標（來源：Axis Maps 專案頁描述，我未親眼看到動畫）；(d) 「Learn More」側欄把深度資料（兵力、傷亡、照片）收起來，主線保持精簡；(e) 戰役文字由 CSV 載入，便於改稿。

#### 2. WarAtlas（war-atlas.org）
- 網址：https://www.war-atlas.org/ （waratlas.vercel.app 會 308 轉址到此）
- 製作者：頁面與報導都沒寫名字；HN 討論中作者自稱是「晚上週末做的專案，用 Claude 協助做」（出處見下）
- 狀態：已打開確認（截圖：深色世界地圖＋紅色戰役點＋底部時間軸＋播放鈕）
- 看到的東西：地圖顯示約 1.4 萬場戰役，底部有播放鈕、1x/2x/4x/10x 速度、按時代分色的時間軸、2D/3D 切換；上方有 Guided Tours、Play、About、This Day、Near Me、Stats。頁面標題直接叫「Wordle for History」。
- 手法：(a) 每日猜戰役遊戲：三輪，在地圖上點位置猜戰役在哪，依距離計分（像 GeoGuessr），有連續天數紀錄（頁面文字原文）；(b) 「This Day」（歷史上的今天）與「Near Me」（離我最近的戰役）給回訪理由與個人連結；(c) Guided Tours 把資料做成策展路線（二戰轉折點、拿破崙戰爭等）；(d) 時間軸可播放變速；(e) 隱藏快捷鍵「t」可關閉疊層（作者在 HN 回覆）。
- 觀眾反應：HN 討論 186 分、26 則留言（透過鏡像站讀到，我沒看到原站）。稱讚：畫面酷、時間軸看起來很吸引人、資料來源有寫明。抱怨：深灰黑底讓邊界看不清、Firefox 當機或吃記憶體、疆界與傷亡數字有錯、遺漏部分衝突、文字疊層雜亂。出處：https://hn.nuxt.dev/item/48863080

#### 3. Project '44（Canadian Research and Mapping Association）
- 網址：https://map.project44.ca/
- 製作者：Canadian Research and Mapping Association（共同創辦人 Drew Hannen、Nathan Kehler，出處 Mapbox 部落格）
- 狀態：已打開確認（載入後看到 Mapbox 底圖、右側單位清單、底部時間軸與播放鈕、首次進入的教學提示；部隊與戰線資料當下仍顯示「Loading Status」，我沒等到完整載入）
- 看到的東西：1944 年 6 月 6 日諾曼第的地圖，右邊按國家列出數百個單位（如加拿大第 1 傘兵營），下方可播放的日期時間軸（1943 年 7 月至 1945 年 5 月）。
- 手法：(a) 單位層級的逐日追蹤：點某個部隊看它的位置（頁面單位清單）；(b) 戰地日誌（war diary）摘錄與照片與地圖連結（Mapbox 部落格描述，我沒親眼點到）；(c) 首次進入有教學提示（頁面文字原文「Need help? …tutorial」）；(d) 靠 Patreon 與捐款維持（頁面有捐款提示）；3D 地形（Mapbox 描述）。
- 觀眾反應：只找到 army.ca 論壇一則（單一網友稱讚、適合歷史愛好者，沒有其他回覆）https://army.ca/forums/threads/project-44-recreates-the-battle-of-normandy-online.132955/ ；Reddit/HN 上沒找到。

#### 4. 1812: When Napoleon Ventured East（TASS 俄通社）
- 網址：https://1812.tass.ru/en
- 製作者：TASS 俄羅斯通訊社；設計開發 Anton Mizinov 等（出處：Information is Beautiful 得獎頁與搜尋摘要）
- 狀態：已打開確認（讀到整頁章節目錄與開場文字、封面截圖；3D 地圖的捲動動畫我沒親眼看到）
- 看到的東西：以明納（Minard）地圖為起點，章節目錄 14 章左右（渡涅曼河、斯摩棱斯克、波羅金諾、莫斯科大火、別列津納河、「代價」等）；開場說明「路線畫在現代地圖上，高度柱代表兵力」。
- 手法：(a) 章節目錄＋長文敘事，每章對應地圖上的一段路線；(b) 把經典靜態圖變成 3D 擠出（高度＝兵力），隨捲動逐段畫出（搜尋摘要描述，我未親眼看到）；(c) 開頭提問式鉤子：「拿破崙真的損失 90% 兵力嗎？為什麼？」；(d) 雙語（英／俄）。曾獲 2017 年 Information is Beautiful「環境與地圖」類獎項（報導）。

#### 5. The Fallen of World War II（Neil Halloran）
- 網址：https://www.neilfilms.com/ww2/ （fallen.io/ww2 轉址至此）
- 製作者：Neil Halloran（編導、程式、旁白一人包辦）；音樂 Andy Dollerson
- 狀態：已打開確認（讀到頁面文字與入口截圖：「Interactive」或「YouTube」二選一）；互動版本我沒有實際播放
- 看到的東西：18 分鐘的資料紀錄片，入口讓觀眾選互動版（電腦）或 YouTube 版（手機）。
- 手法：(a) 線性旁白，但在關鍵時刻暫停，讓觀眾自己進入圖表探索數字（頁面原文）；(b) 用尺度比喻讓大數字有重量（報導：Halloran 在特定時刻提醒觀眾這代表多少人，來源 BuzzFeed/Vice 搜尋摘要，我未開啟全文）；(c) 配樂與敘事節奏。
- 觀眾反應：頁面自稱發行後「觀看數千萬次，並用於世界各地課堂」；2015 年剛發行時報導稱短時間 400 萬次觀看（BuzzFeed News 搜尋摘要，我沒開全文）：https://www.buzzfeednews.com/article/hayesbrown/world-war-ii-deaths

#### 6. OPMAPS: Operation Barbarossa（Purdue 大學，Matei 與 Kirchubel）
- 網址：https://adr.cla.purdue.edu/opmaps
- 製作者：Sorin Adam Matei、Robert Kirchubel（兩位博士）
- 狀態：已打開確認（讀到頁面文字與截圖；地圖本體在頁面下方，我只看到說明區，沒操作）
- 看到的東西：斯摩棱斯克戰役（1941/7/10 至 9/10）德蘇部隊移動，資料出自 OKW 每日作戰圖與 Glantz 著作；說明區先下一個史觀結論（這場仗比傳統說法難打），再給控制項。
- 手法：(a) 依國家、兵種（步兵、摩托化、裝甲、騎兵…）勾選過濾；(b) 平均移動向量箭頭，可切四種計算方法；(c) 可用經緯度或單位番號搜尋；(d) 先給論點再讓人用地圖驗證。與本專案最像（逐日、單位級、史料來源明確），但沒有導覽與娛樂元素。

#### 7. NUKEMAP（Alex Wellerstein）
- 網址：https://nuclearsecrecy.com/nukemap/
- 製作者：Alex Wellerstein（歷史學者）
- 狀態：已打開確認（讀到頁面選單與預設城市／當量清單；我沒按引爆）
- 看到的東西：步驟 1 拖動標記或選預設城市（含廣島、長崎、特里尼蒂）、步驟 2 選當量（從 Davy Crockett 到 Tsar Bomba）、再按「detonate」。
- 手法：(a) 讓使用者把歷史事件套到「自己熟悉的地點」（個人化投射）；(b) 兩步操作＋一顆大紅鈕，零學習成本；(c) 預設選項本身就是微型歷史清單。
- 觀眾反應：Wellerstein 2022 年文章稱累計 4880 萬瀏覽，平均每位訪客「引爆」約 5 次，流量來自 Reddit 與新聞報導、並在二戰紀念日出現高峰（出處為搜尋摘要，我沒開全文：https://blog.nuclearsecrecy.com/ ；相關報導 https://thebulletin.org/2017/07/nukemap-creator-alex-wellerstein-puts-nuclear-risk-on-the-radar/ ）。

#### 8. TimeGuessr
- 網址：https://timeguessr.com/
- 製作者：頁面沒寫（只有聯絡信箱）；不確定
- 狀態：已打開確認，但只看到首頁（單人、多人、每日挑戰三個入口），沒有實際玩
- 手法（來自 App Store 與報導描述）：猜一張歷史照片的拍攝地點與年份，兩項各 5000 分；有每日挑戰；多人對戰。留言：chess.com 論壇有人說它可能是自己玩過的每日遊戲中最好玩的（單一來源）：https://www.chess.com/clubs/forum/view/timeguessr?lc=1 ；App Store 約 4.9 分、43 則評分。

#### 9. Globe of History
- 網址：https://globeofhistory.com
- 製作者：HN 發文者 yamsasson（Show HN）
- 狀態：已打開，但只看到載入畫面與「Showing events from 2000 to 2025」時間範圍文字；沒看到完整地球
- 手法（來自 Show HN 說明）：3D 地球上標出 5000+ 事件、用時間範圍選取、事件分類上色，目標是展示事件「密度與連續性」。HN 該串只有 3 分、無留言，沒有觀眾反應可引。出處：https://hn.svelte.dev/item/45738662

#### 10. American Battlefield Trust 動畫戰役地圖
- 網址：https://www.battlefields.org/learn/maps/animated-battle-maps
- 製作者：American Battlefield Trust，Wide Awake Films 製作
- 狀態：只讀到列表頁文字（已打開頁面；沒點進任何一張動畫地圖）。頁面列出 12 張命名地圖（獨立戰爭、1812 年戰爭、南北戰爭）。
- 手法（頁面自述）：影片化的動畫地圖，結合「live action video」與敘事；本質上是看的，不是操作的。我無法確認個別地圖的互動方式。

#### 11. OUP「Great Battles」互動地圖
- 網址：找不到地圖本體網址；說明文章 https://blog.oup.com/2021/10/mapping-the-great-battles-interactive-map/
- 製作者：Oxford University Press（文章作者為 OUP 行銷人員 Sarah Butcher）
- 狀態：只讀到說明文章，沒找到也沒打開地圖本體。依文章：10 場戰役（公元前 480 年到二戰），每場連到「戰役遺產」內容；有讀者留言指出 Agincourt 標記位置錯誤，編輯回覆已更正。

#### 12. ABMC 二戰互動時間軸
- 網址：不確定（2013 年新聞稿沒給網址；另有 https://abmc.gov/multimedia/interactive 出現在搜尋結果，我沒打開）
- 製作者：American Battle Monuments Commission
- 狀態：只讀到新聞稿；打不開地圖本體、不確定現在是否仍在。依新聞稿：可依時間或地理瀏覽事件，並把安葬於 ABMC 墓園的個人放進戰爭脈絡。

### 歸納：手法類型

1. **每日挑戰／猜謎遊戲化**：把「看資料」改成「猜一個答案」，有分數、連續天數、可分享成績。作品：WarAtlas（猜戰役位置、依距離計分、連續天數）、TimeGuessr（猜地點＋年份、每日挑戰）。
2. **捲動驅動的敘事導覽**：使用者只做一件事（往下捲），鏡頭與動畫自動演出，章節有開頭鉤子與勝負收尾。作品：Grant 戰役圖、TASS 1812（依章節）。
3. **暫停讓人動手探索的線性敘事**：旁白帶著走，關鍵處停下來讓人鑽進資料。作品：Fallen of WW2（頁面明寫）；Grant 的「Learn More」側欄是輕量版。
4. **個人化投射／在地連結**：把歷史放到使用者熟悉的位置或時間。作品：NUKEMAP（選自己的城市引爆）、WarAtlas（Near Me、This Day）、ABMC（把個人放進戰爭脈絡，僅新聞稿描述）。
5. **單位層級的深度追蹤與一手史料**：點到某個具體部隊或人，看日誌摘錄、照片。作品：Project '44（戰地日誌）、OPMAPS（兵種過濾、移動向量）、ABMC（個人）。
6. **策展路線（Guided Tours）與主題入口**：先替使用者挑好路線，降低「不知道看什麼」。作品：WarAtlas（Guided Tours）、Grant（依戰役順序）、TASS 1812（章節目錄）。
7. **數字的尺度化／視覺比喻**：把大數字做成可感知的形狀。作品：TASS 1812（高度柱＝兵力）、Fallen of WW2（提醒觀眾數字代表多少人，報導描述）、NUKEMAP（爆炸範圍疊在自己的城市）。
8. **先下論點再讓人用工具驗證**：說明區先給史觀結論，再給控制項。作品：OPMAPS。

### 觀眾反應彙整

- 有具體留言可引的只有 WarAtlas（HN 26 則，見作品 2）。正面是「視覺好看、時間軸吸引人、來源透明」；負面集中在可用性（對比度、瀏覽器效能）與資料正確性（疆界、傷亡）——代表「好玩」之後，觀眾立刻會挑錯，史料可靠度本專案已有優勢。
- NUKEMAP、Fallen of WW2 有流量數字（見上），但沒找到評論文字。
- Grant、TASS 1812、OPMAPS、Project '44（除一則論壇留言）、Globe of History、TimeGuessr（除一則論壇留言）：沒找到討論串。Reddit 原站我抓不到（連線被擋或 SSL 錯誤），沒讀到任何 Reddit 討論。

### 沒做到／限制

- 沒有親手拖時間軸、點戰役、玩遊戲；機制多來自頁面文字、製作者說明或報導，已逐項標註。
- 搜尋時一度看到 Reddit r/Maps 的「Interactive map of World War 2」串（有拖時間軸更新戰線的互動地圖），但連線失敗，沒找到作品名稱，所以沒列入。
- 影片類（EmperorTigerstar 的逐日動畫、Gizmodo 轉載）依指示不列。

---

## 第二部分：戰史影片的敘事手法，與「不是遊戲、但有玩的成分」的作品

調查日期 2026-11-29。方法：WebSearch＋WebFetch（只讀網頁，未下載任何檔案）。約 33 次搜尋／開頁。
標記說明：【已打開確認】＝我實際讀到頁面內容；【只看到搜尋摘要】；【打不開】。

### 重要限制（先講）
- YouTube 頻道頁（Real Time History、Kings and Generals）WebFetch 只讀到頻道名稱，讀不到簡介或影片；所以 A 類「敘事手法」大部分**無法**從頻道本身確認，只能引用第三方文章。找不到任何創作者談「開場懸念、節奏」的訪談（搜尋過 Epic History TV、Real Time History、Oversimplified，皆落空）。
- recapio 那頁（"How History Animators Make Their Maps"）只有標題，摘要沒載入，內容不明。
- 中文圈：搜尋只找到 B 站影片列表的搜尋摘要，沒有打開任何中文頻道的頁面，也找不到繁體中文的戰役地圖動畫頻道。

### A. 戰史地圖影片頻道（7 項，其中真正讀到手法的只有 3 項）

1. **Epic History TV**（創辦人 Toby Groom）【已打開確認：訪談文章】
   https://militaryhistorynow.com/2016/01/11/back-to-the-future-how-epic-history-tv-is-re-inventing-the-war-documentary
   讀到：單集 15–20 分鐘、每月一集；旁白由專業播音員（Charles Nove）；WWI 系列按年推進；地圖是「所有影片的基礎」，再疊動畫細節，並混用檔案照片與插圖；腳本、動畫、音效、配音指導都是作者一人包辦。他自述走「大局」路線，不走「由下而上、個人傳記」的潮流。
   可借用：地圖為骨幹、專業聲音旁白帶出史詩感；固定短篇幅與固定節奏的連載。
2. **The Great War（後延伸 Real Time History）**【已打開確認：Wikipedia】https://en.wikipedia.org/wiki/The_Great_War_(YouTube_channel)
   讀到：每週一集，重現「100 年前同一週」的事件（2014–2018）；固定單元：「Out of the Trenches」回答觀眾提問（2019 起改月更長集）、「Who Did What」講名人行動、國家概覽、武器技術、戰場實地走訪；季度總結集。
   可借用：「按真實時間推進」的追劇感；固定單元＋觀眾問答的回訪機制。
   Real Time History 本身：YouTube 頁【只讀到頻道名】；Patreon 頁【只看到搜尋摘要】說它與 The Great War 同屬長篇歷史紀錄片製作方。https://www.patreon.com/cw/realtimehistory
3. **Animated War Mapper**（頻道本身沒打開）【已打開確認：一篇推薦文章，非頻道頁】
   https://www.operationbarbarossa.net/had-enough-of-animated-wwii-map-videos-that-dont-go-into-any-real-depth-or-detail-on-the-really-large-campaigns-well-an-excellent-new-youtube-channel-the-animated-war-mapper/
   讀到：以巴巴羅薩行動為題的多集系列，先做北方集團軍；第 2 集逐日涵蓋 1941/6/22–7/1；文章稱地圖「清楚且詳細」、結構好，新手與專家都適用。文章未談旁白風格。
   可借用：和本專案最像（逐日、地圖為主）；用「集」拆成戰區／階段。
4. **Emperor Tigerstar（Derek Van Hise）**【已打開確認：密蘇里州大學系部落格】https://blogs.missouristate.edu/history/2017/11/02/derek-van-hise-emperor-of-maps/
   讀到：2009 年起做動畫歷史地圖，100+ 支；動機是「誰擁有什麼」放進視野；文章沒談製作或敘事技巧。價值有限。
5. **Kings and Generals**：YouTube 頁【只讀到頻道名】；Wikipedia 頁 404、Patreon 只在搜尋結果出現。技巧未確認。
6. **Oversimplified**：只有搜尋摘要（第二手、疑似 AI 摘要）說用 Photoshop／After Effects 做鳥瞰戰況圖與角色動畫；Wikipedia 頁 404。【只看到搜尋摘要】，不採信細節。
7. **Hunt 档案（老亨特，B 站）**【只看到搜尋摘要】：標題顯示做「中途島三部曲（戰前部署／決策／戰後）」「巴巴羅薩：明斯克與斯摩棱斯克」等分部戰役復盤。是否用地圖動畫不明。https://www.bilibili.com/video/av116815392933664/ （搜尋結果給的連結，我沒打開）

A 類補充（非戰史，通用腳本方法，第二手）：Vidpros 訪談編劇 George Blackman，提到每段「鋪陳—張力—兌現」循環來診斷留存曲線（只看到搜尋摘要）https://vidpros.com/insiders/george-blackman-youtube-scriptwriting/

### B. 「不是遊戲但有玩的成分」的作品（實際打開 5 項＋1 項被擋）

1. **Attentat 1942**（查理大學團隊＋捷克科學院歷史學家）【已打開確認：Game Developer 訪談】
   https://gamedeveloper.com/business/road-to-the-igf-czech-academy-of-sciences-i-attentat-1942-i-
   看到：2018 IGF 敘事獎提名；虛構但依研究與真實證詞寫成的「訪談」；現代彩色訪談＋黑白檔案影片＋漫畫式回憶三層畫面；玩家在對話與小遊戲中做有分量的選擇；歷史學家從一開始就寫對話樹。機制：人物視角＋決策。（這是遊戲，但可借「三層呈現」。）
2. **The Immigrant Experience**（Experience Magazine，Dan Zedek 帶領，歷史學家 Gráinne McEvoy）【已打開確認：Storybench 文章】
   https://www.storybench.org/?p=9950
   看到：八個合成角色走過不同年代的美國移民法；第二人稱「你」面對岔路（留下或搬家）；選項是按鈕連到下一張卡，附「愛情 vs 金錢」之類取捨圖示；進度條顯示 8–15 步。機制：視角代入＋有限步數的分支。（搜尋摘要另稱設計者刪掉「沒得選」的選項；該句我沒在頁面確認。）
3. **Fort McMoney**（David Dufresne，NFB／ARTE）【已打開確認：MIT Open Doc Lab 頁】https://opendoclab.mit.edu/interactivejournalism/fort_mcmoney.html
   看到：「紀錄片遊戲」，虛擬分身城市起始與真實 Fort McMurray 對齊；玩家採訪居民、投票公投，後果以 SimCity 式模擬呈現；分四集每四週一集；導演當「遊戲主持人」。機制：決策＋模擬後果＋定期更新。
4. **Draw the Line（Flourish 模板）**【已打開確認】https://flourish.studio/blog/draw-the-line-chart/
   看到：折線圖隱藏一段，觀眾先猜再揭曉；可依猜得多準顯示客製訊息與平均誤差；文中稱它由 NYT「You Draw It」帶起。機制：先猜後揭曉。
5. **They Draw It**（Northwestern Knight Lab＋MidwestUncertaintyCollective）【已打開確認】https://mucollective.northwestern.edu/theydrawit
   看到：用 Google 試算表資料產生可嵌入的 You Draw It 圖（目前限時間序列折線）。頁面沒引用任何學習效果研究。
6. **Parable of the Polygons**（Nicky Case＋Vi Hart）【已打開確認】https://ncase.me/polygons/
   看到：拖曳不開心的方塊、跑自動模擬、滑桿調偏見、沙盒、解謎。機制：可玩的「可探索解釋」。
7. **NYT「You Draw It」**：nytimes.com 被工具擋，【打不開】；只靠 Flourish／GitHub 搜尋摘要知道它存在。
8. **Google Arts & Culture「Guess the Line」**【已打開確認】https://artsandculture.google.com/experiment/guess-the-line/ogH0ouxdq_sR6w?hl=en 是畫圖給 AI 猜、可收集卡片的遊戲；與歷史關聯弱，僅作「收集卡片」參考。
9. Smithsonian 報導的「每日藝術猜題」類 Wordle 遊戲：頁面 403，【打不開】，只有搜尋摘要標題，不採用。

補充文章：CJR 訪談 Nicky Case（可探索解釋）【已打開確認】https://www.cjr.org/q_and_a/could_explorable_explanations_help_tell_a_new_kind_of_story.php ：主張讓讀者「自己重建概念」、可測試假設、與系統雙向對話；也有 Columbia 教授提醒新聞重在脈絡不在預測；非程式人員缺工具是門檻。

### B 類研究／設計文章

1. Pan & Rivers (2023), "Metacognitive awareness of the pretesting effect improves with self-regulation support", Memory & Cognition。https://pmc.ncbi.nlm.nih.gov/articles/PMC9839203/ 【已打開確認（只讀前 100,000 字元）】。主張：在學習前先作答（預測試）能增進記憶，但學習者通常不相信；五個實驗中，要靠績效回饋、提醒自己當初的預測、提示回想成績，才會察覺它的好處。
   設計含義：猜測題要把「你猜的」與「實際」並排，才讓人感覺有學到。
2. Springer Educational Psychology Review 2023 文獻回顧（doi 10.1007/s10648-023-09814-5）。【只看到搜尋摘要】（Springer 連結被導到驗證頁）：結論是預問／預測試通常能促進學習，但幅度因流程與評量方式而異。
3. 2025 年 pretesting 與回饋時機研究（PMC12292081）【只看到搜尋摘要】（頁面是機器人驗證）：即時回饋優於延遲回饋，延遲 24–48 小時仍有較小的預測試效果。
注意：以上是教育心理學的實驗室／課堂結果，不是針對歷史互動頁；我沒找到「歷史新聞互動專題的猜題對參與度」的專門研究。

### 可用在純前端、不做遊戲的歷史地圖作品的點子（8 個）

1. **先猜再揭曉的戰線**：切到某一天前，問「你覺得 X 軍團今晚推進到哪？」讓使用者在地圖點一下，再揭曉史實位置並顯示距離誤差（來源：Draw the Line／You Draw It；Pan & Rivers 說明要顯示猜測與實際並排）。不計分、可略過，保持「非遊戲」。
2. **「你是指揮官」只做三選一、再揭史實**：在 3–4 個關鍵時刻（例如決定繞道或強攻）給選項，揭曉後說明真正的決定與後果；不模擬分支（來源：Immigrant Experience 的有限步數＋取捨圖示；Fort McMoney 只借「決策」概念，不做模擬）。
3. **第二人稱的小人物視角線**：除了導覽，另開 2–3 條合成或真實個人的路徑，走到的每一站標出他當天在地圖上的位置（來源：Immigrant Experience 的人物＋「你」；Attentat 的證詞式人物）。注意本專案的史料規則：合成角色要標明，不能當史實。
4. **三層呈現的說明卡**：現代地形／檔案照片或地圖／口述或日記摘錄三層切換（來源：Attentat 1942 的三層畫面）。
5. **「真實時間」連載感**：用「X 天前的今天」式提示或可訂閱的每日一格（來源：The Great War 的「100 年前同一週」每週重現）。純前端可用日期對照在首頁顯示。
6. **固定單元＋讀者提問型 FAQ**：地圖外加「Who did what」人物單元、「為什麼這樣走」問答（來源：The Great War 的固定單元與 Out of the Trenches）。
7. **章內小目標／收集**：看過的事件、部隊、城市在側欄打勾（本機 localStorage），完成度當作回訪理由（來源：Google Guess the Line 的卡片收集概念；Immigrant Experience 的進度條）。關聯偏弱，是類比。
8. **可探索解釋的小面板**：例如滑桿「補給線拉長多少公里，推進速度會如何」，用簡化模型展示因果（來源：Parable of the Polygons、CJR 訪談；注意史料規則，模型需標為示意）。
9. **旁白與配樂版**：提供選擇性的專業旁白導覽（來源：Epic History TV 靠專業播音員旁白）。成本較高，列為選項。
10. **逐集拆章**：把每章拆成 3–5 個「集」，每集有獨立開場問題（來源：Animated War Mapper 分戰區系列；Hunt 档案三部曲，後者僅搜尋摘要）。

### 我最不確定的兩項
1. A 類的敘事手法（開場懸念、節奏、片尾）：沒有創作者本人說法，上面多是第二手結構觀察；Kings and Generals、Oversimplified、Real Time History 的技巧未確認。
2. 研究效果能否推到「歷史地圖互動」：兩篇研究只讀到摘要或前段，且是學習實驗；NYT You Draw It 被擋、沒看到實物。
