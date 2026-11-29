# 法國戰役地圖的邊界、海岸線與防線：查證與資料來源

**狀態：2026-11-28 由查證助手寫成，尚未經獨立驗證。** 地圖範圍是東經 0.3 至 8.8 度、北緯 48.5 至 53.6 度，時間點是 **1940 年 5 月 10 日**。
這份文件回答三組問題：A 國界（我們畫的是今日的 Natural Earth 邊界線，假設「這個比例尺下與 1940 年 5 月相同」）、B 海岸線與須德海、C 防線。
結構與語氣比照第一章的 [minsk-borders.md](minsk-borders.md)。

## 結論摘要

- **A 國界：假設大致成立。** 八段邊界裡，沒有任何一段在「看得出來」的程度上與今日不同。有小幅變動的是德比段（1949 年臨時移交上限 20 平方公里、1956 年條約後只留下一小部分）與德荷段（1949 至 1963 年荷蘭占領 69 平方公里後歸還，只有約 3 平方公里的杜維爾斯山留在荷蘭），其餘幾段的變動都在公頃等級。
  最容易誤會的一點：**奧伊彭—馬爾梅迪（Eupen-Malmedy）與莫雷斯內（Moresnet）在 1940 年 5 月 10 日屬比利時**，德國是 5 月 18 日才下令併入（帝國法令公報 5 月 20 日刊出）。今日的線把它們畫在比利時側，對 5 月 10 日是對的。
- **B 海岸線：假設成立，而且你記的日期正確。** 阿夫魯戴克大堤 1932-05-28 合龍；維靈厄湖圩田 1930 年排乾，是陸地；東北圩田的圍堤 1940-12-13 合龍、1942-09-09 排乾，1940 年 5 月還是水面；兩個弗萊福圩田更晚（1957、1968）。
  要補一個細節：**烏爾克（Urk）在 1939-10-03 已有一道堤連到萊默爾（Lemmer）**，嚴格說已不是孤島（僅維基百科，B）；斯霍克蘭（Schokland）到 1942 年才不再是島。
- **C 防線：** 馬其諾防線在這張圖範圍內，西北端是拉費爾泰（La Ferté）工事（維基百科法文版稱它「標示防線的北界」），往東南經蒙梅迪、隆吉永一帶、蒂永維爾，到萊茵河。用 Wikidata 找到 **27 個**範圍內的工事，挑出 15 個主要工事列表。
  比利時 KW 線的兩端是 Koningshooikt 與 Wavre（官方報告原文）。荷蘭的「格雷伯線」在荷蘭軍方記述裡叫「Valley position」，「荷蘭要塞」叫「Holland Fortress」，兩者的範圍原文都有描述。

## 可信度分級

沿用專案共用須知的三級：**A** 引文出自一手史料、官方戰史、官方報告或條約原文，直接支持該事實；**B** 只有回憶性或二手來源、只有維基百科（註明「僅維基百科」）、或引文只間接支持；**C** 可靠來源彼此說法不同，列出各說並建議採用哪一個。
本文件只有一處直接用我自己開的一手頁面：帝國法令公報的掃描圖（第 A 部分第 2 項，我把 PDF 轉成圖片後讀到）。本地全文引用的格式是「檔案:行號」（檔案在 `scratchpad/france/src/`）；網頁引文是我抓下頁面後逐字比對過的。

---

# A. 國界

## A.0 先講結論：八段邊界

| # | 邊界 | 結論 | 最大的不同 | 等級 |
| --- | --- | --- | --- | --- |
| 1 | 德—荷 | **與今日相同**（比例尺下） | 1949-04-23 荷蘭占領 69 平方公里，1963-08-01 歸還，只有杜維爾斯山約 3 平方公里留在荷蘭 | B |
| 2 | 德—比 | **有小幅變動，在此比例尺下看不出來** | 奧伊彭—馬爾梅迪、莫雷斯內 1940-05-10 屬比利時（A）；戰後 1949 臨時移交上限 20 平方公里，1956 條約後只留一部分，最終淨面積查不到 | A（1940 狀態）／B（戰後調整） |
| 3 | 德—盧 | **與今日相同** | 卡默森林（Kammerwald）547 公頃，1949 至 1959 年由盧森堡管理，已歸還 | B |
| 4 | 德—法 | **與今日相同** | 1983 年瓦恩特森林（Warndt）有小幅協議調整；薩爾 1935-03-01 已回德國 | A（1919 條約）／B（其餘） |
| 5 | 荷—比 | **與今日相同** | 1999 年運河兩塊小地互換、2018-01-01 馬士河互換 16.37 公頃對 3.08 公頃 | B |
| 6 | 比—法 | **與今日相同** | 找不到 1820 年條約之後的調整 | B |
| 7 | 比—盧 | **與今日相同** | 線早在 1839 年定下；1919 年只是三國交界點北移（比利時多了與德國的邊界） | B |
| 8 | 法—盧 | **與今日相同** | 2007 年互換 87,679 平方公尺（8.8 公頃） | B |

你的假設「在這張圖的比例尺下，1940 年 5 月的國界與今日相同」：**成立。** 要注意的只有兩件：第一，奧伊彭—馬爾梅迪 5 月 18 日之後的德國併入宣告不改變線的位置（見 A.2）；第二，下面「沒有涵蓋的」列出的幾項我沒查到。

**對專案現行資料的檢查（不是史料）**：我用 `public/map/france-1940/borders.json`（Natural Earth 1:10m）做了一個簡單的側別檢查。
把各地點（座標取自 Wikidata：Eupen Q151831 為東經 6.033、北緯 50.633；Malmedy Q159838 為 6.026、50.424；Sankt Vith Q152748 為 6.133、50.283）連一條直線到布魯塞爾（4.35、50.85），數它穿過線幾次：三處都是 0 次，也就是在比利時側，符合 1940 年的狀態。
Kelmis（Q16216319，6.014、50.716）離線只有 0.4 公里，量到在德國側，這小於這張地圖一格的精度，所以只能說線確實經過這裡，不能判斷對錯。Elten（Q895714，6.160、51.871）量到 1 次，在德國側（今日的狀態，也是 1940 年的狀態）。這個檢查是我自己重算的，座標與判法沒有經過別人驗證。

