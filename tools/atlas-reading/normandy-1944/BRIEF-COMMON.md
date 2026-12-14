# 諾曼第登陸一章：查證助手共用須知

你在替一個互動式歷史地圖專案（下面的路徑都從專案根目錄 `/Users/jason/Documents/project/past-forward` 算起）做史料查證。
這一章是 **諾曼第登陸，1944 年 6 月 6 日至 6 月 30 日**（空降、五個海灘、橋頭堡連成一片、卡朗坦、切斷科唐坦半島、暴風、攻下瑟堡、卡昂以西的「埃普索姆」作戰）。
專案的規矩是：畫面上每個事件、每筆部隊位置都要對得上「讀得到原文的來源」，查不到的照實標成估計，**絕不編造**。
這一章沒有參考影片；候選事件清單來自初步閱讀與維基百科，只是線索，全部要另外查證。

回報與文件一律用繁體中文、台灣用詞。

## 已經放在本機、可以直接搜尋的全文

資料夾：`/tmp/pf-normandy/texts/`（不在專案裡；不要搬進專案）。引用時「檔案」寫資料夾以下的路徑。

`tools/research/check_quotes.py` 只讀資料夾**第一層**的 `*.txt`，拿它檢查引文時要給攤平的資料夾 `/tmp/pf-normandy/flat/`
（全部文本的符號連結，含德方的幾份）：`python3 -I tools/research/check_quotes.py /tmp/pf-normandy/flat <你的報告>`。
直接給 `/tmp/pf-normandy/texts` 會整份報告都顯示找不到（第一批十位查證助手每一位都踩到）。

| 資料夾／檔案 | 內容 | 性質 | 資料裡的來源代號 |
| --- | --- | --- | --- |
| `cross-channel-attack/USA-E-XChannel-8.txt`、`-9`、`-10`（另有 `-7` 德軍防務、`-A` 計畫摘要、`-G` 6 月 6 日德軍各師） | Gordon A. Harrison《Cross-Channel Attack》（美國陸軍軍史中心，1951）。第 8 章 The Sixth of June；第 9 章 The V Corps Lodgment（6 月 7 至 18 日）；第 10 章 The Capture of Cherbourg（6 月 8 日至 7 月 1 日）。德軍一側寫得最多的一本，依據德軍第 7 軍團的日誌與戰後德國軍官的手稿 | 官方戰史 | `harrison-cca` |
| `afa-omaha-beachhead/USA-A-Omaha-1.txt` 至 `-9` | 美國陸軍部 Historical Division《Omaha Beachhead (6 June–13 June 1944)》。第 3、4、5 章是 6 月 6 日；第 6 章 7 至 8 日；第 7 章 9 至 11 日；第 8 章 12 至 13 日 | 官方戰史（戰後不久依部隊訪談與紀錄寫成） | `afa-omaha` |
| `afa-utah-beach-to-cherbourg/USA-A-Utah-1.txt` 至 `-11`、`-A` | 同系列《Utah Beach to Cherbourg (6 June–27 June 1944)》。第 2 章空降；第 3 章海灘；第 4 章 D+1；第 5 章卡朗坦；第 6 章往北；第 7、8 章杜沃河與切斷半島；第 9 至 11 章瑟堡；附錄 A 是阿格角與萊維角 | 官方戰史 | `afa-utah` |
| `ellis-victory-in-the-west-1/VictoryWestVol1_djvu.txt` | L. F. Ellis《Victory in the West, Volume I: The Battle of Normandy》（英國官方戰史，HMSO 1962）。**整本一個檔，是掃描的 OCR，有錯字**。正文的章從這幾行開始：第 8 章（空降與砲擊）10036、第 9 章（海上登陸）11686、第 10 章（6 月 6 日向內陸）13261、第 11 章（7 至 9 日）15026、第 12 章（擴大橋頭堡）16209、第 13 章（暴風、埃普索姆與瑟堡）17606、第 14 章 19257（7 月，用不上）。39815 行以後是各章的資料出處，不是正文 | 官方戰史 | `ellis-victory` |
| `stacey-victory-campaign/Victory-5.txt`、`Victory-6.txt`（另有 `-3` 德軍、`-4` 計畫） | C. P. Stacey《The Victory Campaign》（加拿大陸軍官方戰史第 3 卷；本機這一份轉錄自渥太華 1966 年的印本）。第 5 章 6 月 6 日的登陸；第 6 章 6 月 7 至 30 日的橋頭堡戰鬥 | 官方戰史 | `stacey-victory` |
| `pogue-supreme-command/USA-E-Supreme-9.txt`、`-10` | Forrest C. Pogue《The Supreme Command》（美國陸軍，1954）。最高統帥部一級的決定 | 官方戰史 | `pogue-supreme` |
| `eisenhower-aef-report/AEF-Report-2.txt`、`-3`、`-7` | 艾森豪給聯合參謀長會議的報告（1946）。第 2 章突擊、第 3 章建立登陸區、第 7 章增援與海軍 | 一手（指揮官的正式報告，事後寫） | `shaef-report` |
| `montgomery-despatch-gazette-37711/` | 蒙哥馬利的正式報告，《London Gazette》1946 年 9 月 3 日增刊 | 一手（指揮官的正式報告，事後寫） | `montgomery-despatch` |

