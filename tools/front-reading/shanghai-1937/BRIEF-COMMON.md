# 淞滬會戰一章：查證助手共用須知

你在替一個互動式歷史地圖專案（下面的路徑都從專案根目錄算起）做史料查證。
第四章是 **1937 年淞滬會戰，8 月 13 日至 11 月 12 日**（閘北與虹口開戰、日軍在吳淞與川沙口登陸、羅店、蘊藻浜、大場、蘇州河、金山衛登陸、國軍撤出上海）。
專案的規矩是：畫面上每個事件、每筆部隊位置都要對得上「讀得到原文的來源」，查不到的照實標成估計，**絕不編造**。
這一章沒有參考影片，也沒有逐日的態勢圖集；候選事件清單來自維基百科，只是線索，全部要另外查證。

回報與文件一律用繁體中文、台灣用詞。

## 已經放在本機、可以直接搜尋的全文

資料夾：`/tmp/pf-shanghai-1937/fulltext/`（不在專案裡；不要搬進專案）

| 檔案 | 內容 | 性質 | 線上網址 |
| --- | --- | --- | --- |
| `frus/frus1937v03.txt` | 美國國務院《Foreign Relations of the United States 1937》第三卷（遠東）。每份文件的第一行是 `=== [卷] DOC 編號 \| 日期 \| 發文者→收文者`。談上海戰事的在第 2299 至 7435 行：8/13–31 從 3759 行起、9/1–10/11 從 4745 行起、10/12–11/22 從 5548 行起。駐上海總領事 Gauss、駐華大使 Johnson、駐日大使 Grew 的電報，逐日 | 一手史料（中立國外交電報，1954 年政府出版，公有領域） | https://history.state.gov/historicaldocuments/frus1937v03 |
| `frus/frus1937v04.txt` | 同書第四卷。第 2050 至 4327 行是保護美僑的電報（含 Gauss 逐日戰況、亞洲艦隊司令 Yarnell），4327 至 4779 行是海軍措施與航運 | 一手史料 | https://history.state.gov/historicaldocuments/frus1937v04 |
| `frus/frus1931-41v01.txt` | 《FRUS Japan 1931–1941》第一卷。1937 年在第 2143 至 2978 行，轟炸平民一章從 3322 行起 | 一手史料 | https://history.state.gov/historicaldocuments/frus1931-41v01 |
| `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt` | 美國陸軍「日本專論」第 179 號《Central China Area Operations Record 1937–1941》：戰後由前日本軍官依日方紀錄編寫、美軍翻譯。上海作戰在第 388 至 701 行，只有幾頁概述。OCR 雜訊多（「0~ Incident」是大山事件），檔內有 `[[PDF page N]]` 標記 | 日方戰後編纂的官方記述 | http://ibiblio.org/hyperwar/Japan/Monos/pdfs/JM-179/JM-179.pdf |
| `jm/JM-166_China_Incident_Naval_Air_Ops_1937.txt` | 日本專論第 166 號《China Incident Naval Air Operations (July–November 1937)》：日本海軍航空隊，上海在第 253 至 2977 行，逐日 | 日方戰後編纂的官方記述 | http://www.ibiblio.org/hyperwar/Japan/Monos/pdfs/JM-166_China-NavalAirOps1937/JM-166.html |
| `hht/hht.txt` | 美國海軍陸戰隊官方史《Hold High the Torch: A History of the 4th Marines》（1960）。1937 年上海約在第 7240 至 8400 行 | 官方戰史（中立的美軍駐上海部隊） | https://archive.org/details/holdhightorchhis00unit |
| `dtic-battle-of-shanghai/DTIC_ADA378228.txt` | Matthew D. Whitney 的碩士論文〈A Military Analysis of the Battle of Shanghai〉（2000，DTIC 公開發行）。全篇談這場會戰，有雙方戰鬥序列與逐階段敘述 | **二手研究**，不是一手史料；它的依據多半是徐龍軒《History of the Sino-Japanese War》等書 | https://archive.org/details/DTIC_ADA378228 |
| `china-year-book-1939/China_Year_Book_1939.txt` | 《The China Year Book 1939》。OCR 很差，例：第 48420 行起 | 當時的年鑑 | https://archive.org/details/china-year-book-1939 |
| `shenbao/shenbao-YYYY-MM-DD.txt` | 《申報》逐日全文（維基文庫的轉錄），1937-08-09 起；還在抓，有哪幾天以資料夾內實際有的檔為準（`.missing` 表示那天維基文庫沒有） | 當時的上海報紙：中方戰報與通訊社消息，**受新聞檢查、帶宣傳**，報的通常是前一天的事 | https://zh.wikisource.org/wiki/申報/1937/MM/DD |
| `zh-wikisource/自衛抗戰聲明書.txt`、`告抗戰全體將士書_1.txt`、`_2.txt` | 國民政府與蔣中正的文告 | 一手史料（官方文告） | https://zh.wikisource.org/wiki/自衛抗戰聲明書 |

日本亞洲歷史資料中心（JACAR）的檔案影像放在 `/tmp/pf-shanghai-1937/jacar/<Ref 編號>/pNNN.jpg`（有哪些以資料夾實際內容為準）。那是日軍當時或戰後不久的公文書，屬一手史料；要引用就寫「Ref 編號＋第幾張影像」，並說明你是自己讀圖看到的。