## A.1 德比邊界與奧伊彭—馬爾梅迪

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 1 | 凡爾賽條約第 34 條：德國放棄奧伊彭與馬爾梅迪兩個縣（Kreis）的一切權利，歸比利時。條約生效後六個月內，居民可在比利時當局開設的名冊上登記希望留在德國，結果交國際聯盟決定 | Yale Avalon Project 條約英譯，第三部分：「Germany renounces in favour of Belgium all rights and title over the territory comprising the whole of the Kreise of Eupen and of Malmedy.」 https://avalon.law.yale.edu/imt/partiii.asp | A |
| 2 | 第 32 條：德國承認比利時對有爭議的莫雷斯內（中立莫雷斯內）的完全主權。第 33 條：德國放棄「普魯士莫雷斯內」，範圍是列日到亞琛公路以西，公路本身在邊界處屬比利時 | 同上：「Germany recognises the full sovereignty of Belgium over the whole of the contested territory of Moresnet (called Moresnet neutre).」「Germany renounces in favour of Belgium all rights and title over the territory of Prussian Moresnet situated on the west of the road from Liege to Aix-la-Chapelle」 | A |
| 3 | 第 35 條：另設七人委員會（五名由協約國指派、德國與比利時各一名）在實地劃定新邊界 | 同上：「A Commission of seven persons, five of whom will be appointed by the Principal Allied and Associated Powers, one by Germany and one by Belgium」 | A |
| 4 | 德國的併入法令：日期 1940-05-18，刊在帝國法令公報 1940 年第一部第 87 號第 777 頁，**公報出版日是 1940-05-20**。內文第一條說這三地「又是德意志帝國的一部分」，第二條劃入萊茵省亞琛行政區 | 我下載公報的 PDF，轉成圖片後讀到：「Die durch das Versailler Diktat vom Deutschen Reich abgetrennten Gebiete von Eupen, Malmedy und Moresnet sind wieder Bestandteil des Deutschen Reiches.」頁首：「Ausgegeben zu Berlin, den 20. Mai 1940」、「Vom 18. Mai 1940」。目錄頁 https://www.servat.unibe.ch/dns/dns_j40.html；PDF https://www.servat.unibe.ch/dns/RGBl_1940_I_777_EF_Wiedervereinigung_Eupen_Malmedy_Moresnet_mit_Deutschem_Reich.pdf | A |
| 5 | 同一件事的二手敘述：德國入侵比利時後，5 月 18 日把奧伊彭—馬爾梅迪併入；比利時流亡政府拒絕承認 | 英文維基「Eupen-Malmedy」：「On 18 May, Eupen-Malmedy was re-integrated into Germany while the rest of the country remained under military occupation.」（僅維基百科，但與第 4 項一致）https://en.wikipedia.org/wiki/Eupen-Malmedy | B |
| 6 | 中立莫雷斯內歸比利時的日子：1920 年 1 月（從 1920-01-10 起由巴爾蒂亞高級專員的奧伊彭—馬爾梅迪政府管理，改名 Kelmis） | 德文維基「Neutral-Moresnet」：「Neutral-Moresnet wurde ab 10. Januar 1920 im Gouvernement Eupen-Malmedy von Hochkommissar General Herman Baltia verwaltet.」英文維基「Neutral Moresnet」：「from January 1920 it became the municipality of Kelmis.」（僅維基百科。條約第 32 條是權利來源，1920-01-10 是我沒有在條約頁面上看到的日期。） | B |
| 7 | 奧伊彭—馬爾梅迪的最終併入：公民投票（1920 年 1 至 6 月）後，1925 年 6 月正式納入比利時列日省 | 英文維基：「In June 1925, Eupen-Malmedy was finally incorporated into the Belgian state as part of Liège Province.」（僅維基百科。與 1940-05-10 的主權歸屬無關，只供背景。） | B |
| 8 | 維恩鐵路（Vennbahn）：因為這條鐵路本身歸比利時，德國留下幾塊飛地。今日仍有五塊，第六塊（Hemmeres）1956 年歸還德國 | 英文維基「Belgium–Germany border」：「Today five German enclaves remain surrounded by Belgian territory」；「Borders of Belgium」一頁寫：「a strip 5 metres (16 ft) wide along the railway line became Belgian territory」（以上兩句出自我抓下的頁面文字：de-be.txt 與 be-lu.txt；僅維基百科）。這些飛地 1940 年也存在，且都是公里以下的小塊 | B |

**1956 年德比邊界條約調整了什麼**

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 9 | 1949-04-01 起，若干德國邊境地方臨時交給比利時管理（Bildchen、Losheim、Losheimergraben、Leykaul 部分、Hemmeres、Kalterherberg 的幾處農場），另有 Vennbahn 一帶 | 英文維基「Belgian annexation plans after the Second World War」：「On 1 April 1949 (prior to the founding of the Federal Republic of Germany), the border areas in the territories of North Rhine-Westphalia and Rhineland-Palatinate were temporarily divested to Belgium.」 | B |
| 10 | **總量**：1949 年西方邊界臨時調整工作小組核准臨時移交 20 平方公里、500 名居民給比利時 | 英文維基「Territorial evolution of Germany」：「approved in 1949 the provisional transfer of 20 km2 (7.7 sq mi) containing 500 inhabitants to Belgium」（僅維基百科） | B |
| 11 | 歸還：1956-09-24 簽訂德比邊界條約，1958-08-28 歸還。Losheimergraben、Leykaul 西部與幾處森林沒有歸還，留在比利時 | 德文維基「Belgische Annexionspläne nach dem Zweiten Weltkrieg」：「Die Rückgabe der annektierten Gebiete an Deutschland erfolgte am 28. August 1958 aufgrund eines am 24. September 1956 geschlossenen deutsch-belgischen Grenzvertrages (BGBl. 1958 II S. 262).」「Ausgenommen von der Rückgabe blieben die Orte Losheimergraben und der westliche Teil des Ortes Leykaul sowie einige Forstgebiete.」（僅維基百科，我沒有讀到條約本文或聯邦法律公報） | B |

- **條約簽署日期各說不同（C）**：上面的德文與英文「Belgian annexation plans」維基頁寫 1956-09-24；英文維基「Borders of Belgium」那一頁寫「The accord of 26 September 1956」（be-lu.txt）。我建議採 **1956-09-24**（有法律公報冊頁號可以查），但沒有看到公報原件。對這張地圖沒有影響。
- **面積**：被留下來的那一部分（Losheimergraben、Leykaul 西部、森林）的面積，我**查不到**。已知的上限是 1949 年的臨時移交總量 20 平方公里，分散在約 136 公里長的邊界上的好幾處小地方。每一處的寬度我沒有查到，所以「小於約 5 公里」是推論，不是查到的事實。