德軍一側另有（資料夾 `/tmp/pf-normandy/german/`）：

| 檔案 | 內容 | 性質 |
| --- | --- | --- |
| `B-839_vonderHeydte_FJR6/FJR6-vdH_ia_ocr.txt` | 美軍 Foreign Military Studies MS # B-839，von der Heydte《A German Parachute Regiment in Normandy》：第 6 傘兵團（卡朗坦一帶）。OCR 有錯字 | 戰後回憶性手稿，最多 B；只有一個團 |
| `SKL_KTB_June1944_ONI_vol58/wardiarygermann581944germ_djvu.txt` | 德國海軍作戰處戰時日誌 1944 年 6 月（美國海軍 1948 年英譯）。逐日；轉述陸上態勢 | 一手的英譯；陸上的事是海軍聽來的，註明「海軍日誌轉述」 |
| `GAF_Invasion_Normandy_Gaul/index.txt` | 德國空軍 Gaul 上校寫的諾曼第研究（美國海軍英譯） | 回憶性研究，最多 B |

沒有取得的（照實寫「未取得」，不要去找全文）：德軍第 7 軍團、B 集團軍群、西線總司令部的戰時日誌與電話紀錄；其他 Foreign Military Studies 手稿（B-432、B-441、B-763、B-845 等）；國防軍公報 1944 年 6 月的原文。德軍一側主要靠 Harrison 的轉述，寫的時候註明「Harrison 依德軍紀錄寫」。

搜尋建議：一律用 `LC_ALL=C command grep -n -i "關鍵字" 檔案`（這台機器的 `grep` 是別的程式，遇到非英文字會悄悄回 0 筆），再用 `sed -n '起,迄p'` 讀上下文。
美國陸軍幾本的檔案一段一行、行很長，註腳編號直接黏在句尾（例如 `Carentan.17`），註腳本文在檔尾。Ellis 的檔案一行很短，一句話會跨好幾行。
法文地名在各檔裡常沒有重音符號（Ste. Mere-Eglise、St. Lo、Caen、Bretteville l'Orgueilleuse），幾種拼法都試。

## 可以上網補查，但有限制

- 可以用：官方機構網站、維基共享資源、維基文庫、HyperWar（ibiblio.org/hyperwar）、Internet Archive 上的美國政府出版品。
- 維基百科可以當**線索**（找日期、地名原文、座標），但不能當唯一依據；只有維基百科支持的說法，可信度最多 B，並註明「僅維基百科」。
- **不要下載、不要保留任何受版權保護的書籍檔案**。不要用 libgen、Anna's Archive、Z-Library、Scribd 之類的網站，也不要從它們引用。現代商業出版的專書（Beevor、Hastings、Keegan、D'Este、Ambrose、Zetterling、Reynolds、Ryan 等）與回憶錄不要去找全文；可以寫「某書據說有記載，未取得」。
- 不要繞過機器人驗證、登入牆或付費牆；遇到就記「被擋」，同一個網址最多試兩次。
- 對外請求的 User-Agent 用通用名稱（`map-research/1.0`），不要帶任何人名、專案名或電子郵件；請求之間至少隔一秒，維基文庫與維基百科至少隔六秒。

