# 法國戰役：部隊位置

**狀態：16 支部隊、100 筆位置已寫入資料（2026-11-28）。這份文件是部隊資料的依據；要改 `src/app/data/scenarios/france-1940/` 裡各部隊檔的位置，先改這裡的表。**

對應明斯克一章的 [minsk-unit-positions.md](minsk-unit-positions.md) 與 [minsk-unit-positions-daily.md](minsk-unit-positions-daily.md)。
兩章最大的差別在來源，所以做法也不同，先說明差別。

## 和明斯克一章的差別

明斯克一章有一份逐日的德軍圖集，每個摩托化軍每天晚上都讀得到一個位置。法國戰役對應的圖集
（陸軍總參謀部《Der Feldzug in Frankreich: vom 10. Mai bis 25. Juni 1940》）只在館藏目錄上查得到，
沒有找到可以取得的掃描檔：維基共享資源沒有，美國國會圖書館的網站擋自動程式，法國國防部數位圖書館連不上。

所以這一章的位置來自：

- **文字來源**：哈爾德日記（陸軍總部每天收到的報告）、英國官方戰史（Ellis，大量引用德軍各軍的戰爭日誌）、
  荷蘭的作戰記述（Doorman）、比利時官方報告。這些全文都抓到工作暫存區，引文附「檔案:行號」。
- **態勢圖**：美國陸軍軍官學校戰史系的三張戰役圖（5/10–16、5/16–21、5/21–6/4），
  與英國官方戰史的附圖（5/24 德軍總部態勢圖的翻印，以及 5/26 至 6/1 各晚的態勢圖）。

結果是：**只有來源寫到的晚上才有位置**。這一章每支部隊平均 6 筆，明斯克一章的摩托化軍是每晚一筆。

## 寫進資料時的規則

| 規則 | 說明 |
| --- | --- |
| 沒有記載的晚上 | 畫在前後兩筆之間的直線上，按天數比例，棋子外圈畫成虛線，面板寫明「兩個已知位置之間的推算」。資料裡是 `interpolatesGaps: true`。 |
| 第一筆之前、最後一筆之後 | 不顯示。所以荷蘭軍在 5 月 14 日之後、比利時軍在 5 月 27 日之後、德軍摩托化軍在 5 月 29 日之後從圖上消失。 |
| 德軍摩托化軍 | 標記放在當晚有記載的最前面的師。來源只給大概範圍（「在阿拉斯附近」「面對運河線」）或給的不是先頭位置時，標為約略位置並寫原因。 |
| 德軍集團軍、法軍集團軍 | 來源沒有逐日記司令部。標記放在態勢圖印番號的地方，一律約略位置。 |
| 英國遠征軍 | 放在總司令戈特的指揮所，英國官方戰史逐次記了搬遷。6 月 1、2 日放在敦克爾克（約略）。 |
| 比利時軍、荷蘭軍 | 放在來源說的主防線的中央，一律約略位置。 |
| 核對程度 | 「親自看過」：我在本機全文裡讀過那句話的上下文，或自己看過那張圖。「助手讀出」：助手讀圖或轉述，我沒有自己看。資料裡分別是 `confirmed` 與 `reported`。 |

沒有放上地圖的部隊：

- **德軍第 14 摩托化軍**：5 月 22 日以前完全沒有記載，之後的幾筆裡，轄下各師的隸屬只見於維基百科，5 月 31 日起又有兩個可能不同的「第 14 軍」。資料太少，不放。
- 德軍第 2、第 9 集團軍，法軍第 6、第 10 集團軍與馬其諾防線上的各集團軍：影片幾乎沒提，也沒有逐日資料。
- 法第 7 集團軍 5 月 16 日以後、法第 9 集團軍 5 月 16 日以後：前者調往南邊重編，後者瓦解，之後不再畫。

## 查證中改掉的幾處

- **德軍 5 月 24 日的集團軍位置**：助手把英國官方戰史翻印的德軍總部態勢圖上第 18 集團軍的司令部旗號讀成在布魯日以北。
  我看了原圖，那個旗號在圖的東北角，離布魯日很遠；圖上的底圖地名在這個解析度下讀不出來，我沒有辦法自己定位，所以這張圖上的集團軍位置全部沒有用。
- **法第 9 集團軍 5 月 16 日**：助手內插的位置落在當晚德軍戰線的後方。我重看了圖，番號印在戰線的西側，改成我自己讀的位置。
- **比利時軍 5 月 16 日、18 日**：防線中央落在美國陸軍軍官學校圖上當晚的戰線以東。16 日那筆拿掉；18 日改成 20 日、放在根特橋頭堡。
- 這幾處都是資料測試抓到的：測試檢查每一筆盟軍位置不在當晚的德軍戰線後方。

## 獨立驗證（2026-11-28）

資料寫好後，由一位沒有前文的驗證者逐筆核對：100 筆的座標都查過那個地名的真實位置（有名字的地方全部相差 2 公里以內）；
標成「親自看過」的 62 筆文字來源，他打開了約 52 筆的原文行號；對照表與資料檔用程式逐筆比過，100 筆完全相同。他指出的問題與處理：

| 驗證者指出的 | 處理 |
| --- | --- |
| 德軍第 4 集團軍 5 月 10 日：說明寫「蒙紹與聖維特之間」，座標卻離那條連線 20 公里 | 我重看了圖：番號印在聖維特以西。座標與說明都照圖改，並改標為親自看過 |
| 第 16 軍 5 月 12 日阿尼：哈爾德那一條寫的是第 6 集團軍，沒有點名第 16 軍，卻標成確定位置 | 改標為約略位置，寫明原因 |
| 第 19 軍 5 月 25 日：來源只說面對運河線，沒有點名格拉沃利訥 | 改標為約略位置，寫明標記沿用前一晚 |
| 法第 9 集團軍 5 月 13 日：英國官方戰史寫的是「到 12 日夜裡」；「守那慕爾以南」出自哈爾德，是德方的推測 | 說明照兩個來源分開寫，來源補上哈爾德日記 |
| 英國遠征軍 5 月 30 日：讀自態勢圖，卻沒有標約略 | 不改。那張圖在總司令部的符號旁印了地名拉帕訥，和文字來源記的 28 日位置相同 |
| 法第 7 集團軍 5 月 10 日到 11 日一天移動 177 公里 | 不改。10 日是圖上番號的位置，11 日是摩托化先頭到達的位置，說明裡已寫明；這個集團軍確實在這兩天從法國北部趕到荷蘭南部 |

驗證者沒辦法驗的：讀自態勢圖的約 38 筆，他手上沒有圖檔，只確認了座標對得上說明裡寫的地名。

## 寫進資料的位置

下表由資料檔直接列出（2026-11-28），和資料逐筆相同。「晚上」是 1940 年的日期。

**第 19 摩托化軍（古德里安）**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 5.718 | 50.003 | 哈爾德日記：上午約 11 時，古德里安與先頭部隊在巴斯托涅附近。 | 親自看過 | halder | 來源記的是當天上午先頭的位置，不是晚上。 |
| 5/12 | 4.94 | 49.702 | 哈爾德日記 13 日清晨的記載：克萊斯特集群聚集在色當附近，準備 16 時進攻。 | 親自看過 | halder | 來源說的是整個克萊斯特集群，沒有單指這個軍，也沒有寫是哪個師。 |
| 5/13 | 4.94 | 49.702 | 在色當渡過默茲河。軍的戰爭日誌記當晚渡河點遭盟軍反覆空襲；比利時官方報告記下午 5 時拿下色當。 | 親自看過 | ellis、belgium-account、halder | — |
| 5/14 | 4.874 | 49.696 | 軍戰爭日誌晚上 8 時的摘要：棟什里的軍橋因砲火與轟炸還沒有架好。 | 親自看過 | ellis | 這是架橋的地點，不是最前面的部隊所在；當晚先頭到了哪裡，來源沒有寫。 |
| 5/18 | 2.936 | 49.932 | 第 1 裝甲師的先頭傍晚到達北運河，占領佩羅訥。 | 親自看過 | ellis | — |
| 5/20 | 1.835 | 50.105 | 第 2 裝甲師直取阿布維爾，當晚占領。 | 親自看過 | ellis | — |
| 5/22 | 1.614 | 50.725 | 第 2 裝甲師中午出發，當天攻進布洛涅市區。 | 親自看過 | ellis | — |
| 5/23 | 1.856 | 50.948 | 倫德施泰特當晚的處境：第 2、第 10 裝甲師在布洛涅與加來，第 1 裝甲師面對格拉沃利訥。標記放在加來。 | 親自看過 | ellis | — |
| 5/24 | 2.128 | 50.987 | 第 1 裝甲師在格拉沃利訥想奪橋，被英軍擋住。 | 親自看過 | ellis | — |
| 5/25 | 2.128 | 50.987 | 第 1 裝甲師的先頭面對運河線；第 2 裝甲師還在布洛涅，第 10 裝甲師在攻加來。 | 親自看過 | ellis | 來源只說面對運河線，沒有點名地點；標記沿用前一晚的格拉沃利訥。 |
| 5/28 | 2.469 | 50.881 | 軍戰爭日誌 14 時 30 分記對沃爾穆的進攻。 | 親自看過 | ellis | 日誌記的是這次進攻，地點依英國官方戰史同一頁的上下文。 |
| 5/29 | 1.835 | 50.669 | 讀自英國官方戰史 5 月 29 日晚的態勢圖：第 2 裝甲師的番號在代夫勒附近，三個裝甲師都已撤出前線。 | 助手讀出 | ellis | 圖上只有番號，沒有地名，位置是讀圖者估計的。 |

**第 41 摩托化軍（萊因哈特）**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 6.209 | 49.935 | 讀自美國陸軍軍官學校的戰役圖：這個軍的箭頭從菲安登一帶進入盧森堡北部。 | 助手讀出 | usma-atlas | 只表示越過邊界的大概位置；當晚到了哪裡沒有文字記載。 |
| 5/13 | 4.73 | 49.885 | 哈爾德日記：第 41 軍已在蒙泰梅附近渡過默茲河。 | 親自看過 | halder | — |
| 5/15 | 4.017 | 49.695 | 英國官方戰史：16 日清晨前，第 6 裝甲師已到利亞爾與蒙科爾內。 | 親自看過 | ellis | — |
| 5/19 | 3.235 | 50.176 | 第 8、第 6 裝甲師的先頭渡過北運河，在康布雷以西的兩處建立橋頭堡。 | 親自看過 | ellis | 兩處橋頭堡在康布雷以西約 10 公里，標記放在康布雷。 |
| 5/20 | 1.763 | 50.464 | 第 8 裝甲師入夜前到達埃丹，先頭到了蒙特勒伊；第 6 裝甲師到杜朗。 | 親自看過 | ellis | — |
| 5/21 | 2.334 | 50.381 | 當天的戰鬥結束後，多數部隊在聖波勒的公路上重新集結，準備 22 日北進。 | 親自看過 | ellis | 來源說的是「聖波勒公路」，標記放在聖波勒。 |
| 5/22 | 1.87 | 50.867 | 第 6 裝甲師的先頭當夜在吉訥一帶。 | 親自看過 | ellis | — |
| 5/23 | 2.399 | 50.639 | 倫德施泰特當晚的處境：第 6、第 8 裝甲師面對艾爾。 | 親自看過 | ellis | — |
| 5/25 | 2.261 | 50.748 | 第 6、第 8 裝甲師的先頭面對運河線。 | 親自看過 | ellis | 來源只說面對運河線，標記放在運河線中段的聖奧梅爾。 |
| 5/27 | 2.537 | 50.724 | 第 8 裝甲師與第 6 裝甲師一部，當天進攻阿茲布魯克一帶的英軍第 44 師。 | 親自看過 | ellis | 來源寫的是交戰的對手，地點依英國官方戰史當晚的態勢圖。 |
| 5/28 | 2.485 | 50.801 | 讀自英國官方戰史 5 月 28 日晚的態勢圖：第 6 裝甲師的番號在卡塞勒旁。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |
| 5/29 | 2.582 | 50.81 | 讀自英國官方戰史 5 月 29 日晚的態勢圖：第 6 裝甲師的番號在斯滕福德一帶。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |

**第 15 摩托化軍（霍特）**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 6.127 | 50.281 | 讀自美國陸軍軍官學校的戰役圖：霍特的箭頭從聖維特以北進入比利時。 | 助手讀出 | usma-atlas | 只表示越過邊界的大概位置；當晚到了哪裡沒有文字記載。 |
| 5/12 | 4.912 | 50.258 | 哈爾德日記：第 7 裝甲師到達迪南。 | 親自看過 | halder | — |
| 5/13 | 4.881 | 50.328 | 哈爾德日記：第 15 軍已在伊瓦爾與日韋附近的默茲河西岸站穩。標記放在伊瓦爾。 | 親自看過 | halder | — |
| 5/19 | 3.235 | 50.176 | 第 7 裝甲師包圍康布雷。 | 親自看過 | ellis | — |
| 5/20 | 2.783 | 50.283 | 第 7 裝甲師整天進攻阿拉斯，沒有攻進去。 | 親自看過 | ellis | — |
| 5/21 | 2.726 | 50.281 | 阿拉斯反擊當晚，第 7 裝甲師的戰車在丹維爾以南過夜。 | 親自看過 | ellis | — |
| 5/23 | 2.783 | 50.283 | 第 5、第 7 裝甲師渡過斯卡爾普河；倫德施泰特當晚的處境：第 3、4、5、7 裝甲師在阿拉斯附近。 | 親自看過 | ellis | 來源只說在阿拉斯附近。 |
| 5/26 | 2.64 | 50.53 | 讀自英國官方戰史 5 月 26 日晚的態勢圖：第 7 裝甲師的番號在拉巴塞與貝蒂訥之間的運河線。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |
| 5/27 | 2.771 | 50.628 | 第 7 裝甲師當天參加對英軍第 2 師的進攻；當晚的態勢圖把它畫在拉旺蒂一帶。 | 親自看過 | ellis | 文字只寫交戰的對手，地點讀自態勢圖。 |
| 5/28 | 2.882 | 50.686 | 讀自英國官方戰史 5 月 28 日晚的態勢圖：第 7 裝甲師的番號在阿爾芒蒂耶爾一帶。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |
| 5/29 | 3.078 | 50.652 | 讀自英國官方戰史 5 月 29 日晚的態勢圖：第 5 裝甲師的番號在里爾西側。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |

**第 16 摩托化軍（赫普納）**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 5.677 | 50.853 | 荷蘭的作戰記述：馬斯垂克的橋被炸，德軍的裝甲師要到 10 日夜裡架好浮橋才過河。 | 親自看過 | doorman | 來源沒有寫這個師的番號；把它當作這個軍的師，是依第 16 軍日誌 11 日在同一地點的記載推斷的。 |
| 5/11 | 5.677 | 50.853 | 第 16 軍戰爭日誌：馬斯垂克的橋與第 4 裝甲師的行軍縱隊分別遭盟軍轟炸，耽擱不少時間。 | 親自看過 | ellis | — |
| 5/12 | 5.079 | 50.671 | 哈爾德日記：賴歇瑙的第 6 集團軍在阿尼附近與法軍戰車交火，打算次日攻向讓布盧。 | 親自看過 | halder | 來源寫的是第 6 集團軍，沒有點名這個軍；這個方向是第 16 軍的第 3、第 4 裝甲師，依哈爾德次日的日記。 |
| 5/19 | 4.45 | 50.42 | 哈爾德日記：讓第 16 軍渡過桑布爾河時出了些困難。 | 親自看過 | halder | 來源只提到桑布爾河，沒有寫地點；這個軍 17 日奉命轉往沙勒羅瓦以西，標記放在沙勒羅瓦。 |
| 5/23 | 2.783 | 50.283 | 倫德施泰特當晚的處境：第 3、4、5、7 裝甲師在阿拉斯附近。 | 親自看過 | ellis | 來源只說在阿拉斯附近。 |
| 5/25 | 2.64 | 50.53 | 第 3、第 4 裝甲師的先頭面對運河線。 | 親自看過 | ellis | 來源只說面對運河線，標記放在運河線上的貝蒂訥。 |
| 5/27 | 2.701 | 50.591 | 第 3、第 4 裝甲師當天進攻英軍第 2 師；當晚的態勢圖把第 3 裝甲師畫在舊沙佩勒。 | 親自看過 | ellis | 文字只寫交戰的對手，地點讀自態勢圖。 |
| 5/28 | 2.641 | 50.643 | 讀自英國官方戰史 5 月 28 日晚的態勢圖：第 3 裝甲師的番號在梅維爾與萊斯特朗之間。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |
| 5/29 | 2.882 | 50.686 | 讀自英國官方戰史 5 月 29 日晚的態勢圖：第 4 裝甲師的番號在阿爾芒蒂耶爾。 | 助手讀出 | ellis | 圖上只有番號，位置是讀圖者估計的。 |

**第 18 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 6.18 | 51.62 | 美國陸軍軍官學校的戰役圖：番號在德荷邊境的戈赫與亨內普之間，箭頭指向荷蘭。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 4.76 | 51.38 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在布雷達與安特衛普之間。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/28 | 3.3 | 51.2 | 讀自英國官方戰史 5 月 28 日晚的態勢圖：番號在布魯日與埃克洛之間。 | 助手讀出 | ellis | 圖上的番號是標籤，不是司令部的位置。 |
| 6/1 | 2.662 | 51.072 | 讀自英國官方戰史 6 月 1 日晚的態勢圖：番號在弗爾訥一帶。哈爾德日記記 5 月 31 日起由它指揮對敦克爾克的圍攻。 | 助手讀出 | ellis、halder | 圖上的番號是標籤，不是司令部的位置。 |

**第 6 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 6.1 | 51.0 | 美國陸軍軍官學校的戰役圖：番號在馬斯垂克東北，亞琛與魯爾蒙德之間。哈爾德日記記它當天奉命強攻馬斯垂克。 | 助手讀出 | usma-atlas、halder | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 4.84 | 50.68 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在瓦夫爾與阿尼之間。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/28 | 3.27 | 50.83 | 讀自英國官方戰史 5 月 28 日晚的態勢圖：番號在科特賴克與梅嫩之間。 | 助手讀出 | ellis | 圖上的番號是標籤，不是司令部的位置。 |

**第 4 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 5.87 | 50.33 | 美國陸軍軍官學校的戰役圖：番號在聖維特以西，阿登的北部。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 4.68 | 50.2 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在菲利普維爾一帶。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/28 | 2.7 | 50.48 | 讀自英國官方戰史 5 月 28 日晚的態勢圖：番號在貝蒂訥與朗斯之間。 | 助手讀出 | ellis | 圖上的番號是標籤，不是司令部的位置。 |

**第 12 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 6.0 | 50.17 | 美國陸軍軍官學校的戰役圖：番號在阿登，巴斯托涅以北。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/16 | 4.57 | 49.64 | 美國陸軍軍官學校 5 月 16 日的態勢圖：番號在梅濟耶爾以南。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 4.57 | 49.64 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在梅濟耶爾以南，勒泰勒與色當之間。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 6/4 | 4.66 | 49.61 | 美國陸軍軍官學校 6 月 4 日的態勢圖：番號在勒泰勒與色當之間。哈爾德日記說它一直守著南面的戰線。 | 助手讀出 | usma-atlas、halder | 圖上的番號是標籤，不是司令部的位置。 |

**第 16 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 6.0 | 49.86 | 美國陸軍軍官學校的戰役圖：番號在盧森堡北部以東，比特堡以西。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/16 | 5.8 | 49.8 | 美國陸軍軍官學校 5 月 16 日的態勢圖：番號在阿爾隆以北。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 5.7 | 49.69 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在阿爾隆一帶。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 6/4 | 5.5 | 49.55 | 美國陸軍軍官學校 6 月 4 日的態勢圖：番號在維爾通與蒙梅迪一帶。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |

**英國遠征軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 3.032 | 50.488 | 總司令的指揮所下午 1 時在瓦阿尼開設，英軍同時越過比利時邊界。 | 親自看過 | ellis | — |
| 5/15 | 4.153 | 50.806 | 戈特的指揮所設在布魯塞爾以西的倫尼克；英軍主力守瓦夫爾到魯汶的代爾河。 | 親自看過 | ellis | — |
| 5/21 | 2.953 | 50.656 | 指揮所在普雷梅克。 | 親自看過 | ellis | — |
| 5/26 | 2.953 | 50.656 | 英國官方戰史 5 月 26 日晚的態勢圖把總司令部標在普雷梅克；文字說它 27 日下午才離開。 | 親自看過 | ellis | — |
| 5/27 | 2.596 | 50.877 | 總司令部下午離開普雷梅克，當夜在烏特凱爾克。 | 親自看過 | ellis | — |
| 5/28 | 2.592 | 51.099 | 總司令部下午到達拉帕訥，在敦克爾克的橋頭堡裡。 | 親自看過 | ellis | — |
| 5/30 | 2.592 | 51.099 | 英國官方戰史 5 月 30 日晚的態勢圖把總司令部標在拉帕訥。 | 助手讀出 | ellis | — |
| 6/1 | 2.377 | 51.035 | 6 月 1 日早上，約 39,000 名英軍還留在縮小了的英軍防區。 | 親自看過 | ellis | 來源沒有給地點，標記放在敦克爾克；總司令部已在 5 月 31 日關閉。 |
| 6/2 | 2.377 | 51.035 | 6 月 2 日夜裡到 3 日凌晨，最後的英軍上船。 | 親自看過 | ellis | 來源沒有給地點，標記放在敦克爾克。 |