搜尋建議：一律用 `LC_ALL=C command grep -n -i "關鍵字" 檔案`（這台機器的 `grep` 是別的程式，遇到中文會悄悄回 0 筆），再用 `sed -n '起,迄p'` 讀上下文。
英文舊式拼音很多：羅店 Lotien、大場 Tazang／Tachang、瀏河 Liuho、吳淞 Woosung、閘北 Chapei、虹口 Hongkew、江灣 Kiangwan、寶山 Paoshan、南翔 Nanziang／Nansiang、嘉定 Kiating、松江 Sungkiang、金山衛 Chinshanwei／Kinshanwei、蘇州河 Soochow Creek、蘊藻浜 Woosung Creek／Wentsaopang、浦東 Pootung、南市 Nantao、楊樹浦 Yangtzepoo。搜尋時幾種拼法都試。

## 可以上網補查，但有限制

- 可以用：官方機構網站、維基共享資源、維基文庫、HyperWar（ibiblio.org/hyperwar）、Internet Archive 上的政府出版品與已進入公有領域的書、JACAR（https://www.jacar.archives.go.jp）、日本國立國會圖書館數位館藏中標示「インターネット公開」的資料。
- 維基百科可以當**線索**（找日期、地名原文、座標），但不能當唯一依據；只有維基百科支持的說法，可信度最多 B，並註明「僅維基百科」。
- **不要下載、不要保留任何受版權保護的書籍檔案**。不要用 libgen、Anna's Archive、Z-Library、Scribd 之類的網站，也不要從它們引用。現代商業出版的專書（Peter Harmsen《Shanghai 1937》、徐龍軒、Frank Dorn、《陳誠回憶錄》《李宗仁回憶錄》《抗日戰爭正面戰場》、偕行社《南京戦史》等）不要去找全文；可以寫「某書據說有記載，未取得」。
- 不要繞過機器人驗證、登入牆或付費牆；遇到就記「被擋」，同一個網址最多試兩次。
- 對外請求的 User-Agent 用通用名稱（例如 `map-research/1.0`），不要帶任何人名、專案名或電子郵件；請求之間至少隔一秒，維基文庫與維基百科至少隔六秒。

## 引文與可信度

- 每個事實都要附**逐字引文**（原文語言，40 個英文字或 60 個中日文字以內），並寫明出自哪個檔案的第幾行、哪個網址，或哪個 JACAR 影像。我會用程式逐句比對，找不到的引文整項作廢。
- 引文照檔案裡的樣子抄，OCR 錯字不要改；要說明就寫在引文後面的括號裡。**不要把兩處的句子接成一句**，中間有省略就分成兩則引文。
- 可信度建議用這三級：
  - **A**：引文出自一手史料、官方戰史或官方文書，而且直接支持這個事實。
  - **B**：只有二手研究（含 DTIC 那篇論文）、只有報紙（含《申報》）、只有維基百科，或引文只間接支持。
  - **C**：可靠來源彼此說法不同；列出各說，並建議採用哪一個。
- 來源沒寫的就寫「查不到」，不要用常識或記憶補上日期、地點、番號、數字。你記得但找不到出處的，可以列在「未證實的線索」一節，清楚標明是記憶。
- 注意日期：電報的日期是發報日，裡面講的常是前一兩天的事；《申報》某日的報紙講的是前一天。請寫「事情發生的日期」，並說明是怎麼從來源推得的。

## 座標

- 一律用今日的經緯度（十進位度，小數三位），並寫明座標來源：優先用 OpenStreetMap Nominatim（`https://nominatim.openstreetmap.org/search?q=…&format=json&limit=3`，請求間隔至少一秒，User-Agent 用 `map-research/1.0`），查不到再用維基數據（P625）。同名的地方很多（例如寶山、金山、川沙），要確認取到的是戰場上的那一個，並寫下判斷理由。
- 老鎮的位置和今日同名行政區的中心常常不同（例如今日「寶山區」「金山區」的區公所都不在 1937 年的縣城）；要的是 **1937 年那個城、鎮所在的位置**（老城廂、老街）。
- 地圖範圍是東經 120.45 至 122.05 度、北緯 30.5 至 31.9 度；範圍外的地點照記並註明「在地圖範圍外」。

## 譯名

- 部隊：國民革命軍的「師」「軍」「集團軍」照中文原名（第八十八師寫成「第 88 師」）；日軍「師團」「聯隊」「支隊」照日文漢字（第 3 師團、重藤支隊）；海軍「上海特別陸戰隊」。
- 人名照中文或日文漢字原名：張治中、陳誠、馮玉祥、顧祝同、張發奎、朱紹良、薛岳、羅卓英、孫元良、王敬久、宋希濂、謝晉元；松井石根、長谷川清、大川內傳七、柳川平助、藤田進、山室宗武、吉住良輔、荻洲立兵、伊東政喜。
- 英文一律寫成今日通行的拼法並在第一次出現時附舊拼法，例如 Luodian (Lotien)。

## 回報規則（每位助手都適用）

- 只回結論與檔案路徑，不要貼大段內容。完整產物寫到交辦指定的路徑。
- 不確定的就寫「不確定」，不要編造；查詢落空只是落空，不要推論成「想必是 X」。
- 只寫交辦指定的那一個輸出檔，不要動專案裡的其他檔案。
- 若失敗：回報你做了什麼／錯誤訊息原文／已試過什麼／建議下一步。