## 引文與可信度

- 每個事實都要附**逐字引文**（原文語言，40 個英文字以內），並寫明出自哪個檔案的第幾行。我會用程式逐句比對，找不到的引文整項作廢。
- 引文照檔案裡的樣子抄，錯字與 OCR 雜訊不要改；要說明就寫在引文後面的括號裡。**不要把兩處的句子接成一句**，中間有省略就分成兩則引文。Ellis 的句子跨行時，換行的地方用一個空格接起來即可（比對時不看空白），行號寫起始行。
- 引文裡不要帶黏在句尾的註腳編號之後的東西；註腳編號本身照抄沒關係。
- 可信度建議用這三級：
  - **A**：引文出自官方戰史或指揮官的正式報告，而且直接支持這個事實。
  - **B**：只有回憶性或二手來源、只有維基百科、只有海軍日誌轉述，或引文只間接支持。
  - **C**：可靠來源彼此說法不同（美、英、加三國官方戰史之間常有）；列出各說，並建議採用哪一個。
- 德軍的行動與意圖：寫明是哪一本官方戰史說的，以及它依據什麼（Harrison 的註腳常寫 Seventh Army, KTB 或 MS # B-xxx；看得到就抄註腳的那一句）。
- 數字（傷亡、俘虜、兵力、登陸人數、戰車數）一律寫明是誰的說法、算到哪一天；幾本書的數字不同就並列，不相加、不取平均。
- 來源沒寫的就寫「查不到」，不要用常識或記憶補上日期、地點、番號、數字。你記得但找不到出處的，可以列在「未證實的線索」一節，清楚標明是記憶。
- 注意日期：書裡常寫「on the 9th」「the next day」「D plus 2」，要從上文推出日期並寫明怎麼推的（D Day 是 6 月 6 日，D plus 1 是 7 日）。時間是英國雙重夏令時間（書裡的 H Hour、0630 等照抄）。
- 不要寫超出來源的評價（「慘烈」「重創」「英勇」）。

## 座標

- 一律用今日的經緯度（十進位度，小數三位），並寫明座標來源：優先用維基百科的座標 API（`https://fr.wikipedia.org/w/api.php?action=query&prop=coordinates&titles=…&format=json`，法文條目對村鎮最齊；請求間隔至少六秒），其次 OpenStreetMap Nominatim（`https://nominatim.openstreetmap.org/search?q=…&format=json&limit=3&countrycodes=fr`，間隔至少兩秒，被限流就停，不要硬試），再其次 `tools/.cache/ne_10m_populated_places_simple.geojson`（Natural Earth，只有大城）。
- 取村鎮的中心（教堂、鎮公所一帶），不取行政區的幾何中心；海灘、砲台、橋、高地各自查座標。
- 同名的地方很多（Colleville 有 Colleville-sur-Mer 與 Colleville-sur-Orne〔今 Colleville-Montgomery〕；St. Laurent、Ste. Marie、Bretteville、Fontenay、St. Sauveur 都不只一個）：要確認取到的是戰場上的那一個，並寫下判斷理由。
- 地圖範圍是西經 2.0 至東經 0.25 度、北緯 48.8 至 49.9 度；範圍外的地點（例如巴黎、勒芒、拉羅什吉永、貝希特斯加登）照記並註明「在地圖範圍外」。

## 譯名

