# 維亞濟馬—布良斯克戰役事件節點查證

**狀態：19 個節點已寫入資料（2026-11-30 建立）。這份文件是事件資料的依據；要改 `src/app/data/scenarios/vyazma-1941/events.ts` 裡的事實，先改這裡。**

這份文件對應法國戰役一章的 [france-events-verified.md](france-events-verified.md)：把 `events.ts` 裡每個事件的每一句，拆開來對到來源的哪一句話、可信度幾級、和參考影片（[vyazma-events-from-video.md](vyazma-events-from-video.md)）哪裡不同、哪些查不到。部隊位置與前線態勢的讀圖依據在 [vyazma-unit-positions.md](vyazma-unit-positions.md) 與 [vyazma-front-situation.md](vyazma-front-situation.md)，凡是『德軍圖集畫的某日晚上……』的句子，這裡只指過去，不重講圖上的內容。

## 結論摘要

- 19 個節點裡，12 個標 `confirmed`（主幹有官方戰史、一手文件或德方當時的公報原文支持）、6 個標 `reported`（只有維基百科與業餘網站）、1 個標 `disputed`（卡盧加失守，12 日對 13 日）。
- 一手史料只有四類：最高統帥部 10 月 2 日第 002517 號指令、國防委員會 10 月 15 日第 801 號與 19 日第 813 號決議、德國國防軍公報（本機是 1941 年《不來梅報》的報紙轉載，OCR 差）、希特勒 10 月 2 日告將士書（英譯）。蘇軍的作戰文件、戰報與最高統帥部其他指令本輪都沒有取得全文，所以蘇軍的調動、反擊、後撤幾乎都只有維基百科（最多 B 級）。
- 影片與來源不同的主要地方，資料都照來源寫：
  - 近衛步兵第 1 軍的書面指令是 10 月 2 日清晨 5 時 20 分，不是影片說的 10 月 1 日（1 日只有維基百科說斯大林口頭下令）。
  - 謝夫斯克由哪個軍拿下，來源互相矛盾（第 47 軍或第 24 軍）；尤赫諾夫由哪個軍拿下也矛盾（第 40 軍或第 57 軍）。資料都不寫軍番號，影片寫了。
  - 姆岑斯克失守日期有 10、11、12 日三說；官方戰史只寫「到達」12 日。影片寫 10 日。
  - 德方宣布維亞濟馬圈內「徹底殲滅」是 10 月 14 日，13 日的公報只說「即將結束」；最後的部隊到 20 日前後才停止抵抗。
  - 加里寧失守採官方戰史的 14 日；俄文維基與 Lexikon der Wehrmacht 寫 17 日，但德軍 10 月 16 日的公報已說它「幾天以來」在德軍手中。
  - 俘虜數：官方戰史寫維亞濟馬 663,000，另一本官方戰史寫兩個包圍圈合計 658,000；影片寫的是「67 萬」。
- 影片有而查不到出處、沒有放進資料的：博爾金集群的 250 輛老式坦克、德軍 15 個裝甲師與 1,220 輛坦克（來源算出 14 個師）、德軍損失 47,430 人加 1,791 名軍官（只有德文維基百科一句，沒有原始出處）、「經義大利調來」的第 2、第 5 裝甲師、韋爾季諾作為進攻出發點。
- 逐句核對時發現 `events.ts` 有幾處和來源對不上（影片俘虜數、兩處出處說法、幾個沒登記的來源），都已照這份文件改掉，經過列在文件後段『查證中改掉的幾處』一節。

## 怎麼查的

- 工作暫存區 `src/` 存放抓下來轉成純文字的來源。引文後面的「`檔名:行號`」就是這裡的檔案；本文件引文的行號是用程式在檔案裡逐句找出來的，不是照助手報告抄的（助手報告有幾處行號差一兩行）。
- 三位查證助手各查一段：V1 查南翼（第 2 裝甲集群與布良斯克方面軍，9 月 30 日至 10 月 16 日），V2 查中央（第 3、第 4 裝甲集群與維亞濟馬包圍圈，10 月 2 日至 14 日），V3 查包圍圈之後（莫扎伊斯克防線、加里寧、莫斯科疏散，10 月 6 日至 19 日）。另有 GO 助手查德軍編制、SA 助手查蘇軍集團軍的位置與結局、S2 助手抓公報、戰報與指令。
- 主對話親自在原文讀過的段落：
  - `ziemke-moscow-to-stalingrad.txt` 約第 3895–4170 行、`dapam-20-261a.txt` 約第 5440–5540 行。
  - `stavka-1941-10-02-dir-002517.txt` 全文、`gko-1941-10-15-801.txt`、`gko-1941-10-19-813.txt`。
  - `wb-1941-10.txt` 第 268–278、336–356、452–460、512–540、562–572、620–634 行；`wb-bz-1941-10-15-full.txt` 第 98–103 行。
  - `hitler-order-of-the-day-1941-10-02-en.txt` 第 100–112 行、`sib-1941-10.txt` 第 244–264 行。
  - `wiki-de-Doppelschlacht_Wjasma_Brjansk.txt` 第 50、61 行、`wiki-ru-Вяземская_операция.txt` 第 66–73 行、`wiki-ru-Московская_битва.txt` 第 44–58 行。
  - 德軍圖集九個晚上的圖（9 月 30 日、10 月 1、2、4、6、7、9、13、16 日晚）。圖集的讀法與讀數見 `vyazma-front-situation.md` 與 `vyazma-unit-positions.md`，這份文件不重複。
- 其餘引文是助手回報、程式比對過但主對話沒有逐句讀。程式比對的做法：把本文件每一段引文拿去和 `src/` 全部文字逐字比對（忽略空白與換行）；`tools/research/check_quotes.py` 負責拉丁字母的引文，cyr_quotes.py 負責俄文的引文。結果貼在回報裡。
- 官方戰史 `ziemke-moscow-to-stalingrad.txt` 是掃描書的 OCR，雜訊多。凡是 OCR 的怪字，引文都照抄，括號裡註明應讀作什麼；數字讀不出來的地方不採用。
- 座標是今日城鎮中心，取自俄文維基百科 API 或 OpenStreetMap Nominatim（助手報告各自註明），不是戰鬥地點。
- 助手沒有下載或保留任何受版權保護的書。維基百科、Lexikon der Wehrmacht 一律最多 B 級。

### 可信度分級

和明斯克一章、法國戰役一章相同，另加兩條這一章才有的規則：

| 等級 | 意思 | 資料裡的寫法 |
| --- | --- | --- |
| A 確認 | 引文出自一手史料、官方戰史或官方公報，而且在本機全文裡逐字找到 | `confirmed` |
| B 有來源、未親自核對 | 只有二手著作、維基百科或業餘網站；或引文只間接支持 | `reported` |
| C 來源不一致 | 可靠度相近的來源彼此說法不同，下面列出各說與採用的一個 | `disputed`，或在說明裡註明 |

- 官方公報的 A 是『德方當時這樣宣布』，不是『事情確實如此』：公報說的圈內殲滅、俘虜數都是宣傳性質，本文件只用它證明『德方在那天說了什麼』。
- 『德軍圖集畫的……』是德軍總參謀部當時畫的態勢圖，算一手；但讀圖的結果以兩份讀圖文件為準，這裡標 A 只表示來源本身是一手。
- 一個節點裡常常主幹是 A、細節是 B。資料的做法是：主幹是 A 就標 `confirmed`，B 或 C 的細節寫在 certaintyNote 裡。

<!-- prettier-ignore-start -->

## 來源表

代號就是 `src/app/data/scenarios/vyazma-1941/sources.ts` 的 `id`。「用在」欄是 `events.ts` 的 `sourceIds`，E 編號是本文件逐事件各節的編號。

| 代號 | 書目 | 種類 | 用在 |
| --- | --- | --- | --- |
| `okh-atlas` | 德軍陸軍總司令部總參謀部，《對蘇俄戰事》第一卷的態勢圖（9 月 30 日至 10 月 16 日共九晚），美國國會圖書館 map51000141 | 一手 | E1、E4、E5、E6、E8、E10、E11、E12、E13、E15、E16、E17、E18 |
| `ziemke` | Ziemke 與 Bauer，Moscow to Stalingrad，美國陸軍軍史中心，1987，第 2 章 | 官方戰史（OCR） | E2、E9、E10、E11、E13、E14、E17、E18、E19 |
| `dapam` | 美國陸軍 DA Pam 20-261a，1955 | 官方戰史（OCR） | E1、E2、E9、E17 |
| wehrmachtbericht | 德國國防軍公報，1941 年 10 月 8 至 18 日，《不來梅報》轉載 | 一手（報紙 OCR） | E2、E4、E11、E13、E16、E17、E18 |
| hitler-order | 希特勒 10 月 2 日告東線將士書，英譯，《紐約時報》1941-10-10 | 一手（英譯） | E2 |
| stavka-002517 | 最高統帥部指令第 002517 號，10 月 2 日 5 時 20 分（維基文庫轉錄） | 一手 | E1、E3、E4 |
| stavka-002844 | 最高統帥部指令第 002844 號，10 月 10 日；只取得標題與檔案編號 | 一手（只有標題） | E14 |
| `gko-801` | 國防委員會決議第 801 號，10 月 15 日（維基文庫轉錄） | 一手 | E19 |
| `gko-813` | 國防委員會決議第 813 號，10 月 19 日（維基文庫轉錄） | 一手 | E19 |
| wiki-de-doppelschlacht | 德文維基百科，Doppelschlacht bei Wjasma und Brjansk | 百科（B） | E2、E5、E7、E8、E9、E10、E11、E13、E17 |
| wiki-de-moskau | 德文維基百科，Schlacht um Moskau | 百科（B） | E16、E18 |
| wiki-ru-vyazma | 俄文維基百科，Вяземская операция | 百科（B） | E2、E5、E6、E7、E11、E17 |
| wiki-ru-orel-bryansk | 俄文維基百科，Орловско-Брянская операция | 百科（B） | E7、E10 |
| wiki-ru-moscow | 俄文維基百科，Московская битва | 百科（B） | E2、E4、E6、E8、E11、E12、E14、E15、E16 |
| wiki-ru-mozhaisk | 俄文維基百科，Можайско-Малоярославецкая операция | 百科（B） | E15、E16 |
| wiki-ru-cadets | 俄文維基百科，Подольские курсанты | 百科（B） | E6、E15、E16 |
| wiki-ru-mtsensk | 俄文維基百科，Мценск | 百科（B） | E10 |
| wiki-ru-kalinin-defensive | 俄文維基百科，Калининская оборонительная операция | 百科（B） | E18 |
| wiki-ru-32sd | 俄文維基百科，32-я стрелковая дивизия (1-го формирования) | 百科（B） | E15 |
| lexikon-wehrmacht | Lexikon der Wehrmacht（業餘網站）：第 40、41、46、57 摩托化軍、第 3 裝甲集群、第 1 裝甲師各條 | 業餘網站（B） | E5、E6、E18 |

`sources.ts` 還有 13 個 wiki-ru-rail-*，是鐵路開通年份的維基條目，記在 [vyazma-railways.md](vyazma-railways.md)，與事件節點無關。

事件各節的引文用到、但 `sources.ts` 沒有列的檔案（`events.ts` 的 `sourceIds` 也沒有它們），在各節標出；它們只用來說明沒有採用的說法或影片的出處，資料裡的句子不靠它們：特維爾條目（`V3-wiki-ru-Tver.txt`）、`V3-wiki-ru-Kaluga.txt`、`V2-wiki-ru-Лукин.txt`、`V3-wiki-ru-Gagarin.txt`、`report-17-tank-brigade-1941-10.txt`、`dapam-20-290.txt`、`dapam-20-291.txt`、`wiki-en-Battle_of_Moscow.txt`、`V3-historyrussia-bitva-za-stolitsu-t1-contents.txt`。

格扎茨克、加里寧今天的名字依 [vyazma-place-names.md](vyazma-place-names.md)；莫斯科到列寧格勒的鐵路經過加里寧，依 [vyazma-railways.md](vyazma-railways.md)。

## 逐事件查證

編號 E1 至 E19 依 `events.ts` 的順序。每節的表把 summary 與 certaintyNote 拆成一句一列；「依據」欄是來源代號、原文引句與檔名:行號；「等級」欄是那一句本身的可信度（不是整個節點的）。

『德軍圖集畫的某日晚上……』的句子，依據一律是 okh-atlas，見 vyazma-unit-positions.md 與 vyazma-front-situation.md。

### E1 guderian-attacks

