# 法國戰役一章：查證助手共用須知

你在替一個互動式歷史地圖專案（下面的路徑都從專案根目錄算起）做史料查證。
第二章是 **1940 年法國戰役，5 月 10 日至 6 月 4 日**（德軍入侵荷比盧、色當渡河、衝向海峽、阿拉斯、敦克爾克）。
專案的規矩是：畫面上每個事件、每筆部隊位置都要對得上「讀得到原文的來源」，查不到的照實標成估計或影片說法，**絕不編造**。

回報與文件一律用繁體中文、台灣用詞。

## 已經放在本機、可以直接搜尋的全文

資料夾：工作暫存區的 `src/`（交辦時給完整路徑）

| 檔案                                                                    | 內容                                                                                                                                           | 性質                                   | 線上網址                                                                              |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------- |
| `halder.txt`                                                            | 哈爾德日記，美軍英譯本（OCR，有雜訊：「II May」是 11 May，空格常是兩格）。1940-05-10 至 06-04 在第 13032 至 16500 行左右，每天一段，段首是日期 | 一手史料（德國陸軍總參謀長的每日記錄） | https://archive.org/details/HalderWarJournal                                          |
| `ellis-1.txt` … `ellis-23.txt`                                          | L. F. Ellis《The War in France and Flanders 1939–1940》（英國官方戰史，1953）第 1 至 23 章。第 3 章是 5/10–15，之後大致逐日                    | 官方戰史                               | https://ibiblio.org/hyperwar/UN/UK/UK-NWE-Flanders/UK-NWE-Flanders-N.html（N 是章號） |
| `ellis-Supp.txt`                                                        | 同書補充篇：德軍計畫與停止前進令，引用 A 集團軍群戰爭日誌                                                                                      | 官方戰史                               | …/UK-NWE-Flanders-Supp.html                                                           |
| `ellis-I.txt`、`ellis-II.txt`、`ellis-III.txt`                          | 同書附錄（戰鬥序列等）                                                                                                                         | 官方戰史                               | …/UK-NWE-Flanders-I.html 等                                                           |
| `doorman.txt`                                                           | P. L. G. Doorman《Military Operations in the Netherlands from 10th–17th May, 1940》（1944，荷蘭參謀軍官的記述），逐日                          | 當事國軍方記述                         | https://www.ibiblio.org/hyperwar/UN/Netherlands/Ops-1940/index.html                   |
| `belgium-1.txt` … `belgium-4.txt`、`belgium-A1.txt` … `belgium-A22.txt` | 比利時外交部《Belgium: The Official Account of What Happened 1939–1940》（1941）正文四章與附錄                                                 | 官方報告                               | https://www.ibiblio.org/hyperwar/UN/Belgium/Belgium_1939-40/Belgium-N.html            |

搜尋建議：`grep -n -i "關鍵字" 檔案`，再用 `sed -n '起,迄p'` 讀上下文。OCR 的空格不固定，搜尋多字詞時用 `-E "Sedan.{0,40}crossing"` 這類寫法。

## 可以上網補查，但有限制

- 可以用：官方機構網站、維基共享資源、HyperWar（ibiblio.org/hyperwar）、Internet Archive 上的政府出版品、London Gazette、作者自己公開的網站（例如 waroverholland.nl）。
- 維基百科可以當**線索**（找日期、地名原文、座標），但不能當唯一依據；只有維基百科支持的說法，可信度最多 B，並註明「僅維基百科」。
- **不要下載、不要保留任何受版權保護的書籍檔案**。不要用 libgen、Anna's Archive、Z-Library、Scribd 之類的網站，也不要從它們引用。現代商業出版的專書（Frieser、Doughty、Horne、Jackson、May、Sebag-Montefiore 等）不要去找全文；可以寫「某書據說有記載，未取得」。
- 不要繞過機器人驗證、登入牆或付費牆；遇到就記「被擋」。

## 引文與可信度

- 每個事實都要附**逐字引文**（原文語言，40 個英文字以內），並寫明出自哪個檔案的第幾行，或哪個網址。我會用 grep 抽查，找不到的引文會整項作廢。
- OCR 明顯的錯字可以在引文後用括號說明，但引文本身照檔案裡的樣子抄，不要自己改字。
- 可信度建議用這三級：
  - **A**：引文出自一手史料、官方戰史或官方報告，而且直接支持這個事實。
  - **B**：只有回憶性或二手來源、只有維基百科、或引文只間接支持。
  - **C**：可靠來源彼此說法不同；列出各說，並建議採用哪一個。
- 來源沒寫的就寫「查不到」，不要用常識或記憶補上日期、地點、番號、數字。你記得但找不到出處的，可以列在「未證實的線索」一節，清楚標明是記憶。

## 座標

- 一律用今日的經緯度（十進位度，小數三位），並寫明座標來源：優先用 `tools/.cache/ne_10m_populated_places_simple.geojson`（Natural Earth），查不到再用 OpenStreetMap Nominatim（`https://nominatim.openstreetmap.org/search?q=…&format=json&limit=1`，請求間隔至少一秒，User-Agent 用 `map-research/1.0`）。
- 地圖範圍是東經 0.3 至 8.8 度、北緯 48.5 至 53.6 度；範圍外的地點照記並註明「在地圖範圍外」。

## 譯名

台灣常見譯名，第一次出現時括號附原文：色當（Sedan）、迪南（Dinant）、默茲河（Meuse，荷語 Maas 馬士河）、阿登（Ardennes）、敦克爾克（Dunkerque／Dunkirk）、阿布維爾（Abbeville）、阿拉斯（Arras）、亞眠（Amiens）、那慕爾（Namur）、列日（Liège）、鹿特丹（Rotterdam）、古德里安（Guderian）、隆美爾（Rommel）、倫德施泰特（Rundstedt）、博克（Bock）、克萊斯特（Kleist）、霍特（Hoth）、萊因哈特（Reinhardt）、戈特（Gort）、甘末林（Gamelin）、魏剛（Weygand）。
德軍 1940 年的「Armeekorps (mot.)」譯作「摩托化軍」（影片稱裝甲軍）；Panzergruppe Kleist 譯作「克萊斯特裝甲集群」。

## 回報規則（每位助手都適用）

- 只回結論與檔案路徑，不要貼大段內容。完整產物寫到交辦指定的路徑。
- 不確定的就寫「不確定」，不要編造；查詢落空只是落空，不要推論成「想必是 X」。
- 只寫交辦指定的那一個輸出檔，不要動專案裡的其他檔案。
- 若失敗：回報你做了什麼／錯誤訊息原文／已試過什麼／建議下一步。
