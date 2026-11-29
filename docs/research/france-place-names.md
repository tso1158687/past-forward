# 法國戰役一章 52 個城市在 1940 年 5 月 10 日的歸屬與名稱：查證

**狀態：城市資訊卡上「1940 年 5 月 10 日屬於」「當時的正式名稱」「說明」依這份文件建立（2026-11-28，查證助手整理，尚待主對話抽查引文）。
之後要改 `src/app/data/scenarios/france-1940/cities.ts` 的 `period`，先改這份文件。**
這一章沒有圖集，所以沒有「圖集上的寫法」一欄。

## 結論摘要

- **一手或官方原文只有三組**：德國帝國統計年鑑（德國各城的行政區與寫法，A）、1984 年盧森堡語言法第 5 條（列出被它廢止的 1830、1832、1834 年命令，A）、比利時 1932 年語言法條文（只找到經過修訂的轉載版，B）。
- **其餘全部是 B**：法國、荷蘭、英國各城的省（郡）別，以及比利時各城的省別，我沒有取得 1940 年當時的原文，依據的是維基百科／維基數據與「這些行政區自 1940 年以來沒有變動」這個常識（例外：巴黎，塞納省 1964 年撤銷；布魯塞爾與魯汶所屬的布拉班特省 1995 年分割）。這些都標在逐城表的「查證程度」。
- **三個陷阱都查清楚了**：
  1. **沙勒維爾與梅濟耶爾**：1940 年是兩個獨立市鎮，1966 年 10 月 1 日合併。
  2. **薩爾布呂肯**：1940 年屬「薩爾蘭」（Saarland），不是萊茵省；納粹黨的區名當時是 Saarpfalz，12 月才改 Westmark。
  3. **蒙科爾內**：有兩個同名地方，戰史上的是埃納省那一個。
- **列日**：1940 年的官方拼法是 **Liége**（尖音符），1946 年才改成 Liège。
- **比利時的荷語名稱沒有找到法令**：1932 年語言法只規定各地行政使用哪種語言，沒有列城名。查到的線索是 1929 年比利時皇家法蘭德斯學院的文章說，市鎮拼法的皇家命令到當時為止沒有定案；官方拼法要到 1972、1988 年才由皇家命令確定（那一句是搜尋結果的轉述，我沒有讀到原文）。所以荷語名稱（Antwerpen、Gent、Leuven、Brugge、Oostende、Ieper、Nieuwpoort）是「當地通行寫法」，不是「法令寫定的名稱」，資訊卡的說明欄已照實寫。
- **盧森堡**：當時法文與德文都可用於行政，盧森堡語沒有官方地位；城名在法令上的寫法沒有找到。
- **海牙**：法定名稱是 's-Gravenhage，「Den Haag」是 1990 年中才用於一般場合的行政名稱。只有維基百科。

## 可信度分級

沿用 [minsk-events-verified.md](minsk-events-verified.md)：**A** 是一手史料、官方文件，引文直接支持；**B** 是只有維基百科或其他二手轉載、或引文只間接支持。
本文件的引文大多是用網頁抓取工具讀出來的，不是我親眼逐字對過原頁；**德國兩頁掃描（S. 21、S. 256）是我自己讀的圖**，其餘請抽查。

## 怎麼查的

1. 座標：先用 Natural Earth（`tools/.cache/ne_10m_populated_places_simple.geojson`）；沒收錄的城市本來要查 Nominatim，但 Nominatim 這個環境一直回 HTTP 629，只取得色當、敦克爾克、亞琛三城的結果（標「OSM」），其餘改用維基數據（標「WD」，取自該城的 P625 座標）。
2. 比利時：找 1932 年 6 月 28 日語言法的條文，確定各省（區）的行政語言。
3. 德國：找 1940 年前後的帝國統計年鑑，確認行政區劃。
4. 盧森堡、荷蘭、列日、沙勒維爾與梅濟耶爾、巴黎、科布倫茲：各查一個專門問題（見下面來源）。
5. 沒有取得的來源：比利時官方公報（ejustice 連線被重設）、BOSA 的 1966 年協調版語言法（被機器人驗證擋下）、盧森堡 Legilux（頁面沒有內容）、`genealogy.net`、`geneawiki`（被擋或 403）。這些都記為「被擋」，沒有繞過。