日期：9 月 30 日至 10 月 1 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 9 月 30 日，德軍第 2 裝甲集群從格盧霍夫一帶向東北進攻 | dapam：「Center offensive on 30 September when Second Panzer Group jumped」（`dapam-20-261a.txt:5461`）；「Panzer Group, composed of the 3d, 4th, 9th, 17th, and 18th Panzer / Divisions, was to make a wide enveloping sweep from Glukhov toward / Orel.」（`dapam-20-261a.txt:5266–5268`）『向東北』是由座標推得（格盧霍夫約 51.68°N 33.91°E，奧廖爾約 52.97°N 36.08°E），來源沒有寫方位。二手互證：wiki-de-doppelschlacht：「Am 30. September begann die Panzergruppe 2 bei besten Wetterbedingungen unter Generaloberst Guderian östlich von Gluchow ihren Angriff」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:47`） | A |
| 比中央集團軍群的其他部隊早兩天 | dapam：「Second Panzer Group jumped」（`dapam-20-261a.txt:5461`） 之後接的是「off, followed two days later by the two enveloping forces from Roslavl」（`dapam-20-261a.txt:5462`）。德軍其他部隊 10 月 2 日起攻：「Утром 2 октября 1941 года основные силы группы армий «Центр» перешли в наступление.」（`wiki-ru-Вяземская_операция.txt:63`） | A |
| 德軍圖集畫的 10 月 1 日晚上，它的第 4 裝甲師已經罩住謝夫斯克 | okh-atlas（10 月 1 日晚）；見 vyazma-unit-positions.md、vyazma-front-situation.md | A |
| 蘇軍最高統帥部 10 月 2 日清晨的指令，把這裡叫做『在格盧霍夫、謝夫斯克一帶突破的敵人』 | stavka-002517：「2 октября 1941 года, 5 ч. 20 мин.」（`stavka-1941-10-02-dir-002517.txt:16`）；「Для ликвидации противника, прорвавшегося в районе Глухов - Севск」（`stavka-1941-10-02-dir-002517.txt:18`） | A |
| 日期與出發地出自美國陸軍的官方戰史 | 見上面前兩列（dapam）。另一本官方戰史 DA Pam 20-290 也寫 9 月 30 日、早兩天，但那一段 OCR 很差：`dapam-20-290.txt:740`（不在 sources.ts） | A |
| 各個摩托化軍走哪一路，官方戰史沒有寫 | 查證結果：dapam 只寫第 2 裝甲集群由 3、4、9、17、18 裝甲師組成（見第一列）；ziemke 在本機全文沒有各軍的走向（GO 報告第 0、1 節）。維基百科說法不同：「30 сентября немецкие 47-й и 24-й моторизованные корпуса ударили по левому крылу Брянского фронта.」（`wiki-ru-Орловско-Брянская_операция.txt:54`） 對 「das XXXXVII. AK (mot.) auf Karatschew vorstieß」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:47`） | B |
| 謝夫斯克在 10 月 1 日約中午失守、由哪個軍拿下，只有維基百科的說法，而且彼此不同，這裡沒有採用 | 第 47 軍：「К полудню 47-й моторизованный корпус генерала Лемельзена захватил Севск и устремился на север.」（`wiki-ru-Орловско-Брянская_операция.txt:60`） 第 24 軍：「1 октября 24-й мотокорпус занял Севск.」（`SA-wiki-ru-A13.txt:139`） 德文維基百科只寫『向謝夫斯克前進』：「Bis gegen 13.00 Uhr am 1. Oktober hatte das XXIV. motorisierte Armeekorps」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:47`） | C（沒有採用） |

和參考影片的差異：

- 影片 #5 說發起地點在『杰斯納河與謝伊姆河之間、目標圖拉』。來源只說『格盧霍夫以東』（見第一列二手互證），官方戰史寫的目標是奧廖爾，再向莫斯科。
- 影片 #8 說 10 月 1 日中午第 47 裝甲軍拿下謝夫斯克，只與一個維基條目一致，資料不寫軍番號。
- 影片 #6『當晚深入 20 公里』：「к исходу 30 сентября противник вклинился на 15—20 км.」（`wiki-ru-Орловско-Брянская_операция.txt:57`） 吻合，但資料沒有用。

沒有採用／查不到的：各軍從格盧霍夫的哪一側出發（官方戰史沒寫）；拿下謝夫斯克的軍與師（沒有任何來源指到師）。

### E2 typhoon

日期：10 月 2 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 2 日，晴天 | ziemke：「The quiet west of Moscow ended on / 2 October. In bright fall sunshine,」（`ziemke-moscow-to-stalingrad.txt:3916–3917`） 德方當時也宣布突破從 10 月 2 日開始：wehrmachtbericht（10 月 8 日的公報）「hat der am 2. Oktober eingeleitete Durch¬ / bruch in der Mitte der Ostfront」（`wb-1941-10.txt:271–272`） | A |
| 中央集團軍群的主力發動進攻：第 3 裝甲集群在北，第 4 裝甲集群在中央，兩路從外側繞過集中在維亞濟馬以西的蘇軍 | ziemke（OCR）：「Fnnil, respectivelv. concentrated west of / Vyazma, on iht- direct roule lo」（`ziemke-moscow-to-stalingrad.txt:3934–3935`） 與 「armor. Third Pan/cr Croup on i fit- / north. Fomili Paiuer Choup in the / center, and Second Kan/x-r Group on / die south, went around the outer / flanlis and between the two Soviei」（`ziemke-moscow-to-stalingrad.txt:3937–3941`）（應讀作『Third Panzer Group on the north, Fourth Panzer Group in the center, and Second Panzer Group on the south, went around the outer flanks and between the two Soviet groupings』）。dapam：「followed two days later by the two enveloping forces from Roslavl」（`dapam-20-261a.txt:5462`）。二手：「На Духовщину — Вязьму ударила 9-я армия и 3-я тг」（`wiki-ru-Вяземская_операция.txt:64`）；「На Рославль — Вязьму ударила 4-я армия и 4-я тг」（`wiki-ru-Вяземская_операция.txt:65`） | A（OCR 讀得出大意） |
| 希特勒當天給東線部隊的命令說，今天開始的是這一年最後一場大決戰 | hitler-order：「Today begins the last great, decisive battle of this / year.」（`hitler-order-of-the-day-1941-10-02-en.txt:108–109`） 檔頭：「Issued October 2, 1941」（`hitler-order-of-the-day-1941-10-02-en.txt:9`） | A（英譯） |
| 依美國陸軍官方戰史，中央集團軍群有 1,929,000 人，其中有大批輔助人員，戰鬥兵力是 78 個師 | ziemke（OCR）：「L250,()00 men.'^ Army Group Center / had tnoie men, 1,929,000 but those / included a lacge auxiliary contingent, / rhe armv groups combat effective / strengtli of seventy-eight divisions」（`ziemke-moscow-to-stalingrad.txt:3906–3910`）（『tnoie』應讀作『more』；78 個師是『戰鬥有效戰力』，1,929,000 人含大量輔助人員） | A |
| 對面的西方面軍、預備方面軍與布良斯克方面軍合計至少 125 萬人 | ziemke（OCR）：「rebuild the defense. The thiee fronts / had a combined total of at least / L250,()00 men.'^ Army Group Center」（`ziemke-moscow-to-stalingrad.txt:3904–3906`）（『L250,()00』應讀作『1,250,000』，數字是從 OCR 的殘字推得） | A（OCR 數字） |
| 北路打在第 30 與第 19 集團軍的接合部、南路打在預備方面軍的第 43 集團軍，這兩點只有維基百科的說法 | 「Свой главный удар немцы нанесли севернее Минского шоссе — как обычно, в стык между участками 30-й и 19-й армий.」（`wiki-ru-Московская_битва.txt:59`）；「На Рославль — Вязьму ударила 4-я армия и 4-я тг — по 43-й армии Резервного фронта.」（`wiki-ru-Вяземская_операция.txt:65`）；「Zwar durchbrach sie die sowjetischen Stellungen an der Naht der 19. (Gen.Lt. Lukin) und 30. Armee」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`） | B |
| 希特勒的命令讀的是 1941 年 10 月 10 日《紐約時報》刊出的英譯，不是德文原件 | 「[New York Times, October 10, 1941.]」（`hitler-order-of-the-day-1941-10-02-en.txt:11`）；檔案第一行寫明『English translation as printed in New York Times』 | A（說明） |

和參考影片的差異：

- 影片 #15–#17 的『第 9 集團軍炮擊 45 分鐘』與『打在第 30、第 19 集團軍之間』：後者與維基百科一致（見第六列）；炮擊 45 分鐘只有一個俄文條目：「2 октября 1941 года в 5 часов 30 минут утра началась мощная, 45-минутная артиллерийская подготовка」（`SA-wiki-ru-A19.txt:34`）。
- 影片說進攻的出發點是『韋爾季諾』，本輪沒有找到出處。dapam 寫的集結地是 Velizh（今維利日，離維亞濟馬很遠）：「The armored force, to be concentrated near Velizh」（`dapam-20-261a.txt:5254`），兩者不要等同。
- 影片 #36 之前說德軍『76 個師、192 萬人』，來源是 78 個師、1,929,000 人，見『結尾的數字』。

沒有採用／查不到的：進攻開始的鐘點（5 時 30 分只有二手：「durchbrach am Morgen um 5.30 Uhr die sowjetischen Verteidigungslinien der 43. Armee」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:57`））；『最後一場大決戰』的德文原文；這一天第 33 集團軍被波及等細節。

### E3 guards-corps

日期：10 月 2 日。`certainty`：`confirmed`。這個事件沒有 certaintyNote，每個事實都來自指令原文。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 2 日 5 時 20 分，蘇軍最高統帥部下令組建近衛步兵第 1 軍 | stavka-002517：「2 октября 1941 года, 5 ч. 20 мин.」（`stavka-1941-10-02-dir-002517.txt:16`）；「Ставка Верховного Главнокомандования приказывает:」（`stavka-1941-10-02-dir-002517.txt:18`）；「1. Сформировать 1-й гвардейский стрелковый корпус.」（`stavka-1941-10-02-dir-002517.txt:20`） | A |
| 由列柳申科少將指揮，直屬統帥部 | 「Командиром 1-го гвардейского стрелкового корпуса назначить генерал-майора тов. Лелюшенко.」（`stavka-1941-10-02-dir-002517.txt:22`）；「1-й гвардейский стрелковый корпус подчинить непосредственно Ставке Верховного Командования.」（`stavka-1941-10-02-dir-002517.txt:24`） | A |
| 兩個近衛步兵師、兩個坦克旅（第 4 與第 11）和一個航空群 | 「В состав корпуса включить: 5-ю и 6-ю гвардейские стрелковые дивизии, 4-ю и 11-ю танковые бригады, 6-ю резервную авиационную группу」（`stavka-1941-10-02-dir-002517.txt:26`） | A |
| 10 月 5 日以前在姆岑斯克一帶集結完畢，6 日早晨起準備反擊突破的德軍 | 「Сосредоточение корпуса закончить не позднее 5.10 с тем, чтобы с утра 6.10 быть готовым нанести удар по прорвавшейся группировке противника.」（`stavka-1941-10-02-dir-002517.txt:40`）；集結地點：「4-ю танковую бригаду - в районе ст. Мценск - ст. Отрада」（`stavka-1941-10-02-dir-002517.txt:36`） | A |
| 軍部預定 4 日到姆岑斯克 | 「Штаб корпуса - 4.10 в Мценске;」（`stavka-1941-10-02-dir-002517.txt:30`） | A（是預定，不是到達的紀錄） |

和參考影片的差異：

- 影片 #11 說斯大林 10 月 1 日令列柳申科在奧廖爾阻擊。書面指令是 10 月 2 日清晨 5 時 20 分，檔頭也寫 `ДАТА = 2.10.1941`。1 日只有維基百科說：「1 октября Сталин приказал генералу Дмитрию Лелюшенко остановить 2-ю ТГ, наступающую на Орёл, силами формирующегося 1-го гвардейского СК.」（`wiki-ru-Орловско-Брянская_операция.txt:67`）（B，可能指口頭命令）。
- 影片 #10 說這個軍以第 6 近衛步兵師（由預備役第 120 師改編）加零星部隊組成；指令寫的是第 5 與第 6 近衛步兵師、兩個坦克旅與航空群，沒有提第 120 師。
- 影片 #12『來不及守奧廖爾，改守姆岑斯克』：指令沒有這層意思。這個說法出自維基百科：「Генерал Лелюшенко решил оставить Орёл без боя и организовать оборону южнее Мценска」（`wiki-ru-Орловско-Брянская_операция.txt:69`）（B），資料沒有採用。

沒有採用／查不到的：指令的其餘細項（摩托車營、火箭炮團、各單位裝車時間）資料沒有用；各部隊實際何時到達，沒有蘇方到達紀錄（SA 報告第一節 #1）。

### E4 orel

日期：10 月 3 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 3 日，德軍進入奧廖爾 | wehrmachtbericht：「Eisenbahnknotenpunkt Orel ist bereits seit dem / 3. Oktober in unserer Hand」（`wb-1941-10.txt:352–353`）。二手：wiki-ru-moscow 「Передовые подразделения 2-й танковой группы Гудериана 3 октября захватили Орёл и развивали наступление на Мценск и Тулу.」（`wiki-ru-Московская_битва.txt:44`）；wiki-de-doppelschlacht 「Am 3. Oktober konnten deutsche Vorausverbände der 4. Panzer-Division das strategisch wichtige」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:47`） | A（德方宣稱）＋B |
| 德國國防軍 10 月 10 日的公報說，這個鐵路樞紐『從 10 月 3 日起』就在德軍手中 | 見上一列。公報日期：報紙是 10 月 11 日那一期，OCR 把公報日期『10』讀成『16』（`wb-1941-10.txt` 的檔頭說明『Das Berichtsdatum steht im Text』，報上日期＝公報日期加一天）。報社的評論也說這件事晚了一星期：「Denn diese Tatsache ist nun schon genau eine Woche alt.」（`wb-bz-1941-10-11-full.txt:217`） | A（德方宣稱） |
| 德軍圖集畫的 10 月 4 日晚上，罩住奧廖爾的是第 4 裝甲師 | okh-atlas（10 月 4 日晚） | A |
| 照最高統帥部 2 日的指令，近衛步兵第 1 軍要到 5 日才在姆岑斯克一帶集結完畢 | 指令要求 10 月 5 日前集結完畢：「Сосредоточение корпуса закончить не позднее 5.10」（`stavka-1941-10-02-dir-002517.txt:40`）。二手只有 2 日的狀態：「В это время штаб Лелюшенко ещё даже не подошёл ко Мценску.」（`wiki-ru-Орловско-Брянская_операция.txt:70`） | A（指令的要求）。資料原本寫「這時還在集結的路上」，那是由指令與 2 日的說法推得的，沒有 3 日的紀錄，所以改成只寫指令的要求 |
| 俄文維基百科說德軍進城時街上的電車還在行駛；只有維基百科這樣寫，而且同一批條目的細節互有出入，這裡沒有採用 | wiki-ru-moscow：「по улицам ещё ходили трамваи」（`wiki-ru-Московская_битва.txt:53`）；德文維基百科同說：「dass die elektrischen Bahnen in der Stadt noch fuhren」（`wiki-de-Schlacht_um_Moskau.txt:87`）；但 wiki-ru-orel-bryansk 寫電車『停在街上』：「вагоны Орловского трамвая оставались стоять прямо на улицах」（`wiki-ru-Орловско-Брянская_операция.txt:79`） | C（沒有採用） |

