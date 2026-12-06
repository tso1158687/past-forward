# 史達林格勒戰役一章：查證助手共用須知

你在替一個互動式歷史地圖專案（下面的路徑都從專案根目錄算起）做史料查證。
這一章是 **史達林格勒戰役，1942 年 7 月 17 日至 1943 年 2 月 2 日**（德軍進入頓河大彎曲部、卡拉奇、8 月 23 日到伏爾加河、市區與工廠區的戰鬥、11 月 19 日蘇軍反攻合圍第 6 軍團、12 月解圍失敗、1943 年 1 月「指環」作戰、投降）。
專案的規矩是：畫面上每個事件、每筆部隊位置都要對得上「讀得到原文的來源」，查不到的照實標成估計，**絕不編造**。
這一章沒有參考影片；候選事件清單來自初步閱讀與維基百科，只是線索，全部要另外查證。

回報與文件一律用繁體中文、台灣用詞。

## 已經放在本機、可以直接搜尋的全文

資料夾：`/tmp/pf-stalingrad-1942/fulltext/`（不在專案裡；不要搬進專案）

| 檔案 | 內容 | 性質 | 線上網址 |
| --- | --- | --- | --- |
| `hyperwar-ziemke/decision-17.txt`、`-19`、`-21`、`-22`、`-23` | Earl F. Ziemke 與 Magna E. Bauer《Moscow to Stalingrad: Decision in the East》（美國陸軍軍史中心，1987）。第 17 章〈Hitler's Grand Design〉：7 月 13 日至 31 日（史達林格勒方面軍、7 月 17 日奇爾河、第 45 號指令、第 227 號命令）。第 19 章〈From the Don to the Volga〉：8 月至 9 月（卡拉奇、8 月 23 日到伏爾加河、9 月攻入市區）。第 21 章：蘇軍反攻計畫與 10 月。第 22 章〈Thrust and Counterthrust〉：10 月至 11 月的工廠區、11 月 19 日「天王星」、第 6 軍團被圍與留守的決定。第 23 章〈Stalingrad, Finale〉：「冬季風暴」「小土星」「指環」到投降。檔裡 `--351--` 這種行是原書頁碼（寫在該頁**結尾**），段末的數字是註腳編號 | 官方戰史（依據德軍檔案與蘇聯出版的戰史） | https://www.ibiblio.org/hyperwar/USA/USA-EF-Decision/USA-EF-Decision-17.html（章號照換） |
| `hyperwar-ziemke/decision-A.txt`、`decision-B.txt` | 同書附錄（軍銜對照、番號對照等） | 官方戰史 | 同上 `-A`、`-B` |
| `hyperwar-ziemke/defeat-3.txt`、`-4` | Earl F. Ziemke《Stalingrad to Berlin: The German Defeat in the East》（美國陸軍軍史中心，1968）。第 3 章〈Stalingrad, the Encirclement〉：7 月起向史達林格勒推進、圍城（The Siege）、蘇軍意圖與集結、11 月合圍、曼斯坦與保盧斯與希特勒、「冬季風暴」。第 4 章〈Stalingrad, the Turning Point〉：第 6 軍團被孤立、羅斯托夫方向的雙重突擊、最後的機會、覆滅。（`defeat-2.txt` 講 1941 年，用不上。）同一位作者較早寫的一本，德軍一側的細節較多，兩本的日期或數字不同時兩邊都列 | 官方戰史 | https://www.ibiblio.org/hyperwar/USA/USA-EF-Defeat/USA-EF-Defeat-3.html（章號照換） |
| `blau/pam20-261a.txt` | 美國陸軍部 Pamphlet 20-261a《The German Campaign in Russia: Planning and Operations (1940–1942)》（1955）。第 45 號指令的英譯在第 10011 至 10152 行；1942 年夏季到 11 月的計畫與經過在其前後。OCR，有雜訊 | 官方研究（依據德軍檔案與德國軍官的陳述） | https://archive.org/details/PAM20-261A |
| `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext` | 蘇聯國防人民委員部 1942 年 7 月 28 日第 227 號命令（「一步也不許後退」）俄文全文。**用 `.wikitext` 這一個檔**，同名的 `.txt` 只是殘片 | 一手史料（命令原文） | https://ru.wikisource.org/wiki/Приказ_НКО_СССР_от_28.07.1942_№_227 |
| `avalon-imt/imt-02-11-46.txt`、`imt-02-12-46.txt` | 紐倫堡國際軍事法庭 1946 年 2 月 11 日、12 日的庭審紀錄（包路斯出庭作證的兩天） | 一手史料（庭審紀錄）；用來查包路斯自己的說法，不是戰況的依據 | https://avalon.law.yale.edu/imt/02-11-46.asp |
| `dapam/pam20-234-encircled-forces.txt` 等 | 美國陸軍部 1950 年代請德國軍官寫的研究小冊，偶爾談到史達林格勒 | 官方出版的回憶性研究，最多 B | https://archive.org/ 各項 |