## 來源

| 代號 | 文件 | 原文引句 | 等級 |
| --- | --- | --- | --- |
| SJ41 | 《Statistisches Jahrbuch für das Deutsche Reich》S. 21，表「Zahl der Gemeinden und Kreise in den Ländern und größeren Verwaltungsbezirken am 1. Januar 1941」。Mannheim 大學數位館掃描，檔案夾標 1939，內容含 1941 年 1 月 1 日資料，實際年度未確定。https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514401303_1939/pdf/514401303_0073.pdf | 「Rheinprovinz」下列「Reg.-Bez. Koblenz」「Düsseldorf」「Köln」「Trier」「Aachen」；另有獨立一列「Saarland」（243 個市鎮） | A |
| SJ41-R | 同年鑑 S. 256，表「Rundfunkteilnehmer am 1. April 1940」。https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514401303_1939/pdf/514401303_0308.pdf | 第 1 表同樣把「Rheinprovinz」與五個「Reg.-Bez.」、「Saarland」分列；第 2 表「Großstädte」列「Aachen」「Düsseldorf」「Köln」「Königsberg (Pr.)」「Saarbrücken」；第 3 表「Gaue」列「Saar-Pfalz」「Koblenz-Trier」「Köln-Aachen」「Düsseldorf」 | A |
| LAW1932 | 〈Loi du 28 juin 1932 sur l'emploi des langues en matière administrative (Modifiée)〉，Laval 大學 CEFAN 資料庫轉載（頁面混有 1954、1962 年的修訂標記，不是 1932 年原始文字）。https://axl.cefan.ulaval.ca/europe/belgiqueetat-loi1932.htm | 第 1 條第 1 項：「Dans les provinces d'Anvers, de la Flandre occidentale, de la Flandre orientale et du Limbourg,」「dans l'arrondissement de Louvain et dans l'arrondissement de Bruxelles, sauf les communes indiquées à l'article 2, § 5,」「font usage de la langue néerlandaise.」第 2 項：「Dans les provinces de Liège, de Luxembourg, de Namur et du Hainaut,」「et dans l'arrondissement de Nivelles, elles font usage de la langue française.」第 2 條第 3 項：「Les avis et communications qu'elles ont à faire au public sont rédigés dans les deux langues nationales.」第 2 條第 5 項列布魯塞爾都會區各市鎮，含「Bruxelles」 | B |
| LU1984 | 〈Loi du 24 février 1984 sur le régime des langues〉，同一資料庫轉載。https://axl.cefan.ulaval.ca/europe/luxembourg-loi1984.htm | 第 3 條：「il peut être fait usage des langues française, allemande ou luxembourgeoise」；第 5 條廢止的三項命令：「Arrêté royal grand-ducal du 4 juin 1830」「Dépêche du 24 avril 1832」「Arrêté royal grand-ducal du 22 février 1834」（命令名稱是抓取工具的轉述，條文原句未逐字取得） | A（只證明有這三項命令） |
| LU-WP | 英文維基百科〈Languages of Luxembourg〉 | “Until 1984, the official use of the languages was based on the grand-ducal decrees of 1830, 1832 and 1834” 與 “allowed the free choice between German and French” | B |
| KVAT29 | H. J. van de Wijer，〈Uit de geschiedenis van de spelling der Vlaamsche gemeentenamen〉，《Verslagen en mededelingen van de Koninklijke Vlaamse Academie voor Taal- en Letterkunde》1929。https://dbnl.org/tekst/_ver025192901_01/_ver025192901_01_0058.php | 「wordt bepaald dat de Regeering bij koninklijk besluit de spelling der gemeenten en der gehuchten zal regelen.」與「Officieel gesproken was het werk der Spellingcommissie totaal nutteloos geweest」 | A（只證明到 1929 年為止拼法沒有官方定案） |
| LIEGE46 | areq.net〈Liège〉；英文維基百科〈Liège〉。https://areq.net/lang/fr/Li%C3%A8ge.html | 「l'arrêté du Régent du 17 septembre 1946 approuvant la délibération du Conseil communal de la Ville de Liége du 3 juin 1946」；維基：“Until 17 September 1946, the city's name was written Liége, with the acute accent instead of a grave accent.” | B（二手，但引到命令日期） |
| NL-WP | 荷文維基百科〈Den Haag〉 | 「Den Haag is de zogenaamde 'administratieve naam' die de gemeente sinds medio 1990 voor algemene doeleinden gebruikt.」與「in officiële documenten en bij de Burgerlijke Stand de 'wettelijke naam' 's-Gravenhage gebruikt.」 | B（僅維基百科） |
| KOB-WP | 德文維基百科〈Koblenz〉 | 「Koblenz (bis 1926 Coblenz; mundartlich Kowelenz)」 | B（僅維基百科；1940 至 41 年的拼法 Koblenz 另見 SJ41） |
| SAAR-WP | 德文維基百科〈Gau Westmark〉 | 「ab März 1936 Gau Saarpfalz」與「seit dem 7. Dezember 1940 den neuen Namen Gau Westmark」（另有學術專書說 12 月 3 日；日期不同，尚未判定） | B |
| CHM-U | Universalis〈Charleville-Mézières〉 | 「la réunion, en 1966, des cinq communes de Mézières, Charleville, Mohon, Étion et Montcy-Saint-Pierre」 | B |
| CHM-WP | 法文維基百科〈Charleville-Mézières〉 | 「lors de la fusion intercommunale effective le 1er octobre 1966」 | B（維基標註來自 1967 年一篇 Persée 論文，我沒讀到） |
| SEINE | 法國參議院法案 pjl15-815（https://www.senat.fr/leg/pjl15-815.html）對 1964 年 7 月 10 日第 64-707 號法的說明 | 搜尋工具的轉述：1964 年的法撤銷塞納省，改設巴黎、上塞納、塞納-聖但尼、馬恩河谷四省（引句未逐字取得） | B |
| WD | 維基數據／維基百科：各城的省（郡）、座標 | 見逐城表 | B |