和參考影片的差異：影片沒有給奧廖爾失守的日期；影片 #14 說 10 月 2 日德軍到克羅梅、距奧廖爾不到 50 公里，與來源的 3 日進城不衝突。

沒有採用／查不到的：

- 蘇方日期：`SA-wiki-ru-A3.txt:41` 把奧廖爾寫在 10 月 6 日，與其他來源矛盾，且語句含混。
- 德文維基百科另一處寫 Bock 在『占領奧廖爾後的 10 月 4 日』下令：「gleich nach der Einnahme Orjols am 4. Oktober den Befehl」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:74`），與同一條目前面的 3 日差一天，資料採 3 日。
- 守軍：德文維基百科說城裡沒有防守（「aufgrund von Versäumnissen des örtlichen Kommandanten Gen.Lt. A. A. Tjurin unverteidigte Orjol」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:47`）），俄文維基百科說空降兵與內務人民委員部營擋到 19 時（「Они с ходу вступили в бой и сдерживали противника до 19.00.」（`wiki-ru-Орловско-Брянская_операция.txt:77`）），彼此不一致，資料不寫守軍。

### E5 kholm-zhirkovsky

日期：10 月 3 日至 5 日。`certainty`：`reported`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 據俄文維基百科（德文維基百科也記了這次反擊），西方面軍為了堵住第 30 集團軍地段的缺口，組成由博爾金指揮的反擊集群 | wiki-ru-vyazma：「Командование ЗФ для ликвидации прорыва противника в полосе 30-й армии создало опергруппу Болдина」（`wiki-ru-Вяземская_операция.txt:69`）；wiki-de-doppelschlacht：「brachte Generaloberst Konew hier seine operative Gruppe unter I.W. Boldin」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`）、「um den deutschen Durchbruch abzuriegeln」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`） | B |
| 10 月 3 日至 5 日在霍爾姆—日爾科夫斯基一帶攻擊德軍第 3 裝甲集群，沒有達到目的 | 「Контрудар нанесли 3—5 октября в районе Холм-Жирковский по наступающей немецкой 3-й танковой группе」（`wiki-ru-Вяземская_операция.txt:70`）；「требуемых результатов он не достиг」（`wiki-ru-Вяземская_операция.txt:70`）。德文維基百科寫 3、4 日：「Am 3./4. Oktober griff sie bei Cholm-Schirkowski an.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`）、「mussten sich Gen.Lt. Boldins Truppen zurückziehen」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`） | B |
| 德軍圖集畫的 10 月 4 日晚上，第 6、第 7 裝甲師就在這一帶 | okh-atlas（10 月 4 日晚） | A |
| 反擊的經過只有維基百科與一個業餘戰史網站的說法 | 業餘網站是 lexikon-wehrmacht：「Südlich von Cholm kam es am 3. und 4. Oktober」（`GO-lex-Panzerarmee3.txt:80`）、「zu einer Panzerschlacht, bei der es der 6. Panzer-Division zusammen mit der 129. / Infanterie-Division und Verbänden des VIII. Fliegerkorps gelang, die」（`GO-lex-Panzerarmee3.txt:81–82`）。查不到第二個獨立來源 | B |
| 集群有幾個坦克旅，俄文維基百科列四個、德文維基百科列三個 | 俄文：「126-я, 128-я, 143-я и 147-я танковые бригады」（`wiki-ru-Вяземская_операция.txt:69`）；德文：「(3 Pz.Brig.; 1 Schützendivision (mot.); 1 Schützendivision)」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`）。來源沒說為什麼不同 | C |
| 蘇方稱擊毀德軍坦克 59 輛，德文維基百科註明這是蘇方的說法 | 「Nach sowjetischen Angaben sollen dabei 59 deutsche Panzer zerstört worden sein.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`） | B |

和參考影片的差異：

- 影片 #21 說博爾金手中有 250 輛老式坦克：俄文維基百科只列旅番號與師，沒有這個數字，查不到出處。59 輛一致，但德文維基百科明說是蘇方說法。
- 影片說這是德軍包抄時遇上的最猛烈抵抗，是評價，沒有出處。『前鋒燃料將盡、停滯一兩天』有對應：「wodurch der Vormarsch der Panzer-Divisionen zum Erliegen kam」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`）（5 日下午才恢復），但資料沒有用。

沒有採用／查不到的：俄文維基百科列的 152 師、101 摩托化師等組成；德軍損失；『小鎮多次易手』只有德文維基百科一句（「Der Ort wechselte zwar mehrfach den Besitzer」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:59`）），沒有採用。

### E6 southern-breakthrough

日期：10 月 4 日至 5 日。`certainty`：`reported`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 據俄文維基百科，10 月 4 日傍晚以前斯帕斯—傑緬斯克與基洛夫失守，5 日上午尤赫諾夫失守 | wiki-ru-moscow：「К исходу 4 октября были захвачены Спас-Деменск и Киров, 5 октября — Юхнов.」（`wiki-ru-Московская_битва.txt:57`）；「Утром 5 октября противник с ходу овладел Юхновом」（`wiki-ru-Московская_битва.txt:47`）。lexikon-wehrmacht 互證：「konnte schon am 4. Oktober mit der 10. Panzer-Division / Kirow und Mossalsk einnehmen. Am folgenden Tag fiel Juchnow.」（`GO-lex-Korps-XXXX.txt:75–76`）；「Es nahm am 4. Oktober Spas-Demensk」（`GO-lex-Korps-XXXXVI.txt:47`） | B |
| 德軍圖集畫的 10 月 4 日晚上，第 10 裝甲師已在莫薩利斯克 | okh-atlas（10 月 4 日晚）。與上一列 Lexikon 的『10 月 4 日第 10 裝甲師攻下基洛夫與莫薩利斯克』不衝突 | A |
| 6 日晚上，黨衛軍『帝國』師的主力在尤赫諾夫 | okh-atlas（10 月 6 日晚）。旁證：「Ранним утром следующего дня подразделения моторизованной дивизии СС «Рейх» начали движение по Гжатскому тракту из Юхнова в направлении Гжатска.」（`ML-wiki-ru-Подольские_курсанты.txt:59`）（條目接在 5 日的敘述之後，『次日』應是 6 日早晨；條目沒有寫日期，這是我的推讀） | A |
| 尤赫諾夫在維亞濟馬的東南方，從這裡沿公路往東北是梅登與小雅羅斯拉韋茨 | 方位由座標推得（尤赫諾夫 54.75°N 35.23°E，維亞濟馬 55.21°N 34.29°E）。公路：梅赫利斯 10 月 5 日 15 時 45 分給斯大林的電報（俄文維基轉引，原電未取得）「Дорога на Москву по Варшавскому шоссе до Медыни, Малоярославца открыта.」（`ML-wiki-ru-Подольские_курсанты.txt:54`） | B（方位是推得的，來源沒有寫） |
| 三地失守的日期只有維基百科與業餘戰史網站的說法 | 見第一列：wiki-ru-moscow 與 lexikon-wehrmacht（lexikon 文字與德文維基百科幾乎相同，可能同源，不算兩個獨立來源，V2 報告） | B |
| 佔領尤赫諾夫的是第 40 還是第 57 摩托化軍，來源說法不同 | 第 40 軍：「Am folgenden Tag fiel Juchnow.」（`GO-lex-Korps-XXXX.txt:76`）、「Am folgenden Tag fiel auch Juchnow.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:57`）（接在第 40 軍之後）。第 57 軍：「durchbrechen und das Korps stieß auf Juchnow vor, das am 5. Oktober 1941」（`GO-lex-Korps-LVII.txt:35`）、「57-го моторизованного корпуса вермахта на одни сутки」（`wiki-ru-Московская_битва.txt:47`） | C |
| 圖集在 6 日晚上畫在那裡的是『帝國』師 | okh-atlas（10 月 6 日晚） | A |
| 傘兵在烏格拉河炸橋擋了一天的說法只有俄文維基百科的『莫斯科會戰』條目；『波多利斯克學員』條目引的朱可夫回憶卻說橋被德軍奪下。兩說都沒有採用 | 炸橋：「Взорвав мост, десантники смогли сдержать наступление передовых частей 57-го моторизованного корпуса вермахта на одни сутки.」（`wiki-ru-Московская_битва.txt:47`）。朱可夫的回憶（引在『Подольские курсанты』條目）：「захватив мост через реку Угру занимают Юхнов」（`ML-wiki-ru-Подольские_курсанты.txt:63`）。兩者分屬不同的俄文維基條目，events.ts 說『同一個條目』不準確（見回報） | C（沒有採用） |

和參考影片的差異：

- 影片 #25 說 10 月 4 日第 4 裝甲集群攻占基洛夫與莫薩利斯克，與來源一致。
- 影片 #29、#30 說 10 月 5 日第 40 裝甲軍占尤赫諾夫，同一段後面又說第 57 軍為炸橋停了一天，前後不一。來源沒有『兩個軍各一半』的說法（V2 報告）。
- 影片 #25 說偵察機發現德軍車隊在 5 日；俄文維基說發現在 5 日的『前一天』：「обнаружили накануне лётчики-истребители 120 ИАП Дружков и Серов」（`ML-wiki-ru-Подольские_курсанты.txt:56`）。資料沒有用。

沒有採用／查不到的：斯塔爾恰克上尉的傘兵與波多利斯克學員在烏格拉河的戰鬥經過（資料只在 E15 用學員）；占領尤赫諾夫的是哪個軍；德文維基百科把第 46 軍的『向北轉』寫在這一段，但那一句裡的『LVI』疑為『LVII』之誤，沒有採用。

### E7 withdrawal-permitted

日期：10 月 5 日至 6 日。`certainty`：`reported`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 據德文維基百科，西方面軍司令科涅夫在 10 月 4 日請求把部隊撤到格扎茨克—維亞濟馬一線 | wiki-de-doppelschlacht：「beantragte Generaloberst Konew noch am 4. Oktober eine Zurücknahme seiner Front in die Linie Gschatsk-Wjasma」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:61`）。俄文維基百科只寫統帥部『批准了司令員的決定』，沒有 4 日：「5 октября Ставка утвердила решение командующего ЗФ об отводе войск на Ржевско-Вяземский оборонительный рубеж」（`wiki-ru-Вяземская_операция.txt:72`） | B |
| 最高統帥部到 5 日下午才決定：准許退到勒熱夫—維亞濟馬一線，並把預備方面軍的第 31、第 32 集團軍交給他 | 「Doch erst am Nachmittag des 5. Oktober traf die Stawka eine Entscheidung.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:61`）；「Es wurde Konew gestattet, in die Linie Rschew-Wjasma zurückzugehen.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:61`）；「unterstellte sie ihm die 31. und 32. Armee der Reservefront」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:61`）；俄文：「переподчинив 31-ю и 32-ю армии Западному фронту」（`wiki-ru-Вяземская_операция.txt:72`） | B |
| 俄文維基百科寫撤退的命令 6 日下達；部隊正在激戰，指揮又部分中斷，撤不下來 | 「6 октября советское командование отдало приказ об отходе. Однако отвести войска в условиях жестоких боёв и частичной потери управления осуществить не удалось.」（`wiki-ru-Вяземская_операция.txt:73`） | B |
| 統帥部這道指令的原文與編號沒有找到 | 查不到。V2 搜尋俄文關鍵字與文件集、S2 查維基文庫與 samsv.narod.ru 都沒有取得（見『沒有取得的來源』） | —（查不到） |
| 經過只有兩種語言的維基百科說法 | 見前面各列（德文、俄文維基百科）。S2 的抓取報告也沒有任何一手來源提到這道指令的內文 | B |
| 俄文維基百科的『奧廖爾—布良斯克戰役』條目寫統帥部准許布良斯克方面軍在 5 日到 6 日的夜裡後撤，只是命令傳了很久 | 「Ставка разрешила отводить войска БФ в ночь на 6 октября.」（`wiki-ru-Орловско-Брянская_операция.txt:106`）；「Однако приказ долго шёл, время было упущено」（`wiki-ru-Орловско-Брянская_операция.txt:106`） | B |
| （導覽決策點用）葉廖緬科在這幾天請求改採可以後退的防禦，被總參謀長拒絕，要他守住每一公尺 | 「Er ersuchte deshalb bei Generalstabschef Schaposchnikow in Moskau um die Genehmigung, zu einer flexiblen Verteidigung mit Ausweichmöglichkeiten übergehen zu dürfen. Dies wurde verweigert und Jerjomenko angewiesen, jeden Meter Boden zu verteidigen.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:50`）。原文沒有寫日期，只知道在 5 日的報告之前。主對話讀過這一段 | B |
| （導覽用）到 10 月 4 日傍晚，德軍已經從南北兩側深深包住西方面軍與預備方面軍的六個集團軍，戰車隨時可能到達維亞濟馬 | 「К исходу 4 октября противник глубоко охватил группировку из 19-й, 16-й, 20-й армий Западного фронта и 32-й, 24-й и 43-й армий Резервного фронта. Создалась реальная угроза выхода танковых частей противника в район Вязьмы с севера и юга.」（`wiki-ru-Вяземская_операция.txt:71`）。主對話讀過這一段 | B |
| 參考影片說統帥部 6 日批准布良斯克方面軍後撤；德文維基百科寫的是葉廖緬科 5 日報告必須東撤，到 6 日早晨沒有得到答覆 | 「Am 5. Oktober meldete der Befehlshaber der Brjansker Front, dass er gezwungen sei, sofort nach Osten auszuweichen. Bis zum Morgen des 6. Oktober erhielt er jedoch keine Antwort.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:50`） | B |

和參考影片的差異：

- 影片 #32 說 10 月 5 日下午統帥部允許西方面軍撤到勒熱夫—維亞濟馬一線並交付第 31、32 集團軍，與來源一致。『接著預備方面軍也獲准撤退』：「Ein ähnlicher Rückzugsbefehl erreichte auch die Reservefront.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:61`）
- 影片 #34 說 10 月 6 日統帥部批准布良斯克方面軍後撤。德文維基百科寫沒有答覆；但俄文維基百科『Орловско-Брянская операция』寫：「Ставка разрешила отводить войска БФ в ночь на 6 октября.」（`wiki-ru-Орловско-Брянская_операция.txt:106`） 接著又說：「Однако приказ долго шёл, время было упущено」（`wiki-ru-Орловско-Брянская_операция.txt:106`）。資料採德文維基百科的寫法並在說明裡標出影片的說法；兩者沒有第三個來源可以裁決。

