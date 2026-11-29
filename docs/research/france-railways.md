# 1940 年法國戰役：主要鐵路的查證與畫法

**狀態：12 條線已寫入資料（2026-11-28）：車站節點在 `tools/map-chapters.mjs` 的 `FRANCE_1940.railways`，名稱、通車年與來源在 `src/app/data/scenarios/france-1940/railways.ts` 與 `sources.ts`。要改就先改這份文件。**

做法比照第一章（見 [minsk-railways.md](minsk-railways.md)）：用今日 OpenStreetMap 的線形，逐線查證「1940 年 5 月以前已通車」，通車年份查不到的不畫。

## 怎麼挑的

目標是讓讀者看出這個戰場的交通骨架：德軍從萊茵河左岸、艾費爾與馬斯垂克方向進入比利時與荷蘭，A 集團軍群穿過阿登到色當，再沿索姆河谷往海峽；盟軍則靠巴黎—里爾—布魯塞爾這條軸線和沿海線補給與機動。
挑了 12 條，涵蓋：

- 法國一側的三條北向幹線（巴黎—里爾、巴黎—聖康坦—莫伯日—布魯塞爾、沿海線）與里爾—加來；
- 比荷一側的兩條東西向主線（布魯塞爾—安特衛普—阿姆斯特丹、布魯塞爾—列日—科隆）、阿姆斯特丹—安恆—德國、布魯塞爾—奧斯滕德；
- 阿登與默茲河方向（布魯塞爾—那慕爾—盧森堡、巴黎—漢斯—色當）；
- 法國東北（巴黎—夏隆—南錫）與德國側集結走廊（萊茵河左岸線）。

**與建議清單不同的地方：**

- 「巴黎—夏隆—凡爾登／梅斯」改成「巴黎—夏隆—南錫」。夏隆到凡爾登的線要經聖伊萊爾奧泰普勒（Saint-Hilaire-au-Temple），在夏隆—漢斯線上，那一段的通車日我沒查到；凡爾登—孔夫朗（Conflans-Jarny）到 1873 年通（法文維基），可以日後補。南錫那條是巴黎—斯特拉斯堡幹線，各段日期都查到了。
- 「里爾—阿茲布魯克—敦克爾克／加來」只收里爾—阿茲布魯克—聖奧梅爾—加來；敦克爾克由沿海線（加來—格拉沃利訥—敦克爾克）連到，阿茲布魯克—敦克爾克支線沒查到通車日，沒收。
- 「科隆—特里爾（艾費爾線）」與「特里爾—科布倫茲（摩澤爾線）」沒做，換成萊茵河左岸線一直延伸到美因茲，以免超過 12 條；之後若要補德軍集結的艾費爾線可以另查。
- 「巴黎—布魯塞爾」不走蒙斯，走莫伯日—耶蒙—沙勒羅瓦（TEE 時代也走這條），法文維基稱克雷伊—耶蒙線是「巴黎與布魯塞爾之間的歷史幹線」（Creil–Jeumont 條目）。

可信度分級沿用第一章：**A** 是在官方或鐵道史原文看到明確日期；**B** 是只有百科（含維基百科）；**C** 是推論，不畫。
下面 12 條**全部只有維基百科依據，等級都是 B**：沒有一條線找到官方或鐵道史原文（這次只查了各語言維基百科的路線條目）；每筆引文我都用程式對照下載回來的條目全文逐字核對過（2026-11-28），條目本身引用的原始文件沒有核對。

## 12 條線一覽

