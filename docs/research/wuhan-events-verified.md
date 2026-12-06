# 武漢會戰事件節點查證

**狀態：43 個節點已寫入資料（2026-12-06）。這份文件是事件資料的依據；要改 `src/app/data/scenarios/wuhan-1938/events.ts` 裡的事實，先改這裡。**

這一章（`wuhan-1938`）從 1938 年 6 月 12 日（第 0 天，日軍記占領安慶）寫到 10 月 31 日（第 141 天，蔣中正發表退出武漢的文告），接在南京保衛戰（[nanjing-events-verified.md](nanjing-events-verified.md)）之後。候選事件來自維基百科中、英、日文條目的時間線（[wuhan-events-candidates.md](wuhan-events-candidates.md)），只當成「要查什麼」的清單；這份文件把每一項拿可以合法取得全文的來源核對，記下來源怎麼說、引文在哪、最後寫進資料的是什麼。

這一章沒有中方軍隊的作戰記錄可讀：中國守軍的番號與命令在讀過的來源裡只有零星記載，資料只在引文裡真的出現時才寫中方的軍、師番號。日軍的行動多半只有日方一面的記載（日本防衛研究所藏的戰史、軍與師團的文件，以頁面影像讀得）；中方一面只有國民政府宣傳部門編的英文手冊、蔣中正的文告和美國外交人員電報裡的轉述。

## 這份文件怎麼用

- 「寫進資料的對應」一節是 43 個事件的總表。
- 「逐事件」一節每個事件一小節：事件代號、日期、資料標的可信度、依據的報告條目與引文表、各來源說法不同之處、資料採用的寫法（摘要與說明照錄）、與報告核對時發現的差異。引文表從查證助手的報告抄來，沒有改寫原文；`檔案:行號` 的檔案都在工作暫存區 `/tmp/pf-wuhan-1938/fulltext/` 底下，沒有收進專案。
- 「漢口安全區」一節是 `hankou-safety-zone` 與決策點的依據，由主持人自己寫，下文逐事件小節只指向它。
- 「地點與座標」說明座標從哪裡來；「查不到與沒有採用的」彙整各報告列的查不到項目。

## 來源

下面照 `sources.ts` 的清單，每個來源一行說明它是什麼，以及全文檔名。全文檔都是公有領域、官方出版或作者公開的文本，轉成純文字放在工作暫存區；沒有下載受版權保護的書。日軍的作戰記錄是影像，由助手逐頁轉錄成文字檔，轉錄裡帶「(?)」或「〓」的字不當確定字引用。

| 來源代號                            | 是什麼                                                                                        | 全文檔                                                                             |
| ----------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `frus-1938-v3`                      | 《美國對外關係文件》1938 年第三卷：漢口總領事館、重慶與漢口大使館的電報、國務院的訓令（一手） | `frus/frus1938v03.txt`                                                             |
| `frus-1938-v4`                      | 同上第四卷：莫諾卡西號在九江、長江沿岸美國人的保護（一手）                                    | `frus/frus1938v04.txt`                                                             |
| `jacar-army-ministry-wuhan-outline` | 陸軍省《支那事變經過日誌 附錄第一 武漢攻略戰經過の概要》（日方當時的文書；影像，助手轉錄）    | `jacar/C11110671800.txt`                                                           |
| `jacar-land-war-history-1938`       | 《昭和 13 年度 支那事變陸戰概史》（日本陸軍編；影像，助手轉錄到 p058）                        | `jacar/C13071348600.txt`、`C13071348600-p029-044.txt`、`C13071348600-p045-058.txt` |
| `jacar-2nd-army-outline`            | 第二軍司令部《第二軍作戰經過概要（補遺）》（日軍軍司令部文件）                                | `jacar/C11111014700-015100.txt`                                                    |
| `jacar-2nd-army-calendar`           | 《武漢攻略戰第 2 軍行動目錄》逐日表（日軍；轉錄裡有「(?)」不確定的字）                        | `jacar/C11111015200.txt`                                                           |
| `jacar-2nd-army-maps`               | 第二軍各圖（作戰經過概見圖、要圖）；助手的讀圖稿                                              | `jacar/C11111015300-016000-maps.txt`                                               |
| `jacar-11th-army-outline`           | 第十一軍《作戰經過概要並所見 第一 武漢攻略戰》（日軍軍司令部文件）                            | `jacar/C11112057800.txt`                                                           |
| `jacar-11th-army-report`            | 呂集團（第十一軍）《武漢攻略戰戰鬥詳報》前冊與後冊（日軍軍司令部文件）                        | `jacar/C11112073400.txt`、`C11112073500.txt`                                       |
| `jacar-central-china-army-map`      | 中支那派遣軍《作戰經過要圖》（日軍；讀圖稿）                                                  | `jacar/C13031681200-map.txt`                                                       |
| `jm-179`                            | Japanese Monograph No. 179（戰後日本軍官替美軍寫的專論；OCR 文字，有缺字與錯字）              | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt`                              |
| `jm-70`                             | Japanese Monograph No. 70（同上，中國方面作戰記錄）                                           | `jm/JM-70.txt`                                                                     |
| `chiang-message-1938-10-31`         | 蔣中正《為國軍退出武漢告全國國民書》（維基文庫謄本）                                          | `zh-wikisource/為國軍退出武漢告全國國民書.txt`                                     |
| `china-handbook-1943`               | _China Handbook 1937–1943_（國民政府宣傳部門編的英文手冊；中方的說法，B 級）                  | `china-handbook-1943/part1.txt` 至 `part5.txt`                                     |
| `china-year-book-1939`              | _The China Year Book 1939_，上海（英文年鑑；OCR 文字有殘缺）                                  | `china-year-book-1939/China_Year_Book_1939.txt`                                    |
| `wiki-zh-pinghan-railway`           | 中文維基百科〈京漢鐵路〉（鐵路通車日期；見 [wuhan-railways.md](wuhan-railways.md)）           | （網頁，不在 `fulltext/`）                                                         |
| `wiki-zh-yuehan-railway`            | 中文維基百科〈粵漢鐵路〉（同上）                                                              | （網頁）                                                                           |

## 可信度分級

分級定義與前幾章相同（見 [nanjing-events-verified.md](nanjing-events-verified.md)）。

| 等級                 | 意思                                                                               | 資料裡的寫法 |
| -------------------- | ---------------------------------------------------------------------------------- | ------------ |
| A 確認               | 引文出自一手史料或官方戰史，而且在本機全文裡逐字找到；日軍檔案影像則是助手對照過的 | `confirmed`  |
| B 有來源、未親自核對 | 只有單一轉述來源、只有中方手冊、或只有助手的轉錄                                   | `reported`   |
| C 來源不一致         | 可靠來源彼此說法不同，說明裡列出各說                                               | `disputed`   |

這一章的特殊情形：日軍的記載全是日方一面，「confirmed」指的是「日軍文件這樣寫」已對過原文，不是說中方也這樣記。「占領」「掃蕩」「擊破」是日軍文件的用詞，資料寫成「日軍記它占領了…」。中方手冊是宣傳出版品，只當「中方的說法」，B 級；日軍文件裡的戰果數字是「日方的說法」。

各來源能信到哪裡：

| 來源                      | 性質                                           | 要注意的地方                                                                                 |
| ------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| FRUS                      | 美國使館、領事的當天電報                       | 電報本身是一手史料，但內容常是轉述；轉述的部分在說明裡寫「據……」                             |
| 日軍檔案（JACAR）         | 軍、師團的作戰概要與戰鬥詳報，或事後編纂的戰史 | 日軍自己位置與日期的最好來源；敵情、戰果是日軍的估計；「占領」是日軍用語；轉錄與影像可能不同 |
| 日本專論（JM-179、JM-70） | 戰後日本軍官替美軍寫的專論                     | 事後編纂；OCR 文字有缺字與錯字（例如把 Canton 掃成 Ca.11ton）                                |
| 中方手冊、年鑑            | 國民政府宣傳部門的英文手冊；上海的英文年鑑     | 手冊是中方宣傳，年鑑的 OCR 文字有殘缺；兩者的日期與數字只當「他們說」                        |

## 四份報告各管什麼

查證助手共寫了四份報告（工作暫存區 `/tmp/pf-wuhan-1938/verify/`，沒有收進專案）。下面的引文表都從這四份報告抄來。

| 報告 | 範圍                                                                                                              | 條目             |
| ---- | ----------------------------------------------------------------------------------------------------------------- | ---------------- |
| EW1  | 6 月至 8 月初，沿江：安慶、桐城、潛山、馬當、彭澤、湖口、九江、太湖、宿松、黃梅、莫諾卡西號、花園口決堤之後的改變 | EW1-01 至 EW1-12 |
| EW2  | 第 11 軍，8 月至 10 月中：南潯線、星子、瑞昌、馬回嶺、廣濟、田家鎮、富池口、箬溪、萬家嶺、蘄春、陽新              | EW2-01 至 EW2-14 |
| EW3  | 第 2 軍，大別山北麓：六安、霍山、富金山、固始、商城、光州、羅山、信陽、大別山、麻城、應山、安陸                   | EW3-01 至 EW3-13 |
| EW4  | 10 月下旬，武漢失守：廣州、追擊、大冶、鄂城、入城部署、漢口、武昌、漢陽、粵漢線、蔣中正的文告、數字               | EW4-01 至 EW4-12 |

## 怎麼查的與驗證

- 助手把可以合法取得全文的來源轉成純文字，在這些全文裡搜尋並逐字抄出引文，附「檔案:行號」。維基百科只當線索。
- 日軍文件的影像：報告在每一列標明「已對照影像」或「影像未核對（僅轉錄）」；這份文件的引文表保留這個標記。
- 這份文件完成後，用程式把引文表每一列的原文，拿到全文檔的指定行（前後各一行）比對，空白忽略（做法參考 `tools/research/check_quotes.py`，但這份要驗的是「檔案:行號」是否正確，所以範圍限在該行 ±1 行）。結果在下面。
- 資料裡的每個日期、時刻、地名、番號、數字、引號裡的字，逐事件拿去對報告與全文；找不到依據或與報告不一致的句子，列在每個事件小節的「與報告核對的發現」。

比對 652 列、不符 0 列。比對方式：引文表每一列的原文（以「 / 」與「…」切成片段），在全文檔指定行前後各一行內找到，空白忽略。逐事件各節重複引用同一條報告條目時，同一列會算進去多次（43 個事件裡有 7 個事件引用兩條以上的報告條目；`EW2-11`、`EW3-09` 各被兩個事件引用）。引文表全部是文字檔的行，沒有只有影像的列。主持人那一節的表（行號範圍）另以同樣方法對 `frus/frus1938v03.txt` 的行比對。

## 寫進資料的對應

日期是事件所在的日曆日（第 0 天是 6 月 12 日）。「報告條目」是這份文件逐事件一節引用的報告條目；`sourceIds` 是資料裡列的來源代號。座標見「地點與座標」。

| #   | 事件代號             | 日期                    | 標題                                              | 可信度      | 報告條目               | `sourceIds`                                                                                                                                               |
| --- | -------------------- | ----------------------- | ------------------------------------------------- | ----------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `anqing`             | 6 月 12 日              | 日軍溯江占領安慶                                  | `disputed`  | EW1-01                 | `jm-179`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`china-handbook-1943`                                                              |
| 2   | `war-areas`          | 6 月 12 日至20 日       | 中方新編第九戰區，兵力集結武漢附近                | `reported`  | EW1-04                 | `jm-179`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`china-handbook-1943`                                                       |
| 3   | `tongcheng-qianshan` | 6 月 13 日至18 日       | 第 6 師團自合肥南下，占桐城與潛山                 | `disputed`  | EW1-02                 | `jm-179`、`jacar-army-ministry-wuhan-outline`、`jacar-land-war-history-1938`                                                                              |
| 4   | `hankou-prepared`    | 6 月 18 日              | 大本營令派遣軍為武漢作戰預作準備                  | `confirmed` | EW1-03、EW1-12         | `jm-179`、`jacar-land-war-history-1938`                                                                                                                   |
| 5   | `madang`             | 6 月 24 日至26 日       | 日軍占領香口與馬當要塞                            | `disputed`  | EW1-05                 | `jm-179`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`                                                      |
| 6   | `pengze-hukou`       | 6 月 29 日至7 月 4 日   | 日軍自香口陸行，占領彭澤與湖口                    | `confirmed` | EW1-06                 | `jm-179`、`jacar-army-ministry-wuhan-outline`、`jacar-land-war-history-1938`、`china-year-book-1939`                                                      |
| 7   | `armies-formed`      | 7 月 4 日至15 日        | 第 11 軍的戰鬥序列下令、第 2 軍改隸，兩軍接掌指揮 | `confirmed` | EW1-07                 | `jm-179`、`jacar-land-war-history-1938`、`jacar-11th-army-outline`                                                                                        |
| 8   | `gutang-landing`     | 7 月 23 日              | 波田支隊在姑塘敵前登陸                            | `confirmed` | EW1-08                 | `jacar-11th-army-report`、`jacar-11th-army-outline`、`jm-179`、`jacar-land-war-history-1938`                                                              |
| 9   | `jiujiang`           | 7 月 26 日              | 日軍占領九江                                      | `confirmed` | EW1-09                 | `jacar-army-ministry-wuhan-outline`、`jacar-11th-army-report`、`jacar-land-war-history-1938`、`jm-179`、`frus-1938-v4`、`china-year-book-1939`            |
| 10  | `huangmei`           | 7 月 26 日至8 月 2 日   | 第 6 師團占太湖、宿松與黃梅                       | `disputed`  | EW1-10                 | `jacar-11th-army-report`、`jm-179`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-outline`                         |
| 11  | `monocacy`           | 7 月 30 日至8 月 1 日   | 美艦莫諾卡西號在九江與日方交涉                    | `confirmed` | EW1-11                 | `frus-1938-v4`                                                                                                                                            |
| 12  | `nanxun-railway`     | 8 月 4 日至10 日        | 第 106 師團沿南潯線南下受阻                       | `confirmed` | EW2-01                 | `jacar-11th-army-report`、`jm-179`、`china-handbook-1943`、`jacar-army-ministry-wuhan-outline`                                                            |
| 13  | `xingzi`             | 8 月 20 日至21 日       | 佐藤支隊占領星子，之後在隘口街方向受阻            | `disputed`  | EW2-02                 | `jacar-11th-army-report`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`、`china-handbook-1943`  |
| 14  | `hankou-ordered`     | 8 月 22 日              | 大本營下令攻略漢口，限定作戰範圍                  | `confirmed` | EW2-03                 | `jacar-land-war-history-1938`、`jm-179`                                                                                                                   |
| 15  | `ruichang`           | 8 月 24 日              | 波田支隊與第 9 師團占領瑞昌                       | `confirmed` | EW2-04                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-handbook-1943`                                                            |
| 16  | `second-army-starts` | 8 月 27 日              | 第 2 軍自廬州一帶出發，目標光州、商城線           | `confirmed` | EW3-01                 | `jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`                                                                                         |
| 17  | `luan-huoshan`       | 8 月 28 日至30 日       | 第 10 師團占六安，第 13 師團占霍山                | `disputed`  | EW3-02                 | `jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`jacar-2nd-army-maps`     |
| 18  | `fujinshan`          | 9 月 2 日至11 日        | 第 13 師團渡史河，在富金山一帶作戰                | `confirmed` | EW3-03                 | `jacar-2nd-army-outline`、`jm-179`、`china-handbook-1943`                                                                                                 |
| 19  | `mahuiling`          | 9 月 3 日               | 丸山支隊與第 106 師團在馬回嶺會合                 | `disputed`  | EW2-05                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-outline`、`jm-179`                                                        |
| 20  | `hankou-safety-zone` | 9 月 3 日至15 日        | 漢口安全區：日方提出條件，蔣中正不接受            | `reported`  | 見「漢口安全區」一節   | `frus-1938-v3`                                                                                                                                            |
| 21  | `guangji`            | 9 月 6 日               | 第 6 師團自黃梅西進，占領廣濟                     | `confirmed` | EW2-06                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`                                                                                   |
| 22  | `gushi`              | 9 月 6 日至7 日         | 第 10 師團岡田支隊占領固始                        | `disputed`  | EW3-04                 | `jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-2nd-army-maps`、`jacar-army-ministry-wuhan-outline`                             |
| 23  | `tianjiazhen`        | 9 月 15 日至29 日       | 第 6 師團今村支隊占領田家鎮要塞                   | `confirmed` | EW2-07                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-handbook-1943`                                                            |
| 24  | `shangcheng`         | 9 月 16 日              | 第 13、第 16 師團占領商城                         | `confirmed` | EW3-05                 | `jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-army-ministry-wuhan-outline`、`jacar-2nd-army-calendar`、`china-handbook-1943`  |
| 25  | `huangchuan`         | 9 月 17 日              | 第 10 師團占領光州（潢川）                        | `confirmed` | EW3-06                 | `jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`jacar-2nd-army-calendar` |
| 26  | `dabie-mountains`    | 9 月 20 日至10 月 8 日  | 第 13、第 16 師團在大別山的沙窩、新店受阻         | `disputed`  | EW3-09                 | `jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`china-handbook-1943`                                                                      |
| 27  | `luoshan`            | 9 月 21 日              | 岡田支隊占領羅山，其後霖雨、補給不順              | `confirmed` | EW3-07、EW3-13         | `jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-handbook-1943`、`jacar-2nd-army-calendar`                                 |
| 28  | `fuchikou`           | 9 月 24 日至10 月 4 日  | 波田支隊占領富池口，續攻半壁山                    | `confirmed` | EW2-08                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`china-handbook-1943`                                                                      |
| 29  | `wanjialing`         | 9 月 25 日至10 月 17 日 | 第 106 師團在萬家嶺一帶被圍與解圍                 | `disputed`  | EW2-10                 | `jacar-11th-army-report`、`jacar-11th-army-outline`、`jm-179`、`china-handbook-1943`                                                                      |
| 30  | `ruoxi`              | 10 月 5 日              | 第 27 師團占領箬溪                                | `disputed`  | EW2-09                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`                                                        |
| 31  | `xinyang`            | 10 月 6 日至12 日       | 柳林切斷京漢線，岡田支隊占領信陽                  | `disputed`  | EW3-08                 | `jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-2nd-army-calendar`、`china-handbook-1943`                                 |
| 32  | `qichun`             | 10 月 8 日              | 志摩支隊占領蘄春                                  | `confirmed` | EW2-11                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-year-book-1939`                                                           |
| 33  | `canton`             | 10 月 12 日至21 日      | 日軍在大亞灣登陸，廣州失守                        | `disputed`  | EW4-01                 | `jm-179`、`jm-70`、`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`chiang-message-1938-10-31`                                             |
| 34  | `pursuit-to-hankou`  | 10 月 17 日至24 日      | 第 6 師團自廣濟追擊，經浠水、新洲到黃陂           | `disputed`  | EW2-11、EW4-02         | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`china-handbook-1943`                                              |
| 35  | `yangxin`            | 10 月 18 日             | 波田支隊占領陽新                                  | `confirmed` | EW2-12                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`                                                                                   |
| 36  | `daye-echeng`        | 10 月 21 日至23 日      | 日軍沿江南岸進抵大冶、鄂城                        | `disputed`  | EW4-03                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`                                                        |
| 37  | `across-the-dabie`   | 10 月 24 日至27 日      | 第 16、第 13 師團越過大別山，到麻城、黃安         | `disputed`  | EW3-09、EW3-10         | `jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-2nd-army-calendar`、`frus-1938-v3`                                        |
| 38  | `withdrawal`         | 10 月 24 日至25 日      | 第 11 軍奉命入武漢三鎮，中方宣布撤出              | `reported`  | EW4-04、EW4-05         | `jacar-11th-army-report`、`frus-1938-v3`、`china-handbook-1943`、`china-year-book-1939`、`chiang-message-1938-10-31`                                      |
| 39  | `anlu`               | 10 月 24 日至30 日      | 第 2 軍南下，應山、安陸、花園、應城               | `disputed`  | EW3-11                 | `jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-2nd-army-maps`、`jacar-2nd-army-calendar`                                 |
| 40  | `hankou`             | 10 月 25 日             | 第 6 師團進入漢口東北角                           | `disputed`  | EW4-06、EW4-09、EW2-13 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`frus-1938-v3`、`china-year-book-1939`                                                     |
| 41  | `wuchang-hanyang`    | 10 月 26 日至27 日      | 波田支隊進入武昌，高品支隊攻略漢陽                | `disputed`  | EW4-07                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-outline`、`china-year-book-1939`、`jm-179`                                |
| 42  | `yuehan-railway-cut` | 10 月 27 日至28 日      | 粵漢線被切斷，第 101 師團攻略德安                 | `disputed`  | EW4-08                 | `jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`、`china-year-book-1939`                                |
| 43  | `chiang-message`     | 10 月 31 日             | 蔣中正的退出武漢告全國國民書                      | `confirmed` | EW4-10、EW4-11、EW3-12 | `chiang-message-1938-10-31`、`jacar-11th-army-outline`、`jacar-2nd-army-outline`、`china-handbook-1943`、`jm-179`                                         |

## 逐事件

標題後面括號裡是日期（月/日），順序與 `events.ts` 相同。

### 1. `anqing`（6/12）日軍溯江占領安慶

**資料寫了什麼**

- 日期：6 月 12 日（`startDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`china-handbook-1943`。
- 地點：安慶。

**依據**

對應的報告條目：EW1-01。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-01 日軍佔領安慶（6 月 12 日）

報告的結論摘要（原文）：

> 採用日期：6 月 12 日（日方 JM-179、年鑑、China Handbook）；陸軍省公表版寫 13 日；等級：C（12 對 13）；與候選說法的差異：日期有兩說；海軍協同登陸，部隊是波田支隊（原臺灣駐屯部隊）

**來源說法**

> - JM-179：波田支隊（Hata Detachment）6 月 7 日離開鎮江，溯長江，6 月 12 日佔領安慶〔Q1〕〔Q2〕；該支隊來自臺灣軍〔Q3〕。
> - 陸軍省《經過日誌》附錄：高橋、佐藤兩部隊與海軍協力，「同月十三日」攻略安慶〔Q4〕。（已對照影像 C11110671800 p001）
> - 陸戰概史 C13071348600：6 月 18 日前的準備方策寫「六月中、下旬安慶ヲ占領」（大本營計畫，不是結果）〔Q5〕；波田支隊 6 月 7 日出發的那一行右端印刷掠過，安慶佔領日期讀不出（p011 影像看不清）。
> - China Year Book：海軍部隊 6 月 12 日佔安慶〔Q6〕〔Q7〕。China Handbook：「6 月 12 日，敵陸海軍攻安慶」；「武漢會戰始於 6 月 12 日」〔Q8〕〔Q9〕〔Q10〕。
> - FRUS v4：日方 7 月 9 日聲明提到安慶一帶「激烈戰鬥」，並稱 6 月 11 日日本海軍通知第三國船隻不要進入蕪湖至湖口之間的長江〔Q11〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                        | 說明                                             |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1063` | “Leaving Chengchiang on 7 June, the Hata Detachment sailed up”                              | 6 月 7 日自鎮江出發                              |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1064` | “the Yangtze River and occupied huaining on the 12th.”                                      | 6 月 12 日佔安慶（Huaining，OCR 小寫）           |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:870`  | “26. This Detachment was transferred from the Formosa A~ and”                               | 支隊原屬臺灣軍（OCR 缺字「Army」）               |
| Q4   | `jacar/C11110671800.txt:40`                                | “高橋、佐藤兩部隊は海軍と協力し同月十三日江岸の要衝安慶を攻略した”                          | 陸軍省公表版：13 日攻略安慶（已對照影像）        |
| Q5   | `jacar/C13071348600.txt:178`                               | “中支那派遣軍ハ六月中、下旬安慶ヲ占領シテ爾後ノ作戰ヲ準備ス”                                | 大本營方策：6 月中下旬佔安慶（計畫）             |
| Q6   | `china-year-book-1939/China_Year_Book_1939.txt:75092`      | “Anhwei, was occupied by naval forces on”                                                   | 安慶被海軍部隊佔領                               |
| Q7   | `china-year-book-1939/China_Year_Book_1939.txt:75093`      | “June 12, and combined naval and military”                                                  | 日期 6 月 12 日                                  |
| Q8   | `china-handbook-1943/part3.txt:943`                        | “The Battle of Wuhan began on June 12,”                                                     | 中方：會戰始於 6 月 12 日                        |
| Q9   | `china-handbook-1943/part3.txt:965`                        | “On June 12, enemy land and naval”                                                          | 中方：6 月 12 日                                 |
| Q10  | `china-handbook-1943/part3.txt:966`                        | “forces attacked Anking on the Yangtze”                                                     | 攻安慶                                           |
| Q11  | `frus/frus1938v04.txt:1423`                                | “resident in Anking notwithstanding the heavy fighting that has been going on in that area” | 安慶一帶有激戰（日方 7 月 9 日聲明，經上海轉電） |

**各來源說法不同之處**

- 報告 EW1-01「與候選說法不同的地方」（原文）：候選的日期 6 月 12 日有 JM-179（日方戰後編纂）、年鑑、China Handbook 三處支持；但陸軍省當時的公表版寫 13 日。兩者都是日方，一個是戰後編纂、一個是當時公表，無法判斷誰對。候選稱「臺灣旅團」：JM-179 只說該支隊來自臺灣軍，沒有用「旅團」二字，且 JM-179 注 26 說它與重藤支隊（Shigeto Detachment）編制相同；是否稱旅團，來源沒寫。
- 報告 EW1-01「建議寫進資料的內容」（原文）：日期 1938-06-12（備註：陸軍省公表版寫 13 日）；地點 安慶（懷寧）；標題「日軍溯江佔領安慶」；說明「波田支隊 6 月 7 日自鎮江出發，在海軍協同下溯江，6 月 12 日佔領安慶。日方把它當成武漢作戰的開始。」；等級 C（12 日對 13 日）；未確認：C13071348600 p011 那一行日期（影像右端印刷掠過）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的專論記，波田支隊 6 月 7 日自鎮江出發溯江而上，12 日占領安慶（懷寧）。陸軍省的概要寫，高橋、佐藤兩部隊與海軍協力，「同月十三日」攻略安慶。《中國年鑑》與中方手冊都記 6 月 12 日，手冊並把武漢會戰的開始算在這一天。

- 說明（`certaintyNote`，原文照錄）：

> 日期兩說：12 日見於戰後日本軍官替美軍寫的專論、年鑑與手冊，13 日見於陸軍省的概要；兩份日方文件，一為戰後編纂、一為當時陸軍省所編，分不出誰對。座標取安慶舊城（今迎江區）一帶，是約略位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】全章（`anqing`、`tongcheng-qianshan`、`war-areas`、`madang`、`pengze-hukou`、`jiujiang`、`huangmei`）的「陸軍省的公表概要」「當時公表」：`jacar/C11110671800.txt` 檔頭是陸軍省《支那事變經過日誌 附錄第一 武漢攻略戰經過の概要》（昭和 13 年），`LC_ALL=C command grep -c -F 公表` 為 0；「公表版」是報告自己加的用詞，SPEC 沒有。建議全章改「陸軍省的概要」。（處理：全章「公表」改為「陸軍省的概要」；現在 `src/app/data/scenarios/wuhan-1938/` 底下 `公表` 為 0 處；主持人複驗。）

**查不到的事**

- EW1-01：未確認：C13071348600 p011 那一行日期（影像右端印刷掠過）。

### 2. `war-areas`（6/12–20）中方新編第九戰區，兵力集結武漢附近

**資料寫了什麼**

- 日期：6 月 12 日至20 日（`startDay`、`endDay`）。可信度：`reported`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`china-handbook-1943`。
- 地點：大冶、德安（江西）、六安、黃梅。

**依據**

對應的報告條目：EW1-04。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-04 中方第九戰區與第五戰區

報告的結論摘要（原文）：

> 採用日期：6 月中旬 第九戰區成立（A）；陳誠總司令、白崇禧指揮江北是日方 8 月時的情報判斷；等級：第九戰區 A；人事 B；與候選說法的差異：李宗仁、白崇禧代理查不到；來源只說白崇禧指揮江北

**來源說法**

> - JM-179：6 月中旬中方編成第九戰區軍，漸次集結在武漢附近；7 月中旬第五、第九戰區兵力估計在 60 個師以上〔Q1〕〔Q2〕〔Q3〕。
> - 陸戰概史：徐州會戰後敵把「敗れた第五戰區軍」配置在武漢北方大別山山系附近，6 月中旬新編第九戰區，逐次配置在武漢附近〔Q4〕〔Q5〕。
> - 陸軍省公表版（8 月時的敵情，日方判斷）：大冶、陽新、德安一帶集結的部隊在陳誠總司令之下約 40 個師 20 餘萬；江北的重點在六安、霍山、黃梅、廣濟、武穴，約 30 個師十數萬，由白崇禧指揮〔Q6〕〔Q7〕。
> - 李宗仁、白崇禧代理：查不到（本批來源沒寫李宗仁名字，也沒有「代」）。

**引文**

| 代號 | 檔案:行號                                                 | 原文                                                                                       | 說明                                                   |
| ---- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:797` | “Range, north of Wu-Han. About the middle of June, the Chinese”                            | 6 月中旬                                               |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:798` | “organized the 9th War Sector”                                                             | 編成第九戰區（OCR 後接 Army 雜訊）                     |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:800` | “of the 5th and 9th War Sector Armies was estimated at more than 60”                       | 7 月中旬兵力估計 60 師以上                             |
| Q4   | `jacar/C13071348600.txt:70`                               | “タル第五戰區軍ヲ武漢防禦ノ爲武漢北方大別山山系附近ニ配置シ”                               | 第五戰區在大別山                                       |
| Q5   | `jacar/C13071348600.txt:71`                               | “新ニ第九戰區ヲ編成シ之ヲ武漢附近ニ逐次配置セリ”                                           | 6 月中旬（前行末「六」、本行首「月中旬」）新編第九戰區 |
| Q6   | `jacar/C11110671800.txt:74`                               | “即ち大冶、陽新、德安附近一帶の地區に集結した兵力は陳誠を總司令とする約四十箇師二十數萬で” | 陳誠指揮江南（日方情報，已對照影像 p003）              |
| Q7   | `jacar/C11110671800.txt:81`                               | “配置し其の兵力約三十箇師十數萬に達し白崇禧が之を指揮してゐた”                             | 白崇禧指揮江北（日方情報）                             |

**各來源說法不同之處**

- 報告 EW1-04「與候選說法不同的地方」（原文）：候選「第九戰區守長江南岸、第五戰區守北岸與大別山」大致對，但陳誠是「總司令」（日方情報）；來源沒有寫第九戰區長官是誰（陸戰概史、JM-179 都沒寫）。
- 報告 EW1-04「建議寫進資料的內容」（原文）：日期 1938-06-中旬（只能寫到「中旬」）；標題「中方成立第九戰區」；等級：第九戰區成立 A（日方記載），陳誠、白崇禧的職務 B（日方情報判斷，非中方記載）；李宗仁查不到。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》記，6 月中旬中方新編第九戰區，逐次配置在武漢附近；徐州會戰後戰敗的第五戰區軍則配置在武漢北方的大別山山系。陸軍省的概要寫日軍的判斷：大冶、陽新、德安一帶約 40 個師，由陳誠指揮；江北約 30 個師，由白崇禧指揮。

- 說明（`certaintyNote`，原文照錄）：

> 三份都是日方文件，成立日只寫到「6 月中旬」，事件日期是這個範圍。陳誠、白崇禧的職務是日方對敵情的判斷，不是中方的記載；三份都沒有寫戰區長官是誰，中方手冊的人名錄則寫陳誠 1938 年兼第九戰區司令長官。地圖上標的是日方文件所寫的集結區。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】說明「讀過的來源沒有寫戰區長官是誰」不成立：`china-handbook-1943/part5.txt:21022-21025` 的 Chen, Cheng 人名條寫「garrison commander Wuhan area and concurrently commander-in-chief, 9th War Area, 1938」；報告 EW1 只查了 JM 與陸戰概史，沒查手冊第 5 部。（處理：說明改為「三份都沒有寫戰區長官是誰，中方手冊的人名錄則寫陳誠 1938 年兼第九戰區司令長官」，`sourceIds` 補 `china-handbook-1943`；主持人對原文複驗。）
- 【已處理】【低】摘要「8 月時日軍的判斷」：`jacar/C11110671800.txt:72` 全段沒有「八月」，是依章節順序推的。（處理：刪掉「8 月時」。）

**查不到的事**

- 報告在這一條沒有另列。

### 3. `tongcheng-qianshan`（6/13–18）第 6 師團自合肥南下，占桐城與潛山

**資料寫了什麼**

- 日期：6 月 13 日至18 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-army-ministry-wuhan-outline`、`jacar-land-war-history-1938`。
- 地點：桐城、潛山、舒城。

**依據**

對應的報告條目：EW1-02。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-02 第 6 師團自合肥南下（桐城 6 月 13 日；潛山 6 月 17 或 18 日）

報告的結論摘要（原文）：

> 採用日期：桐城 6 月 13 日（三來源一致）；潛山 6 月 18 日（JM-179、陸戰概史）對 17 日（陸軍省公表版）；等級：桐城 A；潛山 C；與候選說法的差異：「17 或 18」兩個數字都有出處，且分屬不同來源

**來源說法**

> - 陸軍省公表版：6 月 9 日佔舒城，10 日突破舒城南方陣地，13 日桐城，17 日潛山一帶〔Q1〕〔Q2〕（已對照影像 p001）。部隊只寫「中野、長谷川」等指揮官姓氏，沒有師團番號。
> - JM-179：一支前進部隊 6 月 6 日離開合肥，8 日佔舒城（Shucheng）、13 日佔桐城（Tungcheng），同日轉向潛山（Chienshan），18 日佔該城〔Q3〕〔Q4〕〔Q5〕。
> - 陸戰概史 C13071348600：第 6 師團先遣隊 6 月 6 日離廬州（合肥），8 日舒城，13 日桐城；同日轉向潛山，18 日「兩地」佔領〔Q6〕〔Q7〕〔Q8〕。（轉錄註：此段小字割註前後關係自信不足，日期已對照影像）
> - 把這三者放在一起：桐城 13 日三來源一致；潛山 17 日（陸軍省公表版）對 18 日（JM-179、陸戰概史）；舒城 8 日（JM-179、陸戰概史）對 9 日（陸軍省公表版）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                     | 說明                               |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------- |
| Q1   | `jacar/C11110671800.txt:37`                                | “六月九日舒城を占領した中野、長谷川等の部隊は十日更に舒城南方地區に設備せられた數帶陣地” | 6 月 9 日舒城（已對照影像）        |
| Q2   | `jacar/C11110671800.txt:38`                                | “に據る敵を擊破し十三日桐城を陷れ更に十七日潛山一帶の敵陣地を突破し”                     | 13 日桐城、17 日潛山（已對照影像） |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1067` | “Hofei.29 An advance unit left Hofei on 6 ~une, occupied Shucheng on”                    | 6 月 6 日離合肥                    |
| Q4   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1068` | “the 8th and Tungcheng ~n the 13th. On the same dey, it left for”                        | 8 日舒城、13 日桐城                |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1069` | “Chienshan and occupied that town on the 18th.”                                          | 18 日佔潛山                        |
| Q6   | `jacar/C13071348600.txt:226`                               | “六日先遣隊ヲ以テ廬州ヲ出發シ八日舒城”                                                   | 6 日出發、8 日舒城（已對照影像）   |
| Q7   | `jacar/C13071348600.txt:227`                               | “十三日桐城”                                                                             | 13 日桐城                          |
| Q8   | `jacar/C13071348600.txt:228`                               | “ニ向ヒ前進シ十八日兩地ヲ占領ス”                                                         | 18 日兩地（桐城、潛山）佔領        |

**各來源說法不同之處**

- 報告 EW1-02「與候選說法不同的地方」（原文）：候選寫「17 或 18」，正是來源的兩個數字；來源裡沒有只寫一個不寫另一個的可能。
- 報告 EW1-02「建議寫進資料的內容」（原文）：桐城 1938-06-13（A，三來源一致）；潛山 1938-06-18（採 JM-179 與陸戰概史，備註陸軍省公表版寫 17 日突破潛山一帶敵陣地，可能是突破陣地而非入城）；標題「第 6 師團佔桐城、潛山」；等級：桐城 A、潛山 C。第 6 師團番號見 Q6 的陸戰概史（JM-179 該段沒有寫師團番號，但在同一章的「第 6 師團從合肥向安慶方向前進」段內，見 JM-179:1060–1069）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》記，一支前進部隊 6 月 6 日自合肥出發，8 日占領舒城，13 日占領桐城，同日轉向潛山，18 日占領；《陸戰概史》說這是第 6 師團的先遣隊。陸軍省的概要寫，13 日攻下桐城，17 日突破潛山一帶的敵陣地，沒有寫部隊番號。

- 說明（`certaintyNote`，原文照錄）：

> 潛山兩說：18 日（戰後日本軍官替美軍寫的專論、日本陸軍編的《支那事變陸戰概史》）與 17 日（陸軍省），且陸軍省寫的是突破陣地，不是進城。舒城也有 8 日與 9 日兩說。《陸戰概史》這一段是小字夾註，轉錄者對前後關係沒有把握，日期已對照影像。座標是各縣城的位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【未採用】【中，不確定】說明只提陸軍省 17 日；`china-year-book-1939/China_Year_Book_1939.txt:75093-75095` 另寫「occupying Tsienshan on the 17th」，是否即潛山不確定，報告 EW1-02 沒引年鑑。（處理：說明不補年鑑的 Tsienshan 17 日（不確定是否指潛山），資料不改。）
- 【已處理】【低】「突破潛山一帶的敵陣地」放在引號內，原文是「潛山一帶の敵陣地を突破し」（概要 :38），是中文轉述。（處理：摘要把「突破潛山一帶的敵陣地」的引號拿掉。）
- 【未採用】【低】`jacar/C13071348600.txt:228`「十八日兩地ヲ占領ス」的「兩地」不明，轉錄者自註語序不確定；「第 6 師團」在 :225-228 同段沒有逐字出現，是依 :205-206 推的。（處理：說明不補「兩地」一句（轉錄者自己也沒把握），資料不改。）

**查不到的事**

- 報告在這一條沒有另列。

### 4. `hankou-prepared`（6/18）大本營令派遣軍為武漢作戰預作準備

**資料寫了什麼**

- 日期：6 月 18 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-land-war-history-1938`。
- 地點：漢口。

**依據**

對應的報告條目：EW1-03、EW1-12。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-03 東京決定進攻漢口（6 月 15 日御前會議、6 月 18 日大本營命令）

報告的結論摘要（原文）：

> 採用日期：6 月 18 日大本營命令準備（A）；6 月 15 日御前會議查不到；等級：18 日 A；15 日 查不到；與候選說法的差異：6 月 18 日的內容是「逐次在長江、淮河前面取得地步、準備後續作戰」，不是「下令進攻漢口」

**來源說法**

> - 6 月 15 日御前會議：本批全文都**查不到**。
> - JM-179：6 月 18 日大本營命令中國派遣軍「逐次在長江、淮河以西向武漢方面建立基地，為將來的作戰做準備」〔Q1〕〔Q2〕〔Q3〕。同書另說：大本營在徐州會戰勝利後「以秋天佔領漢口、把蔣政權趕出華中」為目標，發出戰術指導要領〔Q4〕〔Q5〕。
> - 陸戰概史 C13071348600：6 月 18 日大本營對派遣軍司令官下令「在揚子江與淮河前面逐次佔得前方地步、準備後續作戰」，同日派遣軍司令官部署波田支隊沿江溯行攻湖口（九江攻略另外下令）〔Q6〕。大本營「武漢作戰指導大綱」：「此ノ秋成ルヘク速カニ漢口ヲ攻略シテ蔣政權」〔Q7〕（這一行沒有日期，是徐州會戰後的構想）。
> - FRUS v3 DOC 187（6 月 16 日美國亞洲艦隊司令電）：日方消息稱漢口陷落後若中方不談判，日軍將立即再攻〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                                                                     | 說明                                                 |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1070` | “On 18 June, Imperial General Headquarters ordered the Central”                                                                          | 6 月 18 日大本營命令                                 |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1071` | “China Expeditionary Army to gradually establish bases to the west”                                                                      | 在長江、淮河以西建立基地                             |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1073` | “ration for future operations. Separate orders were issued for the”                                                                      | 為日後作戰準備                                       |
| Q4   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:890`  | “with the objective of occupying Hankou during the autumn and driving”                                                                   | 目標：秋天佔漢口                                     |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:891`  | “Chiang's administration out of Central China”                                                                                           | 把蔣政權逐出華中                                     |
| Q6   | `jacar/C13071348600.txt:231`                               | “六月十八日大本營ハ中支那派遣軍司令官ニ對シ”                                                                                             | 6 月 18 日命令（已對照影像 p011）                    |
| Q7   | `jacar/C13071348600.txt:119`                               | “此ノ秋成ルヘク速カニ漢口ヲ攻略シテ蔣政權”                                                                                               | 大本營構想：今秋攻漢口                               |
| Q8   | `frus/frus1938v03.txt:1648`                                | “0016. Japanese source states that unless Chinese initiate peace talks soon after fall Hankow Japs intend renew drive against armies at” | 日方消息：漢口陷落後再發動攻勢（6 月 16 日電，間接） |

#### 報告 EW1-12 花園口決堤後日軍改以長江為主（6 月）

報告的結論摘要（原文）：

> 採用日期：6 月中旬（花園口決堤，日方只寫「六月中旬」）；等級：A；與候選說法的差異：日方記載是「第二軍改走陸路、派遣軍主決戰方面移到長江」，沒有「放棄淮河原案」以外的細節

**來源說法**

> - JM-179：「中方 6 月中旬決開黃河堤，造成新黃河氾濫」，因此「第 2 軍沿淮河前進的案被修改，移到河南邊」，「中支派遣軍的主戰區成為長江地區」〔Q1〕〔Q2〕〔Q3〕。
> - 陸戰概史：「六月中旬敵ノ黃河堤防決潰ニ依ル新黃河ノ氾濫ニ依リ第二軍…淮河兩方陸路ニ依レリ。從ッテ派遣軍ノ主決戰方面ハ揚子江方面ニ移レリ」〔Q4〕〔Q5〕；6 月初「淮河ヲ遡江スルノ企圖ヲ中止」，第 3、第 13 師團 6 月 19、21 日轉到蚌埠、合肥〔Q6〕。
> - FRUS v3 DOC 186（6 月 15 日北平）：日方發言人承認黃河洪水完全擋住日軍；預計主攻方向「從東邊」（含沿長江上行）〔Q7〕〔Q8〕；DOC 219（7 月 19 日）：「原先自東北的主攻現在看來已確定放棄，沿江上行將佔大部分」〔Q9〕〔Q10〕。
> - 日期：日方只寫「6 月中旬」；花園口決堤的日期（6 月 9 日前後）本批來源沒寫，不寫。

**引文**

| 代號 | 檔案:行號                                                 | 原文                                                                                          | 說明                                  |
| ---- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------- |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:900` | “27. The Chinese broke the dikes of the Huang Ho in mid-June and”                             | 6 月中旬決堤                          |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:902` | “advance the 2d Army by using the Huai Ho was revis8d and the 2d Army.”                       | 沿淮河前進的案被修改                  |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:904` | “Army's main battle area became the Yangtze River area.”                                      | 主戰區成為長江地區                    |
| Q4   | `jacar/C13071348600.txt:131`                              | “六月中旬敵ノ黃河堤防決潰ニ依ル新黃河ノ氾濫ニ依リ第二軍”                                      | 6 月中旬決堤                          |
| Q5   | `jacar/C13071348600.txt:133`                              | “依レリ從ッテ派遣軍ノ主決戰方面ハ揚子江方面ニ移レリ”                                          | 主決戰方面移到長江（已對照影像 p005） |
| Q6   | `jacar/C13071348600.txt:211`                              | “依ル新黃河ノ氾濫ノ爲派遣軍ハ淮河ヲ遡江スルノ企圖ヲ中止セルト”                                | 中止沿淮河上行                        |
| Q7   | `frus/frus1938v03.txt:1641`                               | “completely checked the Japanese advance on Chengchow, Honan”                                 | 日方：洪水擋住鄭州方向                |
| Q8   | `frus/frus1938v03.txt:1641`                               | “the direction of the main Japanese attack upon Hankow will be from the east”                 | 主攻自東邊                            |
| Q9   | `frus/frus1938v03.txt:1921`                               | “their original main effort from the northeast now appears definitely to have been abandoned” | 7 月 19 日：原主攻已放棄              |
| Q10  | `frus/frus1938v03.txt:1921`                               | “an advance up the river will figure largely in the present effort”                           | 沿江上行是主力                        |

**各來源說法不同之處**

- 報告 EW1-03「與候選說法不同的地方」（原文）：候選稱 6 月 18 日「下令進攻漢口」；來源只說「建立基地、準備」。6 月 15 日御前會議全無出處。
- 報告 EW1-03「建議寫進資料的內容」（原文）：日期 1938-06-18（大本營命令），標題「大本營下令中國派遣軍準備長江、淮河以西作戰」，說明用「命令準備」而非「下令進攻」；等級 A（6 月 18 日）；6 月 15 日御前會議不要寫進資料。
- 報告 EW1-12「與候選說法不同的地方」（原文）：候選的敘述有來源；但「放棄沿淮河西進的原案」更精確的說法是「第 2 軍不能沿淮河前進，改走陸路（淮河南邊）；大別山北麓成為第 2 軍的路線」。
- 報告 EW1-12「建議寫進資料的內容」（原文）：日期 1938-06-中旬；標題「黃河決堤使日軍主攻改走長江」；等級 A（日方）；非日方（FRUS）B 以上，一致。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 6 月 18 日，大本營命令中支那派遣軍為日後的作戰預作準備：戰後日本軍官替美軍寫的專論寫的是逐次在長江、淮河以西、向武漢方面建立基地，日本陸軍編的《支那事變陸戰概史》寫的是在長江與淮河的正面逐次向前占據地步。這份專論另記，6 月中旬黃河堤防被決開，第 2 軍沿淮河前進的方案因此修改，派遣軍的主戰區移到長江一帶。

- 說明（`certaintyNote`，原文照錄）：

> 18 日的命令寫的是「準備」；下令攻略漢口的是 8 月 22 日，見該日事件。決堤的日期，日方文件只寫「6 月中旬」。大本營在東京，不在地圖範圍內，地圖上標的是作戰的目標漢口。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】摘要「命令…在長江、淮河以西、向武漢方面建立基地」歸給專論與概史兩者，但兩份寫法不同：JM-179:1070-1073 是「to the west of the Yangtze and Huai Rivers toward the Hu-Han sector」；概史 `jacar/C13071348600.txt:231-233` 是「揚子江故(?)ニ淮河ノ前面ニ於テ逐次前方ニ地歩ヲ占メ爾後ノ作戰ヲ準備スヘキヲ命ス」，沒有「以西」「武漢方面」「基地」。（處理：摘要把專論與概史分開寫，並把「中國派遣軍」改為「中支那派遣軍」；主持人對 JM-179:1070-1073 與概史 :231-233 兩處複驗。）

**查不到的事**

- 報告在這一條沒有另列。

### 5. `madang`（6/24–26）日軍占領香口與馬當要塞

**資料寫了什麼**

- 日期：6 月 24 日至26 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`。
- 地點：安慶（出航地）、馬當。

**依據**

對應的報告條目：EW1-05。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-05 馬當要塞（6 月 24 至 26 日）

報告的結論摘要（原文）：

> 採用日期：6 月 26 日（JM-179、陸戰概史）對 6 月 28 日（年鑑）；等級：C；與候選說法的差異：日方三份一致 26 日，年鑑寫 28 日；6 月 24 日在香口登陸、6 月 22 日自安慶出航

**來源說法**

> - JM-179：一部（兩個步兵大隊與一個山砲中隊為主）6 月 22 日自安慶出航，24 日佔香口（Hsiangkou），26 日佔「Katang Fortress」（OCR，即 Matang）〔Q1〕〔Q2〕。主力原計畫沿江，後改為在香口登陸走陸路。
> - 陸軍省公表版：6 月 23 日自安慶出發，26 日「馬頭鎭」（轉錄與影像皆為此字，即馬當附近），29 日彭澤〔Q3〕。（已對照影像）
> - 陸戰概史：6 月 22 日出航，24 日香口（安慶西南約 40 公里），26 日「馬頭鎮要塞」（安慶西南約 56 公里）〔Q4〕〔Q5〕〔Q6〕。
> - 年鑑：6 月 22 日自安慶出發的部隊 24 日在右岸兩處登陸，26 日晚集結在 Matung 南 5 公里，Matung 陣地「據稱未開一炮」在 6 月 28 日被佔〔Q7〕〔Q8〕〔Q9〕〔Q10〕。
> - China Handbook：南京失陷後中方在 Matang 設第二道江上封鎖線，前方布約 600 顆水雷〔Q11〕。FRUS v3 DOC 195（6 月 28 日）：日軍沿長江南岸，「當前目標是 Matang 障礙」，中方在 Matang 附近有激烈抵抗〔Q12〕〔Q13〕。
> - FRUS v4 DOC 174（Yarnell，6 月 29/30 日）：中國外交部稱 6 月 29 日起長江在 Lienchiachen 以上官方封鎖〔Q14〕（地名轉寫不確定）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                            | 說明                                              |
| ---- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1116` | “from_Huaining on 22 June, occupied Hsiangkou on the 24th and Katang”                           | 6 月 22 日出航、24 日香口                         |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1118` | “Fortress on the 26th.”                                                                         | 26 日佔要塞（Katang＝Matang）                     |
| Q3   | `jacar/C11110671800.txt:41`                                | “高橋、佐藤兩部隊は六月二十三日安慶を出發して揚子江南岸を西進し二十六日馬頭鎭を二十九日”        | 23 日出發、26 日馬頭鎭（已對照影像）              |
| Q4   | `jacar/C13071348600.txt:243`                               | “波田支隊ハ六月二十二日其ノ一部”                                                                | 22 日一部出航（已對照影像）                       |
| Q5   | `jacar/C13071348600.txt:244`                               | “馬頭鎮要塞”                                                                                    | 26 日馬頭鎮要塞                                   |
| Q6   | `jacar/C13071348600.txt:249`                               | “二十九日彭澤”                                                                                  | 29 日彭澤（下一事件）                             |
| Q7   | `china-year-book-1939/China_Year_Book_1939.txt:75107`      | “ly, military units which left Anking on June”                                                  | 6 月 22 日（下行）自安慶出發                      |
| Q8   | `china-year-book-1939/China_Year_Book_1939.txt:75109`      | “right bank on the 24th, and by the evening”                                                    | 24 日右岸登陸                                     |
| Q9   | `china-year-book-1939/China_Year_Book_1939.txt:75110`      | “of the 26th were concentrated 5 kilometres”                                                    | 26 日晚集結在 Matung 南 5 公里                    |
| Q10  | `china-year-book-1939/China_Year_Book_1939.txt:75113`      | “fired from the fortress guns, on June 28,”                                                     | 6 月 28 日 Matung 陣地被佔（年鑑說法）            |
| Q11  | `china-handbook-1943/part2.txt:22397`                      | “laid down in front of the Matang boom.”                                                        | 中方在 Matang 前布了約 600 顆水雷（上一行 22396） |
| Q12  | `frus/frus1938v03.txt:1716`                                | “where the immediate objective is the Matang barrier”                                           | 6 月 28 日電：日軍沿江南岸、目標 Matang 障礙      |
| Q13  | `frus/frus1938v03.txt:1716`                                | “Stiff Chinese resistance and some Chinese success in counter-attacks near Matang are reported” | 中方在 Matang 附近激烈抵抗（中方說法）            |
| Q14  | `frus/frus1938v04.txt:1412`                                | “Chinese Foreign Office advises river officially blocked above Lienchiachen from 29 June”       | 6 月 29 日起中方官方封江（連家鎮以上）            |

**各來源說法不同之處**

- 報告 EW1-05「與候選說法不同的地方」（原文）：候選 6 月 26 日佔要塞，與 JM-179、陸軍省公表版、陸戰概史一致；年鑑（B）寫 6 月 28 日。候選說「掃除江上封鎖線」：JM-179 的描述是「由海軍清除香口至湖口之間的航路」，而年鑑寫「7 月 3 日衝破江上封鎖線」，與候選的 6 月 24～26 日不是同一件事，建議分開寫。
- 報告 EW1-05「建議寫進資料的內容」（原文）：日期 1938-06-26（日方三份一致），標題「日軍佔領馬當要塞」；說明「6 月 22 日波田支隊一部自安慶出航，24 日在香口登陸，26 日佔領馬當要塞；年鑑寫 28 日」；等級 C（26 日對 28 日，日方三份對年鑑一份，建議採 26 日）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的專論記，波田支隊的一部（以兩個步兵大隊與一個山砲中隊為主）6 月 22 日自安慶出航，24 日占領香口，26 日占領馬當要塞。日本陸軍編的《支那事變陸戰概史》記 26 日占領「馬頭鎮要塞」，陸軍省的概要記 26 日「馬頭鎮」；《中國年鑑》記馬當陣地 6 月 28 日被占。

- 說明（`certaintyNote`，原文照錄）：

> 日期兩說：日方三份寫 26 日，年鑑寫 28 日。日文的「馬頭鎮」是否就是馬當，來源沒有逐字說明，這裡依位置與日期對照。出航日，陸軍省的概要寫 23 日。香口只查到在安慶西南約 40 公里，地圖上沒有標；馬當取今日的馬當渡口，是約略位置，地圖上另標出航地安慶。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】標題「在香口登陸」：JM-179:1116、概史:243-244 寫 24 日「占領香口」，主力登陸是 28 日（JM-179:1124-1126、概史:248）。（處理：標題改為「日軍占領香口與馬當要塞」。）
- 【已處理】【低】陸軍省概要 :41 寫 6 月 23 日自安慶出發（專論、概史寫 22 日），說明沒揭露。（處理：說明補「出航日，陸軍省的概要寫 23 日」。）
- 【已處理】【低】說明「香口的位置沒有查到」：概史 :244 寫「安慶西南約四十粁」。（處理：說明改為「香口只查到在安慶西南約 40 公里」；主持人對概史 :244 複驗。）

**查不到的事**

- 報告在這一條沒有另列。

### 6. `pengze-hukou`（6/29–7/4）日軍自香口陸行，占領彭澤與湖口

**資料寫了什麼**

- 日期：6 月 29 日至7 月 4 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-army-ministry-wuhan-outline`、`jacar-land-war-history-1938`、`china-year-book-1939`。
- 地點：彭澤、湖口。

**依據**

對應的報告條目：EW1-06。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-06 彭澤（6 月 29 日）、湖口（7 月 4 日）

報告的結論摘要（原文）：

> 採用日期：彭澤 6 月 29 日；湖口 7 月 4 日；等級：A；與候選說法的差異：「7 月 5 日」查不到；年鑑寫 7 月 3 日衝破江上封鎖線

**來源說法**

> - JM-179：6 月 27 日離安慶、28 日在香口登陸、克服敵抵抗，6 月 29 日佔彭澤、7 月 4 日佔湖口〔Q1〕。
> - 陸軍省公表版：6 月 29 日彭澤、7 月 4 日湖口〔Q2〕。陸戰概史：29 日彭澤、7 月 4 日湖口〔Q3〕〔Q4〕。（均已對照影像）
> - 年鑑：7 月 3 日衝破江上封鎖線，海陸軍隨即攻下湖口〔Q5〕〔Q6〕。
> - 第 11 軍戰鬥詳報：7 月 20 日在彭澤、7 月 22 日在湖口各設「戰闘司令所」（軍已在這兩地之後設司令所）〔Q7〕〔Q8〕。
> - 7 月 5 日：查不到。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                             | 說明                                        |
| ---- | ---------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------- |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1127` | “occupied Pengtae on 29 June and Hukou on 4 J”   | 29 日彭澤、7 月 4 日湖口（OCR 缺「uly」）   |
| Q2   | `jacar/C11110671800.txt:45`                                | “彭澤を又七月四日湖口を占領した”                 | 公表版：彭澤（承上行 29 日）、7 月 4 日湖口 |
| Q3   | `jacar/C13071348600.txt:249`                               | “二十九日彭澤”                                   | 29 日彭澤                                   |
| Q4   | `jacar/C13071348600.txt:249`                               | “七月四日湖口ヲ”                                 | 7 月 4 日湖口                               |
| Q5   | `china-year-book-1939/China_Year_Book_1939.txt:75122`      | “on July 3, Japanese naval and military forces”  | 7 月 3 日海陸聯合                           |
| Q6   | `china-year-book-1939/China_Year_Book_1939.txt:75123`      | “successfully attacked Hukow, the key to the”    | 攻下湖口                                    |
| Q7   | `jacar/C11112057800.txt:49`                                | “德安ニ向フ作戰ヲ準備ス此ノ間七月二十日彭澤、二” | 7 月 20 日彭澤設戰闘司令所                  |
| Q8   | `jacar/C11112057800.txt:50`                                | “十二日湖口ニ軍戰鬪司令所ヲ開設シ次テ八月三日”   | 7 月 22 日湖口設戰闘司令所                  |

**各來源說法不同之處**

- 報告 EW1-06「與候選說法不同的地方」（原文）：湖口「7 月 4 或 5 日」，來源只寫 4 日（年鑑 B 寫 3 日衝破封鎖線後攻下，沒給湖口日期）；5 日查不到。
- 報告 EW1-06「建議寫進資料的內容」（原文）：彭澤 1938-06-29、湖口 1938-07-04；等級 A；說明「波田支隊 6 月 28 日在香口登陸後陸行，29 日佔彭澤，7 月 4 日佔湖口，後方由第 106 師團接應」。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的專論記，波田支隊主力改在香口登陸、陸行奪取湖口，6 月 27 日離開安慶，28 日登陸，克服敵人抵抗，29 日占領彭澤，7 月 4 日占領湖口。陸軍省的概要與日本陸軍編的《支那事變陸戰概史》也記 6 月 29 日彭澤、7 月 4 日湖口。《中國年鑑》記 7 月 3 日日軍衝破江上封鎖線，隨即攻下湖口。

- 說明（`certaintyNote`，原文照錄）：

> 讀過的來源沒有「7 月 5 日占領湖口」的說法；年鑑的 7 月 3 日是衝破封鎖線的日期，沒有給湖口的日期。香口只查到在安慶西南約 40 公里，地圖上沒有標；彭澤與湖口標在今日縣城的位置，是約略位置。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- 報告在這一條沒有另列。

### 7. `armies-formed`（7/4–15）第 11 軍的戰鬥序列下令、第 2 軍改隸，兩軍接掌指揮

**資料寫了什麼**

- 日期：7 月 4 日至15 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jm-179`、`jacar-land-war-history-1938`、`jacar-11th-army-outline`。
- 地點：沒有標地點。

**依據**

對應的報告條目：EW1-07。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-07 第 11 軍與第 2 軍的編成（7 月 4 日令、7 月 15 日接掌）

報告的結論摘要（原文）：

> 採用日期：7 月 4 日令戰鬥序列；7 月 15 日兩軍司令官接掌指揮；等級：A；與候選說法的差異：第 2 軍實際改隸 7 月 7 日（JM-179 註 23）；第 11 軍序列見表

**來源說法**

> - JM-179：第 11 軍的戰鬥序列 7 月 4 日下令〔Q1〕；兩軍司令官 7 月 15 日在南京接掌隸下部隊〔Q2〕〔Q3〕；7 月 4 日大本營令第 2 軍改隸，實際 7 月 7 日改隸〔Q4〕〔Q5〕；7 月 15 日支那駐屯兵團擴編為第 27 師團、編入第 11 軍〔Q6〕。
> - 陸戰概史：7 月 4 日中支那派遣軍及第 2 軍戰鬥序列改定、令第 11 軍戰鬥序列〔Q7〕；第 2、第 11 軍司令官 7 月 15 日在南京接掌指揮權〔Q8〕；序列表：第 11 軍下轄第 6、第 101、第 106 師團與波田支隊〔Q9〕；7 月 15 日第 27 師團加入、8 月 1 日第 9 師團加入（表之備考）〔Q10〕〔Q11〕；兵力區分預定：第 11 軍 第 6、第 9、第 27、第 101、第 106 師團及波田支隊〔Q12〕。
> - 第 11 軍作戰經過概要：7 月 7 日令第 11 軍戰鬥序列，軍司令官 7 月 15 日正午在南京接受任務並接掌指揮〔Q13〕〔Q14〕；任務「攻略黃梅及九江附近，占領瑞昌、德安之線」（見 EW1-08）。
> - 司令官姓名：JM-179 序列表有「Commander: Yasuji Okamura」〔Q15〕（11 軍），2d Army 為 Prince Naruhiko（OCR 缺損，轉錄「Naruhllro」）；陸戰概史轉錄寫「岡田寧次」，與 JM-179 的 Okamura 及一般拼法不同，影像尚未逐字核對，採 JM-179。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                     | 說明                              |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------- |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1144` | “was issued on 4 July. The outline of these Order-s of ~ttle and the”    | 7 月 4 日令第 11 軍序列           |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1145` | “later transfers were as shown on Chart 1. Commanders of the 2d and”     | 兩軍司令官                        |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1147` | “on 15 July.”                                                            | 7 月 15 日接掌                    |
| Q4   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:858`  | “23. On 4 July, Imperial General Headquarters ordered the trans”         | 7 月 4 日大本營命令               |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:862`  | “tion for defense. Actually, the 2d Army was t r ansferred on 7 July.”   | 第 2 軍實際 7 月 7 日改隸         |
| Q6   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:866`  | “27th Division and transferred to the 11th Army. The lith Army was”      | 7 月 15 日第 27 師團轉第 11 軍    |
| Q7   | `jacar/C13071348600.txt:264`                               | “七月四日中支那派遣軍及第二軍（從來ノ編組ハ第五、第十師團）”             | 7 月 4 日序列改定                 |
| Q8   | `jacar/C13071348600.txt:311`                               | “第二、第十一軍司令官ハ七月十五日南京ニ於テ隷下諸隊ノ指揮權ヲ”           | 7 月 15 日接掌指揮權              |
| Q9   | `jacar/C13071348600.txt:287`                               | “師團｜第百六師團｜長 中將 松浦淳六郎”                                   | 序列表：第 106 師團（表格轉錄行） |
| Q10  | `jacar/C13071348600.txt:303`                               | “一、七月十五日第二十七師團（長 中將 本間雅晴）第十一軍ノ戰闘序列ニ入ル” | 7 月 15 日第 27 師團              |
| Q11  | `jacar/C13071348600.txt:295`                               | “摘要｜八月一日第十一軍ノ戰闘序列ニ入ル”                                 | 第 9 師團 8 月 1 日入第 11 軍     |
| Q12  | `jacar/C13071348600.txt:168`                               | “第十一軍　第六、第九、第二十七、第百一、第百六師團及波田支隊”           | 第 11 軍預定兵力                  |
| Q13  | `jacar/C11112057800.txt:22`                                | “昭和十三年七月七日第十一軍ノ戰鬪序列ヲ令セ”                             | 概要寫 7 月 7 日                  |
| Q14  | `jacar/C11112057800.txt:23`                                | “司令官ハ同十五日正午南京ニ於テ中支那派”                                 | 15 日正午接掌                     |
| Q15  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1203` | “Commander: Yasuji Okamura”                                              | 第 11 軍司令官 Okamura Yasuji     |

**第 11 軍的戰鬥序列**

> （7 月 15 日時）：第 6、第 101、第 106 師團、波田支隊（Q9 表，7 月 4 日）；第 27 師團 7 月 15 日加入（Q10）；第 9 師團 8 月 1 日加入（Q11）。師團長：第 6 師團 稻葉四郎、第 101 師團 伊東政喜、第 106 師團 松浦淳六郎、波田支隊 波田重一、第 27 師團 本間雅晴、第 9 師團 吉住良輔（見 jacar/C13071348600.txt:285–288, 294, 303 的轉錄）。

**各來源說法不同之處**

- 報告 EW1-07「與候選說法不同的地方」（原文）：候選「7 月 4 日令編入」：JM-179 與陸戰概史寫 4 日序列改定；第 11 軍概要寫「7 月 7 日令戰鬪序列」，第 2 軍實際 7 月 7 日改隸（JM-179 注 23）。三說不同層次，建議寫「7 月 4 日大本營令、7 月 7 日生效、7 月 15 日兩軍司令官接掌指揮」。
- 報告 EW1-07「建議寫進資料的內容」（原文）：日期 1938-07-15（兩軍司令官接掌指揮）；等級 A；備註 7 月 4 日令、7 月 7 日生效。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的專論記，第 11 軍的戰鬥序列 7 月 4 日下令，第 2 軍實際在 7 月 7 日改隸；日本陸軍編的《支那事變陸戰概史》記兩軍司令官 7 月 15 日在南京接掌指揮。《陸戰概史》列第 11 軍下轄第 6、第 101、第 106 師團與波田支隊，第 27 師團 7 月 15 日、第 9 師團 8 月 1 日加入；這份專論的序列表列第 11 軍司令官為岡村寧次。

- 說明（`certaintyNote`，原文照錄）：

> 第 11 軍序列的日期，戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》寫 7 月 4 日，第 11 軍的概要寫 7 月 7 日，接掌指揮則是 7 月 15 日。《陸戰概史》的轉錄把司令官寫成「岡田寧次」，影像未核對，這裡採這份專論的寫法。接掌地點在南京，不在地圖範圍內。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】標題「編成第 2 軍」：JM-179:1142-1144 與概史:264 寫第 2 軍「從來ノ編組ハ第五、第十師團」，只是戰鬥序列改定、改隸。（處理：標題改為「第 11 軍的戰鬥序列下令、第 2 軍改隸，兩軍接掌指揮」。）
- 【已處理】【低】摘要「大本營 7 月 4 日令第 11 軍的戰鬥序列」：JM-179:1143-1144、概史:264-265、第 11 軍概要:22 都是被動句，沒寫誰下令；只有第 2 軍改隸 JM-179:858 寫 IGHQ。（處理：摘要拿掉「大本營」，改為「戰鬥序列 7 月 4 日下令」（被動句）。）

**查不到的事**

- 報告在這一條沒有另列。

### 8. `gutang-landing`（7/23）波田支隊在姑塘敵前登陸

**資料寫了什麼**

- 日期：7 月 23 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-11th-army-outline`、`jm-179`、`jacar-land-war-history-1938`。
- 地點：姑塘。

**依據**

對應的報告條目：EW1-08。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-08 姑塘登陸（7 月 23 日）

報告的結論摘要（原文）：

> 採用日期：波田支隊 7 月 23 日；第 106 師團 7 月 24 日；等級：波田 A；106 師團 C；與候選說法的差異：候選把兩者寫同一天；日方詳報有一處月份誤植為「八月」

**來源說法**

> - 第 11 軍戰鬥詳報（C11112073400）：7 月 19 日令（呂集作命第九號）波田支隊 23 日未明姑塘附近奇襲登陸攻九江；第 106 師團接續在姑塘上陸〔Q1〕〔Q2〕；波田支隊 7 月 23 日未明冒敵猛射在姑塘（湖口西南約 12 公里）北側湖岸登陸〔Q3〕〔Q4〕；第 106 師團於「八月二十四日」早朝續上陸〔Q5〕（影像確認為「八月」，上下文是七月，月份是原文誤植）。
> - 第 11 軍作戰概要：7 月 23 日海軍協同，波田支隊在姑塘敵前登陸，第 106 師團接續〔Q6〕〔Q7〕。
> - JM-179：19 日令波田支隊 23 日在 Kutang 附近登陸，第 106 師團接著登陸；23 日黎明波田支隊在 Kutang 北登陸〔Q8〕〔Q9〕。
> - 陸戰概史：7 月 23 日拂曉冒敵火在姑塘北方登陸〔Q10〕。
> - C11112055000《九江攻略戰ノ概要》（影像直讀，無轉錄）：p002「軍ハ九江攻略ノ為…波田支隊ヲ以テ二十三日未明ヲ期シテ姑塘（湖口西南約十二粁）附近ニ上陸ヲ強行シ第百六師團之ニ續行シ」；p003「第百六師團ハ二十四日未明波田支隊ニ引續キ姑塘附近ニ上陸セシ」。（影像直讀）

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                 | 說明                                  |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------- |
| Q1   | `jacar/C11112073400.txt:139`                               | “（二）波田支隊ハ二十三日未明姑塘附近ノ湖岸ニ奇襲”                   | 命令：23 日未明奇襲上陸               |
| Q2   | `jacar/C11112073400.txt:140`                               | “上陸シ所在ノ敵ヲ撃破シテ九江ヲ攻略ス”                               | 攻略九江                              |
| Q3   | `jacar/C11112073400.txt:156`                               | “五、波田支隊ハ七月二十三日未明敵ノ猛射ヲ冒シ姑塘”                   | 7 月 23 日未明登陸（已對照影像 p008） |
| Q4   | `jacar/C11112073400.txt:157`                               | “（湖口西南約十二粁）北側湖岸ニ上陸シ陸海軍飛”                       | 姑塘位置                              |
| Q5   | `jacar/C11112073400.txt:160`                               | “第百六師團ハ八月二十四日早朝ヨリ波田支隊ニ引續”                     | 106 師團跟進（月份誤植，見上）        |
| Q6   | `jacar/C11112057800.txt:35`                                | “江南ニ在リテハ七月二十三日海軍協同ノ下ニ波田支”                     | 7 月 23 日海軍協同（已對照影像 p002） |
| Q7   | `jacar/C11112057800.txt:36`                                | “隊ヲ以テ姑塘ニ敵前上陸ヲ敢行シ第百六師團之”                         | 敵前上陸、106 師團跟進                |
| Q8   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1284` | “immediately and the Hata Detachment to land near Kutang on 23 July” | 19 日令 23 日登陸                     |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1291` | “At daybreak on 23 July the Hata Detachment landed north of”         | 23 日黎明登陸                         |
| Q10  | `jacar/C13071348600.txt:366`                               | “波田支隊ハ七月二十三日拂曉敵火ヲ冒シテ姑塘北方ニ上陸シ”             | 23 日拂曉                             |

**各來源說法不同之處**

- 報告 EW1-08「與候選說法不同的地方」（原文）：候選把兩部隊都寫 7 月 23 日。日方：波田支隊 23 日；第 106 師團跟著登陸，C11112055000（影像）寫 24 日未明，詳報寫「八月二十四日」（誤植的七月二十四日）。
- 報告 EW1-08「建議寫進資料的內容」（原文）：日期 1938-07-23（波田支隊；第 106 師團 24 日跟進）；地點 姑塘（鄱陽湖西岸，湖口西南約 12 公里）；標題「波田支隊在姑塘敵前上陸」；等級：波田 A、第 106 師團 C（23 或 24）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 11 軍 7 月 19 日的命令要波田支隊 23 日未明在姑塘附近奇襲登陸，進攻九江。戰鬥詳報記，支隊 23 日未明冒著敵人的猛射，在姑塘（湖口西南約 12 公里）北側湖岸登陸；戰後日本軍官替美軍寫的專論與日本陸軍編的《支那事變陸戰概史》也記 23 日拂曉在姑塘北方登陸。詳報記第 106 師團從 24 日早晨起接續登陸。

- 說明（`certaintyNote`，原文照錄）：

> 第 106 師團的登陸日只有詳報寫明 24 日，月份誤植成「八月」，依上下文是 7 月；軍的概要只寫它接續登陸。姑塘的座標是今姑塘鎮，在地圖上的湖口西南約 17 公里，與來源的「湖口西南約 12 公里」方位相符、距離有出入，是約略位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【未採用】【低，不確定】說明「第 106 師團的登陸日只有詳報寫明 24 日」：報告 EW1.md:257 說影像直讀的 C11112055000 p003 也寫 24 日；該文件不在 `sources.ts`，也沒有轉錄，無法開全文確認。（處理：不確定項：該影像件不在 `sources.ts`、沒有轉錄，無法開全文；資料不改，列備查。）

**查不到的事**

- 報告在這一條沒有另列。

### 9. `jiujiang`（7/26）日軍占領九江

**資料寫了什麼**

- 日期：7 月 26 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-report`、`jacar-land-war-history-1938`、`jm-179`、`frus-1938-v4`、`china-year-book-1939`。
- 地點：九江、小池口。

**依據**

對應的報告條目：EW1-09。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-09 佔領九江（7 月 26 日）

報告的結論摘要（原文）：

> 採用日期：7 月 26 日（陸軍：拂曉進入；海軍陸戰隊：25 日夜登陸、26 日掃蕩）；等級：A；與候選說法的差異：陸戰概史寫「25 日海軍陸戰隊佔領」，與陸軍 26 日不同，列兩說

**來源說法**

> - 陸軍：波田支隊 7 月 26 日拂曉進入九江，當日完成佔領〔Q1〕〔Q2〕；陸軍省公表版：「湖口を占領した高橋、佐藤等各部隊は海軍と協同し七月二十六日九江を攻略した」〔Q3〕；第 11 軍作戰概要：第 106 師團接續登陸，26 日占領九江〔Q4〕。C11112055000 影像：波田支隊 25 日夕進出「八里坡」（九江東南約 4 公里）、26 日拂曉進入九江、同夕完成佔領（影像直讀）。
> - 海軍：25 日夜在九江日清碼頭上陸，26 日掃蕩舊日本租界並佔領九江飛行場〔Q5〕〔Q6〕〔Q7〕。
> - 陸戰概史：「波田支隊…二十六日九江ニ進出ス（九江ハ二十五日海軍陸戰隊之ヲ占領ス）」〔Q8〕。
> - JM-179：小池口（Hsiaochihkou，九江對岸）「已在 7 月 25 日被海軍陸戰隊佔領」〔Q9〕；JM-179 本段沒有九江日期。
> - 非日方：FRUS v4（8 月 1 日 10 時，Johnson 自漢口）「九江於 7 月 26 日被日軍佔領」〔Q10〕；年鑑「7 月 26 日清晨日軍佔九江」〔Q11〕。China Handbook 只說「After the enemy landing at Kiukiang」，沒有日期〔Q12〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                     | 說明                                                      |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:190`                               | “波田支隊ハ八月二十六日拂曉九江ニ進入シ同日之”                                           | 26 日拂曉進入（月份誤植，上下文是 7 月；已對照影像 p011） |
| Q2   | `jacar/C11112073400.txt:191`                               | “カ占領ヲ完了セルモ支隊ノ九江ニ進入スルヤ同地ノ”                                         | 同日完成佔領                                              |
| Q3   | `jacar/C11110671800.txt:58`                                | “湖口を占領した高橋、佐藤等各部隊は海軍と協同し七月二十六日九江を攻略した。平田、石本、” | 26 日攻略九江（已對照影像）                               |
| Q4   | `jacar/C11112057800.txt:37`                                | “ニ踵續シ二十六日九江ヲ占領シ爾後頑敵ヲ西南方”                                           | 26 日占領九江（已對照影像）                               |
| Q5   | `jacar/C11112073400.txt:202`                               | “敢然溯江ヲ強行シ二十五日夜九江日清”                                                     | 海軍 25 日夜溯江到日清碼頭                                |
| Q6   | `jacar/C11112073400.txt:206`                               | “碼頭ニ上陸ヲ決行シ二十六日舊日本租界ノ掃蕩ヲ”                                           | 26 日掃蕩舊日本租界                                       |
| Q7   | `jacar/C11112073400.txt:207`                               | “完了スルト共ニ九江飛行場ヲ占領セリ”                                                     | 佔領九江飛行場                                            |
| Q8   | `jacar/C13071348600.txt:367`                               | “九江ハ二十五日海軍陸戰隊之ヲ占領ス”                                                     | 陸戰概史：海軍陸戰隊 25 日占領（與詳報 26 日掃蕩不同）    |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1355` | “.31~ Hsiaochihkou had already been occupied by a naval landing”                         | 小池口已被海軍登陸部隊佔領                                |
| Q10  | `frus/frus1938v04.txt:1533`                                | “Kiukiang was occupied by Japanese forces on July 26.”                                   | 7 月 26 日九江被日軍佔領                                  |
| Q11  | `china-year-book-1939/China_Year_Book_1939.txt:75134`      | “of July 26 the Japanese occupied Kiukiang.”                                             | 年鑑：26 日                                               |
| Q12  | `china-handbook-1943/part3.txt:1014`                       | “After the enemy landing at Kiukiang,”                                                   | 中方記載無日期                                            |

**各來源說法不同之處**

- 報告 EW1-09「與候選說法不同的地方」（原文）：陸軍 26 日一致；海軍陸戰隊：25 日夜上陸（詳報）、26 日掃蕩（詳報）、25 日「占領」（陸戰概史）——日方內部有 25 日對 26 日；候選沒有細分。
- 報告 EW1-09「建議寫進資料的內容」（原文）：日期 1938-07-26；標題「日軍佔領九江」；說明「波田支隊 7 月 26 日拂曉自東南方的八里坡進入九江；海軍陸戰隊 25 日夜自長江在日清碼頭登陸，26 日掃蕩舊日本租界；第 106 師團跟進」；等級 A（26 日，FRUS 與年鑑一致）；海軍 25 日列 C。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 陸軍省的概要寫，日軍與海軍協同，7 月 26 日攻略九江；戰鬥詳報記，波田支隊 26 日拂曉進入九江，同日完成占領。詳報另記，海軍陸戰隊 25 日夜在日清碼頭登陸，26 日掃蕩舊日本租界、占領九江飛行場。美國的電報與《中國年鑑》都記九江 7 月 26 日被日軍占領。

- 說明（`certaintyNote`，原文照錄）：

> 海軍陸戰隊的日子，詳報寫 25 日夜登陸、26 日掃蕩，日本陸軍編的《支那事變陸戰概史》寫「25 日占領」，日方文件之間差一天；詳報把 26 日誤植成「八月」。九江與小池口的座標是市中心點與車站點，只是近似位置。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- 報告在這一條沒有另列。

### 10. `huangmei`（7/26–8/2）第 6 師團占太湖、宿松與黃梅

**資料寫了什麼**

- 日期：7 月 26 日至8 月 2 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jm-179`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-outline`。
- 地點：太湖、宿松、黃梅。

**依據**

對應的報告條目：EW1-10。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-10 江北：太湖、宿松、黃梅（7 月 26 日至 8 月 2 日）

報告的結論摘要（原文）：

> 採用日期：太湖 7 月 26 日、宿松 8 月 1 日、黃梅 8 月 2 日；等級：太湖、宿松、黃梅 A；「疫病、洪水停頓」只有年鑑概括，B；與候選說法的差異：C11112057800 寫黃梅 8 月 28 日，與其他來源及它自己的詳報不一致，列 C 註記

**來源說法**

> - 陸軍省公表版：7 月 26 日佔太湖，8 月 1 日宿松，8 月 2 日黃梅，之後集結在黃梅附近〔Q1〕〔Q2〕〔Q3〕（已對照影像 p002）。
> - 第 11 軍詳報：第 6 師團 7 月 25 日朝自潛山附近出發，26 日佔太湖，8 月 1 日宿松、2 日黃梅〔Q4〕〔Q5〕（已對照影像 p013、p014）。
> - 陸戰概史：第 6 師團 7 月 24 日自潛山附近出發，8 月 2 日佔黃梅〔Q6〕〔Q7〕。JM-179：6 師團 7 月 24 日自潛山出發，8 月 2 日佔黃梅〔Q8〕〔Q9〕。
> - 年鑑：7 月 26 日「從合肥來的一個縱隊」佔太湖〔Q10〕〔Q11〕；8 月 2 日黃梅（OCR 破損，見下）。
> - 疫病與洪水：年鑑只說「漢口攻勢因酷暑與霍亂、痢疾、瘧疾而晚啟動」〔Q12〕；FRUS v3 6 月 28 日提到太湖附近長江水淹，使日軍陸路改走南岸（那是 6 月）。第 6 師團因疫病、洪水停頓：查不到。詳報寫的是第 6 師團在黃梅一帶擊退大別山方面的敵攻擊、確保補給路〔Q13〕。
> - C11112057800（概要）寫「八月二十八日黄梅ヲ攻略シ九月六日廣濟ニ進出ス」〔Q14〕〔Q15〕；與詳報自己的敘述（8 月 2 日佔黃梅，8 月 28 日主力集結完成，30 日開始攻廣濟）不合，影像確認是「二十八日」。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                     | 說明                                                            |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Q1   | `jacar/C11110671800.txt:51`                                | “中野、長谷川、古賀、中村等の諸部隊は六月十九日潛水右岸の敵陣地を突破し七月二十六日太湖” | 7 月 26 日太湖                                                  |
| Q2   | `jacar/C11110671800.txt:54`                                | “の敵を驅逐しつゝ南進し中野、長谷川等の諸隊は八月一日宿松を佐野、若松等の諸隊は同月二日” | 8 月 1 日宿松、2 日                                             |
| Q3   | `jacar/C11110671800.txt:55`                                | “黄梅を夫々占領し爾後黄梅附近に兵力を集結した”                                           | 黃梅                                                            |
| Q4   | `jacar/C11112073400.txt:211`                               | “二十六日太湖ヲ占領シ”                                                                   | 26 日太湖                                                       |
| Q5   | `jacar/C11112073400.txt:217`                               | “敢行シ八月一日宿松ヲ、同二日黄梅ヲ占領シ爾後黄”                                         | 8 月 1 日宿松、2 日黃梅                                         |
| Q6   | `jacar/C13071348600.txt:363`                               | “第六師團ハ七月二十四日潛山附近出發途中敵ノ抵抗ヲ排除シ八月二”                           | 7 月 24 日出發                                                  |
| Q7   | `jacar/C13071348600.txt:364`                               | “日黃梅ヲ占領ス”                                                                         | 8 月 2 日黃梅                                                   |
| Q8   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1289` | “The 6th Division left Chienshan on 24 July, and, overcomin~”                            | 7 月 24 日自潛山出發                                            |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1290` | “enemy resistance on the way, occupied Huangmei on 2 August.”                            | 8 月 2 日佔黃梅                                                 |
| Q10  | `china-year-book-1939/China_Year_Book_1939.txt:75135`      | “On the same day, a column from Hofei, on”                                               | 7 月 26 日（承上）合肥來的縱隊                                  |
| Q11  | `china-year-book-1939/China_Year_Book_1939.txt:75137`      | “Taihu, north of Susung, opposite Kiukiang,”                                             | 太湖                                                            |
| Q12  | `china-year-book-1939/China_Year_Book_1939.txt:75147`      | “heat, and the prevalence of sickness—cholera,”                                          | 酷暑與疫病（年鑑泛指，B）                                       |
| Q13  | `jacar/C11112073400.txt:220`                               | “ヲ擊退シ安慶——潜山——黄梅道ノ後方補給ヲ”                                                 | 擊退敵攻擊、確保補給路（第 6 師團，未提疫病；下行「確保セリ」） |
| Q14  | `jacar/C11112057800.txt:33`                                | “山附近ヲ發シ獨力所在ノ衆敵ヲ擊破シテ八月二”                                             | 概要                                                            |
| Q15  | `jacar/C11112057800.txt:34`                                | “十八日黄梅ヲ攻略シ九月六日廣濟ニ進出ス”                                                 | 28 日黃梅（與其他不合，C）                                      |

**各來源說法不同之處**

- 報告 EW1-10「與候選說法不同的地方」（原文）：候選「黃梅 8 月 2 或 3 日」，來源 8 月 2 日（4 份）；3 日查不到。C11112057800 寫 28 日，與同一軍的詳報、JM-179、陸戰概史、陸軍省公表版不同，建議視為概要誤記或指另一件事（詳報 8 月 28 日是主力集結完成）。疫病與洪水導致停頓：第 6 師團無來源。
- 報告 EW1-10「建議寫進資料的內容」（原文）：太湖 1938-07-26、宿松 1938-08-01、黃梅 1938-08-02；標題「第 6 師團佔太湖、宿松、黃梅」；等級 A；備註 C11112057800 另寫 28 日。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 6 師團 7 月 25 日早晨自潛山附近起攻擊前進（另三份日方文件寫 24 日出發），26 日占領太湖，8 月 1 日占領宿松，2 日占領黃梅；戰後日本軍官替美軍寫的專論、日本陸軍編的《支那事變陸戰概史》與陸軍省的概要也記 8 月 2 日黃梅。第 11 軍的作戰經過概要卻寫「八月二十八日黃梅ヲ攻略」。

- 說明（`certaintyNote`，原文照錄）：

> 黃梅有兩說：8 月 2 日（四份文件）與 8 月 28 日（概要）；詳報另記師團 28 日在黃梅附近集結完畢，概要的 28 日是否指這件事，來源沒說。師團出發日也差一天（24 日對 25 日）。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- 報告在這一條沒有另列。

### 11. `monocacy`（7/30–8/1）美艦莫諾卡西號在九江與日方交涉

**資料寫了什麼**

- 日期：7 月 30 日至8 月 1 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`frus-1938-v4`。
- 地點：九江。

**依據**

對應的報告條目：EW1-11。引文表從報告抄來，沒有改寫原文。

#### 報告 EW1-11 美國砲艦 Monocacy 在九江（FRUS）

報告的結論摘要（原文）：

> 採用日期：7 月 26 日九江陷落；7 月 30 日 Monocacy 艦長會見日本海軍；8 月 1 日起交涉；等級：A（FRUS）；與候選說法的差異：8 月中旬起 Monocacy 想下駛上海被拒

**來源說法**

> - 6 月 29/30 日 Yarnell：計畫 Monocacy 留在九江〔Q1〕。
> - 7 月 6 日：中方通知九江所有外國砲艦退到武穴以上，江面將布雷封鎖；艦長答不移動〔Q2〕〔Q3〕。7 月 10 日（Johnson）：艦已不能上駛，將在九江上游 3 英里下錨，作為第三國非戰鬥船隻集中點〔Q4〕〔Q5〕。
> - 7 月 28 日 Johnson：「Oahu 與 Monocacy 現在日軍佔領區」〔Q6〕。
> - 8 月 1 日電：7 月 30 日 Monocacy 艦長會見日本海軍高級軍官，通知 8 月 1 日要與九江城內美國人聯絡，並移到標準石油設施；日方說戰區涵蓋湖口到九江、仍有水雷，且九江城仍有激烈游擊戰，拒絕〔Q7〕〔Q8〕；「九江被佔後，我們對城內美國公民狀況沒有確切消息」〔Q9〕；8 月 1 日艦長再說明，日方回答「受南京命令，據信命令來自陸軍」〔Q10〕。
> - 8 月 3 日 Yarnell：「戰鬥已結束」，請求准許艦前往標準石油設施〔Q11〕。8 月 15～16 日：日本海軍上將拒絕准許 Monocacy 下駛〔Q12〕；8 月 21 日：Yarnell 決定推遲下駛〔Q13〕。

**引文**

| 代號 | 檔案:行號                   | 原文                                                                                                                                                               | 說明                                          |
| ---- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| Q1   | `frus/frus1938v04.txt:1412` | “Plan Monocacy remain Kiukiang unchanged.”                                                                                                                         | 計畫留在九江                                  |
| Q2   | `frus/frus1938v04.txt:1418` | “The river will be mined and blockaded between Kiukiang”                                                                                                           | 中方通知江面將布雷                            |
| Q3   | `frus/frus1938v04.txt:1418` | “Am not moving at present but prepared to move to mileage 446 when considered interfering and unsafe.”                                                             | 艦長不移動                                    |
| Q4   | `frus/frus1938v04.txt:1430` | “Monocacy is proceeding this afternoon to anchor 3 miles above Kiukiang”                                                                                           | 7 月 10 日在九江上游下錨                      |
| Q5   | `frus/frus1938v04.txt:1430` | “that place in question will be a concentration point for all third country non-combatant shipping”                                                                | 第三國船隻集中點                              |
| Q6   | `frus/frus1938v04.txt:1498` | “The Oahu and the Monocacy are now in the Japanese occupied section.”                                                                                              | 7 月 28 日在日軍佔領區                        |
| Q7   | `frus/frus1938v04.txt:1533` | “heavy guerrilla fighting continues about city”                                                                                                                    | 日方：九江城內仍有激烈游擊戰                  |
| Q8   | `frus/frus1938v04.txt:1534` | “It is not mandatory that Monocacy move.”                                                                                                                          | 美方：不必移動                                |
| Q9   | `frus/frus1938v04.txt:1536` | “We have had no certain information regarding the welfare of American citizens in the city of Kiukiang since the Japanese occupied the city.”                      | 無法確認美僑狀況                              |
| Q10  | `frus/frus1938v04.txt:1551` | “Japanese very cordially volunteered information that senior naval officer desired cooperate but acting under orders Nanking which understand originate from Army” | 8 月 1 日日方回應：命令來自南京、據信出自陸軍 |
| Q11  | `frus/frus1938v04.txt:1575` | “Fighting is now over and though some mines may still be present”                                                                                                  | 8 月 3 日：戰鬥已結束                         |
| Q12  | `frus/frus1938v04.txt:1595` | “Japanese Admiral refuses permission to vessel to pass down river”                                                                                                 | 日本海軍拒絕下駛                              |
| Q13  | `frus/frus1938v04.txt:1635` | “will delay sailing Monocacy until later date”                                                                                                                     | 艦繼續滯留                                    |

**各來源說法不同之處**

- 報告 EW1-11「與候選說法不同的地方」（原文）：候選的概述正確；細節：Monocacy 7 月 10 日起停在九江上游 3 英里處，7 月 26 日九江陷落後被日軍佔領區包圍。
- 報告 EW1-11「建議寫進資料的內容」（原文）：日期 1938-07-30（艦長會見日本海軍）；地點 九江；標題「美艦 Monocacy 在九江與日軍交涉」；等級 A（FRUS，一手）；說明「九江陷落後，Monocacy 艦長要求聯絡城內美僑並移到標準石油設施，日方拒絕；8 月起交涉延續到下旬」。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 美國的電報記，砲艦莫諾卡西號（U.S.S. Monocacy）7 月 10 日當天下午前往九江上游 3 英里處下錨，7 月 28 日已在日軍占領區內。7 月 30 日艦長會見日本海軍的高級軍官，說要與九江城內的美國人聯絡、把艦移回標準石油公司的設施；日方說戰區仍有水雷與游擊戰，暫時都不行。31 日日方來信：九江的軍事當局不同意派人進城，在南京的海軍上級不同意移艦。8 月中旬日本海軍上將仍拒絕該艦下駛。

- 說明（`certaintyNote`，原文照錄）：

> 都是美方電報的記載；日方的說法只見於電報的轉述，讀過的日軍文件沒有這件事。艦長 8 月 1 日回報：日方說那位海軍軍官奉的是南京的命令，艦長的理解是命令出自陸軍。美方 8 月 1 日的電報說，九江被占領後沒有城內美國公民的確切消息。九江座標是市中心點，近似。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】摘要「7 月 30 日艦長會見日本海軍的高級軍官…日方說戰區仍有水雷與游擊戰，不同意，並說命令來自南京、據信出自陸軍」把三件事併成一段：7/30 會見（`frus/frus1938v04.txt:1531-1532`）只有水雷、游擊戰、請暫不移動；7/31 日方來信（:1534）寫「higher naval authority at Nanking」不同意；「acting under orders Nanking which understand originate from Army」是 8/1 艦長向海軍上將的回報（:1551），「which understand」是美方的理解，不是日方說的。（處理：摘要拆成 7 月 30 日會見與 31 日來信兩段；「艦長的理解是命令出自陸軍」移到說明（8 月 1 日回報）；主持人對 :1551 複驗。）

**查不到的事**

- 報告在這一條沒有另列。

### 12. `nanxun-railway`（8/4–10）第 106 師團沿南潯線南下受阻

**資料寫了什麼**

- 日期：8 月 4 日至10 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jm-179`、`china-handbook-1943`、`jacar-army-ministry-wuhan-outline`。
- 地點：沙河、九江。

**依據**

對應的報告條目：EW2-01。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-01 第 106 師團沿南潯鐵道南下受阻（8/4–8/10）

報告的結論摘要（原文）：

> 採用日期：8/4 起攻沙河、馬鞍山一帶，8/10 一時中止攻勢；等級：A；與候選說法的差異：沒有「金官橋」，來源寫沙河（九江西南約 15 粁）、大天山、馬鞍山；「8 月上旬南下」成立（7/25 起前進，7/29 到茶子山、紗帽山線）

**來源說法**

> - 7/25 軍命令第 106 師團追擊至七里湖南方，占大天山、馬鞍山、金家山要地〔Q1〕。師團 7/25 自高礁陳村附近前進，7/29 第一線到茶子山、紗帽山線〔Q2〕。
> - 8/4 黎明起從沙河（九江西南約 15 粁）、沙帽山線攻擊〔Q3〕；右翼奪得大天山，但地形、道路不利且「マラリヤ」「下痢」患者多發〔Q4〕；8/10 一時中止攻擊，第一線退守大天山—馬鞍山北側—范家山線〔Q5〕。
> - 陸軍省公表版：7/31 占領沙河站（九江西南方）〔Q6〕。
> - JM-179：自 8/4 為奪馬鞍山一帶要點進攻，無進展，僵持約一個月〔Q7〕。中方 China Handbook：「106th Division waged an uphill fight but made no progress」〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                    | 說明                                                           |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:180`                               | “（二）第百六師團ハ敵ヲ追擊シテ速ニ七里湖南方”          | 7/25 命令（呂集作命第十三號）中 106D 任務（影像：未對照影像）  |
| Q2   | `jacar/C11112073400.txt:271`                               | “ツツ二十九日夕刻其第一線ヲ以テ茶子山（七里”            | 7/29 到茶子山                                                  |
| Q3   | `jacar/C11112073400.txt:273`                               | “ノ線ニ進出シ次テ八月四日黎明沙河（九江”                | 8/4 起攻擊沙河（未對照影像）                                   |
| Q4   | `jacar/C11112073400.txt:281`                               | “サス剰ヘ諸隊ハ「マラリヤ」及下痢患者多發シ”            | 疾病多發（兼 EW2-14）                                          |
| Q5   | `jacar/C11112073400.txt:284`                               | “ラス八月十日一時攻擊ヲ中止シ第一線ヲ以テ大”            | 8/10 中止                                                      |
| Q6   | `jacar/C11110671800.txt:65`                                | “南潯線方面の敵を擊破し七月三十一日沙河站驛”            | 陸軍省：7/31 占領沙河站                                        |
| Q7   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1340` | “progress. This stalemate continued for about a month.” | 8/4 起僵持約一個月                                             |
| Q8   | `china-handbook-1943/part3.txt:1019`                       | “uphill fight but made no progress despite”             | 中方說法（上句在 :1018 “The enemy’s 106th Division waged an”） |

**各來源說法不同之處**

- 報告 EW2-01「與候選說法不同的地方」（原文）：「金官橋」在本機所有來源都 grep 不到（`jacar/C1111*.txt`、JM-179、China Handbook／Year Book），不採。「沙河」成立。
- 報告 EW2-01「建議寫進資料的內容」（原文）：日期 1938-08-04（開始攻擊）；地點 沙河（九江西南約 15 粁，座標未取得）；標題「第 106 師團在南潯線受阻」；說明：日方記 8/4 起攻、8/10 中止攻勢，患者多發；等級 A。尚未確認：沙河的 1938 年位置（Nominatim 查到的是今沙河街道 29.617,115.885，但來源說「九江西南約 15 粁」，兩者是否同一處未驗證）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 106 師團 8 月 4 日黎明起從沙河（九江西南約 15 公里）一線攻擊，右翼奪得大天山，但地形與道路不利，部隊多有瘧疾與下痢的患者，8 月 10 日一時中止攻擊。戰後日本軍官替美軍寫的專論記僵持約一個月；中方手冊說日軍第 106 師團打了一場「uphill fight」而沒有進展。

- 說明（`certaintyNote`，原文照錄）：

> 沙河的座標是今沙河街道，是否就是來源寫的「九江西南約 15 公里」那一處沒有驗證，是約略位置。疾病只有「多發」的記載，沒有人數。陸軍省的概要記 7 月 31 日已占領沙河站。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【未採用】【低，不確定】`jacar/C11110671800.txt:65` 寫沙河站在「九江西南方三〓五粁」（一字掃描不明），詳報 `jacar/C11112073400.txt:273` 寫約 15 粁；說明沒提，也不能說兩份矛盾。（處理：不確定項（掃描有一字不明），不能說兩份矛盾；資料不改，列備查。）

**查不到的事**

- EW2-01：尚未確認：沙河的 1938 年位置（Nominatim 查到的是今沙河街道 29.617,115.885，但來源說「九江西南約 15 粁」，兩者是否同一處未驗證）。

### 13. `xingzi`（8/20–21）佐藤支隊占領星子，之後在隘口街方向受阻

**資料寫了什麼**

- 日期：8 月 20 日至21 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-land-war-history-1938`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`、`china-handbook-1943`。
- 地點：星子、隘口。

**依據**

對應的報告條目：EW2-02。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-02 第 101 師團登陸、星子、東西孤嶺與隘口街（8/20–10/9）

報告的結論摘要（原文）：

> 採用日期：星子 8/21（佐藤支隊）；8/20 是海軍陸戰隊於神定湖登陸；等級：A（日方）／C（中方 8/22）；與候選說法的差異：隘口街要到 **10/9** 才攻下；東孤嶺最高點 9/6、西孤山 9/13 占領；伊東負傷日查不到

**來源說法**

> - 8/12 軍命令（呂集作命第二十三號）：第 101 師團經高礁陳村南進、速攻星子，再到隘口街附近，準備向德安前進〔Q1〕。
> - 佐藤支隊 8/20 與自神定湖上陸的海軍陸戰隊一部協力攻星子〔Q2〕；佐藤支隊 8/21 攻略星子〔Q3〕；陸軍省版 8/21 占領星子〔Q4〕；JM-179 同〔Q5〕。
> - 師團長指揮星子—隘口街道方向攻擊，被險峻地形阻住〔Q6〕；9/6 概ネ占東孤嶺最高點（標高 350 的 9 高地）〔Q7〕；9/13 占西孤山（標高 251.2 高地）〔Q8〕。
> - 9/20 軍命令 101D 向德安進出，9/26 起再度攻勢（戰車、野戰重砲）；10/9 攻略隘口街；10/18 到德安川線〔Q9〕〔Q10〕。
> - 中方（China Handbook）：「landing … at Sintze on the western shore of Poyang Lake … on August 22」〔Q11〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                               | 說明                                                                                         |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:240`                               | “八、八月十二日軍司令官ハ海軍ト協力シテ鄱陽湖西岸”                 | 8/12 命令（影像 p016：已對照影像）                                                           |
| Q2   | `jacar/C11112073400.txt:253`                               | “十日神定湖附近ヨリ上陸セル海軍陸戰隊ノ”                           | 8/20 海軍陸戰隊上陸（上行 :252 “隊半、野砲四中隊 十五榴一中隊基幹）ヲ以テ二”）（未對照影像） |
| Q3   | `jacar/C13071348600.txt:381`                               | “佐藤支隊ハ八月二十一日星子ヲ攻略シ續イテ”                         | 8/21 佐藤支隊攻略星子（影像 p019：已對照影像，可見「八月二十一日星子ヲ攻略シ」）             |
| Q4   | `jacar/C11110671800.txt:67`                                | “方地區に上陸し同月二十一日星子を占領した”                         | 陸軍省版 8/21 占領                                                                           |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1351` | “Sato Detachment captured Hsingtzu on 21 August and then attacked” | JM-179：8/21                                                                                 |
| Q6   | `jacar/C11112073400.txt:259`                               | “テ星子ーー隘口街道ニ沿フ地區ノ敵ニ對シ猛暑ト”                     | 受阻（未對照影像）                                                                           |
| Q7   | `jacar/C11112073400.txt:262`                               | “六日概ネ東孤嶺最高點（標高三五〇、九高地）”                       | 9/6 東孤嶺（上行 :261 “ノ進捗意ノ如クナラス逐次敵陣地ヲ奪取シ九月”）                         |
| Q8   | `jacar/C11112073400.txt:263`                               | “ヲ又九月十三日西孤山（標高二五一、二高地）占領”                   | 9/13 西孤山                                                                                  |
| Q9   | `jacar/C11112057800.txt:94`                                | “戰ヲ重ヌルコト二旬十月九日隘口街ヲ突破シ十八日”                   | 10/9 突破隘口街、10/18 德安川線                                                              |
| Q10  | `jacar/C11112073500.txt:290`                               | “動機トシテ追擊ヲ開始シ九日隘口街ヲ攻略次テ”                       | 10/9 隘口街攻略（後冊；影像 p022 未對照）                                                    |
| Q11  | `china-handbook-1943/part3.txt:1026`                       | “and southeast of Kiukiang on August 22.”                          | 中方：8/22 星子登陸                                                                          |

**師團長負傷**

> **查不到**。JM-179 只列「Lt Gen Masaki Ito」為師團長（jm/JM-179…:1231，名單表）；呂集團兩冊與 C11112057800 沒有師團長負傷的句子；C13031750700 我只看了 p003、p019、p020。若要查，從該件 p021 以後（9 月中旬、隘口街期間）逐頁看。

**各來源說法不同之處**

- 報告 EW2-02「與候選說法不同的地方」（原文）：(1) 日期：登陸（海軍陸戰隊）8/20、攻略星子 8/21，候選 8/20/21 可併為「8/20 登陸、8/21 佔領」；中方 8/22 → C，建議資料採 8/21（A）。(2) 隘口街是 **10/9 才攻下**，不是 9 月；9 月只在東西孤嶺（9/6、9/13）。(3) 東西孤嶺：C11112073400 寫「西孤山」（9/13）；C11112057800:93 寫「西孤嶺」（9/13）；JM 無此名。第 101 師團自己的文件 C13031750700 p020（頁碼 0741）我讀到類似「十二日…西孤山ヲ攻略ス」的句子，但手寫體不確定，不採，建議你複查。
- 報告 EW2-02「建議寫進資料的內容」（原文）：日期 1938-08-21；地點 星子（今廬山市南康鎮）；標題「第 101 師團（佐藤支隊）佔星子」；說明：8/20 海軍陸戰隊於神定湖上陸，8/21 佐藤支隊攻略星子，之後在東西孤嶺、隘口街方向受阻，10/9 才攻下隘口街；等級 A；伊東負傷日期未確認。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 11 軍 8 月 12 日令第 101 師團南進攻星子，再到隘口街附近。戰鬥詳報記佐藤支隊與 20 日在神定湖附近上陸的海軍陸戰隊一部協力攻略星子，沒有寫攻略的日期；日本陸軍編的《支那事變陸戰概史》、陸軍省與戰後日本軍官替美軍寫的專論記 21 日攻略星子。之後師團在星子至隘口街的道路上進展緩慢，詳報記 9 月 6 日大致占領東孤嶺最高點；軍的概要記 10 月 9 日突破隘口街。

- 說明（`certaintyNote`，原文照錄）：

> 星子兩說：日方記 8 月 21 日攻略，中方手冊記 8 月 22 日日軍在星子登陸。星子座標取今南康鎮、隘口取今溫泉鎮隘口，與 1938 年的位置是否同處沒有驗證。師團長負傷的日期，讀過的來源沒有寫。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】摘要「戰鬥詳報記佐藤支隊 20 日與神定湖上陸的海軍陸戰隊協力攻星子」。原文 `jacar/C11112073400.txt:252-257`：「二十日神定湖附近ヨリ上陸セル海軍陸戰隊ノ一部ト協力シテ星子ヲ攻略シ」，「二十日」修飾的是陸戰隊上陸，詳報沒寫佐藤支隊 20 日攻星子；攻略日是 21 日（`jacar/C13071348600.txt:381`、`jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1351`）。事件起日 `aug(20)` 建立在同一個讀法上。（處理：摘要改為「詳報記佐藤支隊與 20 日在神定湖附近上陸的海軍陸戰隊一部協力攻略星子，沒有寫攻略的日期」；21 日採概史、陸軍省與專論。起日仍是 `aug(20)`（陸戰隊上陸日），終日 `aug(21)`；主持人對原文複驗。）
- 【已處理】【低】「9 月 6 日占東孤嶺最高點」，詳報 `jacar/C11112073400.txt:261-262` 原文有「概ネ」。（處理：改為「大致占領東孤嶺最高點」。）

**查不到的事**

- 報告在這一條沒有另列。

### 14. `hankou-ordered`（8/22）大本營下令攻略漢口，限定作戰範圍

**資料寫了什麼**

- 日期：8 月 22 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-land-war-history-1938`、`jm-179`。
- 地點：漢口。

**依據**

對應的報告條目：EW2-03。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-03 大本營下令攻佔漢口（8/22）

報告的結論摘要（原文）：

> 採用日期：1938-08-22；等級：A；與候選說法的差異：號碼（大陸命 188、大陸指 250）只在 JM-179；JACAR 陸戰概史只寫「八月二十二日…命令」未寫號碼

**來源說法**

> - JM-179：8/22 大本營陸軍部發陸軍命令第 188 號，內容為攻佔漢口附近要地〔Q1〕；同日陸軍指示第 250 號〔Q2〕規定「不得越過信陽、岳陽（Yoyang）、南昌連線」〔Q3〕。JM-179 把 Yoyang 與日文「岳州」對應（日方原文為岳州）。
> - JACAR 陸戰概史：8/22 大本營對漢口攻略命令，指示「信陽、岳州、南昌附近ヲ越エテ行ハス」〔Q4〕〔Q5〕（影像 p023：已對照影像）。
> - 呂集團詳報前冊：同日中支那派遣軍命令（8/22 17:00 發令，軍 8/26 收到）〔Q6〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                           | 說明                                                                                       |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Q1   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1460` | “On 22 August, Imperial General Headquarters issued A”         | 8/22 發令（下行 :1461 “No. 188 in regard to the Hankou invasion, which read as follows:”） |
| Q2   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1543` | “Directive No. 250, which read:”                               | 指示第 250 號                                                                              |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1550` | “beyond the line connecting Hsinyang, Yo;rang and Nanchang”    | 不得越過線（OCR「Yo;rang」＝Yoyang）                                                       |
| Q4   | `jacar/C13071348600.txt:432`                               | “大本營ハ八月二十二日漢口攻略ニ關シ左ノ要旨ノ命令ヲ下ス”       | 8/22 命令（已對照影像 p023）                                                               |
| Q5   | `jacar/C13071348600.txt:439`                               | “支那派遣軍ノ作戰ハ信陽、岳州、南昌附近ヲ越エテ行ハス又北支那” | 範圍限制（已對照影像 p023；文中「中」字被換行，「中支那派遣軍」寫作「支那派遣軍」於本行）  |
| Q6   | `jacar/C11112073400.txt:351`                               | “キ中支那派遣軍命令（八月二十二日一七〇〇發”                   | 派遣軍命令 8/22 17:00（未對照影像）                                                        |

**各來源說法不同之處**

- 報告 EW2-03「與候選說法不同的地方」（原文）：號碼 188／250 **只有 JM-179（戰後美軍翻譯）有**，日方 JACAR 兩件都沒寫號碼。JM-179 的 Directive 250 說「信陽、岳陽、南昌」，JACAR 寫「信陽、岳州、南昌」（岳陽＝岳州，同地）；候選說法一致。
- 報告 EW2-03「建議寫進資料的內容」（原文）：日期 1938-08-22；地點 東京大本營（不上圖）或略；標題「大本營下令攻略漢口」；說明：命令中支那派遣軍會同海軍攻佔漢口附近要地，範圍不得越過信陽—岳州—南昌連線；來源可寫「JACAR C13071348600 第四章第四節；JM-179」，號碼註明「據 JM-179」；等級 A。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 日本陸軍編的《支那事變陸戰概史》記，大本營 8 月 22 日下令，要中支那派遣軍與海軍協力攻略、占據漢口附近的要地，作戰不得越過信陽、岳州、南昌附近。戰後日本軍官替美軍寫的專論記同日大本營陸軍部發陸軍命令第 188 號，並以陸軍指示第 250 號規定不得越過信陽、岳陽、南昌的連線。

- 說明（`certaintyNote`，原文照錄）：

> 命令的號碼只見於戰後日本軍官替美軍寫的專論；兩份日本的檔案文件都沒有寫。專論的英文地名（掃描辨識不清）這裡讀成岳陽，對應《陸戰概史》的岳州。命令在東京下達，不在地圖範圍內，地圖上標的是目標漢口。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】說明「專論的 Yoyang 對應日文的岳州」：JM-179:1550 的字形是 OCR「Yo;rang」，岳州是 `jacar/C13071348600.txt:439` 的寫法，JM 文內沒有自己對照。（處理：說明改為專論的英文地名「掃描辨識不清」，這裡讀成岳陽，對應《陸戰概史》的岳州。）

**查不到的事**

- 報告在這一條沒有另列。

### 15. `ruichang`（8/24）波田支隊與第 9 師團占領瑞昌

**資料寫了什麼**

- 日期：8 月 24 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-handbook-1943`。
- 地點：九江（出發地）、瑞昌。

**依據**

對應的報告條目：EW2-04。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-04 第 9 師團與波田支隊佔領瑞昌（8/24）

報告的結論摘要（原文）：

> 採用日期：8/24；等級：A；與候選說法的差異：候選正確；兵力：波田支隊＋第 9 師團一部（丸山支隊）。C11110671800 同日；JM-179 同日

**來源說法**

> - 8/21 軍命令：波田支隊、第 9 師團一部進出瑞昌附近，第 9 師團以丸山支隊（歩兵 6 大隊、山砲 7 中隊基幹）經瑞昌向德安北方〔Q1〕。波田支隊 8/19 自九江出發，8/21 早晨攻擊，8/24 與第 9 師團一部協力攻略瑞昌〔Q2〕〔Q3〕。
> - 陸軍省版：8/24 占領瑞昌〔Q4〕。JM-179：丸山支隊與 Hata Detachment 8/24 佔瑞昌〔Q5〕。中方 China Handbook：「advanced to Juichang」，沒有日期；Year Book 寫「日軍聲稱某月某日（OCR 缺）佔瑞昌」〔Q6〕〔Q7〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                  | 說明                                                                                                  |
| ---- | ---------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:310`                               | “右ニ基キ第九師團丸山支隊（歩兵六大隊、山砲”                          | 丸山支隊編成（下行 :311 “七中隊基幹）ハ二十五日瑞昌西南丘阜地帶”）（未對照影像）                      |
| Q2   | `jacar/C11112073400.txt:431`                               | “右ニ基キ波田支隊ハ八月十九日九江ヲ出發シ丁家山”                      | 8/19 出發（已對照影像 p035）                                                                          |
| Q3   | `jacar/C11112073400.txt:433`                               | “日早朝攻擊ヲ開始シ二十四日第九師團ノ一部ト協”                        | 8/24 與第 9 師團一部協力（已對照影像 p035；下行 :434 “力シテ瑞昌ヲ攻略シ次テ九月四日瑞昌北方敵陣地”） |
| Q4   | `jacar/C11110671800.txt:63`                                | “であつたが遂に八月二十四日瑞昌を占領した”                            | 陸軍省版 8/24                                                                                         |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1947` | “and, in conjunction with the Hata Detachment, occupied Juichang on·” | JM-179：8/24（下行 :1948 “the 24th. Subsequently, the Maruyama Detachment continued its”）            |
| Q6   | `china-handbook-1943/part3.txt:1030`                       | “Juichang, southwest of Kiukiang, while”                              | 中方：到瑞昌，無日期                                                                                  |
| Q7   | `china-year-book-1939/China_Year_Book_1939.txt:75179`      | “a have captured Juichang on \| August”                               | 年鑑：日軍聲稱 8 月某日佔瑞昌（OCR 缺日期，B）                                                        |

**各來源說法不同之處**

- 報告 EW2-04「與候選說法不同的地方」（原文）：無。注意 C11112073400 p011（:190）寫「波田支隊ハ八月二十六日拂曉九江ニ進入」——這是 7/26 九江之誤（同頁註；p012–p013 接 7/25 夜上陸），不是瑞昌，勿混。
- 報告 EW2-04「建議寫進資料的內容」（原文）：日期 1938-08-24；地點 瑞昌；標題「波田支隊與第 9 師團佔瑞昌」；說明：波田支隊與第 9 師團丸山支隊於 8/24 攻略瑞昌；等級 A；座標未取得。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，波田支隊 8 月 19 日自九江出發，21 日早晨開始攻擊，24 日與第 9 師團的一部協力攻略瑞昌；陸軍省的概要與戰後日本軍官替美軍寫的專論也記 24 日。這份專論記占領者是波田支隊與丸山支隊。中方的手冊只寫日軍推進到九江西南的瑞昌，沒有日期。

- 說明（`certaintyNote`，原文照錄）：

> 地圖上標出瑞昌（取今日市區）與波田支隊出發的九江，是約略位置。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- 報告在這一條沒有另列。

### 16. `second-army-starts`（8/27）第 2 軍自廬州一帶出發，目標光州、商城線

**資料寫了什麼**

- 日期：8 月 27 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`。
- 地點：廬州（今合肥）、六安、商城、光州（今潢川）。

**依據**

對應的報告條目：EW3-01。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-01 第 2 軍在廬州一帶集中、8 月下旬起行（1938-08-20～27）

報告的結論摘要（原文）：

> 採用日期：8/27 起步（8/20 軍決定、8/22 派遣軍令）；等級：A；與候選說法的差異：集中地是廬州（合肥）附近，六安 8/28 才佔；第 3 師團 8/25 才編入

**來源說法**

> - 8 月 20 日第 2 軍決定「八月下旬行動，一舉進出光州—商城線」，並下令第 10 師團向光州、第 13 師團向商城（日方、軍司令部）〔Q1〕〔Q9〕。這比派遣軍命令早兩天發出，是在取得派遣軍諒解下先讓部隊準備出發〔Q9〕。
> - 8 月 22 日派遣軍正式命令第 2 軍八月下旬自現集中地行動、先進出光州—商城線，並把作戰地境延伸〔Q2〕。
> - 軍在 8 月 23 日把戰闘司令所移到廬州（合肥）；8 月 25 日軍司令官宮殿下到廬州；同日第 3 師團編入軍戰鬥序列〔Q3〕〔Q4〕〔Q5〕。轉錄者在 8 月 23 日那行有一個看不清的動詞「〓ヒ」，「移」是推讀〔Q3〕。
> - 8 月 27 日（明治天皇即位紀念日）第 10、第 13 師團自「金橋、椿樹嵐」一線開始行動；同日第 16 師團長到廬州，部隊逐次集中中〔Q6〕〔Q7〕〔Q8〕。陸戰概史同樣寫 8 月 27 日自集結地行動〔Q10〕。
> - 集中地是廬州附近：8 月下旬出發時「從來廬州附近に在りたる第 13 師團」外，第 10 師團主力也完成集中〔Q11〕；JM-179 寫軍集中於 Hofei（合肥）附近並預定佔 Liuan（六安）、Hoshan（霍山）〔Q12〕。六安要到 8 月 28 日才被佔（EW3-02），所以「在六安一帶集中」不成立。
> - 戰鬥序列：第 3、第 10、第 13、第 16 師團（見陸戰概史編成表）〔Q13〕；第 3 師團是 8 月 25 日才編入軍序列，第 16 師團 8 月 27 日才到廬州〔Q5〕〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                 | 說明                                                                                                                        |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:87`                         | 八月二十日、軍ハ八月下旬行動ヲ起シ當面ノ敵ヲ擊破シ一擧光州           | 8/20 軍決定八月下旬行動、目標光州（接下一頁「商城ノ線」）（C11111014700 p003；已對照影像）                                  |
| Q2   | `jacar/C11111014700-015100.txt:97`                         | 八月二十二日、中支那派遣軍（以下派遣軍ト稱ス）ヨリ八月下旬現集中地ヨ | 8/22 派遣軍命令八月下旬自現集中地行動（C11111014800 p002；已對照影像）                                                      |
| Q3   | `jacar/C11111014700-015100.txt:101`                        | 伸スルノ命ニ接ス乃チ軍ハ翌二十三日戰闘司令所ヲ廬州ニ〓ヒ             | 8/23 戰闘司令所到廬州（動詞一字為〓）（C11111014800 p002；已對照影像）                                                      |
| Q4   | `jacar/C11111014700-015100.txt:105`                        | シ次テ二十五日軍司令官宮殿下亦同地ニ馬ヲ進メサセラル又二十           | 8/25 軍司令官到廬州（「同地」承上行的廬州）（C11111014800 p003；已對照影像）                                                |
| Q5   | `jacar/C11111014700-015100.txt:106`                        | 五日第三師團ヲ軍ノ戰鬪序列ニ編入セラル                               | 8/25 第 3 師團編入戰鬥序列（承上行「又二十」）（C11111014800 p003；已對照影像）                                             |
| Q6   | `jacar/C11111014700-015100.txt:107`                        | 八月二十七日、明治天皇御即位ノ嘉辰ヲ以テ第十、第十三師團             | 8/27 第 10、第 13 師團（C11111014800 p003；已對照影像）                                                                     |
| Q7   | `jacar/C11111014700-015100.txt:108`                        | ハ金橋、椿樹嵐ノ線ヨリ行動ヲ開始ス                                   | 8/27 自金橋、椿樹嵐線開始行動（C11111014800 p003；已對照影像）                                                              |
| Q8   | `jacar/C11111014700-015100.txt:109`                        | 州ニ到着シ同師團ノ部隊逐次集中中ナリ                                 | 第 16 師團長到著（承上行「此日第十六師團長廬」＝8/27 到廬州）（C11111014800 p003；已對照影像）                              |
| Q9   | `jacar/C13071348600.txt:490`                               | 派遣軍命令ヨリ二日早ク命令セルハ派遣軍ノ諒解ノ下                     | 第 2 軍的 8/20 命令比派遣軍命令早兩天（C13071348600 p025；已對照影像）                                                      |
| Q10  | `jacar/C13071348600.txt:515`                               | 第十、第十三師團ヲシテ八月二十七日集結地ヨリ行                       | 陸戰概史：8/27 第 10、第 13 師團自集結地行動（C13071348600 p027；已對照影像）                                               |
| Q11  | `jacar/C11111014700-015100.txt:83`                         | 斯クテ八月下旬軍ノ進發時ニ於テハ從來廬州附近ニ在リタル第十           | 進發時第 13 師團原在廬州附近，第 10 師團主力集中完畢（接下行「三師團ノ外第十師團主力ハ」）（C11111014700 p003；已對照影像） |
| Q12  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1152` | concentrate its strength near Hofei and to occupy Liuan and Hoshan   | JM-179：預定集中於合肥附近、佔六安與霍山                                                                                    |
| Q13  | `jacar/C13071348600.txt:167`                               | 第二軍　第三、第十、第十三、第十六師團                               | 陸戰概史編成表：第 2 軍轄第 3、10、13、16 師團（C13071348600 p007；已對照影像）                                             |

**各來源說法不同之處**

- 報告 EW3-01「與候選說法不同的地方」（原文）：（1）集中地是廬州（合肥）附近，不是「合肥、舒城、六安一帶」；來源沒有 8 月 20～27 日在六安集中的說法，六安 8 月 28 日才被佔。舒城只在陸戰概史與陸軍省版出現（13 師團的部隊自舒城西進，6718 同），見 EW3-02。（2）候選把 8/20、8/22 混在「集中」裡；8/20 是軍自己的行動決定，8/22 是派遣軍命令，8/27 才是實際起步。（3）第 3 師團並非一開始就在六安方向：8/25 才編入序列，10/2 前後才逐次到光州（EW3-08）。
- 報告 EW3-01「建議寫進資料的內容」（原文）：日期 1938-08-27（行動開始；8/20 決定、8/22 派遣軍命令作註）；地點 廬州（合肥）；標題「第 2 軍自廬州一帶開始大別山北麓作戰」；說明：8/20 軍決定提前一舉進出光州—商城，8/22 派遣軍下令，8/27 第 10、第 13 師團自金橋、椿樹嵐線起步，第 16 師團當日才到廬州；等級 A；未確認：金橋、椿樹嵐的現代位置（沒查到座標）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，8 月 20 日軍決定 8 月下旬行動，一舉進出光州、商城一線；22 日派遣軍下令。軍 23 日把戰鬥司令所移到廬州（合肥），25 日第 3 師團編入戰鬥序列，27 日第 10、第 13 師團自「金橋、椿樹嵐」一線開始行動，同日第 16 師團長抵廬州。

- 說明（`certaintyNote`，原文照錄）：

> 集中地是廬州附近，不是「六安一帶」：六安 8 月 28 日才被占領。23 日那一行的動詞字跡看不清，「移」是推讀。金橋、椿樹嵐的位置沒有查到，地圖上沒有標；地圖上標出集中地廬州（今合肥）、預定占領的六安與目標線上的商城、潢川。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- EW3-01：未確認：金橋、椿樹嵐的現代位置（沒查到座標）。

### 17. `luan-huoshan`（8/28–30）第 10 師團占六安，第 13 師團占霍山

**資料寫了什麼**

- 日期：8 月 28 日至30 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`jacar-2nd-army-maps`。
- 地點：六安、霍山。

**依據**

對應的報告條目：EW3-02。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-02 第 10 師團佔六安、第 13 師團佔霍山（1938-08-28／08-29）

報告的結論摘要（原文）：

> 採用日期：六安 8/28（A）；霍山 8/29；等級：A／C；與候選說法的差異：霍山第 13 師團戰史與陸軍省版作 8/30

**來源說法**

> - 六安 8 月 28 日：軍司令部概要、陸戰概史、JM-179、陸軍省公表版、軍附圖讀圖皆同〔Q1〕〔Q4〕〔Q5〕〔Q7〕〔Q8〕。陸軍省版寫「八月二十八日夕刻」佔據，部隊名寫成「太田部隊」（個人名稱，應是第 10 師團；不當師團番號用）〔Q7〕。China Year Book 的六安日期行 OCR 破碎，只看得到 Liuan 與「August」〔Q10〕。
> - 霍山 8 月 29 日（軍概要、陸戰概史、JM-179、China Year Book：「Hwoshan was taken August 29, after 20 hours' fighting」）〔Q1〕〔Q4〕〔Q5〕〔Q9〕。軍附圖讀圖也是 29/8（B）〔Q8〕。
> - 但第 13 師團自己的作戰經過概要（影像）寫：左側支隊 29 日拂曉在霍山東方與北方高地擊潰馮治安麾下第 37 師的追擊砲部隊，「翌三十日遂ニ霍山ヲ占領セ」：Ref C11112127800 第 7 張（頁碼 0084，已對照影像）；同一件第 4 張寫 8/27 起進擊、30 日主力渡過淠河（頁碼 0081）。陸軍省版也寫「三十日獨山鎭を又其の一部は同日霍山を占領」〔Q6〕。
> - 因此 8/29 與 8/30 都有一手說法；差一天，建議資料寫 8/29（軍司令部概要）並註明「第 13 師團戰史作 8/30」。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                               | 說明                                                                                             |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Q1   | `jacar/C11111014700-015100.txt:110`                        | 八月二十八日、第十師團ハ六安ヲ又翌二十九日第十三師團ハ霍                           | 六安 8/28（10D）、霍山 8/29（13D；「山ヲ占領シ」在下一行）（C11111014800 p003；已對照影像）      |
| Q2   | `jacar/C11111014700-015100.txt:111`                        | 山ヲ占領シ共ニ淠河ヲ渡河シテ西進ヲ續ケ第十三師團ハ獨山鎭                           | 霍山佔領、渡淠河（C11111014800 p003；已對照影像）                                                |
| Q3   | `jacar/C11111014700-015100.txt:112`                        | 桃李廟等ニ於テ敵ヲ擊破シタル後九月二日史河ノ線ニ進出                               | 13D 先在獨山鎮、桃李廟擊破敵，9/2 到史河（C11111014800 p003；已對照影像）                        |
| Q4   | `jacar/C13071348600.txt:517`                               | 兩師團ハ所命ノ如ク攻擊前進ヲ開始シ二十八日六安ヲ二十九日霍山                       | 陸戰概史：28 日六安、29 日霍山（「ヲ占領ス」換行省略）（C13071348600 p027；已對照影像）          |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1658` | the 28th, v;hile the 13th Division occupied Hoshc.n on the 29th and                | JM-179：10D 28 日佔 Liuan、13D 29 日佔 Hoshan（OCR 破碎）                                        |
| Q6   | `jacar/C11110671800.txt:96`                                | 三十日獨山鎭を又其の一部は同日霍山を占領後九月二日葉家集附近に進出したが史         | 陸軍省版：30 日獨山鎮、一部同日佔霍山（作 8/30）（C11110671800 p005；已對照影像）                |
| Q7   | `jacar/C11110671800.txt:90`                                | 太田部隊等は八月二十八日夕刻六安を占據し長驅西北進して九月六日史河河畔の固始を屠り | 陸軍省版：8/28 夕刻佔六安（固始作 9/6，見 EW3-04）（C11110671800 p004；已對照影像）              |
| Q8   | `jacar/C11111015300-016000-maps.txt:34`                    | 讀圖｜10D｜28/8｜六安（圖上「六安」）｜中央右，敵陣地ハッチ｜清楚                  | 附圖讀圖：10D 28/8 六安（B）（C11111015300 p002；已對照影像）                                    |
| Q9   | `china-year-book-1939/China_Year_Book_1939.txt:75170`      | August 29, after 20 hours’ fighting, And the                                       | China Year Book：霍山 8/29，戰鬥 20 小時（接上行 `Further south Hwoshan was taken`，A 級外的 B） |
| Q10  | `china-year-book-1939/China_Year_Book_1939.txt:75165`      | (Hofei) occupied Liuan, on August eta                                              | China Year Book：自合肥出動的部隊佔 Liuan，日期 OCR 殘（只見 August）                            |

**各來源說法不同之處**

- 報告 EW3-02「與候選說法不同的地方」（原文）：六安 8/28 成立（A）。霍山 8/29 有兩種說法：軍司令部概要、陸戰概史、JM-179、年鑑為 8/29；陸軍省版與第 13 師團戰史為 8/30 → 等級 C。實際狀況可能是 8/29 拂曉開戰、8/30 佔領（13D 戰史寫的順序），但這是我的推讀，來源沒有明說。
- 報告 EW3-02「建議寫進資料的內容」（原文）：六安：1938-08-28，A；霍山：1938-08-29（註：第 13 師團戰史作 8/30），C；部隊用「第 10 師團」「第 13 師團」（6718 的「太田部隊」不採）；說明兩三句：兩師團 8/27 起步，28 日六安、29 日霍山，渡過淠河西進；未確認：霍山到底 8/29 還是 8/30，請複查 Ref C11112127800 第 7 張。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，8 月 28 日第 10 師團占領六安，29 日第 13 師團占領霍山，兩師團都渡過淠河西進；日本陸軍編的《支那事變陸戰概史》與戰後日本軍官替美軍寫的專論同。陸軍省的概要寫 28 日傍晚占據六安，並寫 30 日占領獨山鎮，其一部「同日」占領霍山。《中國年鑑》記霍山 29 日被占領，戰鬥 20 小時。

- 說明（`certaintyNote`，原文照錄）：

> 六安 28 日各份一致；霍山有兩說：29 日（概要、日本陸軍編的《支那事變陸戰概史》、戰後日本軍官替美軍寫的專論、年鑑）與 30 日（陸軍省）。陸軍省概要的「太田部隊」是人名稱呼，這裡不當師團番號。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- EW3-02：未確認：霍山到底 8/29 還是 8/30，請複查 Ref C11112127800 第 7 張。

### 18. `fujinshan`（9/2–11）第 13 師團渡史河，在富金山一帶作戰

**資料寫了什麼**

- 日期：9 月 2 日至11 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jm-179`、`china-handbook-1943`。
- 地點：葉家集、富金山。

**依據**

對應的報告條目：EW3-03。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-03 第 13 師團到葉家集、富金山之戰（1938-09-02～11）

報告的結論摘要（原文）：

> 採用日期：葉家集 9/2；富金山 9/11 夜；等級：A；與候選說法的差異：候選正確；800 高地是 9/12 晨；「第 71 軍」番號查不到

**來源說法**

> - 9 月 2 日第 13 師團進出史河河畔、佔葉家集，當夜強渡史河（日方；JM-179、年鑑同為 9/2）〔Q1〕〔Q2〕〔Q9〕〔Q10〕。
> - 中方急派「宋希濂率領的中央直系數師」在葉家集附近阻止，依「富金山、八〇〇高地等險峻地形」與既設陣地抵抗；師團用盡手段力攻，步兵中隊平均僅剩約四十人，聯隊長患病、大隊長與聯隊副官死傷多〔Q3〕〔Q4〕〔Q5〕。
> - 9 月 11 日夜佔左翼要點富金山，次晨（12 日）佔右翼要衝八〇〇高地，戰鬥才急速進展〔Q6〕。第 13 師團戰史（影像）的富金山攻略也是 9/11 夜（我讀到 21 時前後；見下註）。
> - 陸軍省版：自 9/3 開始攻擊約兩週，多有犧牲，直到 9/16 佔商城〔Q7〕。
> - 中方（China Handbook）：「失去固始…富金山於 9 月 11 日撤出」〔Q8〕；並稱日軍第 13 師團「半數被殲，含兩名聯隊長」（中方宣稱）〔Q11〕。
> - 行動目録（低可信度，只當線索）有一列「第十三師團 9/13 夜富金山攻略」，與 9/11 差兩天；以軍概要與 China Handbook 為準，不採〔Q12〕。
> - 「第 71 軍」番號、宋希濂部其他細節：本機來源沒寫（概要只寫「宋希濂ノ率ル中央直系數師」），只在維基百科摘要看到「宋希濂率 71 軍」，列在文末「未證實的線索」。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                               | 說明                                                                                                                     |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Q1   | `jacar/C11111014700-015100.txt:133`                        | 九月二日、史河々畔ニ進出セル第十三師團ハ前記ノ如ク逸早ク                           | 9/2 第 13 師團到史河畔（C11111014800 p005；已對照影像）                                                                  |
| Q2   | `jacar/C11111014700-015100.txt:113`                        | 同日葉家集ヲ占領シ同夜史河ノ敵前渡河ヲ敢行シテ其左                                 | 9/2 佔葉家集、夜渡史河（C11111014800 p003；已對照影像）                                                                  |
| Q3   | `jacar/C11111014700-015100.txt:136`                        | 集附近ニ於テ阻止センカ爲急派セル宋希濂ノ率ル中央直系                               | 中方急派宋希濂的中央直系部隊阻止（承上行「我ヲ葉家」）（C11111014800 p005；已對照影像）                                  |
| Q4   | `jacar/C11111014700-015100.txt:137`                        | 數師ヲ基幹トスルモノノ富金山、八〇〇高地等險峻ナル地形ト之                         | 以富金山、800 高地為依託（C11111014800 p005；已對照影像）                                                                |
| Q5   | `jacar/C11111014700-015100.txt:142`                        | 力攻セルモ死傷子數百ニ達セル外落伍者（マラリヤ）等ニ因                             | 力攻、死傷（「子數百」為轉錄不確實字）、瘧疾落伍（C11111014800 p006；已對照影像）                                        |
| Q6   | `jacar/C11111014700-015100.txt:147`                        | 到着スルニ及ヒ遂ニ十一日夜左翼ノ鎖鑰タル富金山ヲ又翌朝                             | 9/11 夜佔富金山（下一行：翌朝右翼八〇〇高地）（C11111014800 p006；已對照影像）                                           |
| Q7   | `jacar/C11110671800.txt:98`                                | に亙り多大の犧牲を拂つて逐次戰果を擴張して居たが同時頃古閑、近藤部隊が葉家集北方地 | 陸軍省版：富金山一帶約兩週的苦戰（上行：九月三日攻擊開始以來約二週日）（C11110671800 p005；已對照影像）                  |
| Q8   | `china-handbook-1943/part3.txt:1146`                       | exposed the Chinese flank at Fuchinshan                                            | China Handbook：固始失陷使富金山側翼暴露                                                                                 |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1664` | Yehchiachi on 2 September. The 13th Division then made a surprise                  | JM-179：9/2 到葉家集（Yehchiachi）、奇襲渡河                                                                             |
| Q10  | `china-year-book-1939/China_Year_Book_1939.txt:75172`      | occupied Yehkiatsi, on September 2. iT                                             | 年鑑：9/2 佔 Yehkiatsi（葉家集）                                                                                         |
| Q11  | `china-handbook-1943/part3.txt:1141`                       | Here, half of the enemy’s 13th Division                                            | 中方宣稱：日軍第 13 師團半數被殲（接 `was wiped out and among the killed were` / `two regimental commanders. The loss`） |
| Q12  | `jacar/C11111015200.txt:89`                                | 第十三師團｜9/13｜高地攻略／朝八(?)／夜富金山攻略                                  | 行動目録（線索）：9/13 夜富金山攻略 → 與概要差兩天（C11111015200 p003；未對照影像）                                      |
| Q13  | `china-handbook-1943/part3.txt:1148`                       | evacuated on September 11.                                                         | China Handbook：富金山 9 月 11 日撤出（中方；上行 `to grave danger, and so Fuchinshan was`）                             |

**各來源說法不同之處**

- 報告 EW3-03「與候選說法不同的地方」（原文）：日期 9/2、9/11 皆成立。候選的「前後」可去掉：葉家集 9/2（A，日方三處＋年鑑）；富金山 9/11 夜（日方軍概要）與 9/11（中方 China Handbook 說「撤出」）一致，等級 A；八〇〇高地是次晨 9/12，不是同一夜。第 71 軍番號查不到（見未證實線索）。行動目録 9/13 與兩邊都不合，不採。
- 報告 EW3-03「建議寫進資料的內容」（原文）：日期 1938-09-11（富金山陷落／撤出）；起點 9/2 到史河與葉家集；地點 富金山（座標未取得）；標題「富金山之戰」；說明：第 13 師團 9/2 渡史河後被宋希濂部數師擋在富金山、八〇〇高地一帶；9/11 夜日軍佔富金山、次晨佔八〇〇高地，中方稱當日撤出；等級 A（日期）；兩方傷亡數字不要混寫（日方只寫「死傷數百」不確實，中方稱日軍 13 師團半數被殲）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，9 月 2 日第 13 師團占領葉家集，當夜強渡史河；中方急派「宋希濂率領的中央直系數師」依富金山、八〇〇高地等地形阻擋，日軍力攻，步兵中隊平均只剩約 40 人，11 日夜占領富金山，次晨占領八〇〇高地。中方手冊說富金山 9 月 11 日撤出，日軍第 13 師團半數被消滅。

- 說明（`certaintyNote`，原文照錄）：

> 傷亡兩邊對不上：日方只寫到中隊平均約 40 人（另有一處寫死傷數百，字跡不確定），中方手冊說日軍半數被消滅，這裡不互相比較。宋希濂部的番號，讀過的來源沒有寫。地圖上標出葉家集與富金山：葉家集取火車站的位置（誤差約 1 至 2 公里），富金山取山頭，都是約略位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】說明「日方只寫到中隊平均約 40 人」：概要 :142-144 另有「死傷子數百」，字跡判讀不確定（:150 註記）。（處理：說明補「另有一處寫死傷數百，字跡不確定」。）

**查不到的事**

- 報告在這一條沒有另列。

### 19. `mahuiling`（9/3）丸山支隊與第 106 師團在馬回嶺會合

**資料寫了什麼**

- 日期：9 月 3 日（`startDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-outline`、`jm-179`。
- 地點：馬回嶺。

**依據**

對應的報告條目：EW2-05。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-05 馬回嶺（9/3）

報告的結論摘要（原文）：

> 採用日期：9/3（17:40 馬廻嶺附近，丸山支隊切斷退路；106D 當日傍晚到馬廻嶺）；等級：A；與候選說法的差異：馬回嶺是 9 師團丸山支隊與 106D 會合，不是 106D 單獨「佔」；中方把 8/22 後的馬回嶺稱「第二線」

**來源說法**

> - 9/3 17:40 丸山支隊（第 9 師團）在馬廻嶺附近切斷 106D 當面敵人退路，獲大戰果〔Q1〕；106D 於 9/3 朝起追擊，當日傍晚到馬廻嶺〔Q2〕〔Q3〕。9/3 軍令：106D 集結於馬廻嶺—曹家坂，警戒德安〔Q4〕。
> - 陸軍省版：丸山、寺垣等部隊 9/3 同時進出馬廻嶺〔Q5〕；9/2、3 敵遺棄屍體 7360〔Q6〕（日方數字）。C11112057800：9/2 切斷〔Q7〕（C：9/2 或 9/3）。
> - 中方：Chinese 撤到「Mahuiling」第二線〔Q8〕。JM-179：Maruyama 與 106D 在馬回嶺（Mahuiling）9/3〔Q9〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                 | 說明                         |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------- |
| Q1   | `jacar/C11112073400.txt:318`                               | “ニ進出シ三日一七四〇馬廻嶺附近ニ於テ第百六”                                         | 9/3 17:40（已對照影像 p024） |
| Q2   | `jacar/C11112073400.txt:324`                               | “背ニ向フ進出ニ伴ヒ九月三日朝來敵ノ退却ニ尾”                                         | 9/3 起追擊                   |
| Q3   | `jacar/C11112073400.txt:329`                               | “スル敵ヲ擊破シ同日夕馬廻嶺附近ニ達ス”                                               | 同日夕到馬廻嶺               |
| Q4   | `jacar/C11112073400.txt:331`                               | “セルニ鑑ミ九月三日同師團ヲシテ馬廻嶺附近”                                           | 106D 在馬廻嶺集結            |
| Q5   | `jacar/C11110671800.txt:181`                               | “部隊及瑞昌方面より東南進した藤岡、寺垣部隊等は九月三日同時に馬廻嶺附近に進出し廬山” | 陸軍省 9/3                   |
| Q6   | `jacar/C11110671800.txt:183`                               | “九月二、三兩日馬廻嶺附近に於て敵に與へた損害は遺棄屍體のみにても七千三百六十で鹵獲” | 日方戰果數字（日方說法）     |
| Q7   | `jacar/C11112057800.txt:40`                                | “略シ更ニ南轉シテ九月二日南潯線ニ沿ヒ南下スル第”                                     | 軍概要寫 9/2（C）            |
| Q8   | `china-handbook-1943/part3.txt:1036`                       | “Mahuiling, due south of Kiukiang. The”                                              | 中方：退守馬回嶺第二線       |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1950` | “cupied Mahulling on 3 September.”                                                   | JM：9/3                      |

**各來源說法不同之處**

- 報告 EW2-05「與候選說法不同的地方」（原文）：「第 106 師團佔」不精確：是丸山支隊（9D）從瑞昌方向、106D 從南潯線方向會合於 9/3；C11112057800 寫 9/2（「九月二日…遮斷」），C11112073400 與 JM-179 寫 9/3（17:40）→ C，建議採 9/3 並註記 9/2 說。
- 報告 EW2-05「建議寫進資料的內容」（原文）：日期 1938-09-03；地點 馬回嶺（馬廻嶺）；標題「日軍在馬回嶺會合，切斷廬山西麓守軍退路」；說明：丸山支隊（第 9 師團）與第 106 師團於 9/3 會合；日方稱獲遺棄屍體 7360；等級 A（日方）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，9 月 3 日 17 時 40 分，第 9 師團的丸山支隊在馬回嶺附近切斷第 106 師團當面之敵的退路，第 106 師團傍晚到達馬回嶺；戰後日本軍官替美軍寫的專論記兩者 3 日占領馬回嶺。陸軍省的概要記，藤岡、寺垣等部隊 9 月 3 日同時進出馬回嶺附近，9 月 2、3 日給敵人的損害，光遺棄的屍體就有 7,360（日方的數字）。

- 說明（`certaintyNote`，原文照錄）：

> 第 11 軍的概要把切斷退路寫在 9 月 2 日，其他寫 3 日。這是丸山支隊與第 106 師團從兩個方向會合，不是第 106 師團單獨占領。7,360 是日方的數字，沒有中方的對照。座標是今馬回嶺鎮政府所在，非 1938 年村落的精確位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】摘要寫「陸軍省的公表概要記，丸山等部隊 3 日進出馬回嶺附近」。原文 `jacar/C11110671800.txt:177-178` 寫的是「藤岡、寺垣部隊等」；`LC_ALL=C command grep -c 丸山 jacar/C11110671800.txt` 為 0。報告 EW2 這一條的來源說法（EW2.md:136）也寫成「丸山、寺垣」，與同條 Q5 引文互相矛盾，報告本身有誤。（處理：摘要改為「藤岡、寺垣等部隊」；主持人對原文複驗。）
- 【已處理】【低】摘要「專論同」：`jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1947-1950` 只寫丸山支隊與第 106 師團 3 日占領馬回嶺，沒有 17 時 40 分、切斷退路、傍晚。（處理：摘要改為「專論記兩者 3 日占領馬回嶺」。）

**查不到的事**

- 報告在這一條沒有另列。

### 20. `hankou-safety-zone`（9/3–15）漢口安全區：日方提出條件，蔣中正不接受

**資料寫了什麼**

- 日期：9 月 3 日至15 日（`startDay`、`endDay`）。可信度：`reported`。
- 來源代號（`sourceIds`）：`frus-1938-v3`。
- 地點：漢口。

依據：見「漢口安全區（`hankou-safety-zone`）與決策點的依據（主持人自己讀的）」一節（沒有對應的查證報告條目）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 美國的電報記，日本外務省 9 月 3 日照會：攻略漢口時不攻擊指定的外人居住區，條件是區內沒有中國軍隊、中方不得作任何軍事利用；區外 1,000 公尺內若有中國軍隊或工事，損害難以負責。武漢守軍的司令說，舊租界裡的防禦工事是奉上級命令構築。美國大使詹森 9 日向國務院表示，除非另有指示，不打算向中方交涉。上海總領事 14 日轉述英國大使的話：他 9 日令駐漢口的代表去問中方，蔣中正斷然拒絕日方的條件。

- 說明（`certaintyNote`，原文照錄）：

> 都是美方電報的記載：日方照會是美方的英譯，蔣中正的答覆是英國大使對美國總領事的轉述，讀過的來源沒有中方自己的文件。指定區域的範圍寫在 1937 年 12 月的另一封電報，這一章沒有讀，所以沒有畫出來，地圖上只標漢口。國務院 15 日另指示：遇有機會時，讓中方知道美國人與財產的位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】「9 日決定不向中方交涉」：`frus/frus1938v03.txt:2342` 是詹森向國務院表示「我擬（propose）不採行動」，附「Unless the Department desires otherwise」；同日國務院第 245 號（:2354-2356）正問可否促請中方。（處理：摘要改為「美國大使詹森 9 日向國務院表示，除非另有指示，不打算向中方交涉」。）
- 【已處理】【中】「英方代表 9 日起問過中方」：`frus/frus1938v03.txt:2418-2419` 是「On September 9 the British Ambassador instructed his representative…to inquire」，9 日是下令查詢的日期，沒寫實際詢問日。（處理：摘要改為「他 9 日令駐漢口的代表去問中方」。）

### 21. `guangji`（9/6）第 6 師團自黃梅西進，占領廣濟

**資料寫了什麼**

- 日期：9 月 6 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`。
- 地點：廣濟。

**依據**

對應的報告條目：EW2-06。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-06 江北第 6 師團自黃梅西進，9/6 佔廣濟

報告的結論摘要（原文）：

> 採用日期：8/30（行動開始）、9/6 佔廣濟；等級：A；與候選說法的差異：起點「黃梅」8/2 佔領（JM、陸軍省）；但 C11112057800 寫「八月二十八日黄梅ヲ攻略」→ C

**來源說法**

> - 8/23 軍命令（呂集作命第三十六號）：第 6 師團自黃梅附近出發、前進廣濟，並以有力一部攻田家鎮〔Q1〕。師團 8/28 在黃梅集結完畢，8/30 清晨向廣濟攻擊前進，9/6 占領廣濟〔Q2〕〔Q3〕。
> - 陸軍省版：8/30 行動開始，突破李品仙十餘師縱深陣地，9/6 占廣濟〔Q4〕；JM-179：8/31 自黃梅發起，9/6 占廣濟〔Q5〕〔Q6〕。
> - 6D 黃梅占領日：呂集團前冊寫 8/2〔Q7〕；C11112057800 寫「八月二十八日黄梅ヲ攻略」〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                 | 說明                                                                                                       |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:229`                               | “速ニ有力ナル一部ヲ以テ田家鎭附近ヲ攻略シ艦艇”                                       | 8/23 命令（下行 :230–231 “ノ溯江ヲ容易ナラシムヘキコトヲ命ス（呂集作命第”／“三十六號）”；未對照影像）      |
| Q2   | `jacar/C11112073400.txt:238`                               | “集結ヲ終リ三十日早朝廣濟ニ向ヒ攻擊前進ヲ開”                                         | 8/30 開始（已對照影像 p016）                                                                               |
| Q3   | `jacar/C11112073400.txt:239`                               | “始シ所在ノ敵ヲ擊破シ九月六日廣濟ヲ占領セリ”                                         | 9/6 占領（已對照影像 p016）                                                                                |
| Q4   | `jacar/C11110671800.txt:138`                               | “備せられた李品仙の指揮する十數箇師の十五粁よりなる縱深陣地を突破して九月六日廣濟を” | 陸軍省 9/6（行 :137 “佐野、若松、中野等の各部隊は黄梅に集結した後八月三十日行動を開始し西方山岳地帶に設”） |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1955` | “launched an attack on 31 August from the vicinity of Huangmei.”                     | JM：8/31 發起                                                                                              |
| Q6   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1958` | “on 6 September. The Division subsequently defended the sector ap”                   | JM：9/6 占廣濟                                                                                             |
| Q7   | `jacar/C11112073400.txt:217`                               | “敢行シ八月一日宿松ヲ、同二日黄梅ヲ占領シ爾後黄”                                     | 6D 黃梅 8/2（未對照影像）                                                                                  |
| Q8   | `jacar/C11112057800.txt:33`                                | “山附近ヲ發シ獨力所在ノ衆敵ヲ擊破シテ八月二”                                         | 軍概要：8/28（行 :34 “十八日黄梅ヲ攻略シ九月六日廣濟ニ進出ス”）                                            |

**各來源說法不同之處**

- 報告 EW2-06「與候選說法不同的地方」（原文）：日期 8/30（日方）與 8/31（JM-179）不同，且 C11112073400:226 自己寫「八月三十一日黄梅附近）ヲ進發」而 :238 寫三十日（轉錄者註「原文のまま」，p015 與 p016 不一致）→ C，建議資料用 8/30（兩處日方一手＋陸軍省三件一致）。黃梅 8/2 vs 8/28：C，建議寫 8/2（呂集團與 JM、陸軍省一致；C11112057800 的 8/28 疑指師團集結完成）。
- 報告 EW2-06「建議寫進資料的內容」（原文）：日期 1938-09-06；地點 廣濟（縣城在今武穴市梅川鎮）；標題「第 6 師團佔廣濟」；說明：8/30 自黃梅西進，9/6 占廣濟後被反覆反攻；等級 A。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 6 師團在黃梅附近集結完畢後，8 月 30 日清晨向廣濟攻擊前進，9 月 6 日占領廣濟，其後受到敵人多次新投入的部隊反覆攻擊。陸軍省的概要寫，佐野、若松、中野等各部隊突破李品仙指揮的十餘個師、縱深 15 公里的陣地，9 月 6 日占領廣濟；戰後日本軍官替美軍寫的專論記 8 月 31 日發起。

- 說明（`certaintyNote`，原文照錄）：

> 出發日兩說：8 月 30 日（詳報、陸軍省的概要）與 31 日（戰後日本軍官替美軍寫的專論，詳報自己也有一處寫 31 日）；占領廣濟的 9 月 6 日各份一致。座標是廣濟縣城（今武穴市梅川鎮）。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】摘要「公表概要寫，師團突破李品仙…」：`jacar/C11110671800.txt:137-139` 的主詞是「佐野、若松、中野等の各部隊」，沒有師團。（處理：摘要改為「佐野、若松、中野等各部隊突破…」。）

**查不到的事**

- 報告在這一條沒有另列。

### 22. `gushi`（9/6–7）第 10 師團岡田支隊占領固始

**資料寫了什麼**

- 日期：9 月 6 日至7 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-2nd-army-maps`、`jacar-army-ministry-wuhan-outline`。
- 地點：固始。

**依據**

對應的報告條目：EW3-04。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-04 第 10 師團佔固始（1938-09-06/07）

報告的結論摘要（原文）：

> 採用日期：固始 9/7（岡田支隊）；等級：C；與候選說法的差異：陸軍省版作 9/6

**來源說法**

> - 軍司令部概要：「第十師團は岡田支隊をもって 9 月 7 日固始を占領し」〔Q1〕；陸戰概史同（9 月 7 日）〔Q2〕；JM-179 同（10 師團 9 月 7 日佔 Kushih）〔Q3〕；附圖讀圖 10D 7/9（B）〔Q4〕；年鑑寫 Kushih 日期的 OCR 只剩「ember 7」〔Q5〕。
> - 陸軍省公表版寫「九月六日史河河畔の固始を屠り」（部隊名「太田部隊」）〔Q6〕。
> - 因此 9/7（四種來源）對 9/6（一種公開版）→ 等級 C，建議採 9/7。9/6 可能是公開版把「抵達攻擊」記成佔領，來源沒說明，這是推測。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                               | 說明                                                         |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Q1   | `jacar/C11111014700-015100.txt:168`                        | 第十師團ハ岡田支隊ヲ以テ九月七日固始ヲ占領シ爾後頑強ニ抵抗                         | 10D 岡田支隊 9/7 佔固始（C11111014800 p008；已對照影像）     |
| Q2   | `jacar/C13071348600.txt:535`                               | 此ノ間第十師團ハ九月七日固始ヲ占領シ次テ頑敵ヲ擊破シテ十七日                       | 陸戰概史：9/7 佔固始（C13071348600 p028；已對照影像）        |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1668` | On 7 September the loth Division occupied Kushih                                   | JM-179：9/7 佔 Kushih                                        |
| Q4   | `jacar/C11111015300-016000-maps.txt:36`                    | 讀圖｜10D（細線矢印）｜7/9｜固始（圖上「固始」）｜上中央，ハッチ弧｜清楚           | 附圖讀圖：10D 7/9 固始（B）（C11111015300 p002；已對照影像） |
| Q5   | `china-year-book-1939/China_Year_Book_1939.txt:75167`      | ember 7. ;                                                                         | 年鑑：Kushih 日期 OCR 殘「ember 7」（B）                     |
| Q6   | `jacar/C11110671800.txt:90`                                | 太田部隊等は八月二十八日夕刻六安を占據し長驅西北進して九月六日史河河畔の固始を屠り | 陸軍省版：9/6 固始（C11110671800 p004；已對照影像）          |

**各來源說法不同之處**

- 報告 EW3-04「與候選說法不同的地方」（原文）：9/6 與 9/7 兩說都有。等級 C，建議 9/7。另外：佔固始的是第 10 師團的岡田支隊（歩兵四大隊基幹，長岡田資少將），不是師團主力。
- 報告 EW3-04「建議寫進資料的內容」（原文）：日期 1938-09-07；地點 固始（縣城）；標題「第 10 師團岡田支隊佔固始」；說明：8/28 佔六安後西北進，9/7 佔固始，隨後向光州前進；等級 C（9/6 見於陸軍省版）；未確認：9/6 的說法依據。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，第 10 師團以岡田支隊 9 月 7 日占領固始；日本陸軍編的《支那事變陸戰概史》與戰後日本軍官替美軍寫的專論同。陸軍省的概要寫，部隊 8 月 28 日傍晚占據六安後向西北推進，9 月 6 日攻下史河河畔的固始。

- 說明（`certaintyNote`，原文照錄）：

> 日期兩說：9 月 7 日（概要、日本陸軍編的《支那事變陸戰概史》、戰後日本軍官替美軍寫的專論、第二軍附圖讀圖）與 9 月 6 日（陸軍省），為何差一天來源沒說。占領的是岡田支隊，不是第 10 師團全部。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- EW3-04：未確認：9/6 的說法依據。

### 23. `tianjiazhen`（9/15–29）第 6 師團今村支隊占領田家鎮要塞

**資料寫了什麼**

- 日期：9 月 15 日至29 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-handbook-1943`。
- 地點：廣濟、田家鎮、蘄春（蘄州）。

**依據**

對應的報告條目：EW2-07。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-07 田家鎮要塞（9/14–9/29）與中方反攻

報告的結論摘要（原文）：

> 採用日期：9/15 今村支隊自廣濟出發，9/29 佔領田家鎮要塞；等級：A；與候選說法的差異：部隊名正是今村支隊（歩兵第 11 旅團長今村少將，隸第 6 師團）；9/20 起被蘄春方面敵反攻；中方稱「6000–7000 傷亡、9/29 陷落」

**來源說法**

> - 第 6 師團 9/6 佔廣濟後，被來自西、北、南的敵連日新手猛攻〔Q1〕。今村支隊（歩兵第 11 旅團長今村少將；歩兵 3 大隊、山砲 4 中隊）9/15 自廣濟出發，奪鐵石壩、松山口，9/20 到沙子場（田家鎮東北 7 粁）南側高地〔Q2〕；同日午後起被蘄春及其北方來的多數敵攻擊右側背〔Q3〕。9/23 擊破右側背敵，9/26 夕起攻擊要塞背面陣地，9/28 奪正屏山，9/29 攻略田家鎮要塞〔Q4〕〔Q5〕。
> - 陸軍省版：中野部隊等 9/14 自廣濟出發，9/29 攻略要塞，飛機協力 380 架次；遺棄屍體 4000、俘虜 400（日方數字）〔Q6〕。JM-179：今村支隊 9/15 出發，9/29 佔要塞，10/3 由志摩支隊接替〔Q7〕。
> - 10/4 志摩支隊接替今村支隊於田家鎮〔Q8〕。
> - 中方（China Handbook）：日軍海空砲轟與毒氣下，守軍抵抗數日，造成 6000 至 7000 傷亡（「中方宣稱」），要塞 9/29 陷落〔Q9〕〔Q10〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                 | 說明                                                                                                                                                                  |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:482`                               | “手ヲ投入シテ執拗ニ攻擊ヲ反復スル多數ノ敵ニ對”                                       | 廣濟周邊反覆攻擊（未對照影像）                                                                                                                                        |
| Q2   | `jacar/C11112073400.txt:492`                               | “ノ指揮スル歩兵三大隊、山砲四中隊基幹）ハ廣濟附近ヨ”                                 | 今村支隊編成（行 :491 有全角空白，故不引；前行 :490 “號）ニ基キ田家鎭ノ攻略ヲ準備シツツアリシガ九月”）                                                                |
| Q3   | `jacar/C11112073400.txt:500`                               | “其北方地區ヨリ支隊ノ右側背及背後ニ向ヒ前進シ來”                                     | 蘄春方向來襲（未對照影像）                                                                                                                                            |
| Q4   | `jacar/C11112073400.txt:512`                               | “鎭ニ向フ攻擊ヲ準備シ二十六日夕以來要塞背面”                                         | 9/26 夕起攻要塞背面（已對照影像 p043）                                                                                                                                |
| Q5   | `jacar/C11112073400.txt:514`                               | “月二十九日終ニ敵ノ漢口防禦ノ要衞タル田家鎭要”                                       | 9/29（已對照影像 p043；下行 :515 “塞ノ攻略ヲ全ウセリ”）                                                                                                               |
| Q6   | `jacar/C11110671800.txt:150`                               | “日遂に田家鎭要塞を安全に攻略した。此の間敵は蘄春方面より其の直系軍を増援し我が軍の” | 陸軍省 9/29（前行 :149 “月十四日廣濟を發し惡天候を冒して險難に據る敵を逐次擊破し背面防禦線に迫り同月二十九”）                                                         |
| Q7   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1971` | “occupied the fortress. On 3 Oc~ober, after being replaced by the”                   | JM：10/3 由志摩支隊接替（行 :1969–1970 “The Detachment left the vicinity of Kuangchi o.n 15”／“September, and after destroying a superior enemy force on the 29th,”） |
| Q8   | `jacar/C11112073400.txt:523`                               | “右ニ基キ今村支隊ハ十月四日志摩支隊ト田家鎭”                                         | 10/4 交替（日期 JM 為 10/3 → C）                                                                                                                                      |
| Q9   | `china-handbook-1943/part3.txt:1119`                       | “Checked them for days, causing 6,000 to”                                            | 中方宣稱傷亡（下行 :1120 “7000 casualties. The fort fell on”）                                                                                                        |
| Q10  | `china-handbook-1943/part3.txt:1121`                       | “September 29, and in early October,”                                                | 要塞 9/29 陷落（中方）                                                                                                                                                |

**各來源說法不同之處**

- 報告 EW2-07「與候選說法不同的地方」（原文）：「9/14」：陸軍省版 9/14 出發，呂集團 9/15、JM-179 9/15 → C，採 9/15。交替日 10/3（JM）與 10/4（呂集團）→ C。部隊名「今村支隊」一致；候選括號「或來源所稱的部隊」：陸軍省版稱「中野部隊」（公開版不寫番號）。中方「反攻」：中方文件只有一句守軍抵抗、日方文件有「廣濟附近敵 20 餘師」「週數次反攻」（C11112057800:62–64），未見中方的反攻指揮官或番號。
- 報告 EW2-07「建議寫進資料的內容」（原文）：日期 1938-09-29；地點 田家鎮（今武穴市田鎮）；標題「第 6 師團今村支隊攻佔田家鎮要塞」；說明：9/15 今村支隊自廣濟出發，在海空軍協力下 9/29 攻佔要塞，期間右側背遭蘄春方向敵反擊；中方宣稱守軍傷亡 6000–7000；等級 A（日方）／中方傷亡數字為中方宣稱。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，今村支隊 9 月 15 日自廣濟附近出發，20 日起右側背受蘄春方向的敵人攻擊；26 日傍晚起攻擊要塞背面，29 日攻略田家鎮要塞。陸軍省的概要記戰果為遺棄屍體 4,000、俘虜 400（日方的數字）；中方手冊說守軍在空中與艦砲的轟擊和毒氣下擋了數日，造成 6,000 至 7,000 人傷亡，要塞 9 月 29 日失守。

- 說明（`certaintyNote`，原文照錄）：

> 出發日有 14 日（陸軍省）與 15 日（詳報、戰後日本軍官替美軍寫的專論）之別；10 月 3 日（這份專論）或 4 日（詳報）由志摩支隊接替。手冊那一句沒有明說是哪一方的傷亡，文法上指被擋住的日軍；「毒氣」只見於中方手冊。田鎮座標與 1938 年要塞是否同點沒有驗證。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】摘要「轟炸與毒氣」：手冊 `china-handbook-1943/part3.txt:1117-1120` 寫 aerial and naval bombardment and the use of poison gas，資料漏了海上砲擊。（處理：摘要改為「空中與艦砲的轟擊和毒氣」。）

**查不到的事**

- 報告在這一條沒有另列。

### 24. `shangcheng`（9/16）第 13、第 16 師團占領商城

**資料寫了什麼**

- 日期：9 月 16 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-army-ministry-wuhan-outline`、`jacar-2nd-army-calendar`、`china-handbook-1943`。
- 地點：商城。

**依據**

對應的報告條目：EW3-05。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-05 佔商城（1938-09-16）

報告的結論摘要（原文）：

> 採用日期：商城 9/16；等級：A（日期）／C（誰先）；與候選說法的差異：誰先到查不到，概要語序 16D 攻略、13D 到附近

**來源說法**

> - 軍司令部概要：第 16 師團 9/12 開始攻擊前進，與戰況進展的第 13 師團一起追擊，「十六日商城ヲ攻略」，「第 13 師團亦同地附近ニ達ス」〔Q1〕〔Q2〕〔Q3〕。陸戰概史的句型相同，主語是第 16 師團（並說 9/9 命令第 16 師團自葉家集向商城迂迴）〔Q4〕。
> - JM-179：「到 16 日為止，兩個師團（13D 與 16D）佔領商城」，並把瀨谷支隊歸還原隸屬〔Q5〕。
> - 陸軍省版只寫「九月十六日遂に商城を占領した」，不分部隊〔Q6〕。附圖讀圖：16D 16/9 商城（B）〔Q7〕。
> - 行動目録（線索）把 9/16 商城攻略記在第 13 師團名下，與概要的語序相反；不採〔Q8〕。
> - 結論：日期 9/16 一致（A）；「誰先到」來源沒寫先後，概要語序是 16D「攻略」、13D「到達附近」，行動目録相反 → 先後等級 C，資料只寫「第 13、第 16 師團」。
> - 中方：China Handbook 只寫日軍「西進黃川（潢川）與商城」，沒有日期〔Q9〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                 | 說明                                                                                                        |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:165`                        | 十六師團ハ十二日攻擊前進ヲ開始シ恰モ戰闘ノ進展セル第十               | 第 16 師團 9/12 開始攻擊（承上行「第」）（C11111014800 p008；已對照影像）                                   |
| Q2   | `jacar/C11111014700-015100.txt:166`                        | 三師團ト共ニ敵ヲ擊破シテ追擊ヲ續ケ十六日商城ヲ攻略シ第十             | 9/16 攻略商城（C11111014800 p008；已對照影像）                                                              |
| Q3   | `jacar/C11111014700-015100.txt:167`                        | 三師團亦同地附近ニ達ス                                               | 第 13 師團亦達商城附近（C11111014800 p008；已對照影像）                                                     |
| Q4   | `jacar/C13071348600.txt:532`                               | ヲ開始シ第十三師團ト共ニ敵ヲ追擊シテ十六日商城ヲ占領ス               | 陸戰概史：9/16 佔領商城（C13071348600 p028；已對照影像）                                                    |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1685` | the two divisions (13th an~ 16th) had occupied Shangcheng. At this   | JM-179：到 16 日兩師團佔商城（接上行 `Division launched a successful attack from Yehchiachi. By the 16th`） |
| Q6   | `jacar/C11110671800.txt:100`                               | 有利に進展し爾來敗敵を追擊して九月十六日遂に商城を占領した           | 陸軍省版：9/16 佔商城（C11110671800 p005；已對照影像）                                                      |
| Q7   | `jacar/C11111015300-016000-maps.txt:40`                    | 讀圖｜16D｜16/9（2筆）｜商城（圖上「城商」）｜左中央，二重橢圓｜清楚 | 附圖讀圖：16D 16/9 商城（B）（C11111015300 p002；已對照影像）                                               |
| Q8   | `jacar/C11111015200.txt:47`                                | 第十三師團｜9/16｜商城附近進出／商城攻略                             | 行動目録（線索）：9/16 13D 商城攻略（C11111015200 p002；未對照影像）                                        |
| Q9   | `china-handbook-1943/part3.txt:1152`                       | to Hwangchwan and Shangchen, enemy                                   | China Handbook：日軍向潢川、商城推進（無日期）                                                              |

**各來源說法不同之處**

- 報告 EW3-05「與候選說法不同的地方」（原文）：9/16 成立；「誰先到」查不到（C）。
- 報告 EW3-05「建議寫進資料的內容」（原文）：日期 1938-09-16；地點 商城（縣城）；標題「第 13、第 16 師團佔商城」；說明：9/12 兩師團攻擊前進，9/16 佔領，瀨谷支隊歸還第 10 師團；等級 A（日期）；先後不寫。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，第 16 師團 9 月 12 日開始攻擊前進，與第 13 師團一起追擊，16 日攻略商城，第 13 師團也到附近；日本陸軍編的《支那事變陸戰概史》同。戰後日本軍官替美軍寫的專論記到 16 日為止兩個師團占領商城，陸軍省的概要只寫 16 日占領，沒有分部隊。

- 說明（`certaintyNote`，原文照錄）：

> 9 月 16 日各份一致，哪個師團先到來源沒寫：概要的語序是第 16 師團攻略、第 13 師團到達附近，第二軍的行動目錄卻把商城攻略記在第 13 師團名下。中方手冊只寫日軍向潢川、商城推進，沒有日期。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- 報告在這一條沒有另列。

### 25. `huangchuan`（9/17）第 10 師團占領光州（潢川）

**資料寫了什麼**

- 日期：9 月 17 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-land-war-history-1938`、`jm-179`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`jacar-2nd-army-calendar`。
- 地點：光州（今潢川）。

**依據**

對應的報告條目：EW3-06。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-06 佔光州（潢川）（1938-09-17）

報告的結論摘要（原文）：

> 採用日期：光州（潢川）9/17；等級：A；與候選說法的差異：9/18、9/19 無來源；「第 59 軍」番號查不到

**來源說法**

> - 軍司令部概要：第 10 師團 9/14 到光州東方，步兵一部與砲兵主力沿本道向光州東方攻擊，主力迂迴光州西北，「十七日之ヲ攻略ス」〔Q1〕〔Q2〕。陸戰概史同（17 日）〔Q3〕。JM-179：9/17 第 10 師團在頑強抵抗後佔 Huangchuan（潢川）〔Q4〕。年鑑：Kwangchow「9 月 17 日被攻佔」，Kwangshan 20 日、Loshan 21 日〔Q5〕〔Q6〕。陸軍省版：9/15 渡白露河、潢河，9/17 佔光州〔Q7〕。附圖讀圖：10D 17/9 光州（B）〔Q8〕。
> - 行動目録（線索）作「9/16(?) 光州攻略」「9/18 入光州」；不採〔Q9〕。
> - 光州即潢川：JM-179 與 China Handbook 用 Huangchuan，日方文件用光州；維基百科寫「潢川縣古為光州，1913 年改名」，僅作線索。
> - 守軍：日方情報（9/15 孫連仲命令）稱「張自忠軍及孫連仲軍確保光州及商城，阻止白軍（廣西軍）西進」〔Q10〕。「第 59 軍」番號本機來源沒寫（只寫「張自忠軍」）；China Handbook 提到 Chang Tze-chung（張自忠）在潢川、商城方向與日軍交戰（中方）〔Q11〕。
> - 因此 9/17 為日方佔領日（A）；候選「9/17～19」中 9/18、9/19 沒有來源支持（9/18 只是第 10 師團司令部進光州的行動目録線索）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                           | 說明                                                                                                                                              |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:170`                        | 砲兵ノ主力ヲ以テ本道ニ沿ヒ光州東方ニ向ヒ攻擊セシメ主力ヲ擧ケ                   | 10D 沿本道攻光州東方（C11111014800 p008；已對照影像）                                                                                             |
| Q2   | `jacar/C11111014700-015100.txt:171`                        | テ光州西北方地區ニ迂回シ敵ノ虛ヲ衝キ十七日之ヲ攻略ス                           | 9/17 攻略光州（主力迂迴西北方）（C11111014800 p008；已對照影像）                                                                                  |
| Q3   | `jacar/C13071348600.txt:535`                               | 此ノ間第十師團ハ九月七日固始ヲ占領シ次テ頑敵ヲ擊破シテ十七日                   | 陸戰概史：9/17 攻略光州（下一行「光州ヲ攻略ス」）（C13071348600 p028；已對照影像）                                                                |
| Q4   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1694` | lOth Division occupied Huangchuan.                                             | JM-179：9/17 第 10 師團佔 Huangchuan（上一行 `On the 17th, after overcoming stubborn enemy resistance, the`）                                     |
| Q5   | `china-year-book-1939/China_Year_Book_1939.txt:75181`      | North of the Yangtze, Kwangchow, which                                         | 年鑑：長江以北的 Kwangchow（光州）                                                                                                                |
| Q6   | `china-year-book-1939/China_Year_Book_1939.txt:75182`      | had been encircled some days previously, was                                   | 年鑑：先前已被包圍（接下行 `stormed on September 17. Kwangshan fell` / `on the 20th, and Loshan was taken the fol-`）                             |
| Q7   | `jacar/C11110671800.txt:102`                               | 河及潢河を渡河して光州西北方に進出、南面して之を攻擊し同月十七日光州を占領した | 陸軍省版：9/15 渡河、9/17 佔光州（C11110671800 p005；已對照影像）                                                                                 |
| Q8   | `jacar/C11111015300-016000-maps.txt:37`                    | 讀圖｜10D｜17/9｜光州（圖上「光州」）｜左端中央，二重丸｜清楚                  | 附圖讀圖：10D 17/9 光州（B）（C11111015300 p002；已對照影像）                                                                                     |
| Q9   | `jacar/C11111015200.txt:43`                                | 第十師團｜9/16(?)｜光州攻略                                                    | 行動目録（線索）：9/16(?) 光州攻略（C11111015200 p002；未對照影像）                                                                               |
| Q10  | `jacar/C11111014700-015100.txt:196`                        | 及孫連仲軍ハ光州及商城ヲ確保シテ白軍ノ西進ヲ阻止シ其間胡                       | 日方據 9/15 孫連仲命令：張自忠軍與孫連仲軍確保光州、商城（上行「張自忠軍」；下行「宗南ハ…」）（C11111014800 p010；已對照影像）                    |
| Q11  | `china-handbook-1943/part3.txt:1155`                       | Chang Tze-chung. Severe fighting con-                                          | 中方：Sun Lien-chung 與 Chang Tze-chung 的部隊與日軍交戰（上行 `forces encountered units under General` / `Sun Lien-chung and the late General`） |

**各來源說法不同之處**

- 報告 EW3-06「與候選說法不同的地方」（原文）：9/17 成立；9/18～19 不成立；「第 59 軍」番號查不到。9/17 年鑑與日方一致。行動目録 9/16 不採。
- 報告 EW3-06「建議寫進資料的內容」（原文）：日期 1938-09-17；地點 光州（今潢川縣城）；標題「第 10 師團佔光州」；說明：9/14 到光州東方，9/15 渡白露河、潢河迂迴西北，9/17 攻佔；中方一側日方判斷為張自忠、孫連仲部；等級 A；未確認：「第 59 軍」；光山 9/20（陸軍省版與年鑑）為來源有清單沒有的事件。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，第 10 師團主力迂迴到光州西北，9 月 17 日攻略光州；日本陸軍編的《支那事變陸戰概史》、戰後日本軍官替美軍寫的專論（寫作 Huangchuan）也記 17 日，陸軍省的概要記 15 日渡白露河與潢河。日方的情報判斷，孫連仲 9 月 15 日令張自忠軍與孫連仲軍確保光州與商城。

- 說明（`certaintyNote`，原文照錄）：

> 光州就是潢川：日文用光州，戰後日本軍官替美軍寫的專論用 Huangchuan。《中國年鑑》也記 17 日光州被強攻；9 月 18 日只有第 2 軍的行動目錄有一筆「進入光州」（同一份目錄把攻略寫在 16 日，字跡不確定），19 日讀過的來源沒有記載；守軍的軍番號也沒有寫。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】說明寫「讀過的來源沒有 9 月 18、19 日的記載」。`jacar/C11111015200.txt:41` 有「第十師團｜9/18｜光州ニ入ル」（:43 另有「9/16(?)｜光州攻略」）；9 月 19 日確實沒有（`LC_ALL=C command grep -n -F 9/19 jacar/C11111015200.txt` 無結果）。（處理：說明改為「9 月 18 日只有第 2 軍的行動目錄有一筆『進入光州』…，19 日讀過的來源沒有記載」；主持人對原文複驗。）

**查不到的事**

- EW3-06：未確認：「第 59 軍」；光山 9/20（陸軍省版與年鑑）為來源有清單沒有的事件。

### 26. `dabie-mountains`（9/20–10/8）第 13、第 16 師團在大別山的沙窩、新店受阻

**資料寫了什麼**

- 日期：9 月 20 日至10 月 8 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`china-handbook-1943`。
- 地點：沙窩、商城、新店（商城南）。

**依據**

對應的報告條目：EW3-09。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-09 第 13、第 16 師團自商城南下穿越大別山，在沙窩、新店受阻（1938-09 下旬～10-22）

報告的結論摘要（原文）：

> 採用日期：沙窩南方 9/20～22；新店 10/7～8；小界嶺 10/24；等級：A／C；與候選說法的差異：受阻處是沙窩南方、新店稜線；小界嶺是越境點；日期各有 1～2 天差異

**來源說法**

> - 命令：派遣軍 9/6 命軍「適時自光州商城線前進、一部突破大別山系」〔Q23〕；軍 9/15 命第 13、16 師團「速突破大別山系、進出武漢平地、遮斷廣濟方面敵之退路」〔Q1〕〔Q2〕；9/19 再令兩師團於 9/22 後適時離開商城附近、突破大別山，分別向白果與宋埠〔Q3〕〔Q3b〕。
> - 第 16 師團：9/20 先遣部隊到沙窩南方，敵抵抗頑強；9/25 新敵出現在沙窩北方，背後攻擊並威脅商城—沙窩補給路；9/27 師團主力自商城出擊先擊破此敵；10/6 起攻擊沙窩南方大別山陣地，遇陰雨無法砲擊、攀登；10/9 只奪岩山要點；10/15 重啟總攻擊；10/21 犀牛望月高地、10/23 打鼓寨、白雲山；10/24 在小界嶺越省境〔Q4〕〔Q5〕〔Q6〕〔Q7〕〔Q8〕〔Q9〕〔Q19〕〔Q15〕。
> - 第 13 師團：沼田支隊 9/21 到新店北方，受阻；主力 9/29 自商城南方出發，10 月初開始攻擊，10/7～8 奪取多個高地並佔新店；10/11 奪崔尖山後又停滯；10/19～21 奪獅子腦、將軍寨，10/22 起各方面突破豫鄂省境〔Q10〕〔Q11〕〔Q12〕〔Q13〕〔Q14〕。陸軍省版的日期稍有不同：10/8 新店「南方」，10/23 小界嶺越境（見下）〔Q17〕〔Q18〕。
> - 對手：日方 9/15 前判斷第五戰區左翼兵團（孫連仲）轄孫連仲、張自忠、馮治安軍等十餘師〔Q20〕。第 13 師團戰史（影像）列有于學忠麾下第 113、第 114 師與馮治安麾下第 37 師（8/29～31 在霍山、獨山鎮、桃李廟，見 EW3-02 影像）。China Handbook（中方宣稱）：孫連仲與張自忠部在潢川、商城附近激戰約一週（日軍用毒氣），中方退到大別山既設陣地，「日軍被阻一個多月」〔Q21〕〔Q21b〕〔Q21c〕。陸軍省版：「約一ケ月に互り沙窩附近に於て天險に據る頑强なる敵」〔Q16〕。
> - 日方損害（大別山突破作戰全期，第 16、第 13 師團）：敵遺棄死體約 15,000，我方戰死約 1,000、負傷約 3,400，計約 4,400（日方說法）〔Q22〕。JM-179 另寫第 13 師團在史河左岸與 9/2 夜渡河時損失慘重、瘧疾嚴重，所以 9/19 把原本只用第 13 師團的麻城方向計畫改成兩師團〔Q24〕〔Q25〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                               | 說明                                                                                                                |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:207`                        | 城ノ線到着ノ機迫ルヤ十五日軍ハ第十三、第十六師團ヲ以テ速ニ大別                     | 9/15 軍令（C11111014800 p011；已對照影像）                                                                          |
| Q2   | `jacar/C11111014700-015100.txt:208`                        | 山系ヲ突破シ武漢平地ニ進出シテ廣濟方面ニ在ル敵ノ退路ヲ遮斷                         | 突破大別山、遮斷廣濟方面敵退路（C11111014800 p011；已對照影像）                                                     |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1777` | On 19 September, the 2d A~ commander ordered the 13th and                          | JM-179：9/19 軍令 13、16 師團                                                                                       |
| Q3b  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1778` | 16th Divisions to leave the vicinity of Shangcheng at an                           | 22 日後離開商城附近，突破 Tapiehshan                                                                                |
| Q4   | `jacar/C11111014700-015100.txt:342`                        | 九月二十日第十六師團先遣部隊ハ沙窩南方地區ニ進出セルモ敵                           | 16D 9/20 沙窩南方（C11111014900 p012；已對照影像）                                                                  |
| Q5   | `jacar/C11111014700-015100.txt:343`                        | ノ抵抗頑強ニシテ著シキ進展ヲ見ス然ルニ二十五日ハ來(?)新ナル敵沙                    | 抵抗頑強；9/25 新敵（轉錄「來(?)新」）（C11111014900 p012；已對照影像）                                             |
| Q6   | `jacar/C11111014700-015100.txt:347`                        | 窩北方地區ニ現出シテ先遣部隊ヲ背後ヨリ攻擊スルノミナラス補                         | 敵出現沙窩北方，背後攻擊、威脅補給（C11111014900 p013；已對照影像）                                                 |
| Q7   | `jacar/C11111014700-015100.txt:352`                        | 備シ十月六日ヨリ攻略ヲ開始セルカ恰モ天候曇天若クハ降雨相續キ爲砲                   | 10/6 起攻擊沙窩南方，天候阻礙砲擊（C11111014900 p013；已對照影像）                                                  |
| Q8   | `jacar/C11111014700-015100.txt:353`                        | 兵ノ射擊、歩兵ハ斜面攀登ヲ妨ケ九日岩山ノ要衝ヲ奪取セルノミニシテ中旬               | 10/9 僅奪岩山（C11111014900 p013；已對照影像）                                                                      |
| Q9   | `jacar/C11111014700-015100.txt:354`                        | ニ至ル師團ハ天候恢復ノ緒ニ就クト共ニ十五日ヨリ總攻擊ヲ再興シ同日                   | 10/15 重啟總攻擊（C11111014900 p013；已對照影像）                                                                   |
| Q10  | `jacar/C11111014700-015100.txt:371`                        | 九月二十一日第十三師團沼田支隊ハ新店北方地區ニ進出セルモ爾後頑強ナル               | 13D 沼田支隊 9/21 到新店北方，遇頑強抵抗（C11111014900 p015；已對照影像）                                           |
| Q11  | `jacar/C11111014700-015100.txt:372`                        | 師團主力ハ二十九日商城南方地區ヨリ進                                               | 13D 主力 9/29 自商城南方出發（C11111014900 p015；已對照影像）                                                       |
| Q12  | `jacar/C11111014700-015100.txt:374`                        | 天王山ヨリ人形山、松山高地ヲ相次イテ奪取シ更ニ進ンテ新店ヲ占領ス又                 | 10/7～8 之間佔新店（C11111014900 p015；已對照影像）                                                                 |
| Q13  | `jacar/C11111014700-015100.txt:378`                        | 將軍寨一帶ノ高地ヲ完全ニ占領シ玆ニ戰況頓ニ進ミ二十二日ヨリ各方面                   | 10/21 前後佔將軍寨，10/22 起各方面突破（C11111014900 p015；已對照影像）                                             |
| Q14  | `jacar/C11111014700-015100.txt:379`                        | 逐次豫鄂省境ヲ突破シ殘敵ヲ擊破シツツ二十八日麻城東北方地區ニ進                     | 突破豫鄂省境，10/28 到麻城東北（C11111014900 p015；已對照影像）                                                     |
| Q15  | `jacar/C11111014700-015100.txt:361`                        | 山ヲ夫々占領シ一意追擊ヲ敢行シ二十四日小界嶺ニ於テ省境ヲ越ヘ二十五日麻             | 16D 10/24 小界嶺越省境（C11111014900 p014；已對照影像）                                                             |
| Q16  | `jacar/C11110671800.txt:257`                               | 古閑、山田、南部、近藤等の諸部隊は約一ケ月に互り沙窩附近に於て天險に據る頑强なる敵 | 陸軍省版：約一個月在沙窩附近攻擊天險之敵（C11110671800 p014；已對照影像）                                           |
| Q17  | `jacar/C11110671800.txt:116`                               | 二十二日沙窩南方地區に又里見、倉林、兩角、添田、横尾等の各部隊は商城より南下して十 | 陸軍省版：9/22 沙窩南方；各部隊自商城南下（接「月八日新店南方地區に」）（C11110671800 p006；已對照影像）            |
| Q18  | `jacar/C11110671800.txt:259`                               | に乘じ小界嶺附近の省境を突破追擊に移り二十四日福田河を經て午後武家河附近に進出し   | 陸軍省版：10/23 起，小界嶺附近突破省境（上行：二十三日敵の退却）（C11110671800 p014；已對照影像）                   |
| Q19  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1704` | eouth of' Shawo on the 16th                                                        | JM-179：Shinohara 支隊「on the 16th」到沙窩南方（與概要 9/20 不合，疑為 OCR 或筆誤）                                |
| Q20  | `jacar/C11111014700-015100.txt:191`                        | 團（孫連仲）タル孫連仲、張自忠、馮治安軍等十師餘ト判                               | 日方判斷：孫連仲、張自忠、馮治安等十餘師（上行：軍作戰行動開始前…第五戰區左翼兵）（C11111014800 p010；已對照影像）  |
| Q21  | `china-handbook-1943/part3.txt:1154`                       | Sun Lien-chung and the late General                                                | 中方：Sun Lien-chung（孫連仲）…                                                                                     |
| Q21b | `china-handbook-1943/part3.txt:1159`                       | to the prepared defenses at Tapieh                                                 | 退到大別山既設陣地                                                                                                  |
| Q21c | `china-handbook-1943/part3.txt:1161`                       | up for more than a month. On the                                                   | 日軍被阻一個多月（中方宣稱）                                                                                        |
| Q22  | `jacar/C11111014700-015100.txt:390`                        | 體約一萬五千及ヒ我損害ハ戰死約千負傷約三千四百計約四千四百ナリ                     | 日方：大別山突破作戰我損害（上行：敵遺棄死體…）（C11111014900 p016；已對照影像）                                    |
| Q23  | `jacar/C11111014700-015100.txt:204`                        | 行シ一部ヲ以テ大別山々系ヲ突破シ第十一軍ノ揚子江北岸部隊ニ                         | 9/6 派遣軍命令（承上行「ヨリ先九月六日派遣軍ヨリ、適時光州商城ノ線ヨリ前進ヲ續」）（C11111014800 p011；已對照影像） |
| Q24  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1792` | Also malarial fever had taken a heavy toll of                                      | JM-179：第 13 師團瘧疾嚴重                                                                                          |
| Q25  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1786` | alone in the llacheng sector, but because of the decrease in the fight             | JM-179 註 40：原計畫只用 13D 打麻城方向，因戰力下降加用 16D                                                         |

**各來源說法不同之處**

- 報告 EW3-09「與候選說法不同的地方」（原文）：（1）「受阻處」是沙窩南方（16D）與新店（13D）的大別山稜線，不是小界嶺；小界嶺是 10/24 越過省境的地點。（2）沙窩 9/20（軍概要）／9/22（陸軍省版）／9/16（JM-179 英文，與前兩者不合）→ C，建議寫「9/20～22 到沙窩南方」。（3）小界嶺 10/24（概要、附圖讀圖 24/10）／10/23（陸軍省版：23 日越境、24 日福田河）／10/25（行動目録線索）→ C，建議 10/24 為 16D 越境，10/22～23 為各部隊開始越境。（4）新店：9/21「新店北方」、10/7～8 佔（概要）或 10/8「新店南方」（陸軍省版）→ 以概要 10/7～8 為主。（5）對手：孫連仲、張自忠等的番號與細節查不到；第 13 師團戰史列的于學忠、馮治安部是 8 月底的對手，不是沙窩的。
- 報告 EW3-09「建議寫進資料的內容」（原文）：（a）日期 1938-09-20～10-22，地點 沙窩南方—新店一線，標題「第 16、第 13 師團在大別山稜線受阻」，A（日方日期）、對手 B；（b）日期 1938-10-24，地點 小界嶺，「第 16 師團越過豫鄂省境」，C（10/23–25）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，第 16 師團 9 月 20 日先遣部隊到沙窩南方，遇頑強抵抗，10 月 6 日起攻擊沙窩南方的大別山陣地，遇陰雨，9 日只奪得岩山要點；第 13 師團沼田支隊 9 月 21 日在新店北方受阻，主力 10 月 7、8 日奪取高地並占領新店。中方手冊說日軍在大別山被阻一個多月。

- 說明（`certaintyNote`，原文照錄）：

> 沙窩到達日有 9 月 20 日（概要）與 22 日（陸軍省）之別。受阻的地點是沙窩南方與新店一線，不是小界嶺。新店，陸軍省的概要只寫到「新店南方地區」。新店的位置不確定：來源只說在商城南方，地圖上取商城西南約 18 公里的同名小聚落；孫連仲、張自忠等部的番號，讀過的來源沒有寫。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】摘要「10 月 7、8 日占領新店」：概要 `jacar/C11111014700-015100.txt:373-374` 寫「占領新店」，陸軍省 `jacar/C11110671800.txt:116-117` 只寫「十月八日新店南方地區に…進出」；說明沒提這個差異。（處理：說明補「新店，陸軍省的概要只寫到『新店南方地區』」。）

**查不到的事**

- 報告在這一條沒有另列。

### 27. `luoshan`（9/21）岡田支隊占領羅山，其後霖雨、補給不順

**資料寫了什麼**

- 日期：9 月 21 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-handbook-1943`、`jacar-2nd-army-calendar`。
- 地點：羅山、信陽。

**依據**

對應的報告條目：EW3-07、EW3-13。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-07 第 10 師團佔羅山；胡宗南部在羅山以西反擊、日軍停頓（1938-09-21 起）

報告的結論摘要（原文）：

> 採用日期：羅山 9/21 夕；等級：A；「胡宗南反擊」B；與候選說法的差異：日方只寫敵增援與霖雨，沒有寫被擊退；「第 17 軍團」番號查不到

**來源說法**

> - 9 月 21 日第 10 師團的岡田支隊（9/17 自光州出發）「逸早ク羅山ヲ占領」〔Q1〕。陸軍省版寫「羅山突入部隊は九月二十一日夕羅山を占領」〔Q2〕；JM-179 同（Okada Detachment 9/21 佔 Loshan）〔Q4〕；年鑑：光山 20 日、羅山「次日」（21 日）〔Q5〕；附圖讀圖 10D 21/9（B）〔Q14〕。行動目録（線索）作 9/22，差一天，不採〔Q12〕。
> - 胡宗南：日方 9/15 的情報判斷「胡宗南率其軍與四川軍砲兵、戰車各一團，9/20 前在信陽附近集中」〔Q7〕。
> - 佔領後：陸軍省版寫佔羅山後「對自信陽方面增援而來之敵」在羅山西方地區給予打擊，9/25 又回到羅山〔Q2〕〔Q3〕。
> - 9/28 前後：軍概要寫第 10 師團主力 9/28（轉錄有問號）自光州出發，在羅山方面「胡宗南軍率領的中央直系數師」有包圍岡田支隊兩翼之勢〔Q6〕〔Q6b〕；師團主力迂迴羅山南方，9/28 夜敵撤右翼；9/30 起南下（見 EW3-08）。
> - 「停頓」的原因，日方寫的是霖雨：9/17 起連日大雨，道路泥濘、車輛交通杜絕，各師團補給不順，主力出發時機被迫延後〔Q8〕。其後 10/2 夜半敵開始退卻，岡田支隊追擊〔Q13〕。
> - 中方（China Handbook，中方宣稱）：9 月下旬在信陽以東血戰，胡宗南部「殲敵 5,000 餘」，日軍在羅山補充後突破防線〔Q9〕〔Q9b〕。美國領事 10/14 電報：胡宗南與中國機械化部隊在信陽「表現不佳」，另有每週約 12,000 傷兵送到漢口〔Q10〕〔Q10b〕。「第 17 軍團」番號：本機來源沒寫，見未證實線索。
> - 日方 9/21～25 在羅山西方與「自信陽增援的敵」交戰，是來源裡最接近「胡宗南反擊」的記載〔Q11〕；中方 5,000 餘與日方「遺棄死體」數字不能互相印證。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                               | 說明                                                                                                                        |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:181`                        | 發セシメ二十一日岡田支隊ハ逸早ク羅山ヲ占領シ篠原少將ノ指                           | 9/21 岡田支隊佔羅山（C11111014800 p009；已對照影像）                                                                        |
| Q2   | `jacar/C11110671800.txt:113`                               | 羅山突入部隊は九月二十一日夕羅山を占領後信陽方面から増援して來た敵に對し羅山西方地 | 陸軍省版：9/21 夕佔羅山（C11110671800 p006；已對照影像）                                                                    |
| Q3   | `jacar/C11110671800.txt:114`                               | 區に於て之に打擊を與へた後同月二十五日再び羅山に歸還した                           | 打擊羅山西方之敵後 9/25 回羅山（C11110671800 p006；已對照影像）                                                             |
| Q4   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1700` | Tasuku Okada) of' the lOth Division occupied Loshan on 21 September;               | JM-179：Okada 支隊 9/21 佔 Loshan                                                                                           |
| Q5   | `china-year-book-1939/China_Year_Book_1939.txt:75184`      | on the 20th, and Loshan was taken the fol.                                         | 年鑑：光山 20 日、羅山次日（接下行 `lowing day.`）                                                                          |
| Q6   | `jacar/C11111014700-015100.txt:241`                        | 斯クテ第十師團主力ハ九月二十八日(?)光州ヲ進發シ羅山方面ニ於テ胡                    | 9/28(?) 第 10 師團主力自光州出發，羅山方面遇胡宗南部（C11111014900 p004；已對照影像）                                       |
| Q6b  | `jacar/C11111014700-015100.txt:242`                        | 宗南軍ノ率ヰル中央直系師ヲ基幹トスル數師岡田支隊ノ兩翼                             | 胡宗南軍數師有包圍岡田支隊兩翼之勢（C11111014900 p004；已對照影像）                                                         |
| Q7   | `jacar/C11111014700-015100.txt:197`                        | 宗南ハ其軍及四川軍野砲、戰車各一團ヲ率ヒ二十日迄ニ信陽附                           | 日方判斷：胡宗南 9/20 前集中信陽附近（C11111014800 p010；已對照影像）                                                       |
| Q8   | `jacar/C11111014700-015100.txt:221`                        | 然ルニ九月十七日ヨリ霖雨アリテ二十二日及ヒ路面柔軟泥濘甚シク                       | 9/17 起霖雨、路面泥濘（補給與出發延後）（C11111014900 p002；已對照影像）                                                    |
| Q9   | `china-handbook-1943/part3.txt:1169`                       | Hu Tsung-nan killed more than 5,000                                                | 中方宣稱：胡宗南部殺敵 5,000 餘                                                                                             |
| Q9b  | `china-handbook-1943/part3.txt:1171`                       | ments at Loshan, the enemy broke                                                   | 中方：日軍在羅山補充後突破                                                                                                  |
| Q10  | `frus/frus1938v03.txt:2664`                                | The poor showing made at Sinyang by Hu Tsung Nan and Chinese mechanized units      | 美領事（10/14 發報）：胡宗南與機械化部隊在信陽表現不佳                                                                      |
| Q10b | `frus/frus1938v03.txt:2664`                                | it is reported that about 12,000 wounded a week are arriving here.                 | 每週約 12,000 傷兵送到漢口（美領事轉述，非日方）                                                                            |
| Q11  | `jacar/C11110671800.txt:124`                               | 曩に羅山陷落により信陽危しと見た敵は胡宗南麾下の機械化部隊其の他の精銳軍を東方に急 | 陸軍省版：胡宗南機械化部隊東調（下行「派し我が軍の進擊を拒止せんとしたが既に時機を失し」）（C11110671800 p006；已對照影像） |
| Q12  | `jacar/C11111015200.txt:44`                                | 第十師團｜9/22｜〓隊羅山占領(?)                                                    | 行動目録（線索）：9/22 羅山占領（C11111015200 p002；未對照影像）                                                            |
| Q13  | `jacar/C11111014700-015100.txt:258`                        | 遂ニ十月二日夜半頃ヨリ退却ヲ開始シ岡田支隊之ニ追躡西進ス                           | 10/2 夜半敵退卻，岡田支隊追擊（C11111014900 p005；已對照影像）                                                              |
| Q14  | `jacar/C11111015300-016000-maps.txt:59`                    | 讀圖｜10D（細線）｜21/9｜羅山（圖上「羅山」）｜上中央｜清楚                        | 附圖讀圖：10D 21/9 羅山（B）（C11111015300 p004；已對照影像）                                                               |

#### 報告 EW3-13 第 2 軍的補給困難與疫病（1938-08～10）

報告的結論摘要（原文）：

> 採用日期：9/17 起霖雨；全期病患 25,000 餘；等級：A（日方）／B（年鑑）；與候選說法的差異：全是日方自述；非日方查不到

**來源說法**

> - 集中期（7～8 月）：淮河氾濫、暴風雨、「虎疫（霍亂）」續發，阻礙集中；陸路補給基地設於合肥或六安，主要補給靠長江水運〔Q1〕〔Q10〕〔Q11〕。
> - 8/29～9/1 晴天酷熱、晝間 110 餘度，負擔重、給水不足，落伍者多，渴病（熱病）患者發生；道路不良且敵破壞徹底，六安附近尤甚，車輛追及困難〔Q2〕〔Q3〕。
> - 9/17 起霖雨連日，車輛交通杜絕，各師團補給不順，主力出發被迫延後；9/23 天候漸復，9/25 起各處待機的數百輛卡車才逐次活動〔Q4〕〔Q5〕。軍預見陸路兵站線過長，改用淮河水路（8/30 自蚌埠出發舟艇百數十艘，9/8 到潢河與淮河匯流點），雨期陸路杜絕時這是光州、商城方面部隊「唯一的補給源」〔Q6〕〔Q7〕。
> - 部隊損耗：第 13 師團打富金山時步兵中隊平均只剩約 40 人，瘧疾落伍多〔Q8〕〔Q9〕；第 10 師團步兵第 39 聯隊從廬州出發時 2,800 人，9 月末不到 800 人〔Q12〕〔Q13〕。
> - 全期統計：野戰軍病院收容的戰病患者共 25,000 餘（總兵額 17 萬，罹病者推定過半），病歿 900（含霍亂 300），比以往戰役與事變的諸會戰高率（日方說法）〔Q14〕〔Q15〕〔Q16〕〔Q17〕。
> - 非日方：年鑑寫武漢攻略「受酷熱與疾病盛行（霍亂、痢疾、瘧疾）拖延」（B；OCR 句子不完整）〔Q18〕。FRUS 與 China Handbook 在本範圍沒有講日軍第 2 軍補給或疫病：查不到（FRUS 範圍內以 cholera、malaria、epidemic 等字搜尋，無相關命中）。

**引文**

| 代號 | 檔案:行號                                                 | 原文                                                                     | 說明                                                                                                                                    |
| ---- | --------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:69`                        | 大、暴風雨、障礙、虎疫ノ續發等集中效程ヲ阻ムモノ尠カラサリ               | 集中期：氾濫、暴風雨、虎疫續發（C11111014700 p002；已對照影像）                                                                         |
| Q2   | `jacar/C11111014700-015100.txt:118`                       | ク晝間百十餘度ニ騰リタルカ當時携帶糧食等ノ負擔                           | 8/29～9/1 酷熱、負擔重（上行：此間八月二十九日乃至九月一日晴天續キ炎熱甚シ）（C11111014800 p004；已對照影像）                           |
| Q3   | `jacar/C11111014700-015100.txt:119`                       | 量多ク給水亦十分ナラス又爲ニ落伍者多ク喝病患者亦發                       | 給水不足、落伍者多、病患發生（C11111014800 p004；已對照影像）                                                                           |
| Q4   | `jacar/C11111014700-015100.txt:222`                       | 車輛ノ交通全ク杜絶ス爲ニ各師團ノ補給ノ圓滑ヲ欠キ道路補修                 | 9/17 起霖雨，車輛交通杜絶（C11111014900 p002；已對照影像）                                                                              |
| Q5   | `jacar/C11111014700-015100.txt:227`                       | 二十三日ヨリ天候漸次恢復シ二十五日頃ヨリ各所ニ待機スル數百輛ノ自動       | 9/23 天候恢復、9/25 自動車逐次活動（C11111014900 p003；已對照影像）                                                                     |
| Q6   | `jacar/C11111014700-015100.txt:230`                       | ルヘキヲ豫察シ淮河水路ヲ利用スルノ處置ヲ講シ在蚌埠森兵站部               | 改用淮河水路（C11111014900 p003；已對照影像）                                                                                           |
| Q7   | `jacar/C11111014700-015100.txt:240`                       | 附近進出部隊ニ對スル唯一ノ補給源ヲ爲セリ                                 | 水運成為光州、商城附近部隊的唯一補給源（上行：雨ノ爲陸上交通杜絶シ補給困難ヲ極ムルヤ暫クノ間光州商城）（C11111014900 p004；已對照影像） |
| Q8   | `jacar/C11111014700-015100.txt:142`                       | 力攻セルモ死傷子數百ニ達セル外落伍者（マラリヤ）等ニ因                   | 13D 瘧疾落伍（C11111014800 p006；已對照影像）                                                                                           |
| Q9   | `jacar/C11111014700-015100.txt:143`                       | ル減耗著シク歩兵中隊ノ人員平均四十名ヲ算スルニ過キサル狀                 | 步兵中隊平均約 40 人（C11111014800 p006；已對照影像）                                                                                   |
| Q10  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:974` | overland supply route with its base in the vicinity of Hofei             | JM-179：陸路補給基地設於合肥或六安                                                                                                      |
| Q11  | `jacar/C13071348600.txt:151`                              | 三、補給ノ主軸ハ揚子江ノ水運ニ依ル、第二軍ノ爲ニ廬州又ハ六安             | 陸戰概史：補給主軸為長江水運，第 2 軍以廬州或六安為補給基地（C13071348600 p006；已對照影像）                                            |
| Q12  | `jacar/C11111014700-015100.txt:263`                       | 爲低減著シク歩兵第三十九聯隊ノ如キ廬州出發時ニ二千八百名                 | 第 10 師團步 39 聯隊：廬州出發時 2,800 人（C11111014900 p006；已對照影像）                                                              |
| Q13  | `jacar/C11111014700-015100.txt:264`                       | ナリシモ九月末ニハ八百名未滿ニ減シ中隊長以下十一名ヲ算スルニ             | 9 月末不到 800 人（C11111014900 p006；已對照影像）                                                                                      |
| Q14  | `jacar/C11111014700-015100.txt:506`                       | 發等ニ因リ多數ノ落伍及平病患者ヲ生シ爲ニ戰力就中第一線歩兵               | 疾病使戰力、尤其第一線步兵低減（上行：…「コレラ」ノ發生、「マラリヤ」ノ多）（C11111015100 p005；已對照影像）                            |
| Q15  | `jacar/C11111014700-015100.txt:508`                       | 憾トスルトコロナリ卽チ野戰軍病院收容、戰病患者總計二萬五千餘             | 戰病患者總計 25,000 餘（C11111015100 p005；已對照影像）                                                                                 |
| Q16  | `jacar/C11111014700-015100.txt:509`                       | （總兵額十七萬ニ對シ罹病者ハ過半數ニ及ヘルモノト推定セラレ）ニシテ内病歿 | 總兵額 17 萬、罹病者推定過半、病歿（C11111015100 p005；已對照影像）                                                                     |
| Q17  | `jacar/C11111014700-015100.txt:513`                       | 九百（「コレラ」ニヨルモノ三百ヲ含ム）ニ及ヒ從來ノ戰役及今次事變ノ諸會戰 | 病歿 900（含霍亂 300）（C11111015100 p006；已對照影像）                                                                                 |
| Q18  | `china-year-book-1939/China_Year_Book_1939.txt:75147`     | heat, and the prevalence of sickness—cholera,                            | 年鑑：酷熱與疾病盛行（霍亂、痢疾、瘧疾）（B）                                                                                           |

**各來源說法不同之處**

- 報告 EW3-07「與候選說法不同的地方」（原文）：羅山 9/21 成立（A）。「胡宗南反擊、日軍停頓」只部分有來源：日方寫「敵增援、包圍兩翼」與霖雨，沒有寫日軍被擊退；中方（China Handbook）寫勝仗。兩方說法分開列，資料不要寫「反擊成功」。第 17 軍團番號查不到。行動目録 9/22 不採。
- 報告 EW3-07「建議寫進資料的內容」（原文）：日期 1938-09-21（夕）；地點 羅山（縣城）；標題「岡田支隊佔羅山」；說明：9/17 自光州出發，9/21 佔羅山，之後在羅山西方與自信陽增援的胡宗南部交戰，9/25 回羅山；9/17 起連日霖雨補給困難；等級 A（日期）、B（中方戰果）；未確認：胡宗南部的番號與「反擊」的日期。
- 報告 EW3-13「與候選說法不同的地方」（原文）：候選沒有數字；本節的數字全是日方（第 2 軍司令部）說法，沒有獨立旁證。「罹病者過半數」是軍司令部寫「推定」。
- 報告 EW3-13「建議寫進資料的內容」（原文）：日期不寫單一日；可掛 1938-09-17（霖雨開始）與 1938-09-25（補給恢復）兩個節點，或僅作部隊位置的「備註」。標題「霖雨與補給中斷」、說明引用日方數字並標「日方說法」；等級 A（日方）；未確認：中方對日軍疾病的記載（查不到）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，9 月 21 日岡田支隊搶先占領羅山；陸軍省的概要記占領後在羅山西方打擊自信陽增援的敵人，25 日回羅山。日方寫 9 月 17 日起連日霖雨，補給不順；全期戰病患者 25,000 餘、病歿 900（含霍亂 300）。中方手冊說胡宗南部殺敵 5,000 餘，日軍在羅山補充後突破。

- 說明（`certaintyNote`，原文照錄）：

> 羅山 9 月 21 日，只有第 2 軍的行動目錄另寫 22 日（字跡不確定）。日方沒有寫被擊退，手冊的戰果只有中方一面的說法，兩邊不互相印證。25,000 與 900 是第 2 軍自己的數字，涵蓋整個作戰期間，沒有獨立旁證。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】標題「其後停頓與霖雨」：概要 `jacar/C11111014700-015100.txt:221-223` 只寫霖雨使「主力ノ進發時期遷延スル」，延後的是師團主力出發，不是岡田支隊停頓；行動目錄 `jacar/C11111015200.txt:44` 作 9/22。說明「羅山 9 月 21 日各份一致」應補這一筆。（處理：標題改為「…其後霖雨、補給不順」；說明補「第 2 軍的行動目錄另寫 22 日（字跡不確定）」。）

**查不到的事**

- EW3-07：未確認：胡宗南部的番號與「反擊」的日期。
- EW3-13：未確認：中方對日軍疾病的記載（查不到）。

### 28. `fuchikou`（9/24–10/4）波田支隊占領富池口，續攻半壁山

**資料寫了什麼**

- 日期：9 月 24 日至10 月 4 日（`startDay`、`endDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`china-handbook-1943`。
- 地點：富池口、半壁山。

**依據**

對應的報告條目：EW2-08。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-08 波田支隊佔富池口，沿富水西進，10 月上旬半壁山

報告的結論摘要（原文）：

> 採用日期：富池口 9/24；半壁山 10/4（波田支隊一部＋海軍陸戰隊），10/5 馬鞍山；等級：A；與候選說法的差異：日方記富水河畔 10/1 前後；10/8 起渡富水（第 9 師團左翼隊 10/7 夜獨斷渡河）

**來源說法**

> - 波田支隊的富池口攻略部隊（歩兵 2 大隊、山砲 1 中隊）9/23 在海軍航空隊協力下突破米姿山附近敵陣〔Q1〕，9/24 奪取富池口〔Q2〕。陸軍省版：秋富部隊 9/14 馬頭鎮、9/24 富池口、10/4 半壁山（田家鎮對岸）〔Q3〕。
> - 10/4 波田支隊一部與海軍陸戰隊協力攻略半壁山，5 日攻馬鞍山〔Q4〕。10/8 高品支隊一部登半壁山，主力 10/12 在潯源口附近登陸〔Q5〕。
> - 富水：波田支隊 9/30 起向富水右岸，10/1 到牛頭山北側富水河畔準備渡河〔Q6〕；第 9 師團左翼隊 10/7 夜獨斷開始渡河，師團主力與波田支隊跟進，10/9 大部到富水左岸張斗岳附近〔Q7〕。
> - 中方（China Handbook）：9/24 Fuchihkow（富池口）fort fell，攻擊中日軍大量使用毒氣〔Q8〕。

**引文**

| 代號 | 檔案:行號                            | 原文                                                                               | 說明                                                                                                                         |
| ---- | ------------------------------------ | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:616`         | “ハ九月二十三日海軍航空隊協力ノ下ニ米姿山附近”                                     | 9/23（影像 p053 未對照）                                                                                                     |
| Q2   | `jacar/C11112073400.txt:621`         | “餘裕ナカラシメ二十四日富池口ヲ奪取シ續イテ一部”                                   | 9/24 富池口（已對照影像 p054）                                                                                               |
| Q3   | `jacar/C11110671800.txt:215`         | “此の間秋富部隊は江岸を西進し九月十四日馬頭鎭を、二十四日富池口を、十月四日半壁山” | 陸軍省版（已對照影像 p012）                                                                                                  |
| Q4   | `jacar/C11112073500.txt:235`         | “十月四日海軍陸戰隊ト協力シ半壁山ヲ五日、馬”                                       | 10/4 半壁山、10/5 馬鞍山（未對照影像）                                                                                       |
| Q5   | `jacar/C11112073500.txt:249`         | “下ニ楊子江ヲ溯江シ八日一部ヲ半壁山ニ上陸セシメ”                                   | 高品支隊 10/8（未對照影像）                                                                                                  |
| Q6   | `jacar/C11112073400.txt:624`         | “次テ支隊ハ三十日富水右岸地區ニ向ヒ攻擊前進ヲ開始”                                 | 9/30（已對照影像 p054；下行 :625 “シ十月一日牛頭山（排市東北四粁）北側富水河畔ニ進”）                                        |
| Q7   | `jacar/C11112073500.txt:219`         | “（歩兵三大隊基幹）ハ七日夜左岸敵配備ノ輕減”                                       | 9D 左翼隊 10/7 夜獨斷渡河（影像 p015 未對照；行 :225 “團ノ大部ハ富水左岸張斗岳附近ニ進出ス” 為 10/9 大部到達）               |
| Q8   | `china-handbook-1943/part3.txt:1074` | “attacks, poison gas was extensively”                                              | 中方宣稱富池口攻擊使用毒氣（下行 :1077–1078 “his slow progress. On September 24,”／“Fuchihkow fort fell into enemy hands,”） |

**各來源說法不同之處**

- 報告 EW2-08「與候選說法不同的地方」（原文）：9/24 一致（日、中雙方）。半壁山 10/4（呂集團、陸軍省版）；10/5 是馬鞍山。
- 報告 EW2-08「建議寫進資料的內容」（原文）：日期 1938-09-24；地點 富池口（今陽新縣富池鎮）；標題「波田支隊佔富池口」；說明：9/23 突破米姿山，9/24 奪富池口，10/4 半壁山；等級 A。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，波田支隊的一部 9 月 23 日在海軍航空隊協力下突破米姿山附近的陣地，24 日奪取富池口；10 月 4 日與海軍陸戰隊協力攻略半壁山。陸軍省的概要同記 9 月 24 日、10 月 4 日。中方手冊說 9 月 24 日富池口要塞失守，日軍攻擊時大量使用毒氣。

- 說明（`certaintyNote`，原文照錄）：

> 9 月 24 日日、中兩方一致。這一戰的毒氣只見於中方手冊。富池口取富池鎮、半壁山取半壁山社區，都是推斷的約略位置，山頭本身的位置沒有查到。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】`endDay` 是 `oct(5)`，但摘要與來源只有 10 月 4 日半壁山；`jacar/C11112073500.txt:233-236` 寫「十月四日…半壁山ヲ五日、馬鞍山ヲ攻略ス」，5 日是馬鞍山，資料沒寫。（處理：`endDay` 改為 `oct(4)`（現在 9/24 至 10/4）。）

**查不到的事**

- 報告在這一條沒有另列。

### 29. `wanjialing`（9/25–10/17）第 106 師團在萬家嶺一帶被圍與解圍

**資料寫了什麼**

- 日期：9 月 25 日至10 月 17 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-11th-army-outline`、`jm-179`、`china-handbook-1943`。
- 地點：萬家嶺。

**依據**

對應的報告條目：EW2-10。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-10 萬家嶺：第 106 師團被圍與解圍

報告的結論摘要（原文）：

> 採用日期：9/25 午後起迂回；10/6 起被圍；10/10 前後最危險；10/17 與解圍部隊連絡；等級：A（日）／B（中，僅 China Handbook）；與候選說法的差異：日方文件**不用「萬家嶺」稱呼戰役**，寫「萬家岑」「面前山」「圈內東西約 1 粁南北約 3 粁」；解圍部隊是第 27 師團（佐枝支隊）與第 17 師團鈴木支隊，**不是第 101 師團**（101D 在隘口街正面）

**日方說法**

> - 9/20 軍命令（呂集作命第七十一號）：106D 在五台嶺附近突破、進到德安西南，背襲德安周邊之敵〔Q1〕。理由：德安方面敵 20 餘師，半永久陣地，正面至難；27D 突進箬溪使敵調兵，德安西方出現空隙〔Q2〕。
> - 106D 主力 9/25 午後迂回開始，補給斷絕，「悲壯ノ決意」前進〔Q3〕〔Q4〕；10/2 到王家泛王(?)（白水街東南約 12 粁）〔Q5〕；10/6 師團左側背掩護的「面前山、萬家岑」（德安西方 18 粁）占領部隊錯誤放棄，7 日起被德安方向多數敵攻擊左側背〔Q6〕；10/12 田歩蘇(?)（萬家岑西側谷地）西側高地被敵奪取，師團被壓縮在「東西約一粁南北約三粁ノ圈內」，仍擊退〔Q7〕。海軍航空 10/7–10/17 十一日間連日惡天候下參戰〔Q8〕。
> - JM-179：10/6 起被「Leimingkuliu」（雷鳴鼓劉）附近優勢敵包圍，重大傷亡，糧彈日漸缺〔Q9〕〔Q10〕。
> - 解圍：10/8 軍命令第 27 師團以歩兵 3 大隊反轉，經若溪—虹津市道向甘木關，背擊 106D 當面敵（呂集作命第九十四號）〔Q11〕；鈴木支隊（第 17 師團）10/10 起到九江，10/16 夜在石灰山集結，10/17 與 106D 連絡〔Q12〕〔Q13〕。C11112057800：10/17 連絡成〔Q14〕。JM-179：Saeda、Suzuki 兩支隊 10/17 連絡〔Q15〕。

**中方說法**

> - China Handbook：10 月初 106D 主力與 101D 一部再度側擊，中方趕調部隊把敵包圍於 Wankuling，10/10 日軍至多四個聯隊被殲〔Q16〕〔Q17〕（中方宣稱）。中方「萬家嶺大捷」殲敵數字（如 1 萬餘）本機來源**查不到**。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                   | 說明                                                                                                                 |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:84`                                | “外ニ誘致シ之ニ打撃ヲ與ヘントシ九月二十日第百六師團”                   | 9/20 命令（未對照影像）                                                                                              |
| Q2   | `jacar/C11112073500.txt:79`                                | “ノ生シツツアルヲ看取セルヲ以テ軍司令官ハ此機ヲ捕捉シ第”               | 利用敵配備空隙（行 :76–78 “面攻撃ハ至難ナルヲ思ハシム 時ニ第二十七師團ノ”等）                                        |
| Q3   | `jacar/C11112073500.txt:94`                                | “セシメ主力ハ九月二十五日午後迂回行動ヲ開始シ二十”                     | 9/25 午後開始（未對照影像）                                                                                          |
| Q4   | `jacar/C11112073500.txt:98`                                | “彈藥等ノ補給ヲ斷念シ悲壯ノ決意ヲ以テ難行ス特ニ二十”                   | 補給斷念                                                                                                             |
| Q5   | `jacar/C11112073500.txt:105`                               | “徨スルニ會シ日夜之ヲ排擠シツツ十月二日王家泛王(?)（白水”              | 10/2 位置                                                                                                            |
| Q6   | `jacar/C11112073500.txt:118`                               | “ニ進展セルモ六日師團左側背ノ掩護ニ任セル面前山、萬家”                 | 10/6 放棄（下行 :119 “岑（共ニ德安西方十八粁）占領部隊ノ錯誤ニ依リ之ヲ”；已對照影像 p006 僅對頁末，p005 未對照影像） |
| Q7   | `jacar/C11112073500.txt:128`                               | “側高地ハ敵ノ奪取スル所トナリ師團ハ東西約一粁南北”                     | 10/12 被壓縮（已對照影像 p006；上行 :127 “ノ如ク進展セス十二日ニ於テハ田歩蘇(?)（萬家岑西側谷地）西”）               |
| Q8   | `jacar/C11112073500.txt:136`                               | “ニナリテ十月七日ヨリ十七日ニ至ル十一日間連日ノ惡天候ヲ”               | 海軍航空 10/7–17                                                                                                     |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2163` | “by a superior eneli\.V force ~ the vicinity of Leimingkuliu and suf-” | JM：被圍於 Leimingkuliu（行 :2162 “the 106th Division. After 6 October the division was surrounded”）                |
| Q10  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2164` | “fered heavy casualties. Provisions and ammunition grew scarcer”       | JM：傷亡與糧彈（日方說法，未給數字）                                                                                 |
| Q11  | `jacar/C11112073500.txt:170`                               | “當面ノ敵ヲ背後ヨリ攻擊セシム（呂集作命第九十四號）”                   | 10/8 反轉命令（行 :167–169）                                                                                         |
| Q12  | `jacar/C11112073500.txt:207`                               | “部ノ集結ヲ終リ十七日午後飛行隊協力ノ下ニ”                             | 10/17                                                                                                                |
| Q13  | `jacar/C11112073500.txt:209`                               | “破ト相俟ッテ之ト連絡ス”                                               | 與 106D 連絡                                                                                                         |
| Q14  | `jacar/C11112057800.txt:92`                                | “突破シ十月十七日兩者ノ連絡成ル”                                       | 10/17 連絡成                                                                                                         |
| Q15  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2189` | “of Chutouchang and establish.ed contact with the 106th l)ivision oa”  | JM：連絡（行 :2190 “the 17th. The 106th Diyision then assembled in the vi~inity Q~”）                                |
| Q16  | `china-handbook-1943/part3.txt:1055`                       | “Wankuling. On October 10, as Many as”                                 | 中方：萬家嶺 10/10（上行 :1054 “scene and had the enemy surrounded at”）                                             |
| Q17  | `china-handbook-1943/part3.txt:1057`                       | “wiped out, Besides the lalled, large”                                 | 中方宣稱（:1056 “four regiments of the invaders were”）                                                              |

**各來源說法不同之處**

- 報告 EW2-10「與候選說法不同的地方」（原文）：(1) 「第 101 師團解圍」不成立：呂集團與 JM-179 都是第 27 師團的一部（佐枝支隊、歩兵 3 大隊）＋第 17 師團鈴木支隊；101D 在隘口街、德安川方向正面攻擊（C11112057800:93–94）。(2) 日方不用「萬家嶺」稱呼，只出現「萬家岑」（德安西方 18 粁），與 JM「Leimingkuliu」（雷鳴鼓劉）並列。(3) 日期：中方 10/10 殲滅四個聯隊；日方 10/6 起被圍，10/12 最窄，10/17 連絡；兩邊日期不同，不選邊，建議資料用「9/25–10/17 日方被圍、解圍」，中方「大捷」另註「中方宣稱」。(4) 日方沒有給 106D 損失數字（JM「heavy casualties」、呂集團「戰況逼迫」）→ 查不到。
- 報告 EW2-10「建議寫進資料的內容」（原文）：日期 1938-10-10（中方宣稱日）／10-06～10-17（日方被圍至連絡）；地點 萬家嶺（德安縣西北，座標未取得）；標題「第 106 師團於萬家嶺被圍」；說明：106D 9/25 起自馬回嶺迂回，10/6 起被圍，10 月上旬末解圍；中方稱殲敵至多四個聯隊（中方宣稱）；等級 A（過程）／B（中方數字僅 China Handbook）。未確認：「雷鳴鼓劉」確切位置、薛岳部番號（來源未點名）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 日方記載：第 106 師團 9 月 25 日午後起迂迴，放棄了補給；專論說 10 月 6 日以後被優勢的敵軍包圍；第 11 軍的戰鬥詳報記 12 日被壓縮在東西約 1 公里、南北約 3 公里的圈內。10 月 8 日軍令第 27 師團一部反轉、從背後攻擊，17 日鈴木支隊與師團連絡。中方手冊說 10 月 10 日有多達四個聯隊的日軍在 Wankuling 被消滅。

- 說明（`certaintyNote`，原文照錄）：

> 日方文件不用「萬家嶺」，寫「萬家岑」「面前山」，戰後日本軍官替美軍寫的專論作 Leimingkuliu。解圍的是第 27 師團的佐枝支隊與第 17 師團的鈴木支隊。日方沒有給損失數字，讀過的來源裡中方的說法只有手冊一份。地圖上的點取德安正西 18 公里（詳報寫面前山、萬家岑在德安西方十八公里），是推算的約略位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】摘要「10 月 8 日第 27 師團一部反轉背擊」：`jacar/C11112073500.txt:166-170` 的 8 日是下令（呂集作命第九十四號），連絡是 17 日（`jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2188-2190`）。（處理：摘要改為「10 月 8 日軍令第 27 師團一部反轉」；主持人對原文複驗。）
- 【已處理】【低】「10 月 6 日起被圍」是 JM-179:2162-2163 的說法；詳報 `jacar/C11112073500.txt:117-121` 寫 6 日放棄面前山、萬家岑，7 日起受攻擊，沒有說被圍。（處理：已標明「專論說 10 月 6 日以後被優勢的敵軍包圍」（對上 JM-179:2162-2163）；接著的 12 日圈內寫法出自詳報，複查時發現仍歸在「專論說」之下（N-1），已拆開改成「第 11 軍的戰鬥詳報記 12 日…」。）
- 【已處理】【低】說明的「萬家嶺取德安縣河東鄉上畈村」出處是地名文件（依中文維基百科），不在 EW2 報告；報告對萬家嶺寫「座標未取得」。（處理：座標改取德安正西 18 公里，說明改寫為依詳報「德安西方十八粁」（`jacar/C11112073500.txt:118-119`），不再用上畈村那句。）
- 【新發現，已處理】【低】改前的摘要「專論說 10 月 6 日以後被優勢的敵軍包圍，12 日被壓縮在東西約 1 公里、南北約 3 公里的圈內」：前半對上 JM-179:2162-2163，後半的 12 日圈內出自詳報 `jacar/C11112073500.txt:126-129`，JM-179:2162 附近沒有；主持人看過這兩處原文後拆開，後半改成「第 11 軍的戰鬥詳報記 12 日…」，導覽的同一句也跟著改。

**查不到的事**

- EW2-10：未確認：「雷鳴鼓劉」確切位置、薛岳部番號（來源未點名）。

### 30. `ruoxi`（10/5）第 27 師團占領箬溪

**資料寫了什麼**

- 日期：10 月 5 日（`startDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`。
- 地點：沒有標地點。

**依據**

對應的報告條目：EW2-09。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-09 第 27 師團自瑞昌西南進，10/5 佔箬溪

報告的結論摘要（原文）：

> 採用日期：9/12–13 夜行軍集結瑞昌，9/16 攻擊開始，10/5 03:00 佔箬溪；等級：A / C；與候選說法的差異：C11112057800 寫「九月十六日…攻略シテ箬溪ニ進出」與 10/5 不同 → C，採 10/5

**來源說法**

> - 9/11 軍命令（呂集作命第五十七號）：第 27 師團 9/12–13 自九江出發，向瑞昌，經瑞昌—箬溪道到天橋河、箬溪〔Q1〕。師團 9/12 夜起夜行軍，9/16 早晨攻擊，突破大岑山、臥龍池敵陣〔Q2〕，9/29 到天橋河〔Q3〕。10/1–2 到羅盤山，10/5 03:00 乘月明占據箬溪，截斷永修—通山道〔Q4〕〔Q5〕。
> - 陸軍省版：吉田部隊 10/5 拂曉突入並占領箬溪〔Q6〕；JM-179：27D（附佐枝支隊）10/5 占領 Jochi（箬溪）〔Q7〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                 | 說明                                                                                                              |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073400.txt:694`                               | “ヲ命ス（呂集作命第五十七號）”                                                       | 9/11 命令（上行 :691 “二十七師團ニ對シ十二（三）日頃九江附近ヲ出發瑞昌附”，轉錄者註「十二（三）」）（未對照影像） |
| Q2   | `jacar/C11112073400.txt:697`                               | “十六日早朝ヨリ攻擊ヲ開始シ同日大岑山（瑞昌西”                                       | 9/16 開始（未對照影像）                                                                                           |
| Q3   | `jacar/C11112073400.txt:705`                               | “ヲ續行シ二十九日天橋河附近ニ達ス”                                                   | 9/29 到天橋河                                                                                                     |
| Q4   | `jacar/C11112073400.txt:725`                               | “溪西北方八粁）及東北地區ニ進出シ五日〇三〇〇月”                                     | 10/5 03:00（已對照影像 p064）                                                                                     |
| Q5   | `jacar/C11112073400.txt:726`                               | “明ニ乘シ當初ノ前進目標タル若溪附近ノ要地ヲ制”                                       | 占據箬溪（已對照影像 p064）                                                                                       |
| Q6   | `jacar/C11110671800.txt:210`                               | “及其の西南方富水右岸の線に進出するに至り又吉田部隊は五日未明修水北岸の箬溪に突入し” | 陸軍省版 10/5（未對照影像）                                                                                       |
| Q7   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2084` | “was attached after 25 September) occupied Jochi on 5 October.”                      | JM：10/5                                                                                                          |
| Q8   | `jacar/C11112057800.txt:76`                                | “第二十七師團ハ九月十六日山嶽內縱深陣地ヲ攻”                                         | 軍概要寫 9/16「攻略シテ箬溪ニ進出」（C，下行 :77 “略シテ箬溪ニ進出シ新ニ指揮下ニ入レル第百一師團”）               |

**各來源說法不同之處**

- 報告 EW2-09「與候選說法不同的地方」（原文）：C11112057800 把 9/16 與箬溪連寫，與 10/5 不同 → C，建議採 10/5（三件一致，且 9/16 是攻擊開始日）。表記：箬溪＝「若溪」（呂集團寫若溪，C11112057800 寫箬溪）。
- 報告 EW2-09「建議寫進資料的內容」（原文）：日期 1938-10-05；地點 箬溪（今武寧縣箬溪鎮，座標未取得）；標題「第 27 師團佔箬溪」；說明：9/16 自瑞昌西南攻擊，10/5 清晨占據箬溪、截斷永修—通山道；等級 A。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 27 師團 9 月 12 日夜起夜行軍，16 日早晨攻擊，29 日到天橋河，10 月 5 日 3 時乘月明占有箬溪附近的要地。陸軍省的概要記 10 月 5 日未明突入箬溪；戰後日本軍官替美軍寫的專論記第 27 師團 10 月 5 日占領箬溪。

- 說明（`certaintyNote`，原文照錄）：

> 軍的概要把 9 月 16 日與「進出箬溪」寫在同一句，與 10 月 5 日不同，這裡採三份一致的 10 月 5 日。「箬溪」詳報寫作「若溪」。箬溪的位置沒有查到，地圖上沒有標。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】資料把詳報寫成「占據箬溪」；`jacar/C11112073400.txt:725-727` 原文是「若溪附近ノ要地ヲ制有」，「突入占領箬溪」是陸軍省的寫法（`jacar/C11110671800.txt:210`）。（處理：摘要改為「占有箬溪附近的要地」（詳報），「突入」只留在陸軍省的概要那一句。）

**查不到的事**

- 報告在這一條沒有另列。

### 31. `xinyang`（10/6–12）柳林切斷京漢線，岡田支隊占領信陽

**資料寫了什麼**

- 日期：10 月 6 日至12 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-2nd-army-calendar`、`china-handbook-1943`。
- 地點：信陽、羅山、柳林。

**依據**

對應的報告條目：EW3-08。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-08 第 3 師團加入、柳林切斷京漢線、佔信陽（1938-10-02～12）

報告的結論摘要（原文）：

> 採用日期：信陽 10/12；柳林切斷 10/6；等級：A／C；與候選說法的差異：候選 10/10 是到信陽西南高地的日期；佔信陽的是岡田支隊（配屬第 3 師團）

**來源說法**

> - 第 3 師團 8/25 編入軍戰鬥序列〔Q0〕；9/19 軍命它推進兵力、隨時準備參加戰鬥〔Q21〕；10/2 軍決定把逐次到達光州的第 3 師團自羅山北方地區推進、迅速攻略信陽〔Q1〕〔Q2〕。師團的步兵第 68 聯隊 8 月下旬至 9 月上旬還在安慶—蕪湖間長江右岸，10/6 才回到師團，並同時把岡田支隊（10D）也配屬第 3 師團指揮〔Q5〕〔Q6〕；JM-179 同寫 Okada 支隊 10/6 配屬第 3 師團〔Q22〕。
> - 10/4 第 3 師團自羅山北方攻擊，10/9 進到信陽東北方的洋河鎮、再向京漢線以西突進〔Q3〕〔Q4〕。陸軍省版另寫石井、鈴木兩部隊 10/6 佔高店、10/9 佔九店、10/11 早晨在信陽北方約 17 公里切斷京漢線〔Q19〕。
> - 柳林：第 10 師團主力 9/30 起南下（見 EW3-07），陸軍省版寫「桑田部隊以十月六日於柳林鎮（信陽南方約二十粁）附近遮斷京漢線」〔Q12〕〔Q12b〕；行動目録（線索）第 10 師團 10/6「京漢線遮断」〔Q17〕。概要這句的日期我在影像上看是「遂ニ○日夜一部ヲ以テ柳林附近ニ於テ京漢線ヲ遮斷」，轉錄作「三十(?)日夜」，影像的兩個字更像「六日」，與 6718、行動目録一致，但這是我肉眼讀手寫體，請複查〔Q13〕〔Q14〕。
> - 10/10 是師團主力佔領信陽西南方河右岸高地（概要「〓日(十日?)」）、JM-179「10/10 到信陽西南方」、陸軍省版「十月十日…信陽西方三粁…高地を占領」〔Q15〕〔Q16〕〔Q18〕。候選的「10/10 在柳林切斷」應拆成「10/6 切斷、10/10 到信陽西南高地」。
> - 信陽：10/11 岡田支隊到信陽東郊，10/12 攻略；陸軍省版寫「十二日十二時」完全佔領；JM-179 同 10/12〔Q7〕〔Q8〕〔Q9〕。非日方：年鑑寫 10/12「by a ruse」佔領；China Handbook 寫信陽 10/12 撤出〔Q10〕〔Q11〕。附圖讀圖 3D・10D 12/10（B，「12」字有點模糊）〔Q23〕。
> - 戰果（日方）：信陽攻略戰遺棄死體約 13,000、俘虜約 440，我方戰死約 550、負傷 1,560（見 EW3-12）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                          | 說明                                                                                           |
| ---- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Q0   | `jacar/C11111014700-015100.txt:106`                        | 五日第三師團ヲ軍ノ戰鬪序列ニ編入セラル                                                        | 8/25 第 3 師團編入戰鬥序列（承上行「又二十」）（C11111014800 p003；已對照影像）                |
| Q1   | `jacar/C11111014700-015100.txt:266`                        | 十月二日、軍ハ遂次光州ニ到着シツツアル第三師團ヲ羅山北方地                                    | 10/2 第 3 師團逐次到光州，軍決定（C11111014900 p006；已對照影像）                              |
| Q2   | `jacar/C11111014700-015100.txt:267`                        | 區ヨリ進メ以テ當面ノ敵ヲ捕捉擊滅シテ速ニ信陽ヲ攻略スルニ決シ夫々                              | 自羅山北方進攻、速取信陽（C11111014900 p006；已對照影像）                                      |
| Q3   | `jacar/C11111014700-015100.txt:276`                        | 第三師團ハ十月四日羅山北方地區ヨリ攻擊ヲ開始シ灄河々畔ノ敵ヲ                                  | 10/4 第 3 師團開始攻擊（C11111014900 p007；已對照影像）                                        |
| Q4   | `jacar/C11111014700-015100.txt:278`                        | 方洋河鎭附近ニ進出シ爾後信陽ヨリ西北方ニ到ル敵ノ退路ヲ遮斷                                    | 10/9（上行「九日信陽東北」）進出洋河鎮（C11111014900 p007；已對照影像）                        |
| Q5   | `jacar/C11111014700-015100.txt:271`                        | ニ追及中恰モ光州附近ニ到着セルヲ以テ六日之ヲ師團ニ復スルト共ニ更ニ岡                          | 步 68 聯隊 10/6 回師團，另加岡田支隊（承下行）（C11111014900 p006；已對照影像）                |
| Q6   | `jacar/C11111014700-015100.txt:275`                        | 田支隊等ヲモ第三師團ノ指揮ニ屬シテ戰局ノ促進ヲ圖ル                                            | 岡田支隊等屬第 3 師團指揮（C11111014900 p007；已對照影像）                                     |
| Q7   | `jacar/C11111014700-015100.txt:282`                        | 河シ更ニ中山鋪ヲ突破西進ヲ續ケ十一日遂ニ信陽東郊ニ達シ翌                                      | 10/11 到信陽東郊（C11111014900 p007；已對照影像）                                              |
| Q8   | `jacar/C11111014700-015100.txt:283`                        | 十二日之ヲ攻略ス斯クテ第三、第十師團ハ夫々信陽南北地區ノ殘敵ヲ                                | 10/12 攻略信陽（C11111014900 p007；已對照影像）                                                |
| Q9   | `jacar/C11110671800.txt:135`                               | に至り十二日十二時信陽は遂に我が西大條部隊等の完全に占領するところとなつた                    | 陸軍省版：10/12 12 時完全佔領信陽（C11110671800 p007；已對照影像）                             |
| Q10  | `china-year-book-1939/China_Year_Book_1939.txt:75187`      | by a ruse on October 12. This constituted                                                     | 年鑑：信陽 10/12 被佔（by a ruse）                                                             |
| Q11  | `china-handbook-1943/part3.txt:1173`                       | was evacuated on October 12. The                                                              | China Handbook：信陽 10/12 撤出（中方）                                                        |
| Q12  | `jacar/C11110671800.txt:120`                               | 以て迂回隊となし羅山南方地區を信陽西南側に向ひ突進せしめ更に桑田部隊を以て十月六日            | 陸軍省版：桑田部隊 10/6（接下行柳林鎮）（C11110671800 p006；已對照影像）                       |
| Q12b | `jacar/C11110671800.txt:121`                               | 柳林鎭(信陽南方約二十粁)附近に於て京漢線を遮斷せしめた                                        | 柳林鎮（信陽南約 20 公里）切斷京漢線（C11110671800 p006；已對照影像）                          |
| Q13  | `jacar/C11111014700-015100.txt:251`                        | ノ敵ヲ擊破シテ一意信陽南方地區ニ向ヒ突進シ遂ニ三十(?)日夜一部ヲ以テ柳                         | 概要：某日夜一部在柳林（轉錄「三十(?)日」，影像疑為「六日」）（C11111014900 p005；已對照影像） |
| Q14  | `jacar/C11111014700-015100.txt:252`                        | 林附近ニ於テ京漢線ヲ遮斷シ主力亦果敢ナル前進ヲ繼續シテ京漢線                                  | 於柳林附近遮斷京漢線（承上行）（C11111014900 p005；已對照影像）                                |
| Q15  | `jacar/C11111014700-015100.txt:253`                        | 以西地區ニ進出〓日(十日?)遂ニ信陽西南方〓河右岸高地ヲ占領ス                                   | 主力出京漢線以西，「十日?」佔信陽西南方河右岸高地（C11111014900 p005；已對照影像）             |
| Q16  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1805` | west of hsinyang on 10 October.                                                               | JM-179：10/10 到信陽西南方（上行 `it cut the Peiping - Hankou railw…` 含切斷鐵路，日期未寫）   |
| Q17  | `jacar/C11111015200.txt:66`                                | 第十師團｜10/6｜京漢線遮断                                                                    | 行動目録（線索）：10/6 京漢線遮斷（C11111015200 p003；未對照影像）                             |
| Q18  | `jacar/C11110671800.txt:126`                               | 漢線東方に進出し次で十月十日早くも信陽西方三粁七二二〓五高地を占領するに至つた。又            | 陸軍省版：10/10 佔信陽西方 3 公里高地（上行：十月七日頃京）（C11110671800 p006；已對照影像）   |
| Q19  | `jacar/C11110671800.txt:133`                               | 陽北方約十七粁附近に於て京漢線を遮斷した後西南方に進擊した                                    | 石井、鈴木部隊 10/11 早晨（上行）在信陽北約 17 公里切斷京漢線（C11110671800 p007；已對照影像） |
| Q21  | `jacar/C11111014700-015100.txt:219`                        | 師團ニ對シ適時進發スヘキヲ又第三師團ニハ其兵力ヲ推進シテ隨時                                  | 9/19（承上文）軍令第 3 師團推進兵力、隨時參加（C11111014900 p002；已對照影像）                 |
| Q22  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1818` | and occupied Hainyang on the 12th.                                                            | JM-179：Okada 支隊 10/12 佔 Hsinyang（OCR 作 Hainyang）                                        |
| Q23  | `jacar/C11111015300-016000-maps.txt:62`                    | 讀圖｜3D・10D｜12/10｜信陽（圖上「信陽」）｜左上，二重橢圓｜勉強（「12/10」の「12」がかすれ） | 附圖讀圖：12/10 信陽（B）（C11111015300 p004；已對照影像）                                     |

**各來源說法不同之處**

- 報告 EW3-08「與候選說法不同的地方」（原文）：（1）柳林切斷：候選 10/10；來源為 10/6（陸軍省版、行動目録；概要影像疑同），10/10 是到達信陽西南方高地的日期 → C，建議 10/6，並在說明裡寫 10/10 到達西南高地。（2）佔信陽的主力是岡田支隊（10D，10/6 起配屬第 3 師團）而不是第 3 師團本身；第 3 師團走北側（洋河鎮、京漢線以西）。（3）第 3 師團並非 10/2 才「加入」：8/25 已編入，10/2 是軍決定自羅山北方進攻、10/4 起攻擊。
- 報告 EW3-08「建議寫進資料的內容」（原文）：（a）日期 1938-10-12，地點 信陽，「岡田支隊（第 10 師團，配屬第 3 師團）佔信陽」，等級 A（日方三種＋年鑑＋China Handbook 同日）；（b）日期 1938-10-06，地點 柳林（信陽南約 20 公里），「第 10 師團一部遮斷京漢線」，等級 C；未確認：概要影像的日期字。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，10 月 2 日軍決定自羅山北方推進第 3 師團、速取信陽；6 日岡田支隊配屬第 3 師團，11 日到信陽東郊，12 日攻略信陽；陸軍省記 12 日 12 時完全占領。陸軍省又記桑田部隊 10 月 6 日在柳林鎮（信陽南約 20 公里）附近遮斷京漢線。中方手冊說信陽 10 月 12 日撤出。

- 說明（`certaintyNote`，原文照錄）：

> 柳林的日期：陸軍省與行動目錄寫 6 日，概要那一行日期字跡不清；10 月 10 日是主力到信陽西南高地的日子。占信陽的主要是岡田支隊。柳林取京漢線上柳林站一帶，在信陽南方約 20 公里，是約略位置。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【未採用】【低，不確定】摘要的桑田部隊 10/6 在柳林鎮遮斷京漢線與陸軍省 `jacar/C11110671800.txt:120-121` 相符；同一份 :241-245 後段另寫「西大條部隊は十六日柳林鎭附近に達し」，與 10/6 有張力，也可能是不同批次，報告沒提。（處理：不確定項，資料與陸軍省 :120-121 相符，不改；列備查。）

**查不到的事**

- EW3-08：未確認：概要影像的日期字。

### 32. `qichun`（10/8）志摩支隊占領蘄春

**資料寫了什麼**

- 日期：10 月 8 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`china-year-book-1939`。
- 地點：蘄春（蘄州）。

**依據**

對應的報告條目：EW2-11。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-11 蘄春（10/8）與第 6 師團追擊浠水（10/17 起）

報告的結論摘要（原文）：

> 採用日期：志摩支隊（第 116 師團）10/8 佔蘄春；第 6 師團 10/17 起追擊、10/20 浠水線；等級：A；與候選說法的差異：蘄春不是第 6 師團佔的；10/14 命令、10/17 追擊、10/20 到浠水（候選「浠水」成立）

**來源說法**

> - 志摩支隊（第 116 師團）10/8 清晨進入蘄春〔Q1〕；陸軍省版：志摩部隊 10/8 一部占蘄春、主力 10/9 入城〔Q2〕；JM-179：Shima Detachment 10/8 佔 Chichun〔Q3〕；Year Book：「Kichun fell on October 8」〔Q4〕。
> - 10/14 軍令 6D 向浠水線前進〔Q5〕；6D 10/17 察知敵退，自廣濟追擊，10/20 到浠水線〔Q6〕〔Q7〕；C11112057800：10/17 追擊〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                     | 說明                                                                                    |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:257`                               | “前進ヲ開始シ八日早朝蘄春ニ進入シ爾後同地”                               | 志摩支隊 10/8（行 :255 “又曩ニ田家鎮附近ニ在リシ志摩支隊ハ適切ナル”；未對照影像）       |
| Q2   | `jacar/C11110671800.txt:165`                               | “志摩部隊は十月八日一部を以て蘄春を占領し部隊主力は翌九日同地に入城した” | 陸軍省版                                                                                |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2024` | “'fienchiachen Fortress after 3 October, captured Chichun on 8 October.” | JM                                                                                      |
| Q4   | `china-year-book-1939/China_Year_Book_1939.txt:75195`      | “the final drive up the river. Kichun fell on”                           | 年鑑：10/8（下行 :75196 “October 8. Pian:”）                                            |
| Q5   | `jacar/C11112073500.txt:313`                               | “十月十四日第六師團ニ對シ成ルヘク速ニ行動ヲ”                             | 10/14 命令（已對照影像 p025，可見「十月十四日第六師團ニ對シ成ルヘク速ニ行動ヲ開始シ」） |
| Q6   | `jacar/C11112073500.txt:317`                               | “斯クテ師團ハ十七日敵兵退却ノ狀ヲ察知シ機ニ”                             | 10/17 追擊（已對照影像 p025）                                                           |
| Q7   | `jacar/C11112073500.txt:318`                               | “投シテ廣濟附近ヨリ追擊ヲ開始シ二十日浠”                                 | 10/20 浠水（已對照影像 p025；下行 :319 不在本表，見檔）                                 |
| Q8   | `jacar/C11112057800.txt:104`                               | “月十七日直ニ追擊ニ移リ所在ニ敵退却縱隊ヲ潰”                             | 軍概要 10/17                                                                            |

**各來源說法不同之處**

- 報告 EW2-11「與候選說法不同的地方」（原文）：蘄春不是第 6 師團，是第 116 師團志摩支隊；候選的「10/17 追擊」成立（A）。蘄春「縣城」：Wikidata 只取得今蘄春縣中心 (30.237,115.433)，非 1938 縣城，不採為精確位置。
- 報告 EW2-11「建議寫進資料的內容」（原文）：事件一：1938-10-08 蘄春（志摩支隊，A）；事件二：1938-10-17 第 6 師團自廣濟起追擊，10/20 達浠水線（A）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，志摩支隊 10 月 8 日清晨進入蘄春；陸軍省的概要記，一部 8 日占領蘄春，主力 9 日入城；戰後日本軍官替美軍寫的專論與《中國年鑑》也記 10 月 8 日。

- 說明（`certaintyNote`，原文照錄）：

> 座標取蘄州鎮，1938 年的蘄春縣城在這裡（依地名查證文件）；是近似位置。占領的是志摩支隊，不是第 6 師團。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】說明「蘄州鎮是 1938 年的蘄春縣城，日方文件的蘄春指這座城」出處是地名文件（依中文維基百科），不在 EW2 報告；「日方文件指這座城」沒有日方原文證據。（處理：說明改為「蘄州鎮…（依地名查證文件）」，刪掉「日方文件指這座城」。）

**查不到的事**

- 報告在這一條沒有另列。

### 33. `canton`（10/12–21）日軍在大亞灣登陸，廣州失守

**資料寫了什麼**

- 日期：10 月 12 日至21 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jm-179`、`jm-70`、`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`chiang-message-1938-10-31`。
- 地點：漢口。

**依據**

對應的報告條目：EW4-01。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-01 廣州登陸與對武漢的影響（10/12 大亞灣登陸；10/21 廣州）

報告的結論摘要（原文）：

> **EW4-01**：10/12 登陸大亞灣（Bias Bay）；10/21 佔廣州｜等級：A（日期）；廣州陷落日 C：第二軍文件寫 10/20、JM-179 寫 10/21，建議採 10/21｜候選「10/21 廣州」成立；蔣文告與陸軍省都把廣東攻略當成對武漢前線的打擊

**來源說法**

> - 日方戰後記述：第 21 軍 10/12 在大亞灣登陸，10 月 21 日佔廣州 〔Q3〕；JM-70 同寫 10/12 登陸 〔Q2〕、「On 21 Octo-」（行尾斷字，下一行為 ber）〔Q4〕。
> - 第二軍司令部文件寫「二十日早クモ廣東陷リ」（即 10/20），並說廣東失守使「武漢周邊ノ敵ノ戰意全ク喪失」 〔Q7〕。與 JM-179 差一天，列 C；FRUS 廣州領事 10/22 的電報說前一夜與當日有人趁亂搶劫，日軍軍官 10/22 14 時已到沙面橋 〔Q1〕 〔Q6〕，兩者都不與 10/21 衝突。
> - 年鑑（B）：10/12 拂曉日軍在大亞灣登陸 〔Q5〕。
> - 陸軍省（公表文書）把廣東攻略定性為對武漢前線敵軍的精神打擊 〔Q8〕。
> - 蔣中正文告：敵人「發動華南之侵略，於是粵海告警，羊城遭燹」，並說抗戰地區因此擴及全國 〔Q10〕 〔Q9〕（中方一手說法，說的是戰略影響，不是武漢守軍士氣）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                      | 說明                                                                                            |
| ---- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Q1   | `frus/frus1938v03.txt:2745`                                | 「American observers report looting by Chinese in Canton last night and today.」          | 廣州 10/21–22 夜的混亂（10/22 發報，內容指前夜與當日）                                          |
| Q2   | `jm/JM-70.txt:1624`                                        | 「ing near Bias Bay on 12 October.」                                                      | JM-70：10/12 在大亞灣登陸                                                                       |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1444` | 「Bias Bay on 12 October 1938 and captured Ca.11ton on 21 October.」                      | JM-179：10/12 登陸、10/21 佔廣州（日方戰後記述，OCR 把 Canton 錯成 Ca.11ton）                   |
| Q4   | `jm/JM-70.txt:1630`                                        | 「advanced along the Huiyang-Tsengcheng-Canton road. On 21 Octo-」                        | JM-70：10/21 廣州（行尾斷字）                                                                   |
| Q5   | `china-year-book-1939/China_Year_Book_1939.txt:75305`      | 「At dawn on October 12 Japanese forces,」                                                | 年鑑：10/12 拂曉登陸（B）                                                                       |
| Q6   | `frus/frus1938v03.txt:2762`                                | 「Japanese officers saluted and shook hands with the British Concession Chief of Police」 | 日軍 10/22 14:00 已在沙面橋（發報 10/22，事發同日）                                             |
| Q7   | `jacar/C11111014700-015100.txt:409`                        | 「二十日早クモ廣東陷リ茲ニ武漢周邊ノ敵」                                                  | 第二軍文件：廣東 10/20 陷落，使武漢周邊敵軍失去戰意（日方說法）（已對照影像 C11111015000 p002） |
| Q8   | `jacar/C11110671800.txt:328`                               | 「南支上陸部隊の廣東攻略が武漢前線の敵に與へた精神的打擊」                                | 陸軍省：廣東攻略對武漢前線敵軍的精神打擊（已對照影像 C11110671800 p018）                        |
| Q9   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:5`           | 「於是粵海告警，羊城遭燹」                                                                | 蔣文告：粵海告警、羊城遭燹                                                                      |
| Q10  | `zh-wikisource/為國軍退出武漢告全國國民書.txt:5`           | 「敵人計無所施，乃不得不掩飾其失策，以發動華南之侵略」                                    | 蔣文告：敵以華南侵略掩飾失策                                                                    |

**各來源說法不同之處**

- 報告 EW4-01「與候選說法不同的地方」（原文）：候選寫「10/21 廣州」。日方兩份文件差一天（20 與 21），列 C，建議採 10/21（JM-179、JM-70，且 FRUS 10/22 已見日軍在市內）並在說明註明第二軍文件寫 10/20。
- 報告 EW4-01「建議寫進資料的內容」（原文）：日期：登陸 1938-10-12、佔廣州 1938-10-21（C，另一說 10/20）；地點：大亞灣（座標未取得）、廣州（地圖範圍外，不用）；標題：「日軍於華南登陸，廣州陷落」；說明：蔣文告把華南戰事視為戰局變化的原因之一；日方陸軍省稱此舉打擊武漢前線敵軍。等級 A（日期）。尚未確認：廣州入城的確切時刻。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰後日本軍官替美軍寫的兩份專論記，日軍 10 月 12 日在大亞灣登陸，21 日占領廣州。第 2 軍的概要寫 20 日廣東（廣州）就已陷落，並說武漢周邊之敵戰意喪失；陸軍省的概要稱此為對武漢前線之敵的精神打擊。蔣中正 10 月 31 日的文告說敵人「發動華南之侵略」。

- 說明（`certaintyNote`，原文照錄）：

> 廣州失守日兩說：21 日（兩份戰後專論）與 20 日（第 2 軍概要）；戰意喪失是日方的判斷。事情發生在廣東，不在地圖範圍內，地圖上標的是受影響的漢口。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】摘要「其中一份記 10 月 21 日占領廣州」：`jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1444` 與 `jm/JM-70.txt:1630-1631` 兩份都記 21 日，說明自己也寫「兩份」，前後不一。（處理：摘要改為兩份戰後專論都記 21 日占領廣州，說明也寫「兩份戰後專論」；主持人對 JM-179:1444 與 JM-70:1630-1631 複驗。）
- 【已處理】【低】引號「廣東已失守」不是原文：`jacar/C11111014700-015100.txt:409` 是「二十日早クモ廣東陷リ」。（處理：摘要改為「第 2 軍的概要寫 20 日廣東（廣州）就已陷落」，不再加引號。）

**查不到的事**

- EW4-01：尚未確認：廣州入城的確切時刻。

### 34. `pursuit-to-hankou`（10/17–24）第 6 師團自廣濟追擊，經浠水、新洲到黃陂

**資料寫了什麼**

- 日期：10 月 17 日至24 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`china-year-book-1939`、`china-handbook-1943`。
- 地點：浠水（蘄水）、竹瓦店、新洲、黃陂（黃坡）。

**依據**

對應的報告條目：EW2-11、EW4-02。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-11 蘄春（10/8）與第 6 師團追擊浠水（10/17 起）

報告的結論摘要（原文）：

> 採用日期：志摩支隊（第 116 師團）10/8 佔蘄春；第 6 師團 10/17 起追擊、10/20 浠水線；等級：A；與候選說法的差異：蘄春不是第 6 師團佔的；10/14 命令、10/17 追擊、10/20 到浠水（候選「浠水」成立）

**來源說法**

> - 志摩支隊（第 116 師團）10/8 清晨進入蘄春〔Q1〕；陸軍省版：志摩部隊 10/8 一部占蘄春、主力 10/9 入城〔Q2〕；JM-179：Shima Detachment 10/8 佔 Chichun〔Q3〕；Year Book：「Kichun fell on October 8」〔Q4〕。
> - 10/14 軍令 6D 向浠水線前進〔Q5〕；6D 10/17 察知敵退，自廣濟追擊，10/20 到浠水線〔Q6〕〔Q7〕；C11112057800：10/17 追擊〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                     | 說明                                                                                    |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:257`                               | “前進ヲ開始シ八日早朝蘄春ニ進入シ爾後同地”                               | 志摩支隊 10/8（行 :255 “又曩ニ田家鎮附近ニ在リシ志摩支隊ハ適切ナル”；未對照影像）       |
| Q2   | `jacar/C11110671800.txt:165`                               | “志摩部隊は十月八日一部を以て蘄春を占領し部隊主力は翌九日同地に入城した” | 陸軍省版                                                                                |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2024` | “'fienchiachen Fortress after 3 October, captured Chichun on 8 October.” | JM                                                                                      |
| Q4   | `china-year-book-1939/China_Year_Book_1939.txt:75195`      | “the final drive up the river. Kichun fell on”                           | 年鑑：10/8（下行 :75196 “October 8. Pian:”）                                            |
| Q5   | `jacar/C11112073500.txt:313`                               | “十月十四日第六師團ニ對シ成ルヘク速ニ行動ヲ”                             | 10/14 命令（已對照影像 p025，可見「十月十四日第六師團ニ對シ成ルヘク速ニ行動ヲ開始シ」） |
| Q6   | `jacar/C11112073500.txt:317`                               | “斯クテ師團ハ十七日敵兵退却ノ狀ヲ察知シ機ニ”                             | 10/17 追擊（已對照影像 p025）                                                           |
| Q7   | `jacar/C11112073500.txt:318`                               | “投シテ廣濟附近ヨリ追擊ヲ開始シ二十日浠”                                 | 10/20 浠水（已對照影像 p025；下行 :319 不在本表，見檔）                                 |
| Q8   | `jacar/C11112057800.txt:104`                               | “月十七日直ニ追擊ニ移リ所在ニ敵退却縱隊ヲ潰”                             | 軍概要 10/17                                                                            |

#### 報告 EW4-02 第 6 師團追擊（10/17–10/25）：竹瓦店、新店、新洲、黃陂的時刻

報告的結論摘要（原文）：

> **EW4-02**：10/17 第 6 師團開始追擊；先遣隊 10/21 竹瓦店、10/22 新店、10/23 新洲、10/24 黃坡、10/25 09:00 橫店｜等級：A；浠水線 10/20 對蘄水 10/21、黃坡 10/24（日）對 10/25（Handbook）為 C（小）｜時刻表只屬於「先遣隊」（佐野部隊），不是整個師團

**來源說法**

> - 呂集團戰鬥詳報：第 6 師團 10/17 察知敵退，從廣濟附近開始追擊，10/20 到浠水線 〔Q1〕 〔Q2〕。
> - 先遣隊是佐野部隊（歩兵二大隊、戰車、輕裝甲車各一中隊等），沿蘄水—上巴河—山林街—黃坡道前進；「特ニ其先」遣隊 〔Q3〕 的時刻是：10/21 17:00 竹瓦店、10/22 16:00 新店 〔Q4〕，10/23 18:00 新洲、10/24 16:45 黃坡 〔Q5〕，10/25 09:00 橫店 〔Q6〕（先遣隊，不是師團主力；「橫」字影像為舊字形，轉錄作「橫」）。
> - 陸軍省公表文書：10/21 蘄水、10/23 舊街與新洲、10/24 黃坡 〔Q7〕（與呂集團只差蘄水 10/21 對浠水線 10/20，未寫部隊番號）。
> - 11 軍概要：10/17 第 6 師團直接追擊、突進黃坡 〔Q10〕，10/25 進漢口東北角 〔Q11〕。JM-179：10/17 起追擊 〔Q8〕，10/25 局部佔漢口 〔Q9〕。
> - 非日方：年鑑（OCR 破碎，B）寫 Kishui 10/20 陷落 〔Q12〕，Hwangpei 隔日（年鑑上文為 22 日）陷落 〔Q13〕，即 10/23；China Handbook 寫 10/25 敵到 Hwangpei 〔Q14〕（該句上一行是 "Of the fort. On October 25, the enemy"）。黃陂：日方 10/24，年鑑 10/23，Handbook 10/25，三說不同，列 C（小）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                | 說明                                                                                                       |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:317`                               | 「斯クテ師團ハ十七日敵兵退却ノ狀ヲ察知シ機ニ」                      | 10/17 察知敵退（已對照影像 C11112073500 p025）                                                             |
| Q2   | `jacar/C11112073500.txt:318`                               | 「投シテ廣濟附近ヨリ追擊ヲ開始シ二十日浠」                          | 10/17 起從廣濟追擊，10/20 達浠水（接下行「水ノ線ニ達ス」）（已對照影像 C11112073500 p025）                 |
| Q3   | `jacar/C11112073500.txt:431`                               | 「之ニ續行シテ敵ニ抵抗ノ餘裕ヲ與フルコトナク特ニ其先」              | 先遣隊的前行（「特ニ其先」）（已對照影像 C11112073500 p036）                                               |
| Q4   | `jacar/C11112073500.txt:435`                               | 「遣隊ハ二十一日一七〇〇竹瓦店、二十二日一六〇〇新店、」            | 先遣隊：10/21 17:00 竹瓦店、10/22 16:00 新店（行首「遣隊」接上頁「其先」）（已對照影像 C11112073500 p037） |
| Q5   | `jacar/C11112073500.txt:436`                               | 「二十三日一八〇〇新洲、二十四日一六四五黃坡、二十」                | 先遣隊：10/23 18:00 新洲、10/24 16:45 黃坡（已對照影像 C11112073500 p037）                                 |
| Q6   | `jacar/C11112073500.txt:437`                               | 「五日〇九〇〇橫店ト漢口ニ近迫スルニ從ニ(?)逐次加」                 | 先遣隊：10/25 09:00 橫店（已對照影像 C11112073500 p037）                                                   |
| Q7   | `jacar/C11110671800.txt:272`                               | 「一日蘄水を二十三日舊街及新洲を又二十四日黄坡を夫々占領し」        | 陸軍省：10/21 蘄水、10/23 舊街與新洲、10/24 黃坡（已對照影像 C11110671800 p015）                           |
| Q8   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2044` | 「In accordance with the Ar:r.y's order, from 17 October, the 6th」 | JM-179：10/17 起追擊（OCR）                                                                                |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2049` | 「partially occupied Hankou on the 25th」                           | JM-179：10/25 局部佔領漢口                                                                                 |
| Q10  | `jacar/C11112057800.txt:104`                               | 「月十七日直ニ追擊ニ移リ所在ニ敵退却縱隊ヲ潰」                      | 11 軍概要：10/17 追擊（行首「月十七日」）（已對照影像 C11112057800 p007）                                  |
| Q11  | `jacar/C11112057800.txt:105`                               | 「滅蹂躙シツツ黄坡ニ突進シ二十五日漢口東北角ニ」                    | 11 軍概要：突進黃坡、10/25 漢口東北角（已對照影像 C11112057800 p007）                                      |
| Q12  | `china-year-book-1939/China_Year_Book_1939.txt:75207`      | 「Kishui fell on October 20」                                       | 年鑑：Kishui 10/20（B）                                                                                    |
| Q13  | `china-year-book-1939/China_Year_Book_1939.txt:75215`      | 「day Hwangpei fell」                                               | 年鑑：Hwangpei 陷落（B，OCR）                                                                              |
| Q14  | `china-handbook-1943/part3.txt:1125`                       | 「Hwangpei, northeast of Hankow」                                   | Handbook：敵 10/25 到 Hwangpei（中方戰時說法）                                                             |

**各來源說法不同之處**

- 報告 EW2-11「與候選說法不同的地方」（原文）：蘄春不是第 6 師團，是第 116 師團志摩支隊；候選的「10/17 追擊」成立（A）。蘄春「縣城」：Wikidata 只取得今蘄春縣中心 (30.237,115.433)，非 1938 縣城，不採為精確位置。
- 報告 EW2-11「建議寫進資料的內容」（原文）：事件一：1938-10-08 蘄春（志摩支隊，A）；事件二：1938-10-17 第 6 師團自廣濟起追擊，10/20 達浠水線（A）。
- 報告 EW4-02「與候選說法不同的地方」（原文）：候選把時刻當成師團行動；實際是先遣隊（佐野部隊）的到達時刻。黃陂（黃坡）日期三說：日方 10/24、年鑑 10/23、Handbook 10/25，建議用日方 10/24（一手、有時刻）並註明他說。
- 報告 EW4-02「建議寫進資料的內容」（原文）：日期：10/17 追擊開始（A）；10/21 17:00 竹瓦店、10/22 16:00 新店、10/23 18:00 新洲、10/24 16:45 黃坡、10/25 09:00 橫店（皆為先遣隊，A）；標題：「第 6 師團追擊，沿黃坡道西進」。尚未確認：竹瓦店、新店在 1938 年的確切位置（座標未取得）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 6 師團 10 月 17 日察知敵退，自廣濟追擊，20 日到浠水線；先遣隊（佐野部隊）21 日 17 時到竹瓦店，23 日 18 時到新洲，24 日 16 時 45 分到黃坡，25 日 9 時到橫店。陸軍省的概要記 21 日蘄水、23 日新洲、24 日黃坡。

- 說明（`certaintyNote`，原文照錄）：

> 時刻只屬於先遣隊，不是師團主力。黃陂（黃坡）的日期有三說：24 日（日方）、23 日（年鑑）、25 日（中方手冊）。竹瓦店取今日的竹瓦鎮，是依名稱推定的約略位置；黃坡道上的新店位置不確定，地圖上沒有標。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【未採用】【低】年鑑 23 日一說：報告 EW4-02 Q13 的引文撐不住，全文 `china-year-book-1939/China_Year_Book_1939.txt:75222` 有「Hwangpei on the 23rd」直接證據；資料沒錯，報告要補。（處理：資料沒錯，問題在報告 EW4-02 Q13 的引文；資料不動，已列在「報告本身的問題」。）

**查不到的事**

- EW4-02：尚未確認：竹瓦店、新店在 1938 年的確切位置（座標未取得）。

### 35. `yangxin`（10/18）波田支隊占領陽新

**資料寫了什麼**

- 日期：10 月 18 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`。
- 地點：陽新。

**依據**

對應的報告條目：EW2-12。引文表從報告抄來，沒有改寫原文。

#### 報告 EW2-12 陽新（10/18）

報告的結論摘要（原文）：

> 採用日期：10/18；等級：A（陸軍省）／B（JM-179 OCR「lS October」）；與候選說法的差異：部隊：陸軍省寫「石本、平田」兩部隊一部；JACAR 前冊令波田支隊一部攻陽新（10/17 命令）；JM-179 寫 Hata Detachment

**來源說法**

> - 10/17 軍令：波田支隊「特ニ一部ヲ以テ陽新ヲ攻略ス」，軍砲兵隊協力〔Q1〕〔Q2〕。陸軍省版：10/17 到三溪口東北側高地線，「石本、平田」兩部隊以一部「翌十八日陽新を占領」〔Q3〕。C11112057800：波田支隊「陽新ヲ攻略」，無日期〔Q4〕。JM-179：Hata Detachment 佔 Yanghsin，日期 OCR「lS October」〔Q5〕。
> - 另有「陽新鎭」：第 27 師團宮崎支隊 10/22 前後留在陽新鎭西北側高地，10/29 由鈴木支隊接替〔Q6〕〔Q7〕——此為另一點或同點（未確認）。
> - 中方：FRUS 10/14 電報提到「drives on the Canton-Hankow line southwest of Yangsin」（指日軍攻勢方向，非陷落）〔Q8〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                                                           | 說明                                                                                |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:345`                               | “特ニ一部ヲ以テ陽新ヲ攻略ス”                                                                                                   | 命令（行 :338 “月十七日概ネ左ノ如ク部署セリ”）（未對照影像）                        |
| Q2   | `jacar/C11112073500.txt:339`                               | “(一)波田支隊ハ速ニ沿埠頭附近ニ進出シ機ヲ失セス”                                                                               | 波田支隊                                                                            |
| Q3   | `jacar/C11110671800.txt:219`                               | “翌十八日陽新を占領し又藤岡、寺垣、人見、太田等の諸隊は十七日十三時三溪口南方富水支流”                                         | 陸軍省版 10/18（已對照影像 p012）                                                   |
| Q4   | `jacar/C11112057800.txt:74`                                | “ニ續キテ陽新ヲ攻略シ十月二十日大冶鐵山鑛廠ヲ”                                                                                 | 波田支隊攻略陽新（無日期）                                                          |
| Q5   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2085` | “The Hata Detachment .occupied Yanghsin on lS October and Tayeh”                                                               | JM（OCR「lS」，疑 18）                                                              |
| Q6   | `jacar/C11112073500.txt:528`                               | “基幹）ヲ陽新鎭（西北側高地ニ殘置シ主力ハ二十二”                                                                               | 宮崎支隊（影像 p046 未對照）                                                        |
| Q7   | `jacar/C11112073500.txt:603`                               | “辛潭舖ニ達シ二十九日陽新鎭附近ニ進出宮埼”                                                                                     | 10/29 鈴木支隊（影像 p053 未對照；「宮埼」為原文異體）                              |
| Q8   | `frus/frus1938v03.txt:2664`                                | “The poor showing made at Sinyang by Hu Tsung Nan and Chinese mechanized units, together with the drives on the Canton-Hankow” | FRUS 10/14 電報（發報日 10/14 14:00 漢口，Josselyn；DOC 306；旁證，不證實陽新陷落） |

**各來源說法不同之處**

- 報告 EW2-12「與候選說法不同的地方」（原文）：部隊：陸軍省版「石本、平田」兩部隊（公開版，不能當番號）；呂集團令波田支隊；JM 寫 Hata Detachment → 資料寫「波田支隊（來源另有寫第 9 師團一部並進）」；無 A 級來源直接點名第 9 師團占陽新。日期 10/18 有陸軍省版（A）與 JM（OCR，B）。
- 報告 EW2-12「建議寫進資料的內容」（原文）：日期 1938-10-18；地點 陽新；標題「波田支隊佔陽新」；說明：10/17 命令，10/18 日方記占領陽新；等級 A；未確認：占領部隊番號（來源只寫「石本、平田部隊」），「陽新」與「陽新鎭」是否同一點。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 11 軍 10 月 17 日令波田支隊以一部攻略陽新。陸軍省的概要記，「石本、平田」兩部隊以一部「翌十八日陽新を占領」；戰後日本軍官替美軍寫的專論記波田支隊占領陽新，日期的掃描文字讀作「lS October」。

- 說明（`certaintyNote`，原文照錄）：

> 占領部隊的番號，來源只寫「石本、平田」等人名稱呼，這裡不當番號。詳報另記第 27 師團一部 10 月下旬留在「陽新鎮」附近，是否同一處沒有確認。座標是縣城興國鎮，未驗證。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- EW2-12：未確認：占領部隊番號（來源只寫「石本、平田部隊」），「陽新」與「陽新鎭」是否同一點。

### 36. `daye-echeng`（10/21–23）日軍沿江南岸進抵大冶、鄂城

**資料寫了什麼**

- 日期：10 月 21 日至23 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`。
- 地點：大冶、鄂城、葛店。

**依據**

對應的報告條目：EW4-03。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-03 大冶（10/21）、鄂城（10/22）、波田支隊到葛店（10/23）

報告的結論摘要（原文）：

> **EW4-03**：10/21 大冶；10/22 高品支隊入鄂城；10/23 夕波田支隊到鄂城｜等級：A；波田到葛店日期 C（10/23 對 10/24–25）｜波田支隊「10/23 到葛店」與同書「10/23 夕到鄂城」自相矛盾，建議採 10/24–25

**來源說法**

> - 高品支隊 10/21 朝自石灰窯出發，10/22 進入鄂城 〔Q1〕 〔Q2〕；波田支隊 10/20 夕攻略大冶鐵山鑛廠附近 〔Q2〕，10/21 在該地集結 〔Q3〕，10/23 出發、當夕到鄂城 〔Q4〕。
> - 陸軍省：波田一系諸隊 10/20 佔大冶鐵山 〔Q6〕、10/21 佔大冶縣城 〔Q7〕，10/24 華容鎮 〔Q8〕，10/25 葛家店、10/26 08:00 先頭入武昌 〔Q9〕。JM-179：波田支隊 10/21 佔大冶 〔Q12〕 〔Q13〕，10/23 到鄂城，10/25 佔葛店 〔Q14〕；高品支隊 10/22 到鄂城 〔Q10〕，在鄂城依軍令歸入波田支隊指揮 〔Q11〕。
> - 同一份呂集團文件裡另有一句：波田支隊「二十三日 葛店附近ニ達シ」 〔Q5〕，並稱 25 日突破葛店敵陣地 〔Q18〕 〔Q19〕。10/23 夕才到鄂城，同日不可能又到葛店（兩地相距甚遠，這是我依地理的判斷，未量測）；JACAR 本身有內部矛盾，列 C。陸軍省寫 10/24 華容鎮 〔Q8〕，與「10/24–25 抵葛店、10/25 突破」相容。
> - 11 軍概要：高品支隊 10/17 攻略石灰窯 〔Q15〕，波田支隊 10/24 突破葛店 〔Q16〕；年鑑（B）寫石灰窯（Shihweiyao）10/18 被佔 〔Q17〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                   | 說明                                                                                              |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:364`                               | 「右ニ基キ高品支隊ハ十月二十一日朝石灰窯ヲ發シ」                                       | 高品支隊 10/21 朝發石灰窯（已對照影像 C11112073500 p030）                                         |
| Q2   | `jacar/C11112073500.txt:365`                               | 「二十二日鄂城ニ進入シ又波田支隊ハ二十日夕大冶鐵山」                                   | 高品 10/22 進鄂城；波田 10/20 夕攻大冶鐵山鑛廠（行末）（已對照影像 C11112073500 p030）            |
| Q3   | `jacar/C11112073500.txt:366`                               | 「鑛廠附近ヲ攻略シテ二十一日同地附近ニ兵力ヲ集結」                                     | 波田 10/21 在鐵山附近集結（接上行）（已對照影像 C11112073500 p030）                               |
| Q4   | `jacar/C11112073500.txt:367`                               | 「シ二十三日鐵山附近ヲ出發シテ同日夕鄂城ニ達ス」                                       | 波田 10/23 出發、當夕到鄂城（已對照影像 C11112073500 p030）                                       |
| Q5   | `jacar/C11112073500.txt:470`                               | 「波田支隊ハ二十三日」                                                                 | 波田 10/23 到葛店附近（與 a367 矛盾）（已對照影像 C11112073500 p040）                             |
| Q6   | `jacar/C11110671800.txt:283`                               | 「二十日大冶鐵」                                                                       | 陸軍省：10/20 大冶鐵山（已對照影像 C11110671800 p016）                                            |
| Q7   | `jacar/C11110671800.txt:284`                               | 「山を二十一日大冶縣城を相次いで占領し」                                               | 陸軍省：10/21 大冶縣城（轉錄「津(?)」字影像為「漳」，本引文避開）（已對照影像 C11110671800 p016） |
| Q8   | `jacar/C11110671800.txt:285`                               | 「黄石港を占領後西進中なるに合し爾來二十四日」                                         | 陸軍省：高品部隊佔石灰窯、黃石港後，波田一系 10/24 華容鎮（已對照影像 C11110671800 p016）         |
| Q9   | `jacar/C11110671800.txt:286`                               | 「華容鎭を二十五日葛家店を相次いで屠り二十六日八時其の先頭部隊は早くも武昌に進入引續」 | 陸軍省：10/25 葛家店、10/26 08:00 先頭入武昌（已對照影像 C11110671800 p016）                      |
| Q10  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2055` | 「e on the 17th and Ocheng on the 22d.」                                               | JM-179：高品 10/22 到鄂城（石灰窯 10/17）                                                         |
| Q11  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2056` | 「the Detachment was attached to the Rata Detachment」                                 | JM-179：高品在鄂城歸波田支隊指揮                                                                  |
| Q12  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2085` | 「The Hata Detachment .occupied Yanghsin on lS October and Tayeh」                     | JM-179：波田 10/18 陽新（OCR）                                                                    |
| Q13  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2086` | 「On 23 October, it reached Ocheng」                                                   | JM-179：大冶 10/21、鄂城 10/23                                                                    |
| Q14  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2088` | 「it occupied Kotien.」                                                                | JM-179：波田 10/25 佔葛店                                                                         |
| Q15  | `jacar/C11112057800.txt:102`                               | 「高品支隊ハ十七日石灰窯ヲ攻略ス」                                                     | 11 軍概要：高品 10/17 石灰窯（已對照影像 C11112057800 p007）                                      |
| Q16  | `jacar/C11112057800.txt:113`                               | 「隊ハ十月二十四日葛店附近ノ陣地ヲ突破シ二十六」                                       | 11 軍概要：波田 10/24 突破葛店（已對照影像 C11112057800 p008）                                    |
| Q17  | `china-year-book-1939/China_Year_Book_1939.txt:75201`      | 「way to the Tayeh mines, on October 18.」                                             | 年鑑：石灰窯 10/18（B）                                                                           |
| Q18  | `jacar/C11112073500.txt:471`                               | 「地ヲ攻擊中ナル高品支隊ヲ併セ指揮シ二十五日葛」                                       | 波田 10/25 突破葛店敵陣（前半）（已對照影像 C11112073500 p040）                                   |
| Q19  | `jacar/C11112073500.txt:472`                               | 「店附近ニ於ケル敵陣地ヲ突破スルヤ三縱隊トナリ葛」                                     | 波田 10/25 突破葛店敵陣（後半，分三縱隊）（已對照影像 C11112073500 p040）                         |

**各來源說法不同之處**

- 報告 EW4-03「與候選說法不同的地方」（原文）：候選「波田支隊 10/23 到葛店」只見於呂集團戰鬥詳報 :470，同書 :367 與 JM-179 都寫 10/23 到鄂城。葛店突破日又有 10/24（11 軍概要）、10/25（呂集團、JM-179、陸軍省）兩說，列 C，建議資料採 10/25 突破、10/23 夕到鄂城，10/24 在途（華容鎮）。石灰窯 10/17（日方）對 10/18（年鑑）列 C（小），採 10/17。
- 報告 EW4-03「建議寫進資料的內容」（原文）：日期：大冶 1938-10-21（A）；鄂城 10/22 高品支隊、10/23 夕波田支隊（A）；葛店突破 10/25（C，另一說 10/24）。標題：「日軍沿江南岸進抵鄂城、葛店」。尚未確認：「石灰窯」是否即今黃石港。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，高品支隊 10 月 21 日朝自石灰窯出發，22 日進入鄂城；波田支隊 20 日夕攻略大冶鐵山鑛廠附近，23 日出發，當夕到鄂城。陸軍省的概要記 21 日占領大冶縣城；戰後日本軍官替美軍寫的專論記波田支隊 21 日占領大冶，25 日占領葛店。

- 說明（`certaintyNote`，原文照錄）：

> 詳報另有一句寫波田支隊 10 月 23 日到葛店附近，與同一份文件寫的 23 日傍晚到鄂城、25 日突破葛店矛盾；軍的概要寫 24 日突破葛店。座標是各市區點，近似。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】說明裡引號的「23 日夕到鄂城」「25 日突破葛店」是意譯：原文是「同日夕鄂城ニ達ス」（`jacar/C11112073500.txt:367`）與「二十五日…敵陣地ヲ突破スル」（:471-472）。（處理：說明的引號拿掉，改為意譯。）

**查不到的事**

- EW4-03：尚未確認：「石灰窯」是否即今黃石港。

### 37. `across-the-dabie`（10/24–27）第 16、第 13 師團越過大別山，到麻城、黃安

**資料寫了什麼**

- 日期：10 月 24 日至27 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-2nd-army-calendar`、`frus-1938-v3`。
- 地點：小界嶺、麻城、宋埠、黃安。

**依據**

對應的報告條目：EW3-09、EW3-10。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-09 第 13、第 16 師團自商城南下穿越大別山，在沙窩、新店受阻（1938-09 下旬～10-22）

報告的結論摘要（原文）：

> 採用日期：沙窩南方 9/20～22；新店 10/7～8；小界嶺 10/24；等級：A／C；與候選說法的差異：受阻處是沙窩南方、新店稜線；小界嶺是越境點；日期各有 1～2 天差異

**來源說法**

> - 命令：派遣軍 9/6 命軍「適時自光州商城線前進、一部突破大別山系」〔Q23〕；軍 9/15 命第 13、16 師團「速突破大別山系、進出武漢平地、遮斷廣濟方面敵之退路」〔Q1〕〔Q2〕；9/19 再令兩師團於 9/22 後適時離開商城附近、突破大別山，分別向白果與宋埠〔Q3〕〔Q3b〕。
> - 第 16 師團：9/20 先遣部隊到沙窩南方，敵抵抗頑強；9/25 新敵出現在沙窩北方，背後攻擊並威脅商城—沙窩補給路；9/27 師團主力自商城出擊先擊破此敵；10/6 起攻擊沙窩南方大別山陣地，遇陰雨無法砲擊、攀登；10/9 只奪岩山要點；10/15 重啟總攻擊；10/21 犀牛望月高地、10/23 打鼓寨、白雲山；10/24 在小界嶺越省境〔Q4〕〔Q5〕〔Q6〕〔Q7〕〔Q8〕〔Q9〕〔Q19〕〔Q15〕。
> - 第 13 師團：沼田支隊 9/21 到新店北方，受阻；主力 9/29 自商城南方出發，10 月初開始攻擊，10/7～8 奪取多個高地並佔新店；10/11 奪崔尖山後又停滯；10/19～21 奪獅子腦、將軍寨，10/22 起各方面突破豫鄂省境〔Q10〕〔Q11〕〔Q12〕〔Q13〕〔Q14〕。陸軍省版的日期稍有不同：10/8 新店「南方」，10/23 小界嶺越境（見下）〔Q17〕〔Q18〕。
> - 對手：日方 9/15 前判斷第五戰區左翼兵團（孫連仲）轄孫連仲、張自忠、馮治安軍等十餘師〔Q20〕。第 13 師團戰史（影像）列有于學忠麾下第 113、第 114 師與馮治安麾下第 37 師（8/29～31 在霍山、獨山鎮、桃李廟，見 EW3-02 影像）。China Handbook（中方宣稱）：孫連仲與張自忠部在潢川、商城附近激戰約一週（日軍用毒氣），中方退到大別山既設陣地，「日軍被阻一個多月」〔Q21〕〔Q21b〕〔Q21c〕。陸軍省版：「約一ケ月に互り沙窩附近に於て天險に據る頑强なる敵」〔Q16〕。
> - 日方損害（大別山突破作戰全期，第 16、第 13 師團）：敵遺棄死體約 15,000，我方戰死約 1,000、負傷約 3,400，計約 4,400（日方說法）〔Q22〕。JM-179 另寫第 13 師團在史河左岸與 9/2 夜渡河時損失慘重、瘧疾嚴重，所以 9/19 把原本只用第 13 師團的麻城方向計畫改成兩師團〔Q24〕〔Q25〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                               | 說明                                                                                                                |
| ---- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:207`                        | 城ノ線到着ノ機迫ルヤ十五日軍ハ第十三、第十六師團ヲ以テ速ニ大別                     | 9/15 軍令（C11111014800 p011；已對照影像）                                                                          |
| Q2   | `jacar/C11111014700-015100.txt:208`                        | 山系ヲ突破シ武漢平地ニ進出シテ廣濟方面ニ在ル敵ノ退路ヲ遮斷                         | 突破大別山、遮斷廣濟方面敵退路（C11111014800 p011；已對照影像）                                                     |
| Q3   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1777` | On 19 September, the 2d A~ commander ordered the 13th and                          | JM-179：9/19 軍令 13、16 師團                                                                                       |
| Q3b  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1778` | 16th Divisions to leave the vicinity of Shangcheng at an                           | 22 日後離開商城附近，突破 Tapiehshan                                                                                |
| Q4   | `jacar/C11111014700-015100.txt:342`                        | 九月二十日第十六師團先遣部隊ハ沙窩南方地區ニ進出セルモ敵                           | 16D 9/20 沙窩南方（C11111014900 p012；已對照影像）                                                                  |
| Q5   | `jacar/C11111014700-015100.txt:343`                        | ノ抵抗頑強ニシテ著シキ進展ヲ見ス然ルニ二十五日ハ來(?)新ナル敵沙                    | 抵抗頑強；9/25 新敵（轉錄「來(?)新」）（C11111014900 p012；已對照影像）                                             |
| Q6   | `jacar/C11111014700-015100.txt:347`                        | 窩北方地區ニ現出シテ先遣部隊ヲ背後ヨリ攻擊スルノミナラス補                         | 敵出現沙窩北方，背後攻擊、威脅補給（C11111014900 p013；已對照影像）                                                 |
| Q7   | `jacar/C11111014700-015100.txt:352`                        | 備シ十月六日ヨリ攻略ヲ開始セルカ恰モ天候曇天若クハ降雨相續キ爲砲                   | 10/6 起攻擊沙窩南方，天候阻礙砲擊（C11111014900 p013；已對照影像）                                                  |
| Q8   | `jacar/C11111014700-015100.txt:353`                        | 兵ノ射擊、歩兵ハ斜面攀登ヲ妨ケ九日岩山ノ要衝ヲ奪取セルノミニシテ中旬               | 10/9 僅奪岩山（C11111014900 p013；已對照影像）                                                                      |
| Q9   | `jacar/C11111014700-015100.txt:354`                        | ニ至ル師團ハ天候恢復ノ緒ニ就クト共ニ十五日ヨリ總攻擊ヲ再興シ同日                   | 10/15 重啟總攻擊（C11111014900 p013；已對照影像）                                                                   |
| Q10  | `jacar/C11111014700-015100.txt:371`                        | 九月二十一日第十三師團沼田支隊ハ新店北方地區ニ進出セルモ爾後頑強ナル               | 13D 沼田支隊 9/21 到新店北方，遇頑強抵抗（C11111014900 p015；已對照影像）                                           |
| Q11  | `jacar/C11111014700-015100.txt:372`                        | 師團主力ハ二十九日商城南方地區ヨリ進                                               | 13D 主力 9/29 自商城南方出發（C11111014900 p015；已對照影像）                                                       |
| Q12  | `jacar/C11111014700-015100.txt:374`                        | 天王山ヨリ人形山、松山高地ヲ相次イテ奪取シ更ニ進ンテ新店ヲ占領ス又                 | 10/7～8 之間佔新店（C11111014900 p015；已對照影像）                                                                 |
| Q13  | `jacar/C11111014700-015100.txt:378`                        | 將軍寨一帶ノ高地ヲ完全ニ占領シ玆ニ戰況頓ニ進ミ二十二日ヨリ各方面                   | 10/21 前後佔將軍寨，10/22 起各方面突破（C11111014900 p015；已對照影像）                                             |
| Q14  | `jacar/C11111014700-015100.txt:379`                        | 逐次豫鄂省境ヲ突破シ殘敵ヲ擊破シツツ二十八日麻城東北方地區ニ進                     | 突破豫鄂省境，10/28 到麻城東北（C11111014900 p015；已對照影像）                                                     |
| Q15  | `jacar/C11111014700-015100.txt:361`                        | 山ヲ夫々占領シ一意追擊ヲ敢行シ二十四日小界嶺ニ於テ省境ヲ越ヘ二十五日麻             | 16D 10/24 小界嶺越省境（C11111014900 p014；已對照影像）                                                             |
| Q16  | `jacar/C11110671800.txt:257`                               | 古閑、山田、南部、近藤等の諸部隊は約一ケ月に互り沙窩附近に於て天險に據る頑强なる敵 | 陸軍省版：約一個月在沙窩附近攻擊天險之敵（C11110671800 p014；已對照影像）                                           |
| Q17  | `jacar/C11110671800.txt:116`                               | 二十二日沙窩南方地區に又里見、倉林、兩角、添田、横尾等の各部隊は商城より南下して十 | 陸軍省版：9/22 沙窩南方；各部隊自商城南下（接「月八日新店南方地區に」）（C11110671800 p006；已對照影像）            |
| Q18  | `jacar/C11110671800.txt:259`                               | に乘じ小界嶺附近の省境を突破追擊に移り二十四日福田河を經て午後武家河附近に進出し   | 陸軍省版：10/23 起，小界嶺附近突破省境（上行：二十三日敵の退却）（C11110671800 p014；已對照影像）                   |
| Q19  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1704` | eouth of' Shawo on the 16th                                                        | JM-179：Shinohara 支隊「on the 16th」到沙窩南方（與概要 9/20 不合，疑為 OCR 或筆誤）                                |
| Q20  | `jacar/C11111014700-015100.txt:191`                        | 團（孫連仲）タル孫連仲、張自忠、馮治安軍等十師餘ト判                               | 日方判斷：孫連仲、張自忠、馮治安等十餘師（上行：軍作戰行動開始前…第五戰區左翼兵）（C11111014800 p010；已對照影像）  |
| Q21  | `china-handbook-1943/part3.txt:1154`                       | Sun Lien-chung and the late General                                                | 中方：Sun Lien-chung（孫連仲）…                                                                                     |
| Q21b | `china-handbook-1943/part3.txt:1159`                       | to the prepared defenses at Tapieh                                                 | 退到大別山既設陣地                                                                                                  |
| Q21c | `china-handbook-1943/part3.txt:1161`                       | up for more than a month. On the                                                   | 日軍被阻一個多月（中方宣稱）                                                                                        |
| Q22  | `jacar/C11111014700-015100.txt:390`                        | 體約一萬五千及ヒ我損害ハ戰死約千負傷約三千四百計約四千四百ナリ                     | 日方：大別山突破作戰我損害（上行：敵遺棄死體…）（C11111014900 p016；已對照影像）                                    |
| Q23  | `jacar/C11111014700-015100.txt:204`                        | 行シ一部ヲ以テ大別山々系ヲ突破シ第十一軍ノ揚子江北岸部隊ニ                         | 9/6 派遣軍命令（承上行「ヨリ先九月六日派遣軍ヨリ、適時光州商城ノ線ヨリ前進ヲ續」）（C11111014800 p011；已對照影像） |
| Q24  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1792` | Also malarial fever had taken a heavy toll of                                      | JM-179：第 13 師團瘧疾嚴重                                                                                          |
| Q25  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1786` | alone in the llacheng sector, but because of the decrease in the fight             | JM-179 註 40：原計畫只用 13D 打麻城方向，因戰力下降加用 16D                                                         |

#### 報告 EW3-10 穿越大別山後佔麻城、宋埠、黃安；與第 11 軍會合（1938-10-24～27）

報告的結論摘要（原文）：

> 採用日期：麻城 10/25、宋埠 10/26、黃安 10/27；等級：A；與候選說法的差異：黃安是 10/27 非 10/26；河口鎮與「會合」查不到

**來源說法**

> - 第 16 師團 10/24 小界嶺越省境、10/25 麻城、10/26 宋埠、10/27 黃安（軍概要）〔Q1〕〔Q2〕；陸軍省版：「二十五日麻城を經て二十六日宋埠（麻城西南方二十八粁）を通過」〔Q3〕；JM-179：16D 10/25 突破到麻城，10/26 到 Sungfou（宋埠）西方〔Q4〕。附圖讀圖（B）：16D 28/10 白果、13D 28/10 宋埠，與概要的 16D 26 日宋埠不同，似為各師團主力集結日，不當事件日〔Q9〕。
> - 第 13 師團主力 10/28 到麻城東北方，再轉宋埠〔Q5〕；JM-179 另寫 16D 主力、13D 主力分別 10/26、10/30 集中在黃安（Huangan）與宋埠〔Q10〕。
> - 河口鎮：軍概要寫「河口鎮方面有自黃陂北進的第 6 師團岩崎支隊進出」，河口鎮—德安道兩端被日軍制扼（10/26～27）〔Q6〕〔Q6b〕；10/24 軍令 16D 向河口鎮方向追擊〔Q7〕；陸軍省版「岩仲挺身部隊 10/27 自羅山出發經河口鎮向花園突進」〔Q8〕；附圖讀圖岩崎支隊 29/10 河口鎮（B）〔Q11〕。第 6 師團屬第 11 軍。概要沒有寫第 2 軍與第 11 軍在哪一天、哪個地點「會合」；只是兩軍部隊在花園、河口鎮一帶形成包圍。
> - 中方：美領事 10/24 發報，「李宗仁指揮的廣西軍在大別山中向西撤往襄陽」〔Q12〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                          | 說明                                                                                                                   |
| ---- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:361`                        | 山ヲ夫々占領シ一意追擊ヲ敢行シ二十四日小界嶺ニ於テ省境ヲ越ヘ二十五日麻                        | 10/24 小界嶺、10/25 麻城（下行「城、二十六日宋埠」）（C11111014900 p014；已對照影像）                                  |
| Q2   | `jacar/C11111014700-015100.txt:362`                        | 城、二十六日宋埠ニ又二十七日黄安ニ達ス                                                        | 10/26 宋埠、10/27 黃安（C11111014900 p014；已對照影像）                                                                |
| Q3   | `jacar/C11110671800.txt:266`                               | 我が追擊部隊は二十五日麻城を經て二十六日宋埠(麻城西南方二十八粁)を通過進擊中であ              | 陸軍省版：10/25 麻城、10/26 宋埠（C11110671800 p015；已對照影像）                                                      |
| Q4   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1853` | on the 25th and.advapced to the sector west of Sungfou on                                     | JM-179：16D 10/25 到麻城（上行 `Mac~eng` 前）、10/26（下行 `the 26th`）到宋埠西方                                      |
| Q5   | `jacar/C11111014700-015100.txt:383`                        | 出シ次テ主力ヲ以テ宋埠ニ到ル                                                                  | 13D 主力轉往宋埠（承上：10/28 麻城東北方）（C11111014900 p016；已對照影像）                                            |
| Q6   | `jacar/C11111014700-015100.txt:417`                        | 德安（安陸）ニ達ス遇(?)、河口鎭方面ニハ黄坡ヨリ北進セル第六師團岩崎                           | 10/26 午後 10D 到德安；河口鎮方面第 6 師團岩崎支隊自黃陂北進（C11111015000 p002；已對照影像）                          |
| Q6b  | `jacar/C11111014700-015100.txt:421`                        | 支隊（歩兵第四十七聯隊戰車等ヲ基幹トス）ノ進出スルアリテ河口鎭                                | 岩崎支隊進出河口鎮（下行「ト德安道ハ其兩端ニ於テ我軍ノ爲制扼セラレ」）（C11111015000 p003；已對照影像）                |
| Q7   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1849` | main force of the 16th Division to advance toward Hokouchen at the                            | JM-179：10/24 令 16D 主力向河口鎮                                                                                      |
| Q8   | `jacar/C11110671800.txt:254`                               | 又岩仲挺身部隊は二十七日羅山を出發河口鎭(黄坡北方三十粁)附近を經て花園に向つて突進            | 陸軍省版：10/27 挺身部隊經河口鎮向花園（「岩仲」疑為轉錄誤字）（C11110671800 p014；已對照影像）                        |
| Q9   | `jacar/C11111015300-016000-maps.txt:70`                    | 讀圖｜13D｜28/10｜宋埠（圖上「宋埠」）｜右中下｜清楚                                          | 附圖讀圖：13D 28/10 宋埠（B；與概要 16D 10/26 不同，疑為不同部隊或集結日）（C11111015300 p004；已對照影像）            |
| Q10  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2359` | The main forces of the 16th and 13th Divis_ions concentrated at                               | JM-179：16D、13D 主力 26 日、30 日分別集中於黃安、宋埠（下行 `Huangan and Sungfou on the 26th and 30th respectively`） |
| Q11  | `jacar/C11111015300-016000-maps.txt:69`                    | 讀圖｜6D（第六師團）岩崎支隊｜29/10｜河口鎭（圖上「河口鎭」），縦書「岩崎支隊」｜中央下｜清楚 | 附圖讀圖：岩崎支隊 29/10 河口鎮（B）（C11111015300 p004；已對照影像）                                                  |
| Q12  | `frus/frus1938v03.txt:2771`                                | The Kwangsi troops in the Tapieh mountains commanded by Li Tsung Jen are withdrawing westward | 美領事 10/24 電：廣西軍（李宗仁）自大別山向西撤                                                                        |

**各來源說法不同之處**

- 報告 EW3-09「與候選說法不同的地方」（原文）：（1）「受阻處」是沙窩南方（16D）與新店（13D）的大別山稜線，不是小界嶺；小界嶺是 10/24 越過省境的地點。（2）沙窩 9/20（軍概要）／9/22（陸軍省版）／9/16（JM-179 英文，與前兩者不合）→ C，建議寫「9/20～22 到沙窩南方」。（3）小界嶺 10/24（概要、附圖讀圖 24/10）／10/23（陸軍省版：23 日越境、24 日福田河）／10/25（行動目録線索）→ C，建議 10/24 為 16D 越境，10/22～23 為各部隊開始越境。（4）新店：9/21「新店北方」、10/7～8 佔（概要）或 10/8「新店南方」（陸軍省版）→ 以概要 10/7～8 為主。（5）對手：孫連仲、張自忠等的番號與細節查不到；第 13 師團戰史列的于學忠、馮治安部是 8 月底的對手，不是沙窩的。
- 報告 EW3-09「建議寫進資料的內容」（原文）：（a）日期 1938-09-20～10-22，地點 沙窩南方—新店一線，標題「第 16、第 13 師團在大別山稜線受阻」，A（日方日期）、對手 B；（b）日期 1938-10-24，地點 小界嶺，「第 16 師團越過豫鄂省境」，C（10/23–25）。
- 報告 EW3-10「與候選說法不同的地方」（原文）：麻城 10/25 成立（A，概要＋陸軍省版＋JM-179 一致）；宋埠 10/26 成立（A）；黃安是 10/27，不是 10/26（A）。河口鎮：來源只寫第 6 師團岩崎支隊 10/26～27 前後出現、10/29 到（讀圖 B），第 2 軍部隊「到河口鎮」的日期查不到；「與第 11 軍會合」沒有來源寫成一個事件，查不到。
- 報告 EW3-10「建議寫進資料的內容」（原文）：（a）1938-10-25 麻城，第 16 師團，A；（b）1938-10-26 宋埠、1938-10-27 黃安（第 16 師團），A；（c）河口鎮不列為第 2 軍事件，或寫「B：第 6 師團岩崎支隊 10/26～29 前後出現」。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，第 16 師團 10 月 24 日在小界嶺越過省境，25 日到麻城，26 日宋埠，27 日黃安；陸軍省的概要與戰後日本軍官替美軍寫的專論也記 25 日麻城、26 日宋埠。第 13 師團 22 日起突破省境，28 日到麻城東北方，再轉宋埠。美國領事 10 月 24 日電報說，廣西軍自大別山向西撤往襄陽。

- 說明（`certaintyNote`，原文照錄）：

> 小界嶺越境日三說：24 日（概要）、23 日（陸軍省）、25 日（行動目錄）。小界嶺取豫鄂省界上同名聚落中最大的一處，是約略位置。專論另記第 16 師團主力 26 日集中在黃安。第 2 軍的文件沒有把「與第 11 軍會合」寫成一件事。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】JM-179:2359-2360 寫第 16 師團主力 26 日集中黃安；說明沒提這個寫法（集結不一定等於到達，摘要可不改）。（處理：說明補「專論另記第 16 師團主力 26 日集中在黃安」。）

**查不到的事**

- 報告在這一條沒有另列。

### 38. `withdrawal`（10/24–25）第 11 軍奉命入武漢三鎮，中方宣布撤出

**資料寫了什麼**

- 日期：10 月 24 日至25 日（`startDay`、`endDay`）。可信度：`reported`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`frus-1938-v3`、`china-handbook-1943`、`china-year-book-1939`、`chiang-message-1938-10-31`。
- 地點：漢口、武昌、漢陽。

**依據**

對應的報告條目：EW4-04、EW4-05。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-04 10/24 第 11 軍決定入武漢、截斷退路；日方對租界、外國權益、安全區的態度

報告的結論摘要（原文）：

> **EW4-04**：10/24 第 11 軍奉派遣軍命令並下達入城部署｜等級：A｜日方「指示」只找到作戰部署；租界、安全區只有外務省與海軍對美照會

**來源說法**

> - 10/24 軍收到中支那派遣軍「神速果敢」入武漢三鎮的命令 〔Q1〕；當時第二軍全線追擊 〔Q2〕；軍司令官同日下達部署 〔Q3〕：全軍進入三鎮並截斷江北、江南敵退路 〔Q4〕 〔Q5〕；第 6 師團擊破當面敵後進漢口，並以戰車伴隨的有力一部突進河口鎮 〔Q6〕 〔Q7〕；與第二軍作戰地境線經大智門車站、佛租界北緣 〔Q8〕；石原支隊自江岸向漢口東側 〔Q9〕；波田支隊（高品支隊隸屬）擊破敵後進武昌，隨即渡江進漢陽 〔Q10〕 〔Q11〕。
> - JM-179 同：10/24 軍司令官決定入武漢並截斷南北岸敵退路 〔Q12〕 〔Q13〕；第 6 師團進漢口後以強力一部突進河口鎮 〔Q14〕；波田支隊進武昌後進漢陽 〔Q15〕 〔Q16〕。
> - 第二軍（江北）：10/24 同樣接到派遣軍為進入武漢而延伸作戰地境的命令 〔Q17〕，但第二軍判斷須先捕捉擊滅當面之敵，只向各師團通報漢口、漢陽進入要領 〔Q18〕。
> - 對租界、外國權益、安全區：JM-179 與 JACAR 各件找不到「指示」原文（查不到）。只找到日本外務省 10/14 致美方照會（10/17 由東京轉電）：即使中方不配合漢口特定區安全安排，日方「政策不變」 〔Q19〕，並要求列強防止中國軍隊危害該權益 〔Q20〕；日本海軍 10/22 照會要求中立艦船避開漢口附近（中國軍隊正渡江，可能夜間轟炸）〔Q21〕，10/25 照會要求於當日午夜前移泊漢口上游約 10 海里 〔Q22〕。這些是外交與海軍文書，不是軍司令官對部隊的指示。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                                                                                                                   | 說明                                                                                                           |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:388`                               | 「次テ十月二十四日軍ハ中支那派遣軍ヨリ神速果」                                                                                                                                         | 10/24 接中支那派遣軍命令（行首「次テ十月二十四日軍ハ中支那派遣軍ヨリ神速果」）（已對照影像 C11112073500 p032） |
| Q2   | `jacar/C11112073500.txt:390`                               | 「當時第二軍ハ全線ヲ擧ゲテ追擊」                                                                                                                                                       | 當時第二軍全線追擊（已對照影像 C11112073500 p032）                                                             |
| Q3   | `jacar/C11112073500.txt:397`                               | 「乃チ軍司令官ハ同日武漢ニ進入ニ關シ概ネ左ノ如ク」                                                                                                                                     | 軍司令官同日部署並明示入城要領（已對照影像 C11112073500 p033）                                                 |
| Q4   | `jacar/C11112073500.txt:400`                               | 「(一)軍ハ神速整然武漢三鎭ニ進入スルト共ニ江北、」                                                                                                                                     | (一) 全軍進入三鎮（已對照影像 C11112073500 p033）                                                              |
| Q5   | `jacar/C11112073500.txt:404`                               | 「南ノ敵退路ヲ遮斷ス」                                                                                                                                                                 | (一) 續：截斷江北、江南敵退路（已對照影像 C11112073500 p034）                                                  |
| Q6   | `jacar/C11112073500.txt:405`                               | 「(二)第六師團ハ當面ノ敵ヲ擊破シ漢口ニ進入スルト」                                                                                                                                     | (二) 第 6 師團進漢口（已對照影像 C11112073500 p034）                                                           |
| Q7   | `jacar/C11112073500.txt:406`                               | 「共ニ戰車ヲ伴フ有力ナル一部ヲ以テ河口鎭附近ニ」                                                                                                                                       | (二) 續：戰車一部突進河口鎮截斷第二軍當面敵退路（已對照影像 C11112073500 p034）                                |
| Q8   | `jacar/C11112073500.txt:409`                               | 「店姑嫂樹集、大智門車站、仏租界北緣、」                                                                                                                                               | 作戰地境線含佛租界北緣（已對照影像 C11112073500 p034）                                                         |
| Q9   | `jacar/C11112073500.txt:415`                               | 「(三)石原支隊ハ江岸附近ノ敵ヲ驅逐シ江岸ニ沿」                                                                                                                                         | (三) 石原支隊向漢口東側（已對照影像 C11112073500 p035）                                                        |
| Q10  | `jacar/C11112073500.txt:418`                               | 「(四)波田支隊（高品支隊屬）ハ江岸附近及葛店」                                                                                                                                         | (四) 波田支隊（高品支隊屬）進武昌（轉錄「葛店」行）（已對照影像 C11112073500 p035）                            |
| Q11  | `jacar/C11112073500.txt:420`                               | 「武昌進入後機ヲ失セス渡河シテ漢陽ニ進入ス」                                                                                                                                           | 武昌後渡江進漢陽（已對照影像 C11112073500 p035）                                                               |
| Q12  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2104` | 「On the 24th, the Arrrr:l oommander decided to enter the Wu-Han」                                                                                                                     | JM-179：10/24 決定入武漢                                                                                       |
| Q13  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2105` | 「sector and to cut off ,the emnv retreat in the ,sectors ·north and」                                                                                                                 | JM-179：截斷江北、江南敵退路                                                                                   |
| Q14  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2109` | 「by rushing a strong element to Hokouchen as soon as it entered」                                                                                                                     | JM-179：第 6 師團一強力部隊突進河口鎮                                                                          |
| Q15  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2111` | 「Hankou. He also ordered the Hata Detachment to advance to Hanyang,」                                                                                                                 | JM-179：波田支隊進漢陽                                                                                         |
| Q16  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2112` | 「following its entry into Wuchang.」                                                                                                                                                  | JM-179：進武昌之後                                                                                             |
| Q17  | `jacar/C11111014700-015100.txt:410`                        | 「ノ戰意全ク喪失ス乃チ二十四日派遣軍ヨリ武漢三鎭進入ノ爲作戰地境延」                                                                                                                   | 第二軍：10/24 派遣軍命令延伸作戰地境（已對照影像 C11111015000 p002）                                           |
| Q18  | `jacar/C11111014700-015100.txt:411`                        | 「伸ニ關シ命令セラルルトコロアリ然レトモ軍ハ當面ノ敵情ニ鑑ミ先ツ之ヲ」                                                                                                                 | 第二軍：軍判斷先擊滅當面之敵（已對照影像 C11111015000 p002）                                                   |
| Q19  | `frus/frus1938v03.txt:2695`                                | 「there will be, of course, no change in the policy followed up to the present.」                                                                                                      | 日本外務省照會（10/14 日期，10/16 收，10/17 轉電）：政策不變                                                   |
| Q20  | `frus/frus1938v03.txt:2695`                                | 「It is important that the powers concerned, if they are desirous of securing the safety of those interests, should take effective and appropriate measures」                          | 同照會：要求列強防止中國軍隊危及該權益                                                                         |
| Q21  | `frus/frus1938v04.txt:1809`                                | 「Chinese troops are now crossing the Yangtze River in large numbers in the vicinity of Hankow」                                                                                       | 日本海軍照會（10/22）                                                                                          |
| Q22  | `frus/frus1938v04.txt:1818`                                | 「we requested all neutral naval vessels and merchant men in the vicinity of Hankow to find anchorage about 10 nautical miles up stream from that city by midnight of the said date.」 | 日本海軍照會（10/25）                                                                                          |

#### 報告 EW4-05 10/24–25 中方放棄武漢（誰下令、蔣何時離開、破壞）與中方聲明對照外國領事電報

報告的結論摘要（原文）：

> **EW4-05**：10/24–25 中方放棄武漢｜等級：B／C；10/25 軍委會發言人宣布撤出（FRUS 轉述，A 證明「說過」）｜蔣離漢日期查不到；10/22 蔣仍在漢口（Josselyn 電報）；破壞只有年鑑 OCR 與蔣「焦土」一句

**來源說法**

> - 外國領事（Josselyn，漢口）：10/22 14:00 發報，說中方有責任的軍官私下表示武漢失守不代表對日投降 〔Q1〕，且「主力已正從武漢地區撤出」 〔Q2〕。10/22 朱德到漢口與蔣中正會談當日返回西北（10/24 發報）〔Q3〕——這是蔣 10/22 仍在漢口的唯一直接證據；白崇禧已離或將離漢口去長沙 〔Q4〕。
> - 10/25 10:00 發報：市長當日離開、所有文官已離或將離；約 100 名警察留下聽命於難民區委員會 〔Q5〕 〔Q6〕；衛戍司令郭懺與武漢守備部隊仍在，預計不久離開 〔Q7〕。
> - 10/25 14:00 發報：軍委會發言人當天上午宣布「中國已決定撤出武漢」 〔Q8〕，並稱軍方不重視一地得失 〔Q9〕。這證明中方「說過」撤出，不證明是 10/24 還是 10/25 下的命令；FRUS 沒有「誰下令」的原文。
> - 中方戰時出版品（B，戰後 1943）：Handbook 說「武漢會戰 6/12 開始、10/25 結束」 〔Q12〕，並說中方「按計畫決定從漢口撤出」 〔Q10〕；上一行寫日軍 10/25 入漢口 〔Q11〕。
> - 破壞：年鑑（OCR 破碎，B）寫中方「after setting fire」到部分市區後撤出，沒有再抵抗 〔Q13〕；蔣文告承認武漢「所得者，若非焦土，即為空城」 〔Q15〕，並稱「今後武漢雖已被敵人佔領，亦將一無所用」 〔Q14〕、「決不可誤認為戰事之失利與退卻」 〔Q16〕，說保衛武漢的主要意義是阻滯敵軍西進、消耗實力 〔Q17〕。
> - 日方（第二軍）：10/24 入武漢命令前，「廣東陷落使武漢周邊敵軍戰意喪失」 〔Q18〕（日方對中方動機的推測，不是中方說法）。
> - 蔣離開漢口的日期、撤退前破壞的目擊記述：本批指定來源查不到。

**引文**

| 代號 | 檔案:行號                                             | 原文                                                                                                                                                                        | 說明                                                                           |
| ---- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Q1   | `frus/frus1938v03.txt:2751`                           | 「Responsible military officials make in private conversation no suggestion that with the fall of Wuhan there will be on their part any thought of capitulation to Japan.」 | 10/22：中方軍官無投降之意                                                      |
| Q2   | `frus/frus1938v03.txt:2752`                           | 「now that the main Chinese force is being withdrawn from Wuhan area」                                                                                                      | 10/22：主力已正撤出                                                            |
| Q3   | `frus/frus1938v03.txt:2769`                           | 「Chu Teh arrived in Hankow on October 22 and conferred with Chiang Kai Shek」                                                                                              | 朱德 10/22 與蔣在漢口會談（10/24 發報）                                        |
| Q4   | `frus/frus1938v03.txt:2770`                           | 「Pai Chung Hsi has either left or is about to leave here for Chang-sha」                                                                                                   | 白崇禧赴長沙                                                                   |
| Q5   | `frus/frus1938v03.txt:2817`                           | 「The Mayor of Hankow is leaving today and all civil officials have left or are leaving.」                                                                                  | 10/25：市長與文官離開                                                          |
| Q6   | `frus/frus1938v03.txt:2817`                           | 「about 100 police are remaining who will be placed under the orders of the Refugee Zone Committee.」                                                                       | 10/25：留警察聽命難民區委員會                                                  |
| Q7   | `frus/frus1938v03.txt:2819`                           | 「General Kuo Chan, garrison commander, and the Wuhan garrison troops are still here but will probably leave soon.」                                                        | 10/25：衛戍司令與守備部隊仍在                                                  |
| Q8   | `frus/frus1938v03.txt:2850`                           | 「Spokesman of National Military Council declared this morning that Chinese have decided to withdraw from Wuhan」                                                           | 10/25：軍委會發言人宣布撤出武漢                                                |
| Q9   | `frus/frus1938v03.txt:2851`                           | 「The Chinese military authorities do not attach importance to the retention or loss of any particular place」                                                              | 同電：不重視一地得失                                                           |
| Q10  | `china-handbook-1943/part3.txt:1178`                  | 「Chinese decided to evacuate from Hankow」                                                                                                                                 | Handbook：按計畫決定撤出漢口（B）                                              |
| Q11  | `china-handbook-1943/part3.txt:1179`                  | 「according to plan. The enemy entered」                                                                                                                                    | Handbook：敵 10/25 入漢口（行首句，B）                                         |
| Q12  | `china-handbook-1943/part3.txt:944`                   | 「and ended on October 25. In the four」                                                                                                                                    | Handbook：武漢會戰 10/25 結束（B）                                             |
| Q13  | `china-year-book-1939/China_Year_Book_1939.txt:75225` | 「after setting fire」                                                                                                                                                      | 年鑑：撤出前縱火（OCR，B）                                                     |
| Q14  | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7`      | 「今後武漢雖已被敵人佔領，亦將一無所用」                                                                                                                                    | 蔣文告：武漢雖失亦一無所用                                                     |
| Q15  | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7`      | 「其所得者，若非焦土，即為空城」                                                                                                                                            | 蔣文告：所得者若非焦土即為空城                                                 |
| Q16  | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7`      | 「決不可誤認為戰事之失利與退卻」                                                                                                                                            | 蔣文告：不可誤認為失利與退卻                                                   |
| Q17  | `zh-wikisource/為國軍退出武漢告全國國民書.txt:6`      | 「故保衛武漢軍事，其主要意義原在於阻滯敵軍西進，消耗敵軍實力」                                                                                                              | 蔣文告：保衛武漢的主要意義                                                     |
| Q18  | `jacar/C11111014700-015100.txt:410`                   | 「ノ戰意全ク喪失ス乃チ二十四日派遣軍ヨリ武漢三鎭進入ノ爲作戰地境延」                                                                                                        | 第二軍：廣東陷落使武漢敵軍戰意喪失（日方推測）（已對照影像 C11111015000 p002） |

**各來源說法不同之處**

- 報告 EW4-04「與候選說法不同的地方」（原文）：候選資料大致成立。要補的是：入城命令來自中支那派遣軍（10/24），第 11 軍與第二軍的反應不同；租界、外國權益、安全區的「指示」只有外交與海軍文書，沒有陸軍命令原文。
- 報告 EW4-04「建議寫進資料的內容」（原文）：日期：1938-10-24；標題：「第 11 軍奉命入武漢三鎮」；說明：6D 入漢口並突進河口鎮、石原支隊向漢口東側、波田支隊先武昌後漢陽；等級 A。尚未確認：Miyazaki 口述中對這個決定的描述（影像未逐頁讀完，見文末）。
- 報告 EW4-05「與候選說法不同的地方」（原文）：候選「10/24–25 放棄」：領事電報顯示 10/22 已在撤出主力、10/25 上午發言人宣布撤出，市政官員 10/25 離開。誰下令、蔣何時離開查不到；10/22 蔣仍在漢口。中方聲明（不重視一地得失、按計畫撤退）與領事電報（官員 10/25 離開、警察留守）在事實上不互相矛盾，差別是語氣：中方說是計畫，電報只顯示事實。
- 報告 EW4-05「建議寫進資料的內容」（原文）：日期：撤出決定公布 1938-10-25（A，證明發言人說過）；撤出行動至遲 10/22 已開始（A，Josselyn）。標題：「中方宣布撤出武漢」。等級 B／C。尚未確認：下令者與時間、蔣離漢日期、破壞規模。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 11 軍的戰鬥詳報記，10 月 24 日軍收到派遣軍入武漢三鎮的命令，部署第 6 師團進漢口、波田支隊先進武昌再渡江進漢陽。美國總領事的電報記，10 月 25 日市長離開、文官已離或將離，軍事委員會發言人宣布中國已決定撤出武漢；中方手冊說是按計畫撤出。

- 說明（`certaintyNote`，原文照錄）：

> 誰下令撤出、蔣離開漢口的日期，讀過的來源沒有寫（美國的電報只寫 10 月 22 日朱德到漢口與他會談）。電報 22 日已說中方主力正撤出。撤退前的破壞，只有年鑑一句字跡殘缺的記載與蔣文告的「焦土」一句。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】說明「10 月 22 日他仍在漢口」：`frus/frus1938v03.txt:2769` 只寫朱德 22 日到漢口與蔣中正會談，沒寫蔣在哪裡，是推論。（處理：說明改為「美國的電報只寫 10 月 22 日朱德到漢口與他會談」；主持人對原文複驗。）

**查不到的事**

- EW4-04：尚未確認：Miyazaki 口述中對這個決定的描述（影像未逐頁讀完，見文末）。
- EW4-05：尚未確認：下令者與時間、蔣離漢日期、破壞規模。

### 39. `anlu`（10/24–30）第 2 軍南下，應山、安陸、花園、應城

**資料寫了什麼**

- 日期：10 月 24 日至30 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-2nd-army-outline`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-2nd-army-maps`、`jacar-2nd-army-calendar`。
- 地點：應山、安陸（日軍文件作德安）、花園、應城。

**依據**

對應的報告條目：EW3-11。引文表從報告抄來，沒有改寫原文。

#### 報告 EW3-11 第 10、第 3 師團自信陽南下：應山、廣水、德安（安陸）、花園、孝感（1938-10-24～31）

報告的結論摘要（原文）：

> 採用日期：應山 10/24；德安 10/26 到、10/28 佔；應城 10/30；等級：A／C；與候選說法的差異：花園 10/28～29、孝感 10/29 或 10/31 為 C；廣水無日期

**來源說法**

> - 平靖關附近：10/17～22 第 3 師團上村支隊與第 10 師團一部在平靖關西方突破省境（概要；JM-179 寫 10/21、22 日兩支隊分別突破）〔Q13〕〔Q14〕。10/28 武勝關、平靖關「共に突破」，第 10、第 3 師團的後續部隊南下〔Q5〕〔Q8〕。
> - 應山：10/24 第 10 師團岡田支隊進出應山（概要；陸軍省版「二十四日應山を經て」；行動目録線索同日；附圖讀圖 3D 24/10 B）〔Q1〕〔Q10〕〔Q12〕。
> - 德安（安陸）：岡田支隊 10/26 午後到達（概要）；10/27 一部（附圖注記）；10/28 朝為止完全佔領（概要）；陸軍省版寫「二十七日德安附近に進出」。行動目録（線索）寫 10/29「德安到着」（第 10 師團）→ 不採〔Q2〕〔Q3〕〔Q10〕〔Q9b〕〔Q11〕。這個德安是湖北安陸（今安陸市），不是江西德安。
> - 廣水：沒有找到「廣水」被佔的日期；只有附圖讀圖寫京漢線上通過日 10/28 武勝關、10/29 廣水（B，且不確定是誰）〔Q9c〕。
> - 花園：10/26～28 岡田支隊在德安東方邀擊自花園退卻的敵大縱隊；第 6 師團岩崎支隊、第 3 師團上村支隊、第 16 師團酒井支隊相繼進到花園附近掃蕩（概要）〔Q6〕；JM-179：戰車聯隊 10/29 到花園〔Q15〕；附圖讀圖 3D 28/10 花園（B）〔Q9a〕；行動目録（線索）16D 10/29 花園進出〔Q11b〕 → 花園 10/28～29，C。
> - 應城：10/30 岡田支隊突進應城（概要）〔Q4〕；JM-179 10/30 到 Yingcheng，與第 13 師團一部、第 3 師團一部會合殲敵〔Q16〕。
> - 孝感：概要只說岡田支隊、上村支隊等在「孝感、雲夢附近」出現，沒有日期；行動目録（線索）第 3 師團 10/29「孝感占領」，附圖讀圖 3D 31/10 孝感（B）；兩者差兩天，查不到 A 級日期 → C／不確定〔Q11c〕〔Q9d〕。
> - 第 3 師團長 10/24 因胡宗南部自桐柏方向出擊的情報，停止南進、在信陽附近邀擊；10/26 軍令其照原企圖南進，10/27 師團司令部與步 6 聯隊主力自信陽出發〔Q17〕〔Q18〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                         | 說明                                                                                                                                  |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:416`                        | 十月二十四日第十師團岡田支隊應山ニ進出更ニ南進ヲ續ケテ二十六日午後                           | 10/24 岡田支隊到應山，10/26 午後（下行：德安（安陸）ニ達ス）（C11111015000 p002；已對照影像）                                         |
| Q2   | `jacar/C11111014700-015100.txt:417`                        | 德安（安陸）ニ達ス遇(?)、河口鎭方面ニハ黄坡ヨリ北進セル第六師團岩崎                          | 10/26 午後到德安（安陸）（C11111015000 p002；已對照影像）                                                                             |
| Q3   | `jacar/C11111014700-015100.txt:434`                        | 擊(シ?)全地區ヲ掃蕩ス此間岡田支隊ハ二十八日朝迄ニ德安ヲ完全ニ占                              | 10/28 朝德安完全佔領（下行「領シ（更ニ）三十日應城ニ突進シテ」）（C11111015000 p004；已對照影像）                                     |
| Q4   | `jacar/C11111014700-015100.txt:435`                        | 領シ（更ニ）三十日應城ニ突進シテ花園方面ヨリ西南方ニ脱出セントスル敵ノ                       | 10/30 突進應城（C11111015000 p004；已對照影像）                                                                                       |
| Q5   | `jacar/C11111014700-015100.txt:446`                        | 右ノ間十月二十八日武勝關、平靖關共ニ突破セラレ又第十、第三師團ノ                             | 10/28 武勝關、平靖關突破（C11111015000 p005；已對照影像）                                                                             |
| Q6   | `jacar/C11111014700-015100.txt:433`                        | 相踵イテ花園附近ニ進                                                                         | 岩崎、上村、酒井各支隊相繼進到花園附近（承前行「崎支隊ノ外第三師團上村支隊及第十六師團ノ酒井支隊」）（C11111015000 p004；已對照影像） |
| Q8   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2358` | on 28 October and, as ordered by the Army, advanced southward.                               | JM-179：第 10、3 師團後方部隊 10/28 到平靖關後南進（上行 `rear units of the lOth and 3d Divisions reached Pingchingkuan`）            |
| Q9a  | `jacar/C11111015300-016000-maps.txt:67`                    | 讀圖｜3D｜28/10｜花園（圖上「花園」）｜中央下｜清楚                                          | 附圖讀圖：3D 28/10 花園（B）（C11111015300 p004；已對照影像）                                                                         |
| Q9b  | `jacar/C11111015300-016000-maps.txt:112`                   | 岡田支隊主力ハ26/10 1600ヨリ德安東方ニ於テ                                                   | 附圖注記：岡田支隊主力 26/10 16 時起在德安東方（B）（C11111015400 p003；已對照影像）                                                  |
| Q9c  | `jacar/C11111015300-016000-maps.txt:100`                   | 讀圖｜（京漢線上の通過日）｜28｜武勝關；29｜廣水；30｜王家店（圖上「店家王」）｜京漢線｜清楚 | 附圖讀圖：京漢線通過日 28 武勝關、29 廣水（B，單位不明）（C11111015400 p002；已對照影像）                                             |
| Q9d  | `jacar/C11111015300-016000-maps.txt:74`                    | 讀圖｜3D｜31/10（「31/10」）｜孝感（圖上「孝感」）｜中央下｜清楚                             | 附圖讀圖：3D 31/10 孝感（B）（C11111015300 p004；已對照影像）                                                                         |
| Q10  | `jacar/C11110671800.txt:251`                               | 四日應山を經て二十七日德安(孝感西北方二十七粁)附近に進出した                                 | 陸軍省版：10/24 應山，10/27 德安附近（C11110671800 p014；已對照影像）                                                                 |
| Q11  | `jacar/C11111015200.txt:110`                               | 第十師團｜10/29｜德安到着                                                                    | 行動目録（線索）：10/29 德安到着（與概要 10/26～28 不合）（C11111015200 p004；未對照影像）                                            |
| Q11b | `jacar/C11111015200.txt:114`                               | 第十六師團｜10/29｜花園進出                                                                  | 行動目録（線索）：16D 10/29 花園進出（C11111015200 p004；未對照影像）                                                                 |
| Q11c | `jacar/C11111015200.txt:106`                               | 第三師團｜10/29｜孝感占領                                                                    | 行動目録（線索）：3D 10/29 孝感占領（C11111015200 p004；未對照影像）                                                                  |
| Q12  | `jacar/C11111015200.txt:132`                               | 第十師團｜10/24｜岡田支隊／應山占領                                                          | 行動目録（線索）：10/24 應山占領（C11111015200 p004；未對照影像）                                                                     |
| Q13  | `jacar/C11111014700-015100.txt:318`                        | 十月二十二日軍ハ敵全面的ニ退却スルノ狀況ニ鑑ミ更ニ兵力ヲ強化                                 | 10/22 軍令強化追擊，10D 向平靖關—應城道，3D 向花園方向（C11111014900 p010；已對照影像）                                               |
| Q14  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1846` | on the 21st and 22d .respectively.                                                           | JM-179：Uemura 與 Okada 支隊於平靖關西方 21、22 日突破豫鄂省境（上行 `Honan and Hupeh Provinces at a point .rrest of Pingchingkuan`） |
| Q15  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:1862` | Hwayuan on the 29th. (Map 9)                                                                 | JM-179：戰車聯隊 10/29 到花園（上行：10/28 到宣化店）                                                                                 |
| Q16  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2353` | on the 30th, it reached Yingcheng where, in cooperation with an                              | JM-179：10/30 岡田支隊到應城                                                                                                          |
| Q17  | `jacar/C11111014700-015100.txt:330`                        | ルニ決シ二十四日第三師團長ハ南進ヲ中止シ信陽附近ニ於テ敵ヲ邀                                 | 10/24 第 3 師團長中止南進（C11111014900 p011；已對照影像）                                                                            |
| Q18  | `jacar/C11111014700-015100.txt:338`                        | 部及歩兵第六聯隊主力ハ二十七日信陽附近ヲ進發ス歩兵第六聯                                     | 10/27 第 3 師團司令部、步 6 聯隊主力自信陽出發（C11111014900 p012；已對照影像）                                                       |

**各來源說法不同之處**

- 報告 EW3-11「與候選說法不同的地方」（原文）：候選把「10/26～30」當作自信陽南下的全過程，但來源顯示：應山 10/24（早於候選區間）、德安 10/26（到）→ 10/28（完全佔領）、應城 10/30、花園 10/28～29（C）、孝感 10/29 或 10/31（C，只有線索與讀圖）；廣水沒有佔領日期。另有一個易混的「新店」：10/20 夜上村支隊的半個大隊越過省境「到新店」（概要），在平靖關西方，與商城南的新店不是同一個。
- 報告 EW3-11「建議寫進資料的內容」（原文）：應山 1938-10-24（A）；德安（安陸）1938-10-26 到達、10-28 完全佔領（A）；應城 1938-10-30（A）；花園 10/28～29（C）；孝感 10/29 或 10/31（C，標「不確定」）；廣水不寫事件，只放進部隊位置（B）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 第 2 軍的概要記，10 月 24 日岡田支隊進出應山，26 日午後到達「德安」（日軍文件作德安，即湖北安陸），28 日朝完全占領，30 日突進應城；岡田支隊並在德安東方邀擊西進的敵大部隊，岩崎、上村、酒井各支隊相繼進到花園附近。

- 說明（`certaintyNote`，原文照錄）：

> 花園日期有 28、29 日之別；孝感，行動目錄有 29 日與 31 日兩種寫法；廣水沒有占領日期，所以不列。花園座標只有一份百科來源，是近似。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】摘要「岡田支隊並在德安東方邀擊自花園退卻的敵人」：概要 `jacar/C11111014700-015100.txt:426-428` 原文是「德安東方地區ニ於テ西進スル敵大部隊ヲ邀擊シ」，「自花園退卻」是報告（EW3 第 440 行）的轉述，原文沒有。（處理：摘要改為「岡田支隊並在德安東方邀擊西進的敵大部隊」。）
- 【已處理】【低】說明「孝感日期只有行動目錄（29 日）與附圖（31 日）」：行動目錄 `jacar/C11111015200.txt:106`（第 3 師團 10/29）、:129（第 10 師團 10/29）與 :112（第 13 師團 10/31）有 29 與 31 日兩說；概要 :385 的 30 日是部署，不是占領日。（處理：說明改為「孝感，行動目錄有 29 日與 31 日兩種寫法」。）

**查不到的事**

- 報告在這一條沒有另列。

### 40. `hankou`（10/25）第 6 師團進入漢口東北角

**資料寫了什麼**

- 日期：10 月 25 日（`startDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`frus-1938-v3`、`china-year-book-1939`。
- 地點：漢口、陽邏。

**依據**

對應的報告條目：EW4-06、EW4-09、EW2-13。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-06 10/25 第 6 師團進入漢口東北部；海軍到達漢口；石原支隊、高品支隊位置

報告的結論摘要（原文）：

> **EW4-06**：10/25 第 6 師團進入漢口東北部；石原支隊、海軍同日夕到達漢口｜等級：A；進入時刻 C：17:30（呂集團）對 16:00（陸軍省）｜海軍到達日 C：日方 10/25 夕，FRUS 與年鑑 10/26

**來源說法**

> - 呂集團：第 6 師團渡過漢口東北方水流後，10/25 17:30 進入漢口東北角 〔Q1〕 〔Q2〕。陸軍省：先頭部隊 10/25 夜渡河成功，「十六時」佔領漢口東北部，之後掃蕩市內 〔Q3〕（17:30 與 16:00 差 90 分鐘，列 C）。11 軍概要：10/25 進漢口東北角 〔Q6〕，10/27 完成漢口攻略；石原支隊與海軍協力，10/26 到漢口東郊 〔Q7〕。JM-179：10/25 局部佔漢口 〔Q8〕，石原支隊同日佔陽邏 〔Q9〕。
> - 石原支隊：10/25 13:30 佔陽邏 〔Q10〕 〔Q11〕，10/26 水上機動到漢口東北部 〔Q12〕，10/28 起歸第二軍司令官指揮 〔Q13〕（第二軍文件寫 10/26 配屬，見部隊位置表）。陸軍省：志摩部隊 10/25 過陽邏，當夕與海軍一起到漢口附近 〔Q5〕；JM-179 注：石原支隊原屬第 11 軍，10/25 佔陽邏 〔Q14〕。
> - 海軍到達：陸軍省寫 10/25 夕與海軍一起到漢口 〔Q5〕；FRUS 領事 10/26 16:00 發報：六艘日本驅逐艦與其他艦艇已抵漢口、陸軍分遣隊已到日本租界 〔Q15〕 〔Q16〕；年鑑：26 艘日艦（含 12 艘運輸艦）10/26 下午到漢口外 〔Q18〕 〔Q19〕 〔Q20〕。日方（10/25 夕）與領事、年鑑（10/26）有一天差，列 C（小）；FRUS 電報說的是 10/26 外灘前的主力，陸軍省說的可能是先頭部隊，我無法判定。
> - 非日方（領事）：10/26 19:00 發報，日本陸軍已圍住前租界區，在各門要求入內 〔Q21〕；年鑑：10/25 下午日軍進漢口東北部 〔Q17〕；Handbook：日軍 10/25 入漢口 〔Q22〕 〔Q23〕。
> - 高品支隊：10/21 朝自石灰窯出發、10/22 鄂城（見 EW4-03）；10/27 攻略漢陽（見 EW4-07）。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                                         | 說明                                                                                                 |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:449`                               | 「下ニ神速果敢ナル攻擊ヲ實施シ十月二十五日」                                                                 | 先頭行：10/25（行末）（已對照影像 C11112073500 p038）                                                |
| Q2   | `jacar/C11112073500.txt:450`                               | 「一七三〇遂ニ漢口東北角ニ進入セリ」                                                                         | 17:30 進漢口東北角（已對照影像 C11112073500 p038）                                                   |
| Q3   | `jacar/C11110671800.txt:274`                               | 「刻渡河に成功し同時十六時先頭部隊を以て漢口東北部を占領爾後市内の掃蕩に移つた」                             | 陸軍省：10/25 16:00 佔漢口東北部（已對照影像 C11110671800 p015）                                     |
| Q4   | `jacar/C11110671800.txt:275`                               | 「岩崎部隊は黄坡占領後北進し二十六日十五時河口鎭(黄坡北方三十粁)を占領した」                                 | 陸軍省：岩崎部隊 10/26 15:00 佔河口鎮（已對照影像 C11110671800 p015）                                |
| Q5   | `jacar/C11110671800.txt:277`                               | 「附近を二十五日陽羅附近を通過西進し同日夕刻海軍部隊と共に漢口附近に到著した」                               | 志摩部隊 10/25 過陽邏，夕與海軍到漢口附近（已對照影像 C11110671800 p015）                            |
| Q6   | `jacar/C11112057800.txt:105`                               | 「滅蹂躙シツツ黄坡ニ突進シ二十五日漢口東北角ニ」                                                             | 11 軍概要：10/25 漢口東北角（已對照影像 C11112057800 p007）                                          |
| Q7   | `jacar/C11112057800.txt:106`                               | 「進入シ二十七日漢口ノ攻略ヲ完ウシ石原支隊亦海」                                                             | 11 軍概要：10/27 漢口攻略完成、石原 10/26 漢口東郊（行首「進入シ」）（已對照影像 C11112057800 p007） |
| Q8   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2049` | 「partially occupied Hankou on the 25th」                                                                    | JM-179：10/25 局部佔漢口                                                                             |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2050` | 「Ishihara Detachment occupied Yanglo on the」                                                               | JM-179：石原支隊同日佔陽邏                                                                           |
| Q10  | `jacar/C11112073500.txt:466`                               | 「（團風西方十二粁）東側地區ニ上陸、江岸ヲ西進シテ二十」                                                     | 石原支隊上陸（團風西方 12 粁）東側地區（已對照影像 C11112073500 p040）                               |
| Q11  | `jacar/C11112073500.txt:467`                               | 「五日一三三〇陽邏ヲ占領シ、更(?)ニ水上機動ニ依リ」                                                          | 10/25 13:30 佔陽邏（已對照影像 C11112073500 p040）                                                   |
| Q12  | `jacar/C11112073500.txt:468`                               | 「二十六日漢口東北部造紙(?)ニ達ス 次テ二十八日第」                                                           | 10/26 到漢口東北部；10/28 起歸第二軍（已對照影像 C11112073500 p040）                                 |
| Q13  | `jacar/C11112073500.txt:469`                               | 「二軍司令官ノ指揮下ニ入リ」                                                                                 | 歸第二軍司令官指揮（已對照影像 C11112073500 p040）                                                   |
| Q14  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2347` | 「Yanglo on the 25th.」                                                                                      | JM-179 注：石原支隊 10/25 陽邏                                                                       |
| Q15  | `frus/frus1938v03.txt:2891`                                | 「Six Japanese destroyers preceded by sea sleds and followed by other naval craft have arrived at Hankow」   | 10/26 驅逐艦到漢口（發報 10/26 16:00）                                                               |
| Q16  | `frus/frus1938v03.txt:2891`                                | 「Japanese Army detachments have arrived at the Japanese Concession, Hankow.」                               | 日本陸軍分遣隊到日本租界                                                                             |
| Q17  | `china-year-book-1939/China_Year_Book_1939.txt:75220`      | 「Hankow on the afternoon of the 25th」                                                                      | 年鑑：10/25 下午入漢口東北部（OCR）                                                                  |
| Q18  | `china-year-book-1939/China_Year_Book_1939.txt:75280`      | 「kept pace with the army, for 26 Japanese」                                                                 | 年鑑：海軍與陸軍同步                                                                                 |
| Q19  | `china-year-book-1939/China_Year_Book_1939.txt:75281`      | 「vessels, including 12 transports, arrived off」                                                            | 年鑑：26 艘日艦（含 12 運輸艦）                                                                      |
| Q20  | `china-year-book-1939/China_Year_Book_1939.txt:75282`      | 「Hankow that afternoon.」                                                                                   | 年鑑：10/26 下午到漢口外                                                                             |
| Q21  | `frus/frus1938v03.txt:2916`                                | 「The Japanese Army is all around the ex-Concession area and are demanding admission at the various gates.」 | 10/26 19:00 日軍圍前租界區要求入內                                                                   |
| Q22  | `china-handbook-1943/part3.txt:1179`                       | 「according to plan. The enemy entered」                                                                     | Handbook：敵入漢口                                                                                   |
| Q23  | `china-handbook-1943/part3.txt:1180`                       | 「Hankow on October 25.」                                                                                    | Handbook：10/25                                                                                      |

#### 報告 EW4-09 漢口外僑、難民區（Jacquinot）、Josselyn 的佔領報告（10/25–30）

報告的結論摘要（原文）：

> **EW4-09**：10/25–31 漢口外僑、難民區、領事報告｜等級：A（FRUS 電報）；Jacquinot 查不到｜只有 Josselyn 電報可引

**來源說法**

> - 10/25：警察撤走，留約 100 人聽命難民區委員會 〔Q1〕；英國海軍上岸約 100 人住英領事館 〔Q2〕；美艦隊司令預定上岸 30 人與英警協助 〔Q3〕。
> - 10/26 19:00：日軍圍住前租界區要求入內；美水兵 18:00 撤回艦上，只剩 8 人無武裝守國際醫院門 〔Q4〕。
> - 10/27 發報：日軍佔領武漢，與美國人相關的事件尚未發生 〔Q5〕；日艦船超過 35 艘 〔Q6〕；10/27 上午英日會談約定英艦在日軍警到達前維持前英租界治安 〔Q7〕；日軍驅趕前德租界倉庫裡的難民到華界 〔Q8〕。
> - 10/29：英海軍 11:00 將前英租界警務移交日軍 〔Q9〕；難民不願遷往日軍指定的新難民區 〔Q10〕。10/31 發報：日軍憲兵要求抄錄美國領事館的美國產業地圖，軍政當局有序佔用財產 〔Q11〕。
> - Jacquinot 與難民區：FRUS v03／v04 全文搜尋「Jacquinot」無結果（`LC_ALL=C command grep -n -i Jacquinot` 兩檔皆 0 筆）；漢口難民區（Refugee Zone）只在 Josselyn 電報出現，委員會組成在他較早的電報（DOC 326 引他前一份），本批沒有。

**引文**

| 代號 | 檔案:行號                   | 原文                                                                                                                                     | 說明                                |
| ---- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Q1   | `frus/frus1938v03.txt:2817` | 「about 100 police are remaining who will be placed under the orders of the Refugee Zone Committee.」                                    | 10/25：難民區委員會（警察）         |
| Q2   | `frus/frus1938v03.txt:2818` | 「The British Navy have landed approximately 100 men this morning who are being quartered in the British Consulate.」                    | 10/25：英海軍上岸                   |
| Q3   | `frus/frus1938v03.txt:2826` | 「Commander of the Yangtze Patrol states that he plans to land 30 men and 1 officer」                                                    | 10/25：美艦隊司令預定上岸           |
| Q4   | `frus/frus1938v03.txt:2916` | 「The Japanese Army is all around the ex-Concession area and are demanding admission at the various gates.」                             | 10/26 19:00：日軍要求入前租界       |
| Q5   | `frus/frus1938v03.txt:2940` | 「No incidents arising out of the Japanese occupation of Wuhan and involving Americans have thus far been reported.」                    | 10/27 發報：佔領後暫無美國人事件    |
| Q6   | `frus/frus1938v03.txt:2941` | 「There are now more than 35 Japanese naval vessels and transports」                                                                     | 10/27：35 艘以上日艦                |
| Q7   | `frus/frus1938v03.txt:2968` | 「it was agreed that British Navy assisted by foreign volunteers and Chinese police would continue to police former British Concession」 | 10/27：英日約定英艦治安至日軍警到達 |
| Q8   | `frus/frus1938v03.txt:2969` | 「Japanese have evicted refugees from godowns, et cetera, in the former German Concession」                                              | 10/27：日軍驅趕前德租界難民         |
| Q9   | `frus/frus1938v03.txt:3018` | 「The British Navy turned over policing of the former British Concession to the Japanese military at 11:00 this morning」                | 10/29：英日移交前英租界警務         |
| Q10  | `frus/frus1938v03.txt:3020` | 「Difficulty is being experienced in getting refugees to move to the new refugee zone designated by the Japanese」                       | 10/29：日方指定新難民區             |
| Q11  | `frus/frus1938v04.txt:5556` | 「Japanese military and naval authorities are proceeding in an apparently orderly manner to occupy property for their use.」             | 10/31：日軍憲兵抄錄美國產業         |

#### 報告 EW2-13 特種煙（毒氣）記載

報告的結論摘要（原文）：

> 採用日期：—；等級：A（僅 1 句）；與候選說法的差異：呂集團詳報只有 10/25 漢口東北渡河「特種煙利用」一句（超出本期範圍）；8–10 月本期內日方文件沒有

**日方文件**

> （只記句子與頁碼，不加解釋）
>
> - C11112073500 p038（轉錄第 448 行）：10/25 漢口東北渡河「特種煙利用ノ下ニ神速果敢ナル攻擊ヲ實施」〔Q1〕。未對照影像（未開影像）（p038；轉錄註「1行目…判讀不能」為另處）。此句日期超出 EW2 期間，但為本批唯一一句。
> - 呂集團前冊、後冊（8–10 月）、C11112057800、C11110671800：以「特種煙」「特殊煙」「毒」「瓦斯」「ガス」「赤筒」grep 全部 0 筆（指令：`LC_ALL=C command grep -n -E "特種煙|特殊煙|毒|瓦斯|ガス|赤筒|あか筒|きい" C11112073400.txt C11112073500.txt C11112057800.txt C11110671800.txt`，僅 1 筆命中即 Q1）。

**非日方**

> - FRUS：8/24 中方經大使照會，中國外交部電報轉述「北贛」司令報告日軍攻擊中使用毒氣〔Q2〕，國務卿 8/29 回函表關切〔Q3〕。國際聯盟：中方稱毒氣自馬當後在攻漢口期間多次使用〔Q4〕。
> - China Handbook：富池口、田家鎮、潢川一帶日軍使用毒氣（中方宣稱）〔Q5〕〔Q6〕〔Q7〕。

**引文**

| 代號 | 檔案:行號                            | 原文                                                                                                                                                                                                                                                                                                               | 說明                                                      |
| ---- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:448`         | “所在ノ小民船、次テ折(?)疊舟ヲ以テ特種煙利用ノ”                                                                                                                                                                                                                                                                    | 日方：10/25 特種煙（未對照影像）                          |
| Q2   | `frus/frus1938v03.txt:2254`          | “I have read with concern your note of August 24, 1938, quoting a telegram from the Chinese Ministry of Foreign Affairs in regard to a report from the Commander of Chinese forces in north Kiangsi to the effect that the Japanese forces used poison gases during a recent attack upon opposing Chinese troops.” | FRUS DOC 257（8/29 國務卿致王正廷）：中方指控（中方宣稱） |
| Q3   | `frus/frus1938v03.txt:2254`          | “I have read with concern your note of August 24, 1938”                                                                                                                                                                                                                                                            | 同上，8/24 照會                                           |
| Q4   | `frus/frus1938v03.txt:4366`          | “Communication states that after the first use of gas at Matang gas has continued to be used on many occasions up to and including present drive on Hankow.”                                                                                                                                                       | 國聯，日期 8/9 前後（FRUS 4366，中方宣稱）                |
| Q5   | `china-handbook-1943/part3.txt:1074` | “attacks, poison gas was extensively”                                                                                                                                                                                                                                                                              | 中方：富池口                                              |
| Q6   | `china-handbook-1943/part3.txt:1118` | “and the use of poison gas, the defenders”                                                                                                                                                                                                                                                                         | 中方：田家鎮                                              |
| Q7   | `china-handbook-1943/part3.txt:1157` | “enemy made extensive use of poison”                                                                                                                                                                                                                                                                               | 中方：潢川、商城一帶                                      |

**備註**

> FRUS DOC 228（:2007）附 Talbot 醫師對馬當戰場（江西南昌）「suspected gas cases」的檢驗報告，屬 7 月上旬，不屬 8–10 月，不列引文。

**各來源說法不同之處**

- 報告 EW4-06「與候選說法不同的地方」（原文）：時刻：呂集團 17:30、陸軍省 16:00（C）。海軍到達日：日方 10/25 夕、領事與年鑑 10/26（C）。候選「17:30」採呂集團（有逐時序列、有番號）；陸軍省版為公表文書。
- 報告 EW4-06「建議寫進資料的內容」（原文）：日期：1938-10-25（A）；時刻 17:30（呂集團，C 另一說 16:00）；標題：「日軍第 6 師團進入漢口東北角」；說明：石原支隊同日佔陽邏、10/26 水路到漢口東北部；海軍 10/25–26 到漢口。尚未確認：海軍到達日。
- 報告 EW4-09「與候選說法不同的地方」（原文）：候選以 Jacquinot 為難民區主角；本批指定來源（FRUS）查不到此人，只有「難民區委員會」。未取得 Jacquinot 的其他來源，不推論。
- 報告 EW4-09「建議寫進資料的內容」（原文）：日期：1938-10-25 至 10/31；標題：「日軍佔領漢口，外僑與難民區」；等級 A（FRUS 領事電報）。尚未確認：Jacquinot 與漢口難民區的關係（FRUS 無）。
- 報告 EW2-13「建議寫進資料」（原文）：不寫成「確認使用毒氣」。可寫「中方控訴（FRUS、China Handbook）」；日方文件僅 10/25 一句「特種煙」。等級 B（中方宣稱）；日方一句 A（但只是用詞，無「毒」字）。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 6 師團渡過漢口東北方的水流，10 月 25 日 17 時 30 分進入漢口東北角；陸軍省的概要寫 16 時占領漢口東北部。美國總領事的電報記，26 日日本驅逐艦等已抵漢口，日軍圍住前租界區各門要求入內；25 日的電報記約 100 名警察留下、聽命於難民區委員會。

- 說明（`certaintyNote`，原文照錄）：

> 詳報記當天渡河時「特種煙利用」，讀過的日軍文件裡只有這一句。進入時刻 17:30 與 16:00 兩說；海軍到達日：陸軍省的概要寫志摩部隊 25 日傍晚與海軍部隊一同到漢口附近，美國電報與年鑑記 26 日。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】說明把「約 100 名警察留下聽命於難民區委員會」併進「26 日…」的句子；這句出自 25 日 10 時電報（`frus/frus1938v03.txt:2817`），不是 26 日。（處理：摘要改為「25 日的電報記約 100 名警察留下…」；主持人對 :2817 複驗。）
- 【已處理】【低】「海軍到達日，日方記 25 日夕」：`jacar/C11110671800.txt:276-277` 的主詞是志摩部隊，寫的是「同日夕刻海軍部隊と共に漢口附近に到著」；報告 EW4-06 自己也說無法判定。（處理：說明改為「陸軍省的概要寫志摩部隊 25 日傍晚與海軍部隊一同到漢口附近」。）

**查不到的事**

- EW4-06：尚未確認：海軍到達日。
- EW4-09：尚未確認：Jacquinot 與漢口難民區的關係（FRUS 無）。

### 41. `wuchang-hanyang`（10/26–27）波田支隊進入武昌，高品支隊攻略漢陽

**資料寫了什麼**

- 日期：10 月 26 日至27 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jacar-11th-army-outline`、`china-year-book-1939`、`jm-179`。
- 地點：武昌、漢陽。

**依據**

對應的報告條目：EW4-07。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-07 波田支隊佔武昌（10/26）；高品支隊佔漢陽（10/27）

報告的結論摘要（原文）：

> **EW4-07**：10/26 波田支隊進入武昌；10/27 高品支隊佔漢陽｜等級：A；武昌時刻 C（05:00 對 08:00）；漢陽日 C（日方 10/27，年鑑 10/26）｜

**來源說法**

> - 呂集團：波田支隊在葛店突破後分三縱隊追擊，幾乎沒有受到抵抗，10/26 05:00 進入武昌 〔Q1〕，翌 10/27 以高品支隊攻略漢陽 〔Q2〕。
> - 陸軍省：先頭部隊 10/26 08:00 進武昌 〔Q3〕；高品部隊 10/27 在漢陽登陸，17:20 掃蕩完畢，三鎮攻略完成 〔Q4〕。11 軍概要：10/26 略武昌、高品支隊 10/27 占領漢陽 〔Q6〕（波田支隊 10/24 突破葛店 〔Q5〕）。JM-179：波田支隊主力 10/27 到漢陽 〔Q7〕。
> - 武昌入城時刻：呂集團 05:00、陸軍省 08:00（陸軍省可能指「先頭部隊」，不同口徑），列 C。
> - 非日方：年鑑（B）：武昌 10/26 清晨進入 〔Q8〕，「同日下午漢陽佔領完成」 〔Q9〕 〔Q10〕；日方 10/27，差一天，列 C，建議採日方（一手、有時刻 17:20）並註明年鑑說。Handbook 只寫 10/25 敵逼近武昌 〔Q14〕。領事電報（10/26 夜）：日軍當晚已完全佔據前德租界 〔Q11〕，10/27 部隊已在前俄、英租界駐紮 〔Q12〕（漢口側）；10/26 19:00 日軍圍住前租界區要求入內 〔Q13〕。
> - 第二軍：石原支隊 10/31 在漢陽集結 〔Q15〕，並任漢陽警備 〔Q16〕。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                                         | 說明                                                                        |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:478`                               | 「ト敵ノ抵抗ヲ受クルコトナク二十六日〇五〇〇武昌ニ」                                                         | 波田 10/26 05:00 入武昌（已對照影像 C11112073500 p041）                     |
| Q2   | `jacar/C11112073500.txt:479`                               | 「進入シ翌二十七日高品支隊ヲ以テ漢陽ヲ攻略ス」                                                               | 10/27 高品支隊攻略漢陽（已對照影像 C11112073500 p041）                      |
| Q3   | `jacar/C11110671800.txt:286`                               | 「華容鎭を二十五日葛家店を相次いで屠り二十六日八時其の先頭部隊は早くも武昌に進入引續」                       | 陸軍省：10/26 08:00 先頭入武昌（接上行）（已對照影像 C11110671800 p016）    |
| Q4   | `jacar/C11110671800.txt:287`                               | 「き掃蕩を實施、高品部隊は二十七日漢陽に上陸し十七時二十分同市の掃蕩を終了、茲に待望」                       | 陸軍省：高品 10/27 漢陽登陸，17:20 掃蕩完畢（已對照影像 C11110671800 p016） |
| Q5   | `jacar/C11112057800.txt:113`                               | 「隊ハ十月二十四日葛店附近ノ陣地ヲ突破シ二十六」                                                             | 11 軍概要：波田 10/24 突破葛店（已對照影像 C11112057800 p008）              |
| Q6   | `jacar/C11112057800.txt:114`                               | 「日武昌ヲ略シ高品支隊亦二十七日漢陽ヲ占領シ」                                                               | 11 軍概要：10/26 武昌、10/27 漢陽（已對照影像 C11112057800 p008）           |
| Q7   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2116` | 「strength of tpe Hata Detachment reached Hanyang on the 27th and」                                          | JM-179：波田支隊主力 10/27 到漢陽                                           |
| Q8   | `china-year-book-1939/China_Year_Book_1939.txt:75277`      | 「entered early on the morning of October 26,」                                                              | 年鑑：武昌 10/26 清晨（B）                                                  |
| Q9   | `china-year-book-1939/China_Year_Book_1939.txt:75278`      | 「and during that afternoon the occupation of」                                                              | 年鑑：同日下午（B）                                                         |
| Q10  | `china-year-book-1939/China_Year_Book_1939.txt:75279`      | 「Hanyang was completed. The navy had」                                                                      | 年鑑：漢陽佔領完成（B）                                                     |
| Q11  | `frus/frus1938v03.txt:2940`                                | 「By nightfall yesterday they were in full possession of the ex-German Concession.」                         | 領事：10/26 夜日軍佔前德租界（漢口）                                        |
| Q12  | `frus/frus1938v03.txt:2940`                                | 「They now have troops billeted in the ex-Russian and ex-British Concessions.」                              | 領事：10/27 日軍駐前俄、英租界（漢口）                                      |
| Q13  | `frus/frus1938v03.txt:2916`                                | 「The Japanese Army is all around the ex-Concession area and are demanding admission at the various gates.」 | 領事：10/26 19:00 日軍在前租界區各門要求入內                                |
| Q14  | `china-handbook-1943/part3.txt:1092`                       | 「October 25, the enemy was approaching」                                                                    | Handbook：10/25 敵逼近武昌（B）                                             |
| Q15  | `jacar/C11111014700-015100.txt:457`                        | 「支隊ハ三十一日漢陽ニ集結スルト共ニ各一部ヲ以テ蔡甸、黄陵磯及漢川等」                                       | 第二軍：石原支隊 10/31 漢陽集結（已對照影像 C11111015000 p006）             |
| Q16  | `jacar/C11111014700-015100.txt:490`                        | 「石原支隊ハ漢陽ノ警備ニ任スルノ外漢」                                                                       | 第二軍：石原支隊任漢陽警備（已對照影像 C11111015100 p004）                  |

**各來源說法不同之處**

- 報告 EW4-07「與候選說法不同的地方」（原文）：候選「10/26 武昌、10/27 漢陽」與日方一致；年鑑把漢陽放在 10/26 下午（C）。武昌入城時刻 05:00 對 08:00（C）。
- 報告 EW4-07「建議寫進資料的內容」（原文）：日期：武昌 1938-10-26（A，時刻 C）；漢陽 10/27（A，C 另一說 10/26）；標題：「武昌、漢陽相繼陷落」。尚未確認：武昌進入時刻。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，波田支隊 10 月 26 日 5 時進入武昌，27 日以高品支隊攻略漢陽；陸軍省的概要記武昌 26 日 8 時、漢陽 27 日 17 時 20 分掃蕩完畢。《中國年鑑》記武昌 26 日清晨被進入，漢陽 26 日下午占領完成。

- 說明（`certaintyNote`，原文照錄）：

> 武昌進入時刻 5 時與 8 時兩說（後者可能指先頭部隊）；漢陽 27 日（日方）與 26 日（年鑑）。座標是區的中心點，近似。

**與報告核對的發現**

- 逐句對照報告與全文，沒有發現。

**查不到的事**

- EW4-07：尚未確認：武昌進入時刻。

### 42. `yuehan-railway-cut`（10/27–28）粵漢線被切斷，第 101 師團攻略德安

**資料寫了什麼**

- 日期：10 月 27 日至28 日（`startDay`、`endDay`）。可信度：`disputed`。
- 來源代號（`sourceIds`）：`jacar-11th-army-report`、`jacar-army-ministry-wuhan-outline`、`jm-179`、`jacar-11th-army-outline`、`china-year-book-1939`。
- 地點：賀勝橋、咸寧、德安（江西）。

**依據**

對應的報告條目：EW4-08。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-08 第 9 師團賀勝橋、咸寧斷粵漢線（10/27）；第 101 師團德安（10/27）

報告的結論摘要（原文）：

> **EW4-08**：10/27 第 9 師團 17:00 到賀勝橋、第 27 師團 14:40 到橫溝橋斷粵漢線；第 101 師團 10/27 佔德安；10/28 咸寧｜等級：A；德安日 C（日方 10/27，年鑑 10/26）｜第二軍文件裡的「德安」是安陸，不是江西德安

**來源說法**

> - 呂集團：第 9 師團 10/27 17:00 到賀勝橋、斷粵漢線 〔Q1〕 〔Q2〕；第 27 師團 10/27 14:40 到橫溝橋附近、斷粵漢線 〔Q3〕 〔Q4〕，10/28 攻略咸寧 〔Q5〕。陸軍省：10/27 14:40 橫溝橋（咸寧東北方 12 粁）斷粵漢線 〔Q6〕 〔Q7〕。JM-179：第 9 師團 10/27 到賀勝橋斷粵漢線 〔Q8〕 〔Q9〕（第 27 師團同日在咸寧以東斷線，行文在下一行，OCR 破碎，未引）。
> - 第 101 師團：10/18 進德安川之線，10/24 夜以主力從德安北方渡河 〔Q18〕 〔Q19〕，10/27 攻略德安 〔Q10〕，10/30 夜敵退 〔Q20〕；陸軍省：10/27 12:30 突入德安縣城東北角，傍晚完全攻略 〔Q12〕；11 軍概要 〔Q11〕；JM-179 〔Q13〕。年鑑（B）：Teian 守到 10/26 被攻陷 〔Q14〕 〔Q15〕，與日方差一天，列 C，採 10/27。
> - 重要的同名陷阱：第二軍（江北）文件裡的「德安（安陸）」是湖北安陸，10/26 午後第 10 師團岡田支隊到達 〔Q16〕 〔Q17〕，不是江西德安。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                                                   | 說明                                                                                                        |
| ---- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112073500.txt:519`                               | 「向フ突進ヲ繼續シ二十七日一七〇〇遂ニ賀勝」                                           | 9D 10/27 17:00 到賀勝橋（行首「向フ突進ヲ繼續シ二十七日一七〇〇遂ニ賀勝」）（已對照影像 C11112073500 p045） |
| Q2   | `jacar/C11112073500.txt:520`                               | 「橋ニ進出粵漢線ヲ遮斷セリ、爾後師團ハ賀勝」                                           | 斷粵漢線（已對照影像 C11112073500 p045）                                                                    |
| Q3   | `jacar/C11112073500.txt:533`                               | 「於テ當面ノ敵ヲ擊破シツツ前進シ二十七日一四四〇」                                     | 27D 10/27 14:40（已對照影像 C11112073500 p046）                                                             |
| Q4   | `jacar/C11112073500.txt:534`                               | 「横溝橋附近ニ進出粵漢線ヲ遮斷ス 次テ師團」                                            | 橫溝橋附近斷粵漢線（已對照影像 C11112073500 p046）                                                          |
| Q5   | `jacar/C11112073500.txt:538`                               | 「ハ南方ニ向ヒ追擊ヲ續行シ二十八日咸寧ヲ攻略」                                         | 27D 10/28 攻略咸寧（已對照影像 C11112073500 p047）                                                          |
| Q6   | `jacar/C11110671800.txt:293`                               | 「力は概ね前記諸隊の進路を金牛鎭方面に轉進し二十五日同地南方地區を經て二十七日十四時」 | 陸軍省：金牛鎮轉進、10/25 經其南方、10/27 14:40（已對照影像 C11110671800 p016）                             |
| Q7   | `jacar/C11110671800.txt:294`                               | 「四十分横溝橋(咸寧東北方十二粁)附近に於て粤漢線を遮斷した」                           | 橫溝橋（咸寧東北 12 粁）斷粵漢線（已對照影像 C11110671800 p016）                                            |
| Q8   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2100` | 「24th, broke through on the 26th, and, on the 27th, advanced to」                     | JM-179：9D 10/24 攻金牛附近、10/26 突破、10/27 到賀勝橋                                                     |
| Q9   | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2101` | 「Hoshengchiaochen and cut the Canton - Hankou railway.」                              | JM-179：斷粵漢線                                                                                            |
| Q10  | `jacar/C11112073500.txt:693`                               | 「區ヨリ渡河ヲ開始シ二十七日德安ヲ攻略シ次テ南」                                       | 101D 10/27 攻略德安（已對照影像 C11112073500 p062）                                                         |
| Q11  | `jacar/C11112057800.txt:127`                               | 「第百一師團ハ十月二十七日德安ヲ」                                                     | 11 軍概要：101D 10/27 德安（已對照影像 C11112057800 p009）                                                  |
| Q12  | `jacar/C11110671800.txt:300`                               | 「に成功し二十七日十二時三十分德安縣城東北角に突入掃蕩に移り夕刻迄に完全に之を攻略し」 | 陸軍省：10/27 12:30 突入德安縣城東北角（已對照影像 C11110671800 p017）                                      |
| Q13  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2201` | 「captured Tean on the 27th.」                                                         | JM-179：101D 10/27 佔 Tean                                                                                  |
| Q14  | `china-year-book-1939/China_Year_Book_1939.txt:75202`      | 「Teian, on the Kiukiang-Nanchang railway,」                                           | 年鑑：Teian（B）                                                                                            |
| Q15  | `china-year-book-1939/China_Year_Book_1939.txt:75203`      | 「apparently held out until October 26, when」                                         | 年鑑：守到 10/26 被攻陷（B）                                                                                |
| Q16  | `jacar/C11111014700-015100.txt:416`                        | 「十月二十四日第十師團岡田支隊應山ニ進出更ニ南進ヲ續ケテ二十六日午後」                 | 第二軍：10 師團岡田支隊 10/24 應山、10/26 午後（接下行）（已對照影像 C11111015000 p002）                    |
| Q17  | `jacar/C11111014700-015100.txt:417`                        | 「德安（安陸）ニ達ス遇(?)、河口鎭方面ニハ黄坡ヨリ北進セル第六師團岩崎」                | 第二軍：到「德安（安陸）」＝湖北安陸（已對照影像 C11111015000 p002）                                        |
| Q18  | `jacar/C11112073500.txt:690`                               | 「十、南潯線方面ニ於テハ第百一師團ハ十月十八日德安」                                   | 101D 10/18 德安川線（已對照影像 C11112073500 p062）                                                         |
| Q19  | `jacar/C11112073500.txt:692`                               | 「準備ノ下ニ二十四日夜暗ニ乘シ主力ヲ以テ德安北方地」                                   | 101D 10/24 夜渡河（已對照影像 C11112073500 p062）                                                           |
| Q20  | `jacar/C11112073500.txt:694`                               | 「方ニ向ヒ戰果擴張中ニ三十日夜當面ノ敵退却ヲ開」                                       | 101D 10/30 夜敵退（已對照影像 C11112073500 p062）                                                           |

**各來源說法不同之處**

- 報告 EW4-08「與候選說法不同的地方」（原文）：候選與日方一致。德安日期日方 10/27、年鑑 10/26（C），採 10/27。咸寧：10/28（呂集團）。
- 報告 EW4-08「建議寫進資料的內容」（原文）：日期：賀勝橋 1938-10-27 17:00（9D）、橫溝橋 10/27 14:40（27D）、德安 10/27（101D）、咸寧 10/28（A）；標題：「粵漢線被切斷」。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 戰鬥詳報記，第 27 師團 10 月 27 日 14 時 40 分到橫溝橋附近切斷粵漢線，28 日攻略咸寧；第 9 師團 27 日 17 時到賀勝橋切斷粵漢線。第 101 師團 27 日攻略（江西）德安；陸軍省記 12 時 30 分突入縣城東北角，傍晚完全攻略。《中國年鑑》寫德安看來守到 26 日才被攻下。

- 說明（`certaintyNote`，原文照錄）：

> 德安 27 日（日方）與 26 日（年鑑）兩說。第 2 軍文件裡的「德安」是湖北的安陸，不是這裡的江西德安。橫溝橋座標沒有取得。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【低】「《中國年鑑》記德安守到 26 日」：原文 `china-year-book-1939/China_Year_Book_1939.txt:75202-75204` 是「apparently held out until October 26, when it was stormed」，資料拿掉了 apparently。（處理：摘要改為「《中國年鑑》寫德安看來守到 26 日才被攻下」，保留 apparently 的意思。）

**查不到的事**

- 報告在這一條沒有另列。

### 43. `chiang-message`（10/31）蔣中正的退出武漢告全國國民書

**資料寫了什麼**

- 日期：10 月 31 日（`startDay`）。可信度：`confirmed`。
- 來源代號（`sourceIds`）：`chiang-message-1938-10-31`、`jacar-11th-army-outline`、`jacar-2nd-army-outline`、`china-handbook-1943`、`jm-179`。
- 地點：漢口。

**依據**

對應的報告條目：EW4-10、EW4-11、EW3-12。引文表從報告抄來，沒有改寫原文。

#### 報告 EW4-10 蔣中正 10/31〈為國軍退出武漢告全國國民書〉（南嶽）

報告的結論摘要（原文）：

> **EW4-10**：10/31 蔣中正〈為國軍退出武漢告全國國民書〉於南嶽｜等級：A｜三則關鍵語見 EW4-10

**來源說法**

> - 文告落款「中華民國二十七年十月三十一日湖南南嶽」 〔Q1〕。
> - 三則關鍵語：武漢雖失，亦將一無所用 〔Q2〕；敵人所得若非焦土即為空城 〔Q3〕；不可誤認為戰事失利與退卻 〔Q4〕；勝負關鍵不在武漢一地得失而在保持持久力量 〔Q6〕；保衛武漢的意義是阻滯西進、消耗實力 〔Q5〕。
> - 同期領事電報（A）：10/28 國民參政會開幕，蔣有訊息 〔Q7〕（10/29 發報，內容與 10/31 文告不同，只證明他同週有公開訊息）。

**引文**

| 代號 | 檔案:行號                                        | 原文                                                                     | 說明                                    |
| ---- | ------------------------------------------------ | ------------------------------------------------------------------------ | --------------------------------------- |
| Q1   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:4` | 「——中華民國二十七年十月三十一日湖南南嶽——」                             | 落款                                    |
| Q2   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7` | 「今後武漢雖已被敵人佔領，亦將一無所用」                                 | 文告：武漢一無所用                      |
| Q3   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7` | 「其所得者，若非焦土，即為空城」                                         | 文告：焦土或空城                        |
| Q4   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7` | 「決不可誤認為戰事之失利與退卻」                                         | 文告：不可誤認為失利與退卻              |
| Q5   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:6` | 「故保衛武漢軍事，其主要意義原在於阻滯敵軍西進，消耗敵軍實力」           | 文告：保衛武漢意義                      |
| Q6   | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7` | 「抗戰軍事勝負之關鍵，不在武漢一地之得失，而在保持我繼續抗戰持久之力量」 | 文告：勝負關鍵                          |
| Q7   | `frus/frus1938v03.txt:2985`                      | 「digest of message from Chiang Kai Shek」                               | FRUS：10/28 參政會，蔣的訊息（B，旁證） |

#### 報告 EW4-11 數字：日軍損失、日方宣稱的中方死亡與俘虜、中方宣稱與中方損失

報告的結論摘要（原文）：

> **EW4-11**：數字｜等級：A（各自歸屬一方）｜日方 11 軍「遺棄死體約十四萬三千、俘虜約九千五百」；戰死約七千、戰傷約一万九千；第二軍數字；中方 Handbook「敵傷亡二十萬以上」

**來源說法**

> - 日方第 11 軍（呂集團）整個武漢攻略作戰（「本作戰ノ間」，非僅 10/17–31）：敵遺棄死體約十四萬三千 〔Q1〕 〔Q2〕、俘虜約九千五百 〔Q2〕；我方損害戰死約七千名、戰傷約一万九千名 〔Q4〕（鹵獲火砲約三百七十門 〔Q3〕）。
> - 日方第二軍：武漢平地追擊作戰（約 10/22 起，大別山突破之後）：敵遺棄死體約一萬二千五百 〔Q5〕、俘虜約千百 〔Q6〕；我方戰死約百五十、負傷約四百、計約五百五十 〔Q7〕。大別山突破作戰：敵遺棄死體約一萬五千，我方戰死約千、負傷約三千四百、計約四千四百 〔Q10〕。武漢攻略全期：敵遺棄死體約五萬二千 〔Q8〕，我方戰死約二千三百、負傷約七千三百、死傷計約九千六百 〔Q9〕。（以上都是日方自己的數字，沒有第三方佐證，遺棄死體數的算法不明。）
> - 中方宣稱（B，戰後 1943 年政府出版品）：武漢會戰中敵方傷亡二十萬以上，十二個師團被補充五至六次 〔Q11〕；蔣文告只說敵人「死傷人數數十萬」 〔Q12〕（依上下文指敵方代價，我的解讀）。
> - 日本政府綜合統計（年鑑，B，全戰爭而非武漢）：到 11 月底中國死亡 200 萬、戰場遺棄 823,300，日方戰死 47,153 〔Q13〕 〔Q14〕 〔Q15〕。
> - 中方自身損失：Handbook part3 940–1182 與蔣文告都沒有給數字（查不到）；FRUS 領事電報沒有。

**引文**

| 代號 | 檔案:行號                                             | 原文                                                                     | 說明                                                                                     |
| ---- | ----------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11112057800.txt:132`                          | 「以上本作戰ノ間收メタル戰果ハ敵ノ遺棄死體約」                           | 11 軍：遺棄死體約（接下行）（已對照影像 C11112057800 p009）                              |
| Q2   | `jacar/C11112057800.txt:133`                          | 「十四萬三千俘虜約九千五百主要鹵獲品大小」                               | 11 軍：十四萬三千、俘虜約九千五百（已對照影像 C11112057800 p009）                        |
| Q3   | `jacar/C11112057800.txt:137`                          | 「火砲約三百七十門機關銃約一千五百五十梃ニシ」                           | 11 軍：鹵獲火砲約三百七十門（已對照影像 C11112057800 p010）                              |
| Q4   | `jacar/C11112057800.txt:138`                          | 「テ我カ損害ハ戰死約七千名戰傷約一万九千名」                             | 11 軍：我方戰死約七千、戰傷約一万九千（已對照影像 C11112057800 p010）                    |
| Q5   | `jacar/C11111014700-015100.txt:460`                   | 「敍上武漢平地ニ於ケル追擊作戰ノ間敵ニ與ヘタル損害ハ遺棄死体（約）一萬」 | 第二軍平地追擊：遺棄死體約一萬（接下行二千五百）（已對照影像 C11111015000 p006）         |
| Q6   | `jacar/C11111014700-015100.txt:461`                   | 「二千五百、俘虜約千百」                                                 | 第二軍：遺棄死體一萬二千五百、俘虜約千百（已對照影像 C11111015000 p006）                 |
| Q7   | `jacar/C11111014700-015100.txt:463`                   | 「我損害ハ戰死約百五十、負傷約四百、計約五百五十ナリ」                   | 第二軍：我損害戰死約百五十、負傷約四百（已對照影像 C11111015000 p006）                   |
| Q8   | `jacar/C11111014700-015100.txt:496`                   | 「武漢攻略戰全期ニ亘ル軍ノ總戰果ハ敵ノ遺棄死体約五萬二千、俘虜」         | 第二軍全期：遺棄死體約五萬二千（接下行俘虜）（已對照影像 C11111015100 p004）             |
| Q9   | `jacar/C11111014700-015100.txt:502`                   | 「損害ハ戰死約二千三百、負傷約七千三百、死傷計約九千六百ナリ」           | 第二軍全期：戰死約二千三百、負傷約七千三百、計約九千六百（已對照影像 C11111015100 p005） |
| Q10  | `jacar/C11111014700-015100.txt:390`                   | 「體約一萬五千及ヒ我損害ハ戰死約千負傷約三千四百計約四千四百ナリ」       | 第二軍大別山：遺棄死體約一萬五千（行末），我損害（已對照影像 C11111014900 p016）         |
| Q11  | `china-handbook-1943/part3.txt:948`                   | 「200,000 casualties, his twelve divisions,」                            | Handbook：敵傷亡二十萬以上（中方宣稱）                                                   |
| Q12  | `zh-wikisource/為國軍退出武漢告全國國民書.txt:7`      | 「其消耗時間五閱月，死傷人數數十萬」                                     | 蔣文告：死傷人數數十萬                                                                   |
| Q13  | `china-year-book-1939/China_Year_Book_1939.txt:75550` | 「number of Chinese dead was put at 2,000,000,」                         | 年鑑：日本 12/27 聲明，中國死亡 200 萬                                                   |
| Q14  | `china-year-book-1939/China_Year_Book_1939.txt:75551` | 「of whom 823,300 were left on the battlefields.」                       | 年鑑：其中戰場遺棄 823,300                                                               |
| Q15  | `china-year-book-1939/China_Year_Book_1939.txt:75552` | 「Japanese killed numbered 47,153.」                                     | 年鑑：日方戰死 47,153                                                                    |

#### 報告 EW3-12 第 2 軍司令部進入漢口；第 2 軍的損失與戰果（1938-11-03）

報告的結論摘要（原文）：

> 採用日期：11/3 入漢口；等級：A；與候選說法的差異：數字皆日方說法：戰果死體約 52,000，我方戰死約 2,300、負傷約 7,300

**來源說法**

> - 「軍司令部ハ十一月三日漢口ニ入ル」〔Q1〕；11/1 軍下令各兵團殘敵掃蕩與新態勢〔Q9〕；11/3 前後第 2、第 11 軍大致結束追擊（JM-179）〔Q10〕。行動目録（線索）11/3 軍司令官宮殿下漢口御前進〔Q11〕。
> - 日方戰果（全作戰期間，第 2 軍）：敵遺棄死體約 52,000、俘虜約 2,300，重砲約 60、野山砲約 90、其他火砲約 90（火砲約 240）〔Q2〕〔Q4〕；我方損害：戰死約 2,300、負傷約 7,300、死傷計約 9,600〔Q3〕。這是日方（第 2 軍司令部）的說法，不是中方損失的獨立統計。
> - 各階段（日方說法）：光州商城作戰：敵遺棄約 12,000、我方戰死約 550、負傷約 2,500〔Q5〕；信陽攻略戰：我方戰死約 550、負傷 1,560〔Q6〕；大別山突破：我方戰死約 1,000、負傷約 3,400（EW3-09 Q22）；武漢平地追擊：我方戰死約 150、負傷約 400〔Q8〕。四段戰死相加約 2,250，與全期 2,300 大致相符，是我加總的，來源沒有這句。
> - 非日方：China Handbook 寫日軍 10/25 進入漢口（中方）〔Q12〕，這是第 11 軍與派遣軍層級的入城（見其他分組），與第 2 軍司令部 11/3 不是同一件事，不當矛盾。
> - 疾病：見 EW3-13。

**引文**

| 代號 | 檔案:行號                                                  | 原文                                                               | 說明                                                                                                  |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Q1   | `jacar/C11111014700-015100.txt:495`                        | 軍司令部ハ十一月三日漢口ニ入ル                                     | 11/3 第 2 軍司令部入漢口（C11111015100 p004；已對照影像）                                             |
| Q2   | `jacar/C11111014700-015100.txt:496`                        | 武漢攻略戰全期ニ亘ル軍ノ總戰果ハ敵ノ遺棄死体約五萬二千、俘虜       | 全期戰果：遺棄死體約 52,000（C11111015100 p004；已對照影像）                                          |
| Q3   | `jacar/C11111014700-015100.txt:502`                        | 損害ハ戰死約二千三百、負傷約七千三百、死傷計約九千六百ナリ         | 日方損害：戰死約 2,300、負傷約 7,300（C11111015100 p005；已對照影像）                                 |
| Q4   | `jacar/C11111014700-015100.txt:497`                        | 約二千三百、鹵獲品重砲約六十、野山砲約九十、其他ノ火砲約九十（火砲 | 俘虜約 2,300、鹵獲（C11111015100 p004；已對照影像）                                                   |
| Q5   | `jacar/C11111014700-015100.txt:185`                        | 三等ニシテ我カ損害ハ戰死約五百五十、負傷約二千五百                 | 光州商城作戰：我方戰死約 550、負傷約 2,500（C11111014800 p009；已對照影像）                           |
| Q6   | `jacar/C11111014700-015100.txt:290`                        | 負傷千五百六十                                                     | 信陽攻略戰：負傷 1,560（上行：我損害戰死約五百五十）（C11111014900 p008；已對照影像）                 |
| Q8   | `jacar/C11111014700-015100.txt:463`                        | 車約五十ニシテ我損害ハ戰死約百五十、負傷約四百、計約五百五十ナリ   | 武漢平地追擊：我方戰死約 150、負傷約 400（C11111015000 p006；已對照影像）                             |
| Q9   | `jacar/C11111014700-015100.txt:465`                        | 武漢平地ニ於ケル追擊作戰進捗ニ伴ヒ軍ハ十一月一日各兵團ニ對シ爾後   | 11/1 軍令各兵團（C11111015000 p006；已對照影像）                                                      |
| Q10  | `jm/JM-179_Central_China_Area_Ops_Record_1937-41.txt:2450` | The 2d and 11th Armies ended their pursuit operations              | JM-179：第 2、第 11 軍分別於 11/3、11/11 前後結束追擊（續行「about 3 and 11 November respectively」） |
| Q11  | `jacar/C11111015200.txt:100`                               | 軍一般｜11/3｜軍司令官宮殿下／漢口御前進                           | 行動目録（線索）：11/3 軍司令官到漢口（C11111015200 p004；未對照影像）                                |
| Q12  | `china-handbook-1943/part3.txt:1180`                       | Hankow on October 25.                                              | China Handbook（中方）：日軍 10/25 進入漢口（上行 `according to plan. The enemy entered`）            |

**各來源說法不同之處**

- 報告 EW4-10「與候選說法不同的地方」（原文）：無差異。
- 報告 EW4-10「建議寫進資料的內容」（原文）：日期：1938-10-31；地點：南嶽（座標未取得，在地圖範圍外，北緯約 27.3 度，這是我的記憶，未查證）；標題：「蔣中正發表退出武漢告全國國民書」；等級 A。
- 報告 EW4-11「與候選說法不同的地方」（原文）：候選的「中方 200,000」來自 Handbook（中方宣稱）；日方 143,000 是日方宣稱，兩者量級差很多，互相無法驗證，兩者都要明寫「某方宣稱」，不要選邊。11 軍與第二軍的數字涵蓋期間不同（11 軍＝整個武漢攻略；第二軍有三組），不可相加。
- 報告 EW4-11「建議寫進資料的內容」（原文）：等級 A（數字確實出自該文件，一手；數字本身是日方宣稱）；每個數字註明「日方宣稱」。尚未確認：11 軍數字涵蓋的起迄日。
- 報告 EW3-12「與候選說法不同的地方」（原文）：11/3 成立（A；JM-179 只寫追擊結束約 11/3，沒有直接寫入城）。數字全部是日方說法。China Handbook 的 10/25 是別的部隊，不與 11/3 衝突。中方對第 2 軍方面的損失統計：查不到（本機只有 China Handbook 的少數宣稱，如「殺敵 5,000 餘」，見 EW3-07）。
- 報告 EW3-12「建議寫進資料的內容」（原文）：日期 1938-11-03，地點 漢口，「第 2 軍司令部入漢口」，A；戰果與損失寫在說明並標「日方說法」：遺棄死體約 52,000（日方稱）、我方戰死約 2,300、負傷約 7,300。

**資料採用的寫法**

- 摘要（`summary`，原文照錄）：

> 蔣中正的〈為國軍退出武漢告全國國民書〉落款 10 月 31 日湖南南嶽，說保衛武漢的意義在阻滯敵軍西進、消耗實力，敵人所得「若非焦土，即為空城」。日方：第 11 軍記作戰期間中方遺棄的屍體約 14 萬 3 千，日軍自己戰死約 7 千、戰傷約 1 萬 9 千；第 2 軍記全期戰死約 2,300。中方手冊說日軍傷亡 20 萬以上。

- 說明（`certaintyNote`，原文照錄）：

> 數字都是各方自己的說法，涵蓋期間不同，不相加也不比較。文告發自南嶽，不在地圖範圍內。本章時間之外：第 2 軍司令部 11 月 3 日進入漢口，第 11 軍記 11 月 11 日占領岳州。

**與報告核對的發現**

下面引的「摘要」「說明」句子是 `events.ts` 改寫前的舊文字；現在的文字見上面「資料採用的寫法」。

- 【已處理】【中】摘要「第 11 軍記遺棄死體約 14 萬 3 千、我方戰死約 7 千、戰傷約 1 萬 9 千」：`jacar/C11112057800.txt:132-133` 是「敵ノ遺棄死體」（中方的），:138 的「我カ損害」是日軍自己的；資料沒寫遺棄死體是誰的，「我方」易被讀成中方。14 萬 3 千涵蓋「本作戰ノ間」，第 2 軍 2,300 是武漢攻略戰全期（概要 :496、:502），摘要沒標。（處理：摘要寫明遺棄屍體是中方的、「日軍自己戰死…」，並標「作戰期間」「全期」。）

**查不到的事**

- EW4-11：尚未確認：11 軍數字涵蓋的起迄日。

<!-- prettier-ignore-start -->
## 漢口安全區（`hankou-safety-zone`）與決策點的依據（主持人自己讀的）

讀的是美國外交文書 1938 年第三卷（`/tmp/pf-wuhan-1938/fulltext/frus/frus1938v03.txt`）裡 1938 年 8 月 1 日到 10 月 17 日談漢口安全區的電報，下面每一封都整封讀過。等級 A（親自看過原文）；但中方與日方的說法都只見於美方的電報（日方照會是美方的英譯，蔣中正的答覆是英國大使對美國總領事的轉述）。

| 行號 | 電報 | 原文（節錄） | 用在哪裡 |
| --- | --- | --- | --- |
| 2041–2044 | 漢口總領事 Josselyn，8 月 1 日下午 3 時 | `A Committee composed of American, British, French, German, and Italian nationals has been working for some time on a plan for refugee zones in Hankow and Wuchang` ／ `The Committee have received provisional assurances from the Chinese side that their approval would be accompanied by compliance with this basic condition` | 背景：8 月間另有一個外僑委員會提難民區 |
| 2075 | 國務院致東京第 268 號，8 月 4 日下午 3 時 | `The Department desires that American officials scrupulously avoid any responsibility to the Chinese or Japanese for the observance by either of assurances given by the other` | 背景：國務院談難民區委員會時定的原則，不替任何一方遵守對方的保證負責 |
| 2296–2299 | 駐日大使 Grew 第 577 號，9 月 5 日下午 3 時 | `a note verbale dated September 3, received today, from the Foreign Office` ／ `the conditions under which the Imperial Army will not attack the specified area are that Chinese forces are not present within the said area; that absolutely no military advantage of the area be taken by the Chinese Army` ／ `as long as there are Chinese military forces or military emplacements within 1,000 meters from the outer edge of the established area at Hankow herein referred to, it is exceedingly difficult for the Imperial forces to bear responsibility for unforeseen damages` | 事件：日方 9 月 3 日照會的條件與 1,000 公尺 |
| 2336 | 重慶第 439 號（轉上海 9 月 8 日電） | `The British and French Ambassadors are considering what action they will take` ／ `whether you have made any representations on the subject to the Chinese authorities or whether you intend to make such representations` | 英法大使在考慮怎麼做，法國大使問美國大使的打算 |
| 2341–2342 | 駐華大使 Johnson（重慶）第 440 號，9 月 9 日正午 | `The erection of defence works in the two ex-concessions at Hankow which are under Chinese jurisdiction` ／ `the statement of the Wuhan garrison commander that these defences are being erected under orders of a higher military authority` ／ `it would be impossible for me to offer any guarantee whatever to the Chinese authorities` ／ `I am not disposed to go to the Chinese authorities about this matter and protest against steps which they are apparently taking for the protection of their own lives for I can offer no substitute. Unless the Department desires otherwise I propose to take no action with the Chinese, relying upon what we have already said to the Japanese about the location of American properties` | 決策點：當時的決定（不向中方交涉） |
| 2354–2356 | 國務院第 245 號，9 月 9 日下午 5 時 | `The Department believes that we should adopt the same attitude toward the Chinese authorities. Please give the Department your opinion as to whether we could with propriety specifically urge the Chinese authorities to avoid military activities in or adjacent to the specified area at Hankow` | 決策點：有人提出（國務院問可否促請中方） |
| 2369–2370 | 國務院第 247 號，9 月 10 日 | `Your 440 crossed Department’s 245 to you. Department would appreciate your further comment, especially in regard to an approach on general grounds to the Chinese authorities` | 同上；兩封電報在途中交錯 |
| 2375–2376 | Johnson 第 446 號，9 月 11 日正午 | `I do not see how we can ask Chinese authorities to avoid military activities adjacent to specified area at Hankow especially as Japanese advance may have the effect of driving fighting Chinese back into that adjacent area` ／ `if we were to attempt to carry out the Japanese conditions and were to fail as would be probable the danger to our nationals would be increased` | 大使的理由 |
| 2398–2399 | Johnson 第 447 號，9 月 13 日下午 4 時 | `it would be useless and inappropriate to ask the Chinese to conduct their military activities in a way to avoid endangering American life and property. The Chinese are on the defensive in the area in question` | 大使的理由 |
| 2406 | 漢口總領事，9 月 13 日 | `Mayor of Hankow informed me orally this morning that due to military necessity Chinese intend to erect defenses on the various foreign properties above Seven Mile creek` ／ `I replied I was sure that we could give no such assurances` | 做法「請日方不要利用江邊的油棧」：市長提出條件，總領事當場回絕 |
| 2411–2413 | Johnson 第 449 號，9 月 14 日上午 10 時 | `the responsible Chinese authorities are apparently prepared to refrain from defending a part of the river bank below Hankow which forms frontage of an American owned property` ／ `provided we will guarantee that hostile Japanese forces will not use property to land troops` ／ `suggests possible basis for request to Japanese to refrain from using property in question` ／ `I would like to have Department’s advice in instructing Hankow` | 做法「請日方不要利用江邊的油棧」：大使提出來請示 |
| 2417–2421 | 上海總領事 Lockhart 第 1222 號，9 月 14 日下午 2 時 | `On September 9 the British Ambassador instructed his representative at Hankow to inquire whether the Chinese were willing to accept in principle the Japanese conditions for the establishment of a safety zone. This inquiry was made in agreement with the French Ambassador.` ／ `Chiang Kai Shek has categorically rejected the proposal and has let it be known in unmistakable terms that there is no chance whatsoever of acceptance of the Japanese conditions` ／ `The report is not correct.` | 事件與決策點之後的旁白：英方詢問、蔣中正拒絕（轉述）；報上說英法大使「抗議」不確 |
| 2431–2435 | 國務院第 250 號，9 月 15 日下午 9 時 | `it would be entirely appropriate for you and the American Consul General at Hankow to exert every effort, as occasion offers, to keep before the Chinese authorities the location of American nationals and property to the end that the Chinese take measures to avoid, within the latitude indicated above, measures that would tend to endanger American lives and property` ／ `the isolated properties in question … should be regarded differently from the foreign residential and business area` ／ `That area from its beginning has been identified with foreign interests and administration and has been a special place set aside for foreign residence and business` ／ `if an American Government agency obtained and passed on such assurances, and if thereafter, in the stress of fighting, advantage were unfairly taken by either side … American authorities … would have the responsibility of an unfortunate association with the matter` ／ `it would not be advisable that American authorities make an approach to the Japanese on the basis indicated` | 國務院最後的指示；旁白「從一開始就劃給外國人居住、做生意的地區」；做法「請日方不要利用江邊的油棧」：國務院認為不宜 |
| 2495 | Grew 第 623 號，9 月 27 日 | `unable to accept any responsibility towards either party to the present hostilities in respect of any action or undertaking of the other party` | 英國的答覆也不替任何一方負責 |
| 2691–2695 | Grew 第 672 號，10 月 17 日下午 3 時 | `a note verbale dated October 14, received October 16` ／ `even if a lack of concurrence and cooperation on the part of the Chinese authorities should unhappily prevent the implementation of the arrangement` ／ `there will be, of course, no change in the policy followed up to the present` | 旁白：日方 10 月 14 日的照會 |

### 寫成事件時的取捨

- 事件日期取 9 月 3 日（日方照會的日期）到 9 月 15 日（國務院第 250 號），可信度標 `reported`：事情只見於美方電報，中日兩方的話都是轉述或譯文。
- 「指定區域」的範圍寫在 1937 年 12 月 13 日大使館第 33 號（第 440 號提到），這一章沒有讀那一封，所以地圖上只標漢口，不畫範圍。
- `Wuhan garrison commander` 譯成「武漢守軍的司令」，電報沒有寫姓名，資料也不補。
- 8 月 1 日的「難民區委員會」（外僑私人組成）與 9 月的「安全區」（日方 1 月、9 月照會裡的指定區域）在電報裡是兩件事，事件只寫後者，前者只在這份文件當背景。

### 決策點（導覽第 `safety-zone` 站）

問的是：9 月 9 日，駐華大使詹森（Nelson T. Johnson，在重慶）要不要為舊租界裡的防禦工事向中國當局交涉。

| 做法 | 標示 | 依據 |
| --- | --- | --- |
| 不向中方交涉，只靠已經告訴日方的美國人與財產位置 | 當時的決定 | 第 440 號（2342 行）：`I propose to take no action with the Chinese`；第 446、447 號維持同樣的看法 |
| 促請中國當局不要在指定區域內或鄰近作軍事活動 | 有人提出，不是當時的決定 | 國務院第 245 號（2356 行）問「可否」、第 247 號（2370 行）再問；第 250 號（2435 行）認為遇有機會時讓中方知道美國人與財產的位置是適當的。國務院的話是詢問與指示，不是命令大使抗議 |
| 請日方不要利用江邊的美國油棧，換中方不在那裡築工事 | 有人提出，不是當時的決定 | 這是 9 月 13 至 15 日的事，講的是指定區域以外、江邊的美國油棧（Standard Oil、Texas Company）：漢口市長 13 日提出條件（2406 行），總領事當場說不能給這種保證；詹森第 449 號（2413 行）說這也許可以作為要求日方不利用該處的基礎，請國務院指示；國務院第 250 號第 2、3 段（2435 行）認為不宜。2026-12-06 以前這一列標成「讀過的來源裡沒有人這樣提出」，是漏讀了第 449 號與第 250 號的第 2、3 段，查證助手指出後主持人重讀這幾封改正。整個指定區域由美國替中日雙方作保，在讀過的電報裡沒有人提出；國務院 8 月 4 日（2075 行）談外僑提的難民區時，就要美國官員不替任何一方遵守對方的保證負責。2026-12-06 獨立驗證後改了兩處：做法的標題原寫「由美方居中，替江邊的美國油棧向日方取得保證」，但第 449 號寫的是「request to Japanese to refrain from using property」，電報裡沒有人說日方會給保證（「取得保證」出自國務院第 250 號對假設情況的說法），所以標題改成照第 449 號寫；8 月 4 日那一句原先沒有說明談的是另一件事（難民區委員會），已補上 |
<!-- prettier-ignore-end -->

## 資料寫入後的複查與處理（2026-12-06）

43 個節點寫入 `events.ts` 後，我把資料的摘要與說明逐句對照報告與全文，找到 46 筆差異（中 12、低 34；原稿在 `/tmp/pf-wuhan-1938/agents/WDOCS1-findings.md`）。主持人依這份發現改了 `events.ts`（座標沒動）。這一節記每一筆怎麼處理；逐事件各節的「與報告核對的發現」也已標上處理結果。

處理結果：已處理 40、未採用 6（共 46 筆）；另有複查時新發現 1 筆（N-1），已處理。「未採用」的都是不確定項、或問題在報告而不在資料，資料不改。

主持人自己對原文複驗的：M-1、M-2、M-3、M-4（兩處）、H-1、H-2、H-3、H-4（JM-179:1444 與 JM-70:1630-1631）、L-05（概史 :244）、L-12（萬家嶺 8 日）、L-30（22 日）、L-31（25 日電報 :2817）。其餘是助手回報；改過的句子我另外逐句對原文複查，結果在「複查改過的句子」一段。

| 編號 | 事件                       | 嚴重度       | 誰查的             | 處理   | 現在的資料怎麼寫／為何不改                                                                                                                                                                                                                                                                                    |
| ---- | -------------------------- | ------------ | ------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M-1  | `monocacy`                 | 中           | 主持人對原文複驗   | 已處理 | 摘要拆成 7/30 會見、7/31 來信；「艦長的理解是命令出自陸軍」放說明（8/1 回報）。                                                                                                                                                                                                                               |
| M-2  | `war-areas`                | 中           | 主持人對原文複驗   | 已處理 | 說明改「三份都沒有寫…手冊人名錄則寫陳誠 1938 年兼第九戰區司令長官」；`sourceIds` 補手冊。                                                                                                                                                                                                                     |
| M-3  | 全章（anqing 等 7 個事件） | 中           | 主持人對原文複驗   | 已處理 | 全章「公表」改「陸軍省的概要」，現在 `events.ts` 裡 `公表` 為 0 處。                                                                                                                                                                                                                                          |
| M-4  | `hankou-prepared`          | 中           | 主持人對原文複驗   | 已處理 | 專論與概史分開寫；「中國派遣軍」改「中支那派遣軍」。                                                                                                                                                                                                                                                          |
| M-5  | `tongcheng-qianshan`       | 中（不確定） | 助手回報           | 未採用 | 不確定是否指潛山；不補年鑑 Tsienshan 一句。                                                                                                                                                                                                                                                                   |
| H-1  | `mahuiling`                | 中           | 主持人對原文複驗   | 已處理 | 改「藤岡、寺垣等部隊」。                                                                                                                                                                                                                                                                                      |
| H-2  | `xingzi`                   | 中           | 主持人對原文複驗   | 已處理 | 摘要改為 20 日是陸戰隊上陸、攻略日不明；起日仍 `aug(20)`，終日 `aug(21)`。                                                                                                                                                                                                                                    |
| H-3  | `huangchuan`               | 中           | 主持人對原文複驗   | 已處理 | 說明改為 18 日只有行動目錄一筆、19 日沒有。                                                                                                                                                                                                                                                                   |
| H-4  | `canton`                   | 中           | 主持人對原文複驗   | 已處理 | 摘要與說明都改「兩份戰後專論」記 21 日。                                                                                                                                                                                                                                                                      |
| H-5  | `chiang-message`           | 中           | 助手回報           | 已處理 | 摘要寫明遺棄屍體是中方的、「日軍自己」戰死戰傷，標「作戰期間」「全期」。                                                                                                                                                                                                                                      |
| H-6  | `hankou-safety-zone`       | 中           | 助手回報           | 已處理 | 改「詹森 9 日向國務院表示，除非另有指示，不打算向中方交涉」。                                                                                                                                                                                                                                                 |
| H-7  | `hankou-safety-zone`       | 中           | 助手回報           | 已處理 | 改「他 9 日令駐漢口的代表去問中方」。                                                                                                                                                                                                                                                                         |
| L-01 | `armies-formed`            | 低           | 助手回報           | 已處理 | 標題改「戰鬥序列下令、第 2 軍改隸」。                                                                                                                                                                                                                                                                         |
| L-02 | `armies-formed`            | 低           | 助手回報           | 已處理 | 拿掉「大本營」。                                                                                                                                                                                                                                                                                              |
| L-03 | `madang`                   | 低           | 助手回報           | 已處理 | 標題改「占領香口與馬當要塞」。                                                                                                                                                                                                                                                                                |
| L-04 | `madang`                   | 低           | 助手回報           | 已處理 | 說明補陸軍省寫 23 日出航。                                                                                                                                                                                                                                                                                    |
| L-05 | `madang`                   | 低           | 主持人對原文複驗   | 已處理 | 說明改「安慶西南約 40 公里」。                                                                                                                                                                                                                                                                                |
| L-06 | `war-areas`                | 低           | 助手回報           | 已處理 | 刪「8 月時」。                                                                                                                                                                                                                                                                                                |
| L-07 | `tongcheng-qianshan`       | 低           | 助手回報           | 已處理 | 拿掉引號。                                                                                                                                                                                                                                                                                                    |
| L-08 | `tongcheng-qianshan`       | 低           | 助手回報           | 未採用 | 不補「兩地」一句。                                                                                                                                                                                                                                                                                            |
| L-09 | `gutang-landing`           | 低（不確定） | 助手回報           | 未採用 | 影像件不在 `sources.ts`，無法開全文，備查。                                                                                                                                                                                                                                                                   |
| L-10 | `mahuiling`                | 低           | 助手回報           | 已處理 | 「專論同」改為專論記兩者 3 日占領。                                                                                                                                                                                                                                                                           |
| L-11 | `xingzi`                   | 低           | 助手回報           | 已處理 | 補「大致」。                                                                                                                                                                                                                                                                                                  |
| L-12 | `wanjialing`               | 低           | 主持人對原文複驗   | 已處理 | 改「8 日軍令」。                                                                                                                                                                                                                                                                                              |
| L-13 | `wanjialing`               | 低           | 助手回報           | 已處理 | 已標「專論說」；同一句後半的歸屬問題見 N-1，也已改。                                                                                                                                                                                                                                                          |
| L-14 | wanjialing、qichun         | 低           | 助手回報           | 已處理 | qichun 已加「依地名查證文件」並刪「日方文件指」；wanjialing 座標改取德安正西 18 公里，說明依詳報「德安西方十八粁」重寫。                                                                                                                                                                                      |
| L-15 | `fuchikou`                 | 低           | 助手回報           | 已處理 | `endDay` 改 `oct(4)`。                                                                                                                                                                                                                                                                                        |
| L-16 | `tianjiazhen`              | 低           | 助手回報           | 已處理 | 補「艦砲」。                                                                                                                                                                                                                                                                                                  |
| L-17 | `ruoxi`                    | 低           | 助手回報           | 已處理 | 改「占有箬溪附近的要地」。                                                                                                                                                                                                                                                                                    |
| L-18 | `guangji`                  | 低           | 助手回報           | 已處理 | 改「各部隊」。                                                                                                                                                                                                                                                                                                |
| L-19 | `hankou-ordered`           | 低           | 助手回報           | 已處理 | 說明寫專論的地名「掃描辨識不清」，讀成岳陽。                                                                                                                                                                                                                                                                  |
| L-20 | `nanxun-railway`           | 低（不確定） | 助手回報           | 未採用 | 不能說兩份矛盾，備查。                                                                                                                                                                                                                                                                                        |
| L-21 | `across-the-dabie`         | 低           | 助手回報           | 已處理 | 說明補專論「26 日集中在黃安」。                                                                                                                                                                                                                                                                               |
| L-22 | `anlu`                     | 低           | 助手回報           | 已處理 | 改「邀擊西進的敵大部隊」。                                                                                                                                                                                                                                                                                    |
| L-23 | `anlu`                     | 低           | 助手回報           | 已處理 | 改「29 日與 31 日兩種寫法」。                                                                                                                                                                                                                                                                                 |
| L-24 | `dabie-mountains`          | 低           | 助手回報           | 已處理 | 說明補「新店南方地區」。                                                                                                                                                                                                                                                                                      |
| L-25 | `luoshan`                  | 低           | 助手回報           | 已處理 | 標題改「霖雨、補給不順」；說明補 22 日。                                                                                                                                                                                                                                                                      |
| L-26 | `fujinshan`                | 低           | 助手回報           | 已處理 | 補「另有一處寫死傷數百」。                                                                                                                                                                                                                                                                                    |
| L-27 | `xinyang`                  | 低（不確定） | 助手回報           | 未採用 | 資料與陸軍省相符，備查。                                                                                                                                                                                                                                                                                      |
| L-28 | `canton`                   | 低           | 助手回報           | 已處理 | 摘要不再用引號。                                                                                                                                                                                                                                                                                              |
| L-29 | `daye-echeng`              | 低           | 助手回報           | 已處理 | 說明的引號拿掉。                                                                                                                                                                                                                                                                                              |
| L-30 | `withdrawal`               | 低           | 主持人對原文複驗   | 已處理 | 改「美國的電報只寫 10 月 22 日朱德到漢口與他會談」。                                                                                                                                                                                                                                                          |
| L-31 | `hankou`                   | 低           | 主持人對原文複驗   | 已處理 | 改「25 日的電報記約 100 名警察留下」。                                                                                                                                                                                                                                                                        |
| L-32 | `hankou`                   | 低           | 助手回報           | 已處理 | 改寫成志摩部隊的記載。                                                                                                                                                                                                                                                                                        |
| L-33 | `yuehan-railway-cut`       | 低           | 助手回報           | 已處理 | 寫「看來守到 26 日」。                                                                                                                                                                                                                                                                                        |
| L-34 | `pursuit-to-hankou`        | 低           | 助手回報           | 未採用 | 資料沒錯，是報告引文的問題。                                                                                                                                                                                                                                                                                  |
| N-1  | `wanjialing`               | 低           | 撰寫本檔者（複查） | 已處理 | 改前的摘要「專論說 10 月 6 日以後被優勢的敵軍包圍，12 日被壓縮在東西約 1 公里、南北約 3 公里的圈內」：前半對上 JM-179:2162-2163，後半的 12 日圈內出自詳報 `jacar/C11112073500.txt:126-129`，JM-179:2162 附近沒有；主持人看過這兩處原文後拆開，後半改成「第 11 軍的戰鬥詳報記 12 日…」，導覽的同一句也跟著改。 |

編號：M／H 是原發現檔的中度發現，L-01 至 L-34 是低度發現依原發現檔列出的順序編；原發現檔也已加上同樣的編號。

**複查改過的句子**

把改前的文字（這份文件前一版照錄的摘要與說明）與現在的 `events.ts` 逐句比對，得到 51 句新增或改寫的句子、4 個改寫的標題，每句至少打開一處全文原文行；50 句對上，1 句部分對不上（萬家嶺，即 N-1，其後已改）。逐句結果在 `/tmp/pf-wuhan-1938/agents/WDOCS1-recheck.md`（沒有收進專案）。

**主持人在發現檔之外另外改的**

- `wanjialing`：座標改成德安正西 18 公里的推算點；摘要改「放棄了補給」（詳報 `jacar/C11112073500.txt:97`「補給ヲ斷念」）、「專論說 10 月 6 日以後被優勢的敵軍包圍」（JM-179:2162-2163）；說明的座標句改寫。
- `huangmei`：摘要寫 7 月 25 日早晨自潛山附近起攻擊前進（詳報 `jacar/C11112073400.txt:210`），另三份日方文件（專論 JM-179:1289、概史 `jacar/C13071348600.txt:363`、第 11 軍概要 `jacar/C11112057800.txt:32`）寫 24 日出發。
- `fuchikou`：說明「這一戰的毒氣只見於中方手冊」（手冊 `china-handbook-1943/part3.txt:1074`；日方文件全檔搜尋只有漢口的「特種煙」一句）。
- `chiang-message`：標題改「蔣中正的退出武漢告全國國民書」；來源檔（`zh-wikisource/為國軍退出武漢告全國國民書.txt:4`）只有落款日，沒有發表日。
- 漢口安全區那一節（主持人自己寫的）也在 2026-12-06 修改過（加第 449 號一列、第 250 號補引文、決策點表第三列改寫），這份文件已換成最新版。

## 地點與座標

- 事件的座標一律取自 `src/app/data/scenarios/wuhan-1938/cities.ts`（73 個地名），來源與查法見 [wuhan-place-names.md](wuhan-place-names.md)。報告裡各自建議的座標，與報告寫「座標未取得」的地方（Nominatim 被擋、維基數據限流），都以地名文件為準；地名文件與報告座標差超過 2 公里的列在該文件。
- 地圖範圍是東經 112.9–117.8、北緯 28.5–32.7；在範圍外發生的事（東京的大本營令、廣州失守、南嶽）不拿發生地當地點，放在它所針對的地方（多半是漢口），說明裡寫明是在哪裡發生的（`hankou-prepared`、`canton`、`chiang-message`、`armies-formed`）。
- 萬家嶺（`wanjialing`）的點是推算的：詳報寫面前山、萬家岑「共ニ德安西方十八粁」（`jacar/C11112073500.txt:118-119`），取德安正西 18 公里，座標 115.581、29.315；之前取的是今日紀念園一帶的點，2026-12-06 主持人改掉（細節見地名文件）。
- 位置沒有查到的地點（箬溪、香口、金橋、椿樹嵐等）不標點，事件的說明照實寫「位置沒有查到，地圖上沒有標」。

## 查不到與沒有採用的

下面彙整各報告自己列的「沒查到／不確定」與「未證實的線索」（照報告原文抄，沒有改寫）；報告裡「座標未取得」的各條，已由「地點與座標」一節取代。逐事件一節的「查不到的事」另有各事件的細項。

### EW1

**未證實的線索**

- 波田支隊的指揮官波田重一在 JM-179 與陸戰概史都寫為「Hata」「波田重一」；全名的羅馬字拼法（Hata Juichi）依 JM-179 OCR「Juichi nata」；沒有另行核對。
- 馬當、彭澤、香口的座標：來源在本機被限流，未取得。（照規定不寫沒有出處的座標。）
- 「Matang」與「馬頭鎮」同指一處：C11110671800 與 C13071348600 寫「馬頭鎭／馬頭鎮要塞」，JM-179 寫 Katang（OCR）／Matang，年鑑寫 Matung；這是我依對照的判斷，來源沒有逐字說明。
- 候選稱 6 月 15 日御前會議：維基百科等可能有記載，本批沒有找到出處，不採用。

**沒查到／不確定**

- 6 月 15 日御前會議：查不到。
- 李宗仁、白崇禧「代」：查不到。第九戰區長官是誰：JM-179、陸戰概史都沒寫。
- 安慶佔領日期的陸戰概史版本：C13071348600 p011 影像右端印刷掠過，日期讀不出。
- 7 月 5 日佔湖口：查不到。
- 第 6 師團因疫病與洪水停頓：只有年鑑對漢口整體攻勢的概括，無第 6 師團專屬記載。
- 陸戰概史轉錄中第 11 軍司令官寫「岡田寧次」，與 JM-179 的 Okamura 不同，影像未逐字核對。
- 馬當要塞是否為「江上封鎖線」的一部分，來源只寫要塞與水雷；「掃除封鎖線」的日期不確定（年鑑 7 月 3 日）。
- 地點座標：馬當、香口、彭澤（1938 縣城位置）未取得；九江為地級市中心點、小池口為車站點，只是近似。

### EW2

**未證實的線索**

- 薛岳為萬家嶺中方指揮、殲敵一萬餘等說法：候選清單自帶，**本機來源沒有**，只有 China Handbook「four regiments」。
- 「金官橋」：候選清單自帶，所有來源 grep 0 筆。

**沒查到／不確定**

- 伊東政喜負傷日期：查不到（C13031750700 僅看 p003、p019、p020）。
- 中方「萬家嶺大捷」殲敵數字、薛岳番號：本機只有 China Handbook 一句。
- 106D 損失數字、疾病減員數字：日方各件都沒寫。
- 座標：瑞昌、箬溪、萬家嶺、半壁山、德安、浠水、沙河（1938 位置）未取得；Nominatim 被擋（HTTP 629，同一網址試兩次即停），維基數據搜尋不穩。
- 第 11 軍戰鬥司令所 8/3 九江之後到 10/31 前往武昌之間，呂集團、C11112057800 無逐日位置，查不到（只有 7/20、7/22、8/3、10/31、11/8–13）。
- 影像：轉錄檔多數頁未打開影像；已開的頁見上。
- JM-179 `lS October` 為 OCR，未對照 PDF 原頁（JM 檔在本機只有文字）。

### EW3

**未證實的線索**

- 宋希濂部是「第 71 軍」：只在維基百科「富金山戰役」摘要看到（zh.wikipedia API 摘要寫「宋希濂率 71 軍堅守富金山陣地」）。本機來源只寫「宋希濂ノ率ル中央直系數師」與 Sung Hsi-lien。
- 張自忠部是「第 59 軍」、胡宗南部是「第 17 軍團」：來自候選清單與我的記憶，本機來源沒有番號。
- 「小界嶺戰役」在麻城境內，1938 年 8 月日軍自河南攻入湖北：維基百科摘要（zh）寫「1938 年 8 月」，與日方 10/24 越小界嶺不合，未核對，僅線索。
- 維基百科稱潢川「1913 年改光州為潢川縣」：僅線索，未找原文。

**沒查到／不確定**

- 本機沒有第 2 軍個別戰鬥詳報（只有概要與附圖），所以各日確切時刻、團級行動、中方部隊番號查不到。
- 柳林切斷京漢線的日期：概要轉錄是「三十(?)日夜」，影像字形疑為「六日」，但無第二個影像讀者；以 6718 與行動目録為準，仍需複查。
- 霍山 8/29（軍概要等）與 8/30（第 13 師團戰史、陸軍省版）：兩說並列。
- 沙窩、小界嶺、新店、富金山、柳林、河口鎮、廣水、平靖關、廬州（合肥）、舒城的今日座標：未取得（見各節）。Nominatim 在先成功 2 筆（葉集車站、安陸）後對所有請求回 `629 Unknown Error`；維基數據找不到對應條目。
- 廣水、孝感的佔領日期：沒有 A 級日期。
- 「與第 11 軍會合」的日期與地點：概要沒有寫成事件。
- 中方損失、中方部隊番號與撤退命令：本機沒有中方原始文件（《抗日戰史》、《申報》未取得）；只有 China Handbook 數句與 FRUS 兩份電報。
- C13071348600（陸戰概史）只轉錄到 p029，p030 以後「未轉錄」；信陽、麻城之後的內容靠軍概要。
- JM-178（本分組範圍 1154–1304 行）是華北方面軍 1937 年戰事（第 2 軍＝華北方面軍的另一個第 2 軍，與本章的第 2 軍不同），沒有可用內容，未引用。

### EW4

**未證實的線索**

- 蔣中正 10/24 離開漢口、經長沙到南嶽：這是我的記憶，指定來源只有 10/22 蔣在漢口的間接證據，沒有離開日期。
- 漢口難民區由饒家駒（Jacquinot）神父倡議：記憶，FRUS 無此名。
- 維基百科 10/25 至 27 日三鎮陷落說法：本批未用維基百科。

**沒查到／不確定**

- 蔣中正離開漢口的日期；中方「誰下令」撤出的原文。
- 撤退前破壞（焦土）的目擊記述與規模：只有年鑑 OCR 一句與蔣文告一句。
- Jacquinot 與漢口難民區：FRUS 全文無。
- 10/24 日軍對租界、安全區的陸軍指示原文：JM-179 與 JACAR 指定各件沒有。
- 中方自身傷亡數字。
- 河口鎮、竹瓦店、新店、南嶽座標：Nominatim／Wikidata 限流或查無，未取得。
- C11110671800:272 的「十時溠(?)口(信陽北方十粁)」：影像第二字看不清，地名與第 6 師團位置對不上，不引用。
- C11111014700-015100:385 的日期（影像為手寫圈起的「三十七日」之類，轉錄為「三十日」）：不引用。
- 第 11 軍司令部 10/17–10/30 所在地。
- 「石灰窯」與「黃石港」是否同一地：只有 C11110671800:284-285 並列。

### 資料決定不寫的（SPEC.md 與報告）

- 6 月 15 日御前會議：EW1-03 在 JM-179、全部 JACAR 轉錄、FRUS、年鑑、China Handbook 都查不到。資料只寫 6 月 18 日的準備命令。
- 中方的軍、師番號與人名：只有引文裡真的出現才寫（SPEC 第三節）；EW3 查過「第 71 軍」「第 59 軍」「第 17 軍團」，在讀過的來源裡都找不到。
- 毒氣：資料不寫成「確認使用毒氣」，只寫中方手冊說（EW2-13）；日方文件只有 10 月 25 日漢口東北渡河「特種煙利用」一句，寫進 `hankou` 的說明。
- 疾病減員的數字：第 11 軍沒有數字（EW2-14）；第 2 軍自己的數字寫進 `luoshan`（EW3-13）。
- 11 月以後：岳州 11 月 11 日、日本政府 11 月 3 日的聲明、第 2 軍司令部 11 月 3 日進漢口（EW4-12、EW3-12）在章節時間之外，只在最後一個節點的說明帶一句。
- 候選清單上沒有採用的項目與原因，見 [wuhan-events-candidates.md](wuhan-events-candidates.md) 第 8 部分。