沒有採用／查不到的：布瓊尼 10 月 5 日的電報（德文維基百科的德譯：「Die Lage am linken Flügel der Reservefront ist außerordentlich ernst.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:57`），不是蘇方原文）；預備方面軍的第 49、43 集團軍退向卡盧加、梅登的說法；統帥部指令的編號。

### E8 bryansk-falls

日期：10 月 6 日。`certainty`：`reported`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 據俄文維基百科，10 月 6 日德軍第 17 裝甲師從背後進入布良斯克，第 18 裝甲師當天早上拿下卡拉切夫 | wiki-ru-moscow：「6 октября 17-я танковая дивизия вышла к городу с тыла и захватила его. Карачев был утром того же дня захвачен 18-й танковой дивизией.」（`wiki-ru-Московская_битва.txt:54`）；wiki-ru-orel-bryansk：「17-я немецкая бронетанковая дивизия вошла в Брянск, захватила мосты через Десну」（`wiki-ru-Орловско-Брянская_операция.txt:98`）。德文維基百科同日：「Brjansk, welches am 6. Oktober mitsamt seinen wichtigen Desna-Brücken eingenommen wurde」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:48`） | B |
| 德軍圖集畫的 6 日晚上，第 18 裝甲師在卡拉切夫 | okh-atlas（10 月 6 日晚） | A |
| 據德文維基百科，這天中午德軍戰車出現在布良斯克方面軍指揮所附近，司令葉廖緬科帶著三輛戰車和少數步兵脫身，方面軍一度沒有統一的指揮 | 「Am Mittag tauchten nahe seinem Gefechtsstand deutsche Panzer auf, sodass er mit drei Panzern und einigen Infanteristen fliehen musste. Damit war eine einheitliche Führung auf sowjetischer Seite zeitweise nicht mehr gegeben.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:50`）。俄文維基百科只證實『司令部遷往別列夫、與葉廖緬科失去聯絡』：「после нападения немцев на бывший КП Брянского фронта в районе Свень」（`wiki-ru-Орловско-Брянская_операция.txt:108`） | B |
| 日期與師的番號只有維基百科的說法 | 見前兩列。Lexikon 的第 18 裝甲師師史寫 5 日到卡拉切夫：「Ssomo auf Karatschew (5. Oktober)」（`GO-lex-PD-18.txt:31`），與維基百科差一天 | B |
| 美國陸軍的小冊 DA Pam 20-290 寫的是 10 月 7、8 日（沒有寫進資料：2026-11-30 從事件的說明裡拿掉，因為這本小冊不在來源表，而且它把師的番號寫錯） | 「captured Karachev on 7 October and Bryansk on 8 'October」（`dapam-20-290.txt:746`）（前一行說是『4th Panzer Division』，與其他全部來源衝突，應是將領戰後回憶的誤植；dapam-20-290 不在 sources.ts） | C |
| 葉廖緬科脫身的經過只有德文維基百科 | 見第三列：俄文維基百科沒有『三輛戰車』的細節 | B |

和參考影片的差異：影片 #37 說 10 月 8 日第 167 步兵師與第 17 裝甲師在布良斯克會合；德文維基百科寫 9 日：「Bis zum 9. Oktober führte ein weiterer Vorstoß der 167. Inf.Div. (2. Armee) zu einer Vereinigung mit der 17. Pz.Div.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:51`）。影片沒有提布良斯克本身在 6 日失守。

沒有採用／查不到的：布良斯克城是否打過（英文維基百科說幾乎沒打，沒有採用）；彼得羅夫臨時接掌方面軍（「Временное командование фронтом в ночь на 7 октября Ставка возложила на командующего 50-й армией М. П. Петрова」（`wiki-ru-Орловско-Брянская_операция.txt:108`））；方面軍司令部遷到別列夫的時間。

### E9 first-snow

日期：10 月 6 日至 7 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 6 日夜裡下了第一場雪 | ziemke（OCR，應讀作『The first snow fell on the night of 6 October』）：「encounter with tjdsraipt^lsii. The fitst / snow rdl on the night of G October.」（`ziemke-moscow-to-stalingrad.txt:4152–4153`）。二手：「Am 6./7. Oktober fiel im Bereich der 2. Panzerarmee der erste Schnee」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:84`）；「В ночь с 6 на 7 октября выпал первый снег.」（`wiki-ru-Орловско-Брянская_операция.txt:100`） | A |
| 7 日起秋雨把地面變成泥海 | dapam：「Then, on 7 Octo- / ber, the autumn rains began turning the ground into a sea of mud.」（`dapam-20-261a.txt:5491–5492`）。德文維基百科：「In der nächsten Nacht ging im gesamten Bereich der Heeresgruppe Mitte starker Herbstregen nieder.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:84`） | A |
| 之後雨雪交替，加上車輛的輾壓，道路愈陷愈深 | ziemke（OCR 很差）：「From then on, alternating rain and / snow the pounding m msks and / trucks turned the into ever」（`ziemke-moscow-to-stalingrad.txt:4154–4156`）、「deeper «iiagroires of mydL ttv the end」（`ziemke-moscow-to-stalingrad.txt:4158`）（可讀出『alternating rain and snow』『trucks turned the … into ever deeper』；『the pounding m msks』疑為『the pounding of tanks』，是我的推測，不是來源） | A（OCR，大意可讀） |
| 美國陸軍的官方戰史寫道，10 月 7 日到 20 日，對敗退敵人的急追，慢慢變成在雨、雪與泥裡拚命往前挪 | dapam：「In general, the period from 7 to 20 October was marked by heavy / fighting; hot pursuit of a defeated enemy gradually turned into a / desperate effort to make headway in rain, snow, and mud.」（`dapam-20-261a.txt:5503–5505`） | A |
| 下雪與下雨的日期出自兩本官方戰史 | 見前面各列：下雪出自 ziemke，下雨出自 dapam | A |
| 泥濘從哪一天起明顯拖慢作戰，來源沒有一致的說法；德文維基百科寫的是 10 月 13 日起 | 「Auf die Gefechtsführung wirkte sich die Rasputiza erst ab dem 13. Oktober spürbar aus」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:84`）。同一段轉引中央集團軍群 10 月 9 日的紀錄（原檔沒取得）：「Ein Bewegen der Panzereinheiten abseits der Hauptstraßen ist wegen grundloser und schlechter Wege」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:84`）。另一本官方小冊（dapam-20-291，不在 sources.ts）只說『mid-October』：「The muddy season of that year began in mid- / October」（`dapam-20-291.txt:1772–1773`） | C |

和參考影片的差異：影片 #41 說 10 月 6 日晚下雪、#43 說泥濘 10 月 7 日到 13 日日益嚴重、#54 說 12、13 日幾乎所有單位邊行軍邊修路，都與來源相符（13 日對應德文維基百科）。影片說『莫斯科地區通常 10 月中旬開始雨雪』，與 dapam-20-291 的 mid-October 相符。

沒有採用／查不到的：泥濘期的精確起點；蘇軍坦克第 17 旅 10 月 6 日夜行軍報告的天氣（轉錄本，沒有核對，只當旁證：「Погода: снег, дождь.」（`report-17-tank-brigade-1941-10.txt:48`））；10 月 18 至 19 日的大雨（「18—19 октября пошли проливные дожди.」（`wiki-ru-Московская_битва.txt:221`），在這個節點的日期之後）。

### E10 mtsensk

日期：10 月 6 日至 12 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 德軍 10 月 3 日拿下奧廖爾，到 12 日才到達東北方約五十公里的姆岑斯克 | 3 日見 E4。到達 12 日：ziemke 「taking it via Orel and Mtsensk (which it / reached on 12 October) toward Tula,」（`ziemke-moscow-to-stalingrad.txt:4003–4004`）。距離：二手 「Требовалось выиграть время на организацию обороны под Мценском (50 км от Орла).」（`wiki-ru-Орловско-Брянская_операция.txt:75`）；我用兩地座標算約 48 公里，來源沒有算 | A（日期）；B（約五十公里，二手） |
| 德軍圖集上，第 4 裝甲師最前面的符號 6 日、7 日、9 日晚上都還在奧廖爾與姆岑斯克之間，13 日晚上才畫在姆岑斯克 | okh-atlas（10 月 6、7、9、13 日晚）。6 日是前遣支隊（V.A.），7 日與 9 日是師的一部（Tle.），見 [vyazma-unit-positions.md](vyazma-unit-positions.md) 第 24 摩托化軍的表；7 日那一筆兩位讀圖者相差約 24 公里 | A |
| 據俄文維基百科，擋在這條公路上的是近衛步兵第 1 軍，卡圖科夫的坦克第 4 旅趕到後用伏擊的打法；德文維基百科寫第 4 裝甲師 10 月 6 日在姆岑斯克前面中了這個旅的埋伏（德文原句：「Als die 4. Panzer-Division am 6. Oktober vor Mzensk eintraf, geriet sie in einen Hinterhalt der 4. Panzerbrigade」，`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:74`，主對話讀過） | 「Дальнейшее продвижение немецких танков вдоль шоссе остановил 1 стрелковый корпус.」（`wiki-ru-Орловско-Брянская_операция.txt:86`）；「удерживал этот рубеж до подхода 4 ТБ полковника Михаила Катукова из состава 1-го гвардейского стрелкового корпуса」（`wiki-ru-Орловско-Брянская_операция.txt:80`）；「Танкисты 4-й и 11-й бригад впервые применили способ поражения вражеских танков из засады.」（`wiki-ru-Орловско-Брянская_операция.txt:90`）。把『卡圖科夫旅伏擊第 4 裝甲師』連在一起的是德文維基百科：「Als die 4. Panzer-Division am 6. Oktober vor Mzensk eintraf, geriet sie in einen Hinterhalt der 4. Panzerbrigade (Oberst Michail Katukow)」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:74`）。俄文那段沒有點名被伏擊的師（見回報） | B |
| 『10 月 12 日到達姆岑斯克』出自美國陸軍官方戰史 | 見第一列 ziemke。注意原文寫的是『reached』（到達），不是『占領』 | A |
| 德文維基百科也寫 12 日，俄文維基百科的姆岑斯克條目寫 11 日 | 「Немецкие войска оккупировали Мценск 11 октября 1941 года.」（`wiki-ru-Мценск.txt:63`）（城市條目，wiki-ru-mtsensk；主對話讀過這一行）。德文維基百科寫 12 日：「Erst am 12. Oktober konnte sie Mzensk endlich einnehmen」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:74`） | C |
| 參考影片說 10 日 | 影片 #72（33:44，畫面確認『10 月 10 日』）；#70 又說 10 月 5 日開始打、滯留一週 | — |
| 卡圖科夫旅伏擊的經過與 10 月 6 日這個日期，只有維基百科的說法 | 德文維基百科（第四列）；英文維基百科：「on 6 October the 4th Panzer Division fell into an ambush」（`wiki-en-Battle_of_Moscow.txt:31`）（不在 sources.ts） | B |

標題『五十公里走了九天』的『九天』：「Оборона на участке Орёл — Мценск продолжалась 9 дней.」（`wiki-ru-Орловско-Брянская_операция.txt:90`）（B），也等於 3 日到 12 日。

和參考影片的差異：影片 #70 說 10 月 5 日起打姆岑斯克，來源是第 4 裝甲師 6 日到達、遇伏；#72 的『10 月 10 日占領』比三個來源都早；影片的『一週』與維基百科的『9 天』不一致。影片 #62 的『第 4 裝甲師剩 38 輛坦克』只有德文維基百科一句（「Die 4. Pz.Div. verfügte nach dem verlustreichen Kämpfen gegen das 1. Gardeschützenkorps vor Mzensk nur noch über 38 Panzer.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:79`）），資料沒有用。