| id | 名稱 | 經過的站 | 各段通車年份 | 全線通車年 | 等級 |
| --- | --- | --- | --- | --- | --- |
| `paris-lille` | 巴黎—里爾鐵路（北方鐵路主幹） | 巴黎北站—克雷伊—隆戈（亞眠支線分歧處）—阿拉斯—杜埃—里爾弗朗德 | 巴黎—克萊蒙（經克雷伊） 1846；阿拉斯—里爾 1846；克萊蒙—阿拉斯（最後一段） 1846 | 1846 | B |
| `paris-brussels` | 巴黎—聖康坦—莫伯日—沙勒羅瓦—布魯塞爾鐵路 | 巴黎北站—克雷伊—貢比涅—聖康坦—奧努瓦—莫伯日—沙勒羅瓦—布魯塞爾南站 | 巴黎—克雷伊（巴黎—里爾線的一部分） 1846；克雷伊—貢比涅 1847；貢比涅—聖康坦—耶蒙（法比邊界） 1855；埃爾克利訥—沙勒羅瓦 1852；沙勒羅瓦—布魯塞爾（直達線） 1874 | 1874 | B |
| `amiens-dunkerque-coast` | 亞眠—阿布維爾—布洛涅—加來—敦克爾克沿海線 | 亞眠—阿布維爾—布洛涅—加來城站—格拉沃利訥—敦克爾克 | 亞眠—阿布維爾 1847；阿布維爾—布洛涅 1848；布洛涅—豐蒂內特（加來郊） 1867；豐蒂內特—加來城站（新線形） 1889；敦克爾克—豐蒂內特（經格拉沃利訥） 1876 | 1889 | B |
| `lille-calais` | 里爾—阿茲布魯克—聖奧梅爾—加來鐵路 | 里爾弗朗德—阿茲布魯克—聖奧梅爾—加來城站 | 里爾—豐蒂內特（全線） 1848；豐蒂內特—聖皮埃爾萊加來 1848；豐蒂內特—加來城站（新線形） 1889 | 1889 | B |
| `brussels-amsterdam` | 布魯塞爾—安特衛普—鹿特丹—海牙—阿姆斯特丹鐵路 | 布魯塞爾北站—安特衛普中央—羅森達爾—澤芬貝亨—多德雷赫特—鹿特丹中央—海牙荷蘭站—萊頓—哈倫—阿姆斯特丹中央 | 布魯塞爾—梅赫倫（比利時第一條鐵路） 1835；梅赫倫—安特衛普 1836；安特衛普—羅森達爾 1854；澤芬貝亨—低茨瓦呂偉（接上布雷達—鹿特丹線） 1876；低茨瓦呂偉—多德雷赫特（含穆爾代克橋） 1872；多德雷赫特—鹿特丹 1872；鹿特丹馬勒加特—代爾夫特門站（北岸） 1877；阿姆斯特丹—哈倫 1839；哈倫—萊頓—海牙—鹿特丹 1847 | 1877 | B |
| `brussels-cologne` | 布魯塞爾—魯汶—列日—亞琛—科隆鐵路 | 布魯塞爾北站—科滕貝格—魯汶—蒂嫩—蘭登—瓦雷姆—列日吉耶曼—韋爾維耶—韋爾肯拉特—亞琛—迪倫—科隆 | 魯汶—蒂嫩（今 36 號線） 1837；蒂嫩—瓦雷姆—昂斯 1838；昂斯—列日市中心 1842；列日—韋爾維耶—德國邊界 1843；邊界—亞琛—科隆 1843；布魯塞爾—魯汶（直達線） 1867 | 1867 | B |
| `brussels-luxembourg` | 布魯塞爾—那慕爾—阿爾隆—盧森堡鐵路 | 布魯塞爾盧森堡站—奧蒂尼—那慕爾—羅什福爾-熱默勒—利布拉蒙—阿爾隆—盧森堡 | 布魯塞爾盧森堡區—那慕爾 1856；那慕爾—阿爾隆—盧森堡邊界 1859 | 1859 | B |
| `paris-sedan` | 巴黎—漢斯—沙勒維爾—色當鐵路 | 巴黎東站—沙托蒂耶里—埃佩爾奈—漢斯—勒泰勒—色當 | 巴黎—莫 1849；莫—埃佩爾奈 1849；埃佩爾奈—漢斯 1854；漢斯—勒泰勒 1858；勒泰勒—沙勒維爾 1858；莫雍—色當 1859 | 1859 | B |
| `paris-nancy` | 巴黎—夏隆—維特里—巴勒迪克—南錫鐵路（巴黎—斯特拉斯堡幹線） | 巴黎東站—沙托蒂耶里—埃佩爾奈—夏隆—維特里勒弗朗索瓦—巴勒迪克—科梅爾西—圖勒—南錫 | 巴黎—莫 1849；莫—埃佩爾奈 1849；埃佩爾奈—夏隆 1849；夏隆—維特里勒弗朗索瓦 1850；維特里—巴勒迪克 1851；巴勒迪克—科梅爾西 1851；科梅爾西—弗魯阿爾（經圖勒） 1852；南錫—弗魯阿爾 1850 | 1852 | B |
| `rhine-left-bank` | 萊茵河左岸鐵路（科隆—波昂—科布倫茲—賓根—美因茲） | 科隆—波昂—雷馬根—科布倫茲—賓根—美因茲 | 波昂—科隆 1844；波昂—雷馬根—安德納赫—科布倫茲 1858；賓格布呂克—美因茲 1859；科布倫茲—賓格布呂克（中萊茵谷） 1859 | 1859 | B |
| `amsterdam-emmerich` | 阿姆斯特丹—烏特勒支—安恆—埃默里希鐵路（萊茵鐵路） | 阿姆斯特丹中央—烏特勒支中央—安恆中央—澤芬納爾—埃默里希（德國） | 阿姆斯特丹—烏特勒支 1843；烏特勒支—安恆 1845；安恆—澤芬納爾—埃默里希（接德國網） 1856 | 1856 | B |
| `brussels-ostend` | 布魯塞爾—根特—布魯日—奧斯滕德鐵路 | 布魯塞爾南站—根特聖彼得—布魯日—奧斯滕德 | 根特—布魯日—奧斯滕德 1838；布魯塞爾—根特（直達線，經阿爾斯特） 1856 | 1856 | B |

「全線通車年」取各段中最晚的那一段；那一段若是改道（例如加來城站 1889）也算進去，因為畫上去的線形要用到它。

## 逐線的來源與引文

引文照條目全文抄，括號內是條目語言。網址是各條目在維基百科的頁面；`sources[].id` 見 JSON。

### `paris-lille` 巴黎—里爾鐵路（北方鐵路主幹）（全線 1846）

- 巴黎—克萊蒙（經克雷伊），1846：「25 janvier 1846 : inauguration de la section Paris – Clermont-de-l'Oise.」——Wikipedia (fr), «Ligne de Paris-Nord à Lille»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Nord_%C3%A0_Lille
- 阿拉斯—里爾，1846：「1er avril 1846 : ouverture des tronçons Arras – Lille et Arras – Valenciennes.」——Wikipedia (fr), «Ligne de Paris-Nord à Lille»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Nord_%C3%A0_Lille
- 克萊蒙—阿拉斯（最後一段），1846：「18 juin 1846 : ouverture du dernier tronçon Clermont – Arras.」——Wikipedia (fr), «Ligne de Paris-Nord à Lille»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Nord_%C3%A0_Lille