結論：**有小幅變動，在此比例尺下看不出來（B）。** 這條線上最大的「看得出來」的事是主權歸屬（奧伊彭—馬爾梅迪在比利時側），而今日的線已經如此。

## A.2 對奧伊彭—馬爾梅迪的處理建議

- 5 月 10 日到 6 月：線不動，在比利時側。德國 5 月 18 日的宣告是片面的，比利時流亡政府不承認（B，見 A.1 第 5 項）；德國法令本身（A）也用「abgetrennten」（被切下的）描述這塊地原本屬比利時。
- 若畫面要寫「奧伊彭—馬爾梅迪」，建議只在 5 月 18 日之後加一句「德國宣布併入」，不改線。

## A.3 德荷邊界

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 12 | 1949-04-23 倫敦會議後，荷蘭軍隊中午占領 69 平方公里，最大的兩塊是 Elten 與 Selfkant；另有許多小調整，多在 Arnhem 與 Dinxperlo 一帶。當時近一萬人 | 英文維基「Dutch annexation of German territory after World War II」：「At 12 noon that day, Dutch troops moved to occupy an area of 69 km2 (17,000 acres), the largest parts of which were Elten (near Emmerich am Rhein) and Selfkant.」「Many other small border corrections were executed, mostly in the vicinity of Arnhem and Dinxperlo.」 https://en.wikipedia.org/wiki/Dutch_annexation_of_German_territory_after_World_War_II | B |
| 13 | 1960-04-08 的清算條約；1963-08-01 歸還，只有杜維爾斯山（Duivelsberg／Wylerberg）約 3 平方公里留在荷蘭 | 同上：「The territory was returned to West Germany on 1 August 1963, except one small hill (about 3 km2 (1.2 sq mi)) near Wyler village, called Duivelsberg/Wylerberg which was annexed by the Netherlands and remains part of the Netherlands to this day.」 | B |
| 14 | 其中 Elten 面積 19.54、Selfkant（Tudderen）41.34 平方公里，都已歸還 | 同上的清單：「Elten, small town on the Rhine, 3,235 inhabitants (19.54 km2 (7.54 sq mi))」「Area near Sittard of 41.34 km2 (15.96 sq mi) inhabited by 5,665 people (Selfkant, governed under the name of its main village Tudderen);」 | B |
| 15 | 埃姆斯河口（Dollart 以外）的海上界線有爭議：德國主張在左岸，荷蘭主張在深泓線；2014 年決定維持模糊。陸上邊界不受影響 | 英文維基「Germany–Netherlands border」：「The maritime border is disputed in a part of the Ems estuary outside the Dollart bay」「It was decided that the border should remain ambiguous and responsibility for the region in question shared.」 | B |

結論：**與今日相同（比例尺下）**。你問的「有沒有其他變動（例如 Dollart／埃姆斯河口）」：沒有找到陸上變動；埃姆斯河口是**未解的爭議**，不是 1940 年之後才改的。
第 12 項的「許多小調整」是否都在 1963 年歸還，維基頁只說「除杜維爾斯山外歸還」，我沒有逐塊核對。

## A.4 德盧邊界與盧森堡

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 16 | 凡爾賽條約的盧森堡部分（第 40、41 條）沒有任何領土移轉，只處理關稅同盟與中立 | Yale Avalon 條約第 40 條：「Germany recognises that the Grand Duchy of Luxemburg ceased to form part of the German Zollverein as from January 1, 1919」 | A |
| 17 | 德盧邊界沿摩澤爾河、蘇爾河（Sûre/Sauer）與奧爾河（Our），三條河由兩國共管 | 法文維基「Frontière entre l'Allemagne et le Luxembourg」：「Cette frontière est presque entièrement fluviale ; elle est par un condominium : la Moselle, la Sûre et l'Our sont sous la souveraineté conjointe des deux pays.」 | B |
| 18 | 戰後盧森堡 1946 年要求把邊界往德國內推 5 到 10 公里；實際上 1949-04-23 只宣布併入卡默森林，面積 547 公頃（約 5.5 平方公里），靠近維安登（Vianden），且是無人居住的森林；1959-07-11 條約歸還 | 英文維基「Luxembourg annexation plans after the Second World War」：「The area in question consisted of 547 hectares (2.11 sq mi) near the Luxembourg settlement of Vianden.」「only the uninhabited area of the Kammerwald was separated from Germany.」「Luxembourg conclusively renounced its claim to the area of the Kammerwald and returned the territory to the Federal Republic of Germany」（三句都是頁面原文，我抓下頁面後逐字比對過） | B |
| 19 | 1984-12-19 簽訂、1988-09-01 生效的德盧邊界劃定條約（UN Treaty Series 第 2735 卷 I-45359），依據 1815 年維也納最後議定書與 1816 年亞琛、克萊沃條約 | **只有搜尋引擎的摘要，條約原件是掃描影像，我讀不到。** https://treaties.un.org/doc/Publication/UNTS/Volume%202735/Part/volume-2735-I-45359.pdf | B（沒讀到原文，僅摘要） |

結論：**與今日相同。** 1949–1959 年的卡默森林只有約 5.5 平方公里且已歸還，圖上看不出來。