沒有採用／查不到的：『第一武士村』這個地名（本機所有來源都沒有）；列柳申科 10 月 9 日北上組建第 5 集團軍的日期（德文維基百科只寫『幾天後』）；ziemke 寫的祖沙河反擊（OCR 破損，只讀得出片段：「mayingly strong counterattacks on / Tliird Panzer Group at Kalinin and on / Second Panzer Army along die Zusha / ^ver At Mtsensk had dc»«0niier^fi@d」（`ziemke-moscow-to-stalingrad.txt:4171–4174`））；影片 #73 的 10 月 25 日才拿下切爾尼。

### E11 vyazma-pocket

日期：10 月 7 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 7 日，維亞濟馬的包圍圈合攏；據俄文維基百科，會合的是從北邊來的第 7 裝甲師（第 3 裝甲集群）與從南邊來的第 10 裝甲師（第 4 裝甲集群） | wiki-ru-moscow：「7 октября немецкие 7-я танковая дивизия 3-й танковой группы и 10-я танковая дивизия 4-й танковой группы замкнули кольцо окружения войск Западного и Резервного фронтов в районе Вязьмы.」（`wiki-ru-Московская_битва.txt:60`）。lexikon-wehrmacht：「Wjasma konnte bis / zum 7. Oktober erobert werden」（`GO-lex-Korps-XXXX.txt:78–79`）、「Der 7. Panzer-Division gelang es, am 6. Oktober zur Autobahn」（`GO-lex-Panzerarmee3.txt:87`）（6 日是外圈、7 日合圍，不衝突）。德文維基百科寫的是第 40 與第 56 摩托化軍，與師番號不衝突 | A（7 日合圍，ziemke 與下面的公報）；B（兩個師的番號） |
| 德軍圖集 6 日晚上的紅線在東邊還開著口，7 日晚上畫成合起來的一圈 | okh-atlas（10 月 6、7 日晚） | A |
| 美國陸軍官方戰史寫道，開始進攻不到一星期，德軍就在維亞濟馬以西圍住六個蘇軍集團軍 | ziemke（OCR，『wee^ flicy had』應讀作『week they had』）：「groupings. Within a wee^ flicy had / encircled six Soviet armies west of / Vyazma and were torcing almost the」（`ziemke-moscow-to-stalingrad.txt:3942–3944`） | A |
| 8 日，德國國防軍的公報宣布維亞濟馬一帶有幾個蘇軍集團軍被圍 | wehrmachtbericht（10 月 8 日公報，《不來梅報》10 月 9 日那期）：「Aus dem Führerhauptquartier , 8. Oktober.」（`wb-1941-10.txt:268`）、「Allein im Raume / von Wjasma sind — wie durch Sondermeldung bekannt¬ / gegeben — mehrere sowjetische Armeen eingeschlossen.」（`wb-1941-10.txt:273–275`） | A（德方宣稱） |
| 被圍的集團軍有幾個，各家算法不同：官方戰史寫六個 | 見第三列（ziemke）。dapam 沒有說幾個。德文維基百科：「sodass insgesamt mehr als fünf Armeen eingekesselt waren」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:62`）；俄文維基百科『Можайско-Малоярославецкая операция』另寫五個（含第 16）：「В Вяземском и Брянском котлах оказались пять советских армий: 16 А, 19 А, 20 А, 24 А и 32 А」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:13`） | C |
| 俄文維基百科寫被圍的是第 19、20、24、32 集團軍與博爾金集群的大部分，連同旁邊幾個小包圍圈共四個集團軍的司令部、37 個師（兩句是分開的：後一句緊接著講別雷—勒熱夫之間與斯帕斯—傑緬斯克—尤赫諾夫之間的小包圍圈，37 個師不只算維亞濟馬那一圈） | 「Они окружили значительные силы 19-й, 20-й, 24-й, 32-й армий и группы Болдина, образовав Вяземский котел.」（`wiki-ru-Вяземская_операция.txt:78`）；「В окружении оказались управления четырех армий, 37 дивизий」（`wiki-ru-Вяземская_операция.txt:79`）。第 16 集團軍的司令部先走了：「Успело отойти управление 16-й армии, передавшее войска 20-й и 19-й армиям」（`wiki-ru-Вяземская_операция.txt:73`） | B |
| 德文維基百科說德軍 7 日上午 10 時 30 分以前進入維亞濟馬，只有它這樣寫 | 「Bis zum 7. Oktober um 10.30 Uhr geriet Wjasma jedoch in die Hand des XXXX. AK (mot.) der Panzergruppe 4」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:61`）；lexikon 只寫『7 日前』，沒有鐘點 | B |

和參考影片的差異：影片 #35 說 10 月 7 日第 10 裝甲師與第 7 裝甲師會師，與來源一致。影片 #36 說被圍的有 37 個步兵師、9 個坦克旅、31 個炮兵團，和俄文維基百科的 37 個師、9 個坦克旅、31 個炮兵團一致（可能同源）；但影片另一處說『5 個集團軍投降』，又說『7 個』，來源不支持『7』。

沒有採用／查不到的：各軍細分（第 46 軍向北轉、第 56 軍上午到達）；第 16 集團軍司令部為什麼不在圈內（誰下令、幾點，查不到）；第 22、30、31 集團軍的六個師被圍在別雷與勒熱夫之間、第 43 集團軍一部在斯帕斯—傑緬斯克與尤赫諾夫之間（「Между городами Белый и Ржев были окружены шесть стрелковых дивизий из состава 22-й, 30-й и 31-й армий」（`wiki-ru-Вяземская_операция.txt:79`），只有一個俄文條目）。

### E12 gzhatsk

日期：10 月 9 日。`certainty`：`reported`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 據俄文維基百科，10 月 9 日黨衛軍『帝國』師的前遣支隊佔領格扎茨克 | wiki-ru-moscow：「9 октября передовой отряд моторизованной дивизии СС «Рейх», состоящий из 10 танков с мотопехотой (по немецким данным) захватил Гжатск」（`wiki-ru-Московская_битва.txt:61`）。另一個條目只寫日期、沒有部隊：「9 октября противнику удалось захватить Гжатск」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:64`）。V3 找不到那句『依德方資料』所指的德方文件 | B |
| 這裡在維亞濟馬以東的莫斯科公路與鐵路上 | 「Были перерезаны Минское шоссе и железные дороги Вязьма-Сызрань и Москва-Смоленск.」（`wiki-ru-Московская_битва.txt:61`）；方位由座標看出（格扎茨克約 55.55°N 35.0°E，維亞濟馬約 34.29°E） | B |
| 德軍圖集畫的 9 日晚上，『帝國』師就在格扎茨克；7 日晚上它還沒到 | okh-atlas（10 月 7、9 日晚） | A |
| 9 日這個日期只有俄文維基百科；圖集只能說明它是在 7 日晚上到 9 日晚上之間到的 | 見第一列；圖集沒有畫 8 日晚上，所以只能說到這個範圍 | B |
| 格扎茨克今天叫加加林 | 「Гагарин (до 1968 года — Гжатск) — город в Смоленской области」（`V3-wiki-ru-Gagarin.txt:93`）（不在 sources.ts） | B |

和參考影片的差異：影片 #47 寫 10 月 9 日、黨衛軍『帝國』師占領格扎茨克，與維基百科相同（可能同源）。蘇軍檔案目錄有兩份提到格扎茨克地區的文件標題（V3-historyrussia-bitva-za-stolitsu-t1-contents.txt，不在 sources.ts）：「Доклад командующему войсками Резервного фронта от 7 октября 1941 г. об обстановке в районе г. Гжатск」（`V3-historyrussia-bitva-za-stolitsu-t1-contents.txt:46`）、「Донесение командующего войсками Западного фронта начальнику Генерального штаба Красной Армии от 11 октября 1941 г. об образовании разрыва」（`V3-historyrussia-bitva-za-stolitsu-t1-contents.txt:68`）；標題看不出誰占了城。

沒有採用／查不到的：『10 輛坦克加摩托化步兵』的數字（維基百科寫『依德方資料』，德方原始文件沒找到）；列柳申科回憶裡第 18、19 坦克旅在格扎茨克打硬仗（回憶轉述，沒有採用）。

### E13 bryansk-pockets

日期：10 月 9 日至 16 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 布良斯克方面軍的三個集團軍被分割在布良斯克的南邊與北邊 | ziemke（OCR）：「Vyazma and were torcing almost the / entire Br^amA Front, three armies, inio / pockets southwest and nonlieast oi / Bryansk. Haider described the perior-」（`ziemke-moscow-to-stalingrad.txt:3944–3947`）（應讀作『forcing almost the entire Bryansk Front, three armies, into pockets southwest and northeast of Bryansk』）。二手：「Брянский фронт рассекли надвое: север — 50 А (под Брянском и Дятьково), юг — 13 А и 3 А (р-н Трубчевск, Суземка, Навля).」（`wiki-ru-Орловско-Брянская_операция.txt:106`） | A（OCR）＋B |
| 德國國防軍 10 月 9 日的公報說，布良斯克一帶也有三個集團軍等著被殲滅 | wehrmachtbericht：「haben nunmehr auch im Raume von / Brjansk drei feindliche Armeen ihre Vernichtung zu erwarten」（`wb-1941-10.txt:341`）（報紙是 10 月 10 日那期，公報日期 OCR 為『S . Oktober』，即 9 日） | A（德方宣稱） |
| 15 日的公報說布良斯克以北的包圍圈已被擊潰，以南的森林還在清剿 | 「Laufe des heutigen Tages wurden auch die in den / Kesseln nördlich Brjansk eingeschlossenen Kräfte / unter schwersten blutigen Verlusten des Gegners / zerschlagen. Die Säuberung des Waldgebietes süd¬ / lich von Brjansk von den dort umzingelten Resten / der geschlagenen feindlichen Armeen ist noch im / Gange .」（`wb-1941-10.txt:518–524`）（15 日公報，《不來梅報》10 月 16 日那期）。16 日的公報重複這段，改寫成『gestrigen Tages』（昨天） | A（德方宣稱） |
| 德軍圖集 13 日與 16 日晚上都畫著兩圈：特魯布切夫斯克一帶的一圈寫第 3、第 13 集團軍，布良斯克以東的一小圈寫第 50 集團軍 | okh-atlas（10 月 13、16 日晚） | A |
| 美國陸軍官方戰史寫道，這裡的戰鬥把德軍第 2 集團軍與第 2 裝甲集群的一部分拖到這個月的第三個星期快結束 | ziemke：「The fighting tied down parts of / Second Army and Second Panzer / Group until late in the third week of」（`ziemke-moscow-to-stalingrad.txt:3955–3957`） | A |
| 許多蘇軍最後走了出去，或是躲進森林 | ziemke（OCR）：「troops eventually either made their / way out to Soviet territory or hid in the / deep woods」（`ziemke-moscow-to-stalingrad.txt:3959–3961`） | A |
| 南圈 10 月 9 日、北圈 12 日合攏，這兩個日期只有德文維基百科 | 「wodurch sich der Ring um die südwestlich um Trubtschewsk stehende sowjetische 3. und 13. Armee schloss」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:51`）；「am 12. Oktober konnte bei Bujanowitschi ein weiterer Kessel um die sowjetische 50. Armee geschlossen werden」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:51`） | B |
| 布良斯克這邊的被俘人數，官方戰史寫約十萬，沒有採用其他數字 | ziemke：「German final count of prisoners from / the Vyazma pocket was 663,000 and / from those near Bryansk about one / hundred thousand」（`ziemke-moscow-to-stalingrad.txt:3949–3952`）。其他數字：「Deutsche Berichte sprechen von allein 108.000 sowjetischen Gefangenen」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:52`）；「войска Брянского фронта потеряли 147 тысяч бойцов и командиров пленными」（`wiki-ru-Орловско-Брянская_операция.txt:149`） | C（採用官方戰史） |

和參考影片的差異：影片 #38 說 10 月 7、8 日兩個包圍圈基本閉合；來源是南圈 9 日、北圈 12 日（只有德文維基百科）。影片 #77 說『10 月下旬仍有零星部隊撤出』與蘇方突圍日期吻合。影片說被圍的是第 13、3、50 集團軍，吻合。

沒有採用／查不到的：突圍日期（德文維基百科寫第 3、13、50 集團軍 12 至 14 日起突圍：「Am 12., 13. und 14. Oktober traten die sowjetischen Armeen zum Ausbruch an.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:52`）；俄文維基百科寫第 13 集團軍 18 日渡過斯瓦帕河、第 3 集團軍 21 日夜出圍）；葉廖緬科負傷日（德文 12 日：「war am 12. Oktober verwundet」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:52`），俄文 13 日：「13 октября генерала Ерёменко тяжело ранило во время налёта немецкой авиации」（`wiki-ru-Орловско-Брянская_операция.txt:108`））；彼得羅夫的死亡日（SA 報告列出 10 日、13 日、14 日、20 日四說，不寫）。

### E14 zhukov

日期：10 月 10 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 10 日，最高統帥部把西方面軍與預備方面軍合併，交給從列寧格勒緊急召回的朱可夫 | ziemke（OCR，『look』應讀作『took』）：「Zhukov, hurriedly recalled from / Leningrad where he had succeeded in / stabilizing the front, look over the com- / bined West and Reserve Fronts on 10」（`ziemke-moscow-to-stalingrad.txt:3965–3968`）。指令標題（只有標題）：「Директива Ставки ВГК № 002844 от 10 октября 1941 г. об объединении Западного и Резервного фронтов」（`V3-historyrussia-dir-002844-1941-10-10.txt:3`）。二手：「оставшиеся войска Резервного фронта были 10 октября переданы в состав Западного фронта, командующим войсками которого в этот день был назначен генерал армии Г. К. Жуков」（`wiki-ru-Московская_битва.txt:184`） | A |
| 他的任務是用維亞濟馬包圍圈裡出來的人、剛徵召的新兵，和從別的地段與西伯利亞趕來的少數老部隊，守住莫扎伊斯克防線 | ziemke（OCR，『sui^vivors』應讀作『survivors』）：「October. His assignment was to man / the Mozhaysk line with sui^vivors from / the Vyazma pocket, recent conscripts, / and a sprinkling of seasoned troops」（`ziemke-moscow-to-stalingrad.txt:3969–3972`）、「rushed ironi oilier sectors and Siberia.」（`ziemke-moscow-to-stalingrad.txt:3982`）（『ironi oilier』應讀作『from other』） | A |
| 日期與任務出自美國陸軍官方戰史 | 見上兩列 | A |
| 最高統帥部第 002844 號指令只讀到檔案目錄上的標題，沒有讀到內文 | 「ЦАМО, ф. 3, оп. 11556, д. 3, л. 75. Копия.」（`V3-historyrussia-dir-002844-1941-10-10.txt:19`）（目錄頁的檔案編號；內文沒取得） | A（編號與日期）；內文查不到 |
| 科涅夫改任副司令的說法只有俄文維基百科 | 「(И. С. Конев оставлен его заместителем)」（`wiki-ru-Московская_битва.txt:184`）；「10 октября комфронта ЗФ стал Георгий Жуков, Иван Конев - его заместителем」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:38`） | B |