註：亞眠站在隆戈（Longueau）的 5 公里支線上，不在這條幹線上，所以本線用隆戈而非亞眠；亞眠放在沿海線。

來源 id：`wiki-fr-paris-lille`

### `paris-brussels` 巴黎—聖康坦—莫伯日—沙勒羅瓦—布魯塞爾鐵路（全線 1874）

- 巴黎—克雷伊（巴黎—里爾線的一部分），1846：「25 janvier 1846 : inauguration de la section Paris – Clermont-de-l'Oise.」——Wikipedia (fr), «Ligne de Paris-Nord à Lille»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Nord_%C3%A0_Lille
- 克雷伊—貢比涅，1847：「Le 20 octobre 1847, de Creil à Compiègne via Pont-Sainte-Maxence」——Wikipedia (fr), «Ligne de Creil à Jeumont»，https://fr.wikipedia.org/wiki/Ligne_de_Creil_%C3%A0_Jeumont
- 貢比涅—聖康坦—耶蒙（法比邊界），1855：「Le 11 août 1855, de Saint-Quentin à Jeumont et Erquelinnes (Belgique)」——Wikipedia (fr), «Ligne de Creil à Jeumont»，https://fr.wikipedia.org/wiki/Ligne_de_Creil_%C3%A0_Jeumont
- 貢比涅—聖康坦—耶蒙（法比邊界），1855：「elle constitue une partie de la grande artère historique entre Paris et Bruxelles」——Wikipedia (fr), «Ligne de Creil à Jeumont»，https://fr.wikipedia.org/wiki/Ligne_de_Creil_%C3%A0_Jeumont
- 埃爾克利訥—沙勒羅瓦，1852：「En 1852, la ligne fut établie par la Compagnie du chemin de fer de Charleroi à la frontière de France.」——Wikipedia (fr), «Ligne 130A (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_130A_(Infrabel)
- 沙勒羅瓦—布魯塞爾（直達線），1874：「Cette ligne sera inaugurée, par étapes, entre le 20 septembre 1873 et le 1er juin 1874.」——Wikipedia (fr), «Ligne 124 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_124_(Infrabel)

註：埃爾克利訥—沙勒羅瓦那段百科只寫「1852 年建立」，沒有逐段通車日（1854 年起已由北方—比利時公司租用營運）；布魯塞爾—沙勒羅瓦直達線 1874 年才全線通，1843 年已有繞經馬納熱的舊路。

來源 id：`wiki-fr-paris-lille-paris-brussels`、`wiki-fr-creil-jeumont`、`wiki-fr-ligne-130a`、`wiki-fr-ligne-124`

### `amiens-dunkerque-coast` 亞眠—阿布維爾—布洛涅—加來—敦克爾克沿海線（全線 1889）

- 亞眠—阿布維爾，1847：「15 mars 1847 : ouverture d'Amiens à Abbeville (44 km).」——Wikipedia (fr), «Ligne de Longueau à Boulogne-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Longueau_%C3%A0_Boulogne-Ville
- 阿布維爾—布洛涅，1848：「17 avril 1848 : ouverture de Neufchâtel à Boulogne-Ville (14 km).」——Wikipedia (fr), «Ligne de Longueau à Boulogne-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Longueau_%C3%A0_Boulogne-Ville
- 布洛涅—豐蒂內特（加來郊），1867：「7 janvier 1867 : mise en service par la Compagnie du Nord de la ligne entre Boulogne et les Fontinettes」——Wikipedia (fr), «Ligne de Boulogne-Ville à Calais-Maritime»，https://fr.wikipedia.org/wiki/Ligne_de_Boulogne-Ville_%C3%A0_Calais-Maritime
- 豐蒂內特—加來城站（新線形），1889：「Le 15 janvier 1889, un nouveau tracé est mis en service entre les Fontinettes et Calais-Ville.」——Wikipedia (fr), «Ligne de Boulogne-Ville à Calais-Maritime»，https://fr.wikipedia.org/wiki/Ligne_de_Boulogne-Ville_%C3%A0_Calais-Maritime
- 敦克爾克—豐蒂內特（經格拉沃利訥），1876：「La ligne est achevée le 10 août 1876.」——Wikipedia (fr), «Ligne de Coudekerque-Branche aux Fontinettes»，https://fr.wikipedia.org/wiki/Ligne_de_Coudekerque-Branche_aux_Fontinettes

註：加來城站終點是 1889 年的新線形，所以全線通車年取 1889；加來—敦克爾克段的車站順序（格拉沃利訥）為我依節點座標推定。

來源 id：`wiki-fr-longueau-boulogne`、`wiki-fr-boulogne-calais`、`wiki-fr-coudekerque-fontinettes`

### `lille-calais` 里爾—阿茲布魯克—聖奧梅爾—加來鐵路（全線 1889）

- 里爾—豐蒂內特（全線），1848：「1er septembre 1848 mise en service de la totalité de la ligne」——Wikipedia (fr), «Ligne de Lille aux Fontinettes»，https://fr.wikipedia.org/wiki/Ligne_de_Lille_aux_Fontinettes
- 豐蒂內特—聖皮埃爾萊加來，1848：「1er septembre 1848 : ouverture de la section entre Les Fontinettes et Saint-Pierre-lès-Calais (voir ligne de Lille aux Fontinettes)」——Wikipedia (fr), «Ligne de Boulogne-Ville à Calais-Maritime»，https://fr.wikipedia.org/wiki/Ligne_de_Boulogne-Ville_%C3%A0_Calais-Maritime
- 豐蒂內特—加來城站（新線形），1889：「Le 15 janvier 1889, un nouveau tracé est mis en service entre les Fontinettes et Calais-Ville.」——Wikipedia (fr), «Ligne de Boulogne-Ville à Calais-Maritime»，https://fr.wikipedia.org/wiki/Ligne_de_Boulogne-Ville_%C3%A0_Calais-Maritime

註：1848 年線已到加來，1889 年改道進加來城站；阿茲布魯克—敦克爾克支線未收（沒查到該線通車日），敦克爾克改由沿海線連到。

來源 id：`wiki-fr-lille-fontinettes`、`wiki-fr-boulogne-calais-lille-calais`

### `brussels-amsterdam` 布魯塞爾—安特衛普—鹿特丹—海牙—阿姆斯特丹鐵路（全線 1877）

- 布魯塞爾—梅赫倫（比利時第一條鐵路），1835：「Le 5 mai 1835, le roi Léopold Ier de Belgique inaugure la première ligne de chemin de fer du pays」——Wikipedia (fr), «Ligne 25 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_25_(Infrabel)
- 梅赫倫—安特衛普，1836：「Près d'un an plus tard, le 3 mai 1836, la ligne est prolongée vers Anvers.」——Wikipedia (fr), «Ligne 25 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_25_(Infrabel)
- 安特衛普—羅森達爾，1854：「Op 26 juni 1854 werd de spoorlijn van Antwerpen naar Roosendaal officieel ingehuldigd.」——Wikipedia (nl), «Spoorlijn 12 Antwerpen - Lage Zwaluwe»，https://nl.wikipedia.org/wiki/Spoorlijn_12_Antwerpen_-_Lage_Zwaluwe
- 澤芬貝亨—低茨瓦呂偉（接上布雷達—鹿特丹線），1876：「Op 1 mei 1876 opende de Staat der Nederlanden een verbindingsspoor van Zevenbergen naar Lage Zwaluwe」——Wikipedia (nl), «Spoorlijn 12 Antwerpen - Lage Zwaluwe»，https://nl.wikipedia.org/wiki/Spoorlijn_12_Antwerpen_-_Lage_Zwaluwe
- 低茨瓦呂偉—多德雷赫特（含穆爾代克橋），1872：「1 januari 1872: Lage Zwaluwe - Dordrecht, inclusief de Moerdijkbrug」——Wikipedia (nl), «Spoorlijn Breda - Rotterdam»，https://nl.wikipedia.org/wiki/Spoorlijn_Breda_-_Rotterdam
- 多德雷赫特—鹿特丹，1872：「1 november 1872: Dordrecht - Rotterdam Mallegat」——Wikipedia (nl), «Spoorlijn Breda - Rotterdam»，https://nl.wikipedia.org/wiki/Spoorlijn_Breda_-_Rotterdam
- 鹿特丹馬勒加特—代爾夫特門站（北岸），1877：「1 mei 1877: Rotterdam Mallegat - Rotterdam Delftsche Poort」——Wikipedia (nl), «Spoorlijn Breda - Rotterdam»，https://nl.wikipedia.org/wiki/Spoorlijn_Breda_-_Rotterdam
- 阿姆斯特丹—哈倫，1839：「De spoorlijn van Amsterdam naar Haarlem werd geopend op 20 september 1839 als eerste spoorlijn in Nederland.」——Wikipedia (nl), «Spoorlijn Amsterdam - Rotterdam»，https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Rotterdam
- 哈倫—萊頓—海牙—鹿特丹，1847：「Haarlem – Leiden volgde in 1842, Leiden – Den Haag in 1843 en Den Haag – station Rotterdam Delftsche Poort in 1847.」——Wikipedia (nl), «Spoorlijn Amsterdam - Rotterdam»，https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Rotterdam

註：鹿特丹中央站與海牙荷蘭站的建物是戰後的，但同一條走廊 1940 年已有鐵路；鹿特丹中央站 OSM 有兩個節點（4048801967、5193927668），本檔取前者。

來源 id：`wiki-fr-ligne-25`、`wiki-nl-spoorlijn-12`、`wiki-nl-breda-rotterdam`、`wiki-nl-oude-lijn`

### `brussels-cologne` 布魯塞爾—魯汶—列日—亞琛—科隆鐵路（全線 1867）

- 魯汶—蒂嫩（今 36 號線），1837：「La section de Louvain à Tirlemont est mise en service le 28 septembre 1837」——Wikipedia (fr), «Ligne 36 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_36_(Infrabel)
- 蒂嫩—瓦雷姆—昂斯，1838：「Les sections de Tirlemont à Waremme et de Waremme à Ans mises en service le 2 avril 1838.」——Wikipedia (fr), «Ligne 36 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_36_(Infrabel)
- 昂斯—列日市中心，1842：「Le 1er mai 1842, la liaison entre Ans et le centre de Liège」——Wikipedia (fr), «Ligne 36 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_36_(Infrabel)
- 列日—韋爾維耶—德國邊界，1843：「Le prolongement naturel de cette ligne, empruntant la vallée de la Vesdre jusqu’à la frontière allemande se fait de 1842 à 1843」——Wikipedia (fr), «Ligne 37 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_37_(Infrabel)
- 列日—韋爾維耶—德國邊界，1843：「Le 24 octobre 1843, la gare-frontière d'Herbesthal est inaugurée lors d'une importante cérémonie.」——Wikipedia (fr), «Ligne 37 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_37_(Infrabel)
- 邊界—亞琛—科隆，1843：「die am 15. Oktober 1843 mit einem Sonderzug von Antwerpen nach Köln eröffnet wurde」——Wikipedia (de), «Schnellfahrstrecke Köln–Aachen»，https://de.wikipedia.org/wiki/Schnellfahrstrecke_K%C3%B6ln%E2%80%93Aachen
- 邊界—亞琛—科隆，1843：「Nachdem die Gesellschaft 1841 den Eisenbahnbetrieb aufnahm」——Wikipedia (de), «Rheinische Eisenbahn-Gesellschaft»，https://de.wikipedia.org/wiki/Rheinische_Eisenbahn-Gesellschaft
- 布魯塞爾—魯汶（直達線），1867：「Le service des voyageurs n'est ouvert que le 13 janvier 1867.」——Wikipedia (fr), «Ligne 36 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_36_(Infrabel)

註：1867 年以前布魯塞爾到魯汶要繞經梅赫倫，所以全線取 1867。今日的魯汶—列日高速線（HSL 2，2000 年代）與魯汶以西的高速新線和傳統 36 號線平行，路徑風險見下。

來源 id：`wiki-fr-ligne-36`、`wiki-fr-ligne-37`、`wiki-de-koeln-aachen`、`wiki-de-rheinische-eisenbahn`

### `brussels-luxembourg` 布魯塞爾—那慕爾—阿爾隆—盧森堡鐵路（全線 1859）

- 布魯塞爾盧森堡區—那慕爾，1856：「Le 14 avril 1856, la ligne atteint Namur」——Wikipedia (fr), «Ligne 161 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_161_(Infrabel)
- 那慕爾—阿爾隆—盧森堡邊界，1859：「La ligne 162 proprement dite est inaugurée en 1858, en trois phases : Namur—Ciney, Ciney—Grupont et Grupont—Arlon. La frontière grand-ducale est atteinte l’année suivante.」——Wikipedia (fr), «Ligne 162 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_162_(Infrabel)

註：沒查到阿爾隆—盧森堡城的獨立通車日；162 號線條目只寫「隔年到達大公國邊界」，所以全線取 1859 為百科說法。

來源 id：`wiki-fr-ligne-161`、`wiki-fr-ligne-162`

### `paris-sedan` 巴黎—漢斯—沙勒維爾—色當鐵路（全線 1859）

- 巴黎—莫，1849：「5 juillet 1849 : de Paris à Meaux ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 莫—埃佩爾奈，1849：「26 août 1849 : de Meaux à Épernay ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 埃佩爾奈—漢斯，1854：「1854 : mise en service de la ligne à double voie ;」——Wikipedia (fr), «Ligne d'Épernay à Reims»，https://fr.wikipedia.org/wiki/Ligne_d'%C3%89pernay_%C3%A0_Reims
- 漢斯—勒泰勒，1858：「De Reims à Rethel, le 10 juin 1858.」——Wikipedia (fr), «Ligne de Soissons à Givet»，https://fr.wikipedia.org/wiki/Ligne_de_Soissons_%C3%A0_Givet
- 勒泰勒—沙勒維爾，1858：「De Rethel à Charleville-Mézières, le 15 septembre 1858.」——Wikipedia (fr), «Ligne de Soissons à Givet»，https://fr.wikipedia.org/wiki/Ligne_de_Soissons_%C3%A0_Givet
- 莫雍—色當，1859：「De Mohon à Donchery, le 14 décembre 1858 ;」——Wikipedia (fr), «Ligne de Mohon à Thionville»，https://fr.wikipedia.org/wiki/Ligne_de_Mohon_%C3%A0_Thionville
- 莫雍—色當，1859：「De Donchery à Sedan, le 17 mai 1859 ;」——Wikipedia (fr), «Ligne de Mohon à Thionville»，https://fr.wikipedia.org/wiki/Ligne_de_Mohon_%C3%A0_Thionville

註：沙勒維爾-梅濟耶爾、莫雍在 OSM 沒有 railway=station 節點（只有 railway=stop 的月台點），所以勒泰勒到色當之間沒有中間站。

來源 id：`wiki-fr-paris-strasbourg`、`wiki-fr-soissons-givet`、`wiki-fr-mohon-thionville`、`wiki-fr-epernay-reims`

### `paris-nancy` 巴黎—夏隆—維特里—巴勒迪克—南錫鐵路（巴黎—斯特拉斯堡幹線）（全線 1852）

- 巴黎—莫，1849：「5 juillet 1849 : de Paris à Meaux ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 莫—埃佩爾奈，1849：「26 août 1849 : de Meaux à Épernay ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 埃佩爾奈—夏隆，1849：「10 novembre 1849 : d'Épernay à Châlons-sur-Marne ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 夏隆—維特里勒弗朗索瓦，1850：「5 septembre 1850 : de Châlons-sur-Marne à Vitry-le-François ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 維特里—巴勒迪克，1851：「27 mai 1851 : de Vitry-le-François à Bar-le-Duc ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 巴勒迪克—科梅爾西，1851：「15 novembre 1851 : de Bar-le-Duc à Commercy ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 科梅爾西—弗魯阿爾（經圖勒），1852：「19 juin 1852 : de Commercy à Frouard ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville
- 南錫—弗魯阿爾，1850：「10 juillet 1850 : de Nancy à Frouard (et embranchement vers Metz) ;」——Wikipedia (fr), «Ligne de Paris-Est à Strasbourg-Ville»，https://fr.wikipedia.org/wiki/Ligne_de_Paris-Est_%C3%A0_Strasbourg-Ville

註：改選這條而不選凡爾登／梅斯：夏隆—凡爾登那條線要先接聖伊萊爾奧泰普勒，而夏隆—聖伊萊爾那段（夏隆—漢斯線）我沒查到通車日；凡爾登—孔夫朗—雅爾尼到 1873 年通（百科），但沒畫。

來源 id：`wiki-fr-paris-strasbourg-paris-nancy`

### `rhine-left-bank` 萊茵河左岸鐵路（科隆—波昂—科布倫茲—賓根—美因茲）（全線 1859）

- 波昂—科隆，1844：「am 15. Februar 1844 von der Bonn-Cölner Eisenbahn-Gesellschaft (BCE) eröffnet」——Wikipedia (de), «Linke Rheinstrecke»，https://de.wikipedia.org/wiki/Linke_Rheinstrecke
- 波昂—雷馬根—安德納赫—科布倫茲，1858：「Diese führte die Strecke 1858 über Remagen und Andernach nach Koblenz weiter」——Wikipedia (de), «Linke Rheinstrecke»，https://de.wikipedia.org/wiki/Linke_Rheinstrecke
- 賓格布呂克—美因茲，1859：「Der Streckenabschnitt vom Grenzbahnhof in Bingerbrück bis Mainz wurde von der Hessischen Ludwigsbahn gebaut und am 17. Oktober 1859 eingleisig in Betrieb genommen.」——Wikipedia (de), «Linke Rheinstrecke»，https://de.wikipedia.org/wiki/Linke_Rheinstrecke
- 科布倫茲—賓格布呂克（中萊茵谷），1859：「am 15. Dezember 1859 wurde der landschaftlich besonders reizvolle Streckenabschnitt von Koblenz durch das enge Mittelrheintal」——Wikipedia (de), «Linke Rheinstrecke»，https://de.wikipedia.org/wiki/Linke_Rheinstrecke

來源 id：`wiki-de-linke-rheinstrecke`

### `amsterdam-emmerich` 阿姆斯特丹—烏特勒支—安恆—埃默里希鐵路（萊茵鐵路）（全線 1856）

- 阿姆斯特丹—烏特勒支，1843：「Het gedeelte tussen Amsterdam en Utrecht is geopend in december 1843.」——Wikipedia (nl), «Spoorlijn Amsterdam - Elten»，https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Elten
- 烏特勒支—安恆，1845：「mei 1845 werd de rest van de lijn naar Arnhem in gebruik genomen」——Wikipedia (nl), «Spoorlijn Amsterdam - Elten»，https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Elten
- 安恆—澤芬納爾—埃默里希（接德國網），1856：「Vanaf 1856 konden de treinen vanaf de spoorlijn Amsterdam – Arnhem via Zevenaar, Station Elten en Emmerich doorrijden」——Wikipedia (nl), «Spoorlijn Amsterdam - Elten»，https://nl.wikipedia.org/wiki/Spoorlijn_Amsterdam_-_Elten

來源 id：`wiki-nl-amsterdam-elten`

### `brussels-ostend` 布魯塞爾—根特—布魯日—奧斯滕德鐵路（全線 1856）

- 根特—布魯日—奧斯滕德，1838：「Le 12 août 1838 eut lieu l’inauguration de la section Bruges - Gand suivie le 28 août par la section Bruges - Ostende.」——Wikipedia (fr), «Ligne 50A (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_50A_(Infrabel)
- 布魯塞爾—根特（直達線，經阿爾斯特），1856：「Le 1er mai 1856, cette compagnie inaugure enfin l'intégralité de sa liaison Bruxelles - Gand」——Wikipedia (fr), «Ligne 50 (Infrabel)»，https://fr.wikipedia.org/wiki/Ligne_50_(Infrabel)

來源 id：`wiki-fr-ligne-50`、`wiki-fr-ligne-50a`

## 車站節點

每個節點都是我用 Overpass（`overpass-api.de`，最後一輪用 `node(id:…)` 一次查回 72 個編號，全部是 `node`、`railway=station`，名稱與座標與下表相符）確認過的。
同一個站在多條線出現時用同一個節點。座標是 OpenStreetMap 的位置（經度，緯度）。

**paris-lille**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 3090733718 | Paris Gare du Nord | 2.3550，48.8804 |
| 2 | 3486467908 | Creil | 2.4687，49.2640 |
| 3 | 8363542139 | Longueau | 2.3523，49.8635 |
| 4 | 7167504997 | Arras | 2.7817，50.2866 |
| 5 | 11556100824 | Douai | 3.0908，50.3719 |
| 6 | 8745537419 | Lille-Flandres | 3.0705，50.6364 |

**paris-brussels**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 3090733718 | Paris Gare du Nord | 2.3550，48.8804 |
| 2 | 3486467908 | Creil | 2.4687，49.2640 |
| 3 | 2394065564 | Compiègne | 2.8235，49.4220 |
| 4 | 3486467305 | Saint-Quentin | 3.2970，49.8400 |
| 5 | 11053172919 | Aulnoye-Aymeries | 3.8434，50.1974 |
| 6 | 494794776 | Maubeuge | 3.9667，50.2725 |
| 7 | 6010646002 | Charleroi-Central | 4.4388，50.4047 |
| 8 | 17401552 | Bruxelles-Midi - Brussel-Zuid | 4.3361，50.8358 |

**amiens-dunkerque-coast**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 1680885216 | Amiens | 2.3082，49.8906 |
| 2 | 7034430300 | Abbeville | 1.8244，50.1021 |
| 3 | 8213648712 | Boulogne Ville | 1.6101，50.7155 |
| 4 | 9183304884 | Calais-Ville | 1.8504，50.9534 |
| 5 | 2058924203 | Gravelines | 2.1234，50.9787 |
| 6 | 312805118 | Dunkerque | 2.3685，51.0304 |

**lille-calais**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 8745537419 | Lille-Flandres | 3.0705，50.6364 |
| 2 | 189265314 | Hazebrouck | 2.5423，50.7251 |
| 3 | 3484621893 | Saint-Omer | 2.2670，50.7539 |
| 4 | 9183304884 | Calais-Ville | 1.8504，50.9534 |

**brussels-amsterdam**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 66180313 | Bruxelles-Nord - Brussel-Noord | 4.3615，50.8601 |
| 2 | 348421822 | Antwerpen-Centraal | 4.4211，51.2160 |
| 3 | 42966392 | Roosendaal | 4.4585，51.5403 |
| 4 | 7515219713 | Zevenbergen | 4.6101，51.6413 |
| 5 | 4425618606 | Dordrecht | 4.6677，51.8075 |
| 6 | 4048801967 | Rotterdam Centraal | 4.4692，51.9251 |
| 7 | 3497550450 | Den Haag HS | 4.3223，52.0701 |
| 8 | 9604567339 | Leiden Centraal | 4.4823，52.1663 |
| 9 | 5252716645 | Haarlem | 4.6386，52.3881 |
| 10 | 4290854847 | Amsterdam Centraal | 4.9006，52.3789 |

**brussels-cologne**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 66180313 | Bruxelles-Nord - Brussel-Noord | 4.3615，50.8601 |
| 2 | 5654460111 | Kortenberg | 4.5411，50.8927 |
| 3 | 5467988372 | Leuven | 4.7164，50.8814 |
| 4 | 5334823333 | Tienen | 4.9262，50.8079 |
| 5 | 5455053029 | Landen | 5.0801，50.7480 |
| 6 | 5651261635 | Waremme | 5.2497，50.6946 |
| 7 | 5307127700 | Liège-Guillemins | 5.5671，50.6247 |
| 8 | 26446051 | Verviers-Central | 5.8551，50.5883 |
| 9 | 2540120495 | Welkenraedt | 5.9755，50.6597 |
| 10 | 3070631211 | Aachen Hauptbahnhof | 6.0914，50.7678 |
| 11 | 3416627720 | Düren | 6.4832，50.8101 |
| 12 | 2399559029 | Köln Hauptbahnhof | 6.9591，50.9428 |

**brussels-luxembourg**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 3887847332 | Bruxelles-Luxembourg - Brussel-Luxemburg | 4.3737，50.8382 |
| 2 | 867138069 | Ottignies | 4.5686，50.6746 |
| 3 | 5645805399 | Namur | 4.8625，50.4687 |
| 4 | 5888612385 | Rochefort-Jemelle | 5.2672，50.1600 |
| 5 | 5779840185 | Libramont | 5.3793，49.9202 |
| 6 | 5875951223 | Arlon | 5.8095，49.6804 |
| 7 | 3964570119 | Luxembourg | 6.1342，49.6000 |

**paris-sedan**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 2506241285 | Paris Gare de l'Est | 2.3595，48.8771 |
| 2 | 6641139429 | Château-Thierry | 3.4093，49.0379 |
| 3 | 10111819345 | Épernay | 3.9598，49.0464 |
| 4 | 2517400258 | Reims | 4.0244，49.2590 |
| 5 | 5699592928 | Rethel | 4.3697，49.5043 |
| 6 | 1873535542 | Sedan | 4.9302，49.6949 |

**paris-nancy**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 2506241285 | Paris Gare de l'Est | 2.3595，48.8771 |
| 2 | 6641139429 | Château-Thierry | 3.4093，49.0379 |
| 3 | 10111819345 | Épernay | 3.9598，49.0464 |
| 4 | 2517400255 | Châlons-en-Champagne | 4.3487，48.9552 |
| 5 | 2516966558 | Vitry-le-François | 4.5876，48.7179 |
| 6 | 9917511496 | Bar-le-Duc | 5.1673，48.7737 |
| 7 | 10168833051 | Commercy | 5.5888，48.7659 |
| 8 | 4508377772 | Toul | 5.8806，48.6790 |
| 9 | 12205300259 | Frouard | 6.1443，48.7553 |
| 10 | 4290857032 | Nancy | 6.1738，48.6897 |

弗魯阿爾是烘焙時補的（2026-11-28）：這條線從圖勒沿摩澤爾河繞到弗魯阿爾再折向南錫（上面通車年份的兩段正是「科梅爾西—弗魯阿爾」與「南錫—弗魯阿爾」），
圖勒直接到南錫的軌道長 33 公里、直線只有 22 公里，超過烘焙工具「繞行不得超過 1.5 倍」的檢查。節點編號查自 OpenStreetMap（`railway=station`、`name=Frouard`）。

**rhine-left-bank**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 2399559029 | Köln Hauptbahnhof | 6.9591，50.9428 |
| 2 | 2713060210 | Bonn Hauptbahnhof | 7.0968，50.7320 |
| 3 | 31172814 | Remagen | 7.2297，50.5773 |
| 4 | 3524305897 | Koblenz Hbf | 7.5893，50.3508 |
| 5 | 27464973 | Bingen (Rhein) Hauptbahnhof | 7.8835，49.9688 |
| 6 | 7141879068 | Mainz Hauptbahnhof | 8.2587，50.0011 |

**amsterdam-emmerich**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 4290854847 | Amsterdam Centraal | 4.9006，52.3789 |
| 2 | 45198301 | Utrecht Centraal | 5.1098，52.0894 |
| 3 | 14119771339 | Arnhem Centraal | 5.9000，51.9851 |
| 4 | 44412148 | Zevenaar | 6.0720，51.9232 |
| 5 | 4314773596 | Emmerich | 6.2556，51.8343 |

**brussels-ostend**

| 順序 | 節點 | 名稱 | 經度，緯度 |
| --- | --- | --- | --- |
| 1 | 17401552 | Bruxelles-Midi - Brussel-Zuid | 4.3361，50.8358 |
| 2 | 1178257779 | Gent-Sint-Pieters | 3.7107，51.0355 |
| 3 | 2929614444 | Brugge | 3.2172，51.1970 |
| 4 | 1027979508 | Oostende | 2.9262，51.2284 |

## 查不到、改用鄰近車站的

- **沙勒維爾-梅濟耶爾（Charleville-Mézières）、莫雍（Mohon）**：OpenStreetMap 只有 `railway=stop` 的月台點，沒有 `railway=station` 節點。巴黎—漢斯—色當線因此勒泰勒（Rethel）直接接色當（Sedan），兩站直線 46 公里、實際鐵路約 64 公里，比值約 1.4，接近烘焙工具 1.5 倍的上限。
- **聖默努（Sainte-Menehould）**：只有一個沒有 `railway` 標籤的 `public_transport` 節點（1034380659），不符合要求，連同凡爾登那條線一起放棄。
- **埃爾貝斯塔爾（Herbesthal）**：比利時—德國邊境站，OpenStreetMap 查不到車站節點；改用韋爾肯拉特（Welkenraedt）。
- **鹿特丹中央**：有兩個節點（4048801967、5193927668），取前者。
- **巴黎北站**：有三個節點，取有完整標籤的 3090733718（SNCF）；另外兩個（13394733635、13394733636）沒有查明用途，沒用。
- **布洛涅城站**：OpenStreetMap 名稱是「Boulogne Ville」（沒有連字號），節點 8213648712。

## 高速新線與今日已拆除的區段

我**沒有跑烘焙工具**（這份工作只新增兩個檔案，沒有動 `tools/`），以下是依車站位置和各線條目推得的風險，接進去後要看烘焙輸出。

- `formerTrackAfter` 全部留空：這 12 條線查到的都是今日仍有鐵軌的區段，沒有發現需要停用路基的地方。但沒跑烘焙就是沒驗證。
- **布魯塞爾—魯汶—列日（`brussels-cologne`）**：今日有高速線 HSL 2（2000 年代，布魯塞爾—魯汶—列日）與 HSL 3（列日—亞琛）。為了讓路徑留在舊線，我在中間放了科滕貝格、蒂嫩、蘭登、瓦雷姆、韋爾肯拉特這些傳統 36／37 號線上的車站；這條是最可能走歪的，建議優先檢查布魯塞爾北站—魯汶、魯汶—列日。
- **巴黎—里爾、巴黎—漢斯—色當、巴黎—南錫**：LGV Nord（1993）、LGV Est（2007）是後來才有的。放了克雷伊、隆戈、沙托蒂耶里、埃佩爾奈、夏隆這些傳統線上的站；巴黎東站—沙托蒂耶里（79 公里）之間沒有中間站，可以留意。
- **布魯塞爾—阿姆斯特丹**：HSL-Zuid（安特衛普—布雷達—鹿特丹）不在我們這條路徑上（走羅森達爾—澤芬貝亨—穆爾代克橋—多德雷赫特的舊線），風險低；羅森達爾—多德雷赫特直線 33 公里、實際約 40 公里。
- **巴勒迪克—圖勒（`paris-nancy`）**：直線 53 公里、經科梅爾西實際約 75 公里，所以中間加了科梅爾西節點（10168833051）。
- **沙勒羅瓦—莫伯日**：埃爾克利訥—沙勒羅瓦的 130A 號線客運曾在 2012 年中斷、2018 年恢復，鐵軌還在。
- **荷蘭—德國邊界（澤芬納爾—埃默里希）與比利時—德國邊界**：沒有發現問題，同樣沒跑烘焙，未驗證。

## 沒做到的事

- **沒有任何一條線有官方或鐵道史原文**，全是百科等級 B；各條目引用的原始文件沒有核對。
- 鐵路在 1940 年 5 月 10 日至 6 月之間被炸毀、改道、改軌距或中斷的情況沒有查（例如荷蘭穆爾代克橋、默茲河橋梁），畫面上不區分。
- 今日線形不等於 1940 年的線形（截彎取直、改道、新聯絡線），比例尺上多半看不出來；不保證每一處相同。
- 沒有查支線與 1940 年以後才有的線；地圖上沒有畫的鐵路不代表當時不存在。
- 布魯塞爾—沙勒羅瓦、埃爾克利訥—沙勒羅瓦（`paris-brussels`）的日期較弱：前者是 1873–1874 年分段通車（含舊路 1843 年），後者百科只寫「1852 年建立」。
- 本檔的中文站名為我音譯，未對照台灣官方譯名；原文名以 OpenStreetMap 為準。