## A.5 德法邊界與薩爾

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 20 | 凡爾賽條約第 51 條：1871 年割讓的領土自 1918-11-11 停戰日起歸還法國主權，**恢復 1871 年以前的邊界條約規定的界線** | Avalon 條約第 51 條：「The territories which were ceded to Germany in accordance with the Preliminaries of Peace signed at Versailles on February 26, 1871, and the Treaty of Frankfort of May 10, 1871, are restored to French sovereignty as from the date of the Armistice of November 11, 1918.」「The provisions of the Treaties establishing the delimitation of the frontiers before 1871 shall be restored.」 | A |
| 21 | 薩爾盆地：德國把治理權交給國際聯盟，15 年後居民表態；盆地南與西南邊界就是「本條約確定的法國邊界」 | 條約第 49 條：「At the end of fifteen years from the coming into force of the present Treaty the inhabitants of the said territory shall be called upon to indicate the sovereignty under which they desire to be placed.」第 48 條：「On the south and south-west: by the frontier of France as fixed by the present Treaty.」 | A |
| 22 | 薩爾公投 1935-01-13，超過九成選擇回德國；國聯理事會 1935-01-17 同意；**1935-03-01 德國重新併入** | 英文維基「1935 Saar status referendum」：「The Saar once again became part of Germany on 1 March 1935」；英文維基「Saar (League of Nations)」：「On 17 January 1935, the territory's reunion with Germany was approved by the League Council.」（僅維基百科，與條約第 49 條的安排吻合） | B |
| 23 | 戰後：法國 1946 年把薩爾分離，1957-01-01 薩爾回西德。其間有德國內部的鄉鎮來回劃動（109 個萊茵省鄉鎮併入薩爾保護地，後來部分歸還），那是德國內部的線，不改德法邊界。凱爾（Kehl）1945 年由法國直接併入，1953 年歸還 | 英文維基「Saar Protectorate」：「With effect from 20 July 1946, 109 municipalities of the Prussian Rhine Province within the French zone were added to the Saar Protectorate.」；「Territorial evolution of Germany」：「Kehl was directly annexed to France in 1945 and returned to Germany in 1953.」 | B |
| 24 | 德法邊界僅在戰後有過小幅協議調整：瓦恩特森林（摩澤爾河與薩爾河之間），1983 年 | 法文維基「Frontière entre l'Allemagne et la France」：「Quelques modifications mineures de tracé ont eu lieu à l'amiable dans la forêt du Warndt, entre la Moselle et la Sarre, en 1983.」同頁：「La frontière revient à sa position antérieure de 1870」（指 1919 年） | B |

結論：**與今日相同。** 1940 年 5 月的德法邊界＝1871 年以前的邊界（條約第 51 條）＝今日的邊界，只差 1983 年瓦恩特森林的小調整。萊茵河段我**沒有查**河道整治與深泓線是否讓線有位移（見「沒有涵蓋的」）。

## A.6 荷比、比法、比盧、法盧

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 25 | 荷比：1842-11-05 海牙條約與 1843-08-08 馬斯垂克公約劃界 | 英文維基「Belgium–Netherlands border」：「the border between the two countries was only delimited by the Boundary Treaty signed in the Hague on 5 November 1842, and the Convention of Maastricht of 8 August 1843.」 | B |
| 26 | 荷比之後的調整：1999-06-23 根特—泰爾訥曆運河，兩塊給比利時、一塊給荷蘭；2018-01-01 馬士河（Maas）互換，比利時給荷蘭 16.37 公頃，荷蘭給比利時 3.08 公頃。馬士河河道在 1960–1980 年被截彎取直，舊界線彎曲的部分才留下飛地 | 同上：「On 23 June 1999, a border realignment took place along the Ghent-Terneuzen Canal after alterations to the course of the canal. Two parcels of land were ceded to Belgium and one was ceded to the Netherlands.」「Belgium giving a total of 16.37 hectares (40.45 acres) of land to the Netherlands」 | B |
| 27 | 比法：1820 年 Kortrijk（Courtrai）條約定下，比利時獨立後沿用 | 英文維基「Belgium–France border」：「The limits of the border are outlined in the 1820 Treaty of Kortrijk, agreed between France and the then-United Kingdom of the Netherlands.」；法文維基「Frontière entre la Belgique et la France」：「défini par le traité de Courtrai en 1820」。2021 年只是一塊界石被農夫移動 2.2 公尺，不是邊界變動 | B |
| 28 | 比盧：邊界 1839 年定下 | 英文維基「Borders of Belgium」：「The Belgium–Luxembourg border was defined in 1839.」 | B |
| 29 | 1919 年對比盧邊界的影響：比利時得到奧伊彭—馬爾梅迪後，盧森堡北段的邊界從「盧—普魯士」變成「盧—比利時」（同一條線，界石 52 到 75 號） | 法文維基「Frontière entre la Belgique et le Luxembourg」：「Ces bornes frontières belgo-prussiennes forment, depuis leur implantation sur l'ancienne frontière entre la Belgique et la Prusse, la frontière grand-ducale avec la province de Luxembourg」 | B |
| 30 | 法盧：1839 年 Belgium–France–Luxembourg 三國交界點確立，往後只有 2007 年 Russange 與 Sanem 之間互換 87,679 平方公尺 | 法文維基「Frontière entre la France et le Luxembourg」：「La dernière modification du tracé de la frontière date de 2007 avec l'échange de terrains d'une superficie totale de 87 679 m2 entre la commune française de Russange et celle luxembourgeoise de Sanem」 | B |

- **一則不採用的說法（C）**：英文維基「Borders of Belgium」寫「The border was redrawn in 1919 after the Treaty of Versailles, with the French-speaking province being transferred to Luxembourg.」我讀的凡爾賽條約第 31 至 41 條裡沒有任何比利時與盧森堡之間的領土移轉，所以這句我**無法證實，也不採用**；比盧邊界我採第 28、29 項。
- 比盧邊界、比法邊界我沒有讀到條約原文，只有維基百科。「與今日相同」是「沒有找到變動」，不是「證明沒變動」。

## A.7 在 A 部分沒有涵蓋的

- 條約所附的地圖、勘界議定書（沒有逐公里比對）。
- 萊茵河法德段、摩澤爾河、馬士河的河道整治是否讓線位移：只知道馬士河荷比段有 2018 年的互換（第 26 項）；萊茵河段（大亞爾薩斯運河 1950 年代興建等）我沒有查。
- 德比邊界戰後調整的實際面積（A.1 第 11 項）。
- Natural Earth 的線本身有多準：我只做了 A.0 那個五點側別檢查。

---

# B. 海岸線與須德海

## B.0 1940 年 5 月是陸地還是水面