和參考影片的差異：影片 #50 沒給日期，只承接 #49（10 月 11 日梅登失守之後），把『解散預備方面軍』排在 11 日之後；來源是 10 月 10 日，早一天。

沒有採用／查不到的：朱可夫被召回的日期（只有英文維基百科寫 10 月 6 日，沒有採用）；西方面軍第 0346 號命令（10 月 13 日把莫斯科預備方面軍併入）只讀到標題；指令內文。

### E15 mozhaisk-line

日期：10 月 10 日至 16 日。`certainty`：`reported`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 據俄文維基百科：波多利斯克兩所軍校的學員 10 月 10 日起在伊林斯科耶擋住沿公路來的德軍 | 「на котором с 10 по 17 октября будет держать героическую оборону сводный отряд Подольских курсантов」（`wiki-ru-Московская_битва.txt:170`）（wiki-ru-moscow，該段是 7 月築防線的敘述）；兩所學校：「отрядов подольских курсантов из пехотного и пулемётно-артиллерийского училищ」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:68`）；沿公路：「По Варшавскому шоссе к столице двигался не встречая особого сопротивления 57-й немецкий моторизованный корпус」（`ML-wiki-ru-Подольские_курсанты.txt:64`） | B |
| 16 日這一段被攻下 | 「16 октября частям 19-й, 20-й танковых и 3-й моторизованной дивизии удалось захватить оборонительные рубежи Ильинского сектора обороны」（`ML-wiki-ru-Подольские_курсанты.txt:151`）（wiki-ru-cadets） | B |
| 原本駐在遠東的步兵第 32 師 12 日晚上在博羅季諾接戰，守到 18 日 | wiki-ru-32sd：「32-я Краснознамённая стрелковая дивизия дислоцировалась на Дальнем Востоке」（`V3-wiki-ru-32SD.txt:26`）；「Вечером 12.10.1941 г. 32-я стрелковая дивизия принимает первый бой на Бородинском поле под Можайском.」（`V3-wiki-ru-32SD.txt:30`）；「Дивизия вела бои на рубеже до 18.10.1941 г.」（`V3-wiki-ru-32SD.txt:33`） | B |
| 博羅夫斯克 14 日失守 | 「14 октября — Боровск и Ржев」（`wiki-ru-Московская_битва.txt:187`）；「взяли Боровск」（`wiki-ru-Московская_битва.txt:328`） | B |
| 德軍圖集畫的 16 日晚上，第 10 裝甲師與『帝國』師還在莫扎伊斯克以西，第 57 摩托化軍最前面的師在博羅夫斯克一帶 | okh-atlas（10 月 16 日晚） | A |
| 這些戰鬥的日期與部隊都只有維基百科的說法，細節多出自紀念性的文字 | 見前面各列；V3 報告說學員的細節來自回憶與紀念文獻 | B |
| 梅登失守，俄文維基百科的兩個條目一個寫 10 日夜、一個寫 12 日，參考影片說 11 日 | 10 日夜：「К исходу 10 октября была оставлена Медынь」（`ML-wiki-ru-Подольские_курсанты.txt:136`）；12 日：「12 октября пали Калуга и Медынь」（`wiki-ru-Московская_битва.txt:187`）；11 日：蘇軍坦克第 17 旅的戰鬥簡述寫 11 日早晨還在攻梅登（轉錄本，沒核對，不在 sources.ts）「11.10.41 в 4.00 командир бригады получил устный приказ командующего 43 Армией」（`report-17-tank-brigade-1941-10.txt:116`）、「наступая на Медынь, был обстрелян артиллерией и пулемётами с восточной окраины Медынь」（`report-17-tank-brigade-1941-10.txt:118`） | C |
| 莫扎伊斯克與小雅羅斯拉韋茨到 10 月 18 日才失守，在這一章的範圍之後 | 「Лишь через пять дней, 18 октября, противнику удалось захватить Малоярославец.」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:68`）；「Только 18 октября противник овладел Можайском.」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:70`） | B |

和參考影片的差異：

- 影片 #59 說 10 月 14 日德軍首度強攻伊林斯基要塞被打退；wiki-ru-cadets 說 16 日才失守，兩者大致相容。影片 #60 說 14 日第 3 摩托化師拿下博羅夫斯克，與 wiki-ru-moscow 一致（「части 57-го моторизованного корпуса вермахта в составе 258-й пехотной и 3-й моторизованной дивизий」（`wiki-ru-Московская_битва.txt:328`））。
- 影片 #49 說 10 月 11 日第 57 裝甲軍占梅登，是三說之一。

沒有採用／查不到的：第 32 師『六天打掉德軍 10,000 人、117 輛坦克』（「В течение шести суток боев на Бородинском поле немецкие войска потеряли 10 тысяч солдат и офицеров」（`V3-wiki-ru-32SD.txt:34`），蘇方統計，資料不寫）；進攻莫扎伊斯克的德軍是第 40 軍（「Против нее и пришёлся удар немецкого 40-го мотокорпуса.」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:70`））還是第 46 軍（「Am 14. Oktober erreichten Panzerspitzen des XXXXVI. Armeekorps (mot.) die Moskauer-Schutzstellung bei Moshaisk」（`wiki-de-Schlacht_um_Moskau.txt:104`）），兩說不符，查不到哪個對，資料不寫。

### E16 kaluga

日期：10 月 12 日至 13 日。`certainty`：`disputed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 德軍第 4 集團軍的部隊進入莫扎伊斯克防線南端的卡盧加 | 「Am 12. Oktober eroberten Einheiten der deutschen 4. Armee Kaluga.」（`wiki-de-Schlacht_um_Moskau.txt:103`）；防線南端：「die sich fast 300 km lang von Kalinin über Wolokolamsk bis nach Kaluga erstreckte」（`wiki-de-Schlacht_um_Moskau.txt:104`） | B |
| 多數來源寫 10 月 12 日，也有寫 13 日的 | 12 日：「12 октября пали Калуга и Медынь」（`wiki-ru-Московская_битва.txt:187`）；「К вечеру 12 октября 1941 года XII армейский корпус вермахта захватил Калугу」（`ML-wiki-ru-Подольские_курсанты.txt:147`）；「12 октября 1941 года в город вступили части XIII армейского корпуса вермахта」（`V3-wiki-ru-Kaluga.txt:77`）。13 日：「немцы 13 октября овладели Калугой」（`wiki-ru-Можайско-Малоярославецкая_операция.txt:67`） | C |
| 德軍圖集畫的 13 日晚上，第 17 與第 260 步兵師各有一部在卡盧加 | okh-atlas（10 月 13 日晚） | A |
| 國防軍 16 日的公報說，卡盧加與加里寧『幾天以來』已在德軍手中 | wehrmachtbericht（16 日公報，《不來梅報》10 月 17 日那期）：「Die wichtigen Städte Kaluga und Kalinin,」（`wb-1941-10.txt:569`）、「seit Tagen in unserer Hand」（`wb-1941-10.txt:569`） | A（德方宣稱） |
| 12 日見於俄文維基百科『莫斯科會戰』『波多利斯克學員』兩個條目與德文維基百科 | 兩個俄文條目：Московская битва、Подольские курсанты（見第二列）；德文：第一列。卡盧加的城市條目也寫 12 日（第二列），沒有列進資料的來源 | B |
| 13 日見於俄文維基百科『莫扎伊斯克—小雅羅斯拉韋茨戰役』 | 見第二列最後一句（wiki-ru-mozhaisk） | B |
| 進城的是第 12 還是第 13 軍，維基百科的條目說法不同 | 第 12 軍：第二列 Подольские курсанты；第 13 軍：第二列 Калуга | C |

和參考影片的差異：影片沒有單獨講卡盧加失守，只在 #51 提第 49 集團軍在卡盧加附近集結（SA 報告：「13 октября 1941 г. 49-я армия вошла в состав Западного фронта и совершила перегруппировку в район Калуги на Можайскую линию обороны」（`SA-wiki-ru-A49.txt:15`））。

沒有採用／查不到的：進城的是哪個師（查不到）；『第 49 集團軍轉向塔魯薩、圖拉』只有二手；資料採 12 日至 13 日。

### E17 vyazma-pocket-ends

日期：10 月 13 日至 14 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 德國國防軍 10 月 13 日的公報說，消滅維亞濟馬被圍部隊的戰鬥『即將結束』 | wehrmachtbericht（13 日公報，《不來梅報》10 月 14 日那期，檔頭『Aus dem Führerhauptquartier , 13. Okt.』）：「Vernichtung der bei Wjasma eingeschlossenen Kräfte / steht vor dem Abschluß」（`wb-1941-10.txt:457–458`） | A（德方宣稱） |
| 14 日的公報宣布這些部隊『已經徹底被殲滅』 | 「Aus dem Führerhauptquartier , 14. Oktober. Das Ober¬ / kommandoder Wehrmacht gibt bekannt: Die im Raum von Wjasma einge¬ / schlossenen Kräfte des Gegners sind nunmehr endgültig vernichtet.」（`wb-bz-1941-10-15-full.txt:99–101`）。15 日的公報再提一次：「Wie durch Sondermeldung bekanntgegeben, sind die im / Raum von Wjasma eingeschlossenenKräfte des Gegners / nunmehr endgültig vernichtet.」（`wb-1941-10.txt:534–536`） | A（德方宣稱） |
| 德軍圖集 13 日晚上的那一張，維亞濟馬一帶已經沒有大的紅圈，只剩幾個幾公里大的紅色小記號，用引線接到一個寫著第 19、20、24、30 集團軍的方框 | okh-atlas（10 月 13 日晚）。主對話在放大圖上看過：方框印在斯帕斯—傑緬斯克西北，寫『19., 20., 24. u. 30. mit: 24 Sch.D., Tle. v. 15 Sch.D., 3 Pz.Div., Tle. v. 7 Pz.Div.』；兩條引線各接到一個紅色小記號，一個在維亞濟馬，一個在它西北約 20 公里。見 [vyazma-front-situation.md](vyazma-front-situation.md) | A |
| 依美國陸軍官方戰史，德方最後統計維亞濟馬包圍圈的俘虜是 663,000 人 | ziemke：「German final count of prisoners from / the Vyazma pocket was 663,000」（`ziemke-moscow-to-stalingrad.txt:3949–3950`） | A |
| 俘虜人數各家不同：同屬美國陸軍的另一本官方戰史寫兩個包圍圈合計 658,000 人 | dapam：「time-consuming (but it yielded another 658,000 prisoners)」（`dapam-20-261a.txt:5467`） | A |
| 參考影片說 67 萬人 | 原本寫成 673,000，查不到依據，已改：影片事件清單 #78 與數字彙整寫的是『67 萬』（畫面確認，35:30–35:34）；673,098 出自俄文維基百科轉引 Bock 10 月 19 日的命令：「захвачено: 673098 пленных, 1277 танков, 4378 артиллерийских орудий」（`wiki-ru-Московская_битва.txt:65`）（原命令未取得）。見回報 | —（待改） |
| 據維基百科，被圍部隊 10 月 10 日至 12 日幾次突圍 | 「10 октября в прорыв пошла 20-я армия генерал-лейтенанта Ершакова」（`wiki-ru-Вяземская_операция.txt:81`）；「11 октября севернее Вязьмы пытались прорваться силы 19-й и 32-й армии и группы генерала Болдина под командованием командарма Лукина.」（`wiki-ru-Вяземская_операция.txt:82`）；德文：「Ab dem 12. Oktober klangen diese Ausbruchsversuche ab」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:62`） | B |
| 最後的部隊到 20 日前後才停止抵抗 | 「bevor die Masse seiner Truppen bis zum 20. Oktober 1941 in deutsche Gefangenschaft ging」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:62`）；「die letzten eingeschlossenen Truppen kapitulierten aber erst sieben Tage später」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:106`） | B |
| 第 19 集團軍司令盧金重傷被俘，也只有俄文維基百科記載（資料不寫日期；14 日只見於盧金的人物條目，沒有列進資料的來源） | 「При выходе из окружения 14 октября 1941 года командарм М. Ф. Лукин был тяжело ранен и без сознания попал в плен.」（`V2-wiki-ru-Лукин.txt:30`）（盧金條目，不在 sources.ts；『Вяземская операция』只寫他被俘、沒有日期：「Оказались в плену тяжелораненый командарм 19 генерал-лейтенант М. Ф. Лукин」（`wiki-ru-Вяземская_операция.txt:100`）） | B |