## 52 城

「座標」：NE = Natural Earth，OSM = OpenStreetMap Nominatim，WD = 維基數據（小數三位）。
法國的省名在 1940 年與今日相同（巴黎例外）。「B」代表只有維基百科或維基數據，沒有 1940 年原文。

| id | 1940-05-10 屬於 | 當時的正式名稱（語言） | 依據 | 查證程度 | 座標 |
| --- | --- | --- | --- | --- | --- |
| paris | 法國，塞納省 | Paris（法） | SEINE、WD | B | NE 2.353, 48.858 |
| brussels | 比利時，布拉班特省 | Bruxelles（法）、Brussel（荷） | LAW1932（布魯塞爾都會區，公告用兩種國語） | B | NE 4.331, 50.835 |
| amsterdam | 荷蘭，北荷蘭省 | Amsterdam（荷） | WD | B | NE 4.915, 52.352 |
| cologne | 德國（普魯士）萊茵省，科隆行政區 | Köln（德） | SJ41、SJ41-R | A | NE 6.948, 50.932 |
| rotterdam | 荷蘭，南荷蘭省 | Rotterdam（荷） | WD | B | NE 4.478, 51.922 |
| antwerp | 比利時，安特衛普省 | Antwerpen（荷） | LAW1932（安特衛普省行政用荷語）；名稱無法令 | B | NE 4.413, 51.222 |
| lille | 法國，北部省 | Lille（法） | WD | B | NE 3.078, 50.652 |
| the-hague | 荷蘭，南荷蘭省 | 's-Gravenhage（荷） | NL-WP、WD | B（僅維基百科） | NE 4.270, 52.080 |
| liege | 比利時，列日省 | Liége（法，尖音符） | LAW1932、LIEGE46 | B | NE 5.580, 50.630 |
| namur | 比利時，那慕爾省 | Namur（法） | LAW1932、WD | B | NE 4.870, 50.470 |
| sedan | 法國，阿登省 | Sedan（法） | WD | B | OSM 4.943, 49.703 |
| dunkirk | 法國，北部省 | Dunkerque（法） | WD | B | OSM 2.377, 51.035 |
| calais | 法國，加來海峽省 | Calais（法） | WD | B | NE 1.833, 50.950 |
| arras | 法國，加來海峽省 | Arras（法） | WD | B | NE 2.783, 50.283 |
| amiens | 法國，索姆省 | Amiens（法） | WD | B | NE 2.300, 49.900 |
| reims | 法國，馬恩省 | Reims（法） | WD | B | NE 4.030, 49.250 |
| luxembourg | 盧森堡大公國 | Luxembourg（法）、Luxemburg（德） | LU1984、LU-WP；城名無法令 | B | NE 6.130, 49.612 |
| aachen | 德國（普魯士）萊茵省，亞琛行政區 | Aachen（德） | SJ41、SJ41-R | A | OSM 6.084, 50.776 |
| koblenz | 德國（普魯士）萊茵省，科布倫茲行政區 | Koblenz（德） | SJ41；KOB-WP（1926 年前是 Coblenz） | A | NE 7.600, 50.350 |
| metz | 法國，摩澤爾省 | Metz（法） | WD | B | NE 6.180, 49.120 |
| dover | 英國，肯特郡 | Dover（英） | WD | B | NE 1.300, 51.134 |
| maastricht | 荷蘭，林堡省 | Maastricht（荷） | WD | B | NE 5.677, 50.853 |
| ghent | 比利時，東法蘭德斯省 | Gent（荷） | LAW1932；名稱無法令 | B | WD 3.725, 51.054 |
| utrecht | 荷蘭，烏特勒支省 | Utrecht（荷） | WD | B | NE 5.120, 52.100 |
| dusseldorf | 德國（普魯士）萊茵省，杜塞道夫行政區 | Düsseldorf（德） | SJ41、SJ41-R | A | NE 6.780, 51.220 |
| trier | 德國（普魯士）萊茵省，特里爾行政區 | Trier（德） | SJ41 | A | WD 6.639, 49.756 |
| abbeville | 法國，索姆省 | Abbeville（法） | WD | B | WD 1.835, 50.105 |
| dinant | 比利時，那慕爾省 | Dinant（法） | LAW1932、WD | B | WD 4.914, 50.256 |
| montcornet | 法國，埃納省 | Montcornet（法） | WD（埃納省的；阿登省另有同名舊市鎮） | B | WD 4.017, 49.696 |
| montherme | 法國，阿登省 | Monthermé（法） | WD | B | WD 4.731, 49.886 |
| boulogne | 法國，加來海峽省 | Boulogne-sur-Mer（法） | WD | B | WD 1.614, 50.726 |
| saint-quentin | 法國，埃納省 | Saint-Quentin（法） | WD | B | WD 3.286, 49.848 |
| cambrai | 法國，北部省 | Cambrai（法） | WD | B | WD 3.235, 50.176 |
| bastogne | 比利時，盧森堡省 | Bastogne（法） | LAW1932、WD | B | WD 5.720, 50.004 |
| charleroi | 比利時，埃諾省 | Charleroi（法） | LAW1932、WD | B | NE 4.450, 50.420 |
| leuven | 比利時，布拉班特省 | Leuven（荷） | LAW1932（魯汶區行政用荷語）；名稱無法令 | B | WD 4.704, 50.877 |
| gembloux | 比利時，那慕爾省 | Gembloux（法） | LAW1932、WD | B | WD 4.692, 50.559 |
| hannut | 比利時，列日省 | Hannut（法） | LAW1932、WD | B | WD 5.078, 50.672 |
| breda | 荷蘭，北布拉班特省 | Breda（荷） | WD | B | WD 4.776, 51.589 |
| verdun | 法國，默茲省 | Verdun（法） | WD | B | WD 5.383, 49.160 |
| charleville-mezieres | 法國，阿登省 | Charleville（法）、Mézières（法），兩個獨立市鎮 | CHM-U、CHM-WP | B | WD 4.719, 49.760（合併後的市中心） |
| peronne | 法國，索姆省 | Péronne（法） | WD | B | WD 2.933, 49.929 |
| ostend | 比利時，西法蘭德斯省 | Oostende（荷） | LAW1932；名稱無法令 | B | WD 2.919, 51.226 |
| ypres | 比利時，西法蘭德斯省 | Ieper（荷） | LAW1932；名稱無法令 | B | WD 2.885, 50.851 |
| mons | 比利時，埃諾省 | Mons（法） | LAW1932、WD | B | NE 3.939, 50.446 |
| laon | 法國，埃納省 | Laon（法） | WD | B | WD 3.621, 49.564 |
| bruges | 比利時，西法蘭德斯省 | Brugge（荷） | LAW1932；名稱無法令 | B | NE 3.230, 51.220 |
| nieuwpoort | 比利時，西法蘭德斯省 | Nieuwpoort（荷） | LAW1932；名稱無法令 | B | WD 2.751, 51.129 |
| saint-omer | 法國，加來海峽省 | Saint-Omer（法） | WD | B | WD 2.261, 50.748 |
| arnhem | 荷蘭，海爾德蘭省 | Arnhem（荷） | WD | B | NE 5.923, 51.988 |
| groningen | 荷蘭，格羅寧根省 | Groningen（荷） | WD | B | NE 6.580, 53.220 |
| saarbrucken | 德國，薩爾蘭（納粹黨區 Saarpfalz） | Saarbrücken（德） | SJ41、SJ41-R；SAAR-WP | A（歸屬與寫法）、B（區名日期） | NE 6.970, 49.250 |