| 地方 | 1940-05-10 | 關鍵日期 | 等級 |
| --- | --- | --- | --- |
| 阿夫魯戴克大堤（Afsluitdijk） | **已完工的堤**（水上的一條線） | 最後的缺口 Vlieter 1932-05-28 合龍；1933 通車 | A |
| 艾瑟爾湖（IJsselmeer，前須德海） | **水面**（內湖） | 1932-05-28 起改稱 IJsselmeer；荷軍 1940 年用小型船隊守它 | A |
| 維靈厄湖圩田（Wieringermeer） | **陸地** | 1929 圍堤合龍，**1930-08-21 排乾** | A（年份）／B（日期） |
| 東北圩田（Noordoostpolder） | **水面**（圍堤尚未合龍） | 萊默爾—烏爾克的堤 1939-10-03 合龍；**圍堤全線 1940-12-13 合龍**；1941-01-13 開始排水；**1942-09-09 排乾** | B |
| 烏爾克（Urk） | 有堤連到萊默爾，周圍仍是水 | 1939-10-03 起「不再是島」（僅維基百科） | B |
| 斯霍克蘭（Schokland） | **島**（水面中的狹長島） | 到 1942 年排乾才連到陸地 | B |
| 東弗萊福圩田（Oostelijk Flevoland） | **水面** | 圍堤 1956-09-13 合龍，1957 年 6 月排乾 | A（年份）／B（日期） |
| 南弗萊福圩田（Zuidelijk Flevoland） | **水面** | 圍堤 1967 年 10 月合龍，1968 年 5 月排乾 | B |
| 馬克爾湖（Markermeer） | **水面**（此時還是 IJsselmeer 的一部分） | 隔開它的 Houtribdijk 在 1963 至 1975 年建，計畫中的馬克爾圩田沒蓋 | B |
| 澤蘭（Zeeland）各島 | **各島分開**，沒有三角洲工程 | 三角洲工程 1954 至 1997 年；Oosterschelde 攔潮閘 1986 | A（1940 的狀態）／B（工程日期） |
| 勞沃斯海（Lauwerszee） | **海灣（水面）** | 1969-05-25 封閉成勞沃斯湖（Lauwersmeer） | B |

你的假設：**全部成立。** 東北圩田的印象（1940 年 12 月合龍、1942 年排乾）完全正確。要補的只有烏爾克：1939 年起已有一道堤連到萊默爾，所以圖上若畫細節，烏爾克不是孤立的島（比例尺下可忽略）。

## B.1 證據

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 31 | 阿夫魯戴克大堤 1932-05-28 最後一個缺口 Vlieter 合龍，須德海改稱 IJsselmeer；隔年通車 | Rijkswaterstaat（荷蘭水利署）的大堤介紹頁：「Op 28 mei 1932 werd het laatste sluitgat, de Vlieter, dichtgemaakt. De afsluiting was een feit, de Zuiderzee heette voortaan het IJsselmeer.」https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/waterkeringen/dijken/afsluitdijk | A |
| 32 | 水利署的百年專題：各圩田完成年份 | 「Met de aanleg van Wieringermeer (1930), Noordoostpolder (1942), oostelijk Flevoland (1957) en zuidelijk Flevoland (1968) ontstond er 165.000 ha nieuw land.」https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/100-jaar-zuiderzeewet | A（年份） |
| 33 | 維靈厄湖圩田 1930-08-21 排乾；東北圩田的圍堤 1936-04-29 開工、**1940-12-13 合龍**，總長 54.5 公里；1940-12-17 至 1942-04-13 之間抽水 | 荷蘭語協會雜誌《Neerlandia》第 54 年（約 1950 年的文章，不是官方文件）：「Hij viel op 21 Augustus 1930 droog.」「29 April 1936 werd begonnen, 13 December 1940 was de dijk gedicht.」「In totaal is tussen 17 December 1940 en 13 April 1942 geloosd」https://dbnl.org/tekst/_nee003195001_01/_nee003195001_01_0120.php | B |
| 34 | 東北圩田：1939-10-03 萊默爾與烏爾克之間的堤合龍，烏爾克不再是島；1940-12-13 南側堤合龍；1941-01-13 開始排水；1942-09-09 正式排乾，斯霍克蘭不再是島 | 荷文維基「Noordoostpolder」：「Op 3 oktober 1939 werd de dijk tussen Lemmer en Urk gesloten. Urk was voortaan geen eiland meer.」「De polder viel officieel droog op 9 september 1942. Nu was ook Schokland niet langer een eiland」（僅維基百科。同頁對 1940-12-13 合龍的地點寫「nabij Schokkerhaven」，與《Neerlandia》說法的細節不同——後者寫堤從萊默爾經烏爾克到 Ramspol；日期兩邊一致） | B |
| 35 | 英文維基「Zuiderzee Works」：東北圩田「The encircling dikes were both closed in December 1940, and the pumping stations started draining in early 1941. The Noordoostpolder was considered to be sufficiently drained in September 1942」；維靈厄湖：「The first polder, Wieringermeer, was dammed in 1929 and fully drained in 1930.」 | https://en.wikipedia.org/wiki/Zuiderzee_Works（僅維基百科，與第 33、34 項互相印證） | B |
| 36 | 荷蘭軍方的記述：1940 年的敘述裡 IJsselmeer 已是 IJsselmeer，岸邊港口（Medemblik、Enkhuizen、Hoorn、Edam、Volendam、Amsterdam）被視為進攻的門戶；湖上有小型船隊 | `doorman.txt:702`：「Furthermore, the banks of the IJsselmeer, with the ports of Medemblik,」；`doorman.txt:1044`：「The IJsselmeer itself was guarded by a small flotilla consisting of a few armoured」 | A |
| 37 | 東弗萊福圩田圍堤 1956-09-13 合龍；南弗萊福 1967 年 10 月完成圍堤、1968 年 5 月排乾 | 英文維基「Zuiderzee Works」：「the dike was closed on 13 September 1956」；「Starting in early 1959, this was finished in October 1967.」 | B |
| 38 | 馬克爾湖之間的 Houtribdijk 1963 至 1975 年建，馬克爾圩田沒有蓋 | 同上：「Construction of this dike, known later as the Houtribdijk or Markerwaarddijk, progressed slowly, lasting from 1963 to 1975」 | B |
| 39 | 烏爾克、斯霍克蘭與維靈厄島後來都連到陸地 | 同上：「The former islands of Urk and Schokland, and Wieringen got connected to the mainland.」（維靈厄島連陸的日期這頁沒寫；我推論是隨 1930 年維靈厄湖圩田排乾，但**沒有來源**。1940 年 5 月它已經連陸，這一點在比例尺下不重要。） | B |
| 40 | 澤蘭各島 1940 年的樣子：荷蘭軍方記述把澤蘭描述為「島嶼地區」；南貝弗蘭靠一道堤與北布拉邦連接；瓦爾赫倫（Walcheren）與南貝弗蘭之間只有 Sloedam | `doorman.txt:716`：「South Beveland is joined to the mainland of North Brabant by means of a dam,」；`doorman.txt:712`：「The chief island in this territory is Walcheren, both because the approach to」；`doorman.txt:718`：「Sloedam. South Beveland itself is intersected by the Hansweerd Wemeldinge」 | A |
| 41 | 三角洲工程是戰後的事：1953 年洪水之後設立三角洲委員會，工程 1954 至 1997 年，Oosterschelde 攔潮閘 1986 年完成 | 英文維基「Delta Works」：「Constructed between 1954 and 1997」；荷文維基「Deltawerken」：「Het project werd compleet verklaard na oplevering van de Oosterscheldekering (1986), de Maeslantkering (in 1997)」 | B |
| 42 | 勞沃斯海 1969-05-25 封閉 | 荷文維基「Lauwerszee」：「Op 25 mei 1969 werd hij afgesloten.」；英文維基「Lauwersmeer」：「Final enclosure and separation from the Wadden Sea took place on 25 May 1969」 | B |