- 盟軍：21st Army Group 第 21 集團軍群；First U.S. Army 美國第 1 軍團；Second British Army 英國第 2 軍團；Corps 軍（V Corps 第 5 軍、VII Corps 第 7 軍、XIX Corps 第 19 軍；英軍 I Corps 第 1 軍、XXX Corps 第 30 軍、VIII Corps 第 8 軍）；Infantry Division 步兵師、Armored／Armoured Division 裝甲師、Airborne Division 空降師、Regiment 團、Brigade 旅、Commando 突擊隊、Rangers 遊騎兵。加拿大第 3 步兵師、英國第 6 空降師這樣寫（國名在前）。
- 德軍：OB West 西線總司令部；Army Group B B 集團軍群；Seventh Army 第 7 軍團；Panzer Group West 西線裝甲集群；LXXXIV Corps 第 84 軍；I SS Panzer Corps 黨衛軍第 1 裝甲軍；II SS Panzer Corps 黨衛軍第 2 裝甲軍；Panzer Division 裝甲師；Panzer Lehr Division 裝甲教導師；12th SS Panzer Division 黨衛軍第 12 裝甲師；17th SS Panzer Grenadier Division 黨衛軍第 17 裝甲擲彈兵師；91st (Air Landing) Division 第 91 機降師；6th Parachute Regiment 第 6 傘兵團；3d Parachute Division 第 3 傘兵師；Kampfgruppe 戰鬥群；OKW 國防軍最高統帥部。
- 人名：艾森豪（Eisenhower）、蒙哥馬利（Montgomery）、布萊德雷（Bradley）、鄧普西（Dempsey）、柯林斯（Collins）、傑羅（Gerow）、李奇威（Ridgway）、泰勒（Taylor）、蓋爾（Gale）、凱勒（Keller）；隆美爾（Rommel）、倫德斯特（Rundstedt）、多爾曼（Dollmann）、豪塞爾（Hausser）、馬克斯（Marcks）、施利本（Schlieben）、蓋爾·馮·施韋彭堡（Geyr von Schweppenburg）、迪特里希（Dietrich）、福伊希廷格（Feuchtinger）、拜爾萊因（Bayerlein）、庫爾特·邁爾（Kurt Meyer）、海特（von der Heydte）、約德爾（Jodl）。
- 地名：諾曼第、科唐坦半島（Cotentin）、瑟堡（Cherbourg）、卡昂（Caen）、巴約（Bayeux）、卡朗坦（Carentan）、聖洛（St. Lô）、聖梅爾埃格利斯（Ste. Mère-Église）、伊西尼（Isigny）、蒙特堡（Montebourg）、瓦洛涅（Valognes）、基內維爾（Quinéville）、巴訥維爾（Barneville）、聖索沃勒維孔特（St. Sauveur-le-Vicomte）、科蒙（Caumont）、維萊博卡日（Villers-Bocage）、蒂伊（Tilly-sur-Seulles）、貝桑港（Port-en-Bessin）、阿羅芒什（Arromanches）、庫爾瑟勒（Courseulles）、烏伊斯特勒昂（Ouistreham）、貝努維爾（Bénouville）、朗維爾（Ranville）、梅維爾（Merville）、奧克角（Pointe du Hoc）、維耶維爾（Vierville）、科勒維爾（Colleville-sur-Mer）。河：奧恩河（Orne）、奧東河（Odon）、迪沃河（Dives）、瑟勒河（Seulles）、奧爾河（Aure）、維爾河（Vire）、托特河（Taute）、杜沃河（Douve）、梅德列河（Merderet）。海灘：猶他（Utah）、奧馬哈（Omaha）、黃金（Gold）、朱諾（Juno）、寶劍（Sword）。上面沒有的地名照法文發音音譯，文件裡第一次出現時括號附原文。

## 回報規則（每位助手都適用）

- 只回結論與檔案路徑，不要貼大段內容。完整產物寫到交辦指定的路徑。
- 不確定的就寫「不確定」，不要編造；查詢落空只是落空，不要推論成「想必是 X」。
- 只寫交辦指定的那一個輸出檔，不要動專案裡的其他檔案，不要執行 git 指令。
- 若失敗：回報你做了什麼／錯誤訊息原文／已試過什麼／建議下一步。