另有 `ziemke/moscow-to-stalingrad.txt` 與 `ziemke/stalingrad-to-berlin.txt`，是同兩本書的掃描 OCR，雜訊很多，**不要引用**；`halder/` 裡的哈爾德日記英譯缺 1942 年那一卷，這一章用不上。

沒有取得的（照實寫「未取得」，不要去找全文）：蘇聯情報局逐日戰報、蘇軍統帥部的訓令、德軍國防軍公報的 1942–43 年全文（另有助手在查，有結果會另外通知）。

搜尋建議：一律用 `LC_ALL=C command grep -n -i "關鍵字" 檔案`（這台機器的 `grep` 是別的程式，遇到非英文字會悄悄回 0 筆），再用 `sed -n '起,迄p'` 讀上下文。
Ziemke 的拼法：Kalach、Kletskaya、Serafimovich、Kremenskaya、Sirotinskaya、Vertyachiy、Rynok、Abganerovo、Kotelnikovo、Tsimlyanskiy、Nizhne Chirskaya、Tatsinskaya、Morozovsk、Mishkova、Aksay、Sovetskiy、Pitomnik、Gumrak、Mamai Hill（Mamayev Kurgan）、Rumanian（羅馬尼亞）。
兩本書的行都很長（一段一行），引文請從行內抄連續的一段。

## 可以上網補查，但有限制

- 可以用：官方機構網站、維基共享資源、維基文庫、HyperWar（ibiblio.org/hyperwar）、Internet Archive 上的美國政府出版品、耶魯 Avalon Project。
- 維基百科可以當**線索**（找日期、地名原文、座標），但不能當唯一依據；只有維基百科支持的說法，可信度最多 B，並註明「僅維基百科」。
- **不要下載、不要保留任何受版權保護的書籍檔案**。不要用 libgen、Anna's Archive、Z-Library、Scribd、militera 之類的網站，也不要從它們引用。現代商業出版的專書（Glantz、Beevor、Erickson、Hayward、Kehrig、Wegner，以及崔可夫、朱可夫、葉廖緬科、曼斯坦等人的回憶錄）不要去找全文；可以寫「某書據說有記載，未取得」。
- 不要繞過機器人驗證、登入牆或付費牆；遇到就記「被擋」，同一個網址最多試兩次。
- 對外請求的 User-Agent 用通用名稱（`map-research/1.0`），不要帶任何人名、專案名或電子郵件；請求之間至少隔一秒，維基文庫與維基百科至少隔六秒。

## 引文與可信度

- 每個事實都要附**逐字引文**（原文語言，40 個英文字以內），並寫明出自哪個檔案的第幾行或哪個網址。我會用程式逐句比對，找不到的引文整項作廢。
- 引文照檔案裡的樣子抄，錯字不要改；要說明就寫在引文後面的括號裡。**不要把兩處的句子接成一句**，中間有省略就分成兩則引文。
- 可信度建議用這三級：
  - **A**：引文出自一手史料或官方戰史（Ziemke 兩本、陸軍部 20-261a、第 227 號命令原文），而且直接支持這個事實。
  - **B**：只有回憶性或二手來源、只有維基百科，或引文只間接支持。
  - **C**：可靠來源彼此說法不同（包括 Ziemke 兩本書之間）；列出各說，並建議採用哪一個。