- **日期不一致處（C）**：英文維基「Lauwersmeer」的導言說湖形成於 1969-05-23（最後兩個沉箱放下的日子），內文與荷文維基都寫 1969-05-25 封閉；採 **1969-05-25**。對 1940 年的地圖沒有影響。
- 1940-12-13 圍堤合龍的**地點**各說不同（見第 34 項）；日期兩邊一致，採 **1940-12-13**。
- 水利署頁面直接支持的是年份（1930、1932、1942、1957、1968）與 1932-05-28；我沒有讀到水利署對 1940-12-13 與 1939-10-03 的原文，這兩個日期來自維基百科與《Neerlandia》。如果專案要把這兩個日期寫進畫面，建議再找官方（Rijkswaterstaat 或 Zuiderzeeland）的頁面。

---

# C. 防線

## C.1 馬其諾防線

**範圍的敘述**

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 43 | 拉費爾泰（La Ferté）是個小型步兵工事，位於阿登省，**標示防線的北界**，也是 1940 年德軍最先攻擊的一組。1940-05-18 至 19 夜間被攻下 | 法文維基「Ouvrage de La Ferté」：「C'est l'un des points les plus célèbres de la ligne, marquant la limite septentrionale de la ligne fortifiée」；英文維基「Maginot Line」：「On 19 May, the German 16th Army captured the isolated petit ouvrage La Ferté (south-east of Sedan)」 | B |
| 44 | 1934 年新一輪工程在法屬薩爾與「蒙梅迪周圍面向比利時」展開 | 法文維基「Ligne Maginot」：「une nouvelle série de chantiers s'ouvre dans la Sarre française et autour de Montmédy face à la Belgique」（`fr-maginot.txt:26`） | B |
| 45 | 防線的主體「從瑞士到盧森堡」，1934 年後另有一條輕得多的延伸到多佛海峽 | 英文維基「Maginot Line」：「The line stretched from Switzerland to Luxembourg and a much lighter extension was extended to the Strait of Dover after 1934.」 | B |
| 46 | 蒂永維爾（Thionville）一帶是最完整的防區，萊茵河沿岸則是兩道河岸碉堡線，不是大型工事 | 法文維基：「Le secteur fortifié de Thionville est le secteur le mieux fortifié de toute la ligne」「Le franchissement du Rhin (large de plus ou moins 200 mètres) est interdit par la construction dès 1930 de deux lignes de défense」 | B |
| 47 | 德軍的視角（官方戰史）：C 集團軍群面對「從隆維（Longwy）到瑞士」的馬其諾防線，只有十七個師 | `ellis-3.txt:481`：「Maginot Line from Longwy to Switzerland had only seventeen divisions」（前一行 `ellis-3.txt:480` 是 Army Group C 的名稱。這句描述的是德軍的對面，間接支持，所以我不當作防線北端在隆維的證據） | A（間接） |
| 48 | 比利時官方報告說比軍的位置「向南延伸，由馬斯河切口與馬其諾防線連接」 | `belgium-2.txt:430-431`：「with the Maginot Line by the Meuse cutting--the」（接上一行「fortified town of Antwerp and extended south and connected」，兩行合讀） | A |

沒有找到的：「經隆吉永」這個說法我**沒有找到文字來源**。工事座標（下表）本身顯示：La Ferté（東經 5.236、北緯 49.585）、Chesnois、Thonnelle、Velosnes、Fermont（5.662、49.456）排成一串往東南，隆吉永鎮（Wikidata Q659931，東經 5.601、北緯 49.447）就在 Velosnes 與 Fermont 這一段的南邊；蒙梅迪鎮（Q229792，5.366、49.519）也在這一串的南邊。也就是說「從 La Ferté 往東南，經蒙梅迪、隆吉永一帶」與座標吻合，但這是我拿座標推的，不是哪份文件的敘述。

**用 Wikidata 找工事**

查詢日期 2026-11-28，端點 `https://query.wikidata.org/sparql`，User-Agent `map-research/1.0`。
一開始用「屬於（P361）馬其諾防線（Q162746）」查，只得到 6 個在範圍內的項目，漏很多；改用「是一個（P31）gros ouvrage（Q124035054，大型工事）或 petit ouvrage（Q124035119，小型工事）」且有座標（P625），回傳 37 個，**27 個落在地圖範圍內**。查詢如下：

```
SELECT DISTINCT ?item ?itemLabel ?coord ?clsLabel WHERE {
  VALUES ?cls { wd:Q124035054 wd:Q124035119 }
  ?item wdt:P31 ?cls .
  ?item wdt:P625 ?coord .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "fr,en". }
} LIMIT 1000
```

兩個類別編號是我用 `wbsearchentities`（搜「gros ouvrage」「petit ouvrage」）找到的，英文描述分別是「large fort of the Maginot Line」與「small fort of the Maginot Line」。原始回傳存在 `scratchpad/france/wd/r3.json`，範圍內的 27 筆在 `scratchpad/france/wd/inb3.json`。座標來源：Wikidata P625，十進位度，已四捨五入到三位。
Wikidata 沒有收錄全部的工事（例如多數碉堡 casemate 與小型的「casemate d'intervalle」都不在這兩個類別），所以這是「有座標的工事」，不是完整清單。

**沿線由西到東的 15 個主要工事**