和參考影片的差異：

- 影片 #76 說 10 月 14 日前後盧金被俘、5 個集團軍投降；盧金 14 日只有俄文維基百科，『5 個』見 E11。
- 影片說『10 月 13 日結束』不是德方宣布：13 日只是『即將結束』，14 日才宣布殲滅，實際投降到 20 日前後（德文維基百科把『13 日』寫成後人的錯誤：「In anderen Darstellungen wurde die Kapitulation des Kessels von Wjasma auf den 13. Oktober datiert.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:106`））。
- 影片的俘虜數與兩本官方戰史的數字都不同，見『結尾的數字』。

沒有採用／查不到的：德方公報的累計俘虜數——14 日的公報說前一天（13 日）已超過 35 萬（OCR 讀作『350 llüü』）：「350 llüü gestiegen」（`wb-1941-10.txt:492`）；14 日宣布殲滅的那則電訊寫『über 500 000』：「auf über 500 000 angewachsen」（`wb-bz-1941-10-15-full.txt:104`）；15 日的公報 OCR 為『56V Ovv』（疑為 56 萬，16 日報社編者寫 560 000）；18 日的公報『64819k』看不出位數，19 日的『837 948』明顯是 OCR 錯誤。這些都不能當最終數字。博戈羅季茨科耶一帶的突圍地點（影片說的，查不到）。

### E18 kalinin

日期：10 月 14 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 14 日，德軍第 3 裝甲集群拿下加里寧（今天的特維爾） | ziemke（OCR）：「The Mozhaysk line, however, began to / crumble on the 14th when Third Pan- / zer Group took Kalinin. On the 17th,」（`ziemke-moscow-to-stalingrad.txt:3983–3985`）。二手：「немецкая 3-я танковая группа повернула на Калинин и 14 октября взяла город」（`wiki-ru-Московская_битва.txt:214`）；「besetzte das XXXXI. Armeekorps (mot.) am 14. Oktober Kalinin」（`wiki-de-Schlacht_um_Moskau.txt:103`）。今天的名稱：「с 1931 по 1990 год — Кали́нин」（`V3-wiki-ru-Tver.txt:3`）（不在 sources.ts） | A（14 日）；B（名稱） |
| 莫斯科到列寧格勒的鐵路就經過這裡 | 「пересечении железнодорожной линии Санкт-Петербург — Москва」（`V3-wiki-ru-Tver.txt:8`）（特維爾條目，不在 sources.ts）。dapam 只寫第 3 裝甲集群的任務，沒有點名加里寧：「The Third Panzer Group was to cut off the main railroad / connecting Moscow with Leningrad」（`dapam-20-261a.txt:5482–5483`） | B |
| 德軍圖集畫的 13 日晚上，第 1 裝甲師的一部已在加里寧西南的城外；16 日晚上，德軍的符號罩住全城 | okh-atlas（10 月 13、16 日晚） | A |
| 美國陸軍官方戰史寫道，莫扎伊斯克防線從這一天開始瓦解 | ziemke（OCR）：「The Mozhaysk line, however, began to / crumble on the 14th when Third Pan- / zer Group took Kalinin. On the 17th,」（`ziemke-moscow-to-stalingrad.txt:3983–3985`） | A |
| 17 日，最高統帥部成立加里寧方面軍，由科涅夫指揮，接手朱可夫的右翼 | ziemke（OCR，『Fmnt』應讀作『Front』）：「zer Group took Kalinin. On the 17th, / the Stavka set up Kalinin Fmnt under / Konev lo take over Zhukov s right Mank」（`ziemke-moscow-to-stalingrad.txt:3985–3987`）。指令標題（沒有內文，不在 sources.ts）：「Директива Ставки ВГК № 003053 от 17 октября 1941 г. о создании Калининского фронта」（`V3-historyrussia-bitva-za-stolitsu-t1-contents.txt:87`） | A |
| 14 日出自美國陸軍官方戰史 | 見第一、第四列 | A |
| 俄文維基百科的『加里寧防禦戰役』條目與一個業餘戰史網站（Lexikon der Wehrmacht）寫 17 日 | 「17 октября 1941 года Калинин был захвачен частями 27-го армейского и 41-го моторизованного корпусов」（`V3-wiki-ru-Tver.txt:131`）；業餘網站 Lexikon：「Kalinin am 17. Oktober besetzt werden konnte」（`GO-lex-Korps-XXXXI.txt:52`）；『加里寧防禦戰役』條目也寫 17 日：「несмотря на упорное сопротивление советских войск, 17 октября взяли город」（`wiki-ru-Калининская_оборонительная_операция.txt:34`） | C |
| 德國國防軍 16 日的公報已經說加里寧『幾天以來』在德軍手中，這裡沒有採用 17 日 | wehrmachtbericht：「Die wichtigen Städte Kaluga und Kalinin,」（`wb-1941-10.txt:569`）、「seit Tagen in unserer Hand」（`wb-1941-10.txt:569`） | A（德方宣稱） |
| 先進城的是哪個師，來源沒有一致的說法 | Lexikon 的第 1 裝甲師師史寫 12 日就奪下伏爾加河橋：「Am 12. Oktober wurde bei Kalinin eine Wolgabrücke im Handstreich genommen」（`GO-lex-PD-1.txt:106–107`）；德文維基百科只寫第 41 摩托化軍（第三列）。V3 報告認為 Lexikon 同一條目寫 11 日到祖布佐夫、隔一天在加里寧奪橋（相距一百多公里）不可信，這是 V3 的推測 | C |

和參考影片的差異：影片 #57 寫 10 月 14 日，一致。影片 #56 說第 41 裝甲軍凌晨奪橋、守橋蘇軍驚慌逃走，來源只有 Lexikon 的『Handstreich』（突襲）一詞。影片 #58 說第 6 步兵軍奪下勒熱夫並最先過伏爾加河，一致：「Am 14. Oktober gelang dem deutschen VI. Armeekorps der 9. Armee mit der Einnahme von Rschew die Überschreitung der Wolga.」（`wiki-de-Schlacht_um_Moskau.txt:103`）。

沒有採用／查不到的：蘇聯情報局 10 月 14 日晚報只提到『加里寧方向』有戰鬥，沒有說失守：「В течение 14 октября наши войска вели бои с противником на всём фронте и особенно ожесточённые на ВЯЗЕМСКОМ, БРЯНСКОМ и КАЛИНИНСКОМ направлениях.」（`sib-1941-10.txt:247`）（VK 轉貼，非原報）；加里寧方面軍『19 日正式成立』的另一說（「Фронт был образован 19 октября 1941 на основании директивы Ставки ВГК от 17 октября 1941」（`wiki-ru-Калининский_фронт.txt:9`））。

### E19 moscow-evacuation

日期：10 月 15 日至 16 日。`certainty`：`confirmed`。

| 句子 | 依據 | 等級 |
| --- | --- | --- |
| 10 月 15 日，國防委員會以『莫扎伊斯克防線一帶情況不利』為由決議 | gko-801：「ДАТА = 15.10.1941」（`gko-1941-10-15-801.txt:8`）；「Ввиду неблагополучного положения в районе Можайской оборонительной линии Государственный Комитет Обороны постановил:」（`gko-1941-10-15-801.txt:24`） | A |
| 外國使團當天撤往古比雪夫 | 「Поручить т. Молотову заявить иностранным миссиям, чтобы они сегодня же эвакуировались в г. Куйбышев」（`gko-1941-10-15-801.txt:26`） | A |
| 最高蘇維埃主席團與政府當天撤離 | 「Сегодня же эвакуировать Президиум Верховного Совета, а также Правительство во главе с заместителем председателя СНК т. Молотовым」（`gko-1941-10-15-801.txt:28`） | A |
| 國防人民委員部的機關去古比雪夫、總參謀部的主力去阿爾扎馬斯 | 「Немедля эвакуироваться органам Наркомата Обороны в г. Куйбышев, а основной группе Генштаба — в Арзамас.」（`gko-1941-10-15-801.txt:30`） | A |
| 史達林『明天或更晚撤離，看情況而定』 | 「т. Сталин эвакуируется завтра или позднее, смотря по обстановке」（`gko-1941-10-15-801.txt:28`）（決議寫的是計畫） | A |
| 敵軍若出現在莫斯科城門前，就炸毀來不及撤走的工廠、倉庫與機關，以及地鐵的全部電氣設備 | 「В случае появления войск противника у ворот Москвы поручить НКВД — т. Берия и т. Щербакову произвести взрыв предприятий, складов и учреждений, которые нельзя будет эвакуировать, а также все электрооборудование метро (исключая водопровод и канализацию).」（`gko-1941-10-15-801.txt:32`） | A |
| 美國陸軍官方戰史寫道，加里寧失守在莫斯科引發恐慌與搶劫 | ziemke（OCR，『loodng』應讀作『looting』）：「third weeks of October 1941. Loss of / Kalinin, on the 14th, set off panic and / loodng in Moscow and gave rise to / symptoms of disintegraUon among the」（`ziemke-moscow-to-stalingrad.txt:4015–4018`） | A |
| 10 月 19 日，國防委員會宣布莫斯科自 20 日起戒嚴 | gko-813：「ДАТА = 19.10.1941」（`gko-1941-10-19-813.txt:8`）；「Ввести с 20 октября 1941 г. в городе Москве и прилегающих к городу районах осадное положение.」（`gko-1941-10-19-813.txt:28`） | A |
| 兩道決議讀的是原文 | 兩個檔案都是維基文庫的轉錄，檔尾註明檔案出處：「РЦХИДНИ. Ф. 644. Оп. 2. Ед. хр. 23 Л. 20.」（`gko-1941-10-15-801.txt:38`）。不是影本，是轉錄文字 | A（轉錄） |
| 恐慌的細節只有維基百科的說法，這裡沒有採用（例如 16 日早上地鐵沒有開；2026-11-30 從資料的說明裡拿掉這個例子，因為條目不在來源表） | 「Утром 16 октября Московское метро не открылось」（`V3-wiki-ru-Panic.txt:10`）（不在 sources.ts）；「16 октября на несколько дней город охватила паника.」（`wiki-ru-Московская_битва.txt:197`） | B |
| 官方戰史只有一句 | 見上面 ziemke 那列：只有『Loss of Kalinin, on the 14th, set off panic and looting』一句 | A |
| 戒嚴已在這一章的範圍之後 | 決議簽發在 10 月 19 日、起算在 20 日，晚於這一章的終點 10 月 16 日 | —（範圍說明） |

和參考影片的差異：影片沒有講 10 月 15 日之後的事，也沒有講莫斯科的疏散與恐慌（影片事件清單的說明）。

沒有採用／查不到的：恐慌的歸因——ziemke 歸因於加里寧失守，俄文維基百科歸因於莫扎伊斯克防線被突破（「Главным фактором для проявления панических настроений стал прорыв Можайской линии обороны」（`wiki-ru-Московская_битва.txt:197`）），兩者不同，資料用官方戰史；蘇聯情報局 10 月 15 日晚報首次承認西方向惡化（「В течение ночи с 14 на 15 октября положение на Западном направлении фронта ухудшилось.」（`sib-1941-10.txt:262`），VK 轉貼，沒有採用）；斯大林留在莫斯科（只有二手）。

## 結尾的數字

資料裡用到、或影片與來源有差異的數字，各說並列。『採用』欄是 `events.ts` 實際寫的。

### 兵力

| 項目 | 各說 | 採用 |
| --- | --- | --- |
| 德軍中央集團軍群 | ziemke（OCR）：「had tnoie men, 1,929,000 but those / included a lacge auxiliary contingent, / rhe armv groups combat effective / strengtli of seventy-eight divisions」（`ziemke-moscow-to-stalingrad.txt:3907–3910`），1,929,000 人含大量輔助人員，戰鬥有效戰力 78 個師。德文維基百科寫 14 個裝甲師、9 個摩托化步兵師、56 個步兵師（合計 79）：「Insgesamt verfügten die Deutschen über 14 Panzerdivisionen, 9 motorisierte Infanteriedivisionen und 56 Infanteriedivisionen」（`wiki-de-Schlacht_um_Moskau.txt:62`）。俄文維基百科寫約 180 萬人：「достигала 1 800 тыс. человек」（`wiki-ru-Московская_битва.txt:28`）。影片：76 個師、192 萬人（46 個步兵、15 個裝甲、8 個摩托化、6 個警備；分項加起來是 75，不是 76；76 與分項在 GO 報告都找不到出處） | 1,929,000 人、78 個師（官方戰史） |
| 蘇軍三個方面軍 | ziemke（OCR）：「rebuild the defense. The thiee fronts / had a combined total of at least / L250,()00 men.'^ Army Group Center」（`ziemke-moscow-to-stalingrad.txt:3904–3906`），『L250,()00』讀作 1,250,000；影片 125 萬（84 個步兵師等，16 個集團軍） | 至少 125 萬人 |
| 西方面軍單獨 | 俄文維基百科：「Итого: 320 тысяч человек, 2253 орудия, 733 миномёта и 272 самолёта. Танков у фронта было 475」（`wiki-ru-Вяземская_операция.txt:46`）（32 萬人、475 輛坦克）；影片 479 輛 | 沒有用 |
| 布良斯克方面軍 | 俄文維基百科：「Всего во фронте насчитывалось 223 тыс. человек, 1529 орудий и миномётов, 257 танков, 166 самолётов.」（`wiki-ru-Орловско-Брянская_операция.txt:44`） | 沒有用 |
| 德軍坦克 | 德文維基百科：Reinhardt 算 1,220 輛，蘇方史學說 1,700 輛：「Der Historiker Klaus Reinhardt ermittelte für den tatsächlichen Bestand die Zahl von 1220 Panzern.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:24`）。影片：15 個裝甲師共約 1,220 輛。1,220 輛是德文維基百科轉引一位歷史學者，不是官方戰史 | 沒有用 |
| 德軍損失 | 德文維基百科：「Die Heeresgruppe Mitte hatte in der Zeit vom Beginn der Operationen bis zum 17. Oktober 47.430 Soldaten und 1.791 Offiziere verloren.」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:79`）；影片同。沒有原始出處 | 沒有用 |

### 德軍裝甲師數

來源算出 14 個，影片說 15 個。DA Pam 把三個裝甲集群的『計畫編成』分開寫：

- 第 2 裝甲集群 5 個：「Second Panzer Group, composed of the 3d, 4th, 9th, 17th, and 18th Panzer」（`dapam-20-261a.txt:5265–5266`）
- 第 4 裝甲集群 6 個：「of the 10th Panzer Division, in the Roslavl area, the 2d and 5th Panzer」（`dapam-20-261a.txt:5248`）、「and the 19th and 20th Panzer Divisions, to be transferred from Army」（`dapam-20-261a.txt:5251`）（10、2、5、11、19、20）
- 第 3 裝甲集群 3 個：「This force was to be composed of the 7th Panzer」（`dapam-20-261a.txt:5256`）、「Division, in the Velizh area, and the 1st and 6th Panzer Divisions,」（`dapam-20-261a.txt:5257`）

合計 5＋6＋3＝14 個（GO 報告第 4.1 節；這是 9 月下旬的計畫編成，不保證 10 月 2 日當天完全如此，第 19 裝甲師當時在預備）。德文維基百科也寫 14 個（見上表）。影片『第 4 裝甲集群有 7 個裝甲師』與來源的 6 個不同；7 可能是把黨衛軍『帝國』師算進去，那是 GO 報告的推測，不是來源。這些數字沒有寫進 `events.ts`。

### 俘虜數

| 說法 | 數字 | 出處 |
| --- | --- | --- |
| 官方戰史（維亞濟馬） | 663,000 | ziemke，見 E17 |
| 官方戰史（布良斯克） | 約十萬 | ziemke，見 E13 |
| 另一本官方戰史（兩個包圍圈合計） | 658,000 | dapam，見 E17。比 ziemke 的維亞濟馬一圈還少，兩本官方戰史自己矛盾 |
| 影片 | 67 萬（德方資料，兩場戰役合計） | 影片事件清單 #78；不是 673,000 |
| 俄文維基百科轉引 Bock 10 月 19 日令 | 673,098 | wiki-ru-moscow（E17 引文），原命令未取得 |
| 德文維基百科 | 663,000（說是 Wehrmachtbericht 的數字） | 「sowie die Gefangennahme von 663.000 Rotarmisten meldete」（`wiki-de-Doppelschlacht_Wjasma_Brjansk.txt:94`） |
| 德方公報累計（OCR） | 14 日的公報稱 13 日已逾 35 萬；14 日的電訊：50 萬以上；15 日：56 萬（OCR）；18 日：看不出；19 日：OCR 錯誤 | wb-1941-10.txt；公報另寫：「das Ergebnis von 560 000 Gefangenen, 888 Panzer¬ / kampfwagen und über 4000 Geschützen als Beute」（`wb-bz-1941-10-16-full.txt:269–270`） |

資料裡用的是：維亞濟馬 663,000（ziemke）、布良斯克約十萬（ziemke）、658,000（dapam）；certaintyNote 原本寫『影片 673,000』，已改成『影片 67 萬』。

### 被圍集團軍數

| 說法 | 數字 | 出處 |
| --- | --- | --- |
| 官方戰史 | 六個（沒說是哪六個） | ziemke，見 E11 |
| 俄文維基百科 | 維亞濟馬一圈是第 19、20、24、32 集團軍與博爾金集群的大部分；連同旁邊的小包圍圈共四個司令部、37 個師；另一條目五個（含 16 集團軍） | E11 |
| 德文維基百科 | 『mehr als fünf Armeen』 | E11 |
| 德方公報 | 兩個包圍圈合計八個集團軍：「die sowjetische Heeresgruppe des Marschalls Timoschenko」（`wb-1941-10.txt:627`）、「sechs^Panzerbrigaden vernichtet」（`wb-1941-10.txt:629`）（『in Stärke von acht Armeen』在前一行，OCR 斷行） | wb-1941-10.txt（18 日公報） |
| 影片 | 5 個（又說 7 個） | #28、#36 |

V2 報告的歸納（不是來源說法）：官方戰史算『被切斷的集團軍編號』、俄文維基百科算『司令部落入圈內的集團軍』、德方公報算兩圈合計；不要把『4』『5』『6』當矛盾。資料寫官方戰史的『六個』與俄文維基百科的『四個司令部』並列。

## 沒有取得的來源

下面是各報告寫的查不到與被擋；『查不到』只表示這輪在本機與抓得到的網站裡沒有找到，不表示不存在。

- 最高統帥部指令：
  - 10 月 5 日（或 6 日）准許西方面軍後撤的指令（編號與原文）：維基文庫、azbyka.ru 的《1941 年》文件集、samsv.narod.ru 都沒有。
  - 第 002844 號（10 月 10 日合併方面軍）：只有 ЭБИД 目錄的標題與檔案編號，沒有內文。
  - 第 003053 號（10 月 17 日成立加里寧方面軍）：只有標題。第 003037 號（10 月 16 日）、第 003091 號（10 月 19 日）、西方面軍第 0346 號命令同樣只有標題。
  - 9 月 27 日第 002373 號（轉入堅守）：目錄提到，沒有內文；10 月 9 日第 002815 號、10 日第 002822 號：只在搜尋摘要見過編號，沒有讀到原頁，編號不確定。
- 希特勒第 35 號指令（Weisung Nr. 35，9 月 6 日）全文：本機 DA Pam 與 Ziemke 內零命中；網上全文線索在 oocities.org（下載被工具權限分類器拒絕，沒有繞過）與 bigboardgaming.com（回 406）；Hubatsch、Trevor-Roper 是版權書，不抓。
- 哈爾德 10 月日記：本機 `halder.txt` 只有第六卷（到 7 月 31 日），沒有第七卷正文；archive.org 只有同一個項目；CGSC contentdm 被 Cloudflare 驗證擋下，沒有繞過；HathiTrust 輸出為空，不確定是被擋還是沒有。
- 中央集團軍群戰爭日誌：9 日的紀錄、19 日的紀錄只有維基百科轉引（E9），原檔沒取得；Bock 10 月 19 日部隊命令原文沒取得（E17）。
- 蘇聯情報局：本機只有 VK 社群的重貼（`sib-1941-10.txt`），沒有《真理報》等原報；維基文庫沒有 10 月的戰報。
- 德國國防軍公報的官方彙編與各特別公報的單獨原文：只有《不來梅報》轉載與報上引述；OCR 在數字上常錯。德國聯邦檔案館與 1943 年美軍德軍戰鬥序列沒有試。
- 蘇軍作戰文件：各集團軍司令部的位置紀錄（SA 報告第一節：蘇方到達紀錄全無）；mil.ru 連線被拒（ECONNREFUSED）、encyclopedia.mil.ru 連線失敗；pamyat-naroda 沒有試成功。
- 回憶錄：古德里安《Panzer Leader》、列柳申科、卡圖科夫、朱可夫的回憶錄只有維基百科轉述，沒有原書。
- 德軍編制：軍—師編成沒有任何 A 級來源，全靠 Lexikon 與維基百科（GO 報告第 0 節）；『第 2、第 5 裝甲師經義大利調來』查不到出處（Lexikon 兩個師的頁面都寫別的路線）。
- 英文維基百科『Battle of Vyazma』是 1812 年那場；1941 年條目兩次抓取沒成功。
- 被機器人驗證擋下而沒有繞過的網站：CGSC contentdm（Cloudflare 驗證）、samsv.narod.ru 的目錄頁（403，未窮舉猜檔號）。

## 查證中改掉的幾處

這份文件是在 `events.ts` 寫好之後，由一位助手拿著資料逐句回頭找依據寫成的。他找到下面幾處對不上，主對話看過原文後改了資料（2026-11-30）：

| 事件 | 原本寫的 | 問題 | 改成 |
| --- | --- | --- | --- |
| E17 | 參考影片說 673,000 人 | 影片事件清單寫的是 67 萬；673,098 是俄文維基百科轉引的數字，沒有用 | 參考影片說 67 萬人 |
| E17 | 盧金 14 日負傷被俘 | 14 日只見於盧金的人物條目，不在來源清單；『維亞濟馬戰役』條目只寫他重傷被俘 | 不寫日期 |
| E10 | 據俄文維基百科，卡圖科夫的旅用伏擊打第 4 裝甲師 | 俄文條目沒有點名被伏擊的是第 4 裝甲師，那是德文維基百科寫的 | 兩個條目各寫了什麼分開說；來源加上德文維基百科 |
| E10 | 俄文維基百科另有 11 日失守之說 | 出處是姆岑斯克的城市條目，不在來源清單 | 來源清單加上這個條目（wiki-ru-mtsensk），說明裡寫明是哪個條目 |
| E6 | 炸橋與朱可夫的回憶出自同一個條目 | 是兩個條目 | 分別寫出條目名；來源加上『波多利斯克學員』條目 |
| E15 | 梅登失守有 10 日夜、11 日、12 日三說 | 11 日的出處是一份沒核對的轉錄本與影片，不在來源清單 | 只寫兩個條目的 10 日夜與 12 日，另說影片寫 11 日 |
| E16 | 12 日見於三個俄文條目 | 第三個是卡盧加的城市條目，不在來源清單 | 改成兩個條目；來源加上『波多利斯克學員』條目 |
| E18 | 幾個俄文條目與一個業餘網站寫 17 日 | 寫 17 日的條目都不在這個事件的來源裡 | 寫明是『加里寧防禦戰役』條目與 Lexikon der Wehrmacht，兩者都加進來源 |

沒有改的一處：E4 寫『10 月 10 日的公報』、E13 寫『10 月 9 日的公報』。報紙的 OCR 把這兩則的日期印成『16 . Oktober』與『S . Oktober』；
它們分別登在《不來梅報》10 月 11 日與 10 日那一期（`wb-1941-10.txt:343`、`:330` 的期別標記），夾在 8 日與 11 日的公報之間，而這份報紙都是隔天登前一天的公報，所以定為 10 日與 9 日。

<!-- prettier-ignore-end -->

## 獨立驗證

兩輪，都是沒有前文的查核者（2026-11-30）。另有一位查核者逐句對過導覽旁白，結果在 [vyazma-story.md](vyazma-story.md) 的「獨立驗證後改的」。

**第一輪**（`events.ts` 對這份文件）

| 查了什麼 | 結果 |
| --- | --- |
| 19 個事件的代號、順序、日期、可信度與各節一致 | 通過 |
| 標成 `confirmed` 的事件至少有一個一手或官方戰史的來源 | 通過 |
| 事件地點與同名城市的座標相差 1 公里以內 | 通過 |
| 每個來源至少被一處引用 | 通過 |
| 摘要與說明裡的每個事實都在該節的表裡有一列，而且沒有說得比表更肯定 | **不通過**：E2、E4、E5、E7、E11 有句子說得比來源多，或沒有寫是哪個來源說的 |
| 各節引用的來源都列在事件的 `sourceIds` | **不通過**：缺了幾個 |

改了什麼：E2（兵力那一句照官方戰史的原話寫出「其中有大批輔助人員」）、E4（近衛步兵第 1 軍集結的日期寫明出自 10 月 2 日的指令）、
E5（3 至 5 日歸給俄文維基百科，德文維基百科寫 3、4 兩日）、E7（科涅夫 4 日請求與統帥部 5 日下午決定歸給德文維基百科，5 日批准與 6 日下令歸給俄文維基百科）、
E11（會合的兩個師補上「據俄文維基百科」）、E8 與 E19（拿掉靠沒有登記的來源的句子）、E9、E10、E15（照原文改字）；缺的 `sourceIds` 補上。先改這份文件，再改資料。

**第二輪**（改完之後重驗）

| 查了什麼 | 結果 |
| --- | --- |
| 19 個事件的日期、摘要與說明逐句對各節 | 通過；有 6 句措辭與表不同，查核者判斷是同義 |
| 每個事件的 `sourceIds` 都在來源表裡 | 通過 |
| 來源表的「用在」欄 | **不通過**：少列 6 處（第一輪補了 `sourceIds`，這一欄沒有跟著改） |

改了什麼：「用在」欄改成用程式從 `events.ts` 產生，補上那 6 處。

引文：這份文件裡引的拉丁字母原文 209 段，用 `tools/research/check_quotes.py` 在本機全文裡逐段比對，沒有找不到的；西里爾字母的引文 135 段，另用一支小程式比對，也沒有找不到的。
比對只確認句子在原文裡，不確認日期與主詞；標成 A 級的每一列，我另外打開原文讀過上下文。

沒有驗的：維基百科條目本身說得對不對。只有維基百科支持的句子都標成 B 級，並在資料裡寫明出處。