**法國第 1 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 3.35 | 50.27 | 美國陸軍軍官學校的計畫圖：番號在康布雷與瓦朗謝訥之間，準備前進到比利時。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/12 | 4.74 | 50.59 | 比利時官方報告：法第 1 集團軍在騎兵軍掩護下，到達瓦夫爾、讓布盧到那慕爾一線。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/16 | 4.2 | 50.43 | 美國陸軍軍官學校 5 月 16 日的態勢圖：番號在蒙斯與沙勒羅瓦之間。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 3.25 | 50.42 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在杜埃與莫爾德之間。 | 親自看過 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/26 | 3.03 | 50.55 | 讀自英國官方戰史 5 月 26 日晚的態勢圖：番號在里爾以南的塞克蘭一帶。 | 助手讀出 | ellis | 圖上的番號是標籤，不是司令部的位置。 |
| 5/28 | 3.078 | 50.652 | 28 日早上只有第 3 軍與騎兵軍退到利斯河，其餘還在里爾一帶，幾乎被德軍包圍。 | 親自看過 | ellis | 來源只說在里爾一帶。 |
| 5/30 | 3.078 | 50.652 | 哈爾德日記列出里爾周圍的口袋，裡面有 8 個師。 | 親自看過 | halder | 來源只說在里爾周圍。 |

**法國第 7 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 2.38 | 51.03 | 美國陸軍軍官學校的計畫圖：番號在加來與敦克爾克之間的海岸，任務是前進到斯海爾德河口。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/11 | 4.776 | 51.589 | 荷蘭的作戰記述：這個集團軍的摩托化部隊下午到達蒂爾堡到貝斯特一線，隨後向西退往布雷達。 | 親自看過 | doorman | 來源說的只是摩托化的先頭，不是整個集團軍。 |
| 5/13 | 4.5 | 51.3 | 哈爾德日記 13 日清晨的報告：在安特衛普東北發現法第 7 集團軍的部隊。 | 親自看過 | halder | 來源只說安特衛普東北，是德方的偵察報告。 |
| 5/16 | 4.0 | 51.15 | 美國陸軍軍官學校 5 月 16 日的態勢圖：番號在根特與安特衛普之間。英國官方戰史說這時它除兩個師外都在往南調。 | 親自看過 | usma-atlas、ellis | 圖上的番號是標籤，不是司令部的位置。 |

**法國第 9 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 4.72 | 49.77 | 美國陸軍軍官學校的計畫圖：番號在日韋與梅濟耶爾之間的默茲河西岸。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 5/13 | 4.91 | 50.09 | 英國官方戰史：到 12 日夜裡，法第 9 集團軍的前哨都已退到默茲河西岸。哈爾德 13 日的日記判斷它的任務是守那慕爾以南的默茲河，那是德方的推測。 | 親自看過 | ellis、halder | 來源給的是那慕爾到色當之間的默茲河，標記放在這一段的中央。 |
| 5/16 | 3.75 | 50.08 | 美國陸軍軍官學校 5 月 16 日的態勢圖：番號在當天戰線的西側，伊爾松西北。前一天法軍第 1 集團軍群司令報告，第 9 集團軍整個正面被壓回。 | 親自看過 | usma-atlas、ellis | 圖上的番號是標籤，不是司令部的位置。 |

**法國第 2 集團軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 5.16 | 49.61 | 美國陸軍軍官學校的計畫圖：番號在色當東南。英國官方戰史說它以 5 個步兵師守隆維到色當約 40 英里。 | 親自看過 | usma-atlas、ellis | 圖上的番號是標籤，不是司令部的位置。 |
| 5/21 | 5.04 | 49.43 | 美國陸軍軍官學校 5 月 21 日的態勢圖：番號在斯通與蒙梅迪之間、默茲河以南。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |
| 6/4 | 5.3 | 49.45 | 美國陸軍軍官學校 6 月 4 日的態勢圖：番號在蒙梅迪一帶，馬其諾防線的西端。 | 助手讀出 | usma-atlas | 圖上的番號是標籤，不是司令部的位置。 |

**比利時陸軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 5.513 | 50.862 | 遲滯陣地：沿艾伯特運河從安特衛普到列日，再沿默茲河到那慕爾。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/11 | 5.513 | 50.862 | 艾伯特運河防線被突破，第 7 步兵師後撤，埃本埃美爾要塞陷落；當晚決定退到安特衛普到那慕爾一線。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/13 | 4.601 | 51.07 | 比軍已進入安特衛普到魯汶的陣地，後衛在赫特河。盟軍在 15 日晚決定放棄這條線，比軍 16 日夜裡開始後撤。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/20 | 3.72 | 51.05 | 比軍守斯海爾德河與根特橋頭堡；英國官方戰史記 18 日夜裡起，盟軍的防線從斯海爾德河到根特，再沿運河到泰爾訥曾。 | 親自看過 | belgium-account、ellis | 來源給的是一條線，標記放在根特橋頭堡。 |
| 5/22 | 3.601 | 50.984 | 改守利斯河一線，從泰爾訥曾經根特、科特賴克到梅嫩，正面超過 90 公里。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/26 | 3.291 | 50.989 | 德軍從埃克洛到梅嫩全線進攻，伊澤海姆、內弗勒等處的防線開始動搖。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/27 | 3.346 | 51.035 | 馬爾德海姆以北、于爾塞勒附近、蒂爾特與魯瑟拉勒一帶的防線都被打開缺口。 | 親自看過 | belgium-account | 來源給的是防線的兩端，標記放在這條線的中央。 |

**荷蘭陸軍**

| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |
| --- | --- | --- | --- | --- | --- | --- |
| 5/10 | 5.411 | 52.112 | 野戰軍凌晨 3 時進入山谷陣地，從埃姆內斯經阿默斯福特、沃登貝赫、費嫩達爾到雷嫩。 | 親自看過 | doorman | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/11 | 5.411 | 52.112 | 山谷陣地的防禦從開戰第二天早上打到第四天晚上；這一天德軍開始接觸格雷伯山前的前哨。 | 親自看過 | doorman | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/12 | 5.411 | 52.112 | 入夜時德軍在雷嫩附近的格雷伯山突破到最後一道防線。 | 助手讀出 | doorman | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/13 | 5.411 | 52.112 | 清晨的反擊失敗，晚上 9 時起山谷陣地的部隊開始後撤。 | 親自看過 | doorman | 來源給的是防線的兩端，標記放在這條線的中央。 |
| 5/14 | 5.115 | 52.09 | 野戰軍退到荷蘭要塞的東正面，從默伊登經烏特勒支到霍林赫姆。下午總司令溫克爾曼決定停止抵抗。 | 親自看過 | doorman | 來源給的是防線的兩端，標記放在這條線的中央。 |


---

以下三部分是三位助手的查證報告原文，是上表的出處。引文我用程式和本機全文逐句比對過：
摩托化軍 172 段、集團軍 92 段、荷比兩軍 206 段逐字命中，沒有命中的都是圖上的標籤、中文轉述或助手標明出自網頁的句子。
報告裡有些列沒有寫進資料（原因見上面的規則），也有幾列被我改過（見「查證中改掉的幾處」）；有出入時以上表為準。

## 第一部分：德軍摩托化軍

產生方式：助手逐項在 `src/` 全文與地圖中查證；每一條引文都用腳本對檔案核對過（空白不敏感），行號是該引文開始的行。

**重要總結**：

- 5/10–5/17 的逐日位置，Ellis 與 Halder 都很稀疏；Halder 多半只在「軍」或「集群」層級寫，OCR 也常把軍番號弄錯。
- 5/18–5/29 的裝甲師位置最完整，來自 Ellis 第 5、6、8、9、10、12、13 章與其 5/24–6/1 的態勢圖。
- 5/30 以後幾乎沒有位置記載（裝甲師撤出休整），只有 XIV 軍部（Pitgam）。
- 圖上讀到的位置只有番號，沒有精確村名，座標都是概略。

**欄位**：座標來源 NE＝Natural Earth（專案 `tools/.cache/ne_10m_populated_places_simple.geojson`）；GN＝GeoNames（經 Open-Meteo 地理編碼）；OSM＝Nominatim。可信度 A／B／C 見共用須知。


---

### 第 19 摩托化軍（XIX. Armeekorps (mot.)）— 古德里安

開戰時的師：1、2、10 裝甲師

| 日期 | 哪個師／哪一部 | 地點 | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 上午（約 11 時） | 先頭部隊（該軍，師別不明） | 巴斯托涅（Bastogne） | 5.718 | 50.003 | GN | 「Guderian, with advance elements,」halder.txt:13096 / 「reported near Bastogne」halder.txt:13097 | A | 只說「先頭」；OCR 該行開頭是「Sperrlef-J」雜訊。這是 10 日的位置，不是 10 日晚上的主力位置。 |
| 5/10（出發） | 該軍 | 迪基希（Diekirch） | 6.167 | 49.883 | NE | 讀自 usma11.jpg：Kleist／Guderian 的紅色箭頭從德國 Bitburg 方向進入盧森堡北部（Vianden–Diekirch 一帶），圖上沒有標集結地 | B | 座標只代表「越界處的大概位置」；沒有任何文字記載 5/10 晚上在哪。 |
| 5/11 約 11 時 | 該軍正面 | 訥沙托（Neufchâteau） | 5.435 | 49.841 | GN | 「Enemy moving toward line Libramont」halder.txt:13214 / 「opposite our XIX Corps」halder.txt:13215 | B | 引文講的是「敵軍朝 Libramont–Neufchâteau 線移動，面對我 XIX 軍」，只間接顯示該軍前方在此，不是先頭位置。 |
| 5/12 晚（5/13 晨述） | Kleist 集群（含 XIX 軍） | 色當（Sedan） | 4.940 | 49.702 | GN/OSM | 「Kleist bunched together near Sedan」halder.txt:13518 | B | 這是 13 日的條目，描述前一夜到 13 日晨的狀態；「Group Kleist」不是只有 XIX 軍。另有僅維基百科（Battle of Sedan 1940）說「By nightfall on 12 May, Guderian's XIX. Panzerkorps had rolled into Sedan.」（經網頁摘要工具擷取，未逐字核對原頁）。 |
| 5/13 晚 | 該軍三個師（1、2、10 裝甲師） | 色當（Sedan） | 4.940 | 49.702 | GN/OSM | 「Guderian's XI」ellis-3.txt:1100 + 「Corps War Diary notes on the 13th that」ellis-3.txt:1101 + 「air attacks against the crossing -points」ellis-3.txt:1103 | A | 日期與「渡河點」明確（A），但這段引文沒點名地點；地點由同一章上下文（Sedan 地區的轟炸）與 Belgium-4 的「Sedan at 5 p.m.」（「Sedan at 5 p.m.」belgium-4.txt:336）支持。「XI」是 OCR 少了一個 X。Halder 13 日晚條目（「XVI Corps has passed to west bank north and」halder.txt:13637）的軍番號被 OCR 成 XVI，不能單獨採信。 |
| 5/14 晚 8 時 | 該軍三個師 | 東什里（Donchery） | 4.874 | 49.696 | GN | 「the German XIX Corps War」ellis-3.txt:1168 + 「military bridge at Donchery had not yet been carried out」ellis-3.txt:1170 | A | 8 p.m. 的態勢摘要；橋尚未完成，代表主力仍在默茲河東岸或剛過河。地點是橋位，不是先頭。 |
| 5/18 晚 | 第 1 裝甲師先頭 | 佩羅訥（Péronne） | 2.936 | 49.932 | GN | 「evening of the 18th, advanced troops of the German 1st」ellis-5.txt:185 / 「Armoured Division reached the Canal du Nord and occupied」ellis-5.txt:186 | A | Ellis 同章同段另有「Péronne」（OCR 把 é 變成 �）。這是 XIX 軍最前面的師。 |
| 5/19 晚 | 第 2 裝甲師；第 1 裝甲師；第 10 裝甲師在後 | 佩羅訥 附近（Combles 以西）（Péronne） | 2.936 | 49.932 | GN | 「opposition. The 2nd Armoured Division got nearly as far west as」ellis-5.txt:202 / 「Combles, and the 1st began to form a bridgehead over the canal to the」ellis-5.txt:203 ; 「divisions were the 5th Armoured Division (on the north) and the 10th」ellis-5.txt:210 | A | Combles 在 Péronne 北方不遠，座標以 Péronne 代，誤差約 10 公里。「Immediately behind … the 10th」指第 10 裝甲師緊跟在南側。 |
| 5/20 晚 | 第 2 裝甲師；第 1 裝甲師 | 阿布維爾（Abbeville） | 1.835 | 50.105 | GN/OSM | 「The German 2nd Armoured Division went」ellis-5.txt:293 / 「straight to Abbeville.」ellis-5.txt:294 ; 「The German 1st Armoured Division had an equally」ellis-5.txt:303 + 「the tanks went on to take Amiens」ellis-5.txt:305 | A | 第 1 裝甲師在亞眠（Amiens 2.300, 49.900，Natural Earth）並建立索姆河南岸橋頭堡；軍的最西先頭是阿布維爾（第 2 裝甲師，當晚佔領）。 |
| 5/21 晚 | 第 1、第 2 裝甲師（部分留在橋頭堡） | 阿布維爾／亞眠 一帶橋頭堡（Abbeville） | 1.835 | 50.105 | GN/OSM | 「elements [which included the 1st and 2nd Armoured Divisions] had to be」ellis-6.txt:567 | A | 原文：XIX 軍開始北進時，「strong elements … had to be left in the bridgeheads」。當天的正式位置沒有；座標取兩個橋頭堡之一的阿布維爾，標示為概略。 |
| 5/22 12:40 起 | 第 2 裝甲師向布洛涅；第 1 裝甲師經 Desvres 向 Marquise | 代夫爾（Desvres） | 1.835 | 50.669 | GN | 「2nd Armoured Division will advance direct to Boulogne」ellis-10.txt:143 / 「via the line Baincthun–Samer; 1st Armoured Division via Desvres」ellis-10.txt:144 / 「to Marquise」ellis-10.txt:145 | A | 這是命令，不是到達；同書另述 22 日晚第 2 裝甲師已「penetrating to the town」（「orders from [Kleist] Group. In consequence the division succeeded in」ellis-10.txt:150 / 「penetrating to the town.」ellis-10.txt:151）。第 10 裝甲師當時在集群預備隊（「first use the 1st and 2nd Armoured Divisions as the 10th Armoured」ellis-10.txt:324 / 「Division was then in Group reserve」ellis-10.txt:325）。 |
| 5/23 晚 | 第 2、第 10、第 1 裝甲師 | 布洛涅（Boulogne） | 1.614 | 50.725 | GN | 「His armoured divisions were widely dispersed—the 9th near the Somme, the 2nd and 10th at Boulogne and Calais, the 1st fronting Gravelines and the 6th and 8th opposite Aire and the 3rd, 4th, 5th and 7th near Arras.」ellis-Supp.txt:663 | A | 來自 Rundstedt 當晚處境（"on the night of the 23rd"）。第 2、10 裝甲師在布洛涅與加萊，第 1 裝甲師對著格拉沃利訥。第 1 裝甲師 5/23 白天還被擋在 Desvres–Guînes（「according to their War Diary, fought vainly to overcome the French」ellis-10.txt:182）。 |
| 5/24 晚 | 第 1 裝甲師；第 2 裝甲師；第 10 裝甲師 | 格拉沃利訥（Gravelines） | 2.128 | 50.987 | GN | 「Gravelines and for three miles to the south, held off all attempts by」ellis-9.txt:75 / 「the German 1st Armoured Division to seize the bridges」ellis-9.txt:76 ; 「especially after its capture, 2nd Armoured Division is ordered at 1400」ellis-10.txt:307 ; 「10th Armoured Division which was launched by tanks and」ellis-10.txt:633 | A | Ellis 第 9 章涵蓋 24–25 日，格拉沃利訥橋的戰鬥是 24 日起；第 2 裝甲師在布洛涅（24 日 14:00 的軍日誌），第 10 裝甲師 24 日起攻加萊。另讀自 Ellis 地圖 ellis-map-14.jpg（OKH 5/24 晚態勢圖）：標「1.Pz.」在加萊至格拉沃利訥之間、「2.Pz.」在布洛涅一帶、「10.Pz.」在蒙特勒伊—昂勒丹之間內陸（集群預備），圖上無法讀出更精確的村名。 |
| 5/25 | 第 1 裝甲師（運河線）；第 2 裝甲師（布洛涅）；第 10 裝甲師（加萊） | 加萊（Calais） | 1.833 | 50.950 | NE | 「advanced units of the 1st, 3rd, 4th, 6th, 7th and 8th Armoured」ellis-9.txt:821 / 「Divisions were facing the Canal Line defences, the 2nd was still」ellis-9.txt:822 / 「occupied at Boulogne and the 10th was engaged in trying to take」ellis-9.txt:823 | A | 座標取第 10 裝甲師所在的加萊；第 1 裝甲師在運河線（Aa 運河，格拉沃利訥—聖奧梅爾之間）。 |
| 5/26 晚 | 第 10 裝甲師（加萊）；第 2 裝甲師（布洛涅）；第 1 裝甲師（Aa 運河，格拉沃利訥一帶） | 加萊（Calais） | 1.833 | 50.950 | NE | 讀自 ellis-map-5.jpg（5/26 晚）：「10」在 Calais–Coquelles、「2」在 Boulogne、「1」（圖縫處，不清楚）在 Gravelines 附近，圖標「Kleist Group」。 | B | 圖的中縫遮住部分標記，第 1 裝甲師位置不確定。 |
| 5/27 晚 | 第 10 裝甲師；第 2 裝甲師；第 1 裝甲師 | 加萊（Calais） | 1.833 | 50.950 | NE | 讀自 ellis-map-6.jpg（5/27 晚）：橢圓「10」在 Calais–Guînes 之間；「2」在 Bergues–Wormhoudt–Ledringhem 一帶（圖上 Wormhoudt 旁）。 | B | 第 2 裝甲師已從布洛涅北移，參與 Wormhoudt 的戰鬥；座標只取第 10 裝甲師的位置，第 2 裝甲師在 Wormhoudt 附近（2.469, 50.881）。 |
| 5/28 | 第 2 裝甲師（附 10 裝甲師的戰車團） | 沃姆胡特（Wormhoudt） | 2.469 | 50.881 | GN | 「attacking German XIX Corps has an entry timed 1430 hours on this day」ellis-13.txt:371 ; 「The Corps Commander is not counting on any success from this attack」ellis-13.txt:372 | A | XIX 軍日誌 14:30 的條目講「this attack」（Wormhoudt 的進攻，同頁前文），軍長 Guderian 當天巡視前線（「German XIX Corps commander (Guderian)」ellis-13.txt:441）。Ellis 28 日晚地圖（ellis-map-8.jpg）註：「2 Armd Div had under command, Tank Regt of 10 Armd Div」。 |
| 5/29 晚 | 第 10 裝甲師；第 2 裝甲師；第 1 裝甲師 | 代夫爾（Desvres） | 1.835 | 50.669 | GN | 讀自 ellis-map-9.jpg（5/29 晚）：「10」在 Calais 以南內陸（Marquise–Guînes 之間），「2」在 Desvres 附近，「13 Mot」在 Boulogne 附近，「1」在 Gravelines 西側（不清楚）。 | B | 這三個師已被撤出前線休整。 |
| 6/1 | （Guderian 裝甲群） | （無地點） | — | — | — | 「Armd. Gp. Guderiah」halder.txt:16235 | B | 只證明 6/1 已有「Armd. Gp. Guderian」的聯絡官（「Gehlen」），沒有位置。 |

**沒有記載的日子（必查日中）**：5/16、6/4。其他沒有列的日子同樣沒有記載。

**隸屬與編成的變動**：

- 5/10 起：Kleist 集群（裝甲集群）下的第一梯隊；Ellis 補充篇：1939 年 11 月 15 日第三版黃色計畫已把「Guderian's XIX Corps of two armoured divisions, one motorised division and two motorised regiments」編入 A 集團軍群（「this Guderian's XIX Corps of two armoured divisions, one motorised」ellis-Supp.txt:294）。5/10 的 1、2、10 裝甲師編成由 「XIX Corps (1st, 2nd and 10th Armoured Divisions)」ellis-10.txt:141 證實（該句指 5/22 的編成）。
- 5/22：第 10 裝甲師暫在 Kleist 集群預備隊，軍只用 1、2 兩師攻布洛涅（「Division was then in Group reserve」ellis-10.txt:325）。
- 5/28：Halder 記 OKH 決定「Guderian will be given command of an Armd. Group」，Hoth 轉隸第 4 軍，Kleist 轉隸 B 集團軍群（「Guderian will be given command of an Armd. Group」halder.txt:15812）。6/1 已有「Armd. Gp. Guderian」的聯絡官（「Armd. Gp. Guderiah」halder.txt:16235）。調往南邊的日期：本次沒找到文字記載。

---

### 第 41 摩托化軍（XXXXI.）— 萊因哈特

開戰時的師：6、8 裝甲師