| # | 工事 | Wikidata | 類別 | 經度 | 緯度 | 防區（依法文維基） |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | ouvrage de La Ferté（拉費爾泰） | Q1798794 | 小型 | 5.236 | 49.585 | 蒙梅迪（北端） |
| 2 | ouvrage du Chesnois | Q3358770 | 大型 | 5.333 | 49.577 | 蒙梅迪 |
| 3 | ouvrage de Thonnelle | Q3358747 | 小型 | 5.392 | 49.550 | 蒙梅迪 |
| 4 | ouvrage de Velosnes | Q3358748 | 大型 | 5.451 | 49.500 | 蒙梅迪 |
| 5 | ouvrage de Fermont | Q3358725 | 大型 | 5.662 | 49.456 | 克呂斯（Crusnes） |
| 6 | ouvrage de Latiremont | Q3358728 | 大型 | 5.743 | 49.461 | 克呂斯 |
| 7 | ouvrage de Soetrich | Q3358745 | 大型 | 6.169 | 49.430 | 蒂永維爾 |
| 8 | ouvrage du Kobenbusch | Q3358780 | 大型 | 6.238 | 49.434 | 蒂永維爾 |
| 9 | ouvrage du Hackenberg | Q1411720 | 大型 | 6.365 | 49.344 | 蒂永維爾 |
| 10 | ouvrage d'Anzeling | Q3358706 | 大型 | 6.450 | 49.250 | 布萊（Boulay） |
| 11 | ouvrage de Denting | Q428681 | 小型 | 6.543 | 49.202 | 福爾尚（Faulquemont） |
| 12 | ouvrage du Simserhof | Q2042145 | 大型 | 7.372 | 49.059 | 羅爾巴赫（Rohrbach） |
| 13 | ouvrage du Schiesseck | Q3358785 | 大型 | 7.399 | 49.060 | 羅爾巴赫 |
| 14 | ouvrage du Hochwald | Q600721 | 大型 | 7.834 | 48.985 | 阿格諾（Haguenau） |
| 15 | ouvrage de Schoenenbourg | Q1418854 | 大型 | 7.912 | 48.967 | 阿格諾 |

「防區」欄的依據是法文維基「Ligne Maginot」的編制敘述（`fr-maginot.txt:306` 蒂永維爾防區含 Soetrich、Kobenbusch 等；`fr-maginot.txt:266-268` 與 `:284-287` 列出各軍的防區）；**我沒有逐一用文件確認每個工事屬於哪個防區**，只有蒂永維爾防區那句直接列了 Soetrich、Kobenbusch、Immerhof、Bois-Karre 的名字，其他是我依座標與防區順序的歸類，標為 B（我自己的歸類）。

**範圍內其餘 12 個**（有座標、在地圖內）

| 工事 | Wikidata | 類別 | 經度 | 緯度 |
| --- | --- | --- | --- | --- |
| ouvrage d'Eth | Q3358710 | 小型 | 3.656 | 50.318 |
| ouvrage de Bersillies | Q3358717 | 小型 | 4.006 | 50.327 |
| ouvrage de La Salmagne | Q3358761 | 小型 | 4.019 | 50.322 |
| ouvrage de Boussois | Q3358720 | 小型 | 4.053 | 50.296 |
| ouvrage du Mauvais-Bois | Q979556 | 小型 | 5.796 | 49.465 |
| ouvrage de l'Immerhof | Q3358758 | 小型 | 6.136 | 49.425 |
| ouvrage du Mont-des-Welches | Q3358781 | 大型 | 6.408 | 49.318 |
| ouvrage de Berenbach | Q3358716 | 小型 | 6.450 | 49.233 |
| ouvrage de Coume | Q980886 | 小型 | 6.586 | 49.183 |
| ouvrage du Grand-Hohékirkel | Q3358773 | 小型 | 7.505 | 49.053 |
| ouvrage de Lembach | Q3358732 | 小型 | 7.774 | 48.996 |
| ouvrage du Four-à-Chaux | Q1439997 | 大型 | 7.798 | 48.997 |

最上面四個（Eth、Bersillies、La Salmagne、Boussois）在**莫伯日（Maubeuge）一帶，離主線很遠**（東經 3.7 至 4.1 度），是 1934 年後面向比利時的延伸。我沒有查到這四個屬於哪個防區的文字；英文維基只說法軍在撤退路上「overran France's border defence with Belgium and several Maginot Forts in the Maubeuge area」（`maginot.txt:193`，僅維基百科）。畫主線時建議不連它們。
範圍內最南的是 Schoenenbourg（北緯 48.967）。防線往南沿萊茵河到瑞士，在地圖南緣（北緯 48.5）以外，所以只有萊茵河北段的河岸碉堡在圖內。

**結論**：防線北端在 La Ferté 附近（B），沿線找到 15 個主要工事；Wikidata 在範圍內共有 27 個有座標的大小工事。

## C.2 比利時的 KW 線（Koningshooikt—Wavre）

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 49 | KW 線以兩端的地名命名：Koningshooikt 與 Wavre；1939 年在安特衛普—那慕爾（Antwerp-Namur）線上動工，由許多道工事、連續的反戰車障礙與淹水設施組成 | `belgium-A16.txt:119-121`：「In 1939, the construction of a fortified position on the Antwerp-Namur」「line was begun. This position, known as K.W. from」「the names of the terminal points (Koningshoyckt and Wavre),」 | A |
| 50 | 走向：經 Koningshooikt—梅赫倫（Malines）—魯汶（Louvain）—Wavre | `belgium-2.txt:415-417`：「line, which runs through Koningshoyckt-Malines-Louvain-Wavre,」「is known as the K.W. position, after the places at」「either end.」 | A |
| 51 | 比軍整條防線包含三部分：安特衛普要塞、KW 線、那慕爾要塞 | `belgium-2.txt:427-428`：「The Belgian line thus embraced the fortified town of」「Antwerp, the K.W. line, and the fortified town of Namur.」 | A |
| 52 | 這些工事「1940 年 5 月完成」（比利時官方報告的說法） | `belgium-A16.txt:125-127`：「An underground telephone system and a planned road system」「completed the equipment of the position. These works were」「completed in May 1940.」（引文跨三行，第三行 `completed in May 1940.` 是 `belgium-A16.txt:127`） | A |
| 53 | 盟軍把防線選在迪勒河（Dyle）：英國遠征軍守迪勒河從 Wavre 到魯汶約 17 英里，比軍在其左（北）側 | `ellis-3.txt:170`：「force holding approximately seventeen miles of the Dyle, from Wavre to」；`ellis-3.txt:173`：「British left the Belgian Army was falling back to continue the Allied」 | A |