- Ziemke 轉述蘇聯戰史的地方（常見「the Soviet accounts say」「according to the Short History」）：照抄，並在「來源說法」註明「這是 Ziemke 轉述蘇聯出版的戰史」。數字（俘虜、傷亡、兵力）一律寫明是誰的說法。
- 來源沒寫的就寫「查不到」，不要用常識或記憶補上日期、地點、番號、數字。你記得但找不到出處的，可以列在「未證實的線索」一節，清楚標明是記憶。
- 注意日期：Ziemke 常寫「on the 23d」「the next day」，要從上文推出月份與日期，並寫明是怎麼推的。

## 座標

- 一律用今日的經緯度（十進位度，小數三位），並寫明座標來源：優先用 `tools/.cache/ne_10m_populated_places_simple.geojson`（Natural Earth），查不到用 OpenStreetMap Nominatim（`https://nominatim.openstreetmap.org/search?q=…&format=json&limit=3`，請求間隔至少一秒，User-Agent 用 `map-research/1.0`），再查不到用維基數據（P625）。
- 同名的地方很多：Kalach 要的是頓河畔卡拉奇（Калач-на-Дону，約東經 43.5、北緯 48.7），不是沃羅涅日州的卡拉奇；Sovetskiy 是卡拉奇東南的村子（今 Пятиморск 一帶）；Aksay 有河也有村。要確認取到的是戰場上的那一個，並寫下判斷理由。
- 1952 年齊姆良水庫蓄水後，Tsimlyanskiy（齊姆良斯卡亞）、Nizhne Chirskaya 的舊址與卡拉奇一帶的河岸都變了：要的是 **1942 年那個地方的位置**；查得到舊址就用舊址並註明，查不到就用今日同名聚落並註明「舊址已淹沒，取今址」。
- 史達林格勒今稱伏爾加格勒（Volgograd）。市區內的地點（中央車站、馬馬耶夫崗、拖拉機廠、「街壘」廠、「紅十月」廠、Rynok、Kuporosnoye、Beketovka）各自查座標。
- 地圖範圍是東經 39.4 至 46.0 度、北緯 47.0 至 50.7 度；範圍外的地點（例如文尼察、羅斯托夫以西）照記並註明「在地圖範圍外」。

## 譯名

- 德軍：Sixth Army 第 6 軍團、Fourth Panzer Army 第 4 裝甲軍團、Army Group B／Don／A 是 B／頓河／A 集團軍群、Panzer Corps 裝甲軍、Corps 軍、Division 師、Army Detachment Hollidt 霍利特集團軍級支隊。羅馬尼亞第 3、第 4 軍團，義大利第 8 軍團。
- 蘇軍：Front 方面軍（Stalingrad Front 史達林格勒方面軍、Southeast Front 東南方面軍、Don Front 頓河方面軍、Southwest Front 西南方面軍）、Army 集團軍（Sixty-second Army 第 62 集團軍）、Tank Army 坦克集團軍、Guards 近衛。
- 人名：保盧斯（Paulus）、霍特（Hoth）、魏克斯（Weichs）、曼斯坦（Manstein）、哈爾德（Halder）、蔡茨勒（Zeitzler）、維特斯海姆（Wietersheim）、賽德利茨（Seydlitz）、里希特霍芬（Richthofen）；史達林、朱可夫（Zhukov）、華西列夫斯基（Vasilevskiy）、葉廖緬科（Yeremenko）、崔可夫（Chuikov）、羅科索夫斯基（Rokossovskiy）、瓦圖京（Vatutin）、戈爾多夫（Gordov）、洛帕京（Lopatin）。
- 地名：史達林格勒、頓河、伏爾加河、奇爾河（Chir）、卡拉奇（Kalach）、克列茨卡亞（Kletskaya）、謝拉菲莫維奇（Serafimovich）、科捷利尼科沃（Kotelnikovo）、梅什科瓦河（Mishkova）、馬馬耶夫崗（Mamai Hill）、皮托姆尼克（Pitomnik）、古姆拉克（Gumrak）。文件裡第一次出現時括號附原文。

## 回報規則（每位助手都適用）

- 只回結論與檔案路徑，不要貼大段內容。完整產物寫到交辦指定的路徑。
- 不確定的就寫「不確定」，不要編造；查詢落空只是落空，不要推論成「想必是 X」。
- 只寫交辦指定的那一個輸出檔，不要動專案裡的其他檔案，不要執行 git 指令。
- 若失敗：回報你做了什麼／錯誤訊息原文／已試過什麼／建議下一步。