### 說明

- **德國六城的「A」**：年鑑列的是 1941 年 1 月 1 日（S. 21）與 1940 年 4 月 1 日（S. 256）的狀態，不是 5 月 10 日當天；萊茵省的五個行政區在這兩個日期之間沒有看到變動，但我沒有找到明說「5 月 10 日」的文件。年鑑只列行政區名稱，城市屬於哪個行政區，是依「行政區以治所命名」推定的（例如科隆行政區的治所是科隆）；這一步是我的推定，沒有表格直接寫出。
- **薩爾布呂肯**：年鑑把「Saarland」列為與「Rheinprovinz」並列的單位，並在黨區表列「Saar-Pfalz」。城市屬於薩爾蘭，是依它是薩爾蘭最大城市推定，年鑑沒有直接寫「薩爾布呂肯屬於薩爾蘭」。
- **比利時的省別**：LAW1932 只證明各省與區的行政語言；城市屬於哪一省，依據的是維基數據（各行政區所屬的省）。魯汶、布魯塞爾在 1940 年屬布拉班特省（1995 年分為法蘭德斯布拉班特與瓦隆布拉班特）。
- **LAW1932 的版本問題**：頁面標了 1954、1962 年的修訂，第 2 條第 5 項的名單也是修訂後的混合版。第 1 條的省別區分（荷語：安特衛普、西法蘭德斯、東法蘭德斯、林堡四省加魯汶與布魯塞爾兩區；法語：列日、盧森堡、那慕爾、埃諾四省尼維爾區（Nivelles））是 1932 年法的架構，但我沒有拿到 1932 年原始公報文字做對照。
- **比利時語言邊界上的城市**：這 52 城裡，沒有一個在 1932 年法特別處理的邊界市鎮（Comines、Mouscron、Enghien 等）。