兩端座標：Koningshooikt（Wikidata Q1011374，今日屬 Lier 市）東經 4.611、北緯 51.095；Wavre（Q181314）東經 4.600、北緯 50.717。座標來源是 Wikidata。
KW 線與 Dyle 線**不能直接畫等號**：KW 線是比利時自己建的工事帶，Dyle 是盟軍要守的河線，兩者大致重疊在魯汶—Wavre，但我沒有找到文字說它們完全一致。

## C.3 荷蘭的格雷伯線與荷蘭要塞

荷蘭軍方的記述（Doorman，1944）用的名稱與一般英文不同：**「Holland Fortress」＝荷蘭要塞（Vesting Holland）**，**「Valley position」＝格雷伯線（Grebbelinie）一帶的山谷陣地**。我把兩個名稱對起來的依據是兩份描述的範圍相同（見下）；Doorman 自己沒有寫「Grebbe line」這個詞，只提到格雷伯山（Grebbeberg）的戰鬥。

| # | 事實 | 來源與原文 | 等級 |
| --- | --- | --- | --- |
| 54 | 荷蘭要塞的東線：舊「新荷蘭水線」，由北到南是 Muiden—Weesp—Breukelen，再到烏特勒支以東，接 Schalkwijk—Leerdam—Gorinchem；南線靠 Biesbosch、Hollandsch Diep 與 Haringvliet 的水域 | `doorman.txt:817-822`：「Even in the past a line had been constructed for this purpose, the "New Holland」「(from north to south) Muiden-Weesp-Breukelen, and then to the east of the」「Hollandsch Diep and the Haringvliet (south front of the Holland Fortress).」 | A |
| 55 | 東線全長約 60 公里 | `doorman.txt:838`：「The length of the east front of the Holland Fortress was about 60 km. Allowing」 | A |
| 56 | 「Valley position」：南北走向，從 Eemnes 往東經 Amersfoort，再沿 Woudenberg—Veenendaal—Rhenen；北段有淹水能力 | `doorman.txt:873-875`：「This position, too, which runs from north to south, from Eemnes eastward by」「way of Amersfoort, thence along the line Woudenberg-Veenendaal-Rhenen,」「possesses great natural strength, because in several places, especially in the」 | A |
| 57 | 這條陣地「從 IJsselmeer 到 Rhenen 不超過 40 公里」；荷軍統帥部決定把主防線選在這裡 | `doorman.txt:886`：「The length, from the IJsselmeer to Rhenen, is not more than 40 km., so that a」；`doorman.txt:898`：「select the Valley position as the line in which the Dutch forces should carry on」 | A |
| 58 | 戰鬥發生在格雷伯山（Rhenen 附近） | `doorman.txt:2174`：「held by the Eighth Brigade of Infantry, in particular close to the Grebbeberg, was」 | A |
| 59 | 英文維基把格雷伯線描述為「從 Rhenen 的格雷伯山往北到 IJsselmeer」，1939 年重新加強 | 英文維基「Grebbe line」：「The Grebbe Line ran from the Grebbeberg in Rhenen northwards until the IJsselmeer.」（僅維基百科；與第 56、57 項互相吻合，這是我把 Doorman 的「Valley position」與格雷伯線視為同一條的依據） | B |
| 60 | 荷蘭要塞作為正式名稱：1922 年設指揮部；四個正面：北線 Wijk aan Zee—Edam，東線 Muiden—烏特勒支—Gorinchem，南線 Biesbosch—Hellevoetsluis，西線沿北海岸 | 荷文維基「Vesting Holland」：「het oostfront: Muiden-Utrecht-Gorinchem, langs de voormalige Nieuwe Hollandse Waterlinie,」「het zuidfront: Biesbosch-Hellevoetsluis,」（僅維基百科；東線與 Doorman 的敘述吻合） | B |

座標（Wikidata）：Rhenen（Q10040）東經 5.569、北緯 51.960；Eemnes（Q10037）5.257、52.254；Muiden（Q9948）5.071、52.329；Gorinchem（Q244327）4.974、51.831。
格雷伯線的兩端：北端在 IJsselmeer 岸邊（Eemnes 一帶，Spakenburg 附近的說法來自第 59 項頁面：「parts of the area between Spakenburg and the Grebbeberg were to be flooded」），南端在 Rhenen 的格雷伯山。
荷蘭要塞的東線 Muiden 到 Gorinchem 之間，Doorman 沒有列出烏特勒支以外的中間點座標，我只列兩端。

---

# 未證實的線索（記憶，沒有出處，不採用）

- 凡爾賽條約的生效日是 1920-01-10（我記得；與德文維基「ab 10. Januar 1920」一致，但我沒有在條約頁面上看到這個日期）。
- 弗蒙（Fermont）屬於隆吉永一帶的防區（我記得；沒有查）。
- 荷蘭要塞的「水線」在 1940 年 5 月的淹水範圍實際多大，沒有查。

# 沒做到的事

- **條約本文**：德盧 1984 年邊界條約（UN 條約集）與 1956 年德比邊界條約我都沒有讀到本文（前者是掃描檔、後者根本沒找到線上本文），所以 A 部分許多結論只到 B。
- **德比邊界戰後調整的面積**：查不到最終面積；只有 1949 年臨時移交總量 20 平方公里。
- **萊茵河法德段的河道與深泓線變動**：沒有查。
- **荷蘭的官方一手來源**：1940-12-13 與 1939-10-03 兩個日期，我只有維基百科與《Neerlandia》；水利署的頁面只直接支持 1932-05-28 與各圩田完成的年份。
- **馬其諾防線各工事屬於哪個防區**：只有蒂永維爾防區直接有名單，其餘是我依座標歸類。Wikidata 只有有座標的工事，碉堡類沒收。
- **隆吉永**：沒有任何文件說防線「經過隆吉永」，只有座標推論。
- 美國或法國方面的一手文獻（例如法軍的馬其諾防線敘述）沒有找；比利時官方報告只讀了本機的 `belgium-2.txt` 與 `belgium-A16.txt`。
- 引文檢查：我寫完後用程式把文件裡的外文引文對照抓下的網頁文字與本地全文，逐句比對（空白正規化後），除了帝國法令公報（圖片，用眼睛讀）與幾個條目標題外都找得到。
  抓下的網頁文字放在 `scratchpad/france/web/` 與 `scratchpad/france/mydl/`，是暫存區，可能被清掉；整份文件沒有經過獨立驗證者抽查。
- 這份文件**沒有改專案其他檔案**，也沒有更新 `docs/devlog.md`、`docs/decisions.md` 或 `docs/roadmap.md`（交辦只要求這一個檔）。