| 日期 | 哪個師／哪一部 | 地點 | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10（出發） | 該軍 | 菲安登（Vianden） | 6.209 | 49.935 | GN | 讀自 usma11.jpg：Reinhardt 的紅色符號在 St. Hubert／Libramont 之間（約 5/11–13 的位置），箭頭自 Prüm–Bitburg 方向經盧森堡北部入境 | B | 座標只代表越界處概略；沒有任何文字記載 5/10 晚上在哪。 |
| 5/13 晚 | 該軍 | 蒙泰爾梅（Monthermé） | 4.730 | 49.885 | GN | 「on west bank of river near Yvoir and Givet> XXXXI Corps has crossed」halder.txt:13636 / 「Meuse near Montheme」halder.txt:13637 | A | OCR 作「Montheme」。「has crossed」可能指已有部隊過河，不一定是全軍。13 日條目（標題在 13485 行）；14 日標題在 13644 行，所以這段是 13 日晚。 |
| 5/16 清晨前 | 第 6 裝甲師 | 蒙科爾內（Montcornet） | 4.017 | 49.695 | GN | 「the 6th Armoured Division had by then reached Liart and Montcornet,」ellis-4.txt:139 | A | 原文「early on the 16th, after learning that…」。Liart 4.342, 49.768（Ardennes 省）。這是 XXXXI 軍的先頭。 |
| 5/19 晚 | 第 8、第 6 裝甲師先頭 | 康布雷 附近（Inchy-en-Artois、Beaumetz-lès-Cambrai）（Cambrai） | 3.235 | 50.176 | GN | 「On its left, advanced troops of the」ellis-5.txt:199 / 「8th and 6th Armoured Divisions crossed the canal and formed bridgeheads」ellis-5.txt:200 / 「at Inchy et Artois and east of Beaumetz les Cambrai」ellis-5.txt:201 | A | 座標取 Cambrai 代表北運河（Canal du Nord）一帶，誤差約 10 公里。 |
| 5/20 晚 | 第 8 裝甲師；第 6 裝甲師 | 蒙特勒伊（第 8 裝甲師先頭）（Montreuil） | 1.763 | 50.464 | GN | 「8th Armoured Division,」ellis-5.txt:278 + 「reached its objective at Hesdin but had advanced units at Montreuil.」ellis-5.txt:281 ; 「The 6th Armoured Division meanwhile reached Doullens.」ellis-5.txt:282 | A | 第 6 裝甲師在多朗（Doullens 2.340, 50.157），第 8 裝甲師主力在埃斯丹（Hesdin 2.038, 50.373），先頭到蒙特勒伊（1.763, 50.464）。軍日誌：「German XXXXI Corps says of the 6th and 8th Armoured Divisions that」ellis-5.txt:324 |
| 5/21 晚 | 第 6 裝甲師主力 | 聖波爾（Saint-Pol-sur-Ternoise） | 2.334 | 50.381 | GN | 「regrouped on the St Pol road ready to start northwards on the 22nd」ellis-6.txt:562 | A | 「St Pol road」是道路，不是城鎮；另有一支強力縱隊留在 Arras–Doullens 路上當側翼警戒（「even then a strong column was retained on the Arras–Doullens road」ellis-6.txt:563）。第 8 裝甲師當天只有「modifications of the orders」，無位置。 |
| 5/22 12:00 起；夜 | 第 6 裝甲師；（第 8 裝甲師） | 吉訥（Guînes） | 1.870 | 50.867 | GN | 「XXXXI . Corps on the right and XIX Corps on the left wing」halder.txt:14896 ; 「of the German 6th Armoured Division (of Reinhardt」ellis-10.txt:518 / 「XXXXI Corps) had」ellis-10.txt:518 | A | Halder 22 日：XXXXI 軍在右、XIX 軍在左，向北攻擊於 St-Pol 與海之間。Ellis：22 日夜第 6 裝甲師在 Guînes 一帶過夜，離聖奧梅爾路只有幾英里，隨後奉命轉往聖奧梅爾。 |
| 5/23 晚 | 第 6、第 8 裝甲師 | 艾爾（運河線）（Aire-sur-la-Lys） | 2.399 | 50.639 | GN | 「His armoured divisions were widely dispersed—the 9th near the Somme, the 2nd and 10th at Boulogne and Calais, the 1st fronting Gravelines and the 6th and 8th opposite Aire and the 3rd, 4th, 5th and 7th near Arras.」ellis-Supp.txt:663 | A | 座標用 Aire-sur-la-Lys（2.399, 50.639，GeoNames）。Ellis 同章：「From St Omer through Aire to Robecq the Germans had now」ellis-8.txt:500 / 「won the canal crossings」ellis-8.txt:501。 |
| 5/24 晚 | 第 6 裝甲師；第 8 裝甲師 | 聖奧梅爾（Saint-Omer） | 2.261 | 50.748 | GN | 讀自 ellis-map-14.jpg（OKH 5/24 晚態勢圖）：「6.Pz.」在 Aa 運河西側、聖奧梅爾以西；「8.Pz.」與「SS」的橢圓在 Hazebrouck 一帶偏西。 | B | 圖上沒有清楚的地名標籤，只能讀到番號與底圖道路；也見 Ellis：「between St Omer and Robecq he had a fair-sized bridgehead on the eastern bank」「a fair-sized bridgehead on the eastern bank」ellis-9.txt:65。 |
| 5/25 | 第 6、第 8 裝甲師 | 聖奧梅爾（運河線）（Saint-Omer） | 2.261 | 50.748 | GN | 「advanced units of the 1st, 3rd, 4th, 6th, 7th and 8th Armoured」ellis-9.txt:821 | A | 「面對運河線防禦」，沒有具體地點；座標為運河線中段的聖奧梅爾，概略。 |
| 5/26 晚 | 第 8 裝甲師；第 6 裝甲師 | 布拉林赫姆（Blaringhem） | 2.403 | 50.691 | GN/OSM | 讀自 ellis-map-5.jpg（5/26 晚）：「8」在 Blaringhem、「6」在 St Omer 東側（Aa 河旁），「20 Mot」「29 Mot」在聖奧梅爾北方。 | B |  |
| 5/27 晚 | 第 6、第 8 裝甲師 | 阿茲布魯克（Hazebrouck） | 2.537 | 50.724 | GN | 「Division: the 44th Division had opposed the 8th and part of the 6th」ellis-12.txt:409 / 「Armoured Divisions」ellis-12.txt:407 | A | 日期由第 12 章（「27th May」）決定。同日 XXXXI 軍日誌：「but the XXXXI Corps Diary contains a note」ellis-12.txt:437。Ellis-map-6.jpg（5/27 晚）：「6」在 Eecke–Cassel 之間、「8」在 Hazebrouck–Morbecque。 |
| 5/28 晚 | 第 6 裝甲師；第 8 裝甲師 | 卡塞爾（Cassel） | 2.485 | 50.801 | GN/OSM | 讀自 ellis-map-8.jpg（5/28 晚）：「6」在 Cassel 旁、「8」在 Caestre–Hazebrouck 之間，「Kleist Group」。 | B |  |
| 5/29 晚 | 第 6 裝甲師；第 8 裝甲師 | 斯滕沃爾德（Steenvoorde） | 2.582 | 50.810 | GN | 讀自 ellis-map-9.jpg（5/29 晚）：「6」在 Poperinge 以南（Steenvoorde 一帶）、「8」在 Mont des Cats 以南。 | B | 之後（5/30 以後）沒有地圖與文字顯示這兩個師的位置。 |

**沒有記載的日子（必查日中）**：5/12、5/14、5/18、6/1、6/4。其他沒有列的日子同樣沒有記載。

**隸屬與編成的變動**：

- 5/10 起：Kleist 集群。5/22 起與 XIX 軍並列在 Kleist 集群（「XXXXI . Corps on the right and XIX Corps on the left wing」halder.txt:14896）。
- Ellis 明寫第 6 裝甲師是「of Reinhardt's XXXXI Corps」（「of the German 6th Armoured Division (of Reinhardt」ellis-10.txt:518）；第 8 裝甲師歸屬由 「German XXXXI Corps says of the 6th and 8th Armoured Divisions that」ellis-5.txt:324 證實。
- 5/28 Halder 計畫 Kleist 改隸 B 集團軍群（「Army, Ideist to AGp. B (with XIV Corps going with him)」halder.txt:15815）。調往南邊的日期：本次沒找到文字記載。

---

### 第 14 摩托化軍（XIV.）— 維特斯海姆

開戰時的師：2、13、29 摩托化師（僅維基百科）

| 日期 | 哪個師／哪一部 | 地點 | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/22 | 第 2、第 13 摩托化師；第 29 摩托化師在其東 | 亞眠（索姆河橋頭堡）（Amiens） | 2.300 | 49.900 | NE | 「At the Lower Somme, Second and Thirteenth mot. Divs. are」halder.txt:14899 / 「providing cover for the operation」halder.txt:14900 ; 「Directly east of Thirteenth mot. Div. is 29th mot Div.」halder.txt:14905 | B | Halder 22 日條目；引文講的是師，「這三個師屬 XIV 軍」來自僅維基百科（XIV Army Corps (Wehrmacht)：「where the 2nd Motorised Division, 13th Motorised Division and the 29th Motorised Division served under it」，經網頁摘要工具擷取，未逐字核對原頁），所以整列標 B。 |
| 5/24 晚 | 第 2、第 13、第 29 摩托化師（「XIV」軍部符號） | 亞眠 一帶（Amiens） | 2.300 | 49.900 | NE | 讀自 ellis-map-14.jpg：圖的西南部有「2.(mot.)」沿索姆河、「29.(mot.)」「13.(mot.)」「9.Pz.」，旁邊有一個「XIV」軍部符號；底圖沒有清楚地名。 | B | 圖上軍部符號旁的字小，讀作「XIV」，不是百分之百確定。 |
| 5/28 | （軍部與第 9 裝甲師） | （無地點） | — | — | — | 「Army, Ideist to AGp. B (with XIV Corps going with him)」halder.txt:15815 | A | 28 日條目：計畫把 Kleist（含 XIV 軍）改隸 B 集團軍群。這是計畫，不是位置。Ellis-map-8.jpg（5/28 晚）另顯示「13 Mot」在 Boulogne–Wimereux 附近、「2 Mot」在 Hesdin–Frévent 以南。 |
| 5/30 晚 | XIV 軍部（Kleist 集群）；第 9 裝甲師與 GD 團、SS-AH 團歸其指揮 | 皮特加姆（Pitgam） | 2.330 | 50.927 | GN/OSM | 讀自 ellis-map-10.jpg（5/30 晚）：圖下緣「XIV CORPS (KLEIST GROUP)」在 Pitgam；「9 ARMD DIV with under command 11 Mot Bde, Mot Regt Grossdeutschland, SS Adolf Hitler Regt」在 Bergues–Spycker 前。 | B | 這是軍部的位置，不是先頭；第 9 裝甲師在 Bergues 西側（Spycker 2.322, 50.969）。 |
| 5/31 | XIV 軍（兩個可能不同的單位） | （無地點） | — | — | — | 「bridgehead. The forces which came under its command were the IX, X, XIV」ellis-15.txt:114 ‖ （Ellis-map-10／11 的「XIV CORPS (KLEIST GROUP)」） | C | 5/31 起 Eighteenth Army 指揮的 XIV 軍帶步兵師；Ellis 地圖在 Pitgam 畫的 XIV 軍屬 Kleist 集群且指揮第 9 裝甲師。兩者是否同一軍部本次無法確定。 |
| 6/1 晚 | XIV 軍部；第 9 裝甲師 | 皮特加姆（Pitgam） | 2.330 | 50.927 | GN/OSM | 讀自 ellis-map-11.jpg（6/1 晚）：「XIV CORPS (KLEIST GROUP)」在 Pitgam，「9 ARMD DIV with under command Mot Regt Grossdeutschland」在 Gd Mille Brugghe（Bergues 西）。 | B |  |
| 6/3 | XIV 軍 | 蒙迪迪耶（Montdidier） | 2.570 | 49.646 | OSM | 「and link up, with XIV- Corps in direction of Montdidier」halder.txt:16352 | B | 計畫：XVI 軍從 Péronne 出發，與 XIV 軍會合於 Montdidier 方向，推知 XIV 軍此時已在索姆河以南橋頭堡（Amiens 一帶），但引文沒寫位置。 |

**5/10 出發位置**：查不到。usma11.jpg 沒畫 XIV 軍，Halder／Ellis 沒寫；不要硬填。

**沒有記載的日子（必查日中）**：5/12、5/13、5/14、5/16、5/18、5/20、5/21、5/26、6/4。其他沒有列的日子同樣沒有記載。

**隸屬與編成的變動**：

- 僅維基百科：XIV 軍在 1940 年法國戰役隸屬 Kleist 裝甲集群，轄第 2、13、29 摩托化師（經網頁摘要工具擷取，未逐字核對原頁；本地的文字來源沒有明寫）。
- 5/28 Halder：Kleist 改隸 B 集團軍群時「with XIV Corps going with him」（「Army, Ideist to AGp. B (with XIV Corps going with him)」halder.txt:15815）；Ellis 5/30、6/1 地圖把「XIV CORPS (KLEIST GROUP)」畫在 Pitgam，並讓第 9 裝甲師與 GD 團、SS-AH 團歸其指揮。
- 5/31 起：Dunkerque 包圍戰交給 B 集團軍群第 18 軍團，其下含「IX, X, XIV and XXVI Corps」，第 9、11 摩托化旅等（「bridgehead. The forces which came under its command were the IX, X, XIV」ellis-15.txt:114）。這裡出現兩個「XIV 軍」：Eighteenth Army 下的 XIV 軍帶 14、18、56、216 等步兵師（Ellis 列出），而 Ellis-map-10／11 的「XIV CORPS (KLEIST GROUP)」在 Pitgam 帶第 9 裝甲師；前者可能是 Wietersheim 的 XIV 摩托化軍軍部換了隸屬（5/31 02:00 起），也可能是另一個步兵軍部，本次無法確定，列為 C 級疑點。

---

### 第 15 摩托化軍（XV.）— 霍特

開戰時的師：5、7 裝甲師

| 日期 | 哪個師／哪一部 | 地點 | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10（出發） | 該軍 | 聖維特（Saint-Vith） | 6.127 | 50.281 | GN | 讀自 usma11.jpg：Hoth 符號在 Marche 附近（約 5/13–14），紅色箭頭從 St. Vith 北側進入比利時 | B | 座標只代表入境方向；沒有任何文字記載 5/10 晚上在哪。 |
| 5/12 晚 | 第 7 裝甲師（隆美爾） | 迪南（Dinant） | 4.912 | 50.258 | GN/OSM | 「Seventh Armd, Div, reached Dinant; Bioul on west」halder.txt:13403 / 「side of Meuse, western bridge in Godinne reported in our」halder.txt:13404 | A | 時間「von Salmuth 2130」之前的記錄；HALDER 把 Seventh Armd Div 與 Meuse 西岸橋（Godinne）一起記。Halder 13 日晨又記「Report of crossing at Yvoir … has not been confirmed」（「Report of crossing at Yvoir, south of Namur, has not been confirmed」halder.txt:13512）。 |
| 5/13 晚 | 該軍 | 伊瓦（Yvoir） | 4.881 | 50.328 | GN | 「XV Corps , has secured lodgement」halder.txt:13635 / 「on west bank of river near Yvoir and Givet」halder.txt:13636 | A | 另見 Belgium-4：5/13 上午 7 時「at Houx」的攻擊（「at Houx--where only the advanced troops were in position」belgium-4.txt:327）。 |
| 5/14 | 該軍（Hoth） | 馬什（Marche-en-Famenne） | 5.344 | 50.227 | GN | 讀自 usma11.jpg：「Hoth」的 XXX 符號在 Marche–Houx 之間，旁邊的箭頭穿過 Dinant–Philippeville 向 Florennes–Beaumont | B | 圖上日期標籤只有「14 May」的一般界線，符號代表 5/13–14 的位置，非嚴格當晚。 |
| 5/16 | 第四軍的摩托化部隊（含 Hoth 的兩個師，未點名） | （無地點） | — | — | — | 「The bulk of the motorised units of the German Fourth Army」ellis-4.txt:154 / 「and some of the infantry divisions reached the French frontier」ellis-4.txt:155 / 「fortifications south-east of Maubeuge during the day」ellis-4.txt:156 | B | Fourth Army 的摩托化部隊包含 Hoth 與 Kleist 的師，無法單獨指 XV 軍，故不給座標。 |
| 5/19 晚 | 第 7 裝甲師；第 5 裝甲師在其北後方 | 康布雷（Cambrai） | 3.235 | 50.176 | GN | 「7th Armoured Division surrounded Cambrai」ellis-5.txt:198 ; 「divisions were the 5th Armoured Division (on the north) and the 10th」ellis-5.txt:210 | A | 5/18 的 Halder 條目只說「Cambrai reached 1130」（「Cambrai reached 1130」halder.txt:14278），沒指單位，歸不到 XV 軍。 |
| 5/20 晚 | 第 7 裝甲師；SS 骷髏師在其左 | 阿拉斯（Arras） | 2.783 | 50.283 | NE | 「The German 7th Armoured Division had been attacking Arras all」ellis-5.txt:250 ; 「division—the S.S. Totenkopf」ellis-5.txt:272 | A | 隆美爾先頭到達 Beaurains（阿拉斯南郊）後折返。 |
| 5/21 晚 | 第 7 裝甲師的戰車 | 丹維爾（Dainville） | 2.726 | 50.281 | GN | 「7th Armoured Division harboured」ellis-6.txt:507 / 「to the south of Dainville.」ellis-6.txt:508 | A | 阿拉斯反擊日。「步兵一部在 Scarpe 南岸，其餘在 Berneville」。 |
| 5/22 | 第 5 裝甲師（東）；第 7 裝甲師（阿拉斯西） | 阿拉斯（Arras） | 2.783 | 50.283 | NE | 「Hoth is attacking with D if th Armd. Div. east, with Seventh」halder.txt:14889 / 「Armd. Diy. west of Arras」halder.txt:14890 | A | OCR「D if th」是 Fifth。 |
| 5/23 清晨～晚 | 第 5、第 7 裝甲師 | 阿拉斯（Scarpe 以西）（Arras） | 2.783 | 50.283 | NE | 「the German 5th and 7th Armoured Divisions had crossed the Scarpe to」ellis-8.txt:509 ; 「His armoured divisions were widely dispersed—the 9th near the Somme, the 2nd and 10th at Boulogne and Calais, the 1st fronting Gravelines and the 6th and 8th opposite Aire and the 3rd, 4th, 5th and 7th near Arras.」ellis-Supp.txt:663 | A | 5/23 晚的 Rundstedt 態勢（Supp）說第 3、4、5、7 裝甲師「near Arras」。5/24 日 XXXIX 軍（Hoth 集群）轄第 5、7 裝甲師與第 20 摩托化師（「The War Diary of the XXXIX Corps in the Hoth Group」ellis-9.txt:812 / 「then comprised the 5th and 7th Armoured and the 20th Motorised」ellis-9.txt:813），所以 5/24 起兩師的上級是 XXXIX 軍，不是 XV 軍（見隸屬一節）。 |
| 5/24 晚 | 第 7 裝甲師與 SS 骷髏師；第 5 裝甲師 | 阿拉斯（Arras） | 2.783 | 50.283 | NE | 讀自 ellis-map-14.jpg：「7.Pz.」「SS ‹T›」的橢圓在阿拉斯一帶，「5.Pz.」在其南（Doullens 方向）。 | B |  |
| 5/24（隸屬） | 第 5、第 7 裝甲師 | （無地點） | — | — | — | 「The War Diary of the XXXIX Corps in the Hoth Group」ellis-9.txt:812 / 「then comprised the 5th and 7th Armoured and the 20th Motorised」ellis-9.txt:813 ‖ 「The German XV Corps Diary records」ellis-19.txt:285 | C | 兩處說法：5/24 兩師歸 XXXIX 軍（Ellis-9）；6/5 兩師歸 XV 軍（Ellis-19，已超出範圍，但同是這兩個師）。可能是 Hoth 集群在 5/24 有 XXXIX 軍部管這兩個師，之後 XV 軍部接手；本次找不到調整日期。建議：地圖上的「第 15 軍」棋子 5/24 至 5/30 沿用第 5、7 裝甲師的位置，但標明軍部歸屬不確定。 |
| 5/26 晚 | 第 5 裝甲師；第 7 裝甲師 | 貝蒂訥（第 7 裝甲師）（Béthune） | 2.640 | 50.530 | GN | 讀自 ellis-map-5.jpg（5/26 晚）：「7」在 La Bassée–Béthune 東側運河線，「5」在 St Pol–Arras 之間（Saulty 以北）。標「Hoth Group」。 | B |  |
| 5/27 晚 | 第 7、第 5 裝甲師 | 拉旺蒂（Laventie） | 2.771 | 50.628 | GN | 「had been attacking the 2nd Division were the 3rd, 4th and 7th Armoured」ellis-12.txt:407 | A | 第 2 師的位置在 Le Paradis–Cornet Malo 一帶（Estaires 之北）；第 7 裝甲師參加。Ellis-map-6.jpg（5/27 晚）把「7」「5」畫在 Laventie 與 La Bassée 之間。座標取 Laventie，概略。 |
| 5/28 晚 | 第 7、第 5 裝甲師 | 阿爾芒蒂耶爾（Armentières） | 2.882 | 50.686 | GN | 讀自 ellis-map-8.jpg（5/28 晚）：「7」在 Armentières–Wambrechies 之間，「5」在 Lomme 附近，「4」在其西。 | B |  |
| 5/29 晚 | 第 7、第 5 裝甲師 | 里爾（Lille） | 3.078 | 50.652 | NE | 讀自 ellis-map-9.jpg（5/29 晚）：「7」在 Comines 東南，「5」在 Lille 西側，「4」在 Armentières。 | B | 5/30 以後沒有地圖；Halder 5/28：「transferring Hoth to Fourth Army」（「can best be accomplished by transferring Hoth to Fourth」halder.txt:15813）。 |

**沒有記載的日子（必查日中）**：5/18、6/1、6/4。其他沒有列的日子同樣沒有記載。

**隸屬與編成的變動**：

- 5/10 起：Kleist 集群的北翼，與第 4 軍團（Kluge）同在 A 集團軍群（usma11.jpg 把 HOTH 畫在 FOURTH 之下）。
- Halder 5/17：把 XXXIX 軍連同 SS 師、第 9 裝甲師、SS-AH 團經 Huy 調往 A 集團軍群第 4 軍團（「tieth mot. Div.) to area west of Charleroi, and of XXXIX Corps」halder.txt:14135 / 「together with Waffen SS Div., Ninth Armd, Div,」halder.txt:14136）。
- 5/24：Ellis 記 Hoth 集群下的 XXXIX 軍「comprised the 5th and 7th Armoured and the 20th Motorised」（「The War Diary of the XXXIX Corps in the Hoth Group」ellis-9.txt:812）。所以 5/24 時 XV 軍部是否還指揮第 5、7 裝甲師：本地來源說兩師歸 XXXIX 軍，與 「The German XV Corps Diary records」ellis-19.txt:285（6/5 的索姆河以南，第 5、7 裝甲師歸 XV 軍）不一致，屬 C。XV 軍部 5/24 到 6/4 之間的位置沒找到。
- 5/28 Halder：「transferring Hoth to Fourth Army」（「can best be accomplished by transferring Hoth to Fourth」halder.txt:15813）。6/1 Halder：「Armd. Gp. Hoth」（「Armd, Gp.Hoth」halder.txt:16227）。