## 譯名建議

| 城市 | 現用 | 建議 | 理由 |
| --- | --- | --- | --- |
| Ostend | 奧斯滕德 | 奧斯坦德 | 台灣正體中文維基百科條目標題是「奧斯坦德」，「奧斯滕德」只在條目裡當教堂名稱的消歧括號出現。依據僅維基百科。 |
| Reims | 漢斯 | 維持 | 維基百科消歧頁寫「台灣譯漢斯」；條目標題用「蘭斯」，是大陸通行。 |
| Ypres | 伊珀爾 | 維持 | 台灣正體維基百科條目標題是「伊珀爾」，「伊普爾」是法語名的音譯。 |
| Monthermé | 蒙泰梅 | 維持 | 與維基百科標題一致。 |

其餘沒查過台灣譯法：讓布盧（Gembloux）、阿尼（Hannut）、尼烏波特（Nieuwpoort）、佩羅訥（Péronne）。**不確定**是否有更通行的寫法，不建議憑我的印象改。

## 查不到或有疑義的

- 1932 年語言法的原始公報文字（Moniteur belge 1932-06-28 / 29）：ejustice 連線被重設；BOSA 的 1966 年協調版被機器人驗證擋下。
- 比利時各市鎮 1940 年的正式名稱（荷語名稱是否經法令確定）。皇家命令確定拼法的年份（1972、1988）只看到搜尋結果的轉述（聯合國地名專家組工作論文），沒有讀到原文。
- 盧森堡：Mémorial 的原文、1868 年憲法關於語言的條文；城名的法令寫法。占領期間（1940 年 8 月起）的語言禁令超出 5 月 10 日的範圍，沒有用。
- 德國：沒有找到明說「1940 年 5 月 10 日」的行政區劃文件；薩爾蘭在 1940 年 5 月屬哪一級單位，只有年鑑的表。Westmark 改名日期（12 月 3 日或 7 日）。
- 法國、荷蘭、英國、比利時各城省別：沒有 1940 年原文，也沒有逐城用維基百科條目核對；維基數據只對部分城市回傳了行政區（有些只回傳區而不是省）。我是依「這些省自 1940 年起沒有變動」整理。
- Nominatim：本環境持續 HTTP 629，座標只有三城取自 OSM，其餘 NE 與維基數據。NE 的座標精度有些只到小數兩位。

## 未證實的線索（記憶，沒有出處）

- 沙勒維爾在 1606 年建城，梅濟耶爾是更早的要塞城。沒有查，沒有寫進資料。
- 1940 年 5 月 18 日德國併吞歐本-馬爾梅迪（Eupen-Malmedy）。不在這 52 城內，沒有寫進資料。

## 寫進資料時的對應

- `src/app/data/scenarios/france-1940/cities.ts` 每個城市的 `period`：
  - `heldBy`：上表「1940-05-10 屬於」。
  - `officialNames`：上表「當時的正式名稱（語言）」，語言標成 `fr`、`nl`、`de`、`en`。
  - `atlasSpelling`：這一章沒有圖集，一律不填。
  - `note`：只寫有疑義或有陷阱的城市（巴黎、布魯塞爾、海牙、列日、敦克爾克、盧森堡、科布倫茲、蒙科爾內、沙勒維爾與梅濟耶爾、薩爾布呂肯）；比利時法蘭德斯各城共用一則「名稱無法令」的說明。
- 地圖上的城市標籤（`name`）仍是今日中文譯名。