---

### 第 16 摩托化軍（XVI.）— 赫普納

開戰時的師：3、4 裝甲師（Halder 另記第 20 摩托化師）

| 日期 | 哪個師／哪一部 | 地點 | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 夜至 5/11 晨 | 裝甲師（荷蘭方面只寫「the German tank division」，師番號未寫） | 馬斯垂克（Maastricht） | 5.677 | 50.853 | NE | 「The bridges at Maastricht were, however, destroyed, so that the armoured」doorman.txt:1612 / 「division was only able to pass over to the other bank during the night of the」doorman.txt:1613 / 「10th-11th May, after constructing a heavy pontoon bridge.」doorman.txt:1614 | B | 把這個師當成 XVI 軍的師是推論（同地點、同時間，Ellis-3:1097 的 XVI 軍日誌證實第 4 裝甲師在 5/11 的馬斯垂克橋）；Doorman 另一處說該師「able to cross the Meuse only on the morning of the 11th May」（doorman.txt:2864–2865），與「夜間」說法有出入，屬小矛盾。 |
| 5/11 | 第 4 裝甲師（行軍縱隊） | 馬斯垂克（Maastricht） | 5.677 | 50.853 | NE | 「May the 11th the Maastricht bridges and the marching volumes of the 4th」ellis-3.txt:1097 / 「Armoured Division 'are separately attacked by enemy bombers.」ellis-3.txt:1098 | A | XVI 軍日誌的轉述。Doorman（荷蘭）另記「唯一一個」德軍裝甲師夜間 10–11 日搭浮橋過馬斯垂克：「The bridges at Maastricht were, however, destroyed, so that the armoured」doorman.txt:1612 / 「division was only able to pass over to the other bank during the night of the」doorman.txt:1613（師番號未寫，B）。 |
| 5/12 | 第 4 裝甲師（上午）；第 3 裝甲師（晚） | 哈努特（Hannut） | 5.079 | 50.671 | GN | 僅維基百科（Battle of Hannut）：「4. Panzerdivision raced to seize their first objective, Hannut, reaching the area that morning.」「The French retreated to Merdorp and the Panzers to the Hannut area.」（經網頁摘要工具擷取，未逐字核對原頁） | B | 3 裝甲師從 Oreye（5.358, 50.732）出發。 |
| 5/13 | 第 3、第 4 裝甲師；第 35 步兵師；第 30 摩托化師 | 蒂嫩（Tienen / Tirlemont） | 4.938 | 50.807 | GN/OSM | 「Thirty-first Div. joins drive of IV Corps on Tirlemont; XVI」halder.txt:13566 / 「Corps (Third Amid. Div., Fourth Amid. Div.,」halder.txt:13567 / 「to the south of IV Corps as directed」halder.txt:13568 | B | 這是命令的部署方向（IV 軍的南邊，朝 Tirlemont），不是到達。維基（Hannut）：「The 3rd Pz. Div. advanced on Thorembais.」「the 3rd Pz. Div. and 4th Pz. Div. were advancing to Jandrain.」（僅維基）。座標取 Tienen，概略。 |
| 5/14 | 第 3、第 4 裝甲師 | 佩爾維（Perwez） | 4.814 | 50.624 | GN | 僅維基百科（Battle of Hannut）：「The 4th Pz. Div. engaged French armour, which resisted heavily in wooded areas around Perwez.」（經網頁摘要工具擷取） | B | Halder 5/14 另記「Spearhead of XVI Corps reached … river at 1340」（「Spearhead of XVI Corps reached」halder.txt:13728），OCR 把河名變成「Sambrelle」，無法判讀，不用。 |
| 5/16 | XVI 軍 | （無地點） | — | — | — | 「XV and XVI Corps form a single operational」halder.txt:13983 | B | 同日 Halder：「XVI Corps has again been committed on Bock's direct orders」（halder.txt:13981–13982）。沒有地點。 |
| 5/17 | 第 3、第 4 裝甲師、第 20 摩托化師 | 夏勒羅瓦（Charleroi） | 4.450 | 50.420 | NE | 「fer of XVI Corps (Third Armd. Div. , Fourth armd. Div.,」halder.txt:14134 / 「tieth mot. Div.) to area west of Charleroi」halder.txt:14135 | A | 命令（14:40）：把 XVI 軍轉隸第 4 軍，移到 Charleroi 以西；21:00 又改為「Stop XVI Corps and move it to Fourth Army by shortest route, in direction Beaumont」（「Answer: Stop XVI Corps and move it to Fourth Army by shortest」halder.txt:14200）。這是命令，不是位置。 |
| 5/19 | XVI 軍 | 夏勒羅瓦（Sambre 渡口）（Charleroi） | 4.450 | 50.420 | NE | 「in passing XVI Corps across Sombre arose partly from failure of」halder.txt:14346 | A | OCR「Sombre」是 Sambre。只說「通過薩姆河」有困難。 |
| 5/22 晨 | XVI 軍（可能） | （無地點） | — | — | — | 「VIII And- perhaps also XVI Corps, around Maubeuge」halder.txt:14763 | B | 原文是「無必要的延誤 … VIII 軍，也許還有 XVI 軍，在莫伯日一帶」，語氣不確定。Maubeuge 約 3.973, 50.279（GeoNames）。 |
| 5/23 晚 | 第 3、第 4 裝甲師 | 阿拉斯 附近（Arras） | 2.783 | 50.283 | NE | 「His armoured divisions were widely dispersed—the 9th near the Somme, the 2nd and 10th at Boulogne and Calais, the 1st fronting Gravelines and the 6th and 8th opposite Aire and the 3rd, 4th, 5th and 7th near Arras.」ellis-Supp.txt:663 | A | 「near Arras」，沒說更精確。 |
| 5/24 晚 | 第 3 裝甲師；第 4 裝甲師 | 聖波爾 一帶（讀圖，不確定）（Saint-Pol） | 2.334 | 50.381 | GN | 讀自 ellis-map-14.jpg：「3.Pz.」「4.Pz.」兩個橢圓在阿拉斯西北與 Béthune 之間偏西，緊鄰「5.Pz.」「11.Sch.Brig」，標籤旁沒有 XVI 軍部。 | B | 這兩個橢圓位置我不確定，座標僅供參考。 |
| 5/25 | 第 3、第 4 裝甲師 | 貝蒂訥（運河線）（Béthune） | 2.640 | 50.530 | GN | 「advanced units of the 1st, 3rd, 4th, 6th, 7th and 8th Armoured」ellis-9.txt:821 | A | 「facing the Canal Line」，座標為運河線上的貝蒂訥，概略。 |
| 5/26 晚 | 第 3 裝甲師；第 4 裝甲師 | 羅貝克（Robecq） | 2.563 | 50.596 | GN | 讀自 ellis-map-5.jpg：「3」在 Robecq、「4」在 Béthune（Hinges 與 Béthune 之間）。 | B |  |
| 5/27 晚 | 第 3、第 4 裝甲師（及第 7 裝甲師、SS 骷髏師） | 維耶勒夏佩勒（Vieille-Chapelle） | 2.701 | 50.591 | GN | 「had been attacking the 2nd Division were the 3rd, 4th and 7th Armoured」ellis-12.txt:407 | A | 27 日對英軍第 2 師的攻擊。Ellis-map-6.jpg：「3」在 Vieille Chapelle、「4」在 Neuve Chapelle。 |
| 5/28 晚 | 第 3、第 4 裝甲師 | 梅爾維爾（Merville） | 2.641 | 50.643 | GN/OSM | 讀自 ellis-map-8.jpg：「3」在 Merville 與 Lestrem 之間、「4」在 Lomme 以西。 | B |  |
| 5/29 晚 | 第 3、第 4 裝甲師 | 阿爾芒蒂耶爾（Armentières） | 2.882 | 50.686 | GN | 讀自 ellis-map-9.jpg：「3」在 Merville 東（Lestrem），「4」在 Armentières。 | B |  |
| 6/3 | XVI 軍 | 佩羅訥（Péronne） | 2.936 | 49.932 | GN | 「XVI Corps will start drive via」halder.txt:16351 | B | 計畫：從 Péronne（OCR「pCronne」）出發的攻勢；這是 6/5 攻勢的準備，XVI 軍移到索姆河前線的證據，不是到達記載。 |

**沒有記載的日子（必查日中）**：5/18、5/20、5/21、6/1、6/4。其他沒有列的日子同樣沒有記載。

**隸屬與編成的變動**：

- 5/10 起：B 集團軍群第 6 軍團（Reichenau）。Halder 5/16：「XVI Corps has again been committed on Bock's direct orders」（halder.txt:13981–13982）。
- 5/17：Halder 14:40 下令把 XVI 軍（第 3、4 裝甲師、第 20 摩托化師）調到 Charleroi 以西轉隸 A 集團軍群第 4 軍團（「fer of XVI Corps (Third Armd. Div. , Fourth armd. Div.,」halder.txt:14134）；同晚 21:00 改為經最短路線向 Beaumont 移動（「Answer: Stop XVI Corps and move it to Fourth Army by shortest」halder.txt:14200）。
- 5/19：Halder：「Difficulties in passing XVI Corps across Sombre arose partly from failure of Fourth Army to take over the Corps immediately」（「in passing XVI Corps across Sombre arose partly from failure of」halder.txt:14346）。
- 5/27 以後：Ellis-12 把第 3、4 裝甲師列入 Kleist／Hoth 集群，在 Fourth Army 之下（ellis-12.txt:407–411）。
- 5/31：Halder 6/3：「XVI Corps will start drive via Péronne」（「XVI Corps will start drive via」halder.txt:16351）。調往南邊（索姆河）的日期：本次沒找到更精確的文字記載。

---

### 來源一覽

- `halder.txt`（哈爾德日記，OCR）：條目標題行 5/10＝13032、5/11＝13176、5/12＝13312、5/13＝13485、5/14＝13644、5/15＝13809、5/16＝13916、5/17＝14059、5/18＝14226、5/19＝14331、5/20＝14431、5/21＝14557、5/22＝14755（OCR 殘缺，依前後標題推定）、5/23＝15134、5/25＝15490、5/26＝15608、5/27＝15694、5/28＝15778、5/29＝15928、5/30＝15989、5/31＝16064、6/1＝16159、6/2＝16243、6/4＝16411（6/3 的標題在 16308 左右，OCR 毀損）。
- `ellis-3/4/5/6/8/9/10/12/13/14/15/19.txt`、`ellis-Supp.txt`（5/23 晚態勢，行 659–664）、`belgium-4.txt`、`doorman.txt`。
- 地圖：`maps/usma11.jpg`、`usma12.png`、`usma13.jpg`（只標集群級符號，沒有軍番號，不能用來讀各軍位置）；`maps/ellis-map-14.jpg`（5/24 晚）、`ellis-map-5.jpg`（5/26）、`-6`（5/27）、`-8`（5/28）、`-9`（5/29）、`-10`（5/30，Dunkerque 特寫）、`-11`（6/1，Dunkerque 特寫）。
- 網路（僅 B）：Wikipedia「Battle of Hannut」「Battle of Sedan (1940)」「XVI Army Corps (Wehrmacht)」「XIV Army Corps (Wehrmacht)」，用網頁摘要工具擷取，引文未逐字核對原頁。其餘嘗試（3rd/4th Panzer Division 頁面、Panzergruppe von Kleist）沒有逐日資料或 404。

### 未證實的線索

- （記憶，沒找到出處）XIX 軍 5/15 傍晚到 Montcornet；5/17 前鋒到 Marle–Guise 之間；5/18 前鋒到 Saint-Quentin。我只在 Halder 14278 看到「Cambrai reached 1130. St, Quentin …」（OCR 毀損）而沒有單位。
- （記憶）第 7 裝甲師 5/17 夜到 Le Cateau、5/18 到 Cambrai；5/20 Beaurains（Ellis-5 有）。
- （記憶）XV 軍 5/10 的集結位置在 Eifel（Prüm 以東）；XIX 軍在 Bitburg–Wittlich；XVI 軍在 Aachen–Eupen。沒有文字來源。
- （記憶）XIV 軍 5/10 在 Eifel 的 Kleist 集群尾端，5/14 前後才越過默茲河；沒找到來源。
- Ellis-Supp 的更精確引用（A 集團軍群戰爭日誌）沒有逐日列出每個軍的到達線，只有 5/23 晚一段全軍整體態勢（已採用）與停止前進令的討論。
- 未取得：Frieser、Doughty、Jackson 等現代專書逐日記載；德國 Kriegstagebuch 原件；Heeresgruppe A 戰爭日誌全文。
- Nominatim（OSM）在本次查詢時被限流（HTTP 629），改用 Open-Meteo 地理編碼（GeoNames，標「GN」）；有「GN/OSM」者兩邊座標一致（小數第三位以內差距 ≤0.005）。

---

## 第二部分：英國遠征軍、法軍與德軍各集團軍

查證日期 2026-11-28。譯名：英國遠征軍（BEF，戈特 Gort）、法國第 1 至 9 集團軍、德軍第 2 至 18 集團軍。

### 讀這份文件前

- 引文出處格式：`檔案:行號`，檔案在 `工作暫存區的 src/`。Ellis 檔的引文我逐條用 `grep -F` 驗過行號存在；Halder 行號是原檔行號，原檔 OCR 有雙空格，引文裡我壓成單空格。
- 「讀圖」一律是我用眼睛看圖的判斷，圖上沒有座標。圖上的集團軍方框是「番號標籤」，擺在該軍的推進軸上，**不是司令部位置**，所以讀圖的座標只當「大約在哪一段戰線」，可信度一律 B，建議畫面標成估計。
- 讀圖座標的做法：先在圖上找兩三個認得的地名，再用這些地名的經緯度（Natural Earth 或 Nominatim）內插，誤差約 0.1 至 0.3 度。地名座標來源欄寫 NE 或 Nom。
- 圖檔簡稱：圖 10＝`usma10.jpg`（計畫圖，5/10 部署）、圖 11＝`usma11.jpg`（5/10–16，標題 Situation 16 May）、圖 12＝`usma12.png`（5/16–21，標題 Situation 21 May）、圖 13＝`usma13.jpg`（5/21–6/4，標題 Situation 4 June）；E1＝`ellis-map-1.jpg`（5/9）、E5＝`ellis-map-5.jpg`（5/26 晚）、E6（5/27 晚）、E8（5/28 晚）、E9（5/29 晚）、E10（5/30 晚）、E11（6/1 晚）、E14（5/24 晚德軍 OKH 圖翻印）。
- Gort 的 Command Post（指揮所）與 GHQ（總司令部）是兩個東西：Command Post 跟著戈特前進，GHQ 留在後方（Ellis `ellis-4.txt:326-346` 提到兩者分離）。棋子建議用 Command Post，早期 GHQ 在 Arras。

### 一、可直接用的建議棋子位置（摘要）

下表只是索引，依據在各部隊的詳表。日期是「那天晚上」。

| 日期 | BEF（指揮所／主線） | 法 7 | 法 9 | 法 1 | 法 2 | 德 18 | 德 6 | 德 4 | 德 12 | 德 16 |
|---|---|---|---|---|---|---|---|---|---|---|
| 5/10 | Wahagnies 3.032,50.488 | Dunkerque 一帶 | Givet–Mézières 一帶 | Valenciennes 一帶 | Sedan–Montmédy 間 | 6.18,51.62 | 6.10,51.00 | 5.90,50.45 | 6.00,50.17 | 6.00,49.86 |
| 5/13 | Renaix 3.602,50.748（B） | Antwerp 東北（Halder） | Meuse 沿線 | Gembloux 缺口 | Sedan 以南 | — | — | — | — | — |
| 5/16 | Lennik 4.153,50.806（5/15 起） | 南撤中 | Philippeville–Hirson | Mons–Charleroi | Rethel–Stonne | — | — | — | — | — |
| 5/21 | Premesques 2.953,50.656 | La Fère–Chauny | Cambrai–Hirson 間 | Valenciennes | Meuse 南岸 | 4.76,51.38 | 4.84,50.68 | 4.68,50.20 | 4.57,49.64 | 5.70,49.69 |
| 5/24 | Premesques | — | — | Seclin 一帶（5/26） | — | Brugge 北 | Leuven 以東 | Cambrai 東南 | — | — |
| 5/28 | La Panne 2.592,51.099 | — | — | Lille 被圍 | — | Brugge–Eeklo | Kortrijk–Menen | Béthune 一帶 | — | — |
| 6/4 | 已撤離 | Noyon | （無）| （無）| Montmédy | Brugge 東北 | Kortrijk 東 | Arras | Rethel–Sedan | Montmédy–Arlon |

---

### 二、英國遠征軍（BEF）

BEF 資料最多，司令部有 A 級文字。

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 逐字引文與出處／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/9–10 | GHQ | Arras（阿拉斯） | 2.783 | 50.283 | NE | "At General Headquarters in Arras the" `ellis-3.txt:11`；E1 圖上 GHQ 標在 Arras | A | 5/10 凌晨德機轟炸 Arras 時 GHQ 在此 |
| 5/10 | Command Post（指揮所）開設 | Wahagnies | 3.032 | 50.488 | Nom | "The Commander-in-Chief's Command post will open at Wahagnies" `ellis-3.txt:44` | A | 下午 1 點開設；同日 12th Lancers 越過比利時邊界（"crossed the western frontier of Belgium" `ellis-3.txt:48`） |
| 5/13 | Command Post（指揮所） | Renaix（Ronse） | 3.602 | 50.748 | Nom | 戈特戰報：「13 日把指揮所前移到 Renaix」。**我沒有取得戰報全文，這句只來自搜尋結果摘要，未逐字驗證** | B | 見「未證實的線索」；另一說見下一筆 |
| 5/13（5/12–15 皆然） | Dyle 河防線（Wavre 至 Louvain，約 17 英里） | 中點在 Wavre 與 Leuven 之間 | 4.656 | 50.798 | Nom（Wavre 4.610,50.717；Leuven 4.701,50.879，取中點） | "force holding approximately seventeen miles of the Dyle, from Wavre to" `ellis-3.txt:170`（下一行是 Louvain） | A | Ellis 說前線三個師（2、1、3 師），4、48 師支援 |
| 5/15 | Command Post（指揮所） | Lenneck St Quentin（Sint-Kwintens-Lennik，Brussels 西） | 4.153 | 50.806 | Nom | "Gort, who had established his Command Post at Lenneck St Quentin" `ellis-3.txt:807` | A | 同段是 5/15 下午法 1 軍被突破的消息；與 Renaix 一說的先後關係不確定（Ellis 沒給搬遷日） |
| 5/15–16 夜 | Wavre 段撤出 Dyle | Dyle 線 | — | — | — | "The Wavre sector of the Dyle was evacuated on the night" `ellis-3.txt:814`（下一行 "of the 15th/16th"） | A | |
| 5/16–17 夜 | 預定撤到 Senne 線（Charleroi–Brussels–Willebroeck 運河） | Brussels | 4.331 | 50.835 | NE | "Charleroi–Brussels–Willebroeck" `ellis-4.txt:24`；"Night of 16th/17th" `ellis-4.txt:22` | B | 這是法軍 Billotte 擬的撤退計畫；實際 5/17 見下一筆 |
| 5/17 | 英軍前線已退到 Senne | Brussels 一帶 | 4.331 | 50.835 | NE | "however the British front had been withdrawn to the Senne" `ellis-4.txt:202` | A | 地點只能給城市，因為 Ellis 只寫河名 |
| 5/17–18 夜 | 預定撤到 Dendre 線（Maubeuge–Mons–Ath–Dendre） | 取 Mons 與 Gent 的中點 | 3.820 | 50.738 | NE（Mons 3.939,50.446；Gent 3.700,51.030，取中點） | "Maubeuge–Mons–Ath–River" `ellis-4.txt:29`；"Night of 17th/18th" `ellis-4.txt` 該行前一行 | B | 中點是我算的近似，Dendre 線 BEF 實際守的是 Ath 以北到 Dendermonde |
| 5/18 | Command Post 退回 | Wahagnies | 3.032 | 50.488 | Nom | 戈特戰報：「18 日晚把指揮所從 Renaix 退回 Wahagnies」。**同樣只來自搜尋摘要，未逐字驗證**；Ian Hay 1941 年一書另有一句 "Lord Gort resumed his former headquarters at Wahagnies"（我在網路文字檔讀過，檔案已刪，未保留） | B | 見「未證實的線索」 |
| 5/18–19 | 開始撤向 Escaut | Escaut 線 | — | — | — | "withdrawal to the Escaut had begun during the 18th" `ellis-4.txt:540` | A | |
| 5/19 | GHQ 後方部分從 Arras 退到 | Hazebrouck | 2.536 | 50.723 | Nom | "What remained of General Headquarters at Arras moved back" `ellis-4.txt:383`；"to Hazebrouck on the following day" `ellis-4.txt:384` | A | 原文接著說「也就是 19 日」 |
| 5/19–22 | Escaut 防線（約 30 英里） | Tournai 一帶（取為線中點） | 3.388 | 50.606 | Nom | "to hold the thirty-mile sector of the Escaut" `ellis-5.txt:89` | B（防線長度是 A，中點是我估） | 5/22 是在 Escaut 的最後一日（見 5/22 筆） |
| 5/20 | Command Post | 地點 Ellis 沒寫 | — | — | — | Ironside 到達："arrived at the" `ellis-5.txt:451`（原文 5/20 清晨抵達 Command Post，未寫地名） | — | 查不到 |
| 5/21 | Command Post | Premesques | 2.953 | 50.656 | Nom | "to the Command Post at Premesques" `ellis-7.txt:311` | A | 同段在談 5/21 Weygand 到 Ypres 開會、van Overstraeten 去找戈特 |
| 5/21 | Billotte（法第 1 集團軍群）司令部 | Lens | 2.832 | 50.429 | Nom | "General Billotte at his headquarters in Lens" `ellis-6.txt:42` | A | 順帶記錄，非 BEF |
| 5/22 夜 | 撤離 Escaut，回邊境舊陣地 | 邊境線 | — | — | — | "It was to be the last day on" `ellis-7.txt:596`；"withdrawal to the old frontier positions which had been ordered was" `ellis-7.txt:601` | A | |
| 5/23–24 | 縮短後的邊境防線 Bourghelles 至 Halluin（Lys 河畔） | 線中點在 Lille 東側邊境一帶 | 3.078 | 50.652 | NE（Lille；Halluin 與 Bourghelles 我沒查到座標，中點用 Lille 近似） | "shortened front, which followed the frontier defences from Bourghelles" `ellis-8.txt:15`（下一行 "to Halluin on the Lys"） | B | 由 I 軍（42、1 師）與 II 軍（3、4 師）守 |
| 5/25 | Dill 的電報：BEF 守 87 英里 | Dunkirk–St Omer–Aire–Béthune–Carvin–Raches 運河線＋邊境線 | — | — | — | "Line runs Dunkirk St Omer Aire Bethune Carvin Raches then French First" `ellis-9.txt:632` | A | 說明 5/25 BEF 西面、南面都是防線，不是單一直線 |
| 5/26 | GHQ | Premesques | 2.953 | 50.656 | Nom | E5 圖上 GHQ 方塊標 "Premesques"；佐證："Headquarters had left Premesques that afternoon," `ellis-13.txt:236`（指 5/27） | A | 圖 E5 是 Ellis 官方圖 |
| 5/27 | GHQ 午後離開 Premesques，夜宿 | Houtkerque | 2.596 | 50.877 | Nom | "the night at Houtkerque and on the 28th were established at La Panne in" `ellis-13.txt:238` | A | E6 圖上 GHQ 標在 Wormhoudt 以北、Bergues 以南一帶，與 Houtkerque 方位大致相符（圖上沒有地名字，僅方塊） |
| 5/28 | Lys 後撤完成，前線退到 Dunkirk 橋頭堡 | — | — | — | — | "that the retreat to the Lys had been" `ellis-13.txt:17`（後接 "practically completed during the night"） | A | |
| 5/28 | Blanchard 上午 11 點到戈特的總部（Houtkerque） | Houtkerque | 2.596 | 50.877 | Nom | "at Houtkerque at about 11 a.m." `ellis-13.txt:508`（引戈特戰報） | A | |
| 5/28 | GHQ 午後到達 | La Panne（De Panne） | 2.592 | 51.099 | Nom | "had arrived at La Panne on the afternoon" `ellis-14.txt:177`；"the night at Houtkerque and on the 28th were established at La Panne in" `ellis-13.txt:238` | A | E8 圖上 GHQ 方塊畫在 La Panne 與 Nieuport-Bains 之間，文字是 La Panne |
| 5/28 | 橋頭堡周界：Dunkirk–Bergues–Warhem | 周界中點約在 Dunkirk 東南 | 2.45 | 51.00 | Nom（Dunkerque 2.377,51.035；Bergues 沒查到座標，此處為估計） | "perimeter from Dunkirk through Bergues to Warhem" `ellis-13.txt:651` | B | |
| 5/30 | GHQ | La Panne | 2.592 | 51.099 | Nom | E10 圖上 "GHQ" 標在 La Panne 旁 | A（圖＋文字） | |
| 5/31 | 戈特交出指揮並離開 | — | — | — | — | "headquarters closed down and Lord Gort and the staff who had remained" `ellis-15.txt:737` | A | 日期：該章標題是 30–31 May，原文前後是 31 日晚 |
| 6/1 | BEF 縮在 Dunkirk 東半邊小角落，約 39,000 人 | Dunkerque | 2.377 | 51.035 | Nom | "June the 1st about 39,000 of the British" `ellis-16.txt:23` | A | E11 圖上英軍守 Bergues 運河南面與 Furnes 運河 |
| 6/3 | 最後的英軍撤離（凌晨 3 點） | Dunkerque | 2.377 | 51.035 | Nom | "there were no more British troops to be brought away" `ellis-16.txt:355` | A | BEF 在這之後就從地圖上消失；Operation Dynamo 6/4 下午正式結束："Operation Dynamo was officially ended" `ellis-16.txt:414` |

BEF 小計：A 22 筆、B 6 筆（含兩筆戈特戰報二手摘要）、查不到 1 筆（5/20 指揮所地名）。

**英軍進入／離開**：進入比利時 5/10 下午 1 點（`ellis-3.txt:48`）；離開：5/28 起撤向 Dunkirk，最後一批 6/3 凌晨（`ellis-16.txt:355`）。

---

### 三、法國第 7 集團軍（Giraud；5/16 後 Frère）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 | Dunkerque 與 Gravelines 之間的海岸 | 2.38 | 51.03 | Nom（Dunkerque） | 讀自圖 10：方框 "SEVENTH GIRAUD" 在 Calais 與 Dunkirk 之間靠海處 | B | 開戰部署，法軍預備前進到 Scheldt 河口 |
| 5/10–11 | 前進到 Scheldt 河口 | 方向：往 Antwerp、Breda | — | — | — | "French Seventh Army advancing to the" `ellis-3.txt:174`（下一行 "mouth of the Scheldt had six infantry divisions…"） | A | 無日期，指全軍的任務 |
| 5/11 | 機械化部分進到 Tilburg–Best 一線 | Tilburg | 5.066 | 51.586 | Nom | "Motorized parts of the seventh French Army, which had reached the line Tilburg -" `doorman.txt:2158`；"Meanwhile mechanized parts of the seventh French Army, after marching" `doorman.txt:1969`（下一行："through Belgium, had reached North Brabant on the 11th May"） | A | 只指機械化部分，不是全軍司令部；當晚往西退向 Breda（Breda 4.776,51.589） |
| 5/13 | 前方部隊在 Antwerp 東北 | Antwerp 東北 | 4.41 | 51.22 | NE（Antwerpen） | "Morning reports: Most important: Elements of the Seventh French Army," `halder.txt:13488`（接 "identified northeast of Antwerp"） | B | Halder 得到的是空偵報告，指「部分部隊」 |
| 5/13–16 | 位置：Antwerp–Ghent 之間 | — | 4.0 | 51.15 | 讀圖 11：方框 "SEVENTH" 在 Ghent 與 Antwerp 之間偏西 | | B | 圖 11 說明："Units of Seventh Army surrendered 17 May"（Walcheren 殘部） |
| 5/16 | 主力南調，改走 BEF 背後往南缺口 | — | — | — | — | "all but two divisions of General Giraud's" `ellis-4.txt:101`（下一行 "French Seventh Army were being moved in rear of the British"） | A | 這句 Ellis 仍稱 Giraud's Seventh Army；5/15 Billotte 已建議派 Giraud 去接第 9 集團軍（見第四節），兩說的指揮權交接日不確定 |
| 5/17 | 前方殘部投降 | Walcheren | — | — | — | 讀圖 11 說明框 "Units of Seventh Army surrendered 17 May" | B | 單一來源（圖）；Ellis 沒寫這句 |
| 5/17 | Halder 的總評 | — | — | — | — | "Final reduction of the Seventh French, the British and the First" `halder.txt:14081` | B | 德方認為第 7 軍還算一支獨立力量 |
| 5/20–22 | 在 Somme 以南重編，Georges 命令仍賦予其攻擊任務 | Somme 以南 | — | — | — | "offensive role allotted to the Seventh Army" `ellis-7.txt:535`（後接 "[which had been reformed south of the Somme]"） | A | 日期是第 7 章涵蓋的 5/20–22 |
| 5/21 | 圖上番號方框 "SEVENTH (-) FRERE" | Noyon 與 La Fère 之間（Oise 河、Chauny 一帶） | 3.16 | 49.57 | 讀圖 12，Chauny 3.219,49.615、Noyon 3.000,49.581（Nom）內插 | 讀自圖 12：方框 "SEVENTH (−) FRERE" 在 Oise 河與 Noyon／La Fère 之間 | B | 指揮官已是 Frère；"(−)" 表示兵力已減 |
| 6/4 | 圖上番號方框 "SEVENTH" | Noyon 與 Ham 之間 | 3.00 | 49.58 | Nom（Noyon） | 讀自圖 13 | B | Somme–Oise 線 |

法 7 小計：A 5 筆、B 7 筆。**缺**：5/18、5/24、5/28、6/1 沒有單獨資料。

---

### 四、法國第 9 集團軍（Corap；5/15 後 Giraud）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "NINTH CORAP" | Givet 與 Mézières 之間（Meuse 西岸，Charleville–Rocroi 一帶） | 4.72 | 49.77 | Nom（Charleville-Mézières 4.721,49.774） | 讀自圖 10：方框在 Givet 與 Mézières 之間 | B | 注意開戰時它的位置只是部署區，當時還在往前移動 |
| 5/10–12 | 兵力與正面 | Meuse，正面超過 50 英里 | — | — | — | "of over fifty miles" `ellis-3.txt:203`（前文 "the Ninth Army held a front"） | A | 七個步兵師＋兩個輕騎兵師 |
| 5/12–13 | 前哨退過 Meuse 西岸；第 9 軍的前移尚未完成 | Meuse（Dinant–Sedan） | — | — | — | "French Ninth Army had retired to the west of the Meuse" `ellis-3.txt:333` | A | 德軍 13 日在 Sedan、Dinant 築橋頭 |
| 5/13 | 德方研判它負責守 Namur 以南的 Meuse | Meuse 沿線（Namur 與 Sedan 中點） | 4.91 | 50.09 | NE（Namur 4.87,50.47；Sedan 4.943,49.70 Nom，取中點） | "French Ninth Army has the mission of hold" `halder.txt:13498`（下一行 "ing Meuse south of Namur…"） | B | 德方推測，不是法方資料 |
| 5/14 | 第 9、第 2 集團軍交界混亂 | Meuse | — | — | — | "stop-gap front had no cohesion on the morning of the 14th" `ellis-3.txt:536` | A | |
| 5/15 | 瓦解開始：Billotte 向 Gamelin 報告 | — | — | — | — | "'the Ninth Army is in a critical situation: all its front" `ellis-4.txt:98`（下一行 "is pushed back'"）；同段建議派 Giraud 接手 | A | 因此換將發生在 5/15；Ellis 沒寫 Corap 被撤的字 |
| 5/16 | 圖上番號方框 "NINTH CORAP" | Philippeville 與 Hirson 之間 | 4.30 | 50.05 | 讀圖 11：Philippeville（約 4.54,50.20，圖上估計，未查與 Hirson（4.084,49.92 Nom）內插 | 讀自圖 11 | B | 圖 11 仍寫 CORAP，圖 12 才改 GIRAUD，兩圖不同步 |
| 5/17 | 殘部試圖在 Sambre 重建防線 | Landrecies 以南 | — | — | — | "remnants of the Ninth Army tried, without" `ellis-4.txt:239` | A | |
| 5/21 | 圖上番號方框 "NINTH GIRAUD" | Cambrai 與 Hirson 之間、Oise 上游 | 3.82 | 50.00 | 讀圖 12：Cambrai（3.235,50.176）、Hirson（4.084,49.92）內插 | 讀自圖 12 | B | 此時指揮官已是 Giraud |
| 5/24 起 | 圖 13 沒有法第 9 集團軍的方框 | — | — | — | — | 圖 13 只畫法軍 Tenth、Seventh、Sixth、Second 等 | B | **瓦解／解散日期：查不到**。只知 5/21 還在圖上、5/24–6/4 的圖上沒有 |

法 9 小計：A 5 筆、B 5 筆。**缺**：瓦解的確切日期、Giraud 接手日的原文（只有 Billotte 推薦的一句）。

---

### 五、法國第 1 集團軍（Blanchard；5/24 後 Prioux）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "FIRST BLANCHARD" | Cambrai 與 Valenciennes 之間 | 3.35 | 50.27 | NE／Nom：Cambrai（3.235,50.176）；讀圖 10 方框在 Arras 與 Cambrai 地名上方，偏東 | 讀自圖 10 | B | 開戰部署，之後前進到比利時 Gembloux 缺口 |
| 5/13 | 法軍騎兵軍在 Gembloux 缺口一帶，被迫後退 | Wavre 與 Namur 之間 | 4.74 | 50.59 | Nom（Wavre）、NE（Namur）取中點 | "Meanwhile the French Cavalry Corps, preceding the First" 的同義句見 `belgium-4.txt:149`（"while the Prioux Cavalry Corps, preceding the First French"）；Ellis：事件在 `ellis-3.txt:542` | B | 騎兵軍在步兵軍之前，不等於集團軍司令部 |
| 5/15 | 被突破的消息；正面被打出 5,000 碼缺口 | Dyle 南段 | — | — | — | "French First Army on our" `ellis-3.txt:804`（"…immediate right had been heavily engaged and that a 5,000-yard breach had been made in their front"） | A | |
| 5/16 | 圖上番號方框 "FIRST" | Mons 與 Charleroi 之間 | 4.20 | 50.43 | NE（Mons 3.939,50.446；Charleroi 4.45,50.42 取中點） | 讀自圖 11 | B | |
| 5/21 | 圖上番號方框 "FIRST" | Valenciennes 一帶（Douai 以東） | 3.51 | 50.40 | 讀圖 12：Douai（3.08,50.368）、Maubeuge 方向內插 | 讀自圖 12 | B | |
| 5/24 | Blanchard 升任第 1 集團軍群司令，Prioux 接第 1 集團軍 | — | — | — | — | "General Prioux succeeded him in command of the French First Army" `ellis-9.txt:469` | A | Ellis 的日期是 24 日；Brief 寫「5/25 後」，**C：Ellis 說 24 日**，建議採 24 日 |
| 5/25 | Dill 電報：法第 1 軍守 Denain–St Amand–Bourghelles | 邊境南段 | — | — | — | "Line runs Dunkirk St Omer Aire Bethune Carvin Raches then French First" `ellis-9.txt:632`（後接 "Army holds Denain–St Amand–Bourghelles"） | A | |
| 5/26 | 圖上番號方框 "FIRST ARMY" | Seclin 與 Orchies 之間（Lille 南） | 3.03 | 50.55 | Nom（Seclin 3.025,50.545） | 讀自 E5 | B | |
| 5/27 | Prioux 下令「不考慮撤到 Lys」 | — | — | — | — | "General Prioux, commanding the French First Army" `ellis-12.txt:746` | A | |
| 5/28 | 只有 III 軍與騎兵軍退到 Lys，其餘仍在 Lille 一帶，幾乎被圍 | Lille | 3.078 | 50.652 | NE | "rest were still in the Lille area nearly surrounded by German" `ellis-13.txt:483` | A | 同日 Prioux 回覆不打算再動："General Prioux, now in command of the French 1st Army" `ellis-13.txt:525` |
| 5/29 | 德軍占領 Lille | Lille | 3.078 | 50.652 | NE | "Even now, with Lille, Roubrix, Tourcoing in our" `halder.txt:15934`（OCR 把 Roubaix 拼成 Roubrix；下一行 "hands, the enemy is still fighting"） | A | 這是第 1 集團軍在 Lille 被圍的終點；正式投降日期查不到（見未證實線索） |
| 5/30 | 德方列出 Lille 口袋 | Lille | 3.078 | 50.652 | NE | "Western pocket around . Lille . 8 Divs, plus 1 Armd, Div, (SS" `halder.txt:16045` | A | |
| 6/1 以後 | 圖 11（E11）上已無第 1 集團軍 | — | — | — | — | E11 | B | |

法 1 小計：A 7 筆、B 7 筆。**缺**：Lille 圍城的正式投降日與司令部位置（Ellis 與 Halder 都沒寫第 1 集團軍司令部在哪）。

---

### 六、法國第 2 集團軍（Huntziger）

Ellis 對第 2 集團軍只講過部署與 5/14 的狀態，沒有司令部地點。

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "SECOND HUNTZIGER" | Sedan 以南 | 5.16 | 49.61 | Nom（Sedan 4.943,49.703；Montmédy 5.367,49.519 取中點） | 讀自圖 10；兵力部署見 "The Second Army holding about forty" `ellis-3.txt:199`（"miles had five infantry divisions between Longwy and Sedan"） | B（兵力是 A，位置是讀圖） | |
| 5/14 | 與第 9 集團軍交界混亂 | Sedan 一帶 | 4.94 | 49.70 | Nom | "stop-gap front had no cohesion on the morning of the 14th" `ellis-3.txt:536` | A | |
| 5/15 | 德方判斷它撐不住 | — | — | — | — | "Army apparently cannot stand up to our onslaught." `halder.txt:13660`（前一行 "Second"） | B | 德方判斷，OCR 有斷行 |
| 5/16 | 圖上番號方框 "SECOND" | Rethel 與 Stonne 之間 | 4.66 | 49.61 | 讀圖 11：Rethel（4.367,49.509）、Sedan（4.943,49.703）內插 | 讀自圖 11 | B | |
| 5/21 | 圖上番號方框 "SECOND" | Stonne 與 Montmédy 以西、Meuse 南岸 | 5.04 | 49.43 | 讀圖 12 | 讀自圖 12 | B | |
| 6/4 | 圖上番號方框 "SECOND" | Montmédy 一帶（Meuse 西岸，Maginot 線西端） | 5.37 | 49.52 | Nom（Montmédy） | 讀自圖 13 | B | 同圖 13 出現 "4 HUNTZIGER"，表示 Huntziger 已升任集團軍群司令，Second Army 換人；**接任者查不到** |

法 2 小計：A 1 筆、B 5 筆。**缺**：5/18、5/24、5/28、6/1。

---

### 七、德軍第 18 集團軍（Küchler，B 集團軍群）

德軍五個集團軍幾乎只能靠讀圖；Halder 只給任務與重新編組的文字。

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "EIGHTEENTH KUECHLER" | 荷德邊境，Goch 與 Gennep 之間 | 6.18 | 51.62 | 讀圖 11（箭頭自 Goch 附近出發）；圖 10 方框在須德海東側德國境內，位置略偏東北 | 讀自圖 10、11 | B | 攻荷蘭 |
| 5/12 | 指令 | — | — | — | — | "Eighteenth Army according to plan." `halder.txt:13368` | B | 沒有地點 |
| 5/16 | 圖上番號方框 | 同 5/10（圖 11 方框未動，箭頭到 Moerdijk、Breda） | 6.18 | 51.62 | 讀圖 11 | 讀自圖 11 | B | 荷蘭 5/14 投降（圖 11 說明框） |
| 5/21 | 圖上番號方框 "EIGHTEENTH KUECHLER" | Breda 與 Antwerp 之間（Peel 沼地以西） | 4.76 | 51.38 | 讀圖 12：Brussels（4.331,50.835）、Namur（4.87,50.47）校準 | 讀自圖 12 | B | |
| 5/24 | OKH 圖 "18." 方框 | Brugge 以北 | 3.23 | 51.22 | NE（Brugge；標記在其北偏東） | 讀自 E14：標有 "18." 與 Army HQ 符號 | B | E14 是 OKH 原圖翻印 |
| 5/28 | 圖上文字 "EIGHTEENTH ARMY" | Brugge 與 Eeklo 之間 | 3.30 | 51.20 | 讀自 E8 | 讀自 E8（右上） | B | |
| 5/29–31 | 前進到 Nieuwpoort–Furnes 一線，進攻 Dunkirk 東面 | Furnes（Veurne） | 2.662 | 51.072 | Nom | 讀自 E9、E10、E11（"EIGHTEENTH ARMY" 在 Furnes–Nieuwpoort 之北） | B | |
| 5/31 | 第 18 集團軍司令部正式接管圍攻 Dunkirk 的指揮 | Dunkirk 方向 | — | — | — | "Regrouping of our forces has started. AHq 18 has formally" `halder.txt:16083`（下一行 "taken over command…"） | A | 原文 AHq 18 即 Army Headquarters 18 |
| 6/4 | 圖上番號方框 "EIGHTEENTH" | Nieuwpoort–Ostend 與 Terneuzen 之間 | 3.50 | 51.25 | 讀圖 13 | 讀自圖 13 | B | 比利時 5/28 投降後，它推到海岸 |

德 18 小計：A 1、B 8。**缺**：5/18、5/21 以外的逐日。Halder 還有一筆 5/15 "Eighteenth Army could possibly be reassigned to right wing."（`halder.txt:13785`），實際沒有調動。

---

### 八、德軍第 6 集團軍（Reichenau，B 集團軍群）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "SIXTH REICHENAU" | Maastricht 東北，Aachen 與 Roermond 之間 | 6.10 | 51.00 | 讀圖 11，Maastricht（5.677,50.853 NE） | 讀自圖 10、11 | B | |
| 5/10 | 指令：強攻 Maastricht | Maastricht | 5.677 | 50.853 | NE | "Maastricht, all bridges blown up. Order to sixth Army to force" `halder.txt:13089`（OCR：sixth 小寫） | A | Halder 5/10 |
| 5/16 | 圖上番號方框 | 同 5/10 | 6.10 | 51.00 | 讀圖 11 | 讀自圖 11 | B | 箭頭已過 Louvain |
| 5/21 | 圖上番號方框 "SIXTH REICHENAU" | Wavre 與 Hannut 之間 | 4.84 | 50.68 | 讀圖 12：Wavre（4.61,50.717 Nom） | 讀自圖 12 | B | |
| 5/24 | OKH 圖 "6." 方框 | Leuven 以東（Brussels 東偏北） | 4.70 | 50.88 | Nom（Leuven） | 讀自 E14 | B | |
| 5/28 | 圖上文字 "SIXTH ARMY" | Courtrai（Kortrijk）與 Menin 之間 | 3.27 | 50.83 | Nom（Kortrijk 3.266,50.828） | 讀自 E8、E5 | B | 在 Lys 河前線，Lille 一帶與第 4 集團軍糾纏："troops of the Fourth Army (Army Group A) becoming entangled with those of the Sixth Army" `ellis-13.txt:845-846`（引德方日誌，含 "In the Lille area there was chaos"） |
| 6/1 | 圖上文字 "SIXTH ARMY" | Soex 與 Hondschoote 一帶（E11 下緣，X Corps） | 2.55 | 50.95 | 讀自 E11（X Corps 在 Soex 附近） | 讀自 E11 | B | 沒有查地名座標，為估計 |
| 5/31–6/1 | 與第 4、9、2 集團軍重新編組，接管南面新戰線 | 南調 | — | — | — | "Regrouping is making good strides. Fourth, Sixth, Ninth and" `halder.txt:16132`（接 "Second Armies will take over their sectors by noon tomorrow, next to Twelfth and Sixteenth Armies"） | A | 6/1 中午前完成接防；"AGp, B will then assume command on 2 June, 1200" |
| 6/4 | 圖上番號方框 "SIXTH" | Kortrijk 與 Oudenaarde 一帶 | 3.40 | 50.85 | 讀圖 13 | 讀自圖 13 | B | 圖 13 方框仍在比利時，但 Halder 說已在調南；圖與文字不同步，**不確定哪一個反映 6/4 的實際位置** |

德 6 小計：A 2、B 8。

---

### 九、德軍第 4 集團軍（Kluge，A 集團軍群）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "FOURTH KLUGE" | Eifel 北段，Monschau 與 St Vith 之間 | 5.90 | 50.45 | 讀圖 11 | 讀自圖 10、11 | B | |
| 5/10 | 進展 | — | — | — | — | "Fourth Army advancing according to plan. Road blocks numerous," `halder.txt:13086`（OCR：Fourth 大寫） | A | 沒有地點 |
| 5/16 | 圖上番號方框 | Marche 一帶（Dinant 以東） | 5.50 | 50.30 | 讀圖 11 | 讀自圖 11 | B | |
| 5/15 | Halder：第 4 集團軍沿 Charleroi–Mons–Peruwelz–Tournai 邊界線往西推進 | Charleroi–Tournai 線 | 3.92 | 50.51 | NE（Charleroi 4.45,50.42）、Nom（Tournai 3.388,50.606）取中點 | "Fourth Army will push on westward along the boundary line" `halder.txt:13679`（下一行 "Charleroi — Mons - Peruwelz - Tournai"） | B | 這是任務線，不是當日位置 |
| 5/21 | 圖上番號方框 "FOURTH KLUGE" | Philippeville 一帶 | 4.68 | 50.20 | 讀圖 12 | 讀自圖 12 | B | |
| 5/24 | OKH 圖 "4." 方框 | Cambrai 東南 | 3.24 | 50.18 | Nom（Cambrai） | 讀自 E14：方框 + 箭頭在 Cambrai、Peronne 之間 | B | |
| 5/28 | 圖上文字 "FOURTH ARMY" | Béthune 與 Lens 之間 | 2.70 | 50.48 | 讀自 E8（標籤在 Béthune 東南） | 讀自 E8 | B | |
| 5/31–6/1 | 重新編組，轉到南面新戰線 | — | — | — | — | "Regrouping is making good strides. Fourth, Sixth, Ninth and" `halder.txt:16132` | A | |
| 6/4 | 圖上番號方框 "FOURTH" | Arras 一帶 | 2.783 | 50.283 | NE（Arras） | 讀自圖 13 | B | 同上，圖與 Halder 文字有落差 |

德 4 小計：A 2、B 7。

---

### 十、德軍第 12 集團軍（List，A 集團軍群）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "TWELFTH LIST" | Bastogne 北，Ardennes | 6.00 | 50.17 | 讀圖 11 | 讀自圖 10、11 | B | |
| 5/13 | Halder：第 12 集團軍右翼懸空，與第 4 集團軍之間有缺口 | Meuse | — | — | — | "Right flank of Twelfth Army somewhat dangling in the air. Gap to" `halder.txt:13516`（接 "Fourth Army still open"） | A | 沒地名 |
| 5/15 | 任務：經 Signy-le-Petit–Signy-l'Abbaye 到 La Fère–Rethel 一線 | La Fère 與 Rethel 中點 | 3.87 | 49.59 | Nom（La Fère 3.366,49.663；Rethel 4.367,49.509 取中點） | "Twelfth Army' pushing through Signy-le-Pet it - Signy JL* Abbaye gain" `halder.txt:13690`（OCR 破碎，接 "line La Fere - Rethel"） | B | 任務線，不是當日位置 |
| 5/16 | 圖上番號方框 | Sedan 以西 | 4.57 | 49.64 | 讀圖 11（方框在 Mézières 以南） | 讀自圖 11 | B | |
| 5/21 | 圖上番號方框 "TWELVE LIST" | Mézières 以南，Rethel 與 Sedan 之間 | 4.57 | 49.64 | 讀圖 12 | 讀自圖 12 | B | |
| 5/31–6/1 | 與 Sixteenth 守原來的南面防線 | Aisne 北岸 | — | — | — | "next to Twelfth and Sixteenth Armies, which were there before," `halder.txt:16134`（OCR 原文 "before,,"） | A | 它們從頭到尾在南面，沒有調動 |
| 6/4 | 圖上番號方框 "TWELFTH" | Rethel 與 Sedan 之間 | 4.66 | 49.61 | 讀圖 13（Rethel 4.367,49.509；Sedan 4.943,49.703） | 讀自圖 13 | B | |

德 12 小計：A 2、B 5。

---

### 十一、德軍第 16 集團軍（Busch，A 集團軍群）

| 日期 | 指什麼 | 地點 | lon | lat | 座標來源 | 引文／讀圖 | 可信度 | 備註 |
|---|---|---|---|---|---|---|---|---|
| 5/10 | 圖上番號方框 "SIXTEENTH BUSCH" | Luxembourg 北，Bitburg 西 | 6.00 | 49.86 | 讀圖 11（Bitburg 6.525,49.973 Nom） | 讀自圖 10、11 | B | |
| 5/10 | 邊境橋梁報告 | — | — | — | — | "Sixteenth Army reports: Border bridges were" `halder.txt:13066`（接下行） | A | 無地名 |
| 5/13 | 右翼已到 Meuse | Meuse | — | — | — | "Sixteenth Army has made very good advance; right wing is already" `halder.txt:13522`（接 "at Meuse river with sufficient depth"） | A | |
| 5/15 | 任務：右翼轉入 Montmédy–Rethel 線 | Montmédy 與 Rethel 中點 | 4.87 | 49.51 | Nom（Montmédy 5.367,49.519；Rethel 4.367,49.509 取中點） | "Sixteenth Army must turn out right wing into line Montmldy— Rethel*" `halder.txt:13693`（OCR 把 Montmédy 拼成 Montmldy） | B | 任務線 |
| 5/16 | 圖上番號方框 | Arlon 北 | 5.80 | 49.80 | 讀圖 11 | 讀自圖 11 | B | |
| 5/21 | 圖上番號方框 "SIXTEENTH BUSCH" | Arlon 一帶 | 5.70 | 49.69 | NE（Arlon 5.817,49.683）；讀圖 12 | 讀自圖 12 | B | |
| 5/31 | 守原防線，Halder 記到參加 5/31 在 Bad Schwalbach 的 C 集團軍群會議 | — | — | — | — | "next to Twelfth and Sixteenth Armies, which were there before,," `halder.txt:16134` | A | |
| 6/4 | 圖上番號方框 "SIXTEENTH" | Virton–Montmédy 一帶 | 5.50 | 49.55 | 讀圖 13（Montmédy 5.367,49.519 Nom） | 讀自圖 13 | B | |

德 16 小計：A 4、B 5。

---

### 十二、部隊消失／離開地圖的日期（附引文）

| 部隊 | 事件 | 日期 | 引文／出處 | 可信度 |
|---|---|---|---|---|
| 法第 9 集團軍 | 5/15 前線潰敗，Billotte 建議換 Giraud；5/17 殘部試圖在 Sambre 重建防線；5/21 圖 12 仍畫在 Oise 上游；5/24 起圖 13 無此番號 | 5/15–5/24 | `ellis-4.txt:98`、`ellis-4.txt:239`；圖 12、圖 13 | B（解散日查不到） |
| 法第 7 集團軍 | 5/16 除兩個師外全部南調；5/17 Walcheren 殘部投降；5/20–22 在 Somme 以南重編 | 5/16–5/22 | `ellis-4.txt:101`；圖 11 說明框；`ellis-7.txt:535` | A（南調）／B（Walcheren 投降） |
| 法第 1 集團軍 | 5/28 主力仍在 Lille 附近幾乎被圍；5/29 德軍占 Lille；5/30 Halder 稱 Lille 口袋 8 師 | 5/28–5/30 | `ellis-13.txt:483`、`halder.txt:15934`、`halder.txt:16045` | A |
| BEF | 6/3 凌晨最後英軍上船 | 6/3 | `ellis-16.txt:355` | A |
| 德第 4、6、9、2 集團軍 | 5/31 起調往南面新戰線（Fall Rot 準備），6/1 中午前接防；B 集團軍群 6/2 12:00 接掌 | 5/31–6/2 | `halder.txt:16132` | A |
| 德第 18 集團軍 | 5/31 接管 Dunkirk 圍攻指揮；Halder 6/1 記載沒有列在南調名單內 | 5/31 | `halder.txt:16083`、`halder.txt:16132`（名單只有 Fourth、Sixth、Ninth、Second） | A（接管）／B（「沒調」是從名單推的） |

---

### 十三、來源一覽

- `ellis-3.txt` 至 `ellis-16.txt`（Ellis 官方戰史第 3–16 章，HyperWar）；`doorman.txt`、`halder.txt`、`belgium-4.txt`。
- 圖：`maps/usma10.jpg`、`usma11.jpg`、`usma12.png`、`usma13.jpg`、`ellis-map-1.jpg`、`ellis-map-2.jpg`（開了未用）、`ellis-map-5/6/8/9/10/11.jpg`、`ellis-map-14.jpg`（皆實際打開看過）。USMA 圖來源與授權疑慮見 `sources-maps.md`。
- 座標：Natural Earth（Arras、Lille、Mons、Brussels、Charleroi、Namur、Gent、Brugge、Antwerpen、Maastricht、Arlon 等）；其餘 Nominatim（結果存於 `…/工作暫存區/tmp/geo_armies.json`）。Nominatim 後半段被限流（HTTP 629），沒查到：Aachen、Halluin、Bourghelles、Bergues、Gembloux、Dinant，這幾處我改用鄰近已查地名或圖內插，上表已註明。
- 網路：搜尋結果摘要（戈特戰報 London Gazette issue 35305 的句子）與 Ian Hay《The Battle of Flanders 1940》（fadedpage 文字檔，我讀完就刪，未保留）。

### 十四、未證實的線索

- 戈特戰報（London Gazette issue 35305）：「13 日把指揮所前移到 Renaix」「18 日晚把指揮所從 Renaix 退回 Wahagnies」「27 日午後 GHQ 從 Premesques 到 Houtkerque（Poperinghe 西北西 6 英里）」。以上三句來自搜尋結果摘要，我用 WebFetch 讀 PDF 沒有文字層，沒能逐字驗證，**使用前請自己打開 Gazette PDF 核對**。Houtkerque 那句和 Ellis `ellis-13.txt:238` 一致，已當 A 用；Renaix、Wahagnies 兩句只當 B。
- Lennick St Quentin 的指揮所，Ellis 只在 5/15 的段落提到（`ellis-3.txt:807`）；它和 5/13 Renaix 的先後、5/16–17 戈特實際在哪，我沒查到。
- 我的記憶（未找到出處）：法第 1 集團軍在 Lille 的正式投降是 5/31 至 6/1；Giraud 在 5/19 附近被俘。兩項請另查。
- 法第 9 集團軍何時正式解散、Second Army 在 Huntziger 升任後由誰接掌：查不到。
- 德軍第 18 集團軍司令部、Second（德第 2）集團軍的實際位置：沒找到文字來源，圖上只有番號方框。
- 圖 13 的德方框（Fourth、Sixth 仍在比利時／Arras）和 Halder 6/1 已經接防南面戰線的說法不一致；我認為圖 13 是 6/4 之前各軍最後所在位置的混合標示，不是 6/4 當天的快照，這個判斷未驗證。

---

## 第三部分：荷蘭與比利時

查證日期：2026-11-28。範圍：荷蘭陸軍（5/10–5/17）、比利時陸軍（5/10–5/28）。
引文格式：「逐字引文」（檔案:行號），檔案在 `工作暫存區的 src/`；引文與行號已由程式逐條對檔案驗證過（見文末「驗證紀錄」）。

可信度：A＝文字來源（Doorman、比利時官方報告、Ellis、Halder）寫明；B＝讀圖、間接、僅維基百科，或座標是我用端點算出的中點；C＝來源彼此不同。

### 先講結論與要小心的地方

1. 荷蘭的 Doorman 全書**沒有寫出荷軍總司令部的所在地**。能直接引的只有「政府中樞在海牙」與「海牙組的參謀部在 Wateringen」。「總司令部在海牙」這一點，我只有網路搜尋摘要（tracesofwar 的紀念牌條目，該頁 403 被擋、沒讀到全文），所以位置表標 B。
2. Doorman 與 Ellis **都沒有寫投降簽署的時刻**，也沒寫鹿特丹轟炸的鐘點。只有「5/14 下午鹿特丹被炸」「5/14 下午放下武器」。簽署地點與時間列在「未證實的線索」。
3. 比利時官方報告把國王去總司令部的日期寫成「May 19th」，但放在 5/10 的段落裡，明顯是 10 日之誤；我把地點標 A、日期標 B。
4. 比利時報告**沒有出現「KW 線」這個名稱**，只寫「Antwerp-Louvain position」（安特衛普—魯汶陣地）與「Antwerp-Namur line」。KW 線的名稱只出現在我的記憶，沒有出處，不可寫進資料。
5. 澤蘭結束日有三種說法（Doorman 暗示 5/16 前後、比利時報告寫 Walcheren 5/19 陷落、維基百科搜尋摘要寫 5/17），列為 C。
6. 防線「中點」座標是我用端點（今日地名座標）依折線長度算的，不是史料給的；表中一律標明。畫面上要標成估計。
7. Halder 日記 OCR 的日期標題在 5/13、5/14 之間有缺漏（檔案裡 5/13 標題在行 13485，5/15 標題在行 13809，之間沒有 5/14 標題），所以引 Halder 的 5/13–5/14 內容時日期只算 B。

### 一、荷蘭陸軍位置表

「一支部隊」的選擇：荷蘭只做兩個棋子候選——(a) 總司令部、(b) 野戰軍（Veldleger，「Valley army」）的主防線中央。南線部隊（第三軍、輕裝師、布拉班特殘部）另列，不建議畫成同一個棋子。

| # | 日期（哪天晚上） | 指的是什麼 | 地點（中文／原文；防線寫從甲到乙，再給中點） | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D1 | 5/10 | 總司令部 | 海牙 The Hague | 4.270 | 52.080 | Natural Earth（The Hague） | 「gain possession on the very first day of the centre of government, The Hague,」（doorman.txt:1919）；「An attack by German air-borne troops on the Staff Headquarters of The Hague」（doorman.txt:1533） | B | 文字只證明「政府中樞在海牙」「海牙組參謀部在 Wateringen」；「總司令部在海牙」見搜尋摘要（tracesofwar 紀念牌「General Headquarters of Supreme Commander General Winkelman」，頁面被擋）。開戰日一定有的一筆 |
| D2 | 5/10 | 野戰軍主防線（Valley/Grebbe 陣地）中央 | 從埃姆內斯 Eemnes，經阿默斯福特 Amersfoort、沃登貝赫 Woudenberg、費嫩達爾 Veenendaal，到雷嫩 Rhenen；中點約在阿默斯福特與沃登貝赫之間 | 5.411 | 52.112 | 端點：Nominatim（Eemnes 5.260,52.253；Amersfoort 5.409,52.164；Woudenberg 5.413,52.081；Veenendaal 5.554,52.026；Rhenen 5.556,51.981）；中點為折線長度（約 40 公里）算出 | 「from Eemnes eastward by」（doorman.txt:873）；「way of Amersfoort, thence along the line Woudenberg-Veenendaal-Rhenen,」（doorman.txt:874）；「Meanwhile the troops in the Valley position had fully occupied their lines at 3」（doorman.txt:1823） | A（端點）／B（中點） | 5/10 凌晨 3 點進入陣地，當天德軍尚未接觸 |
| D3 | 5/10（夜裡撤） | 南線：拉姆—佩爾陣地（Raam-Peel） | 從魏爾特 Weert 到赫拉弗 Grave（約 60 公里）；第三軍主力原在 Mill 至 Grave 一段；中點在佩爾沼澤一帶 | 5.751 | 51.500 | 端點：Nominatim（Weert 5.705,51.236；Mill 5.784,51.686；Grave 5.741,51.760）；中點為算出 | 「True, the length of the Raam-Peel position between Weert」（doorman.txt:993）；「the whole of the troops occupying the Raam-Peel position were ordered」（doorman.txt:1682）；「to withdraw to the Zuid Willemsvaart during the night of the 10th-11th May. A」（doorman.txt:1683） | A（端點、撤退）／B（中點） | 5/10 夜撤到祖伊德—威廉斯運河；這不是野戰軍。第三軍與輕裝師 5/10 起移到瓦爾河後（見 D4） |
| D4 | 5/10 | 南線：第三軍（瓦爾河防線） | 從奧赫滕 Ochten 到海訥赫姆 Gorinchem（瓦爾河後）；中點取兩端平均 | 5.275 | 51.875 | 端點：維基百科（Ochten 5.568,51.908）＋Nominatim（Gorinchem 4.981,51.841）；中點為算術平均 | 「Meantime, as had been decided earlier, the Third Army Corps had moved from」（doorman.txt:1694）；「unit behind the Waal between Ochten and Gorinchem.」（doorman.txt:1696） | A（端點）／B（中點與座標） | Gorinchem 台灣譯名不統一，建議直接用原文 |
| D5 | 5/11 | 野戰軍主防線（Grebbe 陣地） | 同 D2：從 Eemnes 到 Rhenen；前哨在格雷伯山（Grebbeberg）一帶被突破、與主陣地接觸 | 5.411 | 52.112 | 同 D2 | 「Eighth Brigade of Infantry, in particular close to the Grebbeberg, was」（doorman.txt:2174）；「The defence of the Valley position lasted from the morning of the second day of」（doorman.txt:2945） | A／B | 防守期間：5/11 早到 5/13 晚（Doorman 行 2945–2946） |
| D6 | 5/11 | 布拉班特殘部 | 提爾堡 Tilburg—布雷達 Breda—魯森達爾 Roosendaal（「總撤退線」，不是固守線）；中點約在布雷達 | 4.756 | 51.585 | 端點 Nominatim（Tilburg 5.066,51.586；Breda 4.776,51.589；Roosendaal 4.456,51.533）；中點為算出 | 「Tilburg-Breda-Roosendaal was laid down as the general line of retreat.」（doorman.txt:2152） | A（線）／B（中點） | 部隊零散、被俘；不建議畫成一個陣線棋子 |
| D7 | 5/12 | 野戰軍主防線，南段在格雷伯山被突破 | 主線仍是 Eemnes–Rhenen；南段殘部退到雷嫩—費嫩達爾鐵路後方（兩地相距約 5 公里） | 5.555 | 52.004 | 端點同 D2；中點為算出 | 「Therefore, when night fell the attackers had succeeded in penetrating as far as」（doorman.txt:2371）；「and took up a new position behind the railway line, Rhenen-Veenendaal,」（doorman.txt:2376） | A／B | 影片若說「5/12 夜格雷伯線被突破」可對上這筆 |
| D8 | 5/13（21 時起撤） | 野戰軍撤往「荷蘭要塞」東正面 | 從穆伊登 Muiden，經烏特勒支 Utrecht，到海訥赫姆 Gorinchem；中點約在烏特勒支 | 5.115 | 52.090 | 端點 Nominatim（Muiden 5.072,52.351）＋Natural Earth（Utrecht 5.120,52.100）＋Gorinchem；中點為算出 | 「The Valley troops began their retreat at 9 p.m.,」（doorman.txt:2529）；「The east front of the Holland Fortress, from Muiden, by way of Utrecht, to」（doorman.txt:2660） | A／B | 5/14 清晨主力到位（行 2554）。注意：東正面是「荷蘭要塞」（Vesting Holland）的東線，不是 Grebbe 線 |
| D9 | 5/14 | 總司令部（作出投降決定） | 海牙（同 D1） | 4.270 | 52.080 | 同 D1 | 「General Winkelman, fully conscious of his responsibility, decided on the latter」（doorman.txt:2722）；「course (except as regards the troops in Zeeland).」（doorman.txt:2723） | B | 荷軍最後一筆。之後：除澤蘭外全軍投降（見下） |

荷蘭陸軍最後一筆：**5/14**。之後的狀態：
- 本土主力於 5/14 下午放下武器：「On the afternoon of the 14th May the Dutch forces, their hearts filled with」（doorman.txt:2739）（A）。
- 澤蘭（Zeeland）不在投降範圍內，仍續戰：「completely on the morning of the 14th May (apart from Zeeland, which was still」（doorman.txt:2653）。Doorman：5/15、5/16 德軍突破 Zanddijk、Hansweert—Wemeldinge 運河與 Sloedam（「On the 15th and 16th May the enemy successively penetrated the positions on」（doorman.txt:2829）），其後 「for approach to Walcheren, further resistance on this island became impossible,」（doorman.txt:2837），部隊由弗利辛恩（Flushing）渡海到澤蘭法蘭德斯。結束日期見上方「C」說明與下方「未證實的線索」。
- 海軍不在投降範圍：「The Commander of the Naval Forces himself left for that country on the 14th May」（doorman.txt:2731）。

### 二、荷蘭逐日大事表

| 日期 | 事件（自己的話） | 地點與座標（lon, lat） | 逐字引文與出處 | 可信度 |
| --- | --- | --- | --- | --- |
| 5/10 | 德機轟炸荷蘭多處機場，海牙在清晨 5 點與 10 點兩度被炸 | 斯希普霍 Schiphol 等（無座標）；海牙 4.270, 52.080 | 「reports were received of air attacks on the airfields of Schiphol, Bergen,」（doorman.txt:1393）；「outset at the centre of Government, at 5 o'clock and at 10 o'clock air raids were」（doorman.txt:1400） | A |
| 5/10 | 伞兵與空降步兵奪取海牙周圍機場：Valkenburg 在 07:30 落入德軍；Ockenburg 在 06:00 已有 600 名德軍；Ypenburg 守軍撤出 | Valkenburg（座標未取得）；Ypenburg 4.394, 52.053（維基百科 Leidschenveen-Ypenburg）；Ockenburg（座標未取得） | 「7.30 a.m. this airfield was in German hands, and from that moment onwards」（doorman.txt:1426）；「hands. At 6 a.m. this airfield was already occupied by 600 of the enemy.」（doorman.txt:1432）；「Brigade of Grenadiers, was forced to evacuate the airfield, and the airfield of」（doorman.txt:1430） | A |
| 5/10 | 伞兵降在 Wassenaar、鹿特丹馬斯河南岸、多德雷赫特、穆爾代克附近的 Wieldrecht；德軍奪下鹿特丹的兩座馬斯河橋與老馬斯河橋，Waalhaven 機場失守 | 鹿特丹 4.478, 51.922（Natural Earth）；多德雷赫特 4.669, 51.814（Nominatim） | 「near the Maaldrift, in the environs of Wassenaar, on the southern bank of the」（doorman.txt:1437）；「of the two bridges over the Meuse and also the bridge over the Oude Maas. The」（doorman.txt:1444）；「whole of Feyenoord and also the airfield of Waalhaven thus fell into German」（doorman.txt:1445） | A |
| 5/10 | 德軍藉突襲與內應奪下穆爾代克兩座橋，Dordrecht 島大半、IJsselmonde 島清晨即在德軍手中 | 穆爾代克 4.526, 51.663（Nominatim） | 「with the help of traitors, of the two bridges over the Moerdijk. In this way, in the」（doorman.txt:1465） | A |
| 5/10 | 荷軍反擊，奪回 Ockenburg（13:30）、Valkenburg 機場（17:30）、Ypenburg；海牙市區沒有被攻擊 | 海牙周圍 | 「the airfield at 1.30 p.m. The attack, thanks to the excellent short-wave」（doorman.txt:1489）；「the airfield was again in Dutch」（doorman.txt:1478）；「Meantime, the airfield of Ypenburg had also been recovered by the Second and」（doorman.txt:1501） | A |
| 5/10 | 東邊：馬斯河—瓦爾運河—艾瑟爾河各線約在中午前後多處被突破；德軍在 Gennep 鐵橋未炸毀，裝甲列車清晨 4 點就開進佩爾陣地後方 | Gennep（座標未取得） | 「Apart from the railway bridge at Gennep, all bridges over the Meuse were」（doorman.txt:1555）；「of the 10th May a German armoured train, followed by a train filled with infantry,」（doorman.txt:1564）；「Maastricht-Nijmegen had been broken through at several points by about 12 o'clock,」（doorman.txt:1625） | A |
| 5/10 | 德軍 10 點在 Westervoort 渡過艾瑟爾河，向 Arnhem—Ede、Arnhem—Wageningen 前進 | Westervoort（座標未取得）；Arnhem 5.923, 51.988（Natural Earth） | 「overwhelming artillery strength, the Germans succeeded at 10 a.m. in crossing」（doorman.txt:1819） | A |
| 5/10 | 拉姆—佩爾陣地在 Mill 以南被突破，全部守軍夜裡撤往祖伊德—威廉斯運河 | Mill 5.784, 51.686 | 「the whole of the troops occupying the Raam-Peel position were ordered」（doorman.txt:1682）；「to withdraw to the Zuid Willemsvaart during the night of the 10th-11th May. A」（doorman.txt:1683） | A |
| 5/10 | 日記：德軍第 9 裝甲師（Ninth Armd Div）8 點通過 Gennep 橋，向布雷達前進；佩爾線 8:30 被突破 | Gennep → Breda 4.776, 51.589 | 「breached at 0830 j Ninth Armd, Div, is heading for Breda after」（halder.txt:13202） | B（OCR 雜訊；是德軍當日通報） |
| 5/11 | 荷軍撤到祖伊德—威廉斯運河西岸；午後德軍在 Someren 與 Vechel 以南渡河，荷軍再撤 | 運河沿線（Someren、Vechel 座標未取得） | 「Willemsvaart on the early morning of the 11th May, and occupied the west bank」（doorman.txt:2078）；「noon to reach the west bank at several points, among others at Someren」（doorman.txt:2128） | A |
| 5/11 | 法第 7 集團軍摩托化部隊 5/11 到達北布拉班特，午後到提爾堡—Best 一線，隨後向西退往布雷達 | 提爾堡 5.066, 51.586；布雷達 4.776, 51.589 | 「through Belgium, had reached North Brabant on the 11th May.」（doorman.txt:1970）；「Best in the course of the afternoon, also fell back to the west on Breda.」（doorman.txt:2159） | A |
| 5/11 | 穆爾代克橋仍在德軍手中；輕裝師渡 Noord 河攻擊無進展 | 穆爾代克 4.526, 51.663 | 「Division over the Noord also made no progress.」（doorman.txt:1982） | A |
| 5/11 | 格雷伯山一帶前哨被突破、德軍整個下午砲擊；北部德軍到 Harlingen、Franeker，夜裡佔 Stavoren | Grebbeberg（約在雷嫩西側，座標未取得） | 「position of the Third Battalion of the First Brigade of Infantry, which occupied」（doorman.txt:2169）；「and Franeker, while on the night of the 11th-12th May Stavoren was occupied.」（doorman.txt:2199） | A |
| 5/12 | 德軍裝甲部隊上午由布拉班特渡到多德雷赫特島，中午過後與鹿特丹的空降部隊會合 | 穆爾代克—多德雷赫特—鹿特丹 | 「the guns. They did not succeed in preventing the crossing from Brabant to the」（doorman.txt:2284）；「island of Dordrecht, on the morning of the 12th May,」（doorman.txt:2285）；「shortly after noon, to make contact with the air-borne troops fighting on the」（doorman.txt:2297） | A |
| 5/12 | 法軍傍晚把布雷達全城 4 萬居民送進比利時；荷軍佩爾師參謀部在提爾堡被俘 | 布雷達 4.776, 51.589 | 「population of that town, 40,000 persons, into Belgium.」（doorman.txt:2347）；「at Tilburg, fell into German hands as prisoners.」（doorman.txt:2338） | A |
| 5/12 | 格雷伯山：夜幕降臨時德軍已推進到最後一道防線，主抵抗被打穿，殘部退到雷嫩—費嫩達爾鐵路後 | 雷嫩 5.556, 51.981 | 「Therefore, when night fell the attackers had succeeded in penetrating as far as」（doorman.txt:2371）；「and took up a new position behind the railway line, Rhenen-Veenendaal,」（doorman.txt:2376） | A |
| 5/12 | 北部：Wons 陣地中午前後被突破，守軍沿大堤與乘船撤退；傍晚德軍與科恩韋德贊德工事接觸 | 科恩韋德贊德 5.337, 53.072（Nominatim） | 「Towards noon the enemy proceeded to attack in the north and middle sections,」（doorman.txt:2426）；「the men occupying the southern section were transported by boat over the」（doorman.txt:2432）；「made contact with the works on the Kornwerderzand.」（doorman.txt:2436） | A |
| 5/13 | 荷軍在雷嫩一帶的反攻（Achterberg）失敗，決定全面撤向荷蘭要塞東正面；撤退於 21 時開始 | 雷嫩—Achterberg | 「When day broke on the 13th May the attack was started, after artillery」（doorman.txt:2507）；「At first the attack was successful, but finally it broke down at Achterberg under」（doorman.txt:2512）；「The Valley troops began their retreat at 9 p.m.,」（doorman.txt:2529） | A |
| 5/13 | 科恩韋德贊德：德軍下午越過大堤的步兵攻擊被機槍打垮 | 科恩韋德贊德 5.337, 53.072 | 「A German infantry attack over the dyke, launched in the afternoon, collapsed」（doorman.txt:2609） | A |
| 5/13 | 法軍放棄圖爾恩豪特—布雷達一線，退到魯森達爾 | 魯森達爾 4.456, 51.533 | 「the French were compelled as early」（doorman.txt:2580） | A |
| 5/13（段落未標鐘點） | 荷蘭政府決定遷往英國，指揮全權交給總司令溫克爾曼 | 英國（地圖範圍外） | 「the Dutch Government wisely decided to transfer itself to England.」（doorman.txt:2640） | A（日期為段落歸屬，B） |
| 5/14 | 野戰軍主力清晨到達東正面；德軍要到下午才出現在陣地前 | 烏特勒支 5.120, 52.100 | 「Nevertheless, on the morning of the 14th May the main body of the troops had」（doorman.txt:2554） | A |
| 5/14 | 早上荷軍總司令收到威脅：不停止抵抗就轟炸鹿特丹與烏特勒支；下午鹿特丹被炸；總司令決定投降（澤蘭除外）；下午放下武器 | 鹿特丹 4.478, 51.922 | 「Forces received the threat that, unless resistance were discontinued, Rotterdam」（doorman.txt:2692）；「Rotterdam, which was this afternoon bombed by the」（doorman.txt:3691）；「On the afternoon of the 14th May the Dutch forces, their hearts filled with」（doorman.txt:2739） | A（日期；鐘點查不到） |
| 5/14 | Ellis：荷軍總司令下令停火 | — | 「the 14th of May the」（ellis-3.txt:845）；「of the Dutch Army gave orders to」（ellis-3.txt:850） | A |
| 5/14 | 科恩韋德贊德：上午又遭轟炸，工事仍完整、在荷軍手中 | 科恩韋德贊德 5.337, 53.072 | 「The morning of the 14th May started with a renewed heavy air bombing, which」（doorman.txt:2612）；「Kornwerderzand-were completely in the possession of the Dutch.」（doorman.txt:2658） | A |
| 5/14 | 法軍放棄魯森達爾，退往安特衛普；荷軍布拉班特殘部入比利時、轉運澤蘭法蘭德斯；澤蘭的 Bath 陣地被放棄 | 魯森達爾 4.456, 51.533；安特衛普 4.413, 51.222 | 「On the 14th May the French were also compelled to abandon the position at」（doorman.txt:2588）；「The Bath position was abandoned on the 14th May by the troops occupying it,」（doorman.txt:2810） | A |
| 5/14（Halder，日期 B） | 德軍通報：荷蘭戰鬥已結束（澤蘭省除外） | — | 「Fighting in Holland has ceased (except in Zeeland province),」（halder.txt:13781） | B（標題缺漏，依檔案順序在 5/15 標題前） |
| 5/15 | 總司令發布嘉勉令 | — | 「15th May thanks were expressed to the troops for what they had done during the」（doorman.txt:2736） | A |
| 5/15–5/16 | 澤蘭：德軍突破 Zanddijk、Hansweert—Wemeldinge 運河、Sloedam，其後 Walcheren 無法再守，荷法部隊從弗利辛恩渡海到澤蘭法蘭德斯 | 弗利辛恩 3.415, 51.494（Nominatim）；Walcheren 的米德爾堡 3.610, 51.502（Natural Earth） | 「On the 15th and 16th May the enemy successively penetrated the positions on」（doorman.txt:2829）；「for approach to Walcheren, further resistance on this island became impossible,」（doorman.txt:2837） | A（完成日期 C） |
| 5/19 | 比利時報告寫 Walcheren 在 19 日陷落（與 Doorman 的說法不同） | Walcheren | 「had to protect ourselves from Walcheren Island, which had」（belgium-4.txt:473）；「fallen on the 19th.」（belgium-4.txt:474） | C |

### 三、比利時陸軍位置表

棋子候選：(a) 總司令部、(b) 比軍主防線中央。每一階段至少一筆。比軍從 5/10 到 5/27 的防線逐段南北同時退，Namur 一帶的第七軍另算（見備註）。

圖的讀法：比利時官方報告附五張圖（`maps/belgium-map-1.jpg` 至 `-5.jpg`）。圖 1（5/10）畫「Delaying position」沿 Albert 運河與默茲河，「Main defensive position」從安特衛普經 Lierre、Louvain、Wavre 到那慕爾；圖 3（5/13）比軍框在安特衛普—Lierre—魯汶之間；圖 4（5/20）比軍沿斯海爾德河（Escaut）從 Terneuzen 經根特到 Courtrai、Menin 一帶，圖面上法軍框在 Terneuzen 北端；圖 5（5/26–27）畫比軍 5/26 線（Balgerhoeck、Eecloo、Ronsele、Nevele、Vynckt、Iseghem、Menin）與 5/27 線（Maldegem、Ursel、Thielt、Roulers 一帶），GHQ 旗在布魯日西南（旁標 St. Andrew），前進梯隊（ADVANCED ECHELON OF G.H.Q.）在 Middelkerke。

| # | 日期（哪天晚上） | 指的是什麼 | 地點（中文／原文；防線寫從甲到乙，再給中點） | lon | lat | 座標來源 | 逐字引文與出處 | 可信度 | 備註 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B1 | 5/10 | 總司令部 | 布倫東克 Breendonk（安特衛普南方，現屬 Puurs-Sint-Amands） | 4.324 | 51.042 | Nominatim（Breendonk） | 「to his General Headquarters at Breendonck, near Antwerp.」（belgium-4.txt:162） | A（地點）／B（日期） | 原文寫「Early on the morning of May 19th」，但在 5/10 段落內，應為 10 日之誤；搜尋到比利時史學期刊稱 5/11 英國聯絡官在 Breendonk 見國王（僅搜尋摘要）。開戰日一定有的一筆 |
| B2 | 5/10 | 主防線（延滯陣地）中央 | 從安特衛普 Antwerp，沿艾伯特運河 Albert Canal 經哈瑟爾特 Hasselt、埃本—埃馬爾 Eben-Emael，再沿默茲河經列日 Liège，到那慕爾 Namur；中點約在 Tongeren／Eben-Emael 之間 | 5.513 | 50.862 | 端點：Natural Earth（Antwerp 4.413,51.222；Hasselt 5.339,50.929；Liège 5.580,50.630；Namur 4.870,50.470）＋維基百科（Fort Ében-Émael 5.679,50.798）；中點為折線（約 174 公里）算出 | 「Antwerp to Liège and the Meuse from Liège to Namur」（belgium-4.txt:49）；「(a) A delaying position along the Albert Canal from」（belgium-4.txt:48） | A（端點）／B（中點） | 圖 1 也畫成這樣 |
| B3 | 5/11 | 主防線，Albert 運河在 Vroenhoven、Veldwezelt 被突破 | 同 B2（運河中段被穿，第 7 師撤出） | 5.513 | 50.862 | 同 B2 | 「Infantry Division withdrew. The fort of Eben-Emael fell.」（belgium-4.txt:206）；「decided to withdraw our troops behind the Antwerp-Namur line.」（belgium-4.txt:214） | A／B | 5/11 晚上高層決定退到安特衛普—那慕爾線 |
| B4 | 5/12 | 主防線，移動中 | 後衛在 Tongeren 與 Gette 河；主力向安特衛普—魯汶線集中；中點取安特衛普—魯汶段 | 4.601 | 51.070 | 端點：Natural Earth（Antwerp）＋維基百科（Lier 4.570,51.130；Leuven 4.700,50.883）；中點算出 | 「withdrew, covered by a network of demolitions and by」（belgium-4.txt:218）；「rearguards posted astride Tongres, then on the line of the Gette.」（belgium-4.txt:219） | A（敘述）／B（座標） | 5/12 當天在 Casteau 開會（行 225）；列日由第三軍撤出（行 238–239） |
| B5 | 5/13 | 主防線（安特衛普—魯汶陣地） | 從安特衛普 Antwerp，經利爾 Lier，到魯汶 Leuven（比軍負責「含安特衛普、不含魯汶」一段）；中點約在利爾與梅赫倫之間 | 4.601 | 51.070 | 同 B4 | 「Louvain, inclusive Antwerp--as part of the Main Allied」（belgium-4.txt:61）；「of the Antwerp-Louvain position, detachments of our」（belgium-4.txt:288） | A（線）／B（中點） | 圖 3 讀到：比軍框在安特衛普—Lierre—魯汶之間。盟軍整條主陣地再往南經 Wavre 到那慕爾（圖 1）。報告沒有「KW 線」一詞 |
| B6 | 5/14–5/16 | 主防線不變，只受壓力；那慕爾第七軍的陣地被放棄 | 同 B5；那慕爾 Namur | 4.601 | 51.070 | 同 B5 | 「The fortified position of Namur, isolated by the French」（belgium-4.txt:368）；「withdrawal, was abandoned.」（belgium-4.txt:369） | A／B | 5/15 晚盟軍總司令決定放棄安特衛普—那慕爾線：「abandonment of the Antwerp-Namur position and」（belgium-4.txt:363） |
| B7 | 5/17（16–17 夜起） | 主防線，分三階段後撤 | 先到 Willebroek 運河、再到 Dendre 河、再到斯海爾德河；Ellis 的夜間線：「Charleroi–Brussels–Willebroeck」（ellis-4.txt:24），之後到 「Termonde—thence the line of River Escaut to Antwerp and the」（ellis-4.txt:31）。座標以安特衛普—梅赫倫段中點示意 | 4.447 | 51.125 | Natural Earth（Antwerp）＋維基百科（Mechelen 4.481,51.028）；中點為算術平均，僅示意 | 「by step, to Ghent and Termonde in three phases:」（belgium-4.txt:410）；「Behind the Willebroeck Canal.」（belgium-4.txt:412）；「Behind the Dendre.」（belgium-4.txt:414） | A（敘述）／B（座標，只是示意） | 比軍在這三段各佔多長，來源沒寫 |
| B8 | 5/18–5/20 | 主防線（斯海爾德河—根特橋頭堡） | 從安特衛普 Antwerp，沿斯海爾德河（Escaut）經登德爾蒙德 Dendermonde，到根特 Ghent；中點約在登德爾蒙德 | 4.112 | 51.040 | Natural Earth（Antwerp、Gent）＋維基百科（Dendermonde 4.100,51.033）；中點算出 | 「disposed in good order on the Escaut and the Ghent」（belgium-4.txt:424）；「bridgehead, held out against every attack, while the」（belgium-4.txt:425） | A（敘述）／B（中點） | 5/19 Walcheren 陷落（C，見荷蘭大事表）；Ellis 5/18–19 夜盟軍線：「Escaut to Ghent—thence the canal to Terneuzen (known to the」（ellis-4.txt:40） |
| B9 | 5/21–5/22 | 主防線（利斯河線，向南延長到 90 公里） | 從泰訥曾 Terneuzen，經根特 Ghent，沿利斯河經科特賴克 Kortrijk，到梅嫩 Menen（Menin）；中點在根特東南方 | 3.601 | 50.984 | 端點：Nominatim（Terneuzen 3.842,51.299；Kortrijk 3.266,50.828）＋Natural Earth（Gent 3.700,51.030）＋維基百科（Menen 3.117,50.800）；中點算出 | 「us to take a new line on the Lys, while at the same time we」（belgium-4.txt:472）；「position at Terneuzen, then from north to south ranged side」（belgium-4.txt:506）；「May 22nd it held a front over 90 km. long.」（belgium-4.txt:493） | A（端點）／B（中點） | 5/22 由北到南：騎兵軍（Terneuzen）、第五、二、六、七、四軍。5/21 在伊珀爾會議決定守利斯河、必要時退伊澤河（「mouth of the Escaut, and eventually to withdraw to the Yser.」（belgium-4.txt:487）） |
| B10 | 5/23 | 放棄 Terneuzen 與根特 | 新線的位置來源沒寫；暫沿用 B9 的中點並標「不確定」 | 3.601 | 50.984 | 沿用 B9 | 「Enemy pressure compelled the Belgians to abandon」（belgium-4.txt:553）；「Terneuzen and Ghent.」（belgium-4.txt:554） | B（日期與事件 A，位置 B，不確定） | 我找不到 5/23 之後 Terneuzen、根特以外的新防線描述；圖 4 是 5/20，圖 5 是 5/26 |
| B11 | 5/24 | 主防線被打穿（科特賴克兩側渡過利斯河） | 利斯河線，科特賴克 Kortrijk 兩側；暫沿用 B9 中點並標不確定 | 3.601 | 50.984 | 沿用 B9 | 「over the Lys on both sides of Courtrai on the front held by」（belgium-4.txt:575）；「Ypres-Roulers line.」（belgium-4.txt:603） | A（事件）／B（位置，不確定） | 比軍 10 師、9 師填補缺口；2 騎兵師、6 師調右翼守伊珀爾—魯瑟拉勒（Roeselare）線 |
| B12 | 5/25 | 主防線右端退到 Gheluwe—Zonnebeke | 右端（與英軍交界）：Gheluwe 到 Zonnebeke；整條線中點來源沒寫 | 2.987 | 50.873 | 僅 Zonnebeke（Nominatim）；Gheluwe 未取得座標。這一欄是右端點，不是防線中點 | 「German attack 1700 hours today drove back Belgian right to Gheluwe.」（ellis-9.txt:686）；「Belgians now taking inclusive Gheluwe and Zonnebeke as right」（ellis-9.txt:692） | A（Ellis 電報）／B（座標只是右端） | 5/25 國王下令死守（見大事表） |
| B13 | 5/26 | 主防線中央（Eecloo—Menin 戰線） | 從埃克洛 Eeklo，經蒂爾特 Tielt（Thielt）、魯瑟拉勒 Roeselare（Roulers／Iseghem 一帶），到梅嫩 Menen（Menin）；中點約在蒂爾特 | 3.291 | 50.989 | 維基百科（Eeklo 3.550,51.183；Tielt 3.326,51.000；Roeselare 3.117,50.933；Menen 3.117,50.800）；中點算出 | 「Menin; the Army has nearly reached the limits of its endurance.」（belgium-4.txt:719）；「against the Belgian Army on the Menin-Nevele front, and」（belgium-4.txt:741）；「The front was giving way at Iseghem, Nevele, and Ronsele;」（belgium-4.txt:697） | A（兩端）／B（中點與座標取自維基百科，每項約 ±5 公里） | 圖 5 讀到：5/26 線經 Balgerhoeck、Eecloo、Ronsele、Nevele、Vynckt、Iseghem 到 Menin |
| B14 | 5/26 晚—5/27 | 總司令部 | 布魯日西南（圖 5 的 G.H.Q. 旗，旁標 St. Andrew）；前進梯隊在米德爾克爾克 Middelkerke（奧斯坦德附近） | 3.178 | 51.192 | 布魯日座標取 Sint-Andries（Nominatim）示意圖上旗位；Middelkerke 為 2.817, 51.183（維基百科） | 「for establishing his G.H.A. at Middelkerke, a seaside resort」（belgium-4.txt:762）；「G.H.Q. established itself there on the 27th.」（belgium-4.txt:767） | A（Middelkerke）／B（布魯日西南，讀圖） | 我沒找到 5/10–5/26 之間搬遷的文字記載（見「未證實的線索」）。5/10–5/26 的總司令部只能先標 Breendonk，中間的移動不要畫 |
| B15 | 5/27 | 主防線中央（最後一天） | 從馬爾德海姆 Maldegem，經蒂爾特 Tielt，到魯瑟拉勒 Roeselare；中點約在蒂爾特北方 | 3.346 | 51.035 | 端點：Nominatim（Maldegem 3.445,51.209）＋維基百科（Tielt、Roeselare）；中點算出 | 「o'clock large gaps were made on the front north of Maldegem,」（belgium-4.txt:793）；「in the centre near Ursel, and to the right near Thielt」（belgium-4.txt:794）；「and Roulers.」（belgium-4.txt:795） | A（敘述）／B（中點） | 圖 5 的 5/27 線。比軍最後一筆 |

比利時陸軍最後一筆：**5/27 晚**。5/28 凌晨 4 點全線停火（Roulers—Ypres 一段到約 6 點），之後的狀態：全軍投降成為戰俘，沒有部隊繼續作戰的記載：
- 「At 4 a.m., firing ceased along the whole of the Belgian」（belgium-4.txt:894）；「defend their positions until about 6 a.m.」（belgium-4.txt:897）（A）。
- 「The Belgian Army shall unconditionally lay down its」（belgium-4.txt:914）（A，議定書）。
- 國王：「The Château of Lacken shall be placed at the disposal」（belgium-4.txt:931）（A）。
- 官方報告說比軍已被迫降；但 Pépinster 要塞「5/28 仍在堅守」：「holding out on the 28th.」（belgium-4.txt:401）（A，是個零星例外）。

### 四、比利時逐日大事表

| 日期 | 事件（自己的話） | 地點與座標（lon, lat） | 逐字引文與出處 | 可信度 |
| --- | --- | --- | --- | --- |
| 5/10 | 凌晨 0:10 總司令部發警報；清晨 4 點德機轟炸機場等，比軍空軍大半在地面被毀；國王去總司令部（Breendonk） | 布倫東克 4.324, 51.042 | 「May 10th, General Headquarters gave the alarm. For the」（belgium-4.txt:70）；「At four o'clock, without ultimatum or declaration of war,」（belgium-4.txt:75）；「to his General Headquarters at Breendonck, near Antwerp.」（belgium-4.txt:162） | A |
| 5/10 | 德軍滑翔機部隊在 Vroenhoven、Veldwezelt、Briedgen 三橋後方降落；Eben-Emael 要塞砲被特殊手段癱瘓 | 埃本—埃馬爾 5.679, 50.798（維基百科） | 「An unusually daring」（belgium-4.txt:89）；「The glider troops, reinforced by parachutists, surprised the」（belgium-4.txt:100）；「aircraft incessantly bombarded the whole of the sector.」（belgium-4.txt:99） | A |
| 5/10 | 法第 7 集團軍先頭開進荷蘭；英軍機動部隊傍晚佔 Dyle 線（Wavre—Louvain）；普里烏騎兵軍到 Wavre—Namur | Breda、Tilburg 方向 | 「The heads of motorized columns of the Seventh French」（belgium-4.txt:135）；「In the evening, mobile troops of the B.E.F. (General Gort)」（belgium-4.txt:147） | A |
| 5/11 | 德軍在 Vroenhoven、Veldwezelt 建橋頭堡；Briedgen 橋被奪回炸毀；第 7 師苦戰 36 小時後撤出，Eben-Emael 要塞陷落（5/11 段內），德裝甲師推進到 Tongeren 以外 | 埃本—埃馬爾 5.679, 50.798 | 「After resisting desperately for thirty-six hours, the 7th」（belgium-4.txt:205）；「Infantry Division withdrew. The fort of Eben-Emael fell.」（belgium-4.txt:206）；「advanced beyond Tongres, threatening to envelop the whole」（belgium-4.txt:208） | A |
| 5/11 晚 | 比軍高層決定退到安特衛普—那慕爾線 | — | 「May 12th.--On the evening of May 11th, the High Command」（belgium-4.txt:213）；「decided to withdraw our troops behind the Antwerp-Namur line.」（belgium-4.txt:214） | A |
| 5/11–5/12 夜 | 運河與默茲河守軍開始後撤，後衛在 Tongeren、Gette 河 | Tongeren（維基百科 5.467, 50.783） | 「Beginning on the night of May 11th-12th, our forces」（belgium-4.txt:216）；「rearguards posted astride Tongres, then on the line of the Gette.」（belgium-4.txt:219） | A |
| 5/12 | 國王、Daladier、Georges、Billotte 等在 Mons 附近 Casteau 城堡會議，指定 Billotte 協調盟軍行動；列日由第三軍撤出，要塞群（除 Eben-Emael）據守 | Casteau（座標未取得）；列日 5.580, 50.630 | 「Château of Casteau, near Mons. The King and General」（belgium-4.txt:225）；「town of Liège in order to escape being encircled. But the」（belgium-4.txt:238）；「forts, with the exception of Eben-Emael, held on and acted」（belgium-4.txt:239） | A |
| 5/12 | 那慕爾陣地由第七軍（與法 12 師）防守；Keyaerts 集團（1 師阿登獵兵）在阿登延滯後併入 | 那慕爾 4.870, 50.470 | 「The Namur position, defended by the Seventh Belgian」（belgium-4.txt:255） | A |
| 5/13 | 比軍大部在安特衛普—魯汶陣地就位；騎兵軍在 Gette 做後衛，Haelen、Tienen（Tirlemont）激戰；國王告全軍書 | 魯汶 4.700, 50.883（維基百科） | 「Army, already in position, feverishly organized the defence」（belgium-4.txt:287）；「of the Antwerp-Louvain position, detachments of our」（belgium-4.txt:288）；「cavalry corps posted as rearguards on the Gette were」（belgium-4.txt:289）；「Violent fighting took place at Haelen and」（belgium-4.txt:291）；「The King issued the following proclamation to the troops:」（belgium-4.txt:295） | A |
| 5/13 | 法軍防線在色當被突破（傍晚 5 點佔色當），影響整個盟軍側翼 | 色當（座標未查） | 「Sedan at 5 p.m. and made a breach in which a formidable」（belgium-4.txt:336） | A |
| 5/15 晚 | 盟軍總司令決定放棄安特衛普—那慕爾陣地，退到斯海爾德河（Escaut） | — | 「of the 15th to a decision which had very important results--the」（belgium-4.txt:362）；「abandonment of the Antwerp-Namur position and」（belgium-4.txt:363）；「a withdrawal behind the Escaut; that is to say, the abandonment,」（belgium-4.txt:364） | A |
| 5/15–5/16 | 那慕爾陣地被孤立而放棄；第七軍撤出；法第 7 集團軍退向安特衛普 | 那慕爾 4.870, 50.470 | 「The fortified position of Namur, isolated by the French」（belgium-4.txt:368）；「fell back in disorder on Antwerp. Most of it was diverted」（belgium-4.txt:378） | A |
| 5/16 | 國王發電報給列日要塞指揮官 Modart 上校，要求死守 | 列日 5.580, 50.630 | 「resist to the last」（belgium-4.txt:389） | A |
| 5/17 起 | 列日要塞陷落時間：Chaudfontaine 5/17、Pontisse 與 Barchon 5/18、Evegnée 5/19、Neufchâteau 5/21，Pépinster 5/28 仍在守 | 列日一帶 5.580, 50.630 | 「of Chaudfontaine did not fall until the 17th, Pontisse and」（belgium-4.txt:398）；「Barchon until the 18th, Evegnee until the 19th, Neufchâteau」（belgium-4.txt:399）；「until the 21st, Pepinster (Commandant A. Devos) was still」（belgium-4.txt:400） | A |
| 5/18 起 | 那慕爾要塞陷落時間：Marchovelette 5/18、Suarlée 5/19、St. Héribert 與 Malonne 5/21、Dave、Maizeret、Andoy 5/23 | 那慕爾 4.870, 50.470 | 「At Namur, the fort of Marchovelette fell on the 18th,」（belgium-4.txt:403）；「Suarlee on the 19th, St. Heribert and Malonne on the 21st,」（belgium-4.txt:404）；「Dave, Maizeret, and Andoy on the 23rd.」（belgium-4.txt:405） | A |
| 5/12（要塞）| 列日要塞團指揮官 Modart 上校退入 Flémalle 要塞指揮（Eben-Emael 之外） | Flémalle（座標未取得） | 「followed General Leman's example, and shut himself up in」（belgium-4.txt:244）；「the Flemalle fort to direct and to put heart into the defence.」（belgium-4.txt:245） | A |
| 5/16–5/17 夜 | 盟軍與比軍分三段後撤：Willebroek 運河、Dendre、斯海爾德河 | 根特 3.700, 51.030；Dendermonde 4.100, 51.033 | 「16th-17th, the French and British withdrew, step」（belgium-4.txt:409）；「Behind the Scheldt.」（belgium-4.txt:416） | A |
| 5/18–5/20 | 比軍在斯海爾德河與根特橋頭堡守住 | 根特 3.700, 51.030 | 「disposed in good order on the Escaut and the Ghent」（belgium-4.txt:424） | A |
| 5/20 | 國王向倫敦表達焦慮（康布雷失守、阿布維爾受威脅） | — | 「London of his anxiety.」（belgium-4.txt:456） | A |
| 5/21 | 德軍進入亞眠與蒙特勒伊；魏剛接任總司令；盟軍在伊珀爾會議，決定比軍守利斯河、必要時退伊澤河；英軍退到利斯河，比軍須隨之改線 | 伊珀爾 2.885, 50.852（Nominatim） | 「May 21st.--On May 21st, the Germans entered Amiens」（belgium-4.txt:464）；「us to take a new line on the Lys, while at the same time we」（belgium-4.txt:472）；「mouth of the Escaut, and eventually to withdraw to the Yser.」（belgium-4.txt:487）；「At the second, General Billotte and」（ellis-7.txt:258） | A |
| 5/22 | 比軍戰線延到 90 多公里；北到南：騎兵軍（Terneuzen）、第五、二、六、七、四軍；法 60 師守布魯日北的 Leopold 運河 | 泰訥曾 3.842, 51.299 | 「May 22nd it held a front over 90 km. long.」（belgium-4.txt:493）；「The 60th French Division with two regiments」（belgium-4.txt:512）；「by side the Fifth, Second, Sixth, Seventh, and Fourth Army」（belgium-4.txt:507） | A |
| 5/23 | 被迫放棄 Terneuzen 與根特；補給只剩奧斯坦德與新港兩港 | 根特 3.700, 51.030 | 「Enemy pressure compelled the Belgians to abandon」（belgium-4.txt:553）；「Terneuzen and Ghent.」（belgium-4.txt:554） | A |
| 5/24 | 德軍在科特賴克兩側強渡利斯河，比軍 10、9 師堵住缺口；德軍另一新師從 Menin 到 Ypres 威脅切斷英比聯繫；比軍第 2 騎兵師、第 6 師調到右翼擋在 Ypres—Roulers 線 | 科特賴克 3.266, 50.828 | 「May 24th.--A heavy German attack forced a crossing」（belgium-4.txt:574）；「On May 24th, the enemy brought into line a fresh division」（belgium-4.txt:597）；「over the Lys on both sides of Courtrai on the front held by」（belgium-4.txt:575）；「Ypres-Roulers line.」（belgium-4.txt:603） | A |
| 5/25 | 破曉國王宣布與軍隊共命運，發布每日訓令；英軍退往敦克爾克；傍晚比軍通知英方無力再延伸防線；下午 5 點德軍打退比軍右翼到 Gheluwe | Gheluwe（座標未取得）；Zonnebeke 2.987, 50.873 | 「At dawn on May 25th, the King informed first his Ministers」（belgium-4.txt:638）；「withdrew to Dunkirk.」（belgium-4.txt:621）；「informed that the Belgian Army would henceforward be」（belgium-4.txt:689）；「Whatever may happen, I shall share your fate.」（belgium-4.txt:658）；「German attack 1700 hours today drove back Belgian right to Gheluwe.」（ellis-9.txt:686） | A |
| 5/26 | 比軍用 2000 輛貨車在 Roulers—Ypres 鐵路做反坦克屏障；Iseghem、Nevele、Ronsele 的戰線動搖；上午 9 點下令淹水 Yser 東岸；正午把比軍已近極限的照會交給法國使團；傍晚國王決定把總司令部遷往 Middelkerke | Roeselare 3.117, 50.933；Eeklo 3.550, 51.183 | 「from Roulers to Ypres.」（belgium-4.txt:695）；「The front was giving way at Iseghem, Nevele, and Ronsele;」（belgium-4.txt:697）；「nine o'clock on May 26th.」（belgium-4.txt:756）；「for establishing his G.H.A. at Middelkerke, a seaside resort」（belgium-4.txt:762） | A |
| 5/27 | 11 點前後 Maldegem 以北、Ursel、Thielt、Roulers 一帶出現大缺口；12:30 國王電告戈特，若不停戰軍隊將崩潰；下午 4 點前高層認定比軍已盡其責；總司令部前進梯隊進駐 Middelkerke | Maldegem 3.445, 51.209；Middelkerke 2.817, 51.183 | 「o'clock large gaps were made on the front north of Maldegem,」（belgium-4.txt:793）；「about 12.30, the King telegraphed the following message」（belgium-4.txt:798）；「before 4 p.m., the Belgian Command was forced to realize:」（belgium-4.txt:836）；「G.H.Q. established itself there on the 27th.」（belgium-4.txt:767） | A |
| 5/27 | 下午 5 點國王決定派軍使向德軍問停戰條件；Derousseaux 少將 17:00 出發，22:00 帶回德方「無條件放下武器」的答覆；23:00 國王接受，建議 04:00 停火（Ellis：軍使 19:30 到德軍陣地） | — | 「At 5 p.m., the King decided that an envoy should be sent」（belgium-4.txt:853）；「the General Staff, left Belgian G.H.Q. He returned at」（belgium-4.txt:881）；「At 11 p.m., bowing to the inevitable, the King, in full」（belgium-4.txt:886）；「arrived in the German lines at seven-thirty in the evening to ask the」（ellis-12.txt:829） | A |
| 5/28 | 01:30 通知法國使團；04:00 全線停火（Roulers—Ypres 一段至約 06:00）；09:00 左右德方要求德軍縱隊自由通往海邊；議定書由 Reichenau 與 Derousseaux 簽署，內載「今晨 5 點」停戰 | — | 「At 1.30 a.m., the Head of the French Mission」（belgium-4.txt:890）；「At 4 a.m., firing ceased along the whole of the Belgian」（belgium-4.txt:894）；「defend their positions until about 6 a.m.」（belgium-4.txt:897）；「At about 9 a.m., a message from the envoy was received」（belgium-4.txt:899）；「Reichenau for the German Army and General Derousseaux」（belgium-4.txt:911）；「morning at 5 a.m.4」（belgium-4.txt:917） | A（04:00 與 05:00 兩個鐘點在同一份報告裡並存，C：取 04:00 停火、05:00 為協議載明時間） |

### 五、來源一覽

本機全文（`工作暫存區的 src/`）：
- `doorman.txt`（Doorman，1944；全書逐日；行號已核對）。
- `belgium-4.txt`（比利時官方報告第 4 章）；`belgium-A*.txt` 我只用 grep 快速掃過「Bruges、Breendonck、G.H.Q.、forts」，沒有有用的總司令部紀錄。
- `ellis-3.txt`、`ellis-4.txt`、`ellis-7.txt`、`ellis-9.txt`、`ellis-12.txt`（Ellis 官方戰史，只取比軍與荷蘭停火的句子）。
- `halder.txt`（Halder 日記 OCR，行 13032–13810 段；只取德軍當日通報與「荷蘭戰鬥已結束」一句）。
- 圖：`maps/belgium-map-1.jpg` 至 `-5.jpg`（我逐張目視讀過）。

網路：
- 維基百科 MediaWiki API（座標）：Leuven、Wavre、Lier、Middelkerke、Menen、Roeselare、Tielt、Eeklo、Dendermonde、Oudenaarde（未用）、Tongeren、Ostend（未用）、Bergen op Zoom（未用）、Ochten、Fort Ében-Émael、Leidschenveen-Ypenburg、Mechelen 的座標；座標只作線索，部分只到 0.1 度精度，已在表中註明。
- 維基百科「Battle of the Netherlands」只讀到前 10 萬字，只用到「5/14 鹿特丹轟炸、澤蘭抵抗至 5/17」兩句線索，未全讀。
- 網路搜尋摘要（沒有讀到全頁）：tracesofwar 與 hmdb 的 Winkelman 總司令部紀念牌（兩頁被 403 擋）；比利時史學期刊（journalbelgianhistory.be）提及 5/11 英國聯絡官在 Breendonk 見國王；paperspast 新聞。
- Nominatim：約 25 筆成功（荷蘭各城與 Breendonk、Maldegem、Sint-Andries、Zonnebeke、Ieper、Terneuzen、Visé、Kortrijk），其餘被限流（HTTP 629），其餘改用維基百科 API；Natural Earth（`ne_10m_populated_places_simple.geojson`）只收到 Antwerp、Brugge、Gent、Hasselt、Liège、Namur、Utrecht、Rotterdam、The Hague、Middelburg、Arnhem、Maastricht 等大城。
- 未下載、未保留任何受版權保護的書籍檔案。

### 六、未證實的線索

以下全是記憶或只有搜尋摘要，不可寫進資料：
1. **鹿特丹轟炸的鐘點**：我記憶中約 5/14 下午 1 點半前後，但 Doorman 與 Ellis 只寫「下午」「5/14」。
2. **荷蘭投降書簽署**：我記憶中是 5/15 上午在鹿特丹近郊 Rijsoord 簽署（搜尋摘要也提到 Rijsoord，但沒有時刻），來源未取得；Doorman 用的是 5/14 下午「放下武器」。
3. **荷軍總司令部在海牙的具體建築**：紀念牌條目被擋，沒讀到全文與地址。
4. **比軍總司令部 5/10–5/26 之間的搬遷**（記憶：5/17–5/18 前後到布魯日一帶，5/24–25 前後國王在 Wijnendale 城堡）：官方報告與 Ellis 都沒寫，不可用；圖 5 只顯示 5/26–27 在布魯日西南。
5. **「KW 線」名稱**（記憶：Koningshooikt—Wavre）：比利時官方報告沒寫，只寫 Antwerp-Louvain position。
6. **荷蘭第 9 裝甲師到穆爾代克橋的確切日期**：Doorman 沒標番號；Halder 只有 5/10 的「Ninth Armd Div 向布雷達」與 5/11 16:30 的「Moerdijk securely in our hands」（OCR 行 13283，標題為「II May」，我讀作 5/11）；Doorman 寫 5/12 上午裝甲部隊過到 Dordrecht 島。
7. **科恩韋德贊德的戰鬥結束日**：Doorman 寫到 5/14 上午工事仍完整，沒有後續紀錄。

### 七、我最沒把握的三處

1. **荷軍總司令部在「海牙」**——文字來源沒寫，位置表 D1／D9 只有 B。
2. **防線「中點」座標**——是我用端點與維基百科座標（部分精度只到 0.1 度）算的折線中點，歷史上防線形狀（例如 Willebroek 運河、Lys 河）與直線差很多，只能當畫面示意。
3. **比軍 5/23–5/25 的位置與總司令部 5/10–5/26 的移動**——來源沒寫，B10、B11、B12 是沿用或只給右端點。

### 驗證紀錄

文中共 204 條逐字引文，由腳本逐條對本機檔案做「去除多餘空白後的子字串比對」，204 條全部在所標行找到；行號是程式找到的第一個命中行。腳本與來源草稿在 `…/工作暫存區/tmp-udb/`（`resolve.py`、`src.md`）。引文以外的敘述（座標、折線中點、讀圖）不在這個驗證範圍內，已在表中逐項標示來源與可信度。

---

## 還沒做到的

- 那份逐日圖集如果日後找得到合法的掃描檔，德軍各軍可以改成每晚一筆，集團軍也可以改放司令部。
- 5 月 14 日至 17 日德軍各摩托化軍的先頭到了哪裡，文字來源很少；色當渡河後到蒙科爾內之間，古德里安的軍只有推算的位置。
- 5 月 29 日以後裝甲師撤出前線、調往南面的日期與位置沒有記載。
- 第 15 軍的標記一路跟著第 5、第 7 裝甲師；5 月 24 日這兩個師在來源裡歸第 39 軍，何時改隸沒有查到。
- 法軍各集團軍只有圖上番號的位置，沒有司令部；法方的作戰日誌要用瀏覽器到法國的檔案網站查，自動程式讀不到。
- 英國遠征軍 5 月 13 日至 18 日指揮所的兩次搬遷只見於戈特報告的搜尋摘要，沒有放進資料。
