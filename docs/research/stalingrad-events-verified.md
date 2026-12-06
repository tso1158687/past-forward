# 史達林格勒戰役事件節點查證

**狀態：47 個節點已寫入資料（2026-12-06）。這份文件是事件資料的依據；要改 `src/app/data/scenarios/stalingrad-1942/events.ts` 裡的事實，先改這裡。**

這一章沒有參考影片。候選事件來自初步閱讀與維基百科英、俄、德文版條目的時間線（來歷與清單見 [stalingrad-events-candidates.md](stalingrad-events-candidates.md)），
只當成「要查什麼」的清單；這份文件把每一項拿可以取得全文的來源核對，記下來源怎麼說、引文在哪、最後寫進資料的是什麼。

## 結論摘要

- 47 個節點裡，`confirmed` 33 個、`disputed` 14 個、`reported` 0 個（用程式從 `events.ts` 數的）。
  `reported`（只有一個轉述來源）在這一章沒有用到。
- 標為 `disputed` 的 14 個節點各自說法不一的地方（照各節點 `certaintyNote` 濃縮；D 是《Moscow to Stalingrad》，F 是《Stalingrad to Berlin》）：
  - `stalingrad-ordered`（7/19–7/23）：希特勒改令第 6 集團軍奪取史達林格勒的日期：D 寫 19 日（註腳記命令日期 19.7.42），F 寫 18 日；兩書都沒說依據。
  - `southeast-front`（8/5）：8 月 5 日分設兩書一致；統一指揮的日期不同：D 寫葉廖緬科 8 月 10 日接掌，F 與蘇聯《第二次世界大戰史》（經 D 的註腳轉述）寫 13 日。
  - `volga-reached`（8/23）：到伏爾加河的日期：D 與陸軍部小冊記 8 月 23 日；F 寫 21 日突出、三天後到伏爾加河，等於 24 日。到達的確切地點來源只寫「城北的伏爾加河」。
  - `armies-link-up`（8/29–9/3）：兩個德軍集團軍會合的地點：D 寫貢恰拉，F 寫皮托姆尼克附近，兩地相距約 15 公里。D 那句沒標日期，3 日是由上下文推出。
  - `city-assault`（9/13–9/14）：德軍到河的程度：D 寫 14 日 15 時在自來水廠到河、天黑前占近一英里河岸；F 寫 13 日到達第一車站、花了一週才從車站推到河邊。「主車站」與「第一車站」是不是同一座，官方戰史沒說。
  - `thirteenth-guards`（9/15–9/16）：馬馬耶夫崗在 15 日之後歸誰，德蘇說法不同，D 並列兩說、沒有裁決，所以不寫成明確的易手結果；F 只寫此後崗與車站的戰鬥激烈到難分誰攻誰守。
  - `rumanian-third-army`（10/10）：羅馬尼亞第 3 集團軍接防的時間：一本寫 10 月 10 日接管霍皮奧爾河以東，另一本寫 9 月底上來接管，來源沒有說明差別。
  - `uranus-prepared`（11/13）：計畫的起點：一本轉述朱可夫，構想 9 月 12 至 13 日提出、27 或 28 日批准（確切是哪一天來源沒定）；另一本寫 10 月 4 日的會議「啟動規畫」。9 月的部分是蘇方說法，經美國官方戰史轉述，不是蘇方原件。
  - `encirclement`（11/23）：在蘇維埃茨基會師的對象：D 寫機械化第 4 軍，F 寫「第 4 騎兵軍」（IV Cavalry Corps）；資料採 D，但需要另一個來源確認，不是定論。D 註腳引蘇聯戰史的 250,000 是 1943 年初的數字，不是合攏當時的人數。
  - `airlift`（12/1–12/23）：300 噸的意義：D 說那是集團軍每日的最低需求，F 說那是承諾的日噸數、約為每日需求的一半。70 噸與 90 噸口徑不同：前者是 12 月 10 日前後第 6 集團軍的自報平均，後者是事後算出的 12 月 1 日到 23 日平均。
  - `ultimatum`（1/8–1/9）：最後通牒的次數：一本單數，另一本複數，德方公報也寫兩次；遞交日期兩書都沒有直接寫，1 月 8 日與 9 日是由「指環」開始前的「前兩天」推得。281,000 人是官方戰史轉述蘇聯戰史的數字，另一個蘇聯戰史的數字是 212,000。
  - `pitomnik`（1/12–1/17）：皮托姆尼克失守的日期：D 作 1 月 16 日，F 作 1 月 12 日，相差四天，兩書的註腳都引同一頁 Schroeter, Stalingrad, p. 166。依 D 的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，與 12 日失守互相牴觸；這是推論，不是來源寫的，所以兩說並列。
  - `final-assault`（1/22）：古姆拉克失守的日期只有 F 寫（由「次一夜」推得 20 至 21 日夜）。保盧斯的電報沒有明說請求投降，問的是該給部隊什麼命令。保盧斯 1946 年在紐倫堡說，約 1 月 20 日報告之後，最高統帥部回電「投降不可能」，他沒有說是哪一天，措辭也與 22 日電文不同，是他事後的個人說法，不與 22 日電文合併。
  - `north-pocket`（2/2）：兩本官方戰史都沒有寫「投降」二字，也沒寫投降的對象與地點；2 月 2 日是由「2 月 1 日」與「次日 8 時 40 分」推得。兩書的蘇方數字都是轉述蘇聯戰史，註腳引的是同一冊同一頁，不是獨立的計數：D 寫 147,000 具屍體，F 寫 147,200 死傷。
- 候選清單有、沒有放進資料的：
  - 哈爾德 9 月 24 日被免職（E2-07）、希特勒 11 月 8 日在慕尼黑的演說（E2-18）：查證過，但都發生在地圖範圍外，不寫成事件節點（導覽旁白另外處理）。依據：`/tmp/pf-stalingrad-1942/work/SPEC.md` 第五節第 10 條（暫存區，不在專案裡）。
  - 12 月 28 日《作戰命令第 2 號》（A 集團軍群自高加索後撤，E3-16）、包圍圈外的撤退（E4-13）：查證過，不寫成節點；SPEC 第六節只寫「不寫成節點」，沒有寫原因。
  - 候選清單第 6 節建議的第 1 項「1942-06-28 藍色行動開始」：比這一章的第 0 天（7 月 17 日）早，資料裡沒有對應的節點（SPEC 第一節把這一章定在 7 月 17 日起）。
  - 候選清單第 6 節建議的第 12 項「巴甫洛夫大樓」：資料裡沒有對應的節點，SPEC 與草稿筆記都沒有寫原因。
- 候選清單沒有、來源有，用進節點的：草稿筆記只記了兩處。7 月 14 日希特勒把大本營移到文尼察（E1 的「來源有、清單沒有」，`decision-17.txt:29`；第二輪縮稿刪掉了 `stalingrad-ordered` 摘要裡的那一句，現在只留在 `directive-45` 的 `certaintyNote`）；12 月 23 日曼斯坦對保盧斯說「That authority I cannot give today」（E3 的「來源有、清單沒有」，`decision-23.txt:160`；用在 `myshkova` 的摘要）。整個節點是從清單以外加進來的，SPEC 與草稿筆記都沒有記載。
- 草稿筆記列了「報告之間互相矛盾的地方」15 項（見文件最後的「附錄：起草時的句子對照（縮稿前，僅供回溯）」）；各報告原文保持不改，以資料與本文件為準。

## 怎麼查的

- 全文放在暫存區 `/tmp/pf-stalingrad-1942/fulltext/`（暫存區，不在專案裡；沒有放進專案），轉成純文字。事件用到的來源與 `sources.ts` 一致：

| 來源 id                             | 是什麼                                                                                                               | 暫存區裡的全文檔（`fulltext/` 之下）                           | 性質                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------ |
| `ziemke-bauer-moscow-to-stalingrad` | 美國陸軍官方戰史 Ziemke、Bauer《Moscow to Stalingrad: Decision in the East》（1987），報告簡稱 Decision、D17、D19 等 | `hyperwar-ziemke/decision-14.txt` 至 `decision-24.txt`         | 官方戰史，依據德軍檔案與當時蘇聯出版的戰史 |
| `ziemke-stalingrad-to-berlin`       | 美國陸軍官方戰史 Ziemke《Stalingrad to Berlin: The German Defeat in the East》（1968），報告簡稱 Defeat、F3、F4 等   | `hyperwar-ziemke/defeat-1.txt` 至 `defeat-5.txt`               | 官方戰史                                   |
| `da-pam-20-261a`                    | 美國陸軍部小冊 20-261a（1955），第 45 號指令與 1942 年夏天                                                           | `blau/pam20-261a.txt`                                          | 官方出版品（OCR，字之間有雙空白）          |
| `order-227`                         | 第 227 號命令俄文原文（維基文庫謄本）                                                                                | `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext` | 一手史料（轉錄本）                         |
| `imt-paulus-testimony`              | 紐倫堡審判逐字稿，保盧斯 1946 年 2 月 11、12 日作證                                                                  | `avalon-imt/imt-02-11-46.txt`、`imt-02-12-46.txt`              | 一手史料（事後證詞）                       |

`sources.ts` 另外有四筆俄文維基百科的條目，是畫鐵路用的，見 [stalingrad-railways.md](stalingrad-railways.md)，不是事件的依據。

- 四位查證助手各負責一段日期：E1（1942-07-17 至 09-03）、E2（9 月 3 日至 11 月 18 日）、E3（11 月 19 日至 12 月 31 日）、E4（1943-01-01 至 02-02，另含全戰役數字）。
  做法：每個候選事件在兩本官方戰史的全文裡找出講這件事的段落，逐字抄出引文並附「檔案:行號」；每個事件至少要有一則 A 級引文支持「發生了、哪一天、在哪裡」才算確認；
  兩本書或德蘇雙方的說法不同就都列，不選邊。交辦格式見 `tools/front-reading/stalingrad-1942/EVENTS-TASK.md` 與 `BRIEF-COMMON.md`。
- 維基百科只用在候選清單與查座標，不當事件的依據。座標用 1942 年那個地方今日的位置，查法與取捨見 [stalingrad-place-names.md](stalingrad-place-names.md)。
- 可信度分級（A／B／C）的定義與前幾章相同，見 [minsk-events-verified.md](minsk-events-verified.md) 的「可信度分級」。資料裡 A 寫成 `confirmed`、C 寫成 `disputed`、B 寫成 `reported`。

**沒有取得的來源**（照實寫，沒有用記憶補）：

- 蘇聯情報局（Sovinformburo）逐日戰報：在 Internet Archive 上有兩卷掃描，下載被權限檢查擋下，沒有下載。
- 哈爾德日記 1942 年卷：沒有取得。
- 第 41 號與第 45 號指令的德文全文：沒有取得。第 45 號指令只靠陸軍部小冊 20-261a 與兩本官方戰史的敘述。
- 《Soviet War Documents》：權利狀態不明，沒有下載。

所以**蘇軍一側幾乎都是美國官方戰史的轉述**。能讀到蘇方原文的只有第 227 號命令（俄文）；保盧斯的證詞是德方人物事後的說法。蘇方的數字、時間與動機，資料裡一律寫成「官方戰史記」「蘇方公布的數字是」，不當作蘇方原件。

## 寫進資料的節點

日期是事件所在的日曆日；資料裡的「第幾天」從 7 月 17 日算第 0 天。座標是今日的位置，查法見 [stalingrad-place-names.md](stalingrad-place-names.md)。
下表由程式從 `events.ts` 產生（節點順序就是資料裡的順序，照開始日期排序）。各節點的句子對引文見「每個節點的句子對引文」一節，完整報告在後面四個部分。

| #   | id                       | 日期        | 標題                                              | 可信度      | 來源 id                                                                                    |
| --- | ------------------------ | ----------- | ------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------ |
| 1   | `don-bend-contact`       | 7/17        | 德軍先遣隊抵達奇爾河上游的博科夫斯卡亞            | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 2   | `stalingrad-ordered`     | 7/19–7/23   | 希特勒改令第 6 集團軍奪取史達林格勒               | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 3   | `directive-45`           | 7/23–7/25   | 第 45 號指令分派高加索與史達林格勒兩路攻勢        | `confirmed` | `da-pam-20-261a`、`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`       |
| 4   | `kalach-counterattack`   | 7/25–7/28   | 蘇軍兩個坦克集團軍在卡拉奇橋頭堡反擊              | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 5   | `order-227`              | 7/28        | 第 227 號命令「一步也不許後退」下達               | `confirmed` | `order-227`、`ziemke-bauer-moscow-to-stalingrad`                                           |
| 6   | `hoth-turns-northeast`   | 7/31–8/3    | 第 4 裝甲集團軍轉隸 B 集團軍群並轉向東北          | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`da-pam-20-261a`       |
| 7   | `southeast-front`        | 8/5         | 蘇軍分設東南方面軍，葉廖緬科出任司令              | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 8   | `kalach-pocket`          | 8/7–8/11    | 德軍在卡拉奇以西合圍蘇軍第 62 集團軍一部          | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 9   | `don-bend-cleared`       | 8/15–8/18   | 德軍清除頓河彎曲部東北角，蘇軍留下橋頭堡          | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 10  | `don-crossing`           | 8/21        | 第 51 軍在韋爾佳奇渡過頓河                        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 11  | `volga-reached`          | 8/23        | 第 14 裝甲軍衝到伏爾加河，德國空軍轟炸市區        | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`da-pam-20-261a`       |
| 12  | `wietersheim`            | 8/26        | 維特斯海姆請求撤回，保盧斯回覆「不准撤」          | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 13  | `armies-link-up`         | 8/29–9/3    | 第 4 裝甲集團軍突破，與第 6 集團軍在城西會合      | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 14  | `northern-counterattack` | 9/5         | 蘇軍三個集團軍從城北向南反擊                      | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 15  | `kuporosnoye`            | 9/10        | 德軍一個營到達庫波羅斯諾耶，第 62 集團軍被隔開    | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 16  | `chuikov`                | 9/12        | 崔可夫接任第 62 集團軍司令                        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 17  | `city-assault`           | 9/13–9/14   | 德軍攻入市中心，14 日到達主車站與河岸             | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 18  | `thirteenth-guards`      | 9/15–9/16   | 近衛步兵第 13 師渡河進城，馬馬耶夫崗爭奪開始      | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 19  | `centre-secured`         | 9/26        | 保盧斯宣告市中心已確保，戰旗升上市中心建築        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 20  | `orlovka`                | 9/27–10/6   | 德軍北攻工廠區與奧爾洛夫卡，10 月 6 日暫停        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 21  | `don-front`              | 9/28        | 蘇軍改組方面軍，頓河方面軍成立                    | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 22  | `rumanian-third-army`    | 10/10       | 羅馬尼亞第 3 集團軍接手頓河防線                   | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`da-pam-20-261a`       |
| 23  | `tractor-factory`        | 10/14–10/17 | 德軍進攻拖拉機廠，打進「街壘」廠                  | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 24  | `red-october`            | 10/23       | 德軍攻佔「紅十月」廠約一半                        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 25  | `last-assault`           | 11/11       | 德軍在「街壘」廠以東發動進攻，一部到達河岸        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 26  | `uranus-prepared`        | 11/13       | 「天王星」向政治局說明，德軍察覺側翼集結          | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 27  | `uranus-north`           | 11/19       | 「天王星」從頓河北岸展開，突破羅馬尼亞第 3 集團軍 | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 28  | `uranus-south`           | 11/20       | 史達林格勒方面軍從南面突破羅馬尼亞第 6 軍         | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 29  | `paulus-headquarters`    | 11/21       | 保盧斯撤出戈盧賓斯基，希特勒令第 6 集團軍原地不動 | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 30  | `kalach-bridge`          | 11/22       | 蘇軍奪取卡拉奇的頓河橋，保盧斯飛進古姆拉克        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 31  | `hold-or-break-out`      | 11/22–11/24 | 突圍或固守：希特勒 24 日決定守住包圍圈            | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 32  | `encirclement`           | 11/23       | 蘇軍在蘇維埃茨基會師，包圍圈合攏                  | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 33  | `army-group-don`         | 11/27       | 頓河集團軍群正式啟動，曼斯坦評估突圍              | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 34  | `airlift`                | 12/1–12/23  | 12 月 1 日到 23 日的空運：平均每天約 90 噸        | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 35  | `chir-front`             | 12/3        | 蘇軍 12 月 3 日沿奇爾河再度進攻                   | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 36  | `winter-storm`           | 12/12       | 「冬季風暴」解圍行動從科捷利尼科沃開始            | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 37  | `little-saturn`          | 12/16       | 「小土星」行動開始，蘇軍突破義大利第 8 集團軍     | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 38  | `myshkova`               | 12/19–12/23 | 第 57 裝甲軍抵梅什科瓦河，曼斯坦要求突圍被拒      | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 39  | `tatsinskaya`            | 12/24       | 蘇軍前鋒打到塔欽斯卡亞，第 11 裝甲師被調走        | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 40  | `kotelnikovo-retaken`    | 12/24–12/29 | 近衛第 2 集團軍反擊，蘇軍收復科捷利尼科沃         | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 41  | `ultimatum`              | 1/8–1/9     | 蘇軍向第 6 集團軍發出最後通牒，遭到拒絕           | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 42  | `ring`                   | 1/10        | 「指環」作戰開始，蘇軍從西面壓縮包圍圈            | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 43  | `pitomnik`               | 1/12–1/17   | 包圍圈被壓到羅索什卡河一線，皮托姆尼克失守        | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 44  | `final-assault`          | 1/22        | 蘇軍恢復總攻，保盧斯請示，希特勒回電：投降不可能  | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`imt-paulus-testimony` |
| 45  | `pocket-split`           | 1/26        | 蘇軍在馬馬耶夫崗會師，包圍圈被切成兩半            | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |
| 46  | `paulus-surrenders`      | 1/30–1/31   | 保盧斯晉升元帥，次日南口袋投降                    | `confirmed` | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`imt-paulus-testimony` |
| 47  | `north-pocket`           | 2/2         | 北口袋的第 11 軍發出最後電報                      | `disputed`  | `ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`                         |

## 主持人審稿時的修改（2026-12-06）

起草助手交出的 47 個節點，主持人審稿後改了下面幾件事。助手的報告（後面四個部分）保持原樣不改；以資料與這一節為準。

- **第二輪縮稿。** 每個節點的摘要（`summary`）縮到 300 字以內、說明（`certaintyNote`）縮到 220 字以內（現況：摘要最長 299 字、說明最長 212 字）；拿掉內部用語；節點照開始日期排序，日期不為排序而改。第二輪刪掉的句子，逐節點列在文件最後「附錄：起草時的句子對照（縮稿前，僅供回溯）」裡的「第二輪刪掉的句子」。
- **`chir-front` 的日期。** 第一輪為了排在 `airlift`（12 月 1 日起）之前，起日放在 11 月 28 日、迄日 12 月 3 日；第二輪改成單日 12 月 3 日（E3-09 採用的日期），移除 `endDay`，並把陣列照開始日期重排。草稿筆記上半部的編號與 `chir-front` 的日期是第一輪的狀態，以 id 與資料為準。
- **譯名統一**，與地名表一致：「謝拉菲莫維奇」改「綏拉菲莫維奇」、「諾瓦亞卡利特瓦」改「新卡利特瓦」、「齊姆良斯基」改「齊姆良斯卡亞（Tsimlyanskiy）」。四份報告與草稿筆記裡仍是舊寫法，也用「軍團」稱集團軍，不改。
- **事件地點的座標**改成和 [stalingrad-place-names.md](stalingrad-place-names.md) 的地名表同一組（經度, 緯度）：博科夫斯卡亞 41.834, 49.222；史達林格勒 44.515, 48.709；齊姆良斯卡亞 42.273, 47.705（推定的舊村址）；皮托姆尼克 44.25, 48.743；沃羅波諾沃 44.337, 48.682。

### 獨立驗證後的對齊（2026-12-06）

獨立驗證者指出：這份文件沒有照錄 `events.ts` 現行的摘要（`summary`）與說明（`certaintyNote`），原本的「每個節點的句子對引文」一節對的是縮稿前的草稿句序，和現行資料對不起來。

處理：「每個節點的句子對引文」一節已由現行資料用程式重新產生（47 個事件，標題、摘要、說明、可信度、來源 id 逐字照錄），舊的草稿筆記整節移到文件最後的「附錄：起草時的句子對照（縮稿前，僅供回溯）」，內容沒有改。「寫進資料的節點」那張表也由現行資料重新產生，和原本相同。

**第一輪**：逐句核對現行資料，當時共 364 句：相符 277、寫得比原文多 37、找不到依據 0、說明性（不是引文）50。主持人逐一對過官方戰史原文後，把「原文只寫幾號、月份由上下文推得」的不算寫得比原文多（維持原句），其餘真正多寫的 16 句已改寫（有的拆成兩句，所以句數由 364 增為 369）。

**第二輪（依 `events.ts` 現行文字重新產生）**：現行資料共 369 句，每句一列，原文片段都在所寫行號前後各 1 行之內。判定標準調整為：原文只寫幾號、月份由同段上下文推得的句子，判 `相符` 並在判定欄註明「月份由上下文推得（第幾行）」。統計：相符 303 句、寫得比原文多 16 句、找不到依據 0 句、說明性的句子（不是引文）50 句。

**主持人的處理**（第一輪的 37 筆逐筆；「維持」的理由照主持人的說明）：

| id                       | 句     | 第一輪的句子                                                                                                                                              | 處理                                                                                                                                                                                     |
| ------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `don-bend-contact`       | 說明 2 | 兩本官方戰史對蘇軍當天的位置寫法不同：一本說第 62 集團軍在奇爾河上設了警戒線、第 64 集團軍當天才剛開始下車，另一本說兩個集團軍的前進部隊在奇爾河上。      | 已改寫（新句：兩本官方戰史對蘇軍當天的位置寫法不同：一本說第 62 集團軍在奇爾河上設了警戒線、第 64 集團軍 16 日才開始下車、還要一個星期才到齊，另一本說兩個集團軍的前進部隊在奇爾河上。） |
| `stalingrad-ordered`     | 摘要 4 | 同一天，戈爾多夫接替鐵木辛哥，任史達林格勒方面軍司令。                                                                                                    | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `hoth-turns-northeast`   | 說明 1 | 發令的人，兩本官方戰史寫希特勒，陸軍部小冊寫哈爾德（7 月 31 日發給 A、B 兩個集團軍群），應是同一道陸軍總司令部的命令。                                    | 維持（理由：已用「應是」標明是推算）；第二輪判定 寫得比原文多                                                                                                                            |
| `southeast-front`        | 摘要 5 | 之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌，另一本與蘇聯《第二次世界大戰史》作 13 日。                                               | 已改寫（新句：之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌，另一本與蘇聯出版的戰史作 13 日。）                                                                        |
| `southeast-front`        | 說明 2 | 統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯《第二次世界大戰史》（經前一書的註腳轉述）寫 13 日。 | 已改寫（新句：統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯出版的戰史（前一書的註腳轉述，縮寫 IVOVSS）寫 13 日。）               |
| `volga-reached`          | 說明 2 | 《Stalingrad to Berlin》寫 21 日突出、三天後到伏爾加河，等於 24 日。                                                                                      | 維持（理由：已用「等於」標明是推算）；第二輪判定 寫得比原文多                                                                                                                            |
| `wietersheim`            | 摘要 4 | 9 月 16 日，維特斯海姆在又幾次類似的交換意見後被「調去另一職務」，第 14 裝甲軍軍長由胡貝接任。                                                            | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `armies-link-up`         | 摘要 1 | 8 月 29 日，第 4 裝甲集團軍的第 48 裝甲軍到達卡爾波夫卡河；                                                                                               | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `armies-link-up`         | 摘要 5 | 3 日清晨，第 6 集團軍與第 4 裝甲集團軍在沃羅波諾沃西北 7 英里的貢恰拉（Gonchary）接上頭。                                                                 | 維持（理由：下一句已寫明是推論）；第二輪判定 寫得比原文多                                                                                                                                |
| `armies-link-up`         | 說明 1 | 兩個德軍集團軍會合的地點兩本官方戰史不同：《Moscow to Stalingrad》寫貢恰拉，《Stalingrad to Berlin》寫皮托姆尼克附近，兩地相距約 15 公里。                | 維持（理由：距離用座標算）；第二輪判定 寫得比原文多                                                                                                                                      |
| `northern-counterattack` | 摘要 1 | 9 月 3 日，史達林致電朱可夫，說敵人距史達林格勒「三俄里」，要北面與西北面的部隊立刻攻擊；                                                                 | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `northern-counterattack` | 摘要 3 | 9 月 5 日拂曉，朱可夫在近衛第 1 集團軍的觀察所，面對德軍第 14 裝甲軍的北面防線，看反擊開始。                                                              | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `chuikov`                | 摘要 1 | 9 月 12 日早晨，葉廖緬科與赫魯雪夫向新任第 62 集團軍司令崔可夫做簡報。                                                                                    | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `thirteenth-guards`      | 摘要 1 | 9 月 14 日，史達林在克里姆林宮收到當天戰報，指示華西列夫斯基叫葉廖緬科把史達林格勒地區最好的一個師送進去，就是羅季姆采夫少將的近衛步兵第 13 師。          | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `thirteenth-guards`      | 摘要 2 | 羅季姆采夫當天下午到崔可夫的司令部，這個約 1 萬人的師在夜間渡過伏爾加河，官方戰史記他確實打破了德軍在車站以東對河岸的控制。                               | 維持（理由：日期由上下文推得）；第二輪判定 寫得比原文多                                                                                                                                  |
| `centre-secured`         | 摘要 1 | 9 月 26 日下午，保盧斯宣告市中心已確保；                                                                                                                  | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `orlovka`                | 摘要 1 | 保盧斯下令 9 月 27 日開始向北進攻；                                                                                                                       | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `don-front`              | 說明 3 | 日期出自美國官方戰史轉述蘇聯出版的戰史；                                                                                                                  | 維持（理由：主持人維持原句（理由未另記））；第二輪判定 寫得比原文多                                                                                                                      |
| `rumanian-third-army`    | 摘要 1 | 美國陸軍官方戰史《Moscow to Stalingrad》記，10 月 10 日羅馬尼亞第 3 集團軍接管霍皮奧爾河（Khoper）以東的頓河防線；                                        | 維持（理由：月份由上下文推得）；第二輪判定 相符                                                                                                                                          |
| `rumanian-third-army`    | 說明 2 | 防區從哪裡到哪裡來源沒有寫地名，所以地圖只標綏拉菲莫維奇橋頭堡所在的綏拉菲莫維奇，座標取今日同名城鎮，是約略位置。                                        | 已改寫（新句：防區兩端的地名來源沒有寫，只寫在霍皮奧爾河以東，所以地圖只標綏拉菲莫維奇橋頭堡所在的綏拉菲莫維奇，座標取今日同名城鎮，是約略位置。）                                       |
| `red-october`            | 說明 2 | 一本稱「冶金廠」、另一本稱「紅十月」，官方戰史沒有明說是同一座，由上下文判斷。                                                                            | 已改寫（新句：《Stalingrad to Berlin》稱「紅十月」冶金廠，《Moscow to Stalingrad》這一段只寫「冶金廠」。）                                                                               |
| `uranus-prepared`        | 說明 4 | 討論、批准與說明都在莫斯科，在地圖範圍外，所以地圖標的是頓河北側的綏拉菲莫維奇與克列茨卡亞，只是防線一帶的參考。                                          | 已改寫（新句：討論、批准與說明都不在前線（官方戰史寫在史達林的辦公室，以及向政治局與最高統帥部說明），所以地圖標的是頓河北側的綏拉菲莫維奇與克列茨卡亞，只是防線一帶的參考。）           |
| `hold-or-break-out`      | 說明 1 | 賽德利茨認為突圍不可避免，約在 23 日夜到 24 日凌晨開始把第 51 軍幾個師往後撤；                                                                            | 維持（理由：已用「約」標明是推算）；第二輪判定 寫得比原文多                                                                                                                              |
| `encirclement`           | 摘要 1 | 11 月 23 日深夜，在互換綠色識別信號彈之後，渡過頓河、又前進十英里的蘇軍坦克第 4 軍，在蘇維埃茨基（Sovetskiy）與機械化第 4 軍會師，包圍圈合攏。            | 已改寫（新句：11 月 23 日晚，在互換綠色識別信號彈之後，渡過頓河、又前進十英里的蘇軍坦克第 4 軍，在蘇維埃茨基（Sovetskiy）與機械化第 4 軍會師，包圍圈合攏。）                             |
| `encirclement`           | 說明 3 | 《Moscow to Stalingrad》註腳引蘇聯戰史的 250,000 是 1943 年初的數字，不是合攏當時的人數。                                                                 | 已改寫（新句：同書的註腳另引蘇聯戰史的 250,000，附在 1943 年 1 月初頓河方面軍兵力那一句，不是合攏當時的人數。）                                                                          |
| `army-group-don`         | 摘要 2 | 集團軍群 11 月 27 日正式啟動，曼斯坦當天得知更多內情。                                                                                                    | 已改寫（新句：集團軍群 11 月 27 日正式啟動，之後曼斯坦得知，他同樣不會得到下令突圍的權限。）                                                                                             |
| `airlift`                | 摘要 2 | 戈林在 11 月 24 日保證空軍每天能運 600 噸進包圍圈；                                                                                                       | 已改寫（新句：戈林保證空軍每天能運 600 噸進包圍圈，官方戰史把這個保證寫在希特勒 11 月 24 日決定固守那一段；）                                                                            |
| `airlift`                | 摘要 3 | 12 月 10 日前後，第 6 集團軍自己報告平均每天只運到 70 噸；                                                                                                | 維持（理由：已用「前後」標明是推算）；第二輪判定 寫得比原文多                                                                                                                            |
| `airlift`                | 說明 2 | 70 噸與 90 噸口徑不同：前者是 12 月 10 日前後第 6 集團軍的自報平均，後者是事後算出的 12 月 1 日到 23 日平均。                                             | 已改寫（新句：70 噸與 90 噸口徑不同：前者是第 6 集團軍的自報平均，官方戰史寫在曼斯坦 12 月 10 日決定發動解圍那一段，沒有另寫日期；後者是 12 月 1 日到 23 日的平均。）                    |
| `chir-front`             | 摘要 1 | 11 月底，第 17 軍守著奇爾河北段，羅馬尼亞第 3 集團軍守著南面直到奇爾河與頓河匯流處；                                                                      | 維持（理由：日期由上下文推得）；第二輪判定 寫得比原文多                                                                                                                                  |
| `myshkova`               | 摘要 2 | 曼斯坦同日向希特勒表示，他相信唯一的辦法是令第 6 集團軍突圍，並通知保盧斯準備「雷鳴」（DONNERSCHLAG）行動，也就是突圍。                                   | 已改寫（新句：曼斯坦同日向希特勒表示，他相信唯一的辦法是令第 6 集團軍突圍；他通知保盧斯準備「雷鳴」（DONNERSCHLAG）行動，也就是突圍，但要等命令才開始。）                                |
| `kotelnikovo-retaken`    | 說明 1 | 另一本官方戰史說近衛第 2 集團軍是史達林格勒方面軍趕到梅什科瓦河的，並把撤退寫成「從」科捷利尼科沃撤到薩爾河，不影響 29 日收復。                           | 已改寫（新句：另一本官方戰史說近衛第 2 集團軍是史達林格勒方面軍趕到梅什科瓦河的，並把撤退寫成「從」科捷利尼科沃撤到薩爾河；29 日收復依《Moscow to Stalingrad》。）                       |
| `ultimatum`              | 摘要 1 | 1 月 1 日起，史達林格勒方面軍把它在包圍圈南面的三個集團軍交給頓河方面軍，並改名為南方方面軍；                                                             | 已改寫（新句：1 月 1 日，史達林格勒方面軍改名為南方方面軍，把包圍圈上的三個集團軍留下；）                                                                                                |
| `ultimatum`              | 說明 3 | 281,000 人是官方戰史轉述蘇聯戰史的數字，另一個蘇聯戰史的數字是 212,000。                                                                                  | 已改寫（新句：281,000 人，官方戰史說是蘇聯方面的數字；同一個註腳另記蘇聯戰史的數字是 212,000。）                                                                                         |
| `ring`                   | 說明 1 | 兩本官方戰史都只稱西面的「鼻子」，沒有「馬里諾夫卡突出部」這個說法，所以不用這個地名。                                                                    | 已改寫（新句：《Moscow to Stalingrad》稱西面的「鼻子」，《Stalingrad to Berlin》寫西面與南面；兩本都沒有「馬里諾夫卡突出部」這個說法，所以不用這個地名。）                               |
| `pitomnik`               | 說明 2 | 依《Moscow to Stalingrad》的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，與 12 日失守互相牴觸；                                    | 維持（理由：下一句已寫明是推論）；第二輪判定 寫得比原文多                                                                                                                                |
| `paulus-surrenders`      | 摘要 1 | 保盧斯在 1 月 31 日被俘的前一天晉升為元帥，成為第一個被俘的德國元帥。                                                                                     | 維持（理由：下一句已寫明是推論）；第二輪判定 寫得比原文多                                                                                                                                |

**仍判「寫得比原文多」的句子**（16 句，找不到依據 0 句）。其中 5 句是主持人改寫後的新句，其餘是維持原句、不屬於「月份由上下文推得」的項目（日期或推論由上下文推出）。資料沒有因此再修改。

| id                     | 句     | 句子                                                                                                                                                           | 判定與原因                                                                                                                                                                                                                             |
| ---------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hoth-turns-northeast` | 說明 1 | 發令的人，兩本官方戰史寫希特勒，陸軍部小冊寫哈爾德（7 月 31 日發給 A、B 兩個集團軍群），應是同一道陸軍總司令部的命令。                                         | 寫得比原文多：兩本官方戰史與陸軍部小冊各自記了發令者與日期，但沒有任何一處說它們是「同一道」命令；「應是同一道陸軍總司令部的命令」是把註腳 44（OKH 總參謀部命令）與三處敘述合併後的推論。（小冊原文 OCR 把 Halder 印成 Haider。）      |
| `southeast-front`      | 摘要 5 | 之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌，另一本與蘇聯出版的戰史作 13 日。                                                              | 寫得比原文多：10 日與 13 日都有原文（月份由上下文推得，decision-19.txt:38、defeat-3.txt:54）；但原文只寫縮寫 IVOVSS，沒有說它是「蘇聯出版的戰史」，這個說明是依縮寫判斷的（decision-19.txt:245）。                                     |
| `southeast-front`      | 說明 2 | 統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯出版的戰史（前一書的註腳轉述，縮寫 IVOVSS）寫 13 日。     | 寫得比原文多：兩書的 10 日與 13 日、以及前一書註腳 8 轉述 IVOVSS 作 13 日都有原文（decision-19.txt:245）；句中已標明縮寫 IVOVSS，但「蘇聯出版的戰史」是依縮寫判斷，原文沒有展開縮寫。                                                  |
| `volga-reached`        | 說明 2 | 《Stalingrad to Berlin》寫 21 日突出、三天後到伏爾加河，等於 24 日。                                                                                           | 寫得比原文多：原文只寫「21 日突出、三天內到伏爾加河」，沒有寫「24 日」；24 日是由 21 加三推算出來的。                                                                                                                                  |
| `armies-link-up`       | 摘要 5 | 3 日清晨，第 6 集團軍與第 4 裝甲集團軍在沃羅波諾沃西北 7 英里的貢恰拉（Gonchary）接上頭。                                                                      | 寫得比原文多：原文只寫 In the early morning hours，沒有標日期；3 日是由前一句 On the 3d（空襲）與另一本「2 日中午進攻、次日接觸」推出。                                                                                                |
| `armies-link-up`       | 說明 1 | 兩個德軍集團軍會合的地點兩本官方戰史不同：《Moscow to Stalingrad》寫貢恰拉，《Stalingrad to Berlin》寫皮托姆尼克附近，兩地相距約 15 公里。                     | 寫得比原文多：兩書地點不同這點原文有寫；但「兩地相距約 15 公里」原文沒有，是另外估算的距離。                                                                                                                                           |
| `thirteenth-guards`    | 摘要 2 | 羅季姆采夫當天下午到崔可夫的司令部，這個約 1 萬人的師在夜間渡過伏爾加河，官方戰史記他確實打破了德軍在車站以東對河岸的控制。                                    | 寫得比原文多：原文只寫 Rodimtsev was at Chuikov's headquarters in the afternoon，沒有說是哪一天，「當天下午」「夜間渡河」的日期由上下文推出；約 1 萬人與打破車站以東河岸控制則與原文相符。                                             |
| `don-front`            | 說明 3 | 日期出自美國官方戰史轉述蘇聯出版的戰史；                                                                                                                       | 寫得比原文多：註腳 53 只寫縮寫 IVOVSS、IVMV，全文沒有展開縮寫；視為蘇聯戰史是依縮寫與書中 History of the Great Patriotic War 的提法判斷。                                                                                              |
| `uranus-prepared`      | 說明 4 | 討論、批准與說明都不在前線（官方戰史寫在史達林的辦公室，以及向政治局與最高統帥部說明），所以地圖標的是頓河北側的綏拉菲莫維奇與克列茨卡亞，只是防線一帶的參考。 | 寫得比原文多：史達林的辦公室（9 月 12 日討論）、回到莫斯科批准（9 月底）、向政治局與最高統帥部說明（11 月 13 日）都有原文；但「都不在前線」是推論：11 月 13 日說明的地點原文沒寫（decision-22.txt:85），「史達林的辦公室」也沒寫城市。 |
| `hold-or-break-out`    | 說明 1 | 賽德利茨認為突圍不可避免，約在 23 日夜到 24 日凌晨開始把第 51 軍幾個師往後撤；                                                                                 | 寫得比原文多：原文只寫 "During the night"，接在 23 日段落之後；「約 23 日夜到 24 日凌晨」是由上下文推出的時間，原文沒有寫具體日期與凌晨。                                                                                              |
| `encirclement`         | 說明 3 | 同書的註腳另引蘇聯戰史的 250,000，附在 1943 年 1 月初頓河方面軍兵力那一句，不是合攏當時的人數。                                                                | 寫得比原文多：註腳 65 確實在這一句（1 月 1 日之後頓河方面軍兵力）上，也記了 250,000，位置與句子相符；但原文只寫縮寫 IVMV，沒有說它是「蘇聯戰史」，這是依縮寫判斷。「不是合攏當時的人數」是由所附正文（1 月 1 日之後）推出。            |
| `airlift`              | 摘要 3 | 12 月 10 日前後，第 6 集團軍自己報告平均每天只運到 70 噸；                                                                                                     | 寫得比原文多：70 噸與第 6 集團軍自報相符；但原文沒有寫日期，只是接在「曼斯坦 10 日決定繼續進行」之後，「12 月 10 日前後」是由前後文推出。                                                                                              |
| `chir-front`           | 摘要 1 | 11 月底，第 17 軍守著奇爾河北段，羅馬尼亞第 3 集團軍守著南面直到奇爾河與頓河匯流處；                                                                           | 寫得比原文多：防線配置相符；但這句原文沒有自己的日期，「11 月底」是由前一句 "By 28 November" 的段落脈絡推出。                                                                                                                          |
| `ultimatum`            | 說明 4 | 同一個註腳另記蘇聯戰史的數字是 212,000。                                                                                                                       | 寫得比原文多：註腳 65 記 212,000 相符；但原文只寫縮寫 IVMV，「蘇聯戰史」是依縮寫判斷。                                                                                                                                                 |
| `pitomnik`             | 說明 2 | 依《Moscow to Stalingrad》的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，與 12 日失守互相牴觸；                                         | 寫得比原文多：12 日夜到羅索什卡河、15 日突破羅索什卡線，這兩個日期原文有；但「羅索什卡河在皮托姆尼克以西」與「與 12 日失守互相牴觸」是作者的推論，原文沒有寫兩者的相對位置，只寫 65 軍「aimed past Pitomnik」。                        |
| `paulus-surrenders`    | 摘要 1 | 保盧斯在 1 月 31 日被俘的前一天晉升為元帥，成為第一個被俘的德國元帥。                                                                                          | 寫得比原文多：原文只寫「被俘的前一天晉升」，沒有寫被俘日期為 1 月 31 日；31 日是由同段落 31 日 0615 電報的順序推得。                                                                                                                   |

另記一筆：`paulus-surrenders` 的說明原本寫「把 Ziemke 的 Red Square 當作該廣場」，已改成「把官方戰史寫的 Red Square（紅場）當作該廣場」（現行 `events.ts` 的文字是「把官方戰史寫的 Red Square（紅場）當作該廣場是推定，是約略位置」）。

## 每個節點的句子對引文

下面由現行的 `events.ts` 用程式產生：每個事件一小節，標題、摘要、說明、可信度與來源 id 逐字照錄資料，再把摘要與說明拆成句子（以「。」「；」為界），每句一列，寫出依據在全文的哪一行。全文放在暫存區 `/tmp/pf-stalingrad-1942/fulltext/`（不在專案裡），「檔案」是相對於它的路徑。

- 判定有四種：`相符`（全文明白寫了這句講的事）、`寫得比原文多`（找得到相關原文，但句子裡有某個細節原文沒寫，例如由上下文推出的月份、合併兩處得到的結論；判定欄寫明是哪個細節）、`找不到依據`、`說明，不是引文`（只講資料處理方式的句子，例如座標是約略位置）。
- 「兩書沒有寫 X」一類的否定句，依據欄寫的是實際搜尋的字詞、檔案與命中筆數，不是引文；判定 `相符` 表示搜尋沒有命中與句子矛盾的原文。
- 原文片段逐字取自所寫的「檔案:行號」前後各 1 行之內（空白差異不計）。原文只寫幾號、月份由同段上下文推得的句子，判成 `相符`，判定欄註明「月份由上下文推得（第幾行）」。
- 舊的草稿筆記（縮稿前的句序）放在文件最後的「附錄：起草時的句子對照（縮稿前，僅供回溯）」。

### 1. don-bend-contact（7/17）

**標題**

> 德軍先遣隊抵達奇爾河上游的博科夫斯卡亞

**摘要**

> 7 月 17 日，保盧斯所部兩個師的先遣隊在只遇到輕微抵抗的情況下，進入奇爾河上游的博科夫斯卡亞（Bokovskaya）。美國陸軍官方戰史記，蘇聯文獻把德軍 7 月 17 日出現在奇爾河當作史達林格勒防禦戰的開始。在這之前的 7 月 12 日，蘇軍最高統帥部用鐵木辛哥的西南方面軍司令部、第 62、63、64 三個預備集團軍，以及原西南方面軍留下的第 21 集團軍，組成史達林格勒方面軍。

**說明**

> 蘇方以 7 月 17 日為起點，是美國官方戰史轉述蘇聯文獻的說法，不是蘇方原件。兩本官方戰史對蘇軍當天的位置寫法不同：一本說第 62 集團軍在奇爾河上設了警戒線、第 64 集團軍 16 日才開始下車、還要一個星期才到齊，另一本說兩個集團軍的前進部隊在奇爾河上。座標取今日同名村落，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                                     | 依據（檔案:行號）                                                                                                                                         | 原文片段                                                                                                                                                                                                                                                                                                                                                                    | 判定                                                                       |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 摘要 1 | 7 月 17 日，保盧斯所部兩個師的先遣隊在只遇到輕微抵抗的情況下，進入奇爾河上游的博科夫斯卡亞（Bokovskaya）。                                                               | `hyperwar-ziemke/decision-17.txt:63`<br>`hyperwar-ziemke/decision-17.txt:248`                                                                             | `During the day on the 17th, advance detachments of two of Paulus' divisions after meeting only light resistance entered Bokovskaya on the upper Chir River.`<br>`AOK 6, Ia Kriegstagebuch Nr. 12, 17 Jul 42, AOK 6 22855/1 file.`                                                                                                                                          | 相符                                                                       |
| 摘要 2 | 美國陸軍官方戰史記，蘇聯文獻把德軍 7 月 17 日出現在奇爾河當作史達林格勒防禦戰的開始。                                                                                    | `hyperwar-ziemke/decision-17.txt:64`                                                                                                                      | `The appearance of the Germans on the Chir on 17 July is taken in the Soviet literature as the beginning of the defensive battle for Stalingrad.`                                                                                                                                                                                                                           | 相符                                                                       |
| 摘要 3 | 在這之前的 7 月 12 日，蘇軍最高統帥部用鐵木辛哥的西南方面軍司令部、第 62、63、64 三個預備集團軍，以及原西南方面軍留下的第 21 集團軍，組成史達林格勒方面軍。              | `hyperwar-ziemke/decision-17.txt:50`                                                                                                                      | `On 12 July, the Stavka created the Stalingrad Front, using Marshal Timoshenko's Headquarters, Southwest Front, and three reserve armies, Sixty-second, Sixty-third, and Sixty fourth, plus what was left of the former Southwest Front's Twenty-first Army.`                                                                                                               | 相符                                                                       |
| 說明 1 | 蘇方以 7 月 17 日為起點，是美國官方戰史轉述蘇聯文獻的說法，不是蘇方原件。                                                                                                | `hyperwar-ziemke/decision-17.txt:64`<br>`hyperwar-ziemke/defeat-3.txt:18`                                                                                 | `The appearance of the Germans on the Chir on 17 July is taken in the Soviet literature as the beginning of the defensive battle for Stalingrad.`<br>`Soviet historians set the starting date of the Stalingrad battle (the battle on the Volga in post-Stalin Soviet usage) as 17 July 1942`                                                                               | 相符：蘇軍起算日是兩書轉述的「蘇聯文獻／蘇聯史家」說法，全文沒有蘇方原件。 |
| 說明 2 | 兩本官方戰史對蘇軍當天的位置寫法不同：一本說第 62 集團軍在奇爾河上設了警戒線、第 64 集團軍 16 日才開始下車、還要一個星期才到齊，另一本說兩個集團軍的前進部隊在奇爾河上。 | `hyperwar-ziemke/decision-17.txt:52`<br>`hyperwar-ziemke/decision-17.txt:52`<br>`hyperwar-ziemke/decision-17.txt:52`<br>`hyperwar-ziemke/defeat-3.txt:18` | `A day later, his own army, which was assigned to the southern half of the front inside the Don bend, was only beginning to detrain`<br>`Another week would pass before all of it arrived.`<br>`had a picket line on the Chir River`<br>`committed two newly created armies, the Sixty-second and Sixty-fourth Armies, in the Don bend, their forward elements on the Chir` | 相符：「16 日」由同段「on the 15th」加「A day later」換算（第 52 行）。    |
| 說明 3 | 座標取今日同名村落，是約略位置。                                                                                                                                         | —                                                                                                                                                         | —                                                                                                                                                                                                                                                                                                                                                                           | 說明，不是引文                                                             |

### 2. stalingrad-ordered（7/19–7/23）

**標題**

> 希特勒改令第 6 集團軍奪取史達林格勒

**摘要**

> 美國陸軍官方戰史記，希特勒 7 月 17 日夜給 B 集團軍群的命令，要第 6 集團軍已到博科夫斯卡亞的兩個師向東推進，並「朝史達林格勒方向取地」。7 月 19 日的命令要保盧斯只留輕兵守頓河，「以大膽的高速突擊奪取史達林格勒」，並從第 4 裝甲集團軍撥給他第 51 軍與第 14 裝甲軍。7 月 23 日，第 6 集團軍在奇爾河以東撞上蘇軍的主線；同一天，戈爾多夫接替鐵木辛哥，任史達林格勒方面軍司令。

**說明**

> 改令的日期兩本官方戰史不同：《Moscow to Stalingrad》寫 19 日（註腳記命令日期 19.7.42），《Stalingrad to Berlin》寫 18 日；兩書都沒說依據。戈爾多夫接任的月份是從上文推出的。命令本身不是在卡拉奇或史達林格勒下的，地圖只標這兩處作為作戰目標，座標是今日位置，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                    | 依據（檔案:行號）                                                                                                                                                                              | 原文片段                                                                                                                                                                                                                                                                                                                                                                                 | 判定                                                                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 美國陸軍官方戰史記，希特勒 7 月 17 日夜給 B 集團軍群的命令，要第 6 集團軍已到博科夫斯卡亞的兩個師向東推進，並「朝史達林格勒方向取地」。 | `hyperwar-ziemke/decision-17.txt:68`<br>`hyperwar-ziemke/decision-17.txt:68`<br>`hyperwar-ziemke/decision-17.txt:254`                                                                          | `Hitler included in the night's dispatches, also, an order to Army Group B.`<br>`by gaining ground in the direction of Stalingrad make it difficult for the enemy to build a defense west of the Volga`<br>`OKH, GenStdH, Op. Abt. (IS/B) Nr. 420505/42, an H. Gr. A, 17.7.42`                                                                                                           | 相符：月份與日期由註腳（17.7.42）與前段「17 July」支持。                                                             |
| 摘要 2 | 7 月 19 日的命令要保盧斯只留輕兵守頓河，「以大膽的高速突擊奪取史達林格勒」，並從第 4 裝甲集團軍撥給他第 51 軍與第 14 裝甲軍。           | `hyperwar-ziemke/decision-17.txt:79`<br>`hyperwar-ziemke/decision-17.txt:79`<br>`hyperwar-ziemke/decision-17.txt:260`                                                                          | `Paulus was to leave light security on the Don and "take possession of Stalingrad by a daring high-speed assault."`<br>`He would get as reinforcements from Fourth Panzer Army, the LI Corps with three infantry divisions, and XIV Panzer Corps with two motorized divisions and one panzer division.`<br>`OKH, GenStdH, Op. Abt. (I) Nr. 420508/42, an H. Gr. A und H. Gr. B, 19.7.42` | 相符：19 日只出現在註腳 18 的命令日期；第 51 軍 = LI Corps。                                                         |
| 摘要 3 | 7 月 23 日，第 6 集團軍在奇爾河以東撞上蘇軍的主線；                                                                                     | `hyperwar-ziemke/decision-17.txt:105`<br>`hyperwar-ziemke/decision-17.txt:273`                                                                                                                 | `On the 23d, it did notice a change when it hit their main line east of the Chir.`<br>`AOK 6, Ia Kriegstagebuch Nr. 13, 23 Jul 42, AOK 6 23948/11 file.`                                                                                                                                                                                                                                 | 相符                                                                                                                 |
| 摘要 4 | 同一天，戈爾多夫接替鐵木辛哥，任史達林格勒方面軍司令。                                                                                  | `hyperwar-ziemke/decision-17.txt:102`                                                                                                                                                          | `On the 23d, General Leytenant V. N. Gordov, who had been commanding general, Twenty-first Army and had nominally commanded Sixty-fourth Army for a few days, replaced Timoshenko as commander of Stalingrad Front.`                                                                                                                                                                     | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-17.txt:102）。                                              |
| 說明 1 | 改令的日期兩本官方戰史不同：《Moscow to Stalingrad》寫 19 日（註腳記命令日期 19.7.42），《Stalingrad to Berlin》寫 18 日；              | `hyperwar-ziemke/decision-17.txt:260`<br>`hyperwar-ziemke/defeat-3.txt:34`                                                                                                                     | `OKH, GenStdH, Op. Abt. (I) Nr. 420508/42, an H. Gr. A und H. Gr. B, 19.7.42`<br>`On the 18th Hitler took an infantry corps and XIV Panzer Corps out of the concentration north of Rostov`                                                                                                                                                                                               | 相符                                                                                                                 |
| 說明 2 | 兩書都沒說依據。                                                                                                                        | 全文搜尋「18 July」於 `hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「19 July」於 `hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆 | —                                                                                                                                                                                                                                                                                                                                                                                        | 相符：全文搜尋無命中；兩書都沒有對 18／19 日的差異作任何說明（此處只能以關鍵字搜尋佐證，無法逐段證明「沒說依據」）。 |
| 說明 3 | 戈爾多夫接任的月份是從上文推出的。                                                                                                      | —                                                                                                                                                                                              | —                                                                                                                                                                                                                                                                                                                                                                                        | 說明，不是引文                                                                                                       |
| 說明 4 | 命令本身不是在卡拉奇或史達林格勒下的，地圖只標這兩處作為作戰目標，座標是今日位置，是約略位置。                                          | —                                                                                                                                                                                              | —                                                                                                                                                                                                                                                                                                                                                                                        | 說明，不是引文                                                                                                       |

### 3. directive-45（7/23–7/25）

**標題**

> 第 45 號指令分派高加索與史達林格勒兩路攻勢

**摘要**

> 陸軍部小冊與美國陸軍官方戰史都記，第 45 號指令在 7 月 23 日發出；官方戰史說它 25 日當天送達 A、B 兩個集團軍群，題為繼續「不倫瑞克」（BRAUNSCHWEIG）作戰。原先的 BLAU IV 第一次被明確寫出，交給 A 集團軍群，代號 EDELWEISS。B 集團軍群的代號是 FISCHREIHER（蒼鷺），保留原有的兩項任務：防守頓河一線，並奪取史達林格勒。

**說明**

> 指令發出地來源沒寫，希特勒的大本營當時在地圖範圍外的文尼察，所以地圖只標指令針對的史達林格勒，座標是今日伏爾加格勒市中心。25 日是美國官方戰史說的送達日；陸軍部小冊沒寫送達日，也沒有 EDELWEISS、FISCHREIHER 這兩個代號。

**可信度**：`confirmed`

**來源 id**：`da-pam-20-261a`、`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                       | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                        | 原文片段                                                                                                                                                                              | 判定                                                                                                                                                                                            |
| ------ | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 陸軍部小冊與美國陸軍官方戰史都記，第 45 號指令在 7 月 23 日發出；                                                          | `blau/pam20-261a.txt:10042`<br>`hyperwar-ziemke/decision-17.txt:277`                                                                                                                                                                                                                                                     | `fensive, was issued on 23 July. In the preamble Hitler stated that`<br>`OKW, WFSt, Op. Nr. 551288/42, Weisung Nr. 45 fuer die Fortsetzung der Operation "BRAUNSCHWEIG," 23.7.42`     | 相符                                                                                                                                                                                            |
| 摘要 2 | 官方戰史說它 25 日當天送達 A、B 兩個集團軍群，題為繼續「不倫瑞克」（BRAUNSCHWEIG）作戰。                                   | `hyperwar-ziemke/decision-17.txt:115`                                                                                                                                                                                                                                                                                    | `During the day on the 25th, Directive 45 reached Army Groups A and B. It was entitled "for the continuation of Operation BRAUNSCHWEIG [BLAU]."`                                      | 相符                                                                                                                                                                                            |
| 摘要 3 | 原先的 BLAU IV 第一次被明確寫出，交給 A 集團軍群，代號 EDELWEISS。                                                         | `hyperwar-ziemke/decision-17.txt:117`                                                                                                                                                                                                                                                                                    | `What had been BLAU IV was for the first time spelled out, and it was assigned to Army Group A as Operation EDELWEISS.`                                                               | 相符                                                                                                                                                                                            |
| 摘要 4 | B 集團軍群的代號是 FISCHREIHER（蒼鷺），保留原有的兩項任務：防守頓河一線，並奪取史達林格勒。                               | `hyperwar-ziemke/decision-17.txt:125`                                                                                                                                                                                                                                                                                    | `Under the code name FISCHREIHER ("heron"), Army Group B would retain the two missions it already had, namely, to defend the line of the Don and to take Stalingrad.`                 | 相符                                                                                                                                                                                            |
| 說明 1 | 指令發出地來源沒寫，希特勒的大本營當時在地圖範圍外的文尼察，所以地圖只標指令針對的史達林格勒，座標是今日伏爾加格勒市中心。 | `hyperwar-ziemke/decision-17.txt:29`<br>`blau/pam20-261a.txt:9826`<br>全文搜尋「issued at」於 `hyperwar-ziemke/decision-17.txt`、`blau/pam20-261a.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「issued from」於 `hyperwar-ziemke/decision-17.txt`、`blau/pam20-261a.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆 | `A day later, Hitler shifted the Fuehrer Headquarters from East Prussia to Vinnitsa in the western Ukraine.`<br>`woods 10 miles northeast of Vinnitsa along the highway to Zhitomir.` | 相符：兩處原文只寫指令「發出日期」，沒有寫發出地；大本營在文尼察由 Ziemke 與陸軍部小冊的總述佐證。                                                                                              |
| 說明 2 | 25 日是美國官方戰史說的送達日；                                                                                            | `hyperwar-ziemke/decision-17.txt:115`                                                                                                                                                                                                                                                                                    | `During the day on the 25th, Directive 45 reached Army Groups A and B.`                                                                                                               | 相符                                                                                                                                                                                            |
| 說明 3 | 陸軍部小冊沒寫送達日，也沒有 EDELWEISS、FISCHREIHER 這兩個代號。                                                           | 全文搜尋「EDELWEISS」於 `blau/pam20-261a.txt`：0 筆<br>全文搜尋「FISCHREIHER」於 `blau/pam20-261a.txt`：0 筆<br>全文搜尋「25 July」於 `blau/pam20-261a.txt`：3 筆                                                                                                                                                        | —                                                                                                                                                                                     | 相符：陸軍部小冊全文搜尋，EDELWEISS、FISCHREIHER 無命中；「25 July」的三處命中（行 4135、10160、10172）分屬 1941 年凱特爾視察與 7 月底 A 集團軍群的坦克、油料狀況，都不是第 45 號指令的送達日。 |

### 4. kalach-counterattack（7/25–7/28）

**標題**

> 蘇軍兩個坦克集團軍在卡拉奇橋頭堡反擊

**摘要**

> 美國陸軍官方戰史轉述莫斯卡連科的回憶錄：他 7 月 25 日指揮第 1 坦克集團軍開始反擊，華西列夫斯基以蘇軍最高統帥部代表的身分在場；該集團軍有坦克第 13 軍與坦克第 28 軍（共三百多輛坦克）和一個步兵師，克魯琴金的第 4 坦克集團軍 28 日帶一個坦克軍加入。德軍這一側，第 6 集團軍參謀長 25 日對 B 集團軍群作戰處長說：「暫時出現某種危機。」26 日，保盧斯把卡拉奇周圍的前鋒收回。

**說明**

> 蘇軍反擊的日期、番號與坦克數是美國官方戰史轉述莫斯卡連科回憶錄，沒有蘇方原件。座標是今日位置，是約略位置；橋頭堡的範圍來源只寫從卡拉奇到下奇爾斯卡亞。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                           | 依據（檔案:行號）                                                              | 原文片段                                                                                                                                                                                                                                                                         | 判定                                                           |
| ------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 摘要 1 | 美國陸軍官方戰史轉述莫斯卡連科的回憶錄：他 7 月 25 日指揮第 1 坦克集團軍開始反擊，華西列夫斯基以蘇軍最高統帥部代表的身分在場； | `hyperwar-ziemke/decision-17.txt:193`<br>`hyperwar-ziemke/decision-17.txt:305` | `General Mayor K. S. Moskalenko, who had taken command of First Tank Army three days before, began the counterattack on 25 July, with General Vasilevskiy present as Stavka representative.`<br>`Moskalenko, Na yugo-zapodnom napravlenii, pp. 263-80; IVOVSS, vol. II, p. 429.` | 相符：轉述的是 Moskalenko 的回憶錄（註腳 40）。                |
| 摘要 2 | 該集團軍有坦克第 13 軍與坦克第 28 軍（共三百多輛坦克）和一個步兵師，克魯琴金的第 4 坦克集團軍 28 日帶一個坦克軍加入。          | `hyperwar-ziemke/decision-17.txt:193`                                          | `The army, Moskalenko says, had XIII and XXVIII Tank Corps (with just over three hundred tanks) and one rifle division. Fourth Tank Army, under General Mayor V. D. Kruchenkin, joined in on the 28th with one tank corps.`                                                      | 相符                                                           |
| 摘要 3 | 德軍這一側，第 6 集團軍參謀長 25 日對 B 集團軍群作戰處長說：「暫時出現某種危機。                                               | `hyperwar-ziemke/decision-17.txt:109`                                          | `The army chief of staff told the army group operations chief, "For the moment a certain crisis has developed."`                                                                                                                                                                 | 相符                                                           |
| 摘要 4 | 」26 日，保盧斯把卡拉奇周圍的前鋒收回。                                                                                        | `hyperwar-ziemke/decision-17.txt:133`                                          | `Paulus had to pull his spearhead around Kalach back on the 26th.`                                                                                                                                                                                                               | 相符                                                           |
| 說明 1 | 蘇軍反擊的日期、番號與坦克數是美國官方戰史轉述莫斯卡連科回憶錄，沒有蘇方原件。                                                 | `hyperwar-ziemke/decision-17.txt:193`<br>`hyperwar-ziemke/decision-17.txt:305` | `The army, Moskalenko says, had XIII and XXVIII Tank Corps (with just over three hundred tanks) and one rifle division.`<br>`Moskalenko, Na yugo-zapodnom napravlenii, pp. 263-80; IVOVSS, vol. II, p. 429.`                                                                     | 相符：蘇軍數字出自 Moskalenko 回憶錄的轉述，書中沒有蘇方原件。 |
| 說明 2 | 座標是今日位置，是約略位置；                                                                                                   | —                                                                              | —                                                                                                                                                                                                                                                                                | 說明，不是引文                                                 |
| 說明 3 | 橋頭堡的範圍來源只寫從卡拉奇到下奇爾斯卡亞。                                                                                   | `hyperwar-ziemke/decision-17.txt:109`                                          | `the Russians were still holding a forty-mile-wide and twenty-mile-deep bridgehead from Kalach to Nizhne Chirskaya.`                                                                                                                                                             | 相符                                                           |

### 5. order-227（7/28）

**標題**

> 第 227 號命令「一步也不許後退」下達

**摘要**

> 7 月 28 日，史達林以國防人民委員的身分簽署第 227 號命令，通稱「一步也不許後退！」（Ни шагу назад!）。命令的俄文原文要求各方面軍在轄區內組建一到三個懲戒營（每營 800 人）；各集團軍組建五到十個懲戒連（每連 150 到 200 人），以及三到五個阻截隊（每隊至多 200 人），阻截隊設在不穩定師的緊後方，遇到恐慌與無秩序後退時就地槍決恐慌者與怯戰者。美國陸軍官方戰史引的德軍檔案譯文，數字與俄文原文不同。

**說明**

> 數字照俄文原文（維基文庫謄本，附 RGVA 檔案出處）寫；美國官方戰史引的德軍檔案譯文把懲戒營寫成每營 500 人、懲戒連寫成每集團軍三到五個。這是一份命令，來源沒寫簽署地點，所以不標地圖位置。

**可信度**：`confirmed`

**來源 id**：`order-227`、`ziemke-bauer-moscow-to-stalingrad`

**逐句依據**

| 句     | 句子                                                                                                                                                                | 依據（檔案:行號）                                                                                                                                                                                           | 原文片段                                                                                                                                                                                                                                                                                                                                     | 判定                                                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 7 月 28 日，史達林以國防人民委員的身分簽署第 227 號命令，通稱「一步也不許後退！」（Ни шагу назад!）。                                                               | `hyperwar-ziemke/decision-17.txt:151`<br>`ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:24`                                                                                                  | `On 28 July, Stalin, as people's commissar of defense, signed Order No. 227. Under its familiar name, "Ni shagu nazad!" ("Not a step back!")`<br>`Ни шагу назад! Таким теперь должен быть наш главный призыв.`                                                                                                                               | 相符                                                                                                                                          |
| 摘要 2 | 命令的俄文原文要求各方面軍在轄區內組建一到三個懲戒營（每營 800 人）；                                                                                               | `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:62`                                                                                                                                           | `сформировать в пределах фронта от одного до трёх (смотря по обстановке) штрафных батальона (по 800 человек)`                                                                                                                                                                                                                                | 相符                                                                                                                                          |
| 摘要 3 | 各集團軍組建五到十個懲戒連（每連 150 到 200 人），以及三到五個阻截隊（每隊至多 200 人），阻截隊設在不穩定師的緊後方，遇到恐慌與無秩序後退時就地槍決恐慌者與怯戰者。 | `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:70`<br>`ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:68`<br>`ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:68` | `сформировать в пределах армии от пяти до десяти (смотря по обстановке) штрафных рот (от 150 до 200 человек в каждой)`<br>`сформировать в пределах армии 3 — 5 хорошо вооружённых заградительных отряда (до 200 человек в каждом), поставить их в непосредственном тылу неустойчивых дивизий`<br>`расстреливать на месте паникёров и трусов` | 相符                                                                                                                                          |
| 摘要 4 | 美國陸軍官方戰史引的德軍檔案譯文，數字與俄文原文不同。                                                                                                              | `hyperwar-ziemke/decision-17.txt:159`<br>`hyperwar-ziemke/decision-17.txt:173`<br>`ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:62`                                                         | `The Soviet accounts do not give the whole Ni shagu nazad! order. A full text has survived in the German records, however.`<br>`In each front area, from one to three punishment battalions of five hundred men each are to be created.`<br>`штрафных батальона (по 800 человек), куда направлять средних и старших командиров`              | 相符                                                                                                                                          |
| 說明 1 | 數字照俄文原文（維基文庫謄本，附 RGVA 檔案出處）寫；                                                                                                                | `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:7`                                                                                                                                            | `РГВА ф. 4, оп. 12, д. 105, л. 122 — 128. Подлинник.`                                                                                                                                                                                                                                                                                        | 相符                                                                                                                                          |
| 說明 2 | 美國官方戰史引的德軍檔案譯文把懲戒營寫成每營 500 人、懲戒連寫成每集團軍三到五個。                                                                                   | `hyperwar-ziemke/decision-17.txt:173`<br>`hyperwar-ziemke/decision-17.txt:179`                                                                                                                              | `In each front area, from one to three punishment battalions of five hundred men each are to be created.`<br>`In each army area three to five punishment companies of one hundred fifty to two hundred men are to be created`                                                                                                                | 相符                                                                                                                                          |
| 說明 3 | 這是一份命令，來源沒寫簽署地點，所以不標地圖位置。                                                                                                                  | 全文搜尋「Москв」於 `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext`：1 筆<br>全文搜尋「Кремл」於 `ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext`：0 筆                        | —                                                                                                                                                                                                                                                                                                                                            | 相符：俄文謄本無簽署地點（「Москв」唯一命中是正文「без приказа Москвы」，指莫斯科的命令，不是簽署地）；Ziemke 只寫 Stalin 在 7 月 28 日簽署。 |

### 6. hoth-turns-northeast（7/31–8/3）

**標題**

> 第 4 裝甲集團軍轉隸 B 集團軍群並轉向東北

**摘要**

> 7 月 31 日，希特勒修改第 45 號指令：第 4 裝甲集團軍司令部連同第 48 裝甲軍、第 4 軍與羅馬尼亞第 6 軍轉隸 B 集團軍群，霍特帶著司令部與三個軍北上。8 月 1 日，第 4 裝甲集團軍從齊姆良斯卡亞（Tsimlyanskiy）與列蒙特納亞轉向東北；兩天後，在科捷利尼科沃附近俘獲數列滿載蘇軍的運兵列車，先遣隊到達史達林格勒東南 60 英里的阿克賽河，遇上第 64 集團軍代理司令崔可夫用該集團軍部隊與若干預備師編成的史達林格勒方面軍南集群。

**說明**

> 發令的人，兩本官方戰史寫希特勒，陸軍部小冊寫哈爾德（7 月 31 日發給 A、B 兩個集團軍群），應是同一道陸軍總司令部的命令。阿克賽河有兩條同名河，來源只寫史達林格勒東南 60 英里，兩條都對不上，所以座標不放。齊姆良斯卡亞的舊村已經在水庫底下，座標是推定的舊村址，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`da-pam-20-261a`

**逐句依據**

| 句     | 句子                                                                                                                                                                                     | 依據（檔案:行號）                                                                                                       | 原文片段                                                                                                                                                                                                                                                                                                                                                                                                               | 判定                                                                                                                                                                                                                              |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 7 月 31 日，希特勒修改第 45 號指令：第 4 裝甲集團軍司令部連同第 48 裝甲軍、第 4 軍與羅馬尼亞第 6 軍轉隸 B 集團軍群，霍特帶著司令部與三個軍北上。                                         | `hyperwar-ziemke/decision-17.txt:214`<br>`hyperwar-ziemke/decision-17.txt:214`<br>`hyperwar-ziemke/decision-17.txt:216` | `During the day on the 31st, Hitler revised Directive 45.`<br>`Headquarters, Fourth Panzer Army with XXXXVIII Panzer Corps, IV Corps, and Rumanian VI Corps would be transferred to Army Group B.`<br>`Hoth would take his headquarters and three corps north toward Stalingrad.`                                                                                                                                      | 相符：7 月由註腳 44（OKH 命令 31.7.42）與陸軍部小冊「On 31 July」支持。                                                                                                                                                           |
| 摘要 2 | 8 月 1 日，第 4 裝甲集團軍從齊姆良斯卡亞（Tsimlyanskiy）與列蒙特納亞轉向東北；                                                                                                           | `hyperwar-ziemke/decision-19.txt:8`                                                                                     | `Fourth Panzer Army turned northeast from Tsimlyanskiy and Remontnaya on 1 August.`                                                                                                                                                                                                                                                                                                                                    | 相符                                                                                                                                                                                                                              |
| 摘要 3 | 兩天後，在科捷利尼科沃附近俘獲數列滿載蘇軍的運兵列車，先遣隊到達史達林格勒東南 60 英里的阿克賽河，遇上第 64 集團軍代理司令崔可夫用該集團軍部隊與若干預備師編成的史達林格勒方面軍南集群。 | `hyperwar-ziemke/decision-19.txt:8`<br>`hyperwar-ziemke/decision-19.txt:8`                                              | `In another two days, after having captured several loaded Soviet troop trains near Kotelnikovo, the advance detachments of General Hoth's Fourth Panzer Army were on the Aksay River sixty miles southeast of Stalingrad.`<br>`There they met Stalingrad Front's South Group that was being formed by General Chuikov, acting commander of Sixty fourth Army, out of units from his army and some reserve divisions.` | 相符                                                                                                                                                                                                                              |
| 說明 1 | 發令的人，兩本官方戰史寫希特勒，陸軍部小冊寫哈爾德（7 月 31 日發給 A、B 兩個集團軍群），應是同一道陸軍總司令部的命令。                                                                   | `hyperwar-ziemke/decision-17.txt:214`<br>`hyperwar-ziemke/decision-17.txt:313`<br>`blau/pam20-261a.txt:10234`           | `During the day on the 31st, Hitler revised Directive 45.`<br>`OKH, GenStdH, Op. Abt. (I) Nr. 420573/42, an H. Gr. A und H. Gr. B, 31.7.42`<br>`On 31 July Haider sent an order to Army Groups A and B in which`                                                                                                                                                                                                       | 寫得比原文多：兩本官方戰史與陸軍部小冊各自記了發令者與日期，但沒有任何一處說它們是「同一道」命令；「應是同一道陸軍總司令部的命令」是把註腳 44（OKH 總參謀部命令）與三處敘述合併後的推論。（小冊原文 OCR 把 Halder 印成 Haider。） |
| 說明 2 | 阿克賽河有兩條同名河，來源只寫史達林格勒東南 60 英里，兩條都對不上，所以座標不放。                                                                                                       | —                                                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                                                                      | 說明，不是引文                                                                                                                                                                                                                    |
| 說明 3 | 齊姆良斯卡亞的舊村已經在水庫底下，座標是推定的舊村址，是約略位置。                                                                                                                       | —                                                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                                                                      | 說明，不是引文                                                                                                                                                                                                                    |

### 7. southeast-front（8/5）

**標題**

> 蘇軍分設東南方面軍，葉廖緬科出任司令

**摘要**

> 美國陸軍官方戰史轉述葉廖緬科的回憶錄：8 月 1 日夜，史達林告訴他要把史達林格勒方面軍分成史達林格勒方面軍與東南方面軍；兩個方面軍的分界線從卡拉奇到流經市區中央的察里察河。分設 8 月 5 日生效，兩個方面軍的司令部都在史達林格勒。葉廖緬科建議整個市區歸同一個方面軍，被史達林與華西列夫斯基否決。之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌，另一本與蘇聯出版的戰史作 13 日。

**說明**

> 8 月 5 日分設兩本官方戰史一致；統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯出版的戰史（前一書的註腳轉述，縮寫 IVOVSS）寫 13 日。分設與分界線的經過是轉述葉廖緬科回憶錄。座標是今日位置，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                       | 依據（檔案:行號）                                                                                                     | 原文片段                                                                                                                                                                                                                                                                                                      | 判定                                                                                                                                                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 美國陸軍官方戰史轉述葉廖緬科的回憶錄：8 月 1 日夜，史達林告訴他要把史達林格勒方面軍分成史達林格勒方面軍與東南方面軍；                                      | `hyperwar-ziemke/decision-19.txt:13`<br>`hyperwar-ziemke/decision-19.txt:13`<br>`hyperwar-ziemke/decision-19.txt:235` | `On the night of 1 August, General Eremenko was called to the Kremlin from the hospital where he had been since February`<br>`Stalin told Eremenko that Stalingrad Front was being divided into two fronts, Stalingrad and Southeast`<br>`3. Eremenko, Pomni voyny, pp. 172-75.`                              | 相符：轉述的是 Eremenko 的回憶錄（註腳 3 Pomni voyny）。                                                                                                                                           |
| 摘要 2 | 兩個方面軍的分界線從卡拉奇到流經市區中央的察里察河。                                                                                                       | `hyperwar-ziemke/decision-19.txt:13`                                                                                  | `Eremenko learned that the boundary between the fronts was laid from Kalach to the line of the Tsaritsa River, which flowed east through Stalingrad at about the center of the city.`                                                                                                                         | 相符                                                                                                                                                                                               |
| 摘要 3 | 分設 8 月 5 日生效，兩個方面軍的司令部都在史達林格勒。                                                                                                     | `hyperwar-ziemke/defeat-3.txt:54`<br>`hyperwar-ziemke/decision-19.txt:26`                                             | `On 5 August, to reduce the span of control, the Stavka had created the Southeast Front out of the southern half of Stalingrad Front.`<br>`The headquarters of both fronts were situated in Stalingrad.`                                                                                                      | 相符：Moscow to Stalingrad 寫「realignment took effect on 5 August」（8 月 5 日被頁碼與地圖標題隔開），Stalingrad to Berlin 寫 5 日設立。                                                          |
| 摘要 4 | 葉廖緬科建議整個市區歸同一個方面軍，被史達林與華西列夫斯基否決。                                                                                           | `hyperwar-ziemke/decision-19.txt:13`                                                                                  | `Eremenko suggested it might have been better to assign the entire city to one front or the other, but Stalin and General Vasilevskiy, chief of the General Staff, told him the attacks would be coming from the north and the south, and Eremenko sensed they were not disposed to reconsider the decision.` | 相符：原文是二人告知攻擊將從南北來、Eremenko 感到二人不願重新考慮；「否決」為意譯。                                                                                                                |
| 摘要 5 | 之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌，另一本與蘇聯出版的戰史作 13 日。                                                          | `hyperwar-ziemke/decision-19.txt:38`<br>`hyperwar-ziemke/defeat-3.txt:54`<br>`hyperwar-ziemke/decision-19.txt:245`    | `Eremenko took command on the 10th, with Khrushchev as his political officer for both fronts.`<br>`and on the 13th it put Yeremenko in command of both fronts`<br>`which gives 13 August as the date of Eremenko's appointment.`                                                                              | 寫得比原文多：10 日與 13 日都有原文（月份由上下文推得，decision-19.txt:38、defeat-3.txt:54）；但原文只寫縮寫 IVOVSS，沒有說它是「蘇聯出版的戰史」，這個說明是依縮寫判斷的（decision-19.txt:245）。 |
| 說明 1 | 8 月 5 日分設兩本官方戰史一致；                                                                                                                            | `hyperwar-ziemke/defeat-3.txt:54`<br>`hyperwar-ziemke/decision-19.txt:13-15`                                          | `On 5 August, to reduce the span of control, the Stavka had created the Southeast Front out of the southern half of Stalingrad Front.`<br>`which would take over the sector from the Tsaritsa south.3 The realignment took effect on 5`                                                                       | 相符                                                                                                                                                                                               |
| 說明 2 | 統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯出版的戰史（前一書的註腳轉述，縮寫 IVOVSS）寫 13 日。 | `hyperwar-ziemke/decision-19.txt:38`<br>`hyperwar-ziemke/defeat-3.txt:54`<br>`hyperwar-ziemke/decision-19.txt:245`    | `Eremenko took command on the 10th, with Khrushchev as his political officer for both fronts.`<br>`and on the 13th it put Yeremenko in command of both fronts`<br>`which gives 13 August as the date of Eremenko's appointment.`                                                                              | 寫得比原文多：兩書的 10 日與 13 日、以及前一書註腳 8 轉述 IVOVSS 作 13 日都有原文（decision-19.txt:245）；句中已標明縮寫 IVOVSS，但「蘇聯出版的戰史」是依縮寫判斷，原文沒有展開縮寫。              |
| 說明 3 | 分設與分界線的經過是轉述葉廖緬科回憶錄。                                                                                                                   | `hyperwar-ziemke/decision-19.txt:13`<br>`hyperwar-ziemke/decision-19.txt:235`                                         | `Eremenko learned that the boundary between the fronts was laid from Kalach to the line of the Tsaritsa River`<br>`3. Eremenko, Pomni voyny, pp. 172-75.`                                                                                                                                                     | 相符                                                                                                                                                                                               |
| 說明 4 | 座標是今日位置，是約略位置。                                                                                                                               | —                                                                                                                     | —                                                                                                                                                                                                                                                                                                             | 說明，不是引文                                                                                                                                                                                     |

### 8. kalach-pocket（8/7–8/11）

**標題**

> 德軍在卡拉奇以西合圍蘇軍第 62 集團軍一部

**摘要**

> 8 月 7 日早晨，德軍第 14、第 24 裝甲軍從東北與西南兩側緊貼頓河攻入卡拉奇橋頭堡，傍晚前鋒會合，困住第 62 集團軍的主力。兩個裝甲軍連同第 51 軍的步兵又用四天肅清口袋，俘虜近五萬人，這個數字出自第 6 集團軍的作戰日誌，是德軍自己的數字。

**說明**

> 8 月 11 日是由「7 日加四天」推出，來源沒有直接寫。被圍的是第 62 集團軍的「主力」，還是它與第 1 坦克集團軍的「前出部隊」，兩本官方戰史寫法不同。座標只標卡拉奇，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                   | 依據（檔案:行號）                                                                                                      | 原文片段                                                                                                                                                                                                                                                       | 判定                                                                                                                        |
| ------ | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 8 月 7 日早晨，德軍第 14、第 24 裝甲軍從東北與西南兩側緊貼頓河攻入卡拉奇橋頭堡，傍晚前鋒會合，困住第 62 集團軍的主力。 | `hyperwar-ziemke/decision-19.txt:32`<br>`hyperwar-ziemke/decision-19.txt:32`                                           | `From the northeast and southwest, tight against the river, XIV and XXIV Panzer Corps struck into the Kalach bridgehead on the morning of 7 August.`<br>`Their points had contact by late afternoon, and they had trapped the main body of Sixty-second Army.` | 相符                                                                                                                        |
| 摘要 2 | 兩個裝甲軍連同第 51 軍的步兵又用四天肅清口袋，俘虜近五萬人，這個數字出自第 6 集團軍的作戰日誌，是德軍自己的數字。      | `hyperwar-ziemke/decision-19.txt:32`<br>`hyperwar-ziemke/decision-19.txt:239`                                          | `Together with the infantry of LI Corps, the two panzer corps cleaned out the pocket in four more days, eventually tallying nearly fifty thousand prisoners.`<br>`AOK 6, Ia Kriegstagebuch Nr. 13, 7-15 Aug 42, AOK 6 23948/11 file.`                          | 相符：註腳 5 掛在整句，來源為第 6 集團軍作戰日誌；原文沒有另外單獨標明「俘虜數」出自日誌，這一點是由註腳位置判讀。          |
| 說明 1 | 8 月 11 日是由「7 日加四天」推出，來源沒有直接寫。                                                                     | 全文搜尋「11 August」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`、`blau/pam20-261a.txt`：1 筆 | —                                                                                                                                                                                                                                                              | 相符：全文搜尋唯一命中是陸軍部小冊行 4517（1941 年 Halder 日記），與卡拉奇口袋無關；沒有任何一處寫 8 月 11 日是肅清完成日。 |
| 說明 2 | 被圍的是第 62 集團軍的「主力」，還是它與第 1 坦克集團軍的「前出部隊」，兩本官方戰史寫法不同。                          | `hyperwar-ziemke/decision-19.txt:32`<br>`hyperwar-ziemke/defeat-3.txt:52`                                              | `they had trapped the main body of Sixty-second Army.`<br>`had encircled the forward elements of Sixty-second Army and First Tank Army.`                                                                                                                       | 相符                                                                                                                        |
| 說明 3 | 座標只標卡拉奇，是約略位置。                                                                                           | —                                                                                                                      | —                                                                                                                                                                                                                                                              | 說明，不是引文                                                                                                              |

### 9. don-bend-cleared（8/15–8/18）

**標題**

> 德軍清除頓河彎曲部東北角，蘇軍留下橋頭堡

**摘要**

> 8 月 11 日，保盧斯命令第 14、第 24 裝甲軍北移，清除頓河彎曲部的「東北角」並在那裡取得橋頭堡，作為向史達林格勒推進的跳板；當時蘇軍第 4 坦克集團軍與第 21 集團軍仍守著從克列茨卡亞到佩斯科瓦特卡的橋頭堡線。15 日，保盧斯發動攻擊，兩天內，兩個裝甲軍清除了整個頓河環，第 8 軍在特列霍斯特羅夫斯卡亞附近取得兩個小橋頭堡。近衛第 1 集團軍的莫斯卡連科 18 日重建了從克列緬斯卡亞到西羅京斯卡亞、長 20 英里的橋頭堡。

**說明**

> 近衛第 1 集團軍是「重建」橋頭堡，不是一直保住。座標取今日同名村落，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                      | 依據（檔案:行號）                                                             | 原文片段                                                                                                                                                                                                                                                                                                             | 判定           |
| ------ | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 摘要 1 | 8 月 11 日，保盧斯命令第 14、第 24 裝甲軍北移，清除頓河彎曲部的「東北角」並在那裡取得橋頭堡，作為向史達林格勒推進的跳板； | `hyperwar-ziemke/decision-19.txt:34`<br>`hyperwar-ziemke/decision-19.txt:241` | `On the 11th, Paulus ordered XIV and XXIV Panzer Corps to shift north, clean out the "northeast corner" of the Don bend, and get bridgeheads there for the advance to Stalingrad.`<br>`AOK 6, Ia Nr. 2948/42, Armeebefehl fuer die Gewinnung des Donbogens suedwestlich Ilowlinskaya, 11.8.42, AOK 6 30155/42 file.` | 相符           |
| 摘要 2 | 當時蘇軍第 4 坦克集團軍與第 21 集團軍仍守著從克列茨卡亞到佩斯科瓦特卡的橋頭堡線。                                         | `hyperwar-ziemke/decision-19.txt:34`                                          | `Moreover, Fourth Tank and Twenty-first Armies were still holding a bridgehead line from Kletskaya to Peskovatka across the northeastern loop of the Don bend.`                                                                                                                                                      | 相符           |
| 摘要 3 | 15 日，保盧斯發動攻擊，兩天內，兩個裝甲軍清除了整個頓河環，第 8 軍在特列霍斯特羅夫斯卡亞附近取得兩個小橋頭堡。            | `hyperwar-ziemke/decision-19.txt:45`                                          | `Paulus began the attack across the Kletskaya-Peskovatka line on the 15th. In two days, XIV and XXIV Panzer Corps cleared the entire loop of the Don, and VIII Corps took two small bridgeheads near Trekhostrovskaya.`                                                                                              | 相符           |
| 摘要 4 | 近衛第 1 集團軍的莫斯卡連科 18 日重建了從克列緬斯卡亞到西羅京斯卡亞、長 20 英里的橋頭堡。                                 | `hyperwar-ziemke/decision-19.txt:45`<br>`hyperwar-ziemke/decision-19.txt:45`  | `Eremenko, on orders from the Stavka, was rushing First Guards Army to the Don.`<br>`Moskalenko had the first of his five divisions across the river on the 16th, and by the 18th, he had reestablished a twenty-mile-long bridgehead from Kremenskaya to Sirotinskaya.`                                             | 相符           |
| 說明 1 | 近衛第 1 集團軍是「重建」橋頭堡，不是一直保住。                                                                           | `hyperwar-ziemke/decision-19.txt:45`                                          | `by the 18th, he had reestablished a twenty-mile-long bridgehead from Kremenskaya to Sirotinskaya.`                                                                                                                                                                                                                  | 相符           |
| 說明 2 | 座標取今日同名村落，是約略位置。                                                                                          | —                                                                             | —                                                                                                                                                                                                                                                                                                                    | 說明，不是引文 |

### 10. don-crossing（8/21）

**標題**

> 第 51 軍在韋爾佳奇渡過頓河

**摘要**

> 8 月 21 日早晨，第 51 軍向東渡過頓河，朝韋爾佳奇（Vertyachiy）攻擊，蘇軍完全沒有料到，幾小時內就取得約 3 × 5 英里的橋頭堡。次日清晨，工兵架好兩座 20 噸的橋，第 14 裝甲軍的坦克開始過河。

**說明**

> 日期 8 月 21 日兩書一致；是哪支部隊在 21 日渡河，兩書寫法不同（另一本把 21 日寫成第 14 裝甲軍「突出」，沒有提到韋爾佳奇），這裡採《Moscow to Stalingrad》。座標取今日同名村落，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                               | 依據（檔案:行號）                                                                                                                                                                                   | 原文片段                                                                                                                                                                                                                                                                              | 判定                                                                                                                                       |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 摘要 1 | 8 月 21 日早晨，第 51 軍向東渡過頓河，朝韋爾佳奇（Vertyachiy）攻擊，蘇軍完全沒有料到，幾小時內就取得約 3 × 5 英里的橋頭堡。        | `hyperwar-ziemke/decision-19.txt:47`<br>`hyperwar-ziemke/decision-19.txt:251`                                                                                                                       | `on the morning of the 21st, LI Corps attacking east across the Don toward Vertyachiy took the Russians completely by surprise and in a few hours carved out a three-by-five-mile bridgehead.`<br>`AOK 6, Ia Kriegstagebuch Nr. 13, 15-22 Aug 42, AOK 6 23948/11 file.`               | 相符：月份由註腳（15-22 Aug 42）支持。                                                                                                     |
| 摘要 2 | 次日清晨，工兵架好兩座 20 噸的橋，第 14 裝甲軍的坦克開始過河。                                                                     | `hyperwar-ziemke/decision-19.txt:47`                                                                                                                                                                | `By daylight the next morning, the engineers had thrown up two twenty-ton bridges and XIV Panzer Corps' tanks were rolling across.`                                                                                                                                                   | 相符                                                                                                                                       |
| 說明 1 | 日期 8 月 21 日兩書一致；                                                                                                          | `hyperwar-ziemke/decision-19.txt:47`<br>`hyperwar-ziemke/defeat-3.txt:56`<br>`hyperwar-ziemke/defeat-3.txt:60`                                                                                      | `on the morning of the 21st, LI Corps attacking east across the Don toward Vertyachiy`<br>`By 18 August Sixth Army had bridgeheads across the Don`<br>`On the 21st, XIV Panzer Corps broke out and in three days drove a slender spearhead through to the Volga north of Stalingrad.` | 相符                                                                                                                                       |
| 說明 2 | 是哪支部隊在 21 日渡河，兩書寫法不同（另一本把 21 日寫成第 14 裝甲軍「突出」，沒有提到韋爾佳奇），這裡採《Moscow to Stalingrad》。 | `hyperwar-ziemke/decision-19.txt:47`<br>`hyperwar-ziemke/defeat-3.txt:60`<br>全文搜尋「Vertya」於 `hyperwar-ziemke/defeat-3.txt`：1 筆<br>全文搜尋「Vertia」於 `hyperwar-ziemke/defeat-3.txt`：0 筆 | `on the morning of the 21st, LI Corps attacking east across the Don toward Vertyachiy`<br>`On the 21st, XIV Panzer Corps broke out and in three days drove a slender spearhead through to the Volga north of Stalingrad.`                                                             | 相符：Stalingrad to Berlin 全文搜尋「Vertya」唯一命中在行 196，是 11 月蘇軍反攻計畫，與 8 月 21 日渡河那段無關；8 月那段沒有提到韋爾佳奇。 |
| 說明 3 | 座標取今日同名村落，是約略位置。                                                                                                   | —                                                                                                                                                                                                   | —                                                                                                                                                                                                                                                                                     | 說明，不是引文                                                                                                                             |

### 11. volga-reached（8/23）

**標題**

> 第 14 裝甲軍衝到伏爾加河，德國空軍轟炸市區

**摘要**

> 8 月 23 日早晨，第 14 裝甲軍在第 8 航空軍的炸彈幕後衝出韋爾佳奇橋頭堡，十二小時多裡前進 36 英里，在城北的伏爾加河上取得立足點。官方戰史引德國空軍史寫，當天飛機在該軍前方與史達林格勒北部四分之一投下 1,000 噸炸彈。同一天，市政當局開始疏散不在軍工廠工作的平民，兩天後蘇軍最高統帥部宣布史達林格勒進入圍城狀態。

**說明**

> 《Moscow to Stalingrad》與陸軍部小冊都記 8 月 23 日；《Stalingrad to Berlin》寫 21 日突出、三天後到伏爾加河，等於 24 日。到達的確切地點來源只寫「城北的伏爾加河」，所以地圖標出發點韋爾佳奇與史達林格勒市中心，座標是約略位置。1,000 噸是官方戰史引德國空軍史的數字，不是蘇方數字。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`da-pam-20-261a`

**逐句依據**

| 句     | 句子                                                                                                                            | 依據（檔案:行號）                                                             | 原文片段                                                                                                                                                                                                                                                                       | 判定                                                                                                  |
| ------ | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 摘要 1 | 8 月 23 日早晨，第 14 裝甲軍在第 8 航空軍的炸彈幕後衝出韋爾佳奇橋頭堡，十二小時多裡前進 36 英里，在城北的伏爾加河上取得立足點。 | `hyperwar-ziemke/decision-19.txt:72`<br>`hyperwar-ziemke/decision-19.txt:72`  | `The XIV Panzer Corps pushed out of the Vertyachiy bridgehead on the morning of 23 August behind a curtain of bombs laid down by VIII Air Corps.`<br>`In a bit more than twelve hours, the tanks covered thirty-six miles and took a handhold on the Volga north of the city.` | 相符                                                                                                  |
| 摘要 2 | 官方戰史引德國空軍史寫，當天飛機在該軍前方與史達林格勒北部四分之一投下 1,000 噸炸彈。                                           | `hyperwar-ziemke/decision-19.txt:72`<br>`hyperwar-ziemke/decision-19.txt:261` | `During the day, the planes dropped 1,000 tons of bombs ahead of the panzer corps and on the northern quarter of Stalingrad.`<br>`Plocher, German Air Force, p. 231.`                                                                                                          | 相符                                                                                                  |
| 摘要 3 | 同一天，市政當局開始疏散不在軍工廠工作的平民，兩天後蘇軍最高統帥部宣布史達林格勒進入圍城狀態。                                  | `hyperwar-ziemke/decision-19.txt:81`                                          | `On 23 August, the city authorities began evacuating from Stalingrad civilians who were not workers in war industries, and two days later, the Stavka declared a state of siege.`                                                                                              | 相符                                                                                                  |
| 說明 1 | 《Moscow to Stalingrad》與陸軍部小冊都記 8 月 23 日；                                                                           | `hyperwar-ziemke/decision-19.txt:72`<br>`blau/pam20-261a.txt:10668`           | `The XIV Panzer Corps pushed out of the Vertyachiy bridgehead on the morning of 23 August`<br>`Early on 23 August one corps of General Paulus' Sixth Army`                                                                                                                     | 相符                                                                                                  |
| 說明 2 | 《Stalingrad to Berlin》寫 21 日突出、三天後到伏爾加河，等於 24 日。                                                            | `hyperwar-ziemke/defeat-3.txt:60`                                             | `On the 21st, XIV Panzer Corps broke out and in three days drove a slender spearhead through to the Volga north of Stalingrad.`                                                                                                                                                | 寫得比原文多：原文只寫「21 日突出、三天內到伏爾加河」，沒有寫「24 日」；24 日是由 21 加三推算出來的。 |
| 說明 3 | 到達的確切地點來源只寫「城北的伏爾加河」，所以地圖標出發點韋爾佳奇與史達林格勒市中心，座標是約略位置。                          | —                                                                             | —                                                                                                                                                                                                                                                                              | 說明，不是引文                                                                                        |
| 說明 4 | 1,000 噸是官方戰史引德國空軍史的數字，不是蘇方數字。                                                                            | `hyperwar-ziemke/decision-19.txt:72`<br>`hyperwar-ziemke/decision-19.txt:261` | `During the day, the planes dropped 1,000 tons of bombs ahead of the panzer corps and on the northern quarter of Stalingrad.`<br>`Plocher, German Air Force, p. 231.`                                                                                                          | 相符                                                                                                  |

### 12. wietersheim（8/26）

**標題**

> 維特斯海姆請求撤回，保盧斯回覆「不准撤」

**摘要**

> 8 月 26 日，一次反擊打掉第 14 裝甲軍在兩河之間 3 英里的前線；下午，軍長維特斯海姆電告，以現有兵力無法留在伏爾加河上並保住後方通訊，「今晚必須撤回，請求決定」。保盧斯回答「不准撤」，並把第 51 軍與第 8 軍向東拉伸，與第 14 裝甲軍的前線接上。9 月 16 日，維特斯海姆在又幾次類似的交換意見後被「調去另一職務」，第 14 裝甲軍軍長由胡貝接任。

**說明**

> 「調去另一職務」是官方戰史加引號的寫法，不寫成撤職。另一本官方戰史沒有寫這次請求撤回，只寫 26 日該軍打退一次協調良好的強力反擊後，報告恐怕擋不住第二次。事件發生在城北的伏爾加河岸，確切地點來源沒寫，座標只標史達林格勒市中心，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                 | 依據（檔案:行號）                                                                                                                                                                                                                                  | 原文片段                                                                                                                                                                                                                                         | 判定                                                                    |
| ------ | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| 摘要 1 | 8 月 26 日，一次反擊打掉第 14 裝甲軍在兩河之間 3 英里的前線；                                        | `hyperwar-ziemke/decision-19.txt:79`<br>`hyperwar-ziemke/decision-19.txt:263`<br>`hyperwar-ziemke/defeat-3.txt:65`                                                                                                                                 | `On the 26th, a counterattack carried away three miles of its front between the rivers.`<br>`Pz. AOK 4, Ia Kriegstagebuch Notizen Chef, 23-26 Aug 42`<br>`After fighting off a strong, well co-ordinated counterattack on 26 August`             | 相符                                                                    |
| 摘要 2 | 下午，軍長維特斯海姆電告，以現有兵力無法留在伏爾加河上並保住後方通訊，「今晚必須撤回，請求決定」。   | `hyperwar-ziemke/decision-19.txt:79`<br>`hyperwar-ziemke/decision-19.txt:79`                                                                                                                                                                       | `General der Panzertruppen Gustav von Wietersheim, the corps commander, radioed, "It is not possible with present forces to stay on the Volga and hold open communications to the rear.`<br>`will have to pull back tonight. Request decision."` | 相符                                                                    |
| 摘要 3 | 保盧斯回答「不准撤」，並把第 51 軍與第 8 軍向東拉伸，與第 14 裝甲軍的前線接上。                      | `hyperwar-ziemke/decision-19.txt:79`                                                                                                                                                                                                               | `Paulus replied, "Do not retreat," and stopped everything else while he put LI and VIII Corps to work at stretching their lines east to close up with XIV Panzer Corps.`                                                                         | 相符                                                                    |
| 摘要 4 | 9 月 16 日，維特斯海姆在又幾次類似的交換意見後被「調去另一職務」，第 14 裝甲軍軍長由胡貝接任。       | `hyperwar-ziemke/decision-19.txt:201`                                                                                                                                                                                                              | `and on the 16th, after one or two more exchanges of a similar nature, Wietersheim had been "called away to another assignment" and replaced at XIV Panzer Corps by Generalleutnant Hans Hube.`                                                  | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:201）。 |
| 說明 1 | 「調去另一職務」是官方戰史加引號的寫法，不寫成撤職。                                                 | `hyperwar-ziemke/decision-19.txt:201`                                                                                                                                                                                                              | `Wietersheim had been "called away to another assignment" and replaced at XIV Panzer Corps`                                                                                                                                                      | 相符                                                                    |
| 說明 2 | 另一本官方戰史沒有寫這次請求撤回，只寫 26 日該軍打退一次協調良好的強力反擊後，報告恐怕擋不住第二次。 | `hyperwar-ziemke/defeat-3.txt:65`<br>全文搜尋「Wietersheim」於 `hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「Request decision」於 `hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「pull back tonight」於 `hyperwar-ziemke/defeat-3.txt`：0 筆 | `After fighting off a strong, well co-ordinated counterattack on 26 August, XIV Panzer Corps reported that it probably could not resist a second such attempt`                                                                                   | 相符：Stalingrad to Berlin 全文搜尋無命中。                             |
| 說明 3 | 事件發生在城北的伏爾加河岸，確切地點來源沒寫，座標只標史達林格勒市中心，是約略位置。                 | —                                                                                                                                                                                                                                                  | —                                                                                                                                                                                                                                                | 說明，不是引文                                                          |

### 13. armies-link-up（8/29–9/3）

**標題**

> 第 4 裝甲集團軍突破，與第 6 集團軍在城西會合

**摘要**

> 8 月 29 日，第 4 裝甲集團軍的第 48 裝甲軍到達卡爾波夫卡河；次日早晨，在史達林格勒西南 30 英里的加夫里洛夫卡取得橋頭堡，蘇軍第 62、第 64 集團軍面臨被合圍，被迫退到史達林格勒郊區。31 日，魏克斯命令保盧斯與霍特在史達林格勒正東的皮托姆尼克會合。9 月 2 日下午，第 4 裝甲集團軍報告前方到離市中心 6 英里的沃羅波諾沃車站都已沒有蘇軍；3 日清晨，第 6 集團軍與第 4 裝甲集團軍在沃羅波諾沃西北 7 英里的貢恰拉（Gonchary）接上頭。

**說明**

> 兩個德軍集團軍會合的地點兩本官方戰史不同：《Moscow to Stalingrad》寫貢恰拉，《Stalingrad to Berlin》寫皮托姆尼克附近，兩地相距約 15 公里。《Moscow to Stalingrad》那句沒標日期，3 日是由上下文推出。貢恰拉與加夫里洛夫卡不標在地圖上；皮托姆尼克與沃羅波諾沃的座標是今日位置，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                       | 依據（檔案:行號）                                                            | 原文片段                                                                                                                                                                                                                            | 判定                                                                                                                                    |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 8 月 29 日，第 4 裝甲集團軍的第 48 裝甲軍到達卡爾波夫卡河；                                                                                | `hyperwar-ziemke/decision-19.txt:87`<br>`hyperwar-ziemke/decision-19.txt:87` | `Zhukov arrived on the scene on the 29th, just in time to witness another blow.`<br>`Fourth Panzer Army's XXXXVIII Panzer Corps reached the Karpovka River.`                                                                        | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:87）。                                                                  |
| 摘要 2 | 次日早晨，在史達林格勒西南 30 英里的加夫里洛夫卡取得橋頭堡，蘇軍第 62、第 64 集團軍面臨被合圍，被迫退到史達林格勒郊區。                    | `hyperwar-ziemke/decision-19.txt:87`                                         | `The next morning it took a bridgehead at Gavrilovka, thirty miles southwest of Stalingrad. With that, Sixty-second and Sixty-fourth Armies were on the verge of being encircled and had to be withdrawn to the Stalingrad suburbs` | 相符                                                                                                                                    |
| 摘要 3 | 31 日，魏克斯命令保盧斯與霍特在史達林格勒正東的皮托姆尼克會合。                                                                            | `hyperwar-ziemke/decision-19.txt:89`                                         | `Weichs ordered Paulus and Hoth to seek a junction at Pitomnik due east of Stalingrad`                                                                                                                                              | 相符：原文寫 Pitomnik due east of Stalingrad，中文照原文寫「正東」。                                                                    |
| 摘要 4 | 9 月 2 日下午，第 4 裝甲集團軍報告前方到離市中心 6 英里的沃羅波諾沃車站都已沒有蘇軍；                                                      | `hyperwar-ziemke/decision-19.txt:97`                                         | `On the afternoon of 2 September, Fourth Panzer Army reported the territory ahead of it clear of enemy as far as Voroponovo Station six miles from the center of the city.`                                                         | 相符                                                                                                                                    |
| 摘要 5 | 3 日清晨，第 6 集團軍與第 4 裝甲集團軍在沃羅波諾沃西北 7 英里的貢恰拉（Gonchary）接上頭。                                                  | `hyperwar-ziemke/decision-19.txt:98`<br>`hyperwar-ziemke/defeat-3.txt:68`    | `In the early morning hours, Sixth Army and Fourth Panzer Army had made contact at Gonchary, seven miles northwest of Voroponovo.`<br>`making contact with Fourth Panzer Army near Pitomnik the next.`                              | 寫得比原文多：原文只寫 In the early morning hours，沒有標日期；3 日是由前一句 On the 3d（空襲）與另一本「2 日中午進攻、次日接觸」推出。 |
| 說明 1 | 兩個德軍集團軍會合的地點兩本官方戰史不同：《Moscow to Stalingrad》寫貢恰拉，《Stalingrad to Berlin》寫皮托姆尼克附近，兩地相距約 15 公里。 | `hyperwar-ziemke/decision-19.txt:98`<br>`hyperwar-ziemke/defeat-3.txt:68`    | `Sixth Army and Fourth Panzer Army had made contact at Gonchary, seven miles northwest of Voroponovo.`<br>`making contact with Fourth Panzer Army near Pitomnik the next.`                                                          | 寫得比原文多：兩書地點不同這點原文有寫；但「兩地相距約 15 公里」原文沒有，是另外估算的距離。                                            |
| 說明 2 | 《Moscow to Stalingrad》那句沒標日期，3 日是由上下文推出。                                                                                 | `hyperwar-ziemke/decision-19.txt:98`                                         | `In the early morning hours, Sixth Army and Fourth Panzer Army had made contact at Gonchary`                                                                                                                                        | 相符：該句原文確實沒有日期。                                                                                                            |
| 說明 3 | 貢恰拉與加夫里洛夫卡不標在地圖上；                                                                                                         | —                                                                            | —                                                                                                                                                                                                                                   | 說明，不是引文                                                                                                                          |
| 說明 4 | 皮托姆尼克與沃羅波諾沃的座標是今日位置，是約略位置。                                                                                       | —                                                                            | —                                                                                                                                                                                                                                   | 說明，不是引文                                                                                                                          |

### 14. northern-counterattack（9/5）

**標題**

> 蘇軍三個集團軍從城北向南反擊

**摘要**

> 9 月 3 日，史達林致電朱可夫，說敵人距史達林格勒「三俄里」，要北面與西北面的部隊立刻攻擊；朱可夫還沒準備好，要再等一天半運彈藥。9 月 5 日拂曉，朱可夫在近衛第 1 集團軍的觀察所，面對德軍第 14 裝甲軍的北面防線，看反擊開始。第 66 集團軍 9 時、第 24 集團軍 13 時先後加入；到那時，莫斯卡連科的各師已被擋下並遭到反擊。第 14 裝甲軍清掉約六處突破口，天黑前恢復完整防線；中午，保盧斯取消第 51 軍攻入史達林格勒的行動，把第 6 集團軍的空中支援全部轉到北線。

**說明**

> 《Moscow to Stalingrad》同一段後文把中間的集團軍寫成「第 1 突擊集團軍」，三個集團軍裡沒有它，是該書前後不一，本事件不採用。來源寫朱可夫在觀察所看反擊開始，沒有寫他直接指揮第 24、第 66 集團軍。座標是今日市中心，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                        | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                     | 原文片段                                                                                                                                                                                                                | 判定                                                                    |
| ------ | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 摘要 1 | 9 月 3 日，史達林致電朱可夫，說敵人距史達林格勒「三俄里」，要北面與西北面的部隊立刻攻擊；                                   | `hyperwar-ziemke/decision-19.txt:101`<br>`hyperwar-ziemke/decision-19.txt:103`<br>`hyperwar-ziemke/decision-19.txt:105`                                                                                                                                                                                                                                               | `On the 3d, Stalin cabled to Zhukov:`<br>`The enemy is within three versts [a mile and a half of Stalingrad.`<br>`Order the troop commanders to the north and northwest of Stalingrad to attack the enemy immediately.` | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:101）。 |
| 摘要 2 | 朱可夫還沒準備好，要再等一天半運彈藥。                                                                                      | `hyperwar-ziemke/decision-19.txt:107`                                                                                                                                                                                                                                                                                                                                 | `But Zhukov was not ready and had to wait another day and a half to bring up ammunition for his artillery.`                                                                                                             | 相符                                                                    |
| 摘要 3 | 9 月 5 日拂曉，朱可夫在近衛第 1 集團軍的觀察所，面對德軍第 14 裝甲軍的北面防線，看反擊開始。                                | `hyperwar-ziemke/decision-19.txt:137`                                                                                                                                                                                                                                                                                                                                 | `At dawn on the 5th, Zhukov was at a First Guards Army observation post opposite the XIV Panzer Corps north front to watch the start of the counterattack.`                                                             | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:137）。 |
| 摘要 4 | 第 66 集團軍 9 時、第 24 集團軍 13 時先後加入；                                                                             | `hyperwar-ziemke/decision-19.txt:139`                                                                                                                                                                                                                                                                                                                                 | `Sixty-sixth Army joined in at 0900 and Twenty-fourth Army at 1300.`                                                                                                                                                    | 相符                                                                    |
| 摘要 5 | 到那時，莫斯卡連科的各師已被擋下並遭到反擊。                                                                                | `hyperwar-ziemke/decision-19.txt:139`                                                                                                                                                                                                                                                                                                                                 | `By then, Moskalenko's divisions were stopped and being hit by counterattacks.`                                                                                                                                         | 相符                                                                    |
| 摘要 6 | 第 14 裝甲軍清掉約六處突破口，天黑前恢復完整防線；                                                                          | `hyperwar-ziemke/decision-19.txt:142`                                                                                                                                                                                                                                                                                                                                 | `The XIV Panzer Corps cleaned up half-a-dozen break-ins and had a tight front again before dark`                                                                                                                        | 相符                                                                    |
| 摘要 7 | 中午，保盧斯取消第 51 軍攻入史達林格勒的行動，把第 6 集團軍的空中支援全部轉到北線。                                         | `hyperwar-ziemke/decision-19.txt:142`                                                                                                                                                                                                                                                                                                                                 | `At midday, Paulus had canceled the LI Corps attack into Stalingrad and had diverted all of Sixth Army's air support to the north front.`                                                                               | 相符：第 51 軍即原文的 LI Corps。                                       |
| 說明 1 | 《Moscow to Stalingrad》同一段後文把中間的集團軍寫成「第 1 突擊集團軍」，三個集團軍裡沒有它，是該書前後不一，本事件不採用。 | `hyperwar-ziemke/decision-19.txt:85`<br>`hyperwar-ziemke/decision-19.txt:138`                                                                                                                                                                                                                                                                                         | `assemble First Guards, Twenty fourth, and Sixty-sixth Armies for a counterattack`<br>`the counterattack hinged mainly on First Shock Army, which was the only one of the three that was fully deployed`                | 相符                                                                    |
| 說明 2 | 來源寫朱可夫在觀察所看反擊開始，沒有寫他直接指揮第 24、第 66 集團軍。                                                       | `hyperwar-ziemke/decision-19.txt:137`<br>全文搜尋「Zhukov commanded」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「Zhukov took command」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「Zhukov directed」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆 | `At dawn on the 5th, Zhukov was at a First Guards Army observation post opposite the XIV Panzer Corps north front to watch the start of the counterattack.`                                                             | 相符：全文搜尋沒有朱可夫直接指揮這兩個集團軍的寫法。                    |
| 說明 3 | 座標是今日市中心，是約略位置。                                                                                              | —                                                                                                                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                       | 說明，不是引文                                                          |

### 15. kuporosnoye（9/10）

**標題**

> 德軍一個營到達庫波羅斯諾耶，第 62 集團軍被隔開

**摘要**

> 9 月 10 日早晨，第 4 裝甲集團軍第 29 摩托化師的一個營，在史達林格勒南郊的庫波羅斯諾耶（Kuporosnoye）抵達伏爾加河。同一天，第 4 裝甲集團軍楔入第 62 與第 64 集團軍之間，把第 62 集團軍隔在城內。當夜，這個營在河邊被南北兩面猛攻，丟掉了緊鄰河邊的半英里，之後四天混戰不止。

**說明**

> 兩本官方戰史的日期一致，範圍不同：另一本寫 8 至 10 日三天內楔入到河，該營又花了五天才站穩。座標取今日 Купоросный 的座標，視為當年的庫波羅斯諾耶是推定，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                               | 依據（檔案:行號）                                                          | 原文片段                                                                                                                                                                                                                                                                                 | 判定                                                                                |
| ------ | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 摘要 1 | 9 月 10 日早晨，第 4 裝甲集團軍第 29 摩托化師的一個營，在史達林格勒南郊的庫波羅斯諾耶（Kuporosnoye）抵達伏爾加河。 | `hyperwar-ziemke/decision-19.txt:155`<br>`hyperwar-ziemke/defeat-3.txt:83` | `on the morning of the 10th when the 29th Motorized Division got a battalion through to the Volga at the southern Stalingrad suburb of Kuporosnoye.`<br>`In three days, 8 to 10 September, Fourth Panzer Army, spearheaded by a motorized battalion, drove a wedge through to the Volga` | 相符：日期：Ziemke 與 Bauer 寫「the 10th」，另一本寫 8 至 10 September 三天內到河。 |
| 摘要 2 | 同一天，第 4 裝甲集團軍楔入第 62 與第 64 集團軍之間，把第 62 集團軍隔在城內。                                      | `hyperwar-ziemke/decision-19.txt:157`                                      | `During the day, Fourth Panzer Army drove a wedge between Sixty-second and Sixty-fourth Armies isolating Sixty-second Army inside the city`                                                                                                                                              | 相符                                                                                |
| 摘要 3 | 當夜，這個營在河邊被南北兩面猛攻，丟掉了緊鄰河邊的半英里，之後四天混戰不止。                                       | `hyperwar-ziemke/decision-19.txt:155`                                      | `The battalion lost the half mile adjacent to the river again during the night when it was overrun by furious charges from the north and south, and wild melees continued there for four more days.`                                                                                     | 相符                                                                                |
| 說明 1 | 兩本官方戰史的日期一致，範圍不同：另一本寫 8 至 10 日三天內楔入到河，該營又花了五天才站穩。                        | `hyperwar-ziemke/defeat-3.txt:83`<br>`hyperwar-ziemke/defeat-3.txt:84`     | `In three days, 8 to 10 September, Fourth Panzer Army, spearheaded by a motorized battalion, drove a wedge through to the Volga`<br>`took another five days to fasten its hold on the river`                                                                                             | 相符                                                                                |
| 說明 2 | 座標取今日 Купоросный 的座標，視為當年的庫波羅斯諾耶是推定，是約略位置。                                           | —                                                                          | —                                                                                                                                                                                                                                                                                        | 說明，不是引文                                                                      |

### 16. chuikov（9/12）

**標題**

> 崔可夫接任第 62 集團軍司令

**摘要**

> 9 月 12 日早晨，葉廖緬科與赫魯雪夫向新任第 62 集團軍司令崔可夫做簡報。前任司令洛帕京中將在卡拉奇橋頭堡損失了該集團軍的大半；官方戰史引蘇方的說法，他不相信他的集團軍守得住這座城。

**說明**

> 來源只寫 12 日早晨崔可夫已是「新任」司令，沒有寫正式接任的日期，所以寫「12 日已就任」。洛帕京不相信守得住，是官方戰史引號內的蘇方說法。座標只用史達林格勒市中心定位，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                    | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                    | 原文片段                                                                                                                                                                     | 判定                                                                        |
| ------ | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 摘要 1 | 9 月 12 日早晨，葉廖緬科與赫魯雪夫向新任第 62 集團軍司令崔可夫做簡報。                  | `hyperwar-ziemke/decision-19.txt:166`                                                                                                                                                                                                                                                                                                                                                | `In the morning on the 12th, Eremenko and Khrushchev briefed Chuikov, the newly appointed commanding general of Sixty-second Army.`                                          | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:166）。     |
| 摘要 2 | 前任司令洛帕京中將在卡拉奇橋頭堡損失了該集團軍的大半；                                  | `hyperwar-ziemke/decision-19.txt:166`                                                                                                                                                                                                                                                                                                                                                | `The previous commander, General Leytenant A. I. Lopatin, who had lost the greater part of the army in the Kalach bridgehead`                                                | 相符：General Leytenant 譯為中將；Kalach 即「卡拉奇」。                     |
| 摘要 3 | 官方戰史引蘇方的說法，他不相信他的集團軍守得住這座城。                                  | `hyperwar-ziemke/decision-19.txt:166`<br>`hyperwar-ziemke/decision-19.txt:301-303`                                                                                                                                                                                                                                                                                                   | `did not believe that his army could hold the city.`<br>`36. Pz. AOK 4, Ia Kriegstagebuch Notizen Chef, 10 Sep 42, Pz. AOK 4 28183/17 file. 37. Chuikov, Stalingrad, p. 76.` | 相符：引號內的話，註腳 37 出處是 Chuikov, Stalingrad, p. 76（蘇方回憶錄）。 |
| 說明 1 | 來源只寫 12 日早晨崔可夫已是「新任」司令，沒有寫正式接任的日期，所以寫「12 日已就任」。 | `hyperwar-ziemke/decision-19.txt:166`<br>全文搜尋「assumed command」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：4 筆<br>全文搜尋「took command of Sixty-second」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆<br>全文搜尋「took over Sixty-second」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆 | `briefed Chuikov, the newly appointed commanding general of Sixty-second Army.`                                                                                              | 相符：全文搜尋沒有崔可夫正式接任日期的寫法。                                |
| 說明 2 | 洛帕京不相信守得住，是官方戰史引號內的蘇方說法。                                        | `hyperwar-ziemke/decision-19.txt:166`<br>`hyperwar-ziemke/decision-19.txt:301-303`                                                                                                                                                                                                                                                                                                   | `did not believe that his army could hold the city.`<br>`36. Pz. AOK 4, Ia Kriegstagebuch Notizen Chef, 10 Sep 42, Pz. AOK 4 28183/17 file. 37. Chuikov, Stalingrad, p. 76.` | 相符：引號內是蘇方說法（註腳 37 引 Chuikov 回憶錄）。                       |
| 說明 3 | 座標只用史達林格勒市中心定位，是約略位置。                                              | —                                                                                                                                                                                                                                                                                                                                                                                    | —                                                                                                                                                                            | 說明，不是引文                                                              |

### 17. city-assault（9/13–9/14）

**標題**

> 德軍攻入市中心，14 日到達主車站與河岸

**摘要**

> 9 月 13 日早晨，第 51 軍的砲兵開火，步兵從西北面壓向馬馬耶夫崗；入夜，德軍進到崗西一英里的樹林與韃靼壕溝的盡頭，也就是市區的邊緣。14 日，第 48 裝甲軍在南區到達車站，並把一個突擊矛頭打到察里察河；察里察河以北，第 51 軍兩個師並排衝進市中心，12 時拿下主車站，15 時在自來水廠到達伏爾加河。到天黑，第 51 軍占有近一英里的河岸，架在那裡的反坦克砲擊沉兩艘渡輪和一艘汽船；蘇聯戰史說主車站 14 日上午易手五次。

**說明**

> 德軍到河的程度兩本官方戰史寫法不同：《Moscow to Stalingrad》寫 14 日 15 時在自來水廠到河、天黑前占近一英里河岸；《Stalingrad to Berlin》寫 13 日到達第一車站、花了一週才從車站推到河邊。「主車站」與「第一車站」是不是同一座，官方戰史沒說。座標取今日 Волгоград-1 站，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                             | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                             | 原文片段                                                                                                                                                                                                                                                     | 判定                                                                 |
| ------ | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 摘要 1 | 9 月 13 日早晨，第 51 軍的砲兵開火，步兵從西北面壓向馬馬耶夫崗；                                                 | `hyperwar-ziemke/decision-19.txt:173`<br>`hyperwar-ziemke/defeat-3.txt:86`                                                                                                                                                                                                                                                    | `when LI Corps' artillery opened up from behind Razgulyayevka. In the wake of the barrage, the infantry came on from the northwest, its left flank aimed at Mamai Hill`<br>`On 13 September Sixth Army attacked into the center of the city past Mamai Hill` | 相符：日期與月份：另一本寫 On 13 September。                         |
| 摘要 2 | 入夜，德軍進到崗西一英里的樹林與韃靼壕溝的盡頭，也就是市區的邊緣。                                               | `hyperwar-ziemke/decision-19.txt:173`                                                                                                                                                                                                                                                                                         | `By nightfall, the Germans were into a woods a mile west of the hill and at the terminus of the Tatar Trench, where the built-up area of the city began.`                                                                                                    | 相符                                                                 |
| 摘要 3 | 14 日，第 48 裝甲軍在南區到達車站，並把一個突擊矛頭打到察里察河；                                                | `hyperwar-ziemke/decision-19.txt:177`                                                                                                                                                                                                                                                                                         | `In the south quarter, XXXXVIII Panzer Corps reached the railroad station and forced a spearhead through to the Tsaritsa.`                                                                                                                                   | 相符                                                                 |
| 摘要 4 | 察里察河以北，第 51 軍兩個師並排衝進市中心，12 時拿下主車站，15 時在自來水廠到達伏爾加河。                       | `hyperwar-ziemke/decision-19.txt:177`                                                                                                                                                                                                                                                                                         | `North of the river, LI Corps rammed two divisions abreast into the center of the city, by 1200 had the main railroad station, and at 1500 reached the Volga at the waterworks.`                                                                             | 相符                                                                 |
| 摘要 5 | 到天黑，第 51 軍占有近一英里的河岸，架在那裡的反坦克砲擊沉兩艘渡輪和一艘汽船；                                   | `hyperwar-ziemke/decision-19.txt:177`                                                                                                                                                                                                                                                                                         | `By dark, the corps held almost a mile of river bank, and antitank guns set up there had sunk two ferries and a steamer.`                                                                                                                                    | 相符                                                                 |
| 摘要 6 | 蘇聯戰史說主車站 14 日上午易手五次。                                                                             | `hyperwar-ziemke/decision-19.txt:182`                                                                                                                                                                                                                                                                                         | `According to the History of the Great Patriotic War, the main railroad station changed hands five times on the morning of the 14th`                                                                                                                         | 相符：蘇聯戰史說法，書中以 History of the Great Patriotic War 轉述。 |
| 說明 1 | 德軍到河的程度兩本官方戰史寫法不同：《Moscow to Stalingrad》寫 14 日 15 時在自來水廠到河、天黑前占近一英里河岸； | `hyperwar-ziemke/decision-19.txt:177`<br>`hyperwar-ziemke/defeat-3.txt:92`                                                                                                                                                                                                                                                    | `and at 1500 reached the Volga at the waterworks. By dark, the corps held almost a mile of river bank`<br>`the Sixth Army troops needed a week to push from the station through to the river.`                                                               | 相符                                                                 |
| 說明 2 | 《Stalingrad to Berlin》寫 13 日到達第一車站、花了一週才從車站推到河邊。                                         | `hyperwar-ziemke/defeat-3.txt:86`<br>`hyperwar-ziemke/defeat-3.txt:92`                                                                                                                                                                                                                                                        | `On 13 September Sixth Army attacked into the center of the city past Mamai Hill and to Railroad Station I, a third of a mile from the river.`<br>`the Sixth Army troops needed a week to push from the station through to the river.`                       | 相符                                                                 |
| 說明 3 | 「主車站」與「第一車站」是不是同一座，官方戰史沒說。                                                             | 全文搜尋「main railroad station」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：3 筆<br>全文搜尋「Railroad Station I」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：1 筆<br>全文搜尋「same station」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：0 筆 | —                                                                                                                                                                                                                                                            | 相符：全文搜尋沒有把兩者說成同一座的句子；兩書各用各的名稱。         |
| 說明 4 | 座標取今日 Волгоград-1 站，是約略位置。                                                                          | —                                                                                                                                                                                                                                                                                                                             | —                                                                                                                                                                                                                                                            | 說明，不是引文                                                       |

### 18. thirteenth-guards（9/15–9/16）

**標題**

> 近衛步兵第 13 師渡河進城，馬馬耶夫崗爭奪開始

**摘要**

> 9 月 14 日，史達林在克里姆林宮收到當天戰報，指示華西列夫斯基叫葉廖緬科把史達林格勒地區最好的一個師送進去，就是羅季姆采夫少將的近衛步兵第 13 師。羅季姆采夫當天下午到崔可夫的司令部，這個約 1 萬人的師在夜間渡過伏爾加河，官方戰史記他確實打破了德軍在車站以東對河岸的控制。馬馬耶夫崗方面，官方戰史記第 51 軍 15 日拿下該崗；隔天羅季姆采夫的一個團猛攻，有些蘇聯說法稱該團奪回並守了至少再十天，但第 6 集團軍的紀錄顯示 15 日後蘇軍多次嘗試都沒能把德軍趕下崗。

**說明**

> 馬馬耶夫崗在 15 日之後歸誰，德蘇說法不同，《Moscow to Stalingrad》並列兩說、沒有裁決，所以不寫成明確的易手結果；另一本只寫此後崗與車站的戰鬥激烈到難分誰攻誰守。渡河是 14 日夜，由上下文推出。近衛第 13 師只見於《Moscow to Stalingrad》。座標是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                             | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                       | 原文片段                                                                                                                                                                                                                                                                                                                          | 判定                                                                                                                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 摘要 1 | 9 月 14 日，史達林在克里姆林宮收到當天戰報，指示華西列夫斯基叫葉廖緬科把史達林格勒地區最好的一個師送進去，就是羅季姆采夫少將的近衛步兵第 13 師。 | `hyperwar-ziemke/decision-19.txt:179`<br>`hyperwar-ziemke/decision-19.txt:180`                                                                                                                                                                                                                                                                                                                                                          | `When the report on the day's events reached Stalin, he was conferring with Zhukov and Vasilevskiy in the Kremlin`<br>`He instructed Vasilevskiy to have Eremenko send in the best division in the Stalingrad area, the 13th Guards Order of Lenin Rifle Division under Hero of the Soviet Union, General Mayor A. I. Rodimtsev.` | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:179）。                                                                                                                    |
| 摘要 2 | 羅季姆采夫當天下午到崔可夫的司令部，這個約 1 萬人的師在夜間渡過伏爾加河，官方戰史記他確實打破了德軍在車站以東對河岸的控制。                      | `hyperwar-ziemke/decision-19.txt:180`<br>`hyperwar-ziemke/decision-19.txt:183`                                                                                                                                                                                                                                                                                                                                                          | `Rodimtsev was at Chuikov's headquarters in the afternoon, and the 10,000-man division crossed the river during the night.`<br>`Rodimtsev, however, did succeed in breaking the German hold on the Volga east of the railroad station.`                                                                                           | 寫得比原文多：原文只寫 Rodimtsev was at Chuikov's headquarters in the afternoon，沒有說是哪一天，「當天下午」「夜間渡河」的日期由上下文推出；約 1 萬人與打破車站以東河岸控制則與原文相符。 |
| 摘要 3 | 馬馬耶夫崗方面，官方戰史記第 51 軍 15 日拿下該崗；                                                                                               | `hyperwar-ziemke/decision-19.txt:182`                                                                                                                                                                                                                                                                                                                                                                                                   | `The LI Corps took Mamai Hill on the 15th.`                                                                                                                                                                                                                                                                                       | 相符                                                                                                                                                                                       |
| 摘要 4 | 隔天羅季姆采夫的一個團猛攻，有些蘇聯說法稱該團奪回並守了至少再十天，但第 6 集團軍的紀錄顯示 15 日後蘇軍多次嘗試都沒能把德軍趕下崗。              | `hyperwar-ziemke/decision-19.txt:182`<br>`hyperwar-ziemke/decision-19.txt:183`                                                                                                                                                                                                                                                                                                                                                          | `The next day, one of Rodimtsev's regiments stormed it, and some Soviet accounts maintain the regiment retook it and held it for at least another ten days.`<br>`The Sixth Army records, on the other hand, indicate that repeated Soviet attempts failed to dislodge the Germans from the hill after the 15th.`                  | 相符                                                                                                                                                                                       |
| 說明 1 | 馬馬耶夫崗在 15 日之後歸誰，德蘇說法不同，《Moscow to Stalingrad》並列兩說、沒有裁決，所以不寫成明確的易手結果；                                 | `hyperwar-ziemke/decision-19.txt:182`<br>`hyperwar-ziemke/decision-19.txt:183`                                                                                                                                                                                                                                                                                                                                                          | `some Soviet accounts maintain the regiment retook it and held it for at least another ten days.`<br>`The Sixth Army records, on the other hand, indicate that repeated Soviet attempts failed to dislodge the Germans from the hill after the 15th.`                                                                             | 相符：書中該段只並列兩說，沒有另外裁決（以該段閱讀為準）。                                                                                                                                 |
| 說明 2 | 另一本只寫此後崗與車站的戰鬥激烈到難分誰攻誰守。                                                                                                 | `hyperwar-ziemke/defeat-3.txt:86`<br>`hyperwar-ziemke/defeat-3.txt:92`                                                                                                                                                                                                                                                                                                                                                                  | `In the succeeding days the fighting at Mamai Hill and the railroad station became so heavy that it was all but impossible`<br>`to tell who was attacking and who defending, and the Sixth Army troops needed a week`                                                                                                             | 相符                                                                                                                                                                                       |
| 說明 3 | 渡河是 14 日夜，由上下文推出。                                                                                                                   | `hyperwar-ziemke/decision-19.txt:180`                                                                                                                                                                                                                                                                                                                                                                                                   | `and the 10,000-man division crossed the river during the night.`                                                                                                                                                                                                                                                                 | 相符：原文只寫 crossed the river during the night，沒有寫是哪一晚。                                                                                                                        |
| 說明 4 | 近衛第 13 師只見於《Moscow to Stalingrad》。                                                                                                     | `hyperwar-ziemke/decision-19.txt:180`<br>全文搜尋「Rodimtsev」於 `hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「13th Guards」於 `hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆 | `the 13th Guards Order of Lenin Rifle Division under Hero of the Soviet Union, General Mayor A. I. Rodimtsev.`                                                                                                                                                                                                                    | 相符：全文搜尋另一本（defeat-1 至 defeat-5）沒有命中。                                                                                                                                     |
| 說明 5 | 座標是約略位置。                                                                                                                                 | —                                                                                                                                                                                                                                                                                                                                                                                                                                       | —                                                                                                                                                                                                                                                                                                                                 | 說明，不是引文                                                                                                                                                                             |

### 19. centre-secured（9/26）

**標題**

> 保盧斯宣告市中心已確保，戰旗升上市中心建築

**摘要**

> 9 月 26 日下午，保盧斯宣告市中心已確保；此前碼頭、最後幾棟政府建築，以及崔可夫原司令部所在的大掩蔽部已被攻佔。他在報告裡說：「中午起，德國戰旗已在黨部大樓上飄揚。」另一本官方戰史寫的是保盧斯報告第 6 集團軍已在紅場的政府大樓升起納粹旗。官方戰史說，察里察河兩側的抵抗實際上遠遠沒有結束。

**說明**

> 兩本官方戰史對旗升在哪棟建築的稱呼不同：一本是黨部大樓，另一本是紅場的政府大樓，是不是同一棟來源沒說。這是德方的報告（第 6 集團軍作戰日誌），不是蘇軍承認。座標取紅場（今陣亡戰士廣場）的座標，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                   | 依據（檔案:行號）                                                                                                                                                                                                                                      | 原文片段                                                                                                                                                                                          | 判定                                                                              |
| ------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 摘要 1 | 9 月 26 日下午，保盧斯宣告市中心已確保；                                                               | `hyperwar-ziemke/decision-19.txt:209`                                                                                                                                                                                                                  | `Paulus declared the center of the city secured on the afternoon on the 26th, after the docks`                                                                                                    | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:209）。           |
| 摘要 2 | 此前碼頭、最後幾棟政府建築，以及崔可夫原司令部所在的大掩蔽部已被攻佔。                                 | `hyperwar-ziemke/decision-19.txt:209`                                                                                                                                                                                                                  | `after the docks, the last government buildings, and the big bunker in which Chuikov's headquarters had been were taken.`                                                                         | 相符                                                                              |
| 摘要 3 | 他在報告裡說：「中午起，德國戰旗已在黨部大樓上飄揚。                                                   | `hyperwar-ziemke/decision-19.txt:209`                                                                                                                                                                                                                  | `"Since noon," he reported, "the German war flag has been flying over the party buildings."`                                                                                                      | 相符：原文是 party buildings（複數）。                                            |
| 摘要 4 | 」另一本官方戰史寫的是保盧斯報告第 6 集團軍已在紅場的政府大樓升起納粹旗。                              | `hyperwar-ziemke/defeat-3.txt:93`                                                                                                                                                                                                                      | `on the 26th Paulus reported that the army had raised the Swastika over the government building in the Red Square.`                                                                               | 相符                                                                              |
| 摘要 5 | 官方戰史說，察里察河兩側的抵抗實際上遠遠沒有結束。                                                     | `hyperwar-ziemke/decision-19.txt:209`                                                                                                                                                                                                                  | `The resistance was actually far from over on either side of the Tsaritsa`                                                                                                                        | 相符                                                                              |
| 說明 1 | 兩本官方戰史對旗升在哪棟建築的稱呼不同：一本是黨部大樓，另一本是紅場的政府大樓，是不是同一棟來源沒說。 | `hyperwar-ziemke/decision-19.txt:209`<br>`hyperwar-ziemke/defeat-3.txt:93`<br>全文搜尋「same building」於 `hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/defeat-3.txt`：1 筆<br>全文搜尋「party building」於 `hyperwar-ziemke/defeat-3.txt`：0 筆 | `the German war flag has been flying over the party buildings.`<br>`raised the Swastika over the government building in the Red Square.`                                                          | 相符：兩個稱呼各有出處；全文搜尋沒有把兩者說成同一棟。                            |
| 說明 2 | 這是德方的報告（第 6 集團軍作戰日誌），不是蘇軍承認。                                                  | `hyperwar-ziemke/decision-19.txt:331-333`<br>`hyperwar-ziemke/defeat-3.txt:413`                                                                                                                                                                        | `51. AOK 6, Ia Kriegstagebuch Nr. 13, 20 and 21 Sep 42, AOK 6 2394811 file. 52. Ibid., 22-26 Sep 42.`<br>`18. AOK 6, Fuehrungsabteilung Kriegstagebuch Nr. 13, 21-26 Sep 42, AOK 6 23948/1 file.` | 相符：註腳出處是 AOK 6 的 Kriegstagebuch（德軍第 6 集團軍作戰日誌），為德方紀錄。 |
| 說明 3 | 座標取紅場（今陣亡戰士廣場）的座標，是約略位置。                                                       | —                                                                                                                                                                                                                                                      | —                                                                                                                                                                                                 | 說明，不是引文                                                                    |

### 20. orlovka（9/27–10/6）

**標題**

> 德軍北攻工廠區與奧爾洛夫卡，10 月 6 日暫停

**摘要**

> 保盧斯下令 9 月 27 日開始向北進攻；第一天取得的目標是 107.5 高地、其西北的街區，以及「紅十月」居民點西北的溝谷。28 日，第 51 軍拿下「街壘」居民點約一半；30 日，第 14 裝甲軍從北面攻入奧爾洛夫卡。10 月 1 日起戰況成了拉鋸戰，第 6 集團軍守住已取得的地方。10 月 6 日，第 6 集團軍的作戰日誌記：「因步兵戰鬥兵力異常低下，集團軍向史達林格勒的攻勢必須暫時中止。」官方戰史記，希特勒同日重申完全佔領史達林格勒是 B 集團軍群最重要的任務。

**說明**

> 兩本官方戰史對 10 月 6 日的日期一致；另一本寫有一個師的步兵營平均只剩 3 名軍官、11 名士官和 62 名士兵。奧爾洛夫卡的座標取今日同名村落，視為同一地是推定；兩座工廠的座標是約略位置。目標與日期出自第 6 集團軍作戰日誌，是德方的紀錄。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                  | 依據（檔案:行號）                                                              | 原文片段                                                                                                                                                                                                                                       | 判定                                                                    |
| ------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 摘要 1 | 保盧斯下令 9 月 27 日開始向北進攻；                                                                   | `hyperwar-ziemke/decision-19.txt:209`                                          | `he had issued orders three days before to start the drive north on the 27th.`                                                                                                                                                                 | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-19.txt:209）。 |
| 摘要 2 | 第一天取得的目標是 107.5 高地、其西北的街區，以及「紅十月」居民點西北的溝谷。                         | `hyperwar-ziemke/decision-19.txt:213`                                          | `The objectives taken were "Height 107.5, the blocks of houses northwest of there, and the gully northwest of Krasny Oktyabr [the worker's settlement]."`                                                                                      | 相符                                                                    |
| 摘要 3 | 28 日，第 51 軍拿下「街壘」居民點約一半；                                                             | `hyperwar-ziemke/decision-19.txt:213`                                          | `On the 28th, LI Corps took "about half" of the Barrikady settlement`                                                                                                                                                                          | 相符                                                                    |
| 摘要 4 | 30 日，第 14 裝甲軍從北面攻入奧爾洛夫卡。                                                             | `hyperwar-ziemke/decision-19.txt:213`                                          | `The 30th brought no change at LI Corps, but XIV Panzer Corps broke into Orlovka from the north.`                                                                                                                                              | 相符                                                                    |
| 摘要 5 | 10 月 1 日起戰況成了拉鋸戰，第 6 集團軍守住已取得的地方。                                             | `hyperwar-ziemke/decision-19.txt:219`                                          | `On 1 October, "in seesawing battle," Sixth Army held what it had so far taken and counted itself lucky to have done so.`                                                                                                                      | 相符                                                                    |
| 摘要 6 | 10 月 6 日，第 6 集團軍的作戰日誌記：「因步兵戰鬥兵力異常低下，集團軍向史達林格勒的攻勢必須暫時中止。 | `hyperwar-ziemke/decision-19.txt:221`                                          | `Sixth Army's war diary entry for 6 October reads, "The army's attack into Stalingrad had to be temporarily suspended [today] because of the exceptionally low infantry combat strengths."`                                                    | 相符                                                                    |
| 摘要 7 | 」官方戰史記，希特勒同日重申完全佔領史達林格勒是 B 集團軍群最重要的任務。                             | `hyperwar-ziemke/decision-22.txt:8`                                            | `He did that on 6 October when he "reaffirmed the total occupation of Stalingrad as Army Group B's most important mission."`                                                                                                                   | 相符                                                                    |
| 說明 1 | 兩本官方戰史對 10 月 6 日的日期一致；                                                                 | `hyperwar-ziemke/decision-19.txt:221`<br>`hyperwar-ziemke/defeat-3.txt:109`    | `Sixth Army's war diary entry for 6 October reads`<br>`On 6 October Paulus temporarily stopped the attack in Stalingrad.`                                                                                                                      | 相符                                                                    |
| 說明 2 | 另一本寫有一個師的步兵營平均只剩 3 名軍官、11 名士官和 62 名士兵。                                    | `hyperwar-ziemke/defeat-3.txt:109`<br>`hyperwar-ziemke/defeat-3.txt:117`       | `In one division the infantry battalions were down to average strengths of 3 officers, 11 noncommissioned`<br>`officers, and 62 men. Ammunition also was beginning to run short.`                                                              | 相符                                                                    |
| 說明 3 | 奧爾洛夫卡的座標取今日同名村落，視為同一地是推定；                                                    | —                                                                              | —                                                                                                                                                                                                                                              | 說明，不是引文                                                          |
| 說明 4 | 兩座工廠的座標是約略位置。                                                                            | —                                                                              | —                                                                                                                                                                                                                                              | 說明，不是引文                                                          |
| 說明 5 | 目標與日期出自第 6 集團軍作戰日誌，是德方的紀錄。                                                     | `hyperwar-ziemke/decision-19.txt:337`<br>`hyperwar-ziemke/decision-19.txt:213` | `54. AOK 6, Ia Kriegstagebuch Nr. 13, 27-30 Sep 42, AOK 6 2394811 file.`<br>`Sixth Army showed it was becoming accustomed to thinking in new orders of magnitude when it recorded the first day's accomplishments in the attack to the north.` | 相符                                                                    |

### 21. don-front（9/28）

**標題**

> 蘇軍改組方面軍，頓河方面軍成立

**摘要**

> 9 月 28 日，史達林格勒方面軍改名為頓河方面軍，羅科索夫斯基被調來接掌。葉廖緬科卸下兼任的雙重指揮，保留東南方面軍，該方面軍改名後成為史達林格勒方面軍。

**說明**

> 28 日這個日期只明寫在史達林格勒方面軍改名頓河方面軍；東南方面軍同日改名是推論。日期出自美國官方戰史轉述蘇聯出版的戰史；另一本官方戰史寫了同樣的改組，沒有寫日期。這是指揮機構的調整，沒有地點。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                             | 依據（檔案:行號）                                                                                    | 原文片段                                                                                                      | 判定                                                                                                                                      |
| ------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 9 月 28 日，史達林格勒方面軍改名為頓河方面軍，羅科索夫斯基被調來接掌。           | `hyperwar-ziemke/decision-19.txt:211`                                                                | `was being brought in to take over Stalingrad Front, which on 28 September was renamed Don Front.`            | 相符                                                                                                                                      |
| 摘要 2 | 葉廖緬科卸下兼任的雙重指揮，保留東南方面軍，該方面軍改名後成為史達林格勒方面軍。 | `hyperwar-ziemke/decision-19.txt:211`                                                                | `Eremenko relinquished his double command but kept Southeast Front, which, renamed, became Stalingrad Front.` | 相符                                                                                                                                      |
| 說明 1 | 28 日這個日期只明寫在史達林格勒方面軍改名頓河方面軍；                            | `hyperwar-ziemke/decision-19.txt:211`                                                                | `which on 28 September was renamed Don Front.`                                                                | 相符                                                                                                                                      |
| 說明 2 | 東南方面軍同日改名是推論。                                                       | `hyperwar-ziemke/decision-19.txt:211`                                                                | `kept Southeast Front, which, renamed, became Stalingrad Front.`                                              | 相符：原文只寫 renamed，沒有日期。                                                                                                        |
| 說明 3 | 日期出自美國官方戰史轉述蘇聯出版的戰史；                                         | `hyperwar-ziemke/decision-19.txt:335`                                                                | `53. IVOVSS, vol. II, pp. 242-44; IVMV, vol. V, p. 187.`                                                      | 寫得比原文多：註腳 53 只寫縮寫 IVOVSS、IVMV，全文沒有展開縮寫；視為蘇聯戰史是依縮寫與書中 History of the Great Patriotic War 的提法判斷。 |
| 說明 4 | 另一本官方戰史寫了同樣的改組，沒有寫日期。                                       | `hyperwar-ziemke/defeat-3.txt:95`<br>全文搜尋「28 September」於 `hyperwar-ziemke/defeat-3.txt`：1 筆 | `Rokossovskiy assumed command of Stalingrad Front, which was renamed Don Front.`                              | 相符：「28 September」在該書僅出現於希特勒體育宮演說，與改組無關。                                                                        |
| 說明 5 | 這是指揮機構的調整，沒有地點。                                                   | —                                                                                                    | —                                                                                                             | 說明，不是引文                                                                                                                            |

### 22. rumanian-third-army（10/10）

**標題**

> 羅馬尼亞第 3 集團軍接手頓河防線

**摘要**

> 美國陸軍官方戰史《Moscow to Stalingrad》記，10 月 10 日羅馬尼亞第 3 集團軍接管霍皮奧爾河（Khoper）以東的頓河防線；該集團軍共 11 個師，從 A 集團軍群調來，希特勒 9 月初才同意調動。陸軍部小冊記，9 月 24 日，羅馬尼亞人向陸軍總司令部作戰處指出，他們要以 69 個營守 105 英里的正面。官方戰史記，綏拉菲莫維奇橋頭堡在羅馬尼亞第 3 集團軍的防區裡。

**說明**

> 接防的時間兩本官方戰史不同：一本寫 10 月 10 日接管霍皮奧爾河以東，另一本寫 9 月底上來接管，來源沒有說明差別。防區兩端的地名來源沒有寫，只寫在霍皮奧爾河以東，所以地圖只標綏拉菲莫維奇橋頭堡所在的綏拉菲莫維奇，座標取今日同名城鎮，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`da-pam-20-261a`

**逐句依據**

| 句     | 句子                                                                                                                               | 依據（檔案:行號）                                                                                                                                                            | 原文片段                                                                                                                                                                                                                                                      | 判定                                                                                                                                                                          |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 美國陸軍官方戰史《Moscow to Stalingrad》記，10 月 10 日羅馬尼亞第 3 集團軍接管霍皮奧爾河（Khoper）以東的頓河防線；                 | `hyperwar-ziemke/decision-22.txt:20`<br>`hyperwar-ziemke/decision-22.txt:18`                                                                                                 | `On the 10th, Rumanian Third Army took over the Don front east of the Khoper River.`<br>`On 8 October, massed Soviet heavy artillery began firing into the city from east of the Volga.`                                                                      | 相符：原文只寫幾號、沒寫月份，月份由上下文推得（decision-22.txt:20）。                                                                                                        |
| 摘要 2 | 該集團軍共 11 個師，從 A 集團軍群調來，希特勒 9 月初才同意調動。                                                                   | `hyperwar-ziemke/decision-19.txt:196`<br>`hyperwar-ziemke/decision-19.txt:198`                                                                                               | `The Rumanian Third Army, eleven divisions all told, was coming in from Army Group A.`<br>`Hitler had finally let Third Army be transferred, in early September`                                                                                              | 相符                                                                                                                                                                          |
| 摘要 3 | 陸軍部小冊記，9 月 24 日，羅馬尼亞人向陸軍總司令部作戰處指出，他們要以 69 個營守 105 英里的正面。                                  | `blau/pam20-261a.txt:10907-10909`                                                                                                                                            | `on 24 September, they pointed out that the Romanian Third Army would have to defend a 105-mile sector with 69 battalions`                                                                                                                                    | 相符：陸軍部小冊 DA Pam 20-261a。                                                                                                                                             |
| 摘要 4 | 官方戰史記，綏拉菲莫維奇橋頭堡在羅馬尼亞第 3 集團軍的防區裡。                                                                      | `hyperwar-ziemke/decision-21.txt:369`                                                                                                                                        | `limited to the Serafimovich bridgehead in the Rumanian Third Army sector.`                                                                                                                                                                                   | 相符                                                                                                                                                                          |
| 說明 1 | 接防的時間兩本官方戰史不同：一本寫 10 月 10 日接管霍皮奧爾河以東，另一本寫 9 月底上來接管，來源沒有說明差別。                      | `hyperwar-ziemke/decision-22.txt:20`<br>`hyperwar-ziemke/defeat-3.txt:97`<br>`hyperwar-ziemke/defeat-3.txt:101`<br>全文搜尋「Khoper」於 `hyperwar-ziemke/defeat-3.txt`：0 筆 | `On the 10th, Rumanian Third Army took over the Don front east of the Khoper River.`<br>`Toward the end of September, Paulus`<br>`began shifting his full weight east when the Rumanian Third Army moved up to take over Sixth Army's front west of the Don.` | 相符：另一本沒有 Khoper，全文搜尋無命中。                                                                                                                                     |
| 說明 2 | 防區兩端的地名來源沒有寫，只寫在霍皮奧爾河以東，所以地圖只標綏拉菲莫維奇橋頭堡所在的綏拉菲莫維奇，座標取今日同名城鎮，是約略位置。 | `hyperwar-ziemke/decision-22.txt:20`                                                                                                                                         | `On the 10th, Rumanian Third Army took over the Don front east of the Khoper River.`                                                                                                                                                                          | 相符：兩端地名沒有寫，只寫霍皮奧爾（Khoper）河以東；陸軍部小冊另只寫在義大利第 8 與德國第 6 集團軍之間（blau/pam20-261a.txt:10900-10901），也沒有地名。座標處理的部分屬說明。 |

### 23. tractor-factory（10/14–10/17）

**標題**

> 德軍進攻拖拉機廠，打進「街壘」廠

**摘要**

> 10 月 14 日清晨，保盧斯把前進指揮所設在拖拉機廠西邊的戈羅季什切（Gorodishche）；第 14 裝甲師的坦克與裝甲擲彈兵天亮時在小雨中出動，約 10 時進入拖拉機廠。15 日 7 時前，該師一個裝甲擲彈兵團打到拖拉機廠以東的伏爾加河，第 62 集團軍的橋頭堡被切成兩段；天黑前，拖拉機廠與磚廠已被佔領。16 日早晨，第 14 裝甲師與第 305 步兵師轉向南，中午拿下槍砲廠（即「街壘」廠）的一半；17 日，槍砲廠與其西邊的街區被拿下。

**說明**

> 兩本官方戰史的日期一致（另一本寫 14 日重新進攻、次日拿下拖拉機廠並到達伏爾加河）。拖拉機廠 15 日天黑前已被佔領，「街壘」廠是 16 日拿下一半、17 日拿下，所以事件跨 14 至 17 日。座標是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                           | 依據（檔案:行號）                                                             | 原文片段                                                                                                                                                                                           | 判定                                     |
| ------ | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 摘要 1 | 10 月 14 日清晨，保盧斯把前進指揮所設在拖拉機廠西邊的戈羅季什切（Gorodishche）；               | `hyperwar-ziemke/decision-22.txt:37`<br>`hyperwar-ziemke/defeat-3.txt:119`    | `Early in the morning on the 14th, Paulus set up his forward command post in Gorodishche, west of the tractor factory.`<br>`Paulus renewed the attack in Stalingrad on 14 October.`                | 相符：月份取另一本 14 October。          |
| 摘要 2 | 第 14 裝甲師的坦克與裝甲擲彈兵天亮時在小雨中出動，約 10 時進入拖拉機廠。                       | `hyperwar-ziemke/decision-22.txt:37`                                          | `The tanks and panzer grenadiers of the 14th Panzer Division had moved out at daylight in light rain. They were into the tractor factory by 1000.`                                                 | 相符：原文 by 1000，中文寫「約 10 時」。 |
| 摘要 3 | 15 日 7 時前，該師一個裝甲擲彈兵團打到拖拉機廠以東的伏爾加河，第 62 集團軍的橋頭堡被切成兩段； | `hyperwar-ziemke/decision-22.txt:37`                                          | `by 0700 the next morning, it had one of its panzer grenadier regiments through to the Volga east of the tractor factory. With that, Sixty-second Army's bridgehead was cut in two.`               | 相符                                     |
| 摘要 4 | 天黑前，拖拉機廠與磚廠已被佔領。                                                               | `hyperwar-ziemke/decision-22.txt:37`                                          | `the tractor factory and brickworks were occupied`                                                                                                                                                 | 相符                                     |
| 摘要 5 | 16 日早晨，第 14 裝甲師與第 305 步兵師轉向南，中午拿下槍砲廠（即「街壘」廠）的一半；           | `hyperwar-ziemke/decision-22.txt:39`<br>`hyperwar-ziemke/decision-19.txt:127` | `The 14th Panzer and 305th Infantry Divisions turned south in the morning on the 16th. They had half of the gun factory by 1200.`<br>`a bread bakery, the Barrikady gun factory, a brick works`    | 相符                                     |
| 摘要 6 | 17 日，槍砲廠與其西邊的街區被拿下。                                                            | `hyperwar-ziemke/decision-22.txt:39`                                          | `When the gun factory and the blocks of houses to the west of it were taken on the 17th`                                                                                                           | 相符                                     |
| 說明 1 | 兩本官方戰史的日期一致（另一本寫 14 日重新進攻、次日拿下拖拉機廠並到達伏爾加河）。             | `hyperwar-ziemke/defeat-3.txt:119`<br>`hyperwar-ziemke/defeat-3.txt:119`      | `Paulus renewed the attack in Stalingrad on 14 October.`<br>`The second day, the Germans took the tractor factory in the northern quarter and reached the Volga, splitting the bridgehead in two.` | 相符                                     |
| 說明 2 | 拖拉機廠 15 日天黑前已被佔領，「街壘」廠是 16 日拿下一半、17 日拿下，所以事件跨 14 至 17 日。  | `hyperwar-ziemke/decision-22.txt:37`<br>`hyperwar-ziemke/decision-22.txt:39`  | `the tractor factory and brickworks were occupied`<br>`When the gun factory and the blocks of houses to the west of it were taken on the 17th`                                                     | 相符                                     |
| 說明 3 | 座標是約略位置。                                                                               | —                                                                             | —                                                                                                                                                                                                  | 說明，不是引文                           |

### 24. red-october（10/23）

**標題**

> 德軍攻佔「紅十月」廠約一半

**摘要**

> 10 月 23 日，賽德利茨指揮的第 51 軍由第 79 步兵師領頭，再度發動進攻。下午，德軍已占冶金廠的一半、麵包廠西邊的街區與大半個麵包廠，入夜時在伏爾加河上有一個矛頭。另一本官方戰史把 23 日稱為特別成功的一天，德軍拿下「紅十月」冶金廠的一半、幾個街區與原市立麵包廠廢墟的大部分。

**說明**

> 兩本官方戰史的日期一致。《Stalingrad to Berlin》稱「紅十月」冶金廠，《Moscow to Stalingrad》這一段只寫「冶金廠」。兩書寫的都是「拿下一半」，不是整座工廠。座標是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                           | 依據（檔案:行號）                                                          | 原文片段                                                                                                                                                                                                                 | 判定                            |
| ------ | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| 摘要 1 | 10 月 23 日，賽德利茨指揮的第 51 軍由第 79 步兵師領頭，再度發動進攻。                                          | `hyperwar-ziemke/decision-22.txt:57`<br>`hyperwar-ziemke/defeat-3.txt:122` | `The LI Corps, under General Seydlitz, went back into motion on the 23d with 79th Infantry Division in the lead.`<br>`On an especially successful day, 23 October, they took half the "Red October" metallurgical works` | 相符：月份取另一本 23 October。 |
| 摘要 2 | 下午，德軍已占冶金廠的一半、麵包廠西邊的街區與大半個麵包廠，入夜時在伏爾加河上有一個矛頭。                     | `hyperwar-ziemke/decision-22.txt:57`                                       | `It had half of the metallurgical works, the blocks of houses west of the bread bakery, and most of the bakery itself in its hands by afternoon and, at nightfall, had a spearhead on the Volga.`                        | 相符                            |
| 摘要 3 | 另一本官方戰史把 23 日稱為特別成功的一天，德軍拿下「紅十月」冶金廠的一半、幾個街區與原市立麵包廠廢墟的大部分。 | `hyperwar-ziemke/defeat-3.txt:122`                                         | `On an especially successful day, 23 October, they took half the "Red October" metallurgical works, several blocks of houses, and the greater part of the ruin that formerly had housed the municipal bakery.`           | 相符                            |
| 說明 1 | 兩本官方戰史的日期一致。                                                                                       | `hyperwar-ziemke/decision-22.txt:57`<br>`hyperwar-ziemke/defeat-3.txt:122` | `went back into motion on the 23d with 79th Infantry Division in the lead.`<br>`On an especially successful day, 23 October, they took half`                                                                             | 相符                            |
| 說明 2 | 《Stalingrad to Berlin》稱「紅十月」冶金廠，《Moscow to Stalingrad》這一段只寫「冶金廠」。                     | `hyperwar-ziemke/defeat-3.txt:122`<br>`hyperwar-ziemke/decision-22.txt:57` | `they took half the "Red October" metallurgical works`<br>`It had half of the metallurgical works, the blocks of houses west of the bread bakery`                                                                        | 相符                            |
| 說明 3 | 兩書寫的都是「拿下一半」，不是整座工廠。                                                                       | `hyperwar-ziemke/decision-22.txt:57`<br>`hyperwar-ziemke/defeat-3.txt:122` | `It had half of the metallurgical works`<br>`they took half the "Red October" metallurgical works`                                                                                                                       | 相符                            |
| 說明 4 | 座標是約略位置。                                                                                               | —                                                                          | —                                                                                                                                                                                                                        | 說明，不是引文                  |

### 25. last-assault（11/11）

**標題**

> 德軍在「街壘」廠以東發動進攻，一部到達河岸

**摘要**

> 11 月 11 日，離天亮還有四小時，在結冰的天氣裡，賽德利茨的第 51 軍在槍砲廠（「街壘」廠）以東發動進攻。入夜，一個矛頭到達俯瞰伏爾加河的懸崖，另一個到了河岸。另一本官方戰史寫，11 日德軍在較大橋頭堡的北端附近突破到河，「切斷了一個師」。《Moscow to Stalingrad》把這一節題為「最後一輪」（The Last Round），並寫道，之後在史達林格勒不可能再有「最後一次大推進」的想法與談論。

**說明**

> 官方戰史沒有明寫「這是最後一次進攻」，是由節標題與後文得出。座標是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                   | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 原文片段                                                                                                                                                                                                                                                 | 判定                                                                                                                                          |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 11 日，離天亮還有四小時，在結冰的天氣裡，賽德利茨的第 51 軍在槍砲廠（「街壘」廠）以東發動進攻。                                  | `hyperwar-ziemke/decision-22.txt:109`<br>`hyperwar-ziemke/decision-22.txt:57`<br>`hyperwar-ziemke/decision-19.txt:127`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `Four hours before daylight on the 11th, in freezing weather, Seydlitz struck east of the gun factory.`<br>`The LI Corps, under General Seydlitz, went back into motion on the 23d`<br>`the Barrikady gun factory, a brick works, a large tractor plant` | 相符：「第 51 軍」「街壘廠」是由 LI Corps（Seydlitz 指揮）與 Barrikady gun factory 兩處原文對應；原文 11 日那句只寫 Seydlitz 與 gun factory。 |
| 摘要 2 | 入夜，一個矛頭到達俯瞰伏爾加河的懸崖，另一個到了河岸。                                                                                 | `hyperwar-ziemke/decision-22.txt:109`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `By nightfall, one spearhead had reached the cliff overlooking the river and another was on the shore.`                                                                                                                                                  | 相符                                                                                                                                          |
| 摘要 3 | 另一本官方戰史寫，11 日德軍在較大橋頭堡的北端附近突破到河，「切斷了一個師」。                                                          | `hyperwar-ziemke/defeat-3.txt:126`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `On 11 November the Germans broke through to the river near the northern end of the larger bridgehead and cut off one division.`                                                                                                                         | 相符                                                                                                                                          |
| 摘要 4 | 《Moscow to Stalingrad》把這一節題為「最後一輪」（The Last Round），並寫道，之後在史達林格勒不可能再有「最後一次大推進」的想法與談論。 | `hyperwar-ziemke/decision-22.txt:107-109`<br>`hyperwar-ziemke/decision-22.txt:119`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `The Last Round Four hours before daylight on the 11th, in freezing weather`<br>`There could not be any more thought or talk of one last big push in Stalingrad.`                                                                                        | 相符                                                                                                                                          |
| 說明 1 | 官方戰史沒有明寫「這是最後一次進攻」，是由節標題與後文得出。                                                                           | `hyperwar-ziemke/decision-22.txt:119`<br>全文搜尋「last attack」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「last assault」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「last offensive」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「last major attack」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆 | `There could not be any more thought or talk of one last big push in Stalingrad.`                                                                                                                                                                        | 相符：全文搜尋無命中「最後一次進攻」類的明確句子；只有節標題 The Last Round 與「不可能再有最後一次大推進」，與說明相符。                      |
| 說明 2 | 座標是約略位置。                                                                                                                       | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | —                                                                                                                                                                                                                                                        | 說明，不是引文                                                                                                                                |

### 26. uranus-prepared（11/13）

**標題**

> 「天王星」向政治局說明，德軍察覺側翼集結

**摘要**

> 據朱可夫自述（美國陸軍官方戰史轉述），9 月 27 或 28 日，他與華西列夫斯基回到莫斯科，呈上標在地圖上的反攻構想，史達林在上面寫下「批准」並簽名。另一本官方戰史寫，10 月 4 日朱可夫與華西列夫斯基代表蘇軍最高統帥部主持會議，啟動史達林格勒反攻的規畫。11 月 13 日，朱可夫與華西列夫斯基向政治局與最高統帥部說明「天王星」（URANUS）。德軍陸軍總司令部的東線外軍處 11 月 6 日仍確信蘇軍的主攻會在中央集團軍群；12 日，B 集團軍群、第 6 集團軍與第 4 裝甲集團軍的司令部對頓河側翼的擔憂升高。

**說明**

> 兩本官方戰史對計畫的起點寫法不同：一本轉述朱可夫，構想 9 月 12 至 13 日提出、27 或 28 日批准（確切是哪一天來源沒定）；另一本寫 10 月 4 日的會議「啟動規畫」。9 月的部分是蘇方說法，經美國官方戰史轉述，不是蘇方原件。討論、批准與說明都不在前線（官方戰史寫在史達林的辦公室，以及向政治局與最高統帥部說明），所以地圖標的是頓河北側的綏拉菲莫維奇與克列茨卡亞，只是防線一帶的參考。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                           | 依據（檔案:行號）                                                                                                       | 原文片段                                                                                                                                                                                                                                                                                                                   | 判定                                                                                                                                                                                                                                   |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 據朱可夫自述（美國陸軍官方戰史轉述），9 月 27 或 28 日，他與華西列夫斯基回到莫斯科，呈上標在地圖上的反攻構想，史達林在上面寫下「批准」並簽名。                 | `hyperwar-ziemke/decision-21.txt:181`<br>`hyperwar-ziemke/decision-21.txt:181`<br>`hyperwar-ziemke/decision-21.txt:181` | `As Zhukov tells it, he, Vasilevskiy, and Stalin were discussing on 12 September how to break Sixth Army's hold`<br>`Late in the month, on the 27th or the 28th, they returned to Moscow and presented their conception of the counteroffensive plotted on a map`<br>`Stalin added the word "Approved" and his signature.` | 相符：原文為朱可夫自述（As Zhukov tells it），由 Ziemke 轉述。                                                                                                                                                                         |
| 摘要 2 | 另一本官方戰史寫，10 月 4 日朱可夫與華西列夫斯基代表蘇軍最高統帥部主持會議，啟動史達林格勒反攻的規畫。                                                         | `hyperwar-ziemke/defeat-3.txt:172`                                                                                      | `On 4 October Zhukov and Vasilevskiy, representing the Stavka, headed a conference that initiated planning for a Soviet counteroffensive at Stalingrad.`                                                                                                                                                                   | 相符                                                                                                                                                                                                                                   |
| 摘要 3 | 11 月 13 日，朱可夫與華西列夫斯基向政治局與最高統帥部說明「天王星」（URANUS）。                                                                                | `hyperwar-ziemke/decision-22.txt:85`                                                                                    | `On 13 November, Zhukov and Vasilevskiy explained URANUS to the members of the Politburo and the Stavka`                                                                                                                                                                                                                   | 相符                                                                                                                                                                                                                                   |
| 摘要 4 | 德軍陸軍總司令部的東線外軍處 11 月 6 日仍確信蘇軍的主攻會在中央集團軍群；                                                                                      | `hyperwar-ziemke/decision-21.txt:383`<br>`hyperwar-ziemke/decision-14.txt:195`                                          | `As late as 6 November, the branch was certain the Soviet main offensive would be against Army Group Center`<br>`Foreign Armies East, the OKH intelligence branch concerned with the Soviet Armed Forces`                                                                                                                  | 相符：「陸軍總司令部」由 decision-14:195 的 "the OKH intelligence branch" 對應。                                                                                                                                                       |
| 摘要 5 | 12 日，B 集團軍群、第 6 集團軍與第 4 裝甲集團軍的司令部對頓河側翼的擔憂升高。                                                                                  | `hyperwar-ziemke/decision-21.txt:385`                                                                                   | `By the 12th, enough confirmation had come in to raise sharp ripples of concern in the staffs at Army Group B, Sixth Army, and Fourth Panzer Army.`                                                                                                                                                                        | 相符：原文為 "By the 12th"（至 12 日已），擔憂內容是羅馬尼亞第 3 集團軍所在的頓河防線可能遭攻擊。                                                                                                                                      |
| 說明 1 | 兩本官方戰史對計畫的起點寫法不同：一本轉述朱可夫，構想 9 月 12 至 13 日提出、27 或 28 日批准（確切是哪一天來源沒定）；                                         | `hyperwar-ziemke/decision-21.txt:181`<br>`hyperwar-ziemke/decision-21.txt:181`                                          | `Zhukov and Vasilevskiy worked all the next day in the General Staff going over the possibilities.`<br>`Late in the month, on the 27th or the 28th, they returned to Moscow and presented their conception of the counteroffensive plotted on a map`                                                                       | 相符：12 日討論、隔日深夜提出，故寫 12 至 13 日；27 或 28 日原文即未定一天。                                                                                                                                                           |
| 說明 2 | 另一本寫 10 月 4 日的會議「啟動規畫」。                                                                                                                        | `hyperwar-ziemke/defeat-3.txt:172`                                                                                      | `On 4 October Zhukov and Vasilevskiy, representing the Stavka, headed a conference that initiated planning for a Soviet counteroffensive at Stalingrad.`                                                                                                                                                                   | 相符                                                                                                                                                                                                                                   |
| 說明 3 | 9 月的部分是蘇方說法，經美國官方戰史轉述，不是蘇方原件。                                                                                                       | `hyperwar-ziemke/decision-21.txt:181`                                                                                   | `As Zhukov tells it, he, Vasilevskiy, and Stalin were discussing on 12 September how to break Sixth Army's hold`                                                                                                                                                                                                           | 相符：書中標明是朱可夫自述（As Zhukov tells it），為蘇方說法經 Ziemke 轉述；「不是蘇方原件」是對來源性質的判斷。                                                                                                                       |
| 說明 4 | 討論、批准與說明都不在前線（官方戰史寫在史達林的辦公室，以及向政治局與最高統帥部說明），所以地圖標的是頓河北側的綏拉菲莫維奇與克列茨卡亞，只是防線一帶的參考。 | `hyperwar-ziemke/decision-21.txt:181`<br>`hyperwar-ziemke/decision-21.txt:181`<br>`hyperwar-ziemke/decision-22.txt:85`  | `Late that night they returned to Stalin's office and proposed the following`<br>`they returned to Moscow and presented their conception of the counteroffensive`<br>`Zhukov and Vasilevskiy explained URANUS to the members of the Politburo and the Stavka`                                                              | 寫得比原文多：史達林的辦公室（9 月 12 日討論）、回到莫斯科批准（9 月底）、向政治局與最高統帥部說明（11 月 13 日）都有原文；但「都不在前線」是推論：11 月 13 日說明的地點原文沒寫（decision-22.txt:85），「史達林的辦公室」也沒寫城市。 |

### 27. uranus-north（11/19）

**標題**

> 「天王星」從頓河北岸展開，突破羅馬尼亞第 3 集團軍

**摘要**

> 11 月 19 日 7 時 20 分，在史達林格勒西北 110 英里、頓河上綏拉菲莫維奇橋頭堡裡的第 5 坦克集團軍砲兵，與克列茨卡亞以西頓河上的第 21 集團軍砲兵，收到警報暗號「Sirena」。8 時 50 分，第 5 坦克集團軍的第一梯隊步兵出擊。官方戰史記，第 5 坦克集團軍與第 21 集團軍在 12 時前就突破了羅馬尼亞的防線；第 65 集團軍上午也開始進攻，但面對的是第 6 集團軍左翼的德軍師，只前進約 3 英里，另兩個集團軍前進了 13 至 14 英里。

**說明**

> 來源只寫第 21 集團軍的砲兵在「克列茨卡亞以西的頓河上」，沒有用「橋頭堡」一詞，確切位置沒查到。座標取今日綏拉菲莫維奇與克列茨卡亞的聚落，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                                   | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 原文片段                                                                                                                                                                                                                                                                      | 判定                                                                                  |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 19 日 7 時 20 分，在史達林格勒西北 110 英里、頓河上綏拉菲莫維奇橋頭堡裡的第 5 坦克集團軍砲兵，與克列茨卡亞以西頓河上的第 21 集團軍砲兵，收到警報暗號「Sirena」。 | `hyperwar-ziemke/decision-22.txt:136`<br>`hyperwar-ziemke/decision-22.txt:136`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `At 0720 on the 19th, Fifth Tank Army's artillery, in the Serafimovich bridgehead on the Don 110 miles northwest of Stalingrad,`<br>`and Twenty-first Army's artillery, on the Don west of Kletskaya, received the alert code word Sirena`                                    | 相符                                                                                  |
| 摘要 2 | 8 時 50 分，第 5 坦克集團軍的第一梯隊步兵出擊。                                                                                                                        | `hyperwar-ziemke/decision-22.txt:136`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `At 0850, the first infantry echelon, Fifth Tank Army's 14th and 47th Guards Rifle Divisions`                                                                                                                                                                                 | 相符                                                                                  |
| 摘要 3 | 官方戰史記，第 5 坦克集團軍與第 21 集團軍在 12 時前就突破了羅馬尼亞的防線；                                                                                            | `hyperwar-ziemke/decision-22.txt:155`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `Fifth Tank and Twenty-first Armies had both cracked the Rumanian line by 1200`                                                                                                                                                                                               | 相符                                                                                  |
| 摘要 4 | 第 65 集團軍上午也開始進攻，但面對的是第 6 集團軍左翼的德軍師，只前進約 3 英里，另兩個集團軍前進了 13 至 14 英里。                                                     | `hyperwar-ziemke/decision-22.txt:155`<br>`hyperwar-ziemke/decision-22.txt:155`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `Sixty-fifth Army, under General Leytenant P. I. Batov, also had begun its attack in the morning, but it faced German divisions on the left flank of Sixth Army`<br>`advanced only about three miles as opposed to thirteen to fourteen miles gained by the other two armies` | 相符                                                                                  |
| 說明 1 | 來源只寫第 21 集團軍的砲兵在「克列茨卡亞以西的頓河上」，沒有用「橋頭堡」一詞，確切位置沒查到。                                                                         | `hyperwar-ziemke/decision-22.txt:136`<br>全文搜尋「Kletskaya bridgehead」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「bridgehead at Kletskaya」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「bridgehead near Kletskaya」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆 | `and Twenty-first Army's artillery, on the Don west of Kletskaya, received the alert code word Sirena`                                                                                                                                                                        | 相符：全文搜尋無「克列茨卡亞橋頭堡」的寫法；原文只寫 "on the Don west of Kletskaya"。 |
| 說明 2 | 座標取今日綏拉菲莫維奇與克列茨卡亞的聚落，是約略位置。                                                                                                                 | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | —                                                                                                                                                                                                                                                                             | 說明，不是引文                                                                        |

### 28. uranus-south（11/20）

**標題**

> 史達林格勒方面軍從南面突破羅馬尼亞第 6 軍

**摘要**

> 11 月 20 日，史達林格勒方面軍開始進攻；葉廖緬科因起霧把出擊時間推遲了數小時。托爾布欣（Tolbukhin）的第 57 集團軍與特魯方諾夫（Trufanov）的第 51 集團軍，在別克托夫卡以南的湖區突破了羅馬尼亞第 6 軍的防線。

**說明**

> 另一本官方戰史也寫第 57、第 51 集團軍在別克托夫卡橋頭堡以南突破羅馬尼亞第 6 軍的防線，「次日」是由上文的 19 日推出 20 日。座標取今日伏爾加格勒市區內舊村別克托夫卡，湖區的確切位置沒查，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                           | 依據（檔案:行號）                     | 原文片段                                                                                                                                                                                                        | 判定                                                                                         |
| ------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 20 日，史達林格勒方面軍開始進攻；                                                                                        | `hyperwar-ziemke/decision-22.txt:159` | `Stalingrad Front began the offensive on the 20th after General Eremenko had delayed the start for several hours because of fog.`                                                                               | 相符                                                                                         |
| 摘要 2 | 葉廖緬科因起霧把出擊時間推遲了數小時。                                                                                         | `hyperwar-ziemke/decision-22.txt:159` | `Stalingrad Front began the offensive on the 20th after General Eremenko had delayed the start for several hours because of fog.`                                                                               | 相符                                                                                         |
| 摘要 3 | 托爾布欣（Tolbukhin）的第 57 集團軍與特魯方諾夫（Trufanov）的第 51 集團軍，在別克托夫卡以南的湖區突破了羅馬尼亞第 6 軍的防線。 | `hyperwar-ziemke/decision-22.txt:159` | `Fifty-seventh Army, under General Leytenant F. I. Tolbukhin, and Fifty-first Army, under General Leytenant N. I. Trufanov, broke through the Rumanian VI Corps front along the lake chain south of Beketovka.` | 相符                                                                                         |
| 說明 1 | 另一本官方戰史也寫第 57、第 51 集團軍在別克托夫卡橋頭堡以南突破羅馬尼亞第 6 軍的防線，「次日」是由上文的 19 日推出 20 日。     | `hyperwar-ziemke/defeat-3.txt:212`    | `The next day Fifty-seventh and Fifty-first Armies broke through the front of Rumanian VI Corps south of the Beketovka bridgehead.`                                                                             | 相符：另一本的「次日」接在 19 日段落之後，20 日由上文推出，與 decision-22 明寫的 20 日一致。 |
| 說明 2 | 座標取今日伏爾加格勒市區內舊村別克托夫卡，湖區的確切位置沒查，是約略位置。                                                     | —                                     | —                                                                                                                                                                                                               | 說明，不是引文                                                                               |

### 29. paulus-headquarters（11/21）

**標題**

> 保盧斯撤出戈盧賓斯基，希特勒令第 6 集團軍原地不動

**摘要**

> 11 月 21 日，希特勒在貝格霍夫度假的地方，命令第 6 集團軍「不管暫時被包圍的危險」，原地不動。命令送到保盧斯手上時，他在奇爾河後方、正在形成的包圍圈之外的下奇爾斯卡亞，第 6 集團軍的冬季司令部就蓋在那裡。他在戈盧賓斯基（頓河畔、卡拉奇以北十英里）的前進指揮所一直待到 21 日將近 12 時，蘇軍坦克朝卡拉奇開來、在西面的草原上出現，他才離開。

**說明**

> 戈盧賓斯基是前進指揮所，下奇爾斯卡亞是冬季司令部，不是整個司令部「撤往」某處。官方戰史寫的是 22 日上午保盧斯自己飛進包圍圈，見下一個事件。另一本官方戰史寫了同樣的命令與撤離，戈盧賓斯基拼作 Golubinskaya，時間寫作「將近正午」。座標是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                 | 依據（檔案:行號）                                                                                              | 原文片段                                                                                                                                                                                                                                                                                                                                                                     | 判定                                                                                                 |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 21 日，希特勒在貝格霍夫度假的地方，命令第 6 集團軍「不管暫時被包圍的危險」，原地不動。                                         | `hyperwar-ziemke/decision-22.txt:196`                                                                          | `On the 21st, from the Berghof where he had been vacationing, Hitler ordered Sixth Army to stand where it was "regardless of the danger of a temporary encirclement."`                                                                                                                                                                                                       | 相符                                                                                                 |
| 摘要 2 | 命令送到保盧斯手上時，他在奇爾河後方、正在形成的包圍圈之外的下奇爾斯卡亞，第 6 集團軍的冬季司令部就蓋在那裡。                        | `hyperwar-ziemke/decision-22.txt:199`                                                                          | `Hitler's order reached Paulus at Nizhne Chirskaya behind the Chir River and outside the developing encirclement, where Sixth Army's winter headquarters had been built.`                                                                                                                                                                                                    | 相符                                                                                                 |
| 摘要 3 | 他在戈盧賓斯基（頓河畔、卡拉奇以北十英里）的前進指揮所一直待到 21 日將近 12 時，蘇軍坦克朝卡拉奇開來、在西面的草原上出現，他才離開。 | `hyperwar-ziemke/decision-22.txt:199`                                                                          | `He had stayed in his forward command post at Golubinskiy, on the Don ten miles north of Kalach, until nearly 1200 on the 21st, when Soviet tanks heading toward Kalach came into sight on the steppe to the west.`                                                                                                                                                          | 相符                                                                                                 |
| 說明 1 | 戈盧賓斯基是前進指揮所，下奇爾斯卡亞是冬季司令部，不是整個司令部「撤往」某處。                                                       | `hyperwar-ziemke/decision-22.txt:199`<br>`hyperwar-ziemke/decision-22.txt:199`                                 | `He had stayed in his forward command post at Golubinskiy, on the Don ten miles north of Kalach`<br>`where Sixth Army's winter headquarters had been built`                                                                                                                                                                                                                  | 相符：原文只寫保盧斯本人離開前進指揮所、到了冬季司令部所在地；「不是整個司令部撤往」是對資料的說明。 |
| 說明 2 | 官方戰史寫的是 22 日上午保盧斯自己飛進包圍圈，見下一個事件。                                                                         | `hyperwar-ziemke/decision-22.txt:207`                                                                          | `That morning, Paulus flew into the pocket.`                                                                                                                                                                                                                                                                                                                                 | 相符：「That morning」接在 22 日拂曉奇襲卡拉奇橋那句之後。                                           |
| 說明 3 | 另一本官方戰史寫了同樣的命令與撤離，戈盧賓斯基拼作 Golubinskaya，時間寫作「將近正午」。                                              | `hyperwar-ziemke/defeat-3.txt:261`<br>`hyperwar-ziemke/defeat-3.txt:261`<br>`hyperwar-ziemke/defeat-3.txt:258` | `The order reached Paulus at Nizhne Chirskaya behind the Chir River and outside the developing encirclement`<br>`He had stayed at his forward command post at Golubinskaya, on the bank of the Don ten miles north of Kalach, until nearly noon`<br>`On 21 November Hitler ordered Sixth Army to stand where it was "regardless of the danger of a temporary encirclement."` | 相符                                                                                                 |
| 說明 4 | 座標是約略位置。                                                                                                                     | —                                                                                                              | —                                                                                                                                                                                                                                                                                                                                                                            | 說明，不是引文                                                                                       |

### 30. kalach-bridge（11/22）

**標題**

> 蘇軍奪取卡拉奇的頓河橋，保盧斯飛進古姆拉克

**摘要**

> 11 月 22 日拂曉前，蘇軍坦克第 26 軍的一個營奇襲奪取卡拉奇的頓河橋，並在橋邊結成刺蝟陣。同一天早晨，保盧斯飛進包圍圈；他從古姆拉克機場用無線電告訴希特勒，蘇軍已佔卡拉奇、第 6 集團軍被包圍。官方戰史指出，嚴格說來這份報告不太正確：卡拉奇的德軍撐到了次日，包圍圈南面的一臂也還沒合攏。

**說明**

> 兩本官方戰史都明寫 22 日。古姆拉克的座標取古姆拉克車站，機場舊址沒有另查到，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                         | 依據（檔案:行號）                                                              | 原文片段                                                                                                                                                                                                                                                         | 判定           |
| ------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 摘要 1 | 11 月 22 日拂曉前，蘇軍坦克第 26 軍的一個營奇襲奪取卡拉奇的頓河橋，並在橋邊結成刺蝟陣。      | `hyperwar-ziemke/decision-22.txt:205`                                          | `In a daring raid before dawn on the morning of the 22d, a battalion from XXVI Tank Corps captured the Don Bridge at Kalach and formed a hedgehog around it.`                                                                                                    | 相符           |
| 摘要 2 | 同一天早晨，保盧斯飛進包圍圈；                                                               | `hyperwar-ziemke/decision-22.txt:207`                                          | `That morning, Paulus flew into the pocket.`                                                                                                                                                                                                                     | 相符           |
| 摘要 3 | 他從古姆拉克機場用無線電告訴希特勒，蘇軍已佔卡拉奇、第 6 集團軍被包圍。                      | `hyperwar-ziemke/decision-22.txt:207`                                          | `From the Gumrak airfield, he informed Hitler by radio that the Russians had taken Kalach and that Sixth Army had been encircled.`                                                                                                                               | 相符           |
| 摘要 4 | 官方戰史指出，嚴格說來這份報告不太正確：卡拉奇的德軍撐到了次日，包圍圈南面的一臂也還沒合攏。 | `hyperwar-ziemke/decision-22.txt:208`<br>`hyperwar-ziemke/decision-22.txt:208` | `The Germans in Kalach held out until the next day, and the southern arm of the encirclement was not completed.`<br>`In the strict sense, Paulus' report was not quite correct.`                                                                                 | 相符           |
| 說明 1 | 兩本官方戰史都明寫 22 日。                                                                   | `hyperwar-ziemke/decision-22.txt:205`<br>`hyperwar-ziemke/defeat-3.txt:261`    | `In a daring raid before dawn on the morning of the 22d, a battalion from XXVI Tank Corps captured the Don Bridge at Kalach`<br>`In a daring raid before dawn on the morning of 22 November, a battalion from XXVI Tank Corps captured the Don bridge at Kalach` | 相符           |
| 說明 2 | 古姆拉克的座標取古姆拉克車站，機場舊址沒有另查到，是約略位置。                               | —                                                                              | —                                                                                                                                                                                                                                                                | 說明，不是引文 |

### 31. hold-or-break-out（11/22–11/24）

**標題**

> 突圍或固守：希特勒 24 日決定守住包圍圈

**摘要**

> 11 月 22 日，保盧斯電告：若南面建不起防線，唯一的辦法是放棄史達林格勒、把集團軍集中起來向西南朝第 4 裝甲集團軍突圍，並要求授予自由裁量權。23 日深夜，他發出第二次呼籲，附上他的五位軍長都同意他判斷的說法，魏克斯另發電報支持。24 日一早，希特勒已做出決定，沒有等曼斯坦的意見：命令保盧斯把西北與西南面防線稍向內收，然後守住包圍圈，並承諾空運補給；戈林保證空軍每天能運 600 噸。

**說明**

> 賽德利茨認為突圍不可避免，約在 23 日夜到 24 日凌晨開始把第 51 軍幾個師往後撤；24 日早上希特勒禁止這類行動，並把整個北面防線交給他負責。蔡茨勒對戈林的承諾強烈表示懷疑，希特勒沒有採納。包圍圈東北角沒有具名地點，座標只標史達林格勒市中心，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                       | 依據（檔案:行號）                                                                                                    | 原文片段                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 判定                                                                                                                                      |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 22 日，保盧斯電告：若南面建不起防線，唯一的辦法是放棄史達林格勒、把集團軍集中起來向西南朝第 4 裝甲集團軍突圍，並要求授予自由裁量權。 | `hyperwar-ziemke/defeat-3.txt:265`<br>`hyperwar-ziemke/decision-22.txt:210`<br>`hyperwar-ziemke/decision-22.txt:210` | `In the message to Hitler on 22 November, Paulus also stated that he did not have any kind of a front on the south rim of the pocket`<br>`If a front could not be built on the south, the only solution, as he saw it, was to evacuate Stalingrad, to give up the north front, pull the army together, and to break out to the southwest toward Fourth Panzer Army.`<br>`He requested discretionary authority to give such orders if they became necessary.` | 相符                                                                                                                                      |
| 摘要 2 | 23 日深夜，他發出第二次呼籲，附上他的五位軍長都同意他判斷的說法，魏克斯另發電報支持。                                                      | `hyperwar-ziemke/defeat-3.txt:271`<br>`hyperwar-ziemke/decision-22.txt:213`<br>`hyperwar-ziemke/decision-22.txt:214` | `Paulus that night radioed a second appeal to the OKH in which he stated`<br>`He again asked for freedom of decision, buttressing his request with the statement that his five corps commanders concurred in his estimate.`<br>`In a separate message, Weichs seconded Paulus' request.`                                                                                                                                                                     | 相符：原文為 "that night"（接在 23 日之後），中文「深夜」是譯法。                                                                         |
| 摘要 3 | 24 日一早，希特勒已做出決定，沒有等曼斯坦的意見：命令保盧斯把西北與西南面防線稍向內收，然後守住包圍圈，並承諾空運補給；                    | `hyperwar-ziemke/decision-22.txt:230`<br>`hyperwar-ziemke/decision-22.txt:230`                                       | `decision on Sixth Army early on the 24th, without waiting for Manstein's opinion.`<br>`He instructed Paulus to draw his northwest and southwest fronts inward slightly and then to hold the pocket, and he promised to supply Sixth Army by air.`                                                                                                                                                                                                           | 相符                                                                                                                                      |
| 摘要 4 | 戈林保證空軍每天能運 600 噸。                                                                                                              | `hyperwar-ziemke/decision-22.txt:230`                                                                                | `that the air force would be able to fly 600 tons of supplies per day into the pocket`                                                                                                                                                                                                                                                                                                                                                                       | 相符                                                                                                                                      |
| 說明 1 | 賽德利茨認為突圍不可避免，約在 23 日夜到 24 日凌晨開始把第 51 軍幾個師往後撤；                                                             | `hyperwar-ziemke/decision-22.txt:216`                                                                                | `During the night, Seydlitz, having concluded that a breakout was inevitable and that Hitler would have to be presented a fait accompli, began pulling back several LI Corps divisions on the northeastern tip of the pocket.`                                                                                                                                                                                                                               | 寫得比原文多：原文只寫 "During the night"，接在 23 日段落之後；「約 23 日夜到 24 日凌晨」是由上下文推出的時間，原文沒有寫具體日期與凌晨。 |
| 說明 2 | 24 日早上希特勒禁止這類行動，並把整個北面防線交給他負責。                                                                                  | `hyperwar-ziemke/defeat-3.txt:505`<br>`hyperwar-ziemke/decision-22.txt:222`                                          | `On 24 November Hitler demanded a report on the LI Corps' withdrawal and forbade any further measures contrary to Operations Order 1.`<br>`command of the entire north front, making him personally responsible for holding that side of the pocket.`                                                                                                                                                                                                        | 相符                                                                                                                                      |
| 說明 3 | 蔡茨勒對戈林的承諾強烈表示懷疑，希特勒沒有採納。                                                                                           | `hyperwar-ziemke/decision-22.txt:230`<br>`hyperwar-ziemke/defeat-3.txt:278`                                          | `accepted over Zeitzler's strenuously expressed doubts--that the air force would be able to fly 600 tons of supplies per day into the pocket`<br>`Over Zeitzler's strenuously expressed doubts, Goering had assured him that the Air Force would be able to transport 600 tons of supplies per day into the pocket.`                                                                                                                                         | 相符                                                                                                                                      |
| 說明 4 | 包圍圈東北角沒有具名地點，座標只標史達林格勒市中心，是約略位置。                                                                           | —                                                                                                                    | —                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 說明，不是引文                                                                                                                            |

### 32. encirclement（11/23）

**標題**

> 蘇軍在蘇維埃茨基會師，包圍圈合攏

**摘要**

> 11 月 23 日晚，在互換綠色識別信號彈之後，渡過頓河、又前進十英里的蘇軍坦克第 4 軍，在蘇維埃茨基（Sovetskiy）與機械化第 4 軍會師，包圍圈合攏。合攏當時被圍的人數，兩本官方戰史都沒寫；第 6 集團軍 12 月 18 日報告的口糧人數是 246,000，其中含 13,000 名羅馬尼亞人、19,300 名俄國輔助人員與 6,000 名傷兵。

**說明**

> 在蘇維埃茨基會師的對象，兩本官方戰史寫法不同：《Moscow to Stalingrad》寫機械化第 4 軍，《Stalingrad to Berlin》寫「第 4 騎兵軍」（IV Cavalry Corps）；這裡採前一本，但需要另一個來源確認，不是定論。同書的註腳另引蘇聯戰史的 250,000，附在 1943 年 1 月初頓河方面軍兵力那一句，不是合攏當時的人數。座標取今日皮亞蒂莫爾斯克一帶，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                   | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 原文片段                                                                                                                                                                                                          | 判定                                                                                                                                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 23 日晚，在互換綠色識別信號彈之後，渡過頓河、又前進十英里的蘇軍坦克第 4 軍，在蘇維埃茨基（Sovetskiy）與機械化第 4 軍會師，包圍圈合攏。           | `hyperwar-ziemke/decision-22.txt:208`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `It was late on the 23d, that, after an exchange of green recognition flares, IV Tanks Corps, which had crossed the Don and covered another ten miles, met IV Mechanized Corps at Sovetskiy and closed the ring.` | 相符：原文只寫 the 23d，月份由上下文推得（第 208 行）；「晚」對應 late on the 23d。                                                                                                                                         |
| 摘要 2 | 合攏當時被圍的人數，兩本官方戰史都沒寫；                                                                                                               | 全文搜尋「men in the pocket」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「troops trapped」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「trapped in the pocket」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「encircled in the pocket」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「330,000」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：1 筆<br>全文搜尋「250,000」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：2 筆 | —                                                                                                                                                                                                                 | 相符：全文搜尋無「合攏當時被圍人數」的數字；250,000 兩處命中是 decision-23:482 的註腳（1 月初蘇方戰史引用的第 6 集團軍兵力）與 defeat-2:368 的無關註腳，不是合攏當時。                                                      |
| 摘要 3 | 第 6 集團軍 12 月 18 日報告的口糧人數是 246,000，其中含 13,000 名羅馬尼亞人、19,300 名俄國輔助人員與 6,000 名傷兵。                                    | `hyperwar-ziemke/decision-23.txt:151`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `On 18 December, the army reported a ration strength of 246,000, including 13,000 Rumanians, 19,300 Russian auxiliaries, and 6,000 wounded`                                                                       | 相符                                                                                                                                                                                                                        |
| 說明 1 | 在蘇維埃茨基會師的對象，兩本官方戰史寫法不同：《Moscow to Stalingrad》寫機械化第 4 軍，《Stalingrad to Berlin》寫「第 4 騎兵軍」（IV Cavalry Corps）； | `hyperwar-ziemke/decision-22.txt:208`<br>`hyperwar-ziemke/defeat-3.txt:263`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `IV Tanks Corps, which had crossed the Don and covered another ten miles, met IV Mechanized Corps at Sovetskiy`<br>`met IV Cavalry Corps at Sovetskiy, and closed the ring.`                                      | 相符                                                                                                                                                                                                                        |
| 說明 2 | 這裡採前一本，但需要另一個來源確認，不是定論。                                                                                                         | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                 | 說明，不是引文                                                                                                                                                                                                              |
| 說明 3 | 同書的註腳另引蘇聯戰史的 250,000，附在 1943 年 1 月初頓河方面軍兵力那一句，不是合攏當時的人數。                                                        | `hyperwar-ziemke/decision-23.txt:248`<br>`hyperwar-ziemke/decision-23.txt:482`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `Don Front controlled the entire perimeter of the pocket with seven armies, 281,000 troops.65`<br>`IVMV, vol. VI, p. 76 gives the Don Front strength as 212,000 and Sixth Army's as 250,000.`                     | 寫得比原文多：註腳 65 確實在這一句（1 月 1 日之後頓河方面軍兵力）上，也記了 250,000，位置與句子相符；但原文只寫縮寫 IVMV，沒有說它是「蘇聯戰史」，這是依縮寫判斷。「不是合攏當時的人數」是由所附正文（1 月 1 日之後）推出。 |
| 說明 4 | 座標取今日皮亞蒂莫爾斯克一帶，是約略位置。                                                                                                             | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                 | 說明，不是引文                                                                                                                                                                                                              |

### 33. army-group-don（11/27）

**標題**

> 頓河集團軍群正式啟動，曼斯坦評估突圍

**摘要**

> 11 月 20 日，希特勒下令成立頓河集團軍群，編成含第 6 集團軍、羅馬尼亞第 3 集團軍、第 4 裝甲集團軍與羅馬尼亞第 4 集團軍，由曼斯坦元帥指揮。集團軍群 11 月 27 日正式啟動，之後曼斯坦得知，他同樣不會得到下令突圍的權限。曼斯坦在 24 日的估計是：突圍是最安全的路，固守極為危險，但他「目前」不贊成立即突圍；他相信只要承諾的增援到位，12 月初就可以展開解圍。

**說明**

> 來源是 20 日下令成立、27 日正式啟動，所以事件日期用 27 日，不寫成 27 日成立；另一本官方戰史也寫他 27 日接任、20 日成立。集團軍群的司令部所在地來源沒寫，所以不標地圖位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                      | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 原文片段                                                                                                                                                                                                                                                                                                                                      | 判定                                                                                                       |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 11 月 20 日，希特勒下令成立頓河集團軍群，編成含第 6 集團軍、羅馬尼亞第 3 集團軍、第 4 裝甲集團軍與羅馬尼亞第 4 集團軍，由曼斯坦元帥指揮。 | `hyperwar-ziemke/decision-22.txt:191`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `On 20 November, Hitler created a new army group, Army Group Don, which would be composed of Sixth Army, Rumanian Third Army, Fourth Panzer Army, and Rumanian Fourth Army, and he gave Field Marshal Manstein the command.`                                                                                                                  | 相符                                                                                                       |
| 摘要 2 | 集團軍群 11 月 27 日正式啟動，之後曼斯坦得知，他同樣不會得到下令突圍的權限。                                                              | `hyperwar-ziemke/decision-22.txt:236`<br>`hyperwar-ziemke/decision-22.txt:236`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `After Army Group Don was formally activated on the next day, the 27th, Manstein learned more.`<br>`he, too, would not be given the authority to order a breakout`                                                                                                                                                                            | 相符：原文只寫 the 27th，月份由上下文推得（第 236 行）；「next day」是接在 26 日之後。                     |
| 摘要 3 | 曼斯坦在 24 日的估計是：突圍是最安全的路，固守極為危險，但他「目前」不贊成立即突圍；                                                      | `hyperwar-ziemke/decision-22.txt:224`<br>`hyperwar-ziemke/decision-22.txt:240`<br>`hyperwar-ziemke/decision-22.txt:224`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `He agreed that a breakout was the safest course and that to hold out would be extremely dangerous, but he said he could not concur "at present" with Army Group B's stand in favor of a breakout.`<br>`the 24 November estimate. Later, Richthofen,`<br>`Manstein sent the OKH a less pessimistic estimate than those of Paulus and Weichs.` | 相符                                                                                                       |
| 摘要 4 | 他相信只要承諾的增援到位，12 月初就可以展開解圍。                                                                                         | `hyperwar-ziemke/decision-22.txt:224`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `He said he believed a relief operation could start in early December if the promised reinforcements were supplied.`                                                                                                                                                                                                                          | 相符                                                                                                       |
| 說明 1 | 來源是 20 日下令成立、27 日正式啟動，所以事件日期用 27 日，不寫成 27 日成立；                                                             | `hyperwar-ziemke/decision-22.txt:191`<br>`hyperwar-ziemke/decision-22.txt:236`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `On 20 November, Hitler created a new army group, Army Group Don`<br>`After Army Group Don was formally activated on the next day, the 27th`                                                                                                                                                                                                  | 相符：「事件日期用 27 日」是資料取捨；來源兩個日期都在。                                                   |
| 說明 2 | 另一本官方戰史也寫他 27 日接任、20 日成立。                                                                                               | `hyperwar-ziemke/defeat-3.txt:238`<br>`hyperwar-ziemke/defeat-3.txt:290`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `On 20 November Hitler created a new army group, Army Group Don,`<br>`Manstein, who assumed command of Army Group Don on 27 November, knew Hitler's plans and did not reply.`                                                                                                                                                                 | 相符                                                                                                       |
| 說明 3 | 集團軍群的司令部所在地來源沒寫，所以不標地圖位置。                                                                                        | 全文搜尋「Army Group Don headquarters」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「headquarters of Army Group Don」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：0 筆<br>全文搜尋「Novocherkassk」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`：3 筆 | —                                                                                                                                                                                                                                                                                                                                             | 相符：全文搜尋無集團軍群司令部所在地的寫法；Novocherkassk 兩處命中都是空運基地（機場）轉移，與司令部無關。 |

### 34. airlift（12/1–12/23）

**標題**

> 12 月 1 日到 23 日的空運：平均每天約 90 噸

**摘要**

> 兩本美國陸軍官方戰史都寫，12 月 1 日到 23 日空運進包圍圈的補給平均每天 90 噸，只有 12 月 7 日這一天達到 300 噸。戈林保證空軍每天能運 600 噸進包圍圈，官方戰史把這個保證寫在希特勒 11 月 24 日決定固守那一段；12 月 10 日前後，第 6 集團軍自己報告平均每天只運到 70 噸；12 月 23 日，保盧斯需要每天 550 噸，里希特霍芬認為最多只送得到 200 噸。第 6 集團軍的空運基地在包圍圈外的塔欽斯卡亞與莫羅佐夫斯克，這兩處上空放晴時，史達林格勒包圍圈內有時大霧；包圍圈內的皮托姆尼克機場，是集團軍兩個機場中較好的一個。

**說明**

> 300 噸的意義兩本官方戰史不同：《Moscow to Stalingrad》說那是集團軍每日的最低需求，《Stalingrad to Berlin》說那是承諾的日噸數、約為每日需求的一半。70 噸與 90 噸口徑不同：前者是第 6 集團軍的自報平均，官方戰史寫在曼斯坦 12 月 10 日決定發動解圍那一段，沒有另寫日期；後者是 12 月 1 日到 23 日的平均。座標取機場與城鎮今日位置，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                               | 依據（檔案:行號）                                                                                                       | 原文片段                                                                                                                                                                                                                                                                                               | 判定                                                                                                                                              |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 兩本美國陸軍官方戰史都寫，12 月 1 日到 23 日空運進包圍圈的補給平均每天 90 噸，只有 12 月 7 日這一天達到 300 噸。                                   | `hyperwar-ziemke/decision-23.txt:256`<br>`hyperwar-ziemke/defeat-4.txt:138`                                             | `supplies airlifted in had averaged 90 tons a day and on only one day, 7 December, did they reach the army's daily minimum requirement of 300 tons.`<br>`Between 1 and 23 December the amounts airlifted into the pocket had averaged 90 tons a day.`                                                  | 相符                                                                                                                                              |
| 摘要 2 | 戈林保證空軍每天能運 600 噸進包圍圈，官方戰史把這個保證寫在希特勒 11 月 24 日決定固守那一段；                                                      | `hyperwar-ziemke/decision-22.txt:230`<br>`hyperwar-ziemke/decision-22.txt:230`<br>`hyperwar-ziemke/decision-22.txt:230` | `decision on Sixth Army early on the 24th, without waiting for Manstein's opinion.`<br>`an assurance from Reichsmarschall Goering, commander in chief, air force`<br>`the air force would be able to fly 600 tons of supplies per day into the pocket`                                                 | 相符：原文把戈林的保證寫在希特勒 24 日一早的決定那一段；月份由上下文推得（第 230 行）。                                                           |
| 摘要 3 | 12 月 10 日前後，第 6 集團軍自己報告平均每天只運到 70 噸；                                                                                         | `hyperwar-ziemke/decision-23.txt:35`<br>`hyperwar-ziemke/defeat-3.txt:330`                                              | `Sixth Army reported that an average of only seventy tons of supplies a day were being flown in`<br>`Sixth Army reported that an average of only 70 tons of supplies per day had been flown in`                                                                                                        | 寫得比原文多：70 噸與第 6 集團軍自報相符；但原文沒有寫日期，只是接在「曼斯坦 10 日決定繼續進行」之後，「12 月 10 日前後」是由前後文推出。         |
| 摘要 4 | 12 月 23 日，保盧斯需要每天 550 噸，里希特霍芬認為最多只送得到 200 噸。                                                                            | `hyperwar-ziemke/defeat-4.txt:36`<br>`hyperwar-ziemke/defeat-4.txt:40`                                                  | `On 23 December Manstein informed Hitler that the breakthrough on the army group left flank`<br>`550 tons of supplies a day; but von Richthofen, commanding Fourth Air Force, believed 200 tons a day was the most that could be delivered.`                                                           | 相符：原文是曼斯坦 23 日向希特勒報告「集團軍需要每天 550 噸」，句子中的「保盧斯需要」指第 6 集團軍的需求。                                        |
| 摘要 5 | 第 6 集團軍的空運基地在包圍圈外的塔欽斯卡亞與莫羅佐夫斯克，這兩處上空放晴時，史達林格勒包圍圈內有時大霧；                                          | `hyperwar-ziemke/decision-23.txt:156`<br>`hyperwar-ziemke/decision-23.txt:174`                                          | `Consequently, when the skies over the air bases at Tatsinskaya and Morozovsk were clear, the Stalingrad pocket was sometimes buried in fog.`<br>`To hold the air-supply base for Sixth Army at Morozovsk and recapture the one at Tatsinskaya`                                                        | 相符                                                                                                                                              |
| 摘要 6 | 包圍圈內的皮托姆尼克機場，是集團軍兩個機場中較好的一個。                                                                                           | `hyperwar-ziemke/decision-23.txt:278`                                                                                   | `Early on the 16th, Sixth Army lost Pitomnik, the better of its two airfields in the pocket.`                                                                                                                                                                                                          | 相符                                                                                                                                              |
| 說明 1 | 300 噸的意義兩本官方戰史不同：《Moscow to Stalingrad》說那是集團軍每日的最低需求，《Stalingrad to Berlin》說那是承諾的日噸數、約為每日需求的一半。 | `hyperwar-ziemke/decision-23.txt:256`<br>`hyperwar-ziemke/defeat-4.txt:138`                                             | `supplies airlifted in had averaged 90 tons a day and on only one day, 7 December, did they reach the army's daily minimum requirement of 300 tons.`<br>`on only one day, 7 December, had the air supply reached 300 tons, the daily tonnage promised and about half the army's daily requirement.`    | 相符                                                                                                                                              |
| 說明 2 | 70 噸與 90 噸口徑不同：前者是第 6 集團軍的自報平均，官方戰史寫在曼斯坦 12 月 10 日決定發動解圍那一段，沒有另寫日期；                               | `hyperwar-ziemke/decision-23.txt:35`<br>`hyperwar-ziemke/decision-23.txt:35`<br>`hyperwar-ziemke/defeat-4.txt:138`      | `the next day, Manstein decided to go ahead, and he set the time for the morning of 12 December.`<br>`Sixth Army reported that an average of only seventy tons of supplies a day were being flown in`<br>`Between 1 and 23 December the amounts airlifted into the pocket had averaged 90 tons a day.` | 相符：「12 月 10 日」由同段 By 9 December 加 the next day 換算（decision-23.txt:35）；70 噸那一句沒有另寫日期，另一本（defeat-3.txt:330）也沒有。 |
| 說明 3 | 後者是 12 月 1 日到 23 日的平均。                                                                                                                  | `hyperwar-ziemke/defeat-4.txt:138`                                                                                      | `Between 1 and 23 December the amounts airlifted into the pocket had averaged 90 tons a day.`                                                                                                                                                                                                          | 相符                                                                                                                                              |
| 說明 4 | 座標取機場與城鎮今日位置，是約略位置。                                                                                                             | —                                                                                                                       | —                                                                                                                                                                                                                                                                                                      | 說明，不是引文                                                                                                                                    |

### 35. chir-front（12/3）

**標題**

> 蘇軍 12 月 3 日沿奇爾河再度進攻

**摘要**

> 11 月底，第 17 軍守著奇爾河北段，羅馬尼亞第 3 集團軍守著南面直到奇爾河與頓河匯流處；官方戰史說該集團軍名存實亡，防線由一支拼湊的德軍小部隊守著。12 月 3 日，蘇軍西南方面軍在羅馬尼亞第 3 集團軍的戰區再度沿奇爾河活動，迫使曼斯坦把第 48 裝甲軍的三個師投入那裡，等於讓該軍退出「冬季風暴」。

**說明**

> 12 月 3 日蘇軍進攻的主力是不是第 5 坦克集團軍，官方戰史沒寫。座標標的是奇爾河與頓河匯流處的下奇爾斯卡亞，取今址，1952 年水庫與此處的關係沒查，是約略位置。另一本官方戰史也寫 12 月 3 日蘇軍沿奇爾河活動。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                          | 依據（檔案:行號）                                                                                                                                                                                                                                                      | 原文片段                                                                                                                                                                                                                                        | 判定                                                                                                                                                                                                                                                               |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 摘要 1 | 11 月底，第 17 軍守著奇爾河北段，羅馬尼亞第 3 集團軍守著南面直到奇爾河與頓河匯流處；                                                          | `hyperwar-ziemke/decision-23.txt:10`<br>`hyperwar-ziemke/decision-23.txt:8`                                                                                                                                                                                            | `XVII Corps held the line of the Chir in the north, and Rumanian Third Army held the rest south to the confluence of the Chir and Don.`<br>`By 28 November, they had concentrated 94 divisions and brigades against Sixth Army`                 | 寫得比原文多：防線配置相符；但這句原文沒有自己的日期，「11 月底」是由前一句 "By 28 November" 的段落脈絡推出。                                                                                                                                                      |
| 摘要 2 | 官方戰史說該集團軍名存實亡，防線由一支拼湊的德軍小部隊守著。                                                                                  | `hyperwar-ziemke/decision-23.txt:10`                                                                                                                                                                                                                                   | `Rumanian Third Army existed in name only; German staff officers manned its headquarters; and a scratch force of small German units held its front.`                                                                                            | 相符                                                                                                                                                                                                                                                               |
| 摘要 3 | 12 月 3 日，蘇軍西南方面軍在羅馬尼亞第 3 集團軍的戰區再度沿奇爾河活動，迫使曼斯坦把第 48 裝甲軍的三個師投入那裡，等於讓該軍退出「冬季風暴」。 | `hyperwar-ziemke/decision-23.txt:33`                                                                                                                                                                                                                                   | `On 3 December, Southwest Front again became active along the Chir, in the Rumanian Third Army sector, forcing Manstein to commit the three divisions for XXXXVIII Panzer Corps there and, in effect, to drop the corps out of WINTERGEWITTER.` | 相符                                                                                                                                                                                                                                                               |
| 說明 1 | 12 月 3 日蘇軍進攻的主力是不是第 5 坦克集團軍，官方戰史沒寫。                                                                                 | 全文搜尋「Fifth Tank」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`：20 筆<br>全文搜尋「3 December」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`：11 筆 | —                                                                                                                                                                                                                                               | 相符：「Fifth Tank」命中的段落是 12 月 12 日（decision-23:49、defeat-3:344）與 12 月底計畫等，沒有任何一處把 12 月 3 日的進攻歸於第 5 坦克集團軍；12 月 3 日兩處只寫 Southwest Front。defeat-4:29 提到 12 月第 5 坦克／第 5 突擊集團軍在下奇爾河的攻勢，但無日期。 |
| 說明 2 | 座標標的是奇爾河與頓河匯流處的下奇爾斯卡亞，取今址，1952 年水庫與此處的關係沒查，是約略位置。                                                 | —                                                                                                                                                                                                                                                                      | —                                                                                                                                                                                                                                               | 說明，不是引文                                                                                                                                                                                                                                                     |
| 說明 3 | 另一本官方戰史也寫 12 月 3 日蘇軍沿奇爾河活動。                                                                                               | `hyperwar-ziemke/defeat-3.txt:327`                                                                                                                                                                                                                                     | `On 3 December the Russians also became active along the Chir in the Rumanian Third Army sector`                                                                                                                                                | 相符                                                                                                                                                                                                                                                               |

### 36. winter-storm（12/12）

**標題**

> 「冬季風暴」解圍行動從科捷利尼科沃開始

**摘要**

> 12 月 1 日，頓河集團軍群開始準備解圍，代號 WINTERGEWITTER（「冬季風暴」）；主攻交給第 4 裝甲集團軍的第 57 裝甲軍，配兩個正在路上的新裝甲師（第 6、第 23 裝甲師），從科捷利尼科沃附近向東北打向史達林格勒。到 12 月 9 日，這個行動已縮減為只有兩個師的行動；曼斯坦 10 日決定繼續進行，把出擊時間訂在 12 日早晨。12 日早晨，第 57 裝甲軍準時出擊，進展不錯，但不算突出。

**說明**

> 兩本官方戰史的日期一致，另一本並推估雙方兵力大致相當。座標取今日科捷利尼科沃，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                            | 依據（檔案:行號）                                                                                                | 原文片段                                                                                                                                                                                                                       | 判定           |
| ------ | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| 摘要 1 | 12 月 1 日，頓河集團軍群開始準備解圍，代號 WINTERGEWITTER（「冬季風暴」）；                                                     | `hyperwar-ziemke/decision-23.txt:26`                                                                             | `On 1 December, Army Group Don began preparing the relief, under the code name WINTERGEWITTER ("winter storm").`                                                                                                               | 相符           |
| 摘要 2 | 主攻交給第 4 裝甲集團軍的第 57 裝甲軍，配兩個正在路上的新裝甲師（第 6、第 23 裝甲師），從科捷利尼科沃附近向東北打向史達林格勒。 | `hyperwar-ziemke/decision-23.txt:26`                                                                             | `The main effort went to Fourth Panzer Army's LVII Panzer Corps, which, with two fresh panzer divisions (6th and 23d) then on the way, would push northeastward from the vicinity of Kotelnikovo toward Stalingrad.`           | 相符           |
| 摘要 3 | 到 12 月 9 日，這個行動已縮減為只有兩個師的行動；                                                                               | `hyperwar-ziemke/decision-23.txt:35`                                                                             | `By 9 December, WINTERGEWITTER had dwindled to a two-division operation.`                                                                                                                                                      | 相符           |
| 摘要 4 | 曼斯坦 10 日決定繼續進行，把出擊時間訂在 12 日早晨。                                                                            | `hyperwar-ziemke/decision-23.txt:35`                                                                             | `Nevertheless, the next day, Manstein decided to go ahead, and he set the time for the morning of 12 December.`                                                                                                                | 相符           |
| 摘要 5 | 12 日早晨，第 57 裝甲軍準時出擊，進展不錯，但不算突出。                                                                         | `hyperwar-ziemke/defeat-3.txt:342`                                                                               | `Jumping off on time on the morning of 12 December--the German forces being probably about equal to those opposing them--LVII Panzer Corps made good, though not spectacular, progress.`                                       | 相符           |
| 說明 1 | 兩本官方戰史的日期一致，另一本並推估雙方兵力大致相當。                                                                          | `hyperwar-ziemke/decision-23.txt:35`<br>`hyperwar-ziemke/defeat-3.txt:329`<br>`hyperwar-ziemke/defeat-3.txt:342` | `By 9 December, WINTERGEWITTER had dwindled to a two-division operation.`<br>`By 9 December WINTERGEWITTER had dwindled to a two-division operation.`<br>`the German forces being probably about equal to those opposing them` | 相符           |
| 說明 2 | 座標取今日科捷利尼科沃，是約略位置。                                                                                            | —                                                                                                                | —                                                                                                                                                                                                                              | 說明，不是引文 |

### 37. little-saturn（12/16）

**標題**

> 「小土星」行動開始，蘇軍突破義大利第 8 集團軍

**摘要**

> 12 月 16 日，蘇軍第 6 集團軍（卡里托諾夫）與近衛第 1 集團軍（庫茲涅佐夫）在新卡利特瓦以東，突破了頓河上義大利第 8 集團軍的防線；次日，近衛第 3 集團軍加入。這次行動原是「土星」（SATURN）計畫，史達林與蘇軍最高統帥部 12 月 2 日批准，後來縮減為「小土星」（Malyy Saturn）。

**說明**

> 另一本官方戰史也寫蘇軍第 6 集團軍突破了新卡利特瓦以東的義大利防線。義大利 Celere 與 Sforzesca 兩個師崩潰的日期兩本官方戰史不同（20 日與「10 日」），沒有第三個來源核對，所以不寫日期。座標是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                             | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 原文片段                                                                                                                                                                                                | 判定                                                                                                                                   |
| ------ | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 12 月 16 日，蘇軍第 6 集團軍（卡里托諾夫）與近衛第 1 集團軍（庫茲涅佐夫）在新卡利特瓦以東，突破了頓河上義大利第 8 集團軍的防線； | `hyperwar-ziemke/decision-23.txt:120`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `On 16 December, Sixth Army, under General Leytenant F. M. Kharitonov, and First Guards Army, under General Kuznetsov, broke into the Italian Eighth Army's line on the Don east of Novaya Kalitva`     | 相符：將領 Kharitonov 譯為「卡里托諾夫」。                                                                                             |
| 摘要 2 | 次日，近衛第 3 集團軍加入。                                                                                                      | `hyperwar-ziemke/decision-23.txt:120`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `The next day, Third Guards Army, under General Leytenant D. D. Lelyushenko, joined them`                                                                                                               | 相符                                                                                                                                   |
| 摘要 3 | 這次行動原是「土星」（SATURN）計畫，史達林與蘇軍最高統帥部 12 月 2 日批准，後來縮減為「小土星」（Malyy Saturn）。                | `hyperwar-ziemke/decision-23.txt:92`<br>`hyperwar-ziemke/decision-23.txt:106`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `On 2 December, Stalin and the Stavka approved the plan as Operation SATURN`<br>`In any event, SATURN became MALYY SATURN ("small SATURN")`                                                             | 相符                                                                                                                                   |
| 說明 1 | 另一本官方戰史也寫蘇軍第 6 集團軍突破了新卡利特瓦以東的義大利防線。                                                              | `hyperwar-ziemke/defeat-4.txt:31`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `Soviet Sixth Army broke through the Italian line east of Novaya Kalitva`                                                                                                                               | 相符                                                                                                                                   |
| 說明 2 | 義大利 Celere 與 Sforzesca 兩個師崩潰的日期兩本官方戰史不同（20 日與「10 日」），沒有第三個來源核對，所以不寫日期。              | `hyperwar-ziemke/decision-23.txt:121`<br>`hyperwar-ziemke/defeat-4.txt:31`<br>全文搜尋「Sforzesca」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`、`blau/pam20-261a.txt`：3 筆 | `on the 20th, the Celere and Sforzesca Divisions on the Italian Eighth Army right flank collapsed`<br>`On the 10th the Celere and Sforzesca Divisions on the Italian Eighth Army right flank collapsed` | 相符：兩書日期分別是 20 日與 10 日；全文搜尋 Sforzesca 只在這兩處與一處師名列舉（decision-17，無日期）出現，沒有第三個來源寫崩潰日期。 |
| 說明 3 | 座標是約略位置。                                                                                                                 | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | —                                                                                                                                                                                                       | 說明，不是引文：座標處理方式的說明。                                                                                                   |

### 38. myshkova（12/19–12/23）

**標題**

> 第 57 裝甲軍抵梅什科瓦河，曼斯坦要求突圍被拒

**摘要**

> 12 月 19 日，第 57 裝甲軍甩開膠著，衝到梅什科瓦河，離包圍圈 35 英里（約 56 公里）。曼斯坦同日向希特勒表示，他相信唯一的辦法是令第 6 集團軍突圍；他通知保盧斯準備「雷鳴」（DONNERSCHLAG）行動，也就是突圍，但要等命令才開始。希特勒受第 57 裝甲軍到達梅什科瓦河的鼓舞，拒絕批准「雷鳴」。12 月 21 日，第 6 集團軍參謀長施密特回答說，集團軍可以在 24 日開始，但如果頭幾次損失很大，之後撐不了多久。12 月 23 日，保盧斯估計突圍至少需要六天準備、30 萬加侖油與 500 噸口糧，曼斯坦回答：「這個授權我今天不能給。」

**說明**

> 官方戰史的評斷是，曼斯坦與保盧斯都迴避了「雷鳴」的責任，兩人沒有希特勒的批准都不能合法下令。燃料有兩個數字，是不同的人在不同的日子說的：希特勒 19 日聽說的是只夠走 18 英里（兩本官方戰史都這樣寫），施密特 21 日說的是 12 英里（只有《Stalingrad to Berlin》寫），摘要裡沒有寫。梅什科瓦河有多段，座標取最靠東北、離包圍圈最近的一段，與 35 英里同量級，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                                                 | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 原文片段                                                                                                                                                                                                                                                                                                   | 判定                                                                                                |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 摘要 1 | 12 月 19 日，第 57 裝甲軍甩開膠著，衝到梅什科瓦河，離包圍圈 35 英里（約 56 公里）。                                                                                                  | `hyperwar-ziemke/decision-23.txt:61`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `On the 19th, LVII Panzer Corps shook itself loose and drove to the Mishkova, thirty-five miles from the pocket.`                                                                                                                                                                                          | 相符：「約 56 公里」是 35 英里的換算，原文只有英里。                                                |
| 摘要 2 | 曼斯坦同日向希特勒表示，他相信唯一的辦法是令第 6 集團軍突圍；                                                                                                                        | `hyperwar-ziemke/decision-23.txt:61`<br>`hyperwar-ziemke/decision-23.txt:61`<br>`hyperwar-ziemke/decision-23.txt:61`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `On the 19th, LVII Panzer Corps shook itself loose and drove to the Mishkova`<br>`Manstein, however, told Hitler that LVII Panzer Corps`<br>`he believed the only answer was to order Sixth Army to break out`                                                                                             | 相符：原文只寫 the 19th，月份由上下文推得（第 61 行）。                                             |
| 摘要 3 | 他通知保盧斯準備「雷鳴」（DONNERSCHLAG）行動，也就是突圍，但要等命令才開始。                                                                                                         | `hyperwar-ziemke/decision-23.txt:63`<br>`hyperwar-ziemke/decision-23.txt:63`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `To Paulus, Manstein sent notice to get ready for Operation DONNERSCHLAG ("thunderbolt"), which would be the breakout.`<br>`Paulus was to get ready but was not to start until ordered.`                                                                                                                   | 相符                                                                                                |
| 摘要 4 | 希特勒受第 57 裝甲軍到達梅什科瓦河的鼓舞，拒絕批准「雷鳴」。                                                                                                                         | `hyperwar-ziemke/decision-23.txt:65`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `Hitler, encouraged by LVII Panzer Corps' getting to the Mishkova, refused to approve DONNERSCHLAG.`                                                                                                                                                                                                       | 相符                                                                                                |
| 摘要 5 | 12 月 21 日，第 6 集團軍參謀長施密特回答說，集團軍可以在 24 日開始，但如果頭幾次損失很大，之後撐不了多久。                                                                           | `hyperwar-ziemke/decision-23.txt:71`<br>`hyperwar-ziemke/decision-23.txt:71`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `On the 21st, after LVII Panzer Corps had failed to get beyond the Mishkova in two more days of fighting`<br>`Schmidt replied that the army could start on 24 December, but he did not believe it could continue to hold the pocket for any length of time thereafter if the first losses were heavy.`     | 相符                                                                                                |
| 摘要 6 | 12 月 23 日，保盧斯估計突圍至少需要六天準備、30 萬加侖油與 500 噸口糧，曼斯坦回答：「這個授權我今天不能給。                                                                          | `hyperwar-ziemke/decision-23.txt:158`<br>`hyperwar-ziemke/decision-23.txt:164`<br>`hyperwar-ziemke/decision-23.txt:160`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `On the afternoon of 23 December, Manstein called for a conference via teletype with Paulus.`<br>`He added that he thought the army would need at least six days to get ready and 300,000 more gallons of motor fuel plus 500 tons of rations`<br>`Manstein replied, "That authority I cannot give today.` | 相符                                                                                                |
| 摘要 7 | 」                                                                                                                                                                                   | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | —                                                                                                                                                                                                                                                                                                          | 說明，不是引文：句子切分殘留的右引號，接上一句的引文，不是獨立的敘述。                              |
| 說明 1 | 官方戰史的評斷是，曼斯坦與保盧斯都迴避了「雷鳴」的責任，兩人沒有希特勒的批准都不能合法下令。                                                                                         | `hyperwar-ziemke/decision-23.txt:75`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `In effect WINTERGEWITTER had failed, and both Manstein and Paulus had sidestepped the responsibility for DONNERSCHLAG, which neither could legally order without Hitler's approval.`                                                                                                                      | 相符                                                                                                |
| 說明 2 | 燃料有兩個數字，是不同的人在不同的日子說的：希特勒 19 日聽說的是只夠走 18 英里（兩本官方戰史都這樣寫），施密特 21 日說的是 12 英里（只有《Stalingrad to Berlin》寫），摘要裡沒有寫。 | `hyperwar-ziemke/decision-23.txt:69`<br>`hyperwar-ziemke/defeat-3.txt:359`<br>`hyperwar-ziemke/defeat-3.txt:361`<br>全文搜尋「twelve miles」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`：0 筆<br>全文搜尋「12 miles」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`：0 筆 | `that the army had only enough fuel to go eighteen miles`<br>`Hitler had heard that the army's vehicles had fuel for no more than eighteen miles.`<br>`declared that the army's fuel on hand was only enough for twelve miles`                                                                             | 相符：12 英里只出現在《Stalingrad to Berlin》（defeat-3），《Moscow to Stalingrad》全文搜尋無命中。 |
| 說明 3 | 梅什科瓦河有多段，座標取最靠東北、離包圍圈最近的一段，與 35 英里同量級，是約略位置。                                                                                                 | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | —                                                                                                                                                                                                                                                                                                          | 說明，不是引文：座標處理方式的說明。                                                                |

### 39. tatsinskaya（12/24）

**標題**

> 蘇軍前鋒打到塔欽斯卡亞，第 11 裝甲師被調走

**摘要**

> 12 月 24 日，近衛第 1 集團軍把一支前鋒推到塔欽斯卡亞，近衛第 3 集團軍進到莫羅佐夫斯克的砲程內。前一天，曼斯坦向希特勒說，他得從第 57 裝甲軍抽走至少一個、也許兩個師去掩護集團軍群的左翼。希特勒 24 日一早只授權把第 57 裝甲軍的「部分單位」轉到集團軍群左翼，保護莫羅佐夫斯克與塔欽斯卡亞兩座空運基地。為了守住第 6 集團軍在莫羅佐夫斯克的空運基地、並奪回塔欽斯卡亞的那一座，曼斯坦不得不從第 4 裝甲集團軍抽走第 11 裝甲師。

**說明**

> 官方戰史寫的是 24 日，不是 23 日；另一本寫成瓦圖京把前鋒推到塔欽斯卡亞。官方戰史只說曼斯坦要「奪回」塔欽斯卡亞的空運基地，被抽走的是第 11 裝甲師。座標取今日城鎮，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                   | 依據（檔案:行號）                                                              | 原文片段                                                                                                                                                                                                                                             | 判定                                                                    |
| ------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 摘要 1 | 12 月 24 日，近衛第 1 集團軍把一支前鋒推到塔欽斯卡亞，近衛第 3 集團軍進到莫羅佐夫斯克的砲程內。                        | `hyperwar-ziemke/decision-23.txt:173`                                          | `On 24 December, First Guards Army pushed a spearhead through to Tatsinskaya, and Third Guards Army came within artillery range of Morozovsk.`                                                                                                       | 相符                                                                    |
| 摘要 2 | 前一天，曼斯坦向希特勒說，他得從第 57 裝甲軍抽走至少一個、也許兩個師去掩護集團軍群的左翼。                             | `hyperwar-ziemke/decision-23.txt:138`                                          | `On the 23d, Manstein told Hitler that he would have to take at least one division, perhaps two, away for LVII Panzer Corps to cover Army Group Don's left flank.`                                                                                   | 相符                                                                    |
| 摘要 3 | 希特勒 24 日一早只授權把第 57 裝甲軍的「部分單位」轉到集團軍群左翼，保護莫羅佐夫斯克與塔欽斯卡亞兩座空運基地。         | `hyperwar-ziemke/decision-23.txt:140`<br>`hyperwar-ziemke/decision-23.txt:140` | `Hitler's decision, which was, in fact, no decision at all, came early the next morning.`<br>`He authorized Manstein to transfer "elements" of LVII Panzer Corps to the army group left flank to protect the air bases at Morozovsk and Tatsinskaya` | 相符                                                                    |
| 摘要 4 | 為了守住第 6 集團軍在莫羅佐夫斯克的空運基地、並奪回塔欽斯卡亞的那一座，曼斯坦不得不從第 4 裝甲集團軍抽走第 11 裝甲師。 | `hyperwar-ziemke/decision-23.txt:174`                                          | `To hold the air-supply base for Sixth Army at Morozovsk and recapture the one at Tatsinskaya, Manstein had to take the 11th Panzer Division from Fourth Panzer Army.`                                                                               | 相符                                                                    |
| 說明 1 | 官方戰史寫的是 24 日，不是 23 日；                                                                                     | `hyperwar-ziemke/decision-23.txt:173`                                          | `On 24 December, First Guards Army pushed a spearhead through to Tatsinskaya`                                                                                                                                                                        | 相符：原文日期為 24 日；23 日在原文中只出現在曼斯坦向希特勒報告那一句。 |
| 說明 2 | 另一本寫成瓦圖京把前鋒推到塔欽斯卡亞。                                                                                 | `hyperwar-ziemke/defeat-4.txt:74`                                              | `On 24 December Vatutin pushed a spearhead through to Tatsinskaya`                                                                                                                                                                                   | 相符                                                                    |
| 說明 3 | 官方戰史只說曼斯坦要「奪回」塔欽斯卡亞的空運基地，被抽走的是第 11 裝甲師。                                             | `hyperwar-ziemke/decision-23.txt:174`                                          | `To hold the air-supply base for Sixth Army at Morozovsk and recapture the one at Tatsinskaya, Manstein had to take the 11th Panzer Division`                                                                                                        | 相符                                                                    |
| 說明 4 | 座標取今日城鎮，是約略位置。                                                                                           | —                                                                              | —                                                                                                                                                                                                                                                    | 說明，不是引文：座標處理方式的說明。                                    |

### 40. kotelnikovo-retaken（12/24–12/29）

**標題**

> 近衛第 2 集團軍反擊，蘇軍收復科捷利尼科沃

**摘要**

> 12 月 24 日，馬利諾夫斯基的近衛第 2 集團軍把第 57 裝甲軍逼回阿克賽河。25 日，曼斯坦報告說，幾天內第 51 與近衛第 2 集團軍會試圖在阿克賽河上包圍第 4 裝甲集團軍，第 57 裝甲軍的兩個師湊不出 19 輛坦克。27 日，在第 57 裝甲軍東翼的羅馬尼亞第 7 軍崩潰，陷入混亂後退；28 日午後，霍特讓第 57 裝甲軍經科捷利尼科沃撤到薩爾河。29 日上午，近衛第 2 與第 51 集團軍佔領科捷利尼科沃，抹掉了「冬季風暴」的最後痕跡。

**說明**

> 另一本官方戰史說近衛第 2 集團軍是史達林格勒方面軍趕到梅什科瓦河的，並把撤退寫成「從」科捷利尼科沃撤到薩爾河；29 日收復依《Moscow to Stalingrad》。24 日的反擊只寫近衛第 2 集團軍，第 51 集團軍到 25 日與 29 日才出現。阿克賽河的座標取扎利夫斯基所在的聚落，只是河上的一個參考點，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                            | 依據（檔案:行號）                                                                                                       | 原文片段                                                                                                                                                                                                                                                                                                                                            | 判定                                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 12 月 24 日，馬利諾夫斯基的近衛第 2 集團軍把第 57 裝甲軍逼回阿克賽河。                                                          | `hyperwar-ziemke/decision-23.txt:173`                                                                                   | `That same day, Second Guards Army, General Malinovskiy commanding, forced LVII Panzer Corps back to the Aksay River.`                                                                                                                                                                                                                              | 相符                                                                                                            |
| 摘要 2 | 25 日，曼斯坦報告說，幾天內第 51 與近衛第 2 集團軍會試圖在阿克賽河上包圍第 4 裝甲集團軍，第 57 裝甲軍的兩個師湊不出 19 輛坦克。 | `hyperwar-ziemke/decision-23.txt:180`<br>`hyperwar-ziemke/decision-23.txt:180`                                          | `Manstein's situation report of 25 December demonstrated how slight that hope actually was. In a few days, he said, Fifty-first and Second Guards Armies would attempt to encircle Fourth Panzer Army on the Aksay River.`<br>`the two divisions of LVII Panzer Corps could muster no more than nineteen tanks between them`                        | 相符                                                                                                            |
| 摘要 3 | 27 日，在第 57 裝甲軍東翼的羅馬尼亞第 7 軍崩潰，陷入混亂後退；                                                                  | `hyperwar-ziemke/decision-23.txt:182`<br>`hyperwar-ziemke/decision-23.txt:182`                                          | `On the 26th, Paulus reported that casualties, cold`<br>`The next day, Rumanian VII Corps, on LVII Panzer Corps' east flank, collapsed and fell into a disorganized retreat.`                                                                                                                                                                       | 相符：27 日由原文「26 日」與「The next day」換算。                                                              |
| 摘要 4 | 28 日午後，霍特讓第 57 裝甲軍經科捷利尼科沃撤到薩爾河。                                                                         | `hyperwar-ziemke/decision-23.txt:193`                                                                                   | `On the afternoon of 28 December, Hoth had to rescue LVII Panzer Corps by allowing it to withdraw past Kotelnikovo to the Sal River.`                                                                                                                                                                                                               | 相符                                                                                                            |
| 摘要 5 | 29 日上午，近衛第 2 與第 51 集團軍佔領科捷利尼科沃，抹掉了「冬季風暴」的最後痕跡。                                              | `hyperwar-ziemke/decision-23.txt:208`                                                                                   | `Second Guards and Fifty-first Armies on taking Kotelnikovo, which they did on the morning of 29 December, had wiped out the last of WINTERGEWITTER.`                                                                                                                                                                                               | 相符                                                                                                            |
| 說明 1 | 另一本官方戰史說近衛第 2 集團軍是史達林格勒方面軍趕到梅什科瓦河的，並把撤退寫成「從」科捷利尼科沃撤到薩爾河；                   | `hyperwar-ziemke/defeat-4.txt:74`<br>`hyperwar-ziemke/defeat-4.txt:92`                                                  | `Second Guards Army, rushed to the Mishkova by Stalingrad Front, threw LVII Panzer Corps back to the Aksay River.`<br>`permitting it to withdraw from Kotelnikovo to the Sal River`                                                                                                                                                                 | 相符                                                                                                            |
| 說明 2 | 29 日收復依《Moscow to Stalingrad》。                                                                                           | `hyperwar-ziemke/decision-23.txt:208`<br>全文搜尋「29 December」於 `hyperwar-ziemke/defeat-4.txt`：0 筆                 | `Second Guards and Fifty-first Armies on taking Kotelnikovo, which they did on the morning of 29 December`                                                                                                                                                                                                                                          | 相符：《Stalingrad to Berlin》這一段沒有寫 29 日收復：全文搜尋「29 December」於 defeat-4.txt 的命中數見搜尋欄。 |
| 說明 3 | 24 日的反擊只寫近衛第 2 集團軍，第 51 集團軍到 25 日與 29 日才出現。                                                            | `hyperwar-ziemke/decision-23.txt:173`<br>`hyperwar-ziemke/decision-23.txt:180`<br>`hyperwar-ziemke/decision-23.txt:208` | `That same day, Second Guards Army, General Malinovskiy commanding, forced LVII Panzer Corps back to the Aksay River.`<br>`In a few days, he said, Fifty-first and Second Guards Armies would attempt to encircle Fourth Panzer Army`<br>`Second Guards and Fifty-first Armies on taking Kotelnikovo, which they did on the morning of 29 December` | 相符：指 24～29 日這一段的敘述；decision-23 第 12 行另有 11 月下旬的 Fifty-first Army 提及，不在這個脈絡。      |
| 說明 4 | 阿克賽河的座標取扎利夫斯基所在的聚落，只是河上的一個參考點，是約略位置。                                                        | —                                                                                                                       | —                                                                                                                                                                                                                                                                                                                                                   | 說明，不是引文：座標處理方式的說明。                                                                            |

### 41. ultimatum（1/8–1/9）

**標題**

> 蘇軍向第 6 集團軍發出最後通牒，遭到拒絕

**摘要**

> 1 月 1 日，史達林格勒方面軍改名為南方方面軍，把包圍圈上的三個集團軍留下；官方戰史記，羅科索夫斯基的頓河方面軍此後以七個集團軍、281,000 人控制整個包圍圈的周邊。「指環」（KOLTSO）原定 1 月 6 日開始、七天完成，延到 1 月 10 日。《Moscow to Stalingrad》寫，羅科索夫斯基向保盧斯發出一份投降最後通牒，被拒絕，沒有寫日期；《Stalingrad to Berlin》寫，1 月 10 日「指環」開始時，第 6 集團軍已在前兩天拒絕了投降最後通牒（複數）。國防軍最高統帥部 2 月 3 日的公報說：「敵人兩次要求投降都被光榮地拒絕了。」

**說明**

> 最後通牒的次數兩本官方戰史寫法不同：一本單數，另一本複數，德方公報也寫兩次。遞交的日期兩書都沒有直接寫，1 月 8 日與 9 日是由「指環」開始前的「前兩天」推得。281,000 人，官方戰史說是蘇聯方面的數字；同一個註腳另記蘇聯戰史的數字是 212,000。這是指揮機構與文書往來的事，沒有單一地點，所以不標地圖位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                    | 依據（檔案:行號）                                                                                                                                                                                                                          | 原文片段                                                                                                                                                                                                | 判定                                                                                   |
| ------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 摘要 1 | 1 月 1 日，史達林格勒方面軍改名為南方方面軍，把包圍圈上的三個集團軍留下；                               | `hyperwar-ziemke/decision-23.txt:209`                                                                                                                                                                                                      | `Stalingrad Front (renamed South Front as of 1 January) was required to leave behind its three armies on the Stalingrad pocket`                                                                         | 相符                                                                                   |
| 摘要 2 | 官方戰史記，羅科索夫斯基的頓河方面軍此後以七個集團軍、281,000 人控制整個包圍圈的周邊。                  | `hyperwar-ziemke/decision-23.txt:248`                                                                                                                                                                                                      | `General Rokossovskiy's Don Front controlled the entire perimeter of the pocket with seven armies, 281,000 troops.`                                                                                     | 相符                                                                                   |
| 摘要 3 | 「指環」（KOLTSO）原定 1 月 6 日開始、七天完成，延到 1 月 10 日。                                       | `hyperwar-ziemke/decision-23.txt:250`                                                                                                                                                                                                      | `KOLTSO, originally scheduled to begin on 6 January and to take seven days, was postponed to the 10th.`                                                                                                 | 相符                                                                                   |
| 摘要 4 | 《Moscow to Stalingrad》寫，羅科索夫斯基向保盧斯發出一份投降最後通牒，被拒絕，沒有寫日期；              | `hyperwar-ziemke/decision-23.txt:250`<br>全文搜尋「ultimatum」於 `hyperwar-ziemke/decision-23.txt`：1 筆                                                                                                                                   | `Rokossovskiy sent Paulus a surrender ultimatum, which was rejected.`                                                                                                                                   | 相符：原文只寫「In the meantime」，沒有日期。                                          |
| 摘要 5 | 《Stalingrad to Berlin》寫，1 月 10 日「指環」開始時，第 6 集團軍已在前兩天拒絕了投降最後通牒（複數）。 | `hyperwar-ziemke/defeat-4.txt:148`                                                                                                                                                                                                         | `started on 10 January after Sixth Army had rejected surrender ultimatums on the two preceding days.`                                                                                                   | 相符                                                                                   |
| 摘要 6 | 國防軍最高統帥部 2 月 3 日的公報說：「敵人兩次要求投降都被光榮地拒絕了。                                | `hyperwar-ziemke/decision-24.txt:21`<br>`hyperwar-ziemke/decision-24.txt:21`                                                                                                                                                               | `The OKW's Armed Forces Report issued from the Fuehrer Headquarters on 3 February`<br>`The enemy's two demands for capitulation were proudly rejected.`                                                 | 相符                                                                                   |
| 摘要 7 | 」                                                                                                      | —                                                                                                                                                                                                                                          | —                                                                                                                                                                                                       | 說明，不是引文：句子切分殘留的右引號，接上一句的引文。                                 |
| 說明 1 | 最後通牒的次數兩本官方戰史寫法不同：一本單數，另一本複數，德方公報也寫兩次。                            | `hyperwar-ziemke/decision-23.txt:250`<br>`hyperwar-ziemke/defeat-4.txt:148`<br>`hyperwar-ziemke/decision-24.txt:21`                                                                                                                        | `Rokossovskiy sent Paulus a surrender ultimatum, which was rejected.`<br>`rejected surrender ultimatums on the two preceding days`<br>`The enemy's two demands for capitulation were proudly rejected.` | 相符                                                                                   |
| 說明 2 | 遞交的日期兩書都沒有直接寫，1 月 8 日與 9 日是由「指環」開始前的「前兩天」推得。                        | `hyperwar-ziemke/defeat-4.txt:148`<br>全文搜尋「 8 January」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「 9 January」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆 | `started on 10 January after Sixth Army had rejected surrender ultimatums on the two preceding days.`                                                                                                   | 相符：兩書只寫「前兩天」，沒有寫遞交日期。                                             |
| 說明 3 | 281,000 人，官方戰史說是蘇聯方面的數字；                                                                | `hyperwar-ziemke/defeat-4.txt:147`                                                                                                                                                                                                         | `Don Front in early January had a strength, according to Soviet figures, of 281,000 men and 250 tanks.`                                                                                                 | 相符                                                                                   |
| 說明 4 | 同一個註腳另記蘇聯戰史的數字是 212,000。                                                                | `hyperwar-ziemke/decision-23.txt:248`<br>`hyperwar-ziemke/decision-23.txt:482`                                                                                                                                                             | `Don Front controlled the entire perimeter of the pocket with seven armies, 281,000 troops.65`<br>`IVMV, vol. VI, p. 76 gives the Don Front strength as 212,000`                                        | 寫得比原文多：註腳 65 記 212,000 相符；但原文只寫縮寫 IVMV，「蘇聯戰史」是依縮寫判斷。 |
| 說明 5 | 這是指揮機構與文書往來的事，沒有單一地點，所以不標地圖位置。                                            | —                                                                                                                                                                                                                                          | —                                                                                                                                                                                                       | 說明，不是引文：說明為何不標地圖位置。                                                 |

### 42. ring（1/10）

**標題**

> 「指環」作戰開始，蘇軍從西面壓縮包圍圈

**摘要**

> 1 月 10 日早晨，第 65、第 21、第 24 集團軍對包圍圈西面的「鼻子」（western "nose"）發動「指環」；羅科索夫斯基當時在第 65 集團軍司令巴托夫的指揮所。第一階段的計畫是由第 65 集團軍從西北朝東南向卡爾波夫斯卡亞站（Karpovskaya Station）打主攻。官方戰史記，第一天推進了二、三英里，這令羅科索夫斯基失望，令保盧斯沮喪。另一本官方戰史寫，這次攻擊主要對著包圍圈的西面與南面防線，這兩面是包圍之後臨時拼起來的，比較弱；10 日深夜，保盧斯報告說，這一天的戰鬥之後，已不可能再撐到 2 月中旬。

**說明**

> 《Moscow to Stalingrad》稱西面的「鼻子」，《Stalingrad to Berlin》寫西面與南面；兩本都沒有「馬里諾夫卡突出部」這個說法，所以不用這個地名。卡爾波夫斯卡亞站的座標是約略位置，只作西面進攻方向的參考。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                             | 依據（檔案:行號）                                                                                                                                                                                    | 原文片段                                                                                                                                                                                                                                                     | 判定                                       |
| ------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| 摘要 1 | 1 月 10 日早晨，第 65、第 21、第 24 集團軍對包圍圈西面的「鼻子」（western "nose"）發動「指環」； | `hyperwar-ziemke/decision-23.txt:260`                                                                                                                                                                | `On the morning of 10 January, Rokossovskiy was with General Batov, commander of Sixty-fifth Army, at the latter's command post when Sixty-fifth, Twenty-first, and Twenty-fourth Armies began KOLTSO against the western "nose" of the pocket.`             | 相符                                       |
| 摘要 2 | 羅科索夫斯基當時在第 65 集團軍司令巴托夫的指揮所。                                               | `hyperwar-ziemke/decision-23.txt:260`                                                                                                                                                                | `Rokossovskiy was with General Batov, commander of Sixty-fifth Army, at the latter's command post`                                                                                                                                                           | 相符                                       |
| 摘要 3 | 第一階段的計畫是由第 65 集團軍從西北朝東南向卡爾波夫斯卡亞站（Karpovskaya Station）打主攻。      | `hyperwar-ziemke/decision-23.txt:249`                                                                                                                                                                | `In the first stage, Sixty-fifth Army would carry the main effort with a thrust from the northwest to the southeast toward Karpovskaya Station.`                                                                                                             | 相符                                       |
| 摘要 4 | 官方戰史記，第一天推進了二、三英里，這令羅科索夫斯基失望，令保盧斯沮喪。                         | `hyperwar-ziemke/decision-23.txt:261`                                                                                                                                                                | `The first day brought gains of two or three miles, which was disappointing for Rokossovskiy but dismaying for Paulus.`                                                                                                                                      | 相符                                       |
| 摘要 5 | 另一本官方戰史寫，這次攻擊主要對著包圍圈的西面與南面防線，這兩面是包圍之後臨時拼起來的，比較弱； | `hyperwar-ziemke/defeat-4.txt:150`                                                                                                                                                                   | `it was directed mainly against the pocket's west and south fronts, which were weak, having been improvised after the encirclement.`                                                                                                                         | 相符                                       |
| 摘要 6 | 10 日深夜，保盧斯報告說，這一天的戰鬥之後，已不可能再撐到 2 月中旬。                             | `hyperwar-ziemke/decision-23.txt:261`<br>`hyperwar-ziemke/defeat-4.txt:150`                                                                                                                          | `Paulus reported that after the day's fighting there was no longer any prospect of holding out until mid-February`<br>`Late on 10 January Paulus reported that after that day's fighting there was no longer any prospect of holding out until mid-February` | 相符                                       |
| 說明 1 | 《Moscow to Stalingrad》稱西面的「鼻子」，《Stalingrad to Berlin》寫西面與南面；                 | `hyperwar-ziemke/decision-23.txt:260`<br>`hyperwar-ziemke/defeat-4.txt:150`                                                                                                                          | `began KOLTSO against the western "nose" of the pocket`<br>`it was directed mainly against the pocket's west and south fronts`                                                                                                                               | 相符                                       |
| 說明 2 | 兩本都沒有「馬里諾夫卡突出部」這個說法，所以不用這個地名。                                       | 全文搜尋「Marinovka」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Marinovskiy」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆 | —                                                                                                                                                                                                                                                            | 相符：兩本都沒有這個說法：全文搜尋無命中。 |
| 說明 3 | 卡爾波夫斯卡亞站的座標是約略位置，只作西面進攻方向的參考。                                       | —                                                                                                                                                                                                    | —                                                                                                                                                                                                                                                            | 說明，不是引文：座標處理方式的說明。       |

### 43. pitomnik（1/12–1/17）

**標題**

> 包圍圈被壓到羅索什卡河一線，皮托姆尼克失守

**摘要**

> 德軍在 1 月 10 日之後的兩天內向後退了 19 英里，退到羅索什卡河一線；12 日夜到達羅索什卡河時，蘇軍完成了「指環」的第一階段。1 月 15 日，第 65、第 21 集團軍突破羅索什卡一線。皮托姆尼克是包圍圈內兩個機場中較好的一個，它的失守日期兩本官方戰史寫法不同：《Moscow to Stalingrad》寫「16 日清晨」，《Stalingrad to Berlin》寫「1 月 12 日」。1 月 17 日，頓河方面軍完成「指環」的第二階段，到達從沃羅波諾沃車站向西北到羅索什卡的一線，包圍圈的面積縮小了約三分之二，但預定的七天已經用完。

**說明**

> 皮托姆尼克失守的日期兩書相差四天，兩書的註腳都引同一頁 Schroeter, Stalingrad, p. 166。依《Moscow to Stalingrad》的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，與 12 日失守互相牴觸；這是推論，不是來源寫的，所以兩說並列。座標是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                            | 依據（檔案:行號）                                                               | 原文片段                                                                                                                                                                                                                                                | 判定                                                                                                                                                                                                            |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 德軍在 1 月 10 日之後的兩天內向後退了 19 英里，退到羅索什卡河一線；                                                                                             | `hyperwar-ziemke/decision-23.txt:263`                                           | `The Germans managed to prevent an outright breakthrough in the next two days by maneuvering back nineteen miles to the line of the Rossoshka River.`                                                                                                   | 相符                                                                                                                                                                                                            |
| 摘要 2 | 12 日夜到達羅索什卡河時，蘇軍完成了「指環」的第一階段。                                                                                                         | `hyperwar-ziemke/decision-23.txt:263`                                           | `When they reached the Rossoshka on the night of the 12th, the Soviet armies, which had kept the offensive going night and day, completed the first stage of KOLTSO`                                                                                    | 相符                                                                                                                                                                                                            |
| 摘要 3 | 1 月 15 日，第 65、第 21 集團軍突破羅索什卡一線。                                                                                                               | `hyperwar-ziemke/decision-23.txt:265`                                           | `After Sixty-fifth and Twenty-first Armies, joined on the north by Twenty-fourth Army and on the south by Fifty-seventh and Sixty-fourth Armies, cracked the Rossoshka line on 15 January`                                                              | 相符                                                                                                                                                                                                            |
| 摘要 4 | 皮托姆尼克是包圍圈內兩個機場中較好的一個，它的失守日期兩本官方戰史寫法不同：《Moscow to Stalingrad》寫「16 日清晨」，《Stalingrad to Berlin》寫「1 月 12 日」。 | `hyperwar-ziemke/decision-23.txt:278`<br>`hyperwar-ziemke/defeat-4.txt:152`     | `Early on the 16th, Sixth Army lost Pitomnik, the better of its two airfields in the pocket.`<br>`On 12 January the army lost Pitomnik, the better of its two airstrips.`                                                                               | 相符                                                                                                                                                                                                            |
| 摘要 5 | 1 月 17 日，頓河方面軍完成「指環」的第二階段，到達從沃羅波諾沃車站向西北到羅索什卡的一線，包圍圈的面積縮小了約三分之二，但預定的七天已經用完。                  | `hyperwar-ziemke/decision-23.txt:280`                                           | `Don Front completed the second stages of KOLTSO on the 17th, reaching a line running from Voroponovo Station northwest to Rossoshka. The area of the pocket had been reduced by about two-thirds, but the seven days allotted to KOLTSO were used up.` | 相符                                                                                                                                                                                                            |
| 說明 1 | 皮托姆尼克失守的日期兩書相差四天，兩書的註腳都引同一頁 Schroeter, Stalingrad, p. 166。                                                                          | `hyperwar-ziemke/decision-23.txt:498`<br>`hyperwar-ziemke/defeat-4.txt:317-320` | `73. Schroeter, Stalingrad, p. 166; Fernspruch von Luftflotte 4`<br>`42. Schroeter, Stalingrad, p. 166. 43. Ob. Kdo. H. Gr. Don`                                                                                                                        | 相符                                                                                                                                                                                                            |
| 說明 2 | 依《Moscow to Stalingrad》的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，與 12 日失守互相牴觸；                                          | `hyperwar-ziemke/decision-23.txt:263`<br>`hyperwar-ziemke/decision-23.txt:265`  | `When they reached the Rossoshka on the night of the 12th`<br>`cracked the Rossoshka line on 15 January`                                                                                                                                                | 寫得比原文多：12 日夜到羅索什卡河、15 日突破羅索什卡線，這兩個日期原文有；但「羅索什卡河在皮托姆尼克以西」與「與 12 日失守互相牴觸」是作者的推論，原文沒有寫兩者的相對位置，只寫 65 軍「aimed past Pitomnik」。 |
| 說明 3 | 這是推論，不是來源寫的，所以兩說並列。                                                                                                                          | —                                                                               | —                                                                                                                                                                                                                                                       | 說明，不是引文：說明上一句是推論，並非來源所寫。                                                                                                                                                                |
| 說明 4 | 座標是約略位置。                                                                                                                                                | —                                                                               | —                                                                                                                                                                                                                                                       | 說明，不是引文：座標處理方式的說明。                                                                                                                                                                            |

### 44. final-assault（1/22）

**標題**

> 蘇軍恢復總攻，保盧斯請示，希特勒回電：投降不可能

**摘要**

> 1 月 17 日之後，羅科索夫斯基又重整了四天；暫停期間，保盧斯 20 日報告，「要塞」撐不過幾天。另一本官方戰史寫，20 日報告之後的「次一夜」古姆拉克失守，包圍圈只剩空投這一條補給路。「指環」的最後階段 1 月 22 日開始：第 57 集團軍的步兵從西南沿鐵路壓進，在沃羅波諾沃車站突破。當夜，保盧斯經陸軍總司令部電告希特勒：糧食用盡，包圍圈裡有 12,000 多名無人照料的傷兵，「彈藥已盡、又面對重砲支援的大規模攻擊的部隊，我該下什麼命令？」希特勒回電：「投降不可能。部隊要戰到最後。」並要縮小要塞，只讓還能作戰的部隊守。

**說明**

> 古姆拉克失守的日期只有《Stalingrad to Berlin》寫（由「次一夜」推得 20 至 21 日夜）。保盧斯的電報沒有明說請求投降，問的是該給部隊什麼命令。保盧斯 1946 年在紐倫堡說，約 1 月 20 日報告之後，最高統帥部回電「投降不可能」，他沒有說是哪一天，措辭也與 22 日電文不同，是他事後的個人說法，不與 22 日電文合併。座標取古姆拉克車站，是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`imt-paulus-testimony`

**逐句依據**

| 句     | 句子                                                                                                                                                                             | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 原文片段                                                                                                                                                                                                                                                                                              | 判定                                                                                                                                                                                     |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 1 月 17 日之後，羅科索夫斯基又重整了四天；                                                                                                                                       | `hyperwar-ziemke/decision-23.txt:285`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `For four days after the 17th, Rokossovskiy again regrouped.`                                                                                                                                                                                                                                         | 相符                                                                                                                                                                                     |
| 摘要 2 | 暫停期間，保盧斯 20 日報告，「要塞」撐不過幾天。                                                                                                                                 | `hyperwar-ziemke/decision-23.txt:285`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `During the pause, Paulus reported, on the 20th, that the "fortress" could not hold out more than a few days longer.`                                                                                                                                                                                 | 相符                                                                                                                                                                                     |
| 摘要 3 | 另一本官方戰史寫，20 日報告之後的「次一夜」古姆拉克失守，包圍圈只剩空投這一條補給路。                                                                                            | `hyperwar-ziemke/defeat-4.txt:168`<br>`hyperwar-ziemke/defeat-4.txt:169`<br>`hyperwar-ziemke/defeat-4.txt:173`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `Paulus reported on 20 January that the "fortress" could not hold out more than a few days longer.`<br>`During the next night Gumrak was`<br>`lost, leaving airdrops the army's only means of supply.`                                                                                                | 相符                                                                                                                                                                                     |
| 摘要 4 | 「指環」的最後階段 1 月 22 日開始：第 57 集團軍的步兵從西南沿鐵路壓進，在沃羅波諾沃車站突破。                                                                                    | `hyperwar-ziemke/decision-23.txt:287`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `The final stage of KOLTSO began on 22 January. Fifty-seventh Army's infantry, pressing in from the southwest on a three-mile-wide front along the railroad, broke through at Voroponovo Station`                                                                                                     | 相符                                                                                                                                                                                     |
| 摘要 5 | 當夜，保盧斯經陸軍總司令部電告希特勒：糧食用盡，包圍圈裡有 12,000 多名無人照料的傷兵，「彈藥已盡、又面對重砲支援的大規模攻擊的部隊，我該下什麼命令？」希特勒回電：「投降不可能。 | `hyperwar-ziemke/decision-23.txt:289`<br>`hyperwar-ziemke/decision-23.txt:291`<br>`hyperwar-ziemke/decision-23.txt:295`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `That night, Paulus radioed to Hitler via the OKH:`<br>`Rations exhausted. Over 12,000 unattended wounded in the pocket. What orders should I give to troops who have no more ammunition and are subjected to mass attacks supported by heavy artillery fire?`<br>`Surrender is out of the question.` | 相符                                                                                                                                                                                     |
| 摘要 6 | 部隊要戰到最後。                                                                                                                                                                 | `hyperwar-ziemke/decision-23.txt:297`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `The troops will defend themselves to the last.`                                                                                                                                                                                                                                                      | 相符                                                                                                                                                                                     |
| 摘要 7 | 」並要縮小要塞，只讓還能作戰的部隊守。                                                                                                                                           | `hyperwar-ziemke/decision-23.txt:297`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `If possible, the size of the fortress is to be reduced so that it can be held by the troops still capable of fighting.`                                                                                                                                                                              | 相符                                                                                                                                                                                     |
| 說明 1 | 古姆拉克失守的日期只有《Stalingrad to Berlin》寫（由「次一夜」推得 20 至 21 日夜）。                                                                                             | `hyperwar-ziemke/defeat-4.txt:169`<br>全文搜尋「Gumrak was lost」於 `hyperwar-ziemke/decision-23.txt`：0 筆<br>全文搜尋「Gumrak fell」於 `hyperwar-ziemke/decision-14.txt`、`hyperwar-ziemke/decision-15.txt`、`hyperwar-ziemke/decision-16.txt`、`hyperwar-ziemke/decision-17.txt`、`hyperwar-ziemke/decision-18.txt`、`hyperwar-ziemke/decision-19.txt`、`hyperwar-ziemke/decision-20.txt`、`hyperwar-ziemke/decision-21.txt`、`hyperwar-ziemke/decision-22.txt`、`hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/decision-24.txt`、`hyperwar-ziemke/defeat-1.txt`、`hyperwar-ziemke/defeat-2.txt`、`hyperwar-ziemke/defeat-3.txt`、`hyperwar-ziemke/defeat-4.txt`、`hyperwar-ziemke/defeat-5.txt`、`blau/pam20-261a.txt`：0 筆 | `During the next night Gumrak was`                                                                                                                                                                                                                                                                    | 相符：decision-23 提到 Gumrak 只在皮托姆尼克失守那段（機場仍在德軍手中），沒有寫古姆拉克失守；《Stalingrad to Berlin》由「次一夜」（20 日報告之後）推得 20 至 21 日夜。                  |
| 說明 2 | 保盧斯的電報沒有明說請求投降，問的是該給部隊什麼命令。                                                                                                                           | `hyperwar-ziemke/decision-23.txt:291`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `What orders should I give to troops who have no more ammunition`                                                                                                                                                                                                                                     | 相符                                                                                                                                                                                     |
| 說明 3 | 保盧斯 1946 年在紐倫堡說，約 1 月 20 日報告之後，最高統帥部回電「投降不可能」，他沒有說是哪一天，措辭也與 22 日電文不同，是他事後的個人說法，不與 22 日電文合併。                | `avalon-imt/imt-02-12-46.txt:355`<br>`avalon-imt/imt-02-12-46.txt:357`<br>`hyperwar-ziemke/decision-23.txt:295`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `About 20 January, as I said, I had made a report that conditions had reached such a measure of misery`<br>`"Capitulation is impossible. The 6th Army will do its historic duty by fighting to the utmost`<br>`Surrender is out of the question.`                                                     | 相符：紐倫堡審判記錄（1946 年 2 月 12 日）：保盧斯只說「約 1 月 20 日」報告之後最高統帥部回電，措辭是 Capitulation is impossible，與 22 日電文的 Surrender is out of the question 不同。 |
| 說明 4 | 座標取古姆拉克車站，是約略位置。                                                                                                                                                 | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —                                                                                                                                                                                                                                                                                                     | 說明，不是引文：座標處理方式的說明。                                                                                                                                                     |

### 45. pocket-split（1/26）

**標題**

> 蘇軍在馬馬耶夫崗會師，包圍圈被切成兩半

**摘要**

> 1 月 26 日，第 62 集團軍佔領馬馬耶夫崗，第 21 集團軍的坦克從西面趕來與它會合，把包圍圈切成兩半。此後，第 11 軍在市區北緣以拖拉機廠為依託組成周邊；第 6 集團軍司令部與第 51 軍、第 8 軍、第 14 裝甲軍，在主車站（Railroad Station I）周圍與西北面挖壕固守。守南線的第 4 軍同一天被蘇軍從南面渡過察里察河的攻勢消滅。

**說明**

> 守南線的第 4 軍：兩本官方戰史在這裡都寫作 IV Panzer Corps。會師地點用馬馬耶夫崗，兩本官方戰史只寫馬馬耶夫崗，沒有寫「紅十月新村」。把 Railroad Station I 當作今日伏爾加格勒 1 站是推定，兩書沒寫。座標是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                     | 依據（檔案:行號）                                                                                                                                                                                                                                                                         | 原文片段                                                                                                                                                                                                                                    | 判定                                                                      |
| ------ | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 摘要 1 | 1 月 26 日，第 62 集團軍佔領馬馬耶夫崗，第 21 集團軍的坦克從西面趕來與它會合，把包圍圈切成兩半。         | `hyperwar-ziemke/decision-23.txt:304`                                                                                                                                                                                                                                                     | `On 26 January, Sixty-second Army took Mamai Hill, and tanks of Twenty-first Army, coming from the west, linked up there to split the pocket in two.`                                                                                       | 相符                                                                      |
| 摘要 2 | 此後，第 11 軍在市區北緣以拖拉機廠為依託組成周邊；                                                       | `hyperwar-ziemke/decision-23.txt:305`                                                                                                                                                                                                                                                     | `Thereafter, XI Corps formed a perimeter around the tractor works on the northern edge of the city`                                                                                                                                         | 相符                                                                      |
| 摘要 3 | 第 6 集團軍司令部與第 51 軍、第 8 軍、第 14 裝甲軍，在主車站（Railroad Station I）周圍與西北面挖壕固守。 | `hyperwar-ziemke/defeat-4.txt:192`                                                                                                                                                                                                                                                        | `Sixth Army headquarters, and LI, VIII, and XIV Panzer Corps dug in around and northwest of Railroad Station I.`                                                                                                                            | 相符                                                                      |
| 摘要 4 | 守南線的第 4 軍同一天被蘇軍從南面渡過察里察河的攻勢消滅。                                                | `hyperwar-ziemke/defeat-4.txt:192`                                                                                                                                                                                                                                                        | `IV Panzer Corps, which had been holding the south front, was destroyed on that day by a Russian push across the Zaritsa River from the south.`                                                                                             | 相符：原文寫 IV Panzer Corps，句中作「第 4 軍」（見 note 0）。            |
| 說明 1 | 守南線的第 4 軍：兩本官方戰史在這裡都寫作 IV Panzer Corps。                                              | `hyperwar-ziemke/decision-23.txt:311`<br>`hyperwar-ziemke/defeat-4.txt:192`                                                                                                                                                                                                               | `The IV Panzer Corps, which had been holding the south front, was destroyed on that day`<br>`IV Panzer Corps, which had been holding the south front, was destroyed on that day`                                                            | 相符                                                                      |
| 說明 2 | 會師地點用馬馬耶夫崗，兩本官方戰史只寫馬馬耶夫崗，沒有寫「紅十月新村」。                                 | `hyperwar-ziemke/decision-23.txt:304`<br>`hyperwar-ziemke/defeat-4.txt:192`<br>全文搜尋「Red October」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Krasnyy Oktyabr」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆 | `tanks of Twenty-first Army, coming from the west, linked up there to split the pocket in two`<br>`On 26 January Sixty-second Army captured Mamai Hill, and tanks of Twenty-first Army linked up from the west to split the pocket in two.` | 相符：兩書只寫 Mamai Hill，全文搜尋無「紅十月」。                         |
| 說明 3 | 把 Railroad Station I 當作今日伏爾加格勒 1 站是推定，兩書沒寫。                                          | `hyperwar-ziemke/defeat-4.txt:192`<br>全文搜尋「Volgograd」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆                                                                                                                                                     | `dug in around and northwest of Railroad Station I`                                                                                                                                                                                         | 相符：兩書只寫 Railroad Station I，沒有寫今日的站名（Volgograd 無命中）。 |
| 說明 4 | 座標是約略位置。                                                                                         | —                                                                                                                                                                                                                                                                                         | —                                                                                                                                                                                                                                           | 說明，不是引文：座標處理方式的說明。                                      |

### 46. paulus-surrenders（1/30–1/31）

**標題**

> 保盧斯晉升元帥，次日南口袋投降

**摘要**

> 保盧斯在 1 月 31 日被俘的前一天晉升為元帥，成為第一個被俘的德國元帥。《Moscow to Stalingrad》寫，希特勒原本期待這次晉升會讓保盧斯做出另一個選擇；保盧斯投降之後，希特勒說：「保盧斯在不朽的門檻前向後轉。」1 月 31 日 6 時 15 分，設在紅場百貨公司（Univermag）地下室的第 6 集團軍司令部電台發出：「俄國人到了門口。我們準備銷毀〔電台設備〕。」一小時後，最後一份電報是：「我們在銷毀〔設備〕。」保盧斯投降了他自己、他的幕僚和身邊的部隊，但拒絕命令第 11 軍照做；第 51 軍與第 8 軍被逼進一座原蘇軍工兵營房周圍的小地區，次日早晨投降。

**說明**

> 晉升在 30 日是由「被俘的前一天」推得；兩書沒寫晉升的時刻與頒布者。向誰投降、保盧斯被俘的確切時刻與地點，兩書都沒寫；工兵營房的位置來源沒寫，不標地圖位置。保盧斯 1946 年在紐倫堡說他「必須接受授予我的這個頭銜」，這是他事後的個人說法。座標取今日陣亡戰士廣場，把官方戰史寫的 Red Square（紅場）當作該廣場是推定，是約略位置。

**可信度**：`confirmed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`、`imt-paulus-testimony`

**逐句依據**

| 句     | 句子                                                                                                        | 依據（檔案:行號）                                                                                                                                                                                                                                                                                                                                                    | 原文片段                                                                                                                                                                                     | 判定                                                                                                                 |
| ------ | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 摘要 1 | 保盧斯在 1 月 31 日被俘的前一天晉升為元帥，成為第一個被俘的德國元帥。                                       | `hyperwar-ziemke/decision-23.txt:323`<br>`hyperwar-ziemke/defeat-4.txt:204`                                                                                                                                                                                                                                                                                          | `Promoted to field marshal just the day before, he became the first German officer of that rank ever to have been taken prisoner.`<br>`his promotion to generalfeldmarschall the day before` | 寫得比原文多：原文只寫「被俘的前一天晉升」，沒有寫被俘日期為 1 月 31 日；31 日是由同段落 31 日 0615 電報的順序推得。 |
| 摘要 2 | 《Moscow to Stalingrad》寫，希特勒原本期待這次晉升會讓保盧斯做出另一個選擇；                                | `hyperwar-ziemke/decision-23.txt:323`                                                                                                                                                                                                                                                                                                                                | `Hitler, who had expected the promotion to lead Paulus to a different choice, declared`                                                                                                      | 相符：只有《Moscow to Stalingrad》有這句。                                                                           |
| 摘要 3 | 保盧斯投降之後，希特勒說：「保盧斯在不朽的門檻前向後轉。                                                    | `hyperwar-ziemke/decision-23.txt:323`                                                                                                                                                                                                                                                                                                                                | `Paulus did an about-face on the threshold of immortality.`                                                                                                                                  | 相符                                                                                                                 |
| 摘要 4 | 」1 月 31 日 6 時 15 分，設在紅場百貨公司（Univermag）地下室的第 6 集團軍司令部電台發出：「俄國人到了門口。 | `hyperwar-ziemke/decision-23.txt:321`<br>`hyperwar-ziemke/decision-23.txt:321`                                                                                                                                                                                                                                                                                       | `At 0615 on the morning of 31 January, the radio operator at Sixth Army headquarters in the basement of the Univermag`<br>`sent the following message: "Russians are at the door.`           | 相符                                                                                                                 |
| 摘要 5 | 我們準備銷毀〔電台設備〕。                                                                                  | `hyperwar-ziemke/decision-23.txt:321`                                                                                                                                                                                                                                                                                                                                | `We are preparing to destroy [the radio equipment].`                                                                                                                                         | 相符                                                                                                                 |
| 摘要 6 | 」一小時後，最後一份電報是：「我們在銷毀〔設備〕。                                                          | `hyperwar-ziemke/decision-23.txt:321`                                                                                                                                                                                                                                                                                                                                | `An hour later, the last transmission from Sixth Army came through: "We are destroying [the equipment]."`                                                                                    | 相符                                                                                                                 |
| 摘要 7 | 」保盧斯投降了他自己、他的幕僚和身邊的部隊，但拒絕命令第 11 軍照做；                                        | `hyperwar-ziemke/decision-23.txt:322`                                                                                                                                                                                                                                                                                                                                | `Paulus surrendered himself, his staff, and those troops with him but refused to give an order to XI Corps to do the same.`                                                                  | 相符                                                                                                                 |
| 摘要 8 | 第 51 軍與第 8 軍被逼進一座原蘇軍工兵營房周圍的小地區，次日早晨投降。                                       | `hyperwar-ziemke/decision-23.txt:319`                                                                                                                                                                                                                                                                                                                                | `VIII Corps had been pushed into a small area around a former Soviet Army engineer barracks, where they surrendered the following morning.`                                                  | 相符                                                                                                                 |
| 說明 1 | 晉升在 30 日是由「被俘的前一天」推得；                                                                      | `hyperwar-ziemke/decision-23.txt:323`<br>`hyperwar-ziemke/defeat-4.txt:204`                                                                                                                                                                                                                                                                                          | `Promoted to field marshal just the day before`<br>`his promotion to generalfeldmarschall the day before`                                                                                    | 相符                                                                                                                 |
| 說明 2 | 兩書沒寫晉升的時刻與頒布者。                                                                                | `hyperwar-ziemke/decision-23.txt:323`<br>全文搜尋「promoted Paulus」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Paulus was promoted」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Hitler promoted」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆 | `Promoted to field marshal just the day before`                                                                                                                                              | 相符：兩書都是被動句／名詞化寫法，沒有寫由誰頒布，也沒有寫時刻。                                                     |
| 說明 3 | 向誰投降、保盧斯被俘的確切時刻與地點，兩書都沒寫；                                                          | `hyperwar-ziemke/decision-23.txt:322`<br>全文搜尋「Shumilov」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Paulus was captured」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Paulus was taken」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆       | `Paulus surrendered himself, his staff, and those troops with him`                                                                                                                           | 相符：兩書沒有寫向誰投降，也沒有寫被俘的時刻與地點。                                                                 |
| 說明 4 | 工兵營房的位置來源沒寫，不標地圖位置。                                                                      | `hyperwar-ziemke/decision-23.txt:319`<br>全文搜尋「barracks」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：2 筆                                                                                                                                                                                                                              | `VIII Corps had been pushed into a small area around a former Soviet Army engineer barracks`                                                                                                 | 相符：原文只寫 engineer barracks，沒有地名。                                                                         |
| 說明 5 | 保盧斯 1946 年在紐倫堡說他「必須接受授予我的這個頭銜」，這是他事後的個人說法。                              | `avalon-imt/imt-02-12-46.txt:327`                                                                                                                                                                                                                                                                                                                                    | `Yes, I had to take that title which was conferred upon me.`                                                                                                                                 | 相符                                                                                                                 |
| 說明 6 | 座標取今日陣亡戰士廣場，把官方戰史寫的 Red Square（紅場）當作該廣場是推定，是約略位置。                     | —                                                                                                                                                                                                                                                                                                                                                                    | —                                                                                                                                                                                            | 說明，不是引文：座標與地名推定的說明。                                                                               |

### 47. north-pocket（2/2）

**標題**

> 北口袋的第 11 軍發出最後電報

**摘要**

> 拖拉機廠一帶的北口袋，施特雷克爾步兵上將指揮的 33,000 人第 11 軍，在保盧斯投降後又撐了 48 小時；2 月 1 日，希特勒要該軍戰到最後一人。次日（2 月 2 日）8 時 40 分，頓河集團軍群收到施特雷克爾的最後電報：「第 11 軍六個師已盡了職責，直到最後。」國防軍最高統帥部 2 月 3 日的公報宣告：「史達林格勒之戰已經結束。」官方戰史自己的估計是，德軍在包圍圈裡損失了二十萬餘人，確切的總數似乎從未確定。官方戰史記，蘇方說戰場上清點到 147,000 具德軍屍體，91,000 名德軍被俘，含 24 名將官與 2,500 名其他軍官；蘇軍自己的損失，蘇方沒有公布。

**說明**

> 兩本官方戰史都沒有寫「投降」二字，也沒寫投降的對象與地點；2 月 2 日是由「2 月 1 日」與「次日 8 時 40 分」推得。蘇方的數字是官方戰史轉述蘇聯戰史，兩書註腳引的是同一冊同一頁，不是獨立的計數：《Moscow to Stalingrad》寫 147,000 具屍體，《Stalingrad to Berlin》寫 147,200 死傷。座標是約略位置。

**可信度**：`disputed`

**來源 id**：`ziemke-bauer-moscow-to-stalingrad`、`ziemke-stalingrad-to-berlin`

**逐句依據**

| 句     | 句子                                                                                                                                                               | 依據（檔案:行號）                                                                                                                                                                                                                                             | 原文片段                                                                                                                                                                          | 判定                                                                                                                                                   |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 摘要 1 | 拖拉機廠一帶的北口袋，施特雷克爾步兵上將指揮的 33,000 人第 11 軍，在保盧斯投降後又撐了 48 小時；                                                                   | `hyperwar-ziemke/decision-23.txt:325`                                                                                                                                                                                                                         | `In the pocket around the tractor works, 33,000 men of XI Corps, under General der Infanterie Karl Strecker, fought on for another forty-eight hours.`                            | 相符                                                                                                                                                   |
| 摘要 2 | 2 月 1 日，希特勒要該軍戰到最後一人。                                                                                                                              | `hyperwar-ziemke/decision-23.txt:325`                                                                                                                                                                                                                         | `On 1 February, Hitler called on the corps to fight to the last man`                                                                                                              | 相符                                                                                                                                                   |
| 摘要 3 | 次日（2 月 2 日）8 時 40 分，頓河集團軍群收到施特雷克爾的最後電報：「第 11 軍六個師已盡了職責，直到最後。                                                          | `hyperwar-ziemke/decision-23.txt:326`<br>`hyperwar-ziemke/decision-23.txt:328`                                                                                                                                                                                | `At 0840 the next morning, Army Group Don received the last message from Strecker:`<br>`XI Corps, with its six divisions, has done its duty to the last.`                         | 相符：2 月 2 日由原文「On 1 February」與「the next morning」換算。                                                                                     |
| 摘要 4 | 」國防軍最高統帥部 2 月 3 日的公報宣告：「史達林格勒之戰已經結束。                                                                                                 | `hyperwar-ziemke/decision-24.txt:21`<br>`hyperwar-ziemke/decision-24.txt:21`                                                                                                                                                                                  | `The OKW's Armed Forces Report issued from the Fuehrer Headquarters on 3 February`<br>`The battle for Stalingrad has ended.`                                                      | 相符                                                                                                                                                   |
| 摘要 5 | 」官方戰史自己的估計是，德軍在包圍圈裡損失了二十萬餘人，確切的總數似乎從未確定。                                                                                   | `hyperwar-ziemke/decision-23.txt:334`                                                                                                                                                                                                                         | `In the Stalingrad pocket the Germans lost somewhat over two hundred thousand men. The exact total was apparently never determined.`                                              | 相符                                                                                                                                                   |
| 摘要 6 | 官方戰史記，蘇方說戰場上清點到 147,000 具德軍屍體，91,000 名德軍被俘，含 24 名將官與 2,500 名其他軍官；                                                            | `hyperwar-ziemke/decision-23.txt:335`                                                                                                                                                                                                                         | `Soviet accounts state that 147,000 German dead were counted on the battlefield and 91,000 Germans were taken prisoner, including 24 generals and 2,500 officers of lesser rank.` | 相符                                                                                                                                                   |
| 摘要 7 | 蘇軍自己的損失，蘇方沒有公布。                                                                                                                                     | `hyperwar-ziemke/decision-23.txt:336`                                                                                                                                                                                                                         | `The Soviet Union has not released figures on its own losses in the Stalingrad battle.`                                                                                           | 相符                                                                                                                                                   |
| 說明 1 | 兩本官方戰史都沒有寫「投降」二字，也沒寫投降的對象與地點；                                                                                                         | `hyperwar-ziemke/decision-23.txt:322`<br>全文搜尋「XI Corps surrender」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆<br>全文搜尋「Strecker surrender」於 `hyperwar-ziemke/decision-23.txt`、`hyperwar-ziemke/defeat-4.txt`：0 筆 | `Paulus surrendered himself, his staff, and those troops with him but refused to give an order to XI Corps to do the same.`                                                       | 相符：僅就第 11 軍而言：兩書北口袋段落只寫 fought on／held out 與最後電報，沒有寫該軍投降及其對象、地點；Decision 只說保盧斯拒絕命令第 11 軍「照做」。 |
| 說明 2 | 2 月 2 日是由「2 月 1 日」與「次日 8 時 40 分」推得。                                                                                                              | `hyperwar-ziemke/decision-23.txt:325`<br>`hyperwar-ziemke/decision-23.txt:326`                                                                                                                                                                                | `On 1 February, Hitler called on the corps to fight to the last man`<br>`At 0840 the next morning, Army Group Don received the last message from Strecker:`                       | 相符                                                                                                                                                   |
| 說明 3 | 蘇方的數字是官方戰史轉述蘇聯戰史，兩書註腳引的是同一冊同一頁，不是獨立的計數：《Moscow to Stalingrad》寫 147,000 具屍體，《Stalingrad to Berlin》寫 147,200 死傷。 | `hyperwar-ziemke/decision-23.txt:335`<br>`hyperwar-ziemke/defeat-4.txt:217`<br>全文搜尋「IVOVSS, vol. III, p. 62」於 `hyperwar-ziemke/decision-23.txt`：1 筆<br>全文搜尋「IVOV (R), III, 62」於 `hyperwar-ziemke/defeat-4.txt`：1 筆                          | `Soviet accounts state that 147,000 German dead were counted on the battlefield`<br>`set the German casualties at 147,200 killed and wounded and over 91,000 captured`            | 相符：兩書註腳（decision-23 註 90、defeat-4 註 60）都引 IVOV(SS) vol. III p. 62。                                                                      |
| 說明 4 | 座標是約略位置。                                                                                                                                                   | —                                                                                                                                                                                                                                                             | —                                                                                                                                                                                 | 說明，不是引文：座標處理方式的說明。                                                                                                                   |

## 第一部分：7 月 17 日至 9 月 3 日（E1）

查證報告 E1，涵蓋 1942-07-17 至 09-03（報告標題：從頓河大彎曲部到兵臨城下；E1-01 的事件日期是 7 月 12 日）。以下原文放入，標題降兩級。

### E1：1942-07-17 至 09-03 事件查證（從頓河大彎曲部到兵臨城下）

#### 怎麼查的

- 整段讀過：`hyperwar-ziemke/decision-17.txt` 第 25–223 行（含第 224 行起的註腳）、`decision-19.txt` 第 1–215 行（8 月至 9 月下旬，9 月 5 日以後只讀到 9 月 30 日左右）、`defeat-3.txt` 第 1–100 行；`blau/pam20-261a.txt` 第 10011–10152 行（第 45 號指令）與 10191–10360、10660–10770 行（7 月底至 9 月初的經過）；`ru-wikisource/…227.txt.wikitext` 全文 90 行。
- 以下簡稱：D17＝`hyperwar-ziemke/decision-17.txt`（Ziemke 與 Bauer 1987，《Moscow to Stalingrad》）；D19＝`hyperwar-ziemke/decision-19.txt`；F3＝`hyperwar-ziemke/defeat-3.txt`（Ziemke 1968，《Stalingrad to Berlin》）；PAM＝`blau/pam20-261a.txt`（陸軍部 20-261a，OCR，行內有雙空格，引文照抄）；RU＝`ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext`。檔案路徑都相對於 `/tmp/pf-stalingrad-1942/fulltext/`。
- 候選清單裡的「第 16 裝甲師」「雷諾克」「沿鐵路」等細節，在這幾個檔裡查不到，各事件內逐項註明。
- 座標：Natural Earth 快取只有伏爾加格勒一筆在範圍內；其餘用 OpenStreetMap Nominatim 與維基數據（請求被節流，部分地點重試多次）。查不到的寫「查不到」。
- Ziemke 轉述蘇聯戰史或蘇軍回憶錄的地方（IVOVSS、Moskalenko、Eremenko 等）都已在各事件註明「這是 Ziemke 轉述」。

#### 結論摘要

| 編號  | 採用日期                                                                   | 等級                  | 與候選說法的主要差異                                                                              |
| ----- | -------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------- |
| E1-01 | 1942-07-12 設立；07-23 戈爾多夫接任                                        | A                     | 一致。第 21 集團軍是「原西南方面軍留下的部分」                                                    |
| E1-02 | 1942-07-17                                                                 | A                     | 一致；D17 與 F3 都說這是蘇聯文獻的起算日。兩書對「蘇軍當天在哪」說法不同（見內文）                |
| E1-03 | 1942-07-19（OKH 命令日期）；7 月 17 日夜已有「向史達林格勒方向取地」的前奏 | C                     | F3 寫 18 日、D17 寫 19–20 日，D17 註腳命令日期 19.7.42                                            |
| E1-04 | 1942-07-23                                                                 | A                     | 一致；「撞上主陣地」是 Ziemke 對德軍日報的轉述                                                    |
| E1-05 | 指令日期 07-23，送達 B 集團軍群與 A 集團軍群 07-25                         | A                     | 一致。來源另有 07-31 修改（E1-08）                                                                |
| E1-06 | 1942-07-25 反擊開始；07-28 第 4 坦克集團軍加入                             | A                     | 反擊細節來自 Ziemke 轉述 Moskalenko 回憶錄；缺油的日期 24–26 日                                   |
| E1-07 | 1942-07-28                                                                 | A                     | 一致；Ziemke 的懲戒營／連數字與俄文原文不同（見內文，建議以原文為準）                             |
| E1-08 | 1942-07-31（OKH 命令）；08-01 起生效                                       | A                     | PAM 寫是 Halder 發的命令，D17 寫「Hitler 修改」                                                   |
| E1-09 | 1942-08-01 轉向；08-03 在阿克賽河                                          | A（「沿鐵路」查不到） | 候選「沿鐵路往東北」在來源沒有明文                                                                |
| E1-10 | 1942-08-05 分設；統一指揮 08-10（D19）或 08-13（F3、IVOVSS）               | C（統一指揮日期）     | 兩書與蘇聯戰史對統一指揮日期不同                                                                  |
| E1-11 | 1942-08-07 合圍，08-11 肅清                                                | A                     | D19 說合圍第 62 集團軍主力；F3 說第 62 集團軍與第 1 坦克集團軍前出部隊。俘虜數是德軍日報          |
| E1-12 | 1942-08-15 至 08-18                                                        | A                     | D17 顯示 7 月 24 日就有這兩個蘇軍橋頭堡；D19 說近衛第 1 集團軍「重新建立」，不是「保住」          |
| E1-13 | 1942-08-21                                                                 | A                     | F3 寫第 14 裝甲軍 21 日「突出」，D19 寫 21 日是 LI 軍渡河、第 14 裝甲軍 22 日過河（C 級的小差異） |
| E1-14 | 1942-08-23（D19、PAM）；F3 推算 08-24                                      | C                     | 第 16 裝甲師、雷諾克在這幾個檔裡都查不到；轟炸 1,000 噸是 D19 引德國空軍史                        |
| E1-15 | 1942-08-26；09-16 維特斯海姆被調走                                         | A                     | 一致；F3 沒寫這段請求撤退                                                                         |
| E1-16 | 08-29 至 08-31 突破；09-03 會合                                            | C                     | 會合地點 D19 寫貢恰拉（Gonchary），F3 寫皮托姆尼克附近；方向「西北」查不到                        |
| E1-17 | 09-02 夜至 09-04 兵臨；09-05 反擊                                          | A（反擊主體有矛盾）   | D19 同一段把中間那個集團軍寫成「第 1 突擊集團軍」，與「第 1 近衛」矛盾                            |

#### E1-01. 史達林格勒方面軍設立（1942-07-12）

**候選說法**：1942-07-12 蘇軍統帥部以西南方面軍司令部設立史達林格勒方面軍（第 62、63、64 集團軍與第 21 集團軍），鐵木辛哥指揮；7 月 23 日戈爾多夫接任。

**來源說法**

- 7 月 12 日，統帥部用鐵木辛哥的西南方面軍司令部、三個預備集團軍（第 62、63、64）和原西南方面軍殘餘的第 21 集團軍組成史達林格勒方面軍〔Q1〕。
- 任務是守頓河左岸從巴甫洛夫斯克到克列茨卡亞，再沿大彎曲部內側守到頓河轉向西的地方〔Q1〕。北高加索方面軍第 51 集團軍在方面軍側翼與亞速海之間〔Q2〕。
- F3 寫法：史達林格勒方面軍取代 7 月 12 日撤銷的西南方面軍〔Q3〕。
- 7 月 23 日戈爾多夫接替鐵木辛哥任方面軍司令；他先前是第 21 集團軍司令，並曾名義上指揮第 64 集團軍幾天。月份從上文（7 月 22 日的調動）接續推出〔Q4〕。
- 另：7 月 14 日史達林格勒地區宣布進入戰時狀態，這是 Ziemke 轉述蘇聯《通俗科學概述》〔Q5〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                                                      | 支持什麼                                |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Q1   | hyperwar-ziemke/decision-17.txt:50  | “On 12 July, the Stavka created the Stalingrad Front, using Marshal Timoshenko's Headquarters, Southwest Front, and three reserve armies, Sixty-second, Sixty-third, and Sixty fourth, plus what was left of the former Southwest Front's Twenty-first Army.” | 7 月 12 日設立，組成                    |
| Q2   | hyperwar-ziemke/decision-17.txt:50  | “North Caucasus Front's Fifty-first Army was stationed on the river's left bank between Stalingrad Front's flank and the Sea of Azov.”                                                                                                                        | 第 51 集團軍位置（屬北高加索方面軍）    |
| Q3   | hyperwar-ziemke/defeat-3.txt:18     | “Stalingrad Front, which had replaced Southwest Front (disbanded on 12 July)”                                                                                                                                                                                 | F3 同樣 7 月 12 日                      |
| Q4   | hyperwar-ziemke/decision-17.txt:102 | “On the 23d, General Leytenant V. N. Gordov, who had been commanding general, Twenty-first Army and had nominally commanded Sixty-fourth Army for a few days, replaced Timoshenko as commander of Stalingrad Front.”                                          | 戈爾多夫接任                            |
| Q5   | hyperwar-ziemke/decision-17.txt:41  | “On 14 July, a state of war was declared in the Stalingrad area.”                                                                                                                                                                                             | 7 月 14 日戰時狀態（Ziemke 轉述蘇聯書） |

**與候選說法不同的地方**：幾乎一致。F3 沒有寫戈爾多夫接任。D17 的 Sixty fourth 中間少一個連字號，是原文。
**建議寫進資料的內容**：日期 1942-07-12；地點 史達林格勒（今伏爾加格勒）；標題「史達林格勒方面軍成立」；說明「統帥部以鐵木辛哥的西南方面軍司令部和第 62、63、64 集團軍等組成方面軍，負責守頓河大彎曲部。7 月 23 日戈爾多夫接任司令。」等級 A；尚未確認：成立當天司令部的所在地（來源沒寫）。
**地點座標**

| 地點                       | 經度   | 緯度   | 來源                                                       |
| -------------------------- | ------ | ------ | ---------------------------------------------------------- |
| 史達林格勒（今伏爾加格勒） | 44.498 | 48.712 | Natural Earth（ne_10m_populated_places_simple，Volgograd） |

#### E1-02. 德軍先遣隊到達博科夫斯卡亞（1942-07-17）

**候選說法**：德軍第 6 軍團兩個師的先遣隊到奇爾河上游的博科夫斯卡亞；蘇聯戰史以這一天為史達林格勒防禦戰的開始。

**來源說法**

- 7 月 17 日，保盧斯兩個師的先遣隊在只遇輕微抵抗下進入奇爾河上游的博科夫斯卡亞（Bokovskaya）〔Q1〕。
- Ziemke：蘇聯文獻把德軍 7 月 17 日出現在奇爾河當作史達林格勒防禦戰的開始〔Q2〕。
- F3：蘇聯史家把戰役起算日定在 7 月 17 日，這天史達林格勒方面軍投入新組建的第 62、64 集團軍，前進部隊在奇爾河與齊姆拉河（Tsimla）〔Q3〕。
- 以上兩處都是 Ziemke 轉述蘇聯戰史的說法，不是德方檔案。

**引文**

| 代號 | 檔案:行號                          | 逐字引文                                                                                                                                                      | 支持什麼                                                        |
| ---- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-17.txt:63 | “During the day on the 17th, advance detachments of two of Paulus' divisions after meeting only light resistance entered Bokovskaya on the upper Chir River.” | 7 月 17 日抵博科夫斯卡亞（月份由本節開頭 7 月 13 日起逐日推出） |
| Q2   | hyperwar-ziemke/decision-17.txt:64 | “The appearance of the Germans on the Chir on 17 July is taken in the Soviet literature as the beginning of the defensive battle for Stalingrad.”             | 蘇聯文獻以 7 月 17 日為起點                                     |
| Q3   | hyperwar-ziemke/defeat-3.txt:18    | “Soviet historians set the starting date of the Stalingrad battle (the battle on the Volga in post-Stalin Soviet usage) as 17 July 1942”                      | F3 同樣起算日                                                   |

**與候選說法不同的地方**：一致。兩書對蘇軍的描述略不同：D17 說第 62 集團軍在奇爾河上有警戒線、第 64 集團軍當天才剛下車；F3 說兩個集團軍的前進部隊在奇爾河上。
**建議寫進資料的內容**：日期 1942-07-17；地點 博科夫斯卡亞（Боковская，奇爾河上游）；標題「德軍先遣隊抵奇爾河上游」；說明「保盧斯第 6 軍團兩個師的先遣隊抵博科夫斯卡亞。蘇聯戰史把這一天當作史達林格勒防禦戰的起點。」等級 A；尚未確認：是哪兩個師（來源沒寫番號）。
**地點座標**

| 地點                                          | 經度   | 緯度   | 來源                                                                                                                             |
| --------------------------------------------- | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------- |
| 博科夫斯卡亞（Боковская，Ростовская область） | 41.835 | 49.229 | Nominatim（village）；維基數據 Q2038862 為 41.834、49.222。判斷：Ziemke 說「upper Chir」，此村在奇爾河上游，且是博科夫斯基區中心 |

#### E1-03. 希特勒改令第 6 軍團奪取史達林格勒（1942-07-19）

**候選說法**：1942-07-19/20 希特勒改令第 6 軍團「以大膽的高速突擊奪取史達林格勒」，並撥給 LI 軍與第 14 裝甲軍。

**來源說法**

- 7 月 17 日夜，希特勒給 B 集團軍群的命令：第 6 軍團任務不變（掩護頓河側翼），但擴充：已到博科夫斯卡亞的兩個師向東推進、佔領大彎曲部東北四分之一，並「朝史達林格勒方向取地」，使敵人難以在伏爾加河以西建立防禦〔Q1〕。D17 註腳給的命令日期是 17.7.42〔Q2〕。
- 7 月 19 日的命令：保盧斯留輕兵守頓河，「以大膽的高速突擊奪取史達林格勒」；從第 4 裝甲軍團撥給他 LI 軍（三個步兵師）與第 14 裝甲軍（兩個摩托化師一個裝甲師）〔Q3〕。D17 註腳 18 的命令日期是 19.7.42〔Q4〕。
- 該段文字出現在「19 日（雨）」的敘述之後、「20 日」之前，故定為 19–20 日〔Q3〕。
- 兩軍的位置：LI 軍在莫洛佐夫斯克東北、第 14 裝甲軍在米列羅沃以北；移交靠把 B 集團軍群分界線南移到米列羅沃—莫洛佐夫斯克一線〔Q5〕。
- F3：18 日希特勒把一個步兵軍與第 14 裝甲軍從羅斯托夫以北的集中地抽出，交給保盧斯，並命令他在蘇軍抵抗硬化之前快打史達林格勒；兩天後（20 日）第 14 裝甲軍到奇爾河，21 日取得橋頭堡，然後缺油停住〔Q6〕〔Q7〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                             | 支持什麼                  |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| Q1   | hyperwar-ziemke/decision-17.txt:68  | “by gaining ground in the direction of Stalingrad make it difficult for the enemy to build a defense west of the Volga.”             | 7 月 17 日夜的前奏命令    |
| Q2   | hyperwar-ziemke/decision-17.txt:252 | “an H. Gr. A, 17.7.42”                                                                                                               | 該命令註腳日期            |
| Q3   | hyperwar-ziemke/decision-17.txt:79  | “Paulus was to leave light security on the Don and "take possession of Stalingrad by a daring high-speed assault."”                  | 改令內容                  |
| Q4   | hyperwar-ziemke/decision-17.txt:260 | “an H. Gr. A und H. Gr. B, 19.7.42”                                                                                                  | 命令日期 19 日（註腳 18） |
| Q5   | hyperwar-ziemke/decision-17.txt:80  | “The LI Corps was northeast of Morozovsk and XIV Panzer Corps north of Millerovo.”                                                   | 兩軍當時位置              |
| Q6   | hyperwar-ziemke/defeat-3.txt:34     | “On the 18th Hitler took an infantry corps and XIV Panzer Corps out of the concentration north of Rostov”                            | F3：18 日                 |
| Q7   | hyperwar-ziemke/defeat-3.txt:35     | “In two days XIV Panzer Corps reached the Chir, and on the 21st took a bridgehead, but then it ran out of gasoline and had to stop.” | F3：20–21 日              |

**與候選說法不同的地方**：D17 的 19 日（註腳命令日期 19.7.42）與 F3 的 18 日差一天，D17 前一晚（17 日）還有一道已朝史達林格勒的前奏命令；候選的「19/20」大致對，但「LI 軍」「第 14 裝甲軍」在 D17 是同一道 19 日命令的內容。PAM 沒有這個日期，只在第 45 號指令前說 Hitler「下直接命令」把一個兩個裝甲師的裝甲軍從第 4 裝甲軍團撥給第 6 軍團〔Q8〕（沒標日期）。
**建議寫進資料的內容**：日期 1942-07-19（命令日期；D17）並註「F3 寫 18 日」；地點 史達林格勒方向（事件本身無地點，可標元首大本營：D17 寫 7 月 14 日起在文尼察，範圍外）；標題「希特勒改令第 6 軍團直取史達林格勒」；說明「19 日，希特勒命令保盧斯以高速突擊奪取史達林格勒，並從第 4 裝甲軍團撥給 LI 軍與第 14 裝甲軍。」等級 C（兩書差一天）；尚未確認：兩書日期孰是（D17 引德軍檔案編號，F3 未引來源）。
**引文（補）**

| 代號 | 檔案:行號                 | 逐字引文                                                             | 支持什麼                            |
| ---- | ------------------------- | -------------------------------------------------------------------- | ----------------------------------- |
| Q8   | blau/pam20-261a.txt:10033 | “direct order transferring one panzer corps composed of two armored” | PAM：撥一個兩個裝甲師的軍（無日期） |

**地點座標**

| 地點                                      | 經度   | 緯度   | 來源                    |
| ----------------------------------------- | ------ | ------ | ----------------------- |
| 文尼察（元首大本營 Werwolf 所在，範圍外） | 28.468 | 49.232 | Nominatim；在地圖範圍外 |
| 莫洛佐夫斯克（LI 軍位置）                 | 41.829 | 48.352 | Nominatim（town）       |
| 米列羅沃（第 14 裝甲軍位置）              | 40.397 | 48.938 | Natural Earth           |

#### E1-04. 第 6 軍團撞上主陣地、保盧斯提出奪城計畫（1942-07-23）

**候選說法**：7 月 23 日第 6 軍團在奇爾河以東撞上第 62、64 集團軍的主陣地；保盧斯提出奪城計畫（在卡拉奇兩側到頓河）。

**來源說法**

- 7 月 23 日保盧斯提出計畫：在卡拉奇（Kalach）兩側掃到頓河、順勢取橋頭堡，再用裝甲楔形隊形加兩翼步兵，跨最後 30 英里〔Q1〕。
- 同一天第 6 軍團在奇爾河以東遇到蘇軍主線；VIII 軍北邊遇到幾個步兵師，延誤四五小時；第 14 裝甲軍朝卡拉奇推進，報告前方 200 輛敵坦克並打掉 40 輛（德軍日報數字，Ziemke 加註可能高估）〔Q2〕〔Q3〕。
- 之前（17 日起）第 6 軍團一直在不知情中衝過第 62、64 集團軍的前哨〔Q2〕。
- F3：7 月 23 日的指令（即第 45 號指令）給保盧斯第 24 裝甲軍並第一次下達確定的奪城命令〔Q4〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                                     | 支持什麼                                |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Q1   | hyperwar-ziemke/decision-17.txt:103 | “On that same day, Paulus submitted his plan to take the city. He proposed to sweep to the Don on both sides of Kalach, take bridgeheads on the run, and then drive a wedge of armor flanked by infantry across the remaining thirty miles.” | 保盧斯奪城計畫                          |
| Q2   | hyperwar-ziemke/decision-17.txt:105 | “On the 23d, it did notice a change when it hit their main line east of the Chir.”                                                                                                                                                           | 撞上主線（「their」指第 62、64 集團軍） |
| Q3   | hyperwar-ziemke/decision-17.txt:105 | “The XIV Panzer Corps, bearing in toward Kalach, reported 200 enemy tanks in its path and knocked out 40 during the day.”                                                                                                                    | 德軍日報數字                            |
| Q4   | hyperwar-ziemke/defeat-3.txt:36     | “On 23 July, in the directive that sent Army Group A south into the Caucasus, Hitler gave Paulus another corps, XXIV Panzer Corps, from Fourth Panzer Army and, for the first time, a definite order to take Stalingrad.”                    | F3：同日指令與奪城命令                  |

**與候選說法不同的地方**：一致。D17 另說第 24 裝甲軍司令部與第 24 裝甲師 22 日就轉給第 6 軍團（見「部隊位置線索」表），F3 把它綁在 23 日的指令；差一天。
**建議寫進資料的內容**：日期 1942-07-23；地點 卡拉奇（頓河畔卡拉奇）以西；標題「第 6 軍團撞上蘇軍主陣地，保盧斯提出奪城計畫」；說明「第 6 軍團在奇爾河以東遇上第 62、64 集團軍的主線；保盧斯呈上計畫，要在卡拉奇兩側搶渡頓河再突進最後 30 英里。」等級 A；尚未確認：計畫的書面名稱。
**地點座標**

| 地點                    | 經度   | 緯度   | 來源                                                                                                                                                                    |
| ----------------------- | ------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 卡拉奇（Калач-на-Дону） | 43.538 | 48.682 | Nominatim（town）。判斷：Ziemke 寫 Kalach 在「頓河大彎曲部、史達林格勒以西」，且 D19 寫「Kalach to the line of the Tsaritsa River」；符合頓河畔卡拉奇，不是沃羅涅日州者 |

#### E1-05. 希特勒第 45 號指令（指令日期 1942-07-23，送達 07-25）

**候選說法**：7 月 23/25 日希特勒第 45 號指令：A 集團軍群往高加索（Edelweiss），B 集團軍群取史達林格勒（Fischreiher）。

**來源說法**

- PAM：第 45 號指令「於 7 月 23 日發出」〔Q1〕（標題行 OCR 為 “123 July 1942)”，即 23 July 1942〔Q2〕）。
- D17：指令 7 月 25 日當天送達 A、B 兩集團軍群，題為「繼續 BRAUNSCHWEIG（BLAU）作戰」〔Q3〕；註腳記指令文號與日期 23.7.42〔Q4〕。F3：7 月 23 日的指令〔Q5〕。
- A 集團軍群：EDELWEISS，三階段（先在羅斯托夫以南包圍已過河之敵，再清黑海岸並取邁科普、阿爾馬維爾，最後取格羅茲尼並沿裏海打向巴庫）〔Q6〕。
- B 集團軍群：代號 FISCHREIHER（蒼鷺），守頓河並取史達林格勒，之後沿伏爾加河向阿斯特拉罕；空軍負責「及時摧毀史達林格勒」〔Q7〕。PAM 對 B 集團軍群任務的敘述：推進史達林格勒、消滅集結之敵、封鎖頓河與伏爾加河之間的走廊〔Q8〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                              | 支持什麼                                                                                                  |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Q1   | blau/pam20-261a.txt:10042           | “was issued on 23 July.”                                                                                                                                              | 發出日 7 月 23 日（接上一行 “Directive No. 45, dealing with the continuation of the summer of-fensive,”） |
| Q2   | blau/pam20-261a.txt:10011           | “Directive No. 45 123 July 1942)”                                                                                                                                     | 標題日期（OCR 雜訊）                                                                                      |
| Q3   | hyperwar-ziemke/decision-17.txt:115 | “During the day on the 25th, Directive 45 reached Army Groups A and B.”                                                                                               | 送達日 7 月 25 日                                                                                         |
| Q4   | hyperwar-ziemke/decision-17.txt:277 | “Weisung Nr. 45 fuer die Fortsetzung der Operation "BRAUNSCHWEIG," 23.7.42”                                                                                           | 指令日期 23.7.42                                                                                          |
| Q5   | hyperwar-ziemke/defeat-3.txt:36     | “On 23 July, in the directive that sent Army Group A south into the Caucasus”                                                                                         | F3：7 月 23 日                                                                                            |
| Q6   | hyperwar-ziemke/decision-17.txt:117 | “What had been BLAU IV was for the first time spelled out, and it was assigned to Army Group A as Operation EDELWEISS.”                                               | A 集團軍群 EDELWEISS                                                                                      |
| Q7   | hyperwar-ziemke/decision-17.txt:125 | “Under the code name FISCHREIHER ("heron"), Army Group B would retain the two missions it already had, namely, to defend the line of the Don and to take Stalingrad.” | B 集團軍群 FISCHREIHER                                                                                    |
| Q8   | blau/pam20-261a.txt:10088           | “B was to advance toward Stalingrad, destroy the Russian forces as-”                                                                                                  | PAM：B 集團軍群任務                                                                                       |

**與候選說法不同的地方**：候選的「23/25」都對：23 日是指令日期，25 日是 D17 說的送達日；PAM 沒有寫送達日。PAM 沒有 EDELWEISS／FISCHREIHER 代號（只有 D17 有）。
**建議寫進資料的內容**：日期 1942-07-23（指令）；地點 元首大本營（文尼察，範圍外）；標題「第 45 號指令：兵分兩路」；說明「7 月 23 日發出、25 日送達兩集團軍群：A 集團軍群取高加索，B 集團軍群守頓河並取史達林格勒。」等級 A；尚未確認：25 日是德軍哪一級的收到日（D17 沒說）。
**地點座標**

| 地點   | 經度   | 緯度   | 來源              |
| ------ | ------ | ------ | ----------------- |
| 文尼察 | 28.468 | 49.232 | Nominatim；範圍外 |

#### E1-06. 蘇軍第 1 坦克集團軍在卡拉奇橋頭堡反擊；第 14 裝甲軍缺油（1942-07-25）

**候選說法**：7 月 25 日蘇軍第 1 坦克集團軍（莫斯卡連科）在卡拉奇橋頭堡反擊，28 日第 4 坦克集團軍加入；第 14 裝甲軍缺油。

**來源說法**

- 莫斯卡連科 7 月 25 日開始反擊，華西列夫斯基以統帥部代表在場；第 1 坦克集團軍有第 13、第 28 坦克軍（約 300 輛多）加一個步兵師；第 4 坦克集團軍（克魯琴金）28 日帶一個坦克軍加入〔Q1〕〔Q2〕。這是 Ziemke 轉述莫斯卡連科回憶錄（D17 註腳 40）。
- 德軍這一側：24 日第 14 裝甲軍油用完，第 6 軍團日報只寫「鞏固」〔Q3〕；25 日 60 輛蘇軍坦克切斷其後路，第 3、第 60 摩托化師被約 200 輛纏住，參謀長說「暫時出現某種危機」〔Q4〕。26 日保盧斯把卡拉奇周圍的前鋒收回〔Q5〕。
- 德軍的坦克數：第 14 裝甲軍在 7 月最後八天自稱打掉 482 輛，整個軍團聲稱超過 600；Ziemke 註：蘇軍戰史證實那裡有強大坦克部隊，但沒有德軍說的那麼多〔Q6〕〔Q7〕。
- F3：第 6 軍團 25 日以前清掉大彎曲部，只剩兩個據點；然後缺油缺彈停住〔Q8〕；統帥部投入新組建的第 1 與第 4 坦克集團軍〔Q9〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                     | 支持什麼                            |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Q1   | hyperwar-ziemke/decision-17.txt:193 | “General Mayor K. S. Moskalenko, who had taken command of First Tank Army three days before, began the counterattack on 25 July, with General Vasilevskiy present as Stavka representative.” | 25 日反擊（Ziemke 轉述 Moskalenko） |
| Q2   | hyperwar-ziemke/decision-17.txt:193 | “Fourth Tank Army, under General Mayor V. D. Kruchenkin, joined in on the 28th with one tank corps.”                                                                                         | 28 日第 4 坦克集團軍加入            |
| Q3   | hyperwar-ziemke/decision-17.txt:105 | “because XIV Panzer Corps ran out of motor fuel”                                                                                                                                             | 24 日第 14 裝甲軍缺油               |
| Q4   | hyperwar-ziemke/decision-17.txt:109 | “The army chief of staff told the army group operations chief, "For the moment a certain crisis has developed."”                                                                             | 25 日德軍「危機」                   |
| Q5   | hyperwar-ziemke/decision-17.txt:133 | “Paulus had to pull his spearhead around Kalach back on the 26th.”                                                                                                                           | 26 日收回前鋒                       |
| Q6   | hyperwar-ziemke/decision-17.txt:191 | “The tally of XIV Panzer Corps alone ran to 482 tanks knocked out in the last eight days of the month, and the total Sixth Army claimed was well over 600.”                                  | 德軍自稱戰果                        |
| Q7   | hyperwar-ziemke/decision-17.txt:193 | “The Soviet accounts confirm that strong tank forces were in the Kalach bridgehead, but not as many tanks as Sixth Army claimed.”                                                            | Ziemke：蘇軍戰史證實但數字較少      |
| Q8   | hyperwar-ziemke/defeat-3.txt:38     | “Then the army stopped, having run low on gasoline and nearly out of ammunition.”                                                                                                            | F3：缺油缺彈                        |
| Q9   | hyperwar-ziemke/defeat-3.txt:43     | “In the meantime the Stavka had committed the newly formed First and Fourth Tank Armies against Sixth Army.”                                                                                 | F3：兩個坦克集團軍                  |

**與候選說法不同的地方**：基本一致。缺油日期：D17 寫 24 日開始，F3 寫「21 日取得橋頭堡後缺油」（Q7 於 E1-03）；兩書指的是不同階段，並不矛盾。莫斯卡連科的指揮權日期（22 日接任）是 Ziemke 轉述。
**建議寫進資料的內容**：日期 1942-07-25；地點 卡拉奇橋頭堡（頓河畔卡拉奇一帶）；標題「蘇軍第 1 坦克集團軍在卡拉奇橋頭堡反擊」；說明「莫斯卡連科的第 1 坦克集團軍 25 日開始反擊，28 日第 4 坦克集團軍加入；德軍第 6 軍團則缺油缺彈，第 14 裝甲軍停在卡拉奇前。」等級 A（反擊的細節為轉述蘇聯回憶錄）；尚未確認：蘇軍坦克實數（只有 Moskalenko「三百多輛」一說）。
**地點座標**

| 地點                                        | 經度   | 緯度   | 來源                                                                                                                               |
| ------------------------------------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| 卡拉奇                                      | 43.538 | 48.682 | Nominatim（見 E1-04 判斷理由）                                                                                                     |
| 下奇爾斯卡亞（Нижнечирская，今 Нижний Чир） | 43.086 | 48.360 | 維基數據 Q963271（Нижний Чир，станица）。判斷：D17 說橋頭堡「from Kalach to Nizhne Chirskaya」，此地在奇爾河口附近、卡拉奇西南偏西 |

#### E1-07. 第 227 號命令「一步也不許後退」（1942-07-28）

**候選說法**：7 月 28 日史達林簽署第 227 號命令「一步也不許後退」（懲戒營、督戰隊）。

**來源說法**

- D17：7 月 28 日史達林以國防人民委員身分簽署第 227 號命令，通稱「Ni shagu nazad!」〔Q1〕。D17 說蘇聯文獻沒有全文，德軍檔案裡留有全文，並譯出部分〔Q2〕。
- PAM：Stalin 的命令（每個官兵必須戰到底、不得退讓）顯示蘇聯統帥部意識到情況嚴重〔Q3〕（PAM 放在 7 月 29–30 日的敘述裡，沒標命令日期）。
- 俄文原文（維基文庫轉錄，附 RGVA 檔案出處）：頁首欄位寫日期 1942 年 7 月 28 日〔Q4〕；「Ни шагу назад!」〔Q5〕；方面軍設一至三個懲戒營（每營 800 人）〔Q6〕；集團軍設 3–5 個「заградительных отряда」（督戰隊／阻擋支隊，各約 200 人，部署在不穩定師的後方，對恐慌者與怯戰者就地槍決）〔Q7〕；集團軍設 5–10 個懲戒連（每連 150–200 人）〔Q8〕。
- 原文也寫：德軍在冬季撤退後設了懲戒連、懲戒營與「заградительные отряды」，「不應向敵人學習嗎」〔Q9〕。

**引文**

| 代號 | 檔案:行號                                                       | 逐字引文                                                                                                                                 | 支持什麼                                                           |
| ---- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Q1   | hyperwar-ziemke/decision-17.txt:151                             | “On 28 July, Stalin, as people's commissar of defense, signed Order No. 227.”                                                            | 7 月 28 日簽署                                                     |
| Q2   | hyperwar-ziemke/decision-17.txt:159                             | “The Soviet accounts do not give the whole Ni shagu nazad! order. A full text has survived in the German records, however.”              | 全文來自德軍檔案                                                   |
| Q3   | blau/pam20-261a.txt:10230                                       | “Stalin's order, that every officer and enlisted”                                                                                        | PAM 旁證（無日期；下一行接 “man would have to fight to the end…”） |
| Q4   | ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:3  | “ДЕНЬ = 28”                                                                                                                              | 日期欄 28 日（4、5 行為月 7、年 1942）                             |
| Q5   | ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:24 | “Ни шагу назад! Таким теперь должен быть наш главный призыв.”                                                                            | 命令名稱                                                           |
| Q6   | ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:62 | “сформировать в пределах фронта от одного до трёх (смотря по обстановке) штрафных батальона (по 800 человек)”                            | 懲戒營：一至三個、每個 800 人                                      |
| Q7   | ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:68 | “хорошо вооружённых заградительных отряда (до 200 человек в каждом)”                                                                     | 督戰隊                                                             |
| Q8   | ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:70 | “сформировать в пределах армии от пяти до десяти (смотря по обстановке) штрафных рот (от 150 до 200 человек в каждой)”                   | 懲戒連：5–10 個                                                    |
| Q9   | ru-wikisource/Приказ_НКО_СССР_от_28.07.1942_227.txt.wikitext:50 | “Не следует ли нам поучиться в этом деле у наших врагов, как учились в прошлом наши предки у врагов и одерживали потом над ними победу?” | 原文向德軍學做法                                                   |
| Q10  | hyperwar-ziemke/decision-17.txt:173                             | “In each front area, from one to three punishment battalions of five hundred men each are to be created.”                                | Ziemke 譯文：每營 500 人                                           |
| Q11  | hyperwar-ziemke/decision-17.txt:179                             | “In each army area three to five punishment companies of one hundred fifty to two hundred men are to be created”                         | Ziemke 譯文：3–5 個連                                              |

**與候選說法不同的地方**：事件與日期（7 月 28 日）一致。數字有 C 級差異：Ziemke 引的德軍檔案譯文寫懲戒營「每營五百人」（Q10）、懲戒連「每集團軍三到五個」（Q11）；俄文原文是每營 800 人（Q6）、每集團軍 5 到 10 個連（Q8）。督戰隊「3–5 個、約 200 人」兩邊一致（Q7 與 D17:177）。建議以俄文原文為準，並註明「德軍檔案譯文與原文數字不同」。
**建議寫進資料的內容**：日期 1942-07-28；地點 莫斯科（來源沒寫簽署地點；這裡填「蘇軍統帥部，所在地來源未載」）；標題「第 227 號命令：一步也不許後退」；說明「史達林簽署命令，要求不得無令後退，並設懲戒營、懲戒連與部署在不穩定部隊後方的督戰隊。」等級 A；尚未確認：簽署當天的實際地點。
**地點座標**：來源沒有簽署地點，不填座標。

#### E1-08. 希特勒修改指令，第 4 裝甲軍團改隸 B 集團軍群（1942-07-31）

**候選說法**：7 月 31 日希特勒修改指令，把第 4 裝甲軍團（霍特）司令部與三個軍撥給 B 集團軍群，從南面打向史達林格勒。

**來源說法**

- D17：7 月 31 日，希特勒修改第 45 號指令：第 4 裝甲軍團司令部連同第 48 裝甲軍、第 4 軍、羅馬尼亞第 6 軍改隸 B 集團軍群；B 集團軍群任務不變〔Q1〕。第 4 裝甲軍團因此被一分為二：霍特帶司令部與三個軍北上，第 40 裝甲軍隨第 1 裝甲軍團南下〔Q2〕。
- 註腳：命令為 OKH 文號、日期 31.7.42〔Q3〕。
- PAM：7 月 31 日「Haider」（OCR 錯字，應為 Halder）下令給 A、B 兩集團軍群，確認第 4 裝甲軍團的移交；8 月 1 日起第 4 裝甲軍團（兩個德國軍加一個羅馬尼亞軍，共八個師加軍與軍團直屬部隊）移出高加索戰線轉入史達林格勒作戰〔Q4〕〔Q5〕。
- F3：月底（31 日）希特勒命令霍特在齊姆良斯卡亞轉向，沿頓河東岸從南面打史達林格勒；只給第 48 裝甲軍、一個步兵軍與一個羅馬尼亞軍；距離 120 英里〔Q6〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                        | 支持什麼                 |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Q1   | hyperwar-ziemke/decision-17.txt:214 | “During the day on the 31st, Hitler revised Directive 45.”                                                                                                                                                                      | 7 月 31 日修改           |
| Q2   | hyperwar-ziemke/decision-17.txt:216 | “Hoth would take his headquarters and three corps north toward Stalingrad.”                                                                                                                                                     | 霍特帶司令部與三個軍北上 |
| Q3   | hyperwar-ziemke/decision-17.txt:313 | “an H. Gr. A und H. Gr. B, 31.7.42”                                                                                                                                                                                             | 註腳 44 的命令日期       |
| Q4   | blau/pam20-261a.txt:10234           | “On 31 July Haider sent an order to Army Groups A and B in which”                                                                                                                                                               | PAM：31 日 OKH 命令      |
| Q5   | blau/pam20-261a.txt:10257           | “On 1 August the Fourth Panzer Army with two German and one”                                                                                                                                                                    | 8 月 1 日起轉入          |
| Q6   | hyperwar-ziemke/defeat-3.txt:41     | “On the last day of the month Hitler, still tinkering, ordered Generaloberst Hermann Hoth's Fourth Panzer Army to do an aboutface at Tsymlyanskaya and strike toward Stalingrad from the south along the east bank of the Don.” | F3：31 日向史達林格勒    |

**與候選說法不同的地方**：一致。發令者 D17、F3 寫希特勒，PAM 寫 Halder（OKH 文號）；本質上是同一道 OKH 命令。軍的名稱：D17 的是第 48 裝甲軍、第 4 軍、羅馬尼亞第 6 軍（候選的「三個軍」吻合）。
**建議寫進資料的內容**：日期 1942-07-31；地點 齊姆良斯卡亞橋頭堡（霍特所在）；標題「第 4 裝甲軍團轉隸 B 集團軍群，改從南面打向史達林格勒」；說明「31 日命令把霍特的司令部與第 48 裝甲軍、第 4 軍、羅馬尼亞第 6 軍撥給 B 集團軍群；8 月 1 日起生效。」等級 A；尚未確認：誰是實際簽署者（希特勒或哈爾德）。
**地點座標**

| 地點                           | 經度   | 緯度   | 來源                                                                                 |
| ------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------ |
| 齊姆良斯卡亞（今日齊姆良斯克） | 42.095 | 47.647 | 維基數據 Q197637（城市）。舊址位置未查到，取今日同名聚落（舊址是否被水庫淹沒未核實） |

#### E1-09. 第 4 裝甲軍團從齊姆良斯卡亞向東北：科捷利尼科沃與阿克賽河（1942-08-01 至 08-03）

**候選說法**：8 月 1–3 日第 4 裝甲軍團從齊姆良斯卡亞橋頭堡沿鐵路往東北，到科捷利尼科沃與阿克賽河。

**來源說法**

- 8 月 1 日，第 4 裝甲軍團從齊姆良斯基與列蒙特納亞（Remontnaya）往東北轉；兩天後（8 月 3 日）在科捷利尼科沃附近俘獲數列滿載的蘇軍運兵列車，先遣隊到達史達林格勒東南 60 英里的阿克賽河，遇上楚伊科夫（代理第 64 集團軍司令）編成的史達林格勒方面軍南集群〔Q1〕。
- 7 月 30–31 日該軍團已越過薩爾斯克—史達林格勒鐵路於普羅列塔爾斯卡亞與列蒙特納亞（Remontnaya）〔Q2〕。
- F3：霍特要「沿頓河東岸」從南面打史達林格勒；從齊姆良斯卡亞到史達林格勒 120 英里〔Q3〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                   | 支持什麼              |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:8   | “Fourth Panzer Army turned northeast from Tsimlyanskiy and Remontnaya on 1 August.”                                        | 8 月 1 日轉向東北     |
| Q1b  | hyperwar-ziemke/decision-19.txt:8   | “the advance detachments of General Hoth's Fourth Panzer Army were on the Aksay River sixty miles southeast of Stalingrad” | 8 月 3 日在阿克賽河   |
| Q2   | hyperwar-ziemke/decision-17.txt:185 | “Fourth Panzer Army crossed the Salsk-Stalingrad railroad at Prolyetarskaya and Remontnaya.”                               | 7 月 30–31 日越過鐵路 |
| Q3   | hyperwar-ziemke/defeat-3.txt:41     | “The distance from Tsymlyanskaya to Stalingrad was 120 miles.”                                                             | F3：距離              |

**與候選說法不同的地方**：候選的「沿鐵路往東北」在 D17、D19、F3 裡都沒有明文——來源只說「轉向東北」與「越過薩爾斯克—史達林格勒鐵路」。「科捷利尼科沃」來源寫的是「在科捷利尼科沃附近」俘獲列車（Q1 前半），不是「到科捷利尼科沃」。阿克賽河指哪條不確定：Nominatim 有兩條同名河，阿克賽庫爾莫亞爾斯基（Аксай Курмоярский，約 43.3–43.6 E、47.6–47.7 N，流經科捷利尼科沃區）與阿克賽葉薩烏洛夫斯基（Аксай Есауловский，約 44.0–44.2 E、48.0–48.2 N，奧克佳布里斯基區，在阿布加涅羅沃附近）。來源只寫「史達林格勒東南 60 英里」，兩條都對不上（後者距伏爾加格勒約 40 英里偏南偏西），座標不填。
**建議寫進資料的內容**：日期 1942-08-03（到達阿克賽河）；地點 科捷利尼科沃一帶；標題「第 4 裝甲軍團從南面逼近」；說明「8 月 1 日霍特轉向東北，3 日前鋒到達史達林格勒東南約 60 英里的阿克賽河，遇到楚伊科夫的南集群。」等級 A；尚未確認：阿克賽河是哪一條、是否沿鐵路。
**地點座標**

| 地點                         | 經度   | 緯度   | 來源                                                                                                                                                     |
| ---------------------------- | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 科捷利尼科沃（Котельниково） | 43.133 | 47.633 | 維基數據 Q155426（城市）；車站 43.141、47.630（Q4235967）。判斷：D19 說列車在此被俘、位於史達林格勒南偏西，吻合                                          |
| 阿克賽河                     | 不填   | 不填   | 同名河兩條（庫爾莫亞爾斯基、葉薩烏洛夫斯基），來源未指明；Nominatim 取得，僅作參考                                                                       |
| 列蒙特納亞（Ремонтное）      | 43.656 | 46.561 | Nominatim（town，Ремонтненский район）；緯度 46.561 在地圖範圍外（南界 47.0）。來源只說 Remontnaya 在薩爾斯克—史達林格勒鐵路上，是否即此地未用鐵路圖核實 |

#### E1-10. 蘇軍分設東南方面軍（1942-08-05）與之後指揮關係

**候選說法**：8 月 5 日蘇軍把史達林格勒方面軍一分為二，另設東南方面軍（葉廖緬科）；之後的指揮關係怎麼變。

**來源說法**

- 8 月 1 日夜葉廖緬科被召到克里姆林宮，史達林告訴他要把史達林格勒方面軍分成史達林格勒方面軍與東南方面軍；次日在總參謀部得知兩方面軍分界線從卡拉奇到察里察河（Tsaritsa，從市區中央東流）〔Q1〕。葉廖緬科建議整個市區歸一個方面軍，被史達林與華西列夫斯基否決〔Q2〕。這是 D19 轉述 Eremenko 回憶錄（註腳 3）。
- 分設於 8 月 5 日生效〔Q3〕；F3 同為 8 月 5 日，並說用意是縮小指揮幅度〔Q4〕。
- 編成：戈爾多夫（史達林格勒方面軍）：第 63、21、62 集團軍與第 4 坦克集團軍；葉廖緬科（東南方面軍）：第 64、57、51 集團軍與預備隊來的近衛第 1 集團軍；第 1 坦克集團軍撤銷，司令部成東南方面軍參謀部核心，餘部併入第 62 集團軍〔Q5〕。兩方面軍司令部都在史達林格勒〔Q6〕。
- 之後：8 月 9 日華西列夫斯基通話，史達林決定兩方面軍都歸葉廖緬科；葉廖緬科 10 日接掌，赫魯雪夫任兩方面軍的政治委員（D19）〔Q7〕〔Q8〕。F3：10 日統帥部「反過來」，讓史達林格勒方面軍隸屬東南方面軍司令部；12 日華西列夫斯基到場協調；13 日葉廖緬科統轄兩方面軍，兩位方面軍司令為副手〔Q9〕。D19 註腳：蘇聯《第二次世界大戰史》（IVOVSS）給的任命日期是 8 月 13 日〔Q10〕。
- D19：9 月 28 日兩方面軍改名（頓河方面軍由羅科索夫斯基接掌，東南方面軍改稱史達林格勒方面軍）；F3 同〔Q11〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                           | 支持什麼                        |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:13  | “Stalin told Eremenko that Stalingrad Front was being divided into two fronts, Stalingrad and Southeast”                                           | 一分為二，8 月 1 日夜通知       |
| Q2   | hyperwar-ziemke/decision-19.txt:13  | “Eremenko suggested it might have been better to assign the entire city to one front or the other”                                                 | 分界線切過市區                  |
| Q3   | hyperwar-ziemke/decision-19.txt:15  | “The realignment took effect on 5”                                                                                                                 | 8 月 5 日生效（下接 “August.”） |
| Q4   | hyperwar-ziemke/defeat-3.txt:54     | “On 5 August, to reduce the span of control, the Stavka had created the Southeast Front out of the southern half of Stalingrad Front.”             | F3：8 月 5 日                   |
| Q5   | hyperwar-ziemke/decision-19.txt:25  | “Eremenko acquired Sixty-fourth, Fifty-seventh, and Fifty-first Armies plus First Guards Army, which was being brought out of the Stavka reserve.” | 東南方面軍編成                  |
| Q6   | hyperwar-ziemke/decision-19.txt:26  | “The headquarters of both fronts were situated in Stalingrad.”                                                                                     | 司令部都在史達林格勒            |
| Q7   | hyperwar-ziemke/decision-19.txt:36  | “Stalin had decided to put Stalingrad and Southeast Fronts under Eremenko.”                                                                        | 8 月 9 日決定統一               |
| Q8   | hyperwar-ziemke/decision-19.txt:38  | “Eremenko took command on the 10th, with Khrushchev as his political officer for both fronts.”                                                     | D19：10 日接掌                  |
| Q9   | hyperwar-ziemke/defeat-3.txt:54     | “on the 13th it put Yeremenko in command of both fronts, with Khrushchev as member of the Military Council”                                        | F3：13 日                       |
| Q10  | hyperwar-ziemke/decision-19.txt:245 | “See also IVOVSS, vol. II, p. 432, which gives 13 August as the date of Eremenko's appointment.”                                                   | 蘇聯戰史也是 13 日              |
| Q11  | hyperwar-ziemke/decision-19.txt:211 | “Eremenko relinquished his double command but kept Southeast Front, which, renamed, became Stalingrad Front.”                                      | 9 月 28 日改名後                |

**與候選說法不同的地方**：8 月 5 日分設一致（A）。統一指揮日期：D19 寫 8 月 10 日接掌（Q8），F3 與 IVOVSS 寫 13 日（Q9、Q10）；F3 另寫 10 日統帥部讓史達林格勒方面軍隸屬東南方面軍。建議資料寫「8 月 10–13 日」並同時列兩說（C）。
**建議寫進資料的內容**：日期 1942-08-05；地點 史達林格勒；標題「東南方面軍成立」；說明「統帥部把史達林格勒方面軍南半部劃出，另設葉廖緬科的東南方面軍；分界線從卡拉奇到察里察河。幾天後兩方面軍合歸葉廖緬科指揮。」等級 A（分設）；C（統一指揮日期）；尚未確認：統一指揮的正式命令日期。
**地點座標**

| 地點                       | 經度   | 緯度   | 來源          |
| -------------------------- | ------ | ------ | ------------- |
| 史達林格勒（兩司令部所在） | 44.498 | 48.712 | Natural Earth |
| 卡拉奇（分界線西端）       | 43.538 | 48.682 | Nominatim     |

#### E1-11. 卡拉奇以西合圍第 62 集團軍一部（1942-08-07 至 08-11）

**候選說法**：8 月 7–11 日第 6 軍團在卡拉奇以西合圍第 62 集團軍一部（德方稱俘約 5 萬人）。

**來源說法**

- D19：7 日早晨第 14、第 24 裝甲軍從東北與西南緊貼頓河攻入卡拉奇橋頭堡，傍晚會合，困住第 62 集團軍主力；連同 LI 軍步兵再用四天肅清（即約 11 日）；俘虜近五萬〔Q1〕。F3：7 日傍晚前包圍第 62 集團軍與第 1 坦克集團軍的前出部隊；四天肅清，俘 5 萬〔Q2〕。
- 俘虜數字出處：D19 註腳 5 引第 6 軍團戰時日誌（AOK 6 KTB）〔Q3〕——是德軍的說法。
- 蘇軍說法：Moskalenko（D19 註腳 5）說第 1 坦克集團軍 7 日把部隊交給第 62 集團軍〔Q4〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                           | 支持什麼                                             |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:32  | “Their points had contact by late afternoon, and they had trapped the main body of Sixty-second Army.”                                                                                             | 7 日傍晚合圍                                         |
| Q1b  | hyperwar-ziemke/decision-19.txt:32  | “eventually tallying nearly fifty thousand prisoners.”                                                                                                                                             | 近 5 萬俘虜                                          |
| Q2   | hyperwar-ziemke/defeat-3.txt:52     | “Sixth Army attacked the strongest of the bridgeheads, the one west of Kalach, on 7 August, and before the day ended had encircled the forward elements of Sixty-second Army and First Tank Army.” | F3：7 日                                             |
| Q2b  | hyperwar-ziemke/defeat-3.txt:52     | “In the next four days it mopped up the pocket, taking 50,000 prisoners”                                                                                                                           | F3：4 日肅清，5 萬                                   |
| Q3   | hyperwar-ziemke/decision-19.txt:239 | “AOK 6, Ia Kriegstagebuch Nr. 13, 7-15 Aug 42”                                                                                                                                                     | 數字出處：德軍第 6 軍團作戰日誌                      |
| Q4   | hyperwar-ziemke/decision-19.txt:239 | “In Moskalenko's account, Headquarters, First Tank Army turned over its troops to Sixty-second Army during the day on the 7th”                                                                     | 蘇軍說法：第 1 坦克集團軍 7 日把部隊交給第 62 集團軍 |

**與候選說法不同的地方**：一致（「第 62 集團軍一部」較貼 F3，D19 寫「主力」）。8 月 11 日是由「7 日加四天」推出，來源沒有直接寫 11 日。俘虜數只有德軍自己的說法，蘇方數字未取得。
**建議寫進資料的內容**：日期 1942-08-07（合圍），08-11（肅清）；地點 卡拉奇以西；標題「卡拉奇以西包圍戰」；說明「德軍第 14、第 24 裝甲軍從兩側夾擊，7 日傍晚合圍；之後四天清除口袋，德方稱俘約 5 萬人。」等級 A；尚未確認：蘇方的損失數字。
**地點座標**

| 地點   | 經度   | 緯度   | 來源      |
| ------ | ------ | ------ | --------- |
| 卡拉奇 | 43.538 | 48.682 | Nominatim |

#### E1-12. 清除頓河彎曲部東北角；蘇軍橋頭堡（1942-08-15 至 08-18）

**候選說法**：8 月 15–18 日第 6 軍團清除頓河彎曲部東北角；蘇軍在克列緬斯卡亞—西羅京斯卡亞保住橋頭堡（近衛第 1 集團軍）。

**來源說法**

- 8 月 11 日保盧斯命令第 14、第 24 裝甲軍北移，清除大彎曲部的「東北角」並取橋頭堡〔Q1〕。第 4 坦克集團軍與第 21 集團軍當時仍守著克列茨卡亞到佩斯科瓦特卡（Peskovatka）的橋頭堡線〔Q2〕。
- 15 日保盧斯發動攻擊；兩天內（約 17 日）第 14、24 裝甲軍清除整個頓河環，第 8 軍在特列霍斯特羅夫斯卡亞（Trekhostrovskaya）附近取兩個小橋頭堡〔Q3〕。
- 近衛第 1 集團軍（莫斯卡連科）16 日第一個師渡河，18 日「重建」從克列緬斯卡亞到西羅京斯卡亞的 20 英里橋頭堡〔Q4〕。
- 這兩個蘇軍橋頭堡 7 月 24 日就存在（D17）〔Q5〕。保盧斯後來沒能消除它們，蘇軍反而擴大〔Q6〕。
- F3：8 月 18 日第 6 軍團已在頓河上有橋頭堡，但進攻消耗大〔Q7〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                           | 支持什麼                |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:34  | “On the 11th, Paulus ordered XIV and XXIV Panzer Corps to shift north, clean out the "northeast corner" of the Don bend, and get bridgeheads there for the advance to Stalingrad.” | 8 月 11 日命令          |
| Q2   | hyperwar-ziemke/decision-19.txt:34  | “Fourth Tank and Twenty-first Armies were still holding a bridgehead line from Kletskaya to Peskovatka across the northeastern loop of the Don bend.”                              | 蘇軍橋頭堡線            |
| Q3   | hyperwar-ziemke/decision-19.txt:45  | “In two days, XIV and XXIV Panzer Corps cleared the entire loop of the Don, and VIII Corps took two small bridgeheads near Trekhostrovskaya.”                                      | 15–17 日清除            |
| Q4   | hyperwar-ziemke/decision-19.txt:45  | “by the 18th, he had reestablished a twenty-mile-long bridgehead from Kremenskaya to Sirotinskaya.”                                                                                | 近衛第 1 集團軍的橋頭堡 |
| Q5   | hyperwar-ziemke/decision-17.txt:105 | “except for a Soviet bridgehead at Serafimovich and another around Kremenskaya and Sirotinskaya.”                                                                                  | 7 月 24 日已有          |
| Q6   | hyperwar-ziemke/decision-19.txt:196 | “Although he had not been able to eliminate the Soviet bridgeheads at Kremenskaya-Sirotinskaya or at Serafimovich and the Russians had in fact expanded them substantially”        | 橋頭堡終未消除          |
| Q7   | hyperwar-ziemke/defeat-3.txt:56     | “By 18 August Sixth Army had bridgeheads across the Don”                                                                                                                           | F3：18 日               |

**與候選說法不同的地方**：候選「保住」：D19 寫「重新建立」（reestablished），並非一直未丟。其餘一致。
**建議寫進資料的內容**：日期 1942-08-15（攻擊起）；地點 頓河大彎曲部東北角（克列茨卡亞—特列霍斯特羅夫斯卡亞）；標題「第 6 軍團清除頓河大彎曲部東北角」；說明「第 14、24 裝甲軍兩天內清出頓河環，但蘇軍近衛第 1 集團軍在克列緬斯卡亞—西羅京斯卡亞重建 20 英里的橋頭堡，成為日後第 6 軍團北翼的威脅。」等級 A；尚未確認：近衛第 1 集團軍各師的番號。
**地點座標**

| 地點                                   | 經度   | 緯度   | 來源                                                                                                                        |
| -------------------------------------- | ------ | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| 克列茨卡亞（Клетская）                 | 43.059 | 49.312 | Nominatim（village）。判斷：Ziemke 把它放在頓河大彎曲部北端，位置吻合                                                       |
| 克列緬斯卡亞（Кременская）             | 43.455 | 49.479 | Nominatim（village）。判斷：同上，克列茨基區                                                                                |
| 西羅京斯卡亞（Сиротинская）            | 43.672 | 49.258 | Nominatim（village，伊洛夫林斯基區）                                                                                        |
| 特列霍斯特羅夫斯卡亞（Трёхостровская） | 43.923 | 49.094 | Nominatim（village）                                                                                                        |
| 佩斯科瓦特卡（Песковатка）             | 43.812 | 48.913 | Nominatim（village，戈羅季謝區）。判斷：另有數條同名河在頓河上游（約 41.5 E、50.1 N），不是這裡的村；此村在頓河大彎曲部東北 |
| 謝拉菲莫維奇（Серафимович）            | 42.733 | 49.584 | Nominatim（town）                                                                                                           |

#### E1-13. LI 軍在韋爾佳奇附近渡過頓河（1942-08-21）

**候選說法**：8 月 21 日 LI 軍在韋爾佳奇附近渡過頓河建立橋頭堡。

**來源說法**

- 8 月 21 日早晨 LI 軍向東攻擊，朝韋爾佳奇（Vertyachiy）渡過頓河，出敵不意，數小時內取得約 3×5 英里的橋頭堡；次日清晨工兵架好兩座 20 噸橋，第 14 裝甲軍坦克過河〔Q1〕。
- F3 沒提到韋爾佳奇，只說 21 日第 14 裝甲軍「突出」，三日後到伏爾加河〔Q2〕。

**引文**

| 代號 | 檔案:行號                          | 逐字引文                                                                                                                                                                                       | 支持什麼                 |
| ---- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Q1   | hyperwar-ziemke/decision-19.txt:47 | “on the morning of the 21st, LI Corps attacking east across the Don toward Vertyachiy took the Russians completely by surprise and in a few hours carved out a three-by-five-mile bridgehead.” | 8 月 21 日橋頭堡         |
| Q1b  | hyperwar-ziemke/decision-19.txt:47 | “By daylight the next morning, the engineers had thrown up two twenty-ton bridges and XIV Panzer Corps' tanks were rolling across.”                                                            | 22 日第 14 裝甲軍過河    |
| Q2   | hyperwar-ziemke/defeat-3.txt:60    | “On the 21st, XIV Panzer Corps broke out and in three days drove a slender spearhead through to the Volga north of Stalingrad.”                                                                | F3：21 日（與 D19 不同） |

**與候選說法不同的地方**：日期 8 月 21 日一致。F3 把 21 日說成第 14 裝甲軍「突出」並推算 24 日到伏爾加河；D19 的是 LI 軍 21 日渡河、第 14 裝甲軍 22 日過河、23 日突出。建議以 D19 為準（C）。「韋爾佳奇」是 Vertyachiy（Вертячий）。
**建議寫進資料的內容**：日期 1942-08-21；地點 韋爾佳奇附近的頓河渡口；標題「LI 軍在韋爾佳奇渡過頓河」；說明「LI 軍趁蘇軍不備渡過頓河，取得 3×5 英里的橋頭堡；隔天兩座橋架好，第 14 裝甲軍的坦克開始過河。」等級 A；尚未確認：蘇軍當面的是哪支部隊。
**地點座標**

| 地點                 | 經度   | 緯度   | 來源                                                                                     |
| -------------------- | ------ | ------ | ---------------------------------------------------------------------------------------- |
| 韋爾佳奇（Вертячий） | 43.911 | 48.945 | Nominatim（village，戈羅季謝區）。判斷：位於頓河河灣東北角，與 Ziemke 敘述的渡河位置一致 |

#### E1-14. 第 14 裝甲軍一天衝到伏爾加河；德國空軍大舉轟炸（1942-08-23）

**候選說法**：8 月 23 日第 14 裝甲軍（第 16 裝甲師）一天衝到史達林格勒北郊雷諾克附近的伏爾加河；同日德國空軍大舉轟炸市區。

**來源說法**

- D19：8 月 23 日早晨第 14 裝甲軍在第 8 航空軍的炸彈幕後衝出韋爾佳奇橋頭堡；當天飛機在軍前方和史達林格勒北部四分之一投下 1,000 噸炸彈；十二小時多，坦克前進 36 英里，在城北的伏爾加河上取得立足點〔Q1〕。
- PAM：23 日清晨第 6 軍團一個軍渡過頓河，當晚抵伏爾加河（城北）〔Q2〕。
- F3：21 日突出，「三天後」到伏爾加河，並在河邊形成刺蝟陣地；兩書日期差一天〔Q3〕。
- 蘇軍側：23 日市政當局開始疏散非軍工平民；25 日統帥部宣布圍城狀態（D19、F3：後者寫成 “stage of siege”，是原文拼法）〔Q4〕〔Q5〕。
- D19：23 日夜統帥部對葉廖緬科下令集結兩方面軍空軍、用裝甲列車與煙幕〔Q6〕。

**引文**

| 代號 | 檔案:行號                          | 逐字引文                                                                                                                                                                          | 支持什麼                                            |
| ---- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:72 | “During the day, the planes dropped 1,000 tons of bombs ahead of the panzer corps and on the northern quarter of Stalingrad.”                                                     | 8 月 23 日轟炸（數字引德國空軍史，註腳 16 Plocher） |
| Q1b  | hyperwar-ziemke/decision-19.txt:72 | “In a bit more than twelve hours, the tanks covered thirty-six miles and took a handhold on the Volga north of the city.”                                                         | 一天抵伏爾加河                                      |
| Q2   | blau/pam20-261a.txt:10668          | “Early on 23 August one corps of General Paulus' Sixth Army”                                                                                                                      | PAM：23 日清晨渡頓河（下接「當晚抵伏爾加河」）      |
| Q3   | hyperwar-ziemke/defeat-3.txt:60    | “To keep its toehold on the river, from which it brought the shipping under artillery fire, the corps had to break contact with the army and form a hedgehog.”                    | F3：刺蝟陣地                                        |
| Q4   | hyperwar-ziemke/decision-19.txt:81 | “On 23 August, the city authorities began evacuating from Stalingrad civilians who were not workers in war industries, and two days later, the Stavka declared a state of siege.” | 蘇軍：疏散與圍城                                    |
| Q5   | hyperwar-ziemke/defeat-3.txt:72    | “The Stavka had declared a stage of siege in Stalingrad on 25 August and had begun a total civilian evacuation.”                                                                  | F3：25 日（原文拼法）                               |
| Q6   | hyperwar-ziemke/decision-19.txt:81 | “During the night on the 23d, the Stavka sent Eremenko the following order:”                                                                                                      | 23 日夜的統帥部命令                                 |
| Q7   | blau/pam20-261a.txt:10669          | “crossed the Don in force and reached the Volga north of Stalingrad”                                                                                                              | PAM：同日抵伏爾加河                                 |

**與候選說法不同的地方**：日期 D19 與 PAM 都是 8 月 23 日（A）；F3 由「21 日起三天」推出 24 日，C。**「第 16 裝甲師」與「雷諾克（Rynok）附近」在 D17、D19、F3、PAM 這幾個檔裡都查不到**：D19 只寫「第 14 裝甲軍」「城北的伏爾加河」，雷諾克在 D19 只是作為工廠區北邊的郊區名稱出現〔Q8〕，第 16 裝甲師在這幾處根本沒提（只在 11 月被提到：D22:201、F3:261）。
**引文（補）**

| 代號 | 檔案:行號                           | 逐字引文                                                                     | 支持什麼                                   |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------ |
| Q8   | hyperwar-ziemke/decision-19.txt:127 | “a large tractor plant, and beyond it the suburbs of Spartakovka and Rynok.” | 雷諾克是拖拉機廠北邊的郊區（無關到達地點） |

**建議寫進資料的內容**：日期 1942-08-23；地點 史達林格勒北郊的伏爾加河岸（來源沒寫確切地點）；標題「德軍衝到伏爾加河，空軍大轟炸」；說明「第 14 裝甲軍在轟炸機掩護下，十二小時前進 36 英里，在城北取得伏爾加河岸立足點；當天蘇軍開始疏散平民。」等級 C（F3 日期不同；單位細節查不到）；尚未確認：第 16 裝甲師、雷諾克這兩項。
**地點座標**

| 地點                                  | 經度   | 緯度   | 來源                                                          |
| ------------------------------------- | ------ | ------ | ------------------------------------------------------------- |
| 韋爾佳奇（出發點）                    | 43.911 | 48.945 | Nominatim                                                     |
| 雷諾克（Рынок，北郊；來源未說抵達處） | 查不到 | 查不到 | Nominatim 查「Рынок」只回傳市場與公車站，沒有聚落本身，不採用 |
| 史達林格勒                            | 44.498 | 48.712 | Natural Earth                                                 |

#### E1-15. 維特斯海姆主張從伏爾加河撤回，保盧斯不准（1942-08-26 前後）

**候選說法**：8 月 26 日前後第 14 裝甲軍軍長維特斯海姆主張從伏爾加河撤回，保盧斯不准（之後維特斯海姆被撤換）。

**來源說法**

- 8 月 26 日一次反擊在兩河之間打掉第 14 裝甲軍前線 3 英里；下午軍長維特斯海姆電告：現有兵力無法留在伏爾加河上又保住後方通訊，「今晚必須撤回，請求決定」；保盧斯回答「不准撤」，並把 LI 軍與第 8 軍向東拉伸與第 14 裝甲軍接上〔Q1〕。
- 9 月 6 日前後，維特斯海姆又打電話說前線「已緊繃到極限」，要求步兵與持續空中支援，即使推遲攻入城內；保盧斯答「史達林格勒必須陷落，才能騰出兵力給北線」〔Q2〕〔Q3〕。
- 9 月 16 日，維特斯海姆在又幾次類似的交換意見後被「調去另一職務」，第 14 裝甲軍軍長由胡貝（Hube）接任〔Q4〕。
- F3 沒寫這段請求撤退，只寫 26 日軍報告可能擋不住第二次反擊〔Q5〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                            | 支持什麼                    |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:79  | “"It is not possible with present forces to stay on the Volga and hold open communications to the rear. . . . will have to pull back tonight. Request decision." Paulus replied, "Do not retreat,"” | 請求撤退與保盧斯拒絕        |
| Q2   | hyperwar-ziemke/decision-19.txt:144 | “In the afternoon Wietersheim called Paulus and told him his front was "strained to the limit."”                                                                                                    | 9 月 6 日前後（5 日下一天） |
| Q3   | hyperwar-ziemke/decision-19.txt:150 | “"Stalingrad must fall," he said, "to free strength for the north front."”                                                                                                                          | 保盧斯回應                  |
| Q4   | hyperwar-ziemke/decision-19.txt:201 | “on the 16th, after one or two more exchanges of a similar nature, Wietersheim had been "called away to another assignment" and replaced at XIV Panzer Corps by Generalleutnant Hans Hube.”         | 9 月 16 日換人              |
| Q5   | hyperwar-ziemke/defeat-3.txt:65     | “After fighting off a strong, well co-ordinated counterattack on 26 August, XIV Panzer Corps reported that it probably could not resist a second such attempt”                                      | F3：同日軍報告              |

**與候選說法不同的地方**：一致。Q2 的日期是 Ziemke 寫「The second day was no better for Zhukov」，由 9 月 5 日（反擊首日）推為 9 月 6 日。「被撤換」是 Ziemke 加引號的「called away」，換言之不明寫撤職。
**建議寫進資料的內容**：日期 1942-08-26；地點 伏爾加河畔、城北（第 14 裝甲軍立足點）；標題「維特斯海姆請求撤退，保盧斯：不准」；說明「26 日第 14 裝甲軍遭反擊，軍長電請當晚撤回，保盧斯回覆不得後退。9 月 16 日維特斯海姆被調離，由胡貝接任。」等級 A；尚未確認：保盧斯回覆的確切時刻。
**地點座標**

| 地點                     | 經度 | 緯度 | 來源                               |
| ------------------------ | ---- | ---- | ---------------------------------- |
| 史達林格勒北郊伏爾加河岸 | 不填 | 不填 | 來源沒有確切地點；市區座標見 E1-14 |

#### E1-16. 第 4 裝甲軍團改向突破，與第 6 軍團會合（1942-08-29 至 09-03）

**候選說法**：8 月 29–31 日第 4 裝甲軍團從阿布加涅羅沃改向西北突破，到卡爾波夫卡一帶；9 月 2–3 日與第 6 軍團會合（貢恰拉附近），蘇軍第 62、64 集團軍退到市區外圍。

**來源說法**

- 8 月中，霍特的右翼在史達林格勒以南 40 英里的阿布加涅羅沃車站；19 日他寫信給豪辛格上校（OKH 作戰處長）說，阿布加涅羅沃以北外圍防線進展緩慢〔Q1〕〔Q2〕。
- 8 月 23 日以後，魏克斯命令保盧斯與霍特會合，霍特「集中全部力量往北」〔Q3〕。
- 8 月 29 日第 48 裝甲軍到卡爾波夫卡河；30 日在加夫里洛夫卡（史達林格勒西南 30 英里）取得橋頭堡；第 62、64 集團軍面臨被合圍，被迫退到史達林格勒郊區〔Q4〕。
- F3：30 日霍特見蘇軍後退，轉向東；三天內前鋒到皮托姆尼克並接近沃羅波諾沃車站（城西）〔Q5〕。
- D19：31 日第 4 裝甲軍團從卡爾波夫卡脫離，魏克斯命令兩軍團在皮托姆尼克會合〔Q6〕。9 月 2 日下午第 4 裝甲軍團報告前方到沃羅波諾沃車站（離市中心 6 英里）已無敵軍〔Q7〕。9 月 3 日清晨，兩軍團在貢恰拉（Gonchary，沃羅波諾沃西北 7 英里）接觸〔Q8〕。F3：2 日中午第 6 軍團進攻、打通走廊；次日在皮托姆尼克附近與第 4 裝甲軍團接觸〔Q9〕。
- F3：9 月 2 日夜第 62、64 集團軍退到史達林格勒內層防線〔Q10〕。

**引文**

| 代號 | 檔案:行號                          | 逐字引文                                                                                                                                                                    | 支持什麼                         |
| ---- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:45 | “had moved his right flank up to Abganerovo Station on the railroad forty miles south of Stalingrad”                                                                        | 阿布加涅羅沃位置                 |
| Q2   | hyperwar-ziemke/decision-19.txt:49 | “For three days past, Fourth Panzer Army had been cutting its way slowly through the Stalingrad outer defense ring north of Abganerovo Station.”                            | 8 月 19 日前後                   |
| Q3   | hyperwar-ziemke/decision-19.txt:75 | “Hoth thereupon gathered all the strength he could and headed north”                                                                                                        | 魏克斯命令後霍特北上             |
| Q4   | hyperwar-ziemke/decision-19.txt:87 | “With that, Sixty-second and Sixty-fourth Armies were on the verge of being encircled and had to be withdrawn to the Stalingrad suburbs.”                                   | 29–30 日蘇軍退到郊區             |
| Q4b  | hyperwar-ziemke/decision-19.txt:87 | “The next morning it took a bridgehead at Gavrilovka, thirty miles southwest of Stalingrad.”                                                                                | 30 日加夫里洛夫卡                |
| Q5   | hyperwar-ziemke/defeat-3.txt:68    | “When Hoth observed that the Russians were falling back toward Stalingrad, he turned east on the 30th”                                                                      | F3：30 日轉向東                  |
| Q6   | hyperwar-ziemke/decision-19.txt:89 | “When Fourth Panzer Army made a clean break away from the Karpovka on the 31st, Weichs ordered Paulus and Hoth to seek a junction at Pitomnik due east of Stalingrad”       | 31 日                            |
| Q7   | hyperwar-ziemke/decision-19.txt:97 | “On the afternoon of 2 September, Fourth Panzer Army reported the territory ahead of it clear of enemy as far as Voroponovo Station six miles from the center of the city.” | 9 月 2 日                        |
| Q8   | hyperwar-ziemke/decision-19.txt:98 | “In the early morning hours, Sixth Army and Fourth Panzer Army had made contact at Gonchary, seven miles northwest of Voroponovo.”                                          | 會合地點（貢恰拉）               |
| Q9   | hyperwar-ziemke/defeat-3.txt:68    | “making contact with Fourth Panzer Army near Pitomnik the next.”                                                                                                            | F3：皮托姆尼克附近，次日（3 日） |
| Q10  | hyperwar-ziemke/defeat-3.txt:74    | “During the night of 2 September the Soviet Sixty-second and Sixty-fourth Armies withdrew to the inner Stalingrad defense ring.”                                            | F3：9 月 2 日夜退到內層防線      |

**與候選說法不同的地方**：（1）會合日期兩書都在 9 月 3 日（D19 句子沒標日，「In the early morning hours」接在「On the 3d」之後並用過去完成式，推為 3 日清晨；F3 寫 2 日打通走廊、「次日」接觸）；地點 D19 是貢恰拉、F3 是皮托姆尼克附近（C，兩地相距約 15 公里，座標見下）。（2）候選的「西北」方向來源沒有：D19 寫「往北」（Q3）、F3 寫「轉向東」（Q5）、D19 集合點「在史達林格勒正東」；（3）第 62、64 集團軍退到「郊區」是 8 月 29–30 日（D19），退到「內層防線」是 9 月 2 日夜（F3）——兩者是前後兩次後撤，不衝突。（4）「從阿布加涅羅沃改向」：D19 只說霍特右翼 8 月中在阿布加涅羅沃，沒有寫「從那裡改向」。
**建議寫進資料的內容**：日期 1942-09-03（會合）；地點 貢恰拉／皮托姆尼克附近；標題「兩個軍團在城西會合」；說明「8 月 29 日起第 4 裝甲軍團連續突破，9 月 3 日清晨與第 6 軍團在城西接上頭；第 62、64 集團軍躲過合圍，退入市區。」等級 C（地點兩說）；尚未確認：改向的確切日期與方向。
**地點座標**

| 地點                                               | 經度   | 緯度   | 來源                                                                                                                                                                           |
| -------------------------------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 阿布加涅羅沃（Абганерово，鐵路站所在聚落）         | 44.188 | 48.075 | Nominatim（village，奧克佳布里斯基區）。判斷：另有一個同名村在斯韋特洛亞爾斯基區（44.114、48.136），兩者都約離伏爾加格勒 70 公里；取臨鐵路的奧克佳布里斯基區者，未用鐵路圖核實 |
| 卡爾波夫卡（Карповка）                             | 43.977 | 48.702 | Nominatim（village，戈羅季謝區）。判斷：Ziemke 寫「Karpovka River」，同名河在卡拉奇區（48.671、43.762）；取沿鐵路的同名村，未用鐵路圖核實，僅供參考                            |
| 加夫里洛夫卡（Гавриловка，史達林格勒西南 30 英里） | 查不到 | 查不到 | Nominatim 在伏爾加格勒周邊查不到；同名地點太多，不憑記憶填                                                                                                                     |
| 貢恰拉（Гончары，沃羅波諾沃西北 7 英里）           | 查不到 | 查不到 | Nominatim 在伏爾加格勒周邊查不到                                                                                                                                               |
| 皮托姆尼克（урочище Питомник）                     | 44.209 | 48.734 | Nominatim（locality，戈羅季謝區）。判斷：在古姆拉克西面，符合「史達林格勒正西」                                                                                                |
| 沃羅波諾沃（Воропоново，機場，近車站）             | 44.359 | 48.678 | Nominatim（aerodrome）。判斷：車站位置鄰近，來源說離中心 6 英里                                                                                                                |

#### E1-17. 德軍兵臨市區西緣；9 月 5 日城北反擊（1942-09-03 前後）

**候選說法**：9 月 3 日前後德軍兵臨市區西緣；9 月 5 日朱可夫指揮城北三個集團軍反擊。

**來源說法**

- 9 月 2 日夜蘇軍第 62、64 集團軍退到內層防線，第 6 軍團先頭軍朝馬馬耶夫崗，第 4 裝甲軍團逼近南郊〔Q1〕（F3）。
- 9 月 3 日史達林致電朱可夫：敵人距史達林格勒「三俄里」，若北面部隊不立即支援，城可能今明兩天陷落；要北面與西北面的部隊立刻攻擊〔Q2〕〔Q3〕。朱可夫要再等一天半運彈藥〔Q4〕。
- 9 月 4 日 LI 軍佔古姆拉克車站，進入可攻入馬馬耶夫崗與察里察河之間的位置；第 4 裝甲軍團從沃羅波諾沃以東沿鐵路與經佩夏恩卡從西南逼近〔Q5〕。保盧斯把另一個步兵師交給賽德利茨，要他次日攻入市區〔Q5〕。
- 9 月 5 日拂曉朱可夫在近衛第 1 集團軍觀察所看反擊開始；近衛第 1、第 24、第 66 集團軍參戰（第 66 集團軍 0900、第 24 集團軍 1300 加入），砲擊 0600 開始；朱可夫認為砲火密度低，預期不會有深入突破〔Q6〕〔Q7〕。F3：同三個集團軍 5 日向南攻擊，倉促、未充分準備，但足以牽制第 6 軍團數日〔Q8〕。
- 德軍：5 日中午保盧斯取消 LI 軍攻入史達林格勒，把空中支援全轉向北線〔Q9〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                            | 支持什麼                                          |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Q1   | hyperwar-ziemke/defeat-3.txt:74     | “Sixth Army's lead corps aimed toward the 300-foot-high Mamai Hill, the city's central and dominant topographical feature. Fourth Panzer Army closed in on the southern outskirts.” | 2–3 日兵臨市區                                    |
| Q2   | hyperwar-ziemke/decision-19.txt:103 | “The enemy is within three versts [a mile and a half of Stalingrad.”                                                                                                                | 9 月 3 日史達林電報（原文括號未閉合，照抄）       |
| Q3   | hyperwar-ziemke/decision-19.txt:105 | “Order the troop commanders to the north and northwest of Stalingrad to attack the enemy immediately. . . .23”                                                                      | 要求立刻反擊（句尾 23 為註腳號，原樣）            |
| Q4   | hyperwar-ziemke/decision-19.txt:107 | “But Zhukov was not ready and had to wait another day and a half to bring up ammunition for his artillery.24”                                                                       | 朱可夫尚未準備好                                  |
| Q5   | hyperwar-ziemke/decision-19.txt:135 | “During the day on 4 September, Sixth Army's LI Corps took Gumrak Station”                                                                                                          | 9 月 4 日古姆拉克                                 |
| Q6   | hyperwar-ziemke/decision-19.txt:137 | “At dawn on the 5th, Zhukov was at a First Guards Army observation post opposite the XIV Panzer Corps north front to watch the start of the counterattack.”                         | 9 月 5 日朱可夫在場                               |
| Q7   | hyperwar-ziemke/decision-19.txt:139 | “Sixty-sixth Army joined in at 0900 and Twenty-fourth Army at 1300.”                                                                                                                | 另兩個集團軍加入                                  |
| Q8   | hyperwar-ziemke/defeat-3.txt:82     | “hastily deployed the First Guards, Twenty-fourth, and Sixty-sixth Armies on a short front due west of the Volga and on the 5th attacked south.”                                    | F3：三個集團軍                                    |
| Q9   | hyperwar-ziemke/decision-19.txt:142 | “At midday, Paulus had canceled the LI Corps attack into Stalingrad and had diverted all of Sixth Army's air support to the north front.”                                           | 德軍中止攻城                                      |
| Q10  | hyperwar-ziemke/decision-19.txt:138 | “Consequently, the counterattack hinged mainly on First Shock Army, which was the only one of the three that was fully deployed--and the only one to have seen previous action.”    | D19 同段另寫「第 1 突擊集團軍」（與前後文不一致） |

**與候選說法不同的地方**：「城北三個集團軍」吻合（近衛第 1、第 24、第 66）。D19 在同一段前文把主攻說成近衛第 1 集團軍（Moskalenko），後文又寫「第 1 突擊集團軍」（Q10）；三個集團軍裡並沒有第 1 突擊集團軍，是 Ziemke 原文前後不一致，資料裡不要寫第 1 突擊集團軍。「朱可夫指揮」：Ziemke 寫他在觀察所看反擊開始，並以統帥部代表身分協調；是否直接指揮第 24、第 66 集團軍，來源沒有明確寫。
**建議寫進資料的內容**：日期 1942-09-05（反擊）；地點 史達林格勒城北；標題「朱可夫從城北反擊」；說明「9 月 3 日德軍逼近市區西緣；5 日近衛第 1、第 24、第 66 集團軍在城北向南反擊，準備不足但牽制了第 6 軍團，保盧斯暫停攻城。」等級 A（反擊事件）、尚存矛盾（第 1 突擊集團軍一詞）；尚未確認：9 月 5 日的反擊起點確切地名（D19 沒寫；D19:191 寫的「科特魯班（Kotluban）兩側」是 9 月 18 日的第二次攻勢，不是 9 月 5 日這次）。
**地點座標**

| 地點               | 經度   | 緯度   | 來源                                                                                    |
| ------------------ | ------ | ------ | --------------------------------------------------------------------------------------- |
| 古姆拉克（Гумрак） | 44.378 | 48.778 | Nominatim（suburb）。判斷：伏爾加格勒機場所在的古姆拉克，符合「史達林格勒正西、軍用站」 |
| 沃羅波諾沃（機場） | 44.359 | 48.678 | Nominatim                                                                               |
| 史達林格勒         | 44.498 | 48.712 | Natural Earth                                                                           |

#### 來源有、清單沒有

- 1942-07-13：OKH 命令 A、B 兩集團軍群「繼續下頓河作戰」，整個攻勢轉向南與西南，為在大彎曲部的大包圍；B 集團軍群（第 6 軍團）被限制為在頓河上建立防線，其餘部隊交給第 4 裝甲軍團（D17:27）。
- 1942-07-14：希特勒把大本營移到文尼察（D17:29）；蘇軍在史達林格勒地區宣布戰時狀態（D17:41）。
- 1942-07-17 夜：希特勒把 A 集團軍群所有軍團改走最短路線攻羅斯托夫，不顧哈爾德抗議；利斯特與魯奧夫抗議這樣調動要浪費三四天（D17:66）。
- 1942-07-18 至 19：連日大雨，裝甲部隊動不了（D17:74）。
- 1942-07-23：羅斯托夫陷落（D17:88；PAM:10022）。
- 1942-07-29：最後一條連接高加索與蘇聯中部的鐵路被切斷（PAM:10193）。
- 1942-08 初：史達林發布命令，把坦克故障當怠工（D17:195–201）。
- 1942-08-12：馬林科夫、華西列夫斯基、諾維科夫到史達林格勒（D19:39–43）。
- 1942-08-19：霍特致海因里希信，描述酷熱與缺水（D19:49–51）。
- 1942-08-26 至 29：史達林任命朱可夫為副最高統帥，27 日召回，29 日抵達（D19:85–87）。
- 1942-09-03：希特勒下令「消滅男性居民」並驅逐婦女（D19:98）。
- 1942-09-04：保盧斯向 OKH 提出進入冬季營區的計畫（D19:99）。

#### 部隊位置線索

| 日期（事情發生日） | 部隊                                                                    | 地點                                               | 做什麼                                                                   | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                                                  |
| ------------------ | ----------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1942-07-12         | 蘇軍第 51 集團軍（北高加索方面軍）                                      | 頓河左岸，史達林格勒方面軍側翼與亞速海之間         | 部署                                                                     | hyperwar-ziemke/decision-17.txt:50  | “North Caucasus Front's Fifty-first Army was stationed on the river's left bank between Stalingrad Front's flank and the Sea of Azov.”                                                                                                                    |
| 1942-07-15         | 蘇軍第 21 集團軍                                                        | 頓河，克列茨卡亞與謝拉菲莫維奇之間                 | 名義上防守                                                               | hyperwar-ziemke/decision-17.txt:52  | “although it was supposedly defending the Don between Kletskaya and Serafimovich”                                                                                                                                                                         |
| 1942-07-16         | 蘇軍第 64 集團軍                                                        | 伏爾加河與頓河之間                                 | 剛開始下車；全軍還要再一週                                               | hyperwar-ziemke/decision-17.txt:52  | “A day later, his own army, which was assigned to the southern half of the front inside the Don bend, was only beginning to detrain between the Volga and the Don.”                                                                                       |
| 1942-07-15 至 16   | 蘇軍第 62 集團軍                                                        | 奇爾河                                             | 設警戒線，司令部在頓河以東約 50 英里                                     | hyperwar-ziemke/decision-17.txt:52  | “had a picket line on the Chir River, but it was keeping its headquarters well behind the Don, fifty miles from the troops”                                                                                                                               |
| 1942-07-16         | 德軍第 4 裝甲軍團                                                       | 塔茨因斯卡亞、莫洛佐夫斯克；先鋒在齊姆良斯基       | 推進                                                                     | hyperwar-ziemke/decision-17.txt:63  | “By 1200 on the 16th, Fourth Panzer Army's tanks were in Tatsinskaya and Morozovsk, and before nightfall, Hoth had a spearhead standing at Tsimlyanskiy on the Don.”                                                                                      |
| 1942-07-17         | 德軍第 6 軍團（兩個師先遣隊）                                           | 博科夫斯卡亞（上奇爾河）                           | 到達                                                                     | hyperwar-ziemke/decision-17.txt:63  | “advance detachments of two of Paulus' divisions after meeting only light resistance entered Bokovskaya on the upper Chir River”                                                                                                                          |
| 1942-07-19/20      | 德軍 LI 軍                                                              | 莫洛佐夫斯克東北                                   | 待移交給第 6 軍團                                                        | hyperwar-ziemke/decision-17.txt:80  | “The LI Corps was northeast of Morozovsk and XIV Panzer Corps north of Millerovo.”                                                                                                                                                                        |
| 1942-07-19/20      | 德軍第 14 裝甲軍                                                        | 米列羅沃以北                                       | 待移交給第 6 軍團                                                        | hyperwar-ziemke/decision-17.txt:80  | “The LI Corps was northeast of Morozovsk and XIV Panzer Corps north of Millerovo.”                                                                                                                                                                        |
| 1942-07-20 至 21   | 德軍第 14 裝甲軍                                                        | 奇爾河                                             | 到達並取橋頭堡，缺油停住                                                 | hyperwar-ziemke/defeat-3.txt:35     | “In two days XIV Panzer Corps reached the Chir, and on the 21st took a bridgehead, but then it ran out of gasoline and had to stop.”                                                                                                                      |
| 1942-07-21         | 德軍第 4 裝甲軍團                                                       | 齊姆良斯基、尼古拉耶夫斯卡亞、康斯坦丁諾夫斯基     | 取得三個橋頭堡                                                           | hyperwar-ziemke/decision-17.txt:97  | “at Tsimlyanskiy, Nikolayevskaya, and Konstantinovskiy on the 21st and a day later had one at the mouth of the Sal River”                                                                                                                                 |
| 1942-07-22         | 德軍第 24 裝甲軍司令部、第 24 裝甲師                                    | 轉給第 6 軍團                                      | 改隸                                                                     | hyperwar-ziemke/decision-17.txt:97  | “on the 22d, Hitler had also transferred Headquarters, XXIV Panzer Corps and the 24th Panzer Division to Sixth Army”                                                                                                                                      |
| 1942-07-23         | 蘇軍第 62、第 64 集團軍                                                 | 大彎曲部，奇爾河以東                               | 前者 6 個步兵師、一個坦克旅、6 個獨立坦克營；後者 2 個步兵師、一個坦克旅 | hyperwar-ziemke/decision-17.txt:102 | “Sixty-second Army had 6 rifle divisions, a tank brigade, and 6 independent tank battalions on its half of the line, and Sixty-fourth Army had 2 rifle divisions and a tank brigade.”                                                                     |
| 1942-07-23         | 蘇軍第 57 集團軍；第 38、第 28 集團軍司令部                             | 伏爾加河與頓河之間                                 | 第 57 改編為方面軍預備隊；另兩個司令部作第 1、第 4 坦克集團軍骨幹        | hyperwar-ziemke/decision-17.txt:102 | “Fifty-seventh Army was being reformed as the front reserve and the Headquarters, Thirty-eighth and Twenty-eighth Armies, together with those of their troops that had survived, were being used as cadres for building the First and Fourth Tank Armies” |
| 1942-07-23         | 德軍第 14 裝甲軍                                                        | 卡拉奇方向                                         | 報告前方 200 輛敵坦克                                                    | hyperwar-ziemke/decision-17.txt:105 | “The XIV Panzer Corps, bearing in toward Kalach, reported 200 enemy tanks in its path and knocked out 40 during the day.”                                                                                                                                 |
| 1942-07-24         | 德軍第 8 軍                                                             | 大彎曲部北部                                       | 清除，只剩謝拉菲莫維奇與克列緬斯卡亞—西羅京斯卡亞兩個蘇軍橋頭堡          | hyperwar-ziemke/decision-17.txt:105 | “On the 24th, VIII Corps cleared the northern quarter of the Don bend except for a Soviet bridgehead at Serafimovich and another around Kremenskaya and Sirotinskaya.”                                                                                    |
| 1942-07-25         | 德軍第 14 裝甲軍、LI 軍、第 24 裝甲軍                                   | 史達林格勒方向，並列                               | 肩並肩；蘇軍仍守卡拉奇到下奇爾斯卡亞的 40 英里寬橋頭堡                   | hyperwar-ziemke/decision-17.txt:109 | “At the day's end, XIV Panzer, LI, and XXIV Panzer Corps were ranged shoulder to shoulder on the Stalingrad axis, but the Russians were still holding a forty-mile-wide and twenty-mile-deep bridgehead from Kalach to Nizhne Chirskaya.”                 |
| 1942-07-25         | 蘇軍第 1 坦克集團軍（Moskalenko）                                       | 卡拉奇橋頭堡                                       | 反擊；第 13、第 28 坦克軍與一個步兵師                                    | hyperwar-ziemke/decision-17.txt:193 | “The army, Moskalenko says, had XIII and XXVIII Tank Corps (with just over three hundred tanks) and one rifle division.”                                                                                                                                  |
| 1942-07-28         | 蘇軍第 4 坦克集團軍（克魯琴金）                                         | 卡拉奇橋頭堡                                       | 以一個坦克軍加入反擊                                                     | hyperwar-ziemke/decision-17.txt:193 | “Fourth Tank Army, under General Mayor V. D. Kruchenkin, joined in on the 28th with one tank corps.”                                                                                                                                                      |
| 1942-07-29         | 義大利第 8 軍團                                                         | 經米列羅沃，往巴甫洛夫斯克到霍佩爾河口間的頓河前線 | 行軍接防，讓保盧斯抽出兩個步兵師                                         | hyperwar-ziemke/decision-17.txt:191 | “was on the march via Millerovo to take over the Don front between Pavlovsk and the mouth of the Khoper River, which would let Paulus bring two of his infantry divisions east”                                                                           |
| 1942-07-31         | 德軍第 4 裝甲軍團司令部、第 48 裝甲軍、第 4 軍、羅馬尼亞第 6 軍         | 轉隸 B 集團軍群                                    | 改隸                                                                     | hyperwar-ziemke/decision-17.txt:214 | “Therefore, Headquarters, Fourth Panzer Army with XXXXVIII Panzer Corps, IV Corps, and Rumanian VI Corps would be transferred to Army Group B.”                                                                                                           |
| 1942-08-03         | 德軍第 4 裝甲軍團先遣隊；蘇軍史達林格勒方面軍南集群（楚伊科夫）         | 阿克賽河，史達林格勒東南 60 英里                   | 接觸                                                                     | hyperwar-ziemke/decision-19.txt:8   | “There they met Stalingrad Front's South Group that was being formed by General Chuikov, acting commander of Sixty fourth Army, out of units from his army and some reserve divisions.”                                                                   |
| 1942-08-04         | 德軍第 6 軍團；第 11 軍司令部                                           | 卡拉奇橋頭堡前，第 11 軍從卡緬斯克—沙赫京斯基調入  | 保盧斯令 8 日攻擊；第 11 軍司令部入第 6 軍團                             | hyperwar-ziemke/decision-19.txt:11  | “Sixth Army, under General Paulus, while waiting for its motor fuel and ammunition stocks to be replenished, was getting Headquarters, XI Corps, which had been held at Kamensk-Shakhtinskiy with two infantry divisions as the OKH reserve.”             |
| 1942-08-05         | 蘇軍第 63、21、62 集團軍與第 4 坦克集團軍（戈爾多夫，史達林格勒方面軍） | 頓河前線，北側                                     | 編入                                                                     | hyperwar-ziemke/decision-19.txt:25  | “General Gordov kept Stalingrad Front and Sixty-third, Twenty-first, Sixty-second, and Fourth Tank Armies.”                                                                                                                                               |
| 1942-08-05         | 蘇軍第 64、57、51 集團軍與近衛第 1 集團軍（葉廖緬科，東南方面軍）       | 南側                                               | 編入；近衛第 1 集團軍從統帥部預備隊調出                                  | hyperwar-ziemke/decision-19.txt:25  | “Eremenko acquired Sixty-fourth, Fifty-seventh, and Fifty-first Armies plus First Guards Army, which was being brought out of the Stavka reserve.”                                                                                                        |
| 1942-08-07         | 德軍第 14、第 24 裝甲軍                                                 | 卡拉奇橋頭堡，東北與西南兩側貼頓河                 | 攻入並合圍                                                               | hyperwar-ziemke/decision-19.txt:32  | “From the northeast and southwest, tight against the river, XIV and XXIV Panzer Corps struck into the Kalach bridgehead on the morning of 7 August.”                                                                                                      |
| 1942-08-07         | 蘇軍第 62 集團軍、第 1 坦克集團軍前出部隊                               | 卡拉奇以西                                         | 被圍（F3 說法）                                                          | hyperwar-ziemke/defeat-3.txt:52     | “before the day ended had encircled the forward elements of Sixty-second Army and First Tank Army.”                                                                                                                                                       |
| 1942-08-05         | 蘇軍第 1 坦克集團軍                                                     | 撤銷                                               | 司令部成東南方面軍參謀部，餘部併入第 62 集團軍                           | hyperwar-ziemke/decision-19.txt:25  | “First Tank Army was disbanded.”                                                                                                                                                                                                                          |
| 1942-08-11         | 德軍第 14、第 24 裝甲軍                                                 | 向北移，清除大彎曲部東北角                         | 保盧斯下令                                                               | hyperwar-ziemke/decision-19.txt:34  | “On the 11th, Paulus ordered XIV and XXIV Panzer Corps to shift north, clean out the "northeast corner" of the Don bend, and get bridgeheads there for the advance to Stalingrad.”                                                                        |
| 1942-08 中旬       | 蘇軍第 4 坦克集團軍與第 21 集團軍                                       | 克列茨卡亞到佩斯科瓦特卡                           | 守橋頭堡線                                                               | hyperwar-ziemke/decision-19.txt:34  | “Fourth Tank and Twenty-first Armies were still holding a bridgehead line from Kletskaya to Peskovatka across the northeastern loop of the Don bend.”                                                                                                     |
| 1942-08 中旬       | 德軍第 4 裝甲軍團右翼                                                   | 阿布加涅羅沃車站，史達林格勒以南 40 英里           | 等候                                                                     | hyperwar-ziemke/decision-19.txt:45  | “had moved his right flank up to Abganerovo Station on the railroad forty miles south of Stalingrad”                                                                                                                                                      |
| 1942-08-15 至 17   | 德軍第 14、第 24 裝甲軍；第 8 軍                                        | 頓河環；特列霍斯特羅夫斯卡亞附近                   | 清除；取兩個小橋頭堡                                                     | hyperwar-ziemke/decision-19.txt:45  | “In two days, XIV and XXIV Panzer Corps cleared the entire loop of the Don, and VIII Corps took two small bridgeheads near Trekhostrovskaya.”                                                                                                             |
| 1942-08-16 至 18   | 蘇軍近衛第 1 集團軍（莫斯卡連科）                                       | 克列緬斯卡亞到西羅京斯卡亞                         | 16 日第一個師過河；18 日重建 20 英里橋頭堡                               | hyperwar-ziemke/decision-19.txt:45  | “Moskalenko had the first of his five divisions across the river on the 16th”                                                                                                                                                                             |
| 1942-08-21         | 德軍 LI 軍                                                              | 韋爾佳奇，頓河                                     | 渡河並取 3×5 英里橋頭堡                                                  | hyperwar-ziemke/decision-19.txt:47  | “on the morning of the 21st, LI Corps attacking east across the Don toward Vertyachiy took the Russians completely by surprise”                                                                                                                           |
| 1942-08-23         | 德軍第 14 裝甲軍                                                        | 韋爾佳奇橋頭堡到伏爾加河城北                       | 突破並到河邊                                                             | hyperwar-ziemke/decision-19.txt:72  | “The XIV Panzer Corps pushed out of the Vertyachiy bridgehead on the morning of 23 August behind a curtain of bombs laid down by VIII Air Corps.”                                                                                                         |
| 1942-08-24         | 蘇軍第 21、第 63 集團軍與近衛第 1 集團軍                                | 謝拉菲莫維奇與克列緬斯卡亞橋頭堡                   | 攻擊第 6 軍團深遠的左翼                                                  | hyperwar-ziemke/defeat-3.txt:62     | “On the 24th the Soviet Twenty-first, Sixty-third, and First Guards Armies attacked Sixth Army's deep left flank out of the small bridgeheads they held at Serafimovich and Kremenskaya.”                                                                 |
| 1942-08-29         | 德軍第 48 裝甲軍                                                        | 卡爾波夫卡河                                       | 到達                                                                     | hyperwar-ziemke/decision-19.txt:87  | “During the day, Fourth Panzer Army's XXXXVIII Panzer Corps reached the Karpovka River.”                                                                                                                                                                  |
| 1942-08-30         | 德軍第 48 裝甲軍                                                        | 加夫里洛夫卡，史達林格勒西南 30 英里               | 取橋頭堡                                                                 | hyperwar-ziemke/decision-19.txt:87  | “The next morning it took a bridgehead at Gavrilovka, thirty miles southwest of Stalingrad.”                                                                                                                                                              |
| 1942-08-31         | 德軍第 6 軍團、第 4 裝甲軍團                                            | 約定在皮托姆尼克會合                               | 魏克斯下令                                                               | hyperwar-ziemke/decision-19.txt:89  | “Weichs ordered Paulus and Hoth to seek a junction at Pitomnik due east of Stalingrad”                                                                                                                                                                    |
| 1942-09-02         | 蘇軍第 62、第 64 集團軍                                                 | 內層防線                                           | 夜間退入                                                                 | hyperwar-ziemke/defeat-3.txt:74     | “During the night of 2 September the Soviet Sixty-second and Sixty-fourth Armies withdrew to the inner Stalingrad defense ring.”                                                                                                                          |
| 1942-09-03         | 德軍第 6 軍團與第 4 裝甲軍團                                            | 貢恰拉，沃羅波諾沃西北 7 英里                      | 接觸                                                                     | hyperwar-ziemke/decision-19.txt:98  | “In the early morning hours, Sixth Army and Fourth Panzer Army had made contact at Gonchary, seven miles northwest of Voroponovo.”                                                                                                                        |
| 1942-09-04         | 德軍 LI 軍                                                              | 古姆拉克車站                                       | 佔領                                                                     | hyperwar-ziemke/decision-19.txt:135 | “During the day on 4 September, Sixth Army's LI Corps took Gumrak Station”                                                                                                                                                                                |
| 1942-09-05         | 蘇軍近衛第 1、第 24、第 66 集團軍                                       | 城北                                               | 反擊                                                                     | hyperwar-ziemke/defeat-3.txt:82     | “hastily deployed the First Guards, Twenty-fourth, and Sixty-sixth Armies on a short front due west of the Volga”                                                                                                                                         |

#### 主張與決定

| 日期             | 誰                                                     | 主張或決定什麼                                                                                                                                                                                          | 檔案:行號                           | 逐字引文                                                                                                                                                                            |
| ---------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1942-07-17 夜    | 哈爾德（反對）；希特勒（決定）                         | 哈爾德抗議這樣只會造成裝甲部隊塞車；希特勒仍把利斯特的全部軍團改走羅斯托夫最短路線                                                                                                                      | hyperwar-ziemke/decision-17.txt:66  | “disregarding Halder's protest that all he would accomplish would be to create a useless pileup of armor, Hitler set all of List's armies on the shortest courses to Rostov.”       |
| 1942-07-17 夜    | 利斯特、魯奧夫（反對）；豪辛格（同意）；希特勒（決定） | 兩人說改道要浪費三四天；豪辛格同意，但說元首已下令                                                                                                                                                      | hyperwar-ziemke/decision-17.txt:66  | “the regrouping would waste three or four days”                                                                                                                                     |
| 1942-07-19       | 希特勒                                                 | 在羅斯托夫合圍上「留一手」，改令第 6 軍團奪史達林格勒                                                                                                                                                   | hyperwar-ziemke/decision-17.txt:76  | “Hitler had decided to hedge on the Rostov encirclement.”                                                                                                                           |
| 1942-07-23       | 保盧斯                                                 | 提出在卡拉奇兩側到頓河的奪城計畫                                                                                                                                                                        | hyperwar-ziemke/decision-17.txt:103 | “He proposed to sweep to the Don on both sides of Kalach, take bridgeheads on the run, and then drive a wedge of armor flanked by infantry across the remaining thirty miles.”      |
| 1942-07-25 前後  | 希特勒                                                 | 要求把重心放在 A 集團軍群，補給因而分給 A 集團軍群一半                                                                                                                                                  | hyperwar-ziemke/defeat-3.txt:38     | “Hitler desired that the "emphasis" be put on the Army Group A operations.”                                                                                                         |
| 1942-07-28       | 希特勒（激動）；哈爾德（記於日記，批評）               | 第 6 軍團缺油讓希特勒「極為激動」；哈爾德認為他為自己先前命令造成的錯誤發牢騷「無法忍受」                                                                                                               | hyperwar-ziemke/decision-17.txt:134 | “Halder confided to his diary that this was "intolerable grumbling" over mistakes the Fuehrer had provoked by his own previous orders.”                                             |
| 1942-07-30       | 約德爾（主張）；哈爾德（附和）；利斯特（反對）         | 約德爾說高加索的命運要在史達林格勒決定，A 集團軍群的兵力要撥給第 6 軍團；利斯特反對分出兵力。D17 文內寫「on the 20th」，但上下文與註腳 43（H. Gr. A 30 Jul）都指 7 月 30 日，視為印刷或原稿誤植，不確定 | hyperwar-ziemke/decision-17.txt:209 | “Halder, that the fate of the Caucasus would be decided at Stalingrad, and therefore some of Army Group A's strength would have to be shifted to Sixth Army.”                       |
| 1942-07-30       | 利斯特                                                 | 反對分兵：派相對弱兵深入高加索是「大賭博」                                                                                                                                                              | hyperwar-ziemke/decision-17.txt:210 | “but he did oppose giving up part of his strength to Sixth Army.”                                                                                                                   |
| 1942-08-04 至 05 | 保盧斯（主張 8 日）；OKH 與希特勒（要求提前一天）      | 希特勒怕蘇軍渡河逃走，要求至少提前一天                                                                                                                                                                  | hyperwar-ziemke/decision-19.txt:11  | “The next day the OKH asked to have the attack start at least a day earlier because Hitler was worried that the Soviet troops would escape across the Don if Paulus waited longer.” |
| 1942-08-02       | 葉廖緬科（主張）；史達林與華西列夫斯基（不採納）       | 主張整個市區歸一個方面軍；被拒，理由是攻擊將來自北與南                                                                                                                                                  | hyperwar-ziemke/decision-19.txt:13  | “Eremenko suggested it might have been better to assign the entire city to one front or the other”                                                                                  |
| 1942-08-11       | 保盧斯                                                 | 捨棄卡拉奇直取路線（理由：峽谷多、包圍較淺），改派兩個裝甲軍北移                                                                                                                                        | hyperwar-ziemke/decision-19.txt:34  | “On the 11th, Paulus ordered XIV and XXIV Panzer Corps to shift north, clean out the "northeast corner" of the Don bend, and get bridgeheads there for the advance to Stalingrad.”  |
| 1942-08-18 前後  | 保盧斯                                                 | 在「長期爭奪頓河」與「左翼暴露下直攻史達林格勒」之間，選後者                                                                                                                                            | hyperwar-ziemke/decision-19.txt:47  | “He took the latter, expecting that an imminent threat to Stalingrad would be enough to divert Eremenko's attention from the bridgehead.”                                           |
| 1942-08-23 夜    | 蘇軍統帥部                                             | 命令葉廖緬科集中兩方面軍空軍、設裝甲列車、日夜追擊，且「不要慌」                                                                                                                                        | hyperwar-ziemke/decision-19.txt:83  | “Above all, do not give way to panic, do not let the enemy scare you, and keep faith in your own strength.”                                                                         |
| 1942-08-26       | 維特斯海姆（主張撤）；保盧斯（不准）                   | 見 E1-15                                                                                                                                                                                                | hyperwar-ziemke/decision-19.txt:79  | “Paulus replied, "Do not retreat,"”                                                                                                                                                 |
| 1942-08-30       | 魏克斯                                                 | 敦促保盧斯削弱頓河兩岸前線，全力與霍特會合                                                                                                                                                              | hyperwar-ziemke/decision-19.txt:89  | “Weichs urged Paulus to strip his fronts east and west of the Don and put everything he could into getting a junction with Hoth.”                                                   |
| 1942-09-02       | 魏克斯                                                 | 命霍特不等第 6 軍團，直接轉向東進史達林格勒                                                                                                                                                             | hyperwar-ziemke/decision-19.txt:97  | “Weichs thereupon told Hoth to turn east into Stalingrad without waiting for Sixth Army.”                                                                                           |
| 1942-09-03       | 希特勒                                                 | 下令「消滅男性居民」，驅逐婦女（理由：人口親共）                                                                                                                                                        | hyperwar-ziemke/decision-19.txt:98  | “Hitler issued orders to "eliminate the male inhabitants" and deport the women”                                                                                                     |
| 1942-09-03       | 史達林（要求）；朱可夫（需等待）                       | 要北面部隊立刻攻擊；朱可夫要再等一天半運彈藥                                                                                                                                                            | hyperwar-ziemke/decision-19.txt:107 | “But Zhukov was not ready and had to wait another day and a half to bring up ammunition for his artillery.24”                                                                       |
| 1942-09-04       | 保盧斯                                                 | 向 OKH 提出進入冬季營區的計畫                                                                                                                                                                           | hyperwar-ziemke/decision-19.txt:99  | “During the day on the 4th, Paulus forwarded a plan to the OKH for going into winter quarters.”                                                                                     |
| 1942-09-05       | 史達林                                                 | 要朱可夫次日再試，說反擊已為史達林格勒爭取時間                                                                                                                                                          | hyperwar-ziemke/decision-19.txt:141 | “Nevertheless, Stalin told Zhukov to try again the next day.”                                                                                                                       |
| 1942-09-05       | 保盧斯                                                 | 中午取消 LI 軍攻入史達林格勒，空中支援全轉北線                                                                                                                                                          | hyperwar-ziemke/decision-19.txt:142 | “At midday, Paulus had canceled the LI Corps attack into Stalingrad and had diverted all of Sixth Army's air support to the north front.”                                           |
| 1942-09-06       | 維特斯海姆（主張）；保盧斯（不同意）                   | 維特斯海姆要求步兵與持續空中支援，即使要無限期推遲攻城；保盧斯說攻下史達林格勒才能騰出兵力給北線                                                                                                        | hyperwar-ziemke/decision-19.txt:150 | “"Stalingrad must fall," he said, "to free strength for the north front."”                                                                                                          |
| 1942-09-20       | 保盧斯（拒絕轉守）；魏克斯（撥一個師並考慮再撥兩個）   | 保盧斯 9 月 20 日再次否決轉入防守（先前維特斯海姆也提過），理由是全世界關注史達林格勒的「牆」，軍團主力必須放在史達林格勒                                                                               | hyperwar-ziemke/decision-19.txt:205 | “of Stalingrad makes it essential that the army's main effort now be at Stalingrad.”                                                                                                |

#### 未證實的線索（記憶或維基百科，沒有找到出處）

- 記憶：第 16 裝甲師（維特斯海姆麾下，指揮官為胡貝，之後在 9 月 16 日接任軍長）的先頭營於 8 月 23 日傍晚到達雷諾克以北的伏爾加河。這幾個檔都沒有這個細節，不能寫進資料。

#### 沒查到／不確定

- E1-02：兩個先遣隊的師番號。D17 沒寫。
- E1-03：F3 的 18 日、D17 的 19 日（註腳 18）孰是，兩者都未指明依據。
- E1-07：簽署的地點與時刻。
- E1-09：「阿克賽河」是哪一條（同名河多條，Ziemke 說史達林格勒東南 60 英里）；「沿鐵路」。
- E1-10：統一指揮日期 10 日或 13 日。
- E1-14：第 16 裝甲師與雷諾克；轟炸架次。
- E1-16：會合地點（貢恰拉或皮托姆尼克）；Ziemke 的「近衛第 1 集團軍」在 9 月 5 日是否同時被稱「第 1 突擊集團軍」，D19 沒有解釋。
- E1-17：9 月 3 日「兵臨市區西緣」的確切地點；D19 的 Gonchary、Voroponovo 是 9 月 2–3 日的線索。
- Ziemke 在 D17:203 寫「situation conference on the 20th」，上下文與註腳指向 7 月 30 日。
- 座標：加夫里洛夫卡、貢恰拉、雷諾克（聚落本身）、阿克賽河、史達林格勒北郊伏爾加河岸、塔茨因斯卡亞（位置表有列、未查座標）查不到；其餘見各事件座標表。Nominatim 在本次工作中多次被節流（HTTP 629），部分地點只能用維基數據補。

## 第二部分：9 月 3 日至 11 月 18 日（E2）

查證報告 E2，涵蓋 1942 年 9 月 3 日至 11 月 18 日（報告標題：市區與工廠區的戰鬥、蘇軍反攻的準備）。以下原文放入，標題降兩級。

### E2：1942 年 9 月 3 日至 11 月 18 日（市區與工廠區的戰鬥、蘇軍反攻的準備）事件查證

#### 怎麼查的

- 整段讀過並抄引文：`hyperwar-ziemke/decision-19.txt`（第 101–219 行，9 月部分）、`decision-21.txt`（第 168–386 行：Counteroffensive Plans、Stalingrad、A Winter Offensive）、`decision-22.txt`（第 6–180 行）、`defeat-3.txt`（第 70–216 行）。
- 補查：`blau/pam20-261a.txt` 的 10688–10960 行（1942 年 9 月德軍領導危機、哈爾德免職、羅馬尼亞第 3 軍團）。這個檔是 OCR，字之間有雙空白，引文照原樣抄（含雙空白，所以引文是整行或整行的一段）。
- 兩本書（decision-_、defeat-_）都查；日期或數字不同的列 C（E2-04、E2-06、E2-11、E2-14、E2-16）。
- 座標：Natural Earth 只有伏爾加格勒、莫斯科、慕尼黑；其餘用俄文與英文維基百科條目座標、維基數據（因 Nominatim 回 HTTP 629 無法使用，見「沒查到」）。
- 沒有動專案其他檔案，沒有下載書籍檔。暫存在 `/tmp/pf-stalingrad-1942/work/E2/`。

#### 結論摘要

- **E2-01** 朱可夫指揮城北三個集團軍反擊德軍北翼｜採用日期 1942-09-05｜等級 A｜候選「走廊」「朱可夫指揮」措辭過強；First Shock／First Guards 同段兩寫法
- **E2-02** 德軍第 4 裝甲軍團在庫波羅斯諾耶到達伏爾加河｜採用日期 1942-09-10｜等級 A｜一致；到河後馬上失去河邊地段
- **E2-03** 崔可夫接任第 62 集團軍司令｜採用日期 1942-09-12｜等級 A（就任日 B）｜崔可夫 12 日已就任；保盧斯文尼察之行查不到
- **E2-04** 德軍對市中心發動總攻｜採用日期 1942-09-13/14｜等級 C｜兩書對「到河」程度不同：14 日 15 點自來水廠 vs 從車站推到河要一週
- **E2-05** 近衛第 13 步兵師渡河進入市區｜採用日期 1942-09-14/15 夜｜等級 A｜夜間渡河由上下文推為 14/15 夜；第二本書沒寫
- **E2-06** 馬馬耶夫崗易手｜採用日期 1942-09-15/16｜等級 C｜德蘇說法衝突（15 日德軍拿下；16 日蘇軍稱奪回）
- **E2-07** 哈爾德被免職，蔡茨勒接任｜採用日期 1942-09-24｜等級 A｜一致；地點未明寫
- **E2-08** 保盧斯宣告市中心已確保｜採用日期 1942-09-26｜等級 A｜黨部大樓（第一本）與紅場政府大樓（第二本）稱呼不同
- **E2-09** 蘇軍方面軍改組與改名｜採用日期 1942-09-28｜等級 A（東南方面軍同日改名為推論）｜一致，日期只明寫頓河方面軍 28 日
- **E2-10** 德軍攻向工廠區與奧爾洛夫卡；10 月 6 日暫停進攻｜採用日期 1942-09-27 至 10-06｜等級 A｜一致；「突出部」一詞來源沒有
- **E2-11** 羅馬尼亞第 3 軍團接手頓河防線｜採用日期 1942-10-10（兩書說法不一）｜等級 C｜10 日（第一本）vs 9 月底（第二本）；起訖地名來源沒有
- **E2-12** 德軍進攻拖拉機廠並打進「街壘」廠｜採用日期 1942-10-14 至 17｜等級 A｜一致；拖拉機廠 15 日、街壘廠 16–17 日
- **E2-13** 德軍攻進「紅十月」廠｜採用日期 1942-10-23｜等級 A｜一致；是「攻佔約一半」
- **E2-14** 蘇軍反攻計畫「天王星」的提出、批准與準備｜採用日期 1942-09-12 至 11-13（各階段）｜等級 C｜構想 9/12–13 提、9/27–28 批准（朱可夫）vs 10/4 會議（第二本）；「重新設立」實為新設
- **E2-15** 德軍最後一次進攻，在「街壘」廠以東到達伏爾加河｜採用日期 1942-11-11｜等級 A（師名查不到）｜柳德尼科夫與工兵營查不到
- **E2-16** 德方對頓河側翼蘇軍集結的判斷與處置｜採用日期 1942-10-中 至 11-18｜等級 A（第 48 裝甲軍處置 C）｜10 日調司令部 vs 16 日決定預備軍
- **E2-17** 史達林批准反攻日期｜採用日期 1942-11-13 前後（日期來源未寫）｜等級 說明日 A／批准查不到｜只能寫 13 日說明計畫
- **E2-18** 希特勒在慕尼黑發表演說｜採用日期 1942-11-08｜等級 A（候選後半不成立）｜Ziemke 寫的是辯解沒有結束戰鬥，不是「已拿下」

#### E2-01. 朱可夫指揮城北三個集團軍反擊德軍北翼（1942-09-05）

**候選說法**：9 月 5 日朱可夫指揮城北的近衛第 1、第 24、第 66 集團軍反擊德軍北翼走廊，沒有打通

**來源說法**

- 9 月 5 日拂曉，朱可夫在近衛第 1 集團軍的觀察所，在德軍第 14 裝甲軍的北面防線對面看反擊開始。〔Q1〕
- 第 66 集團軍 9 點加入、第 24 集團軍 13 點加入；到那時莫斯卡連科（Moskalenko）的各師已被擋下並遭反擊。〔Q2〕
- 防守方：第 14 裝甲軍當天清掉六處左右的突破口，天黑前恢復完整防線，但「損失明顯」。〔Q3〕
- Ziemke 第二本書的說法：史達林格勒方面軍（被擠到第 6 軍團北翼）倉促部署近衛第 1 集團軍、第 24 集團軍與第 66 集團軍，9 月 5 日向南進攻；部隊訓練不足、幾乎沒有準備，但分量足以讓第 6 軍團忙了幾天。〔Q4〕〔Q5〕
- 失敗的判斷：9 月 10 日 Ziemke 寫史達林「必須同意」朱可夫的評估：北面再用同樣兵力同樣部署打下去「沒有用」。〔Q6〕
- 史達林在 5 日叫朱可夫隔天再試一次。〔Q7〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                    | 支持什麼                                                       |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:137 | “At dawn on the 5th, Zhukov was at a First Guards Army observation post opposite the XIV Panzer Corps north front to watch the start of the counterattack.” | 朱可夫 5 日在近衛第 1 集團軍觀察所看反擊開始                   |
| Q2   | hyperwar-ziemke/decision-19.txt:139 | “Sixty-sixth Army joined in at 0900 and Twenty-fourth Army at 1300. By then, Moskalenko's divisions were stopped and being hit by counterattacks.”          | 三個集團軍先後加入，第一線被擋住                               |
| Q3   | hyperwar-ziemke/decision-19.txt:142 | “The XIV Panzer Corps cleaned up half-a-dozen break-ins and had a tight front again before dark”                                                            | 德軍第 14 裝甲軍當日恢復防線                                   |
| Q4   | hyperwar-ziemke/defeat-3.txt:82     | “hastily deployed the First Guards, Twenty-fourth, and Sixty-sixth Armies on a short front due west of the Volga and on the 5th attacked south”             | 三個集團軍 5 日向南攻擊（第二本書）                            |
| Q5   | hyperwar-ziemke/defeat-3.txt:82     | “carried enough weight to keep Sixth Army preoccupied for several days”                                                                                     | 反擊的效果（第二本書）                                         |
| Q6   | hyperwar-ziemke/decision-19.txt:157 | “Stalin had to concur in Zhukov's assessment that on the north front, "further attacks with the same troops”                                                | 9 月 10 日朱可夫判斷再打無用（句子接到下一行，本則只抄到行尾） |
| Q7   | hyperwar-ziemke/decision-19.txt:141 | “Stalin told Zhukov to try again the next day.”                                                                                                             | 史達林要朱可夫隔天再試                                         |

**與候選說法不同的地方**：①候選寫「近衛第 1、第 24、第 66 集團軍」，來源只有第 1 集團軍冠「近衛」（First Guards），第 24、第 66 是一般集團軍（Twenty-fourth／Sixty-sixth Army），建議改成「近衛第 1 集團軍與第 24、第 66 集團軍」。②候選寫「近衛第 1 集團軍」，D19:137 與 D3:82 都寫 First Guards Army，但 D19:138 同一段又寫 "First Shock Army"（疑為 Ziemke 筆誤或同一支部隊，不確定），建議採 First Guards。③「北翼走廊」來源寫的是 "XIV Panzer Corps north front"（第 14 裝甲軍北面防線），沒有「走廊」一詞，建議寫「德軍第 14 裝甲軍北面防線」。④「朱可夫指揮」：來源只說他在觀察所看，實際在場指揮的集團軍司令是莫斯卡連科（First Guards）、馬利諾夫斯基（Sixty-sixth）、科茲洛夫（Twenty-fourth，D19:137），建議寫「朱可夫在場督戰」。⑤「沒有打通」：來源沒有逐字寫這一天「沒有突破」，只寫各師被擋下與後來的評估；結論由多處拼出，等級 A 但措辭請保守。

**建議寫進資料的內容**：日期 1942-09-05；地點：史達林格勒城北、德軍第 14 裝甲軍北面防線對面（來源沒有給村名，座標不給精確值，可參考 9 月 18 日同一地帶的科特盧班）；標題「蘇軍近衛第 1 集團軍與第 24、第 66 集團軍向北面防線反擊」；說明：朱可夫在近衛第 1 集團軍觀察所督戰，三軍先後攻擊，被德軍第 14 裝甲軍擋下，史達林要求隔天再打；等級 A；未確認：「First Shock Army」那句與「走廊」。

**地點座標**

| 地點                       | 經度   | 緯度   | 來源                                                            |
| -------------------------- | ------ | ------ | --------------------------------------------------------------- |
| 科特盧班（Kotluban，車站） | 44.221 | 48.948 | 俄文維基百科「Котлубань (станция)」條目座標（48.9479, 44.2208） |

備註：5 日的位置來源只寫「XIV Panzer Corps north front」；科特盧班是 9 月 18 日同一地帶攻勢的位置（D19:191），僅供參考

#### E2-02. 德軍第 4 裝甲軍團在庫波羅斯諾耶到達伏爾加河（1942-09-10）

**候選說法**：9 月 10 日德軍在庫波羅斯諾耶到達伏爾加河，第 62 集團軍與第 64 集團軍被隔開

**來源說法**

- 第一本書：9 月 10 日早晨，第 29 摩托化師（第 4 裝甲軍團）的一個營抵達伏爾加河的南郊庫波羅斯諾耶；夜裡河邊半英里被蘇軍擊退，之後四天混戰。〔Q1〕
- 同一段：這一天第 4 裝甲軍團楔入第 62 與第 64 集團軍之間，把第 62 集團軍隔在城內。〔Q2〕
- 第二本書：9 月 8 日至 10 日三天內，第 4 裝甲軍團以一個摩托化營為先鋒，在市區南緣楔入到伏爾加河。〔Q3〕
- 第二本書：該營被迫後退約半英里，又花了五天才在河邊站穩，崔可夫的第 62 集團軍「實際上」被孤立在史達林格勒橋頭堡。〔Q4〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                           | 支持什麼                                 |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:155 | “got a battalion through to the Volga at the southern Stalingrad suburb of Kuporosnoye”                                                                            | 第 29 摩托化師一個營 10 日到庫波羅斯諾耶 |
| Q2   | hyperwar-ziemke/decision-19.txt:157 | “Fourth Panzer Army drove a wedge between Sixty-second and Sixty-fourth Armies isolating Sixty-second Army inside the city”                                        | 10 日隔開第 62、第 64 集團軍             |
| Q3   | hyperwar-ziemke/defeat-3.txt:83     | “In three days, 8 to 10 September, Fourth Panzer Army, spearheaded by a motorized battalion, drove a wedge through to the Volga on the southern edge of the city.” | 9 月 8–10 日楔入到河（第二本書）         |
| Q4   | hyperwar-ziemke/defeat-3.txt:84     | “Sixty-second Army, General Leytenant Vasili I. Chuikov commanding, was then in effect isolated in the Stalingrad bridgehead.”                                     | 第 62 集團軍被孤立（第二本書）           |

**與候選說法不同的地方**：兩本書日期一致但範圍不同：第一本寫「10 日早晨」到河，第二本寫「8 至 10 日三天」。到河後馬上失去河邊半英里，「五天才站穩」，不宜寫成穩固佔領。

**建議寫進資料的內容**：日期 1942-09-10；地點庫波羅斯諾耶；標題「德軍到達庫波羅斯諾耶，第 62 集團軍被隔在城內」；說明：第 4 裝甲軍團一個營於 10 日到河，第 62 與第 64 集團軍被隔開；當夜失去河邊地段，之後數日混戰；等級 A；未確認：到河的確切時刻（只有「morning on the 10th」）。

**地點座標**

| 地點                        | 經度   | 緯度   | 來源                                                                       |
| --------------------------- | ------ | ------ | -------------------------------------------------------------------------- |
| 庫波羅斯諾耶（Kuporosnoye） | 44.454 | 48.654 | 俄文維基百科「Купоросный」條目座標；視為當年 Kuporosnoye 的今址是推定（B） |

#### E2-03. 崔可夫接任第 62 集團軍司令（1942-09-12）

**候選說法**：9 月 12 日崔可夫接任第 62 集團軍司令（原司令洛帕京）；同日保盧斯到文尼察見希特勒

**來源說法**

- 9 月 12 日早晨，葉廖緬科與赫魯雪夫向「新任」第 62 集團軍司令崔可夫做簡報。〔Q1〕
- 前任司令為洛帕京（A. I. Lopatin）中將，他在卡拉奇橋頭堡損失了該軍團大半，「不相信他的集團軍守得住這座城」；崔可夫發誓「守城或戰死」。〔Q2〕〔Q3〕
- 第二本書寫崔可夫已是第 62 集團軍司令，沒有寫任命日期。〔Q4〕
- 保盧斯到文尼察見希特勒：兩本書、20-261a 都沒有這件事（見「沒查到」）。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                            | 支持什麼                                                                      |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:166 | “In the morning on the 12th, Eremenko and Khrushchev briefed Chuikov, the newly appointed commanding general of Sixty-second Army.” | 12 日早晨簡報，崔可夫「新任」                                                 |
| Q2   | hyperwar-ziemke/decision-19.txt:166 | “The previous commander, General Leytenant A. I. Lopatin, who had lost the greater part of the army in the Kalach bridgehead”       | 前任司令洛帕京                                                                |
| Q3   | hyperwar-ziemke/decision-19.txt:166 | “"did not believe that his army could hold the city."”                                                                              | 洛帕京認為守不住（Ziemke 引號內為蘇聯方面說法，來源為 Chuikov 回憶錄，註 37） |
| Q4   | hyperwar-ziemke/defeat-3.txt:84     | “Sixty-second Army, General Leytenant Vasili I. Chuikov commanding”                                                                 | 第二本書：崔可夫為第 62 集團軍司令                                            |

**與候選說法不同的地方**：①「接任」的日期：來源只寫 12 日早晨崔可夫已是 "newly appointed"，沒有寫正式接任日，建議寫「12 日已就任（接受簡報）」，B+；②保盧斯在 12 日到文尼察見希特勒：在指定範圍內「查不到」（見「沒查到」），不可寫入資料。

**建議寫進資料的內容**：日期 1942-09-12（簡報日；任命日來源未寫）；地點：史達林格勒（第 62 集團軍司令部，具體位置 12 日未寫；13 日在馬馬耶夫崗掩蔽部）；標題「崔可夫就任第 62 集團軍司令」；說明：葉廖緬科與赫魯雪夫向新任司令崔可夫簡報，原司令洛帕京不相信守得住；等級 A（就任日 B）；保盧斯文尼察之行不要寫。

**地點座標**

| 地點                           | 經度   | 緯度   | 來源                                                                                  |
| ------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------- |
| 伏爾加格勒（史達林格勒）市中心 | 44.498 | 48.712 | Natural Earth populated places（tools/.cache/ne_10m_populated_places_simple.geojson） |

備註：12 日簡報地點來源未寫，座標僅用市中心作地圖定位點

#### E2-04. 德軍對市中心發動總攻（1942-09-13/14）

**候選說法**：9 月 13～14 日德軍對市中心發動總攻；9 月 14 日打到中央車站，並在自來水廠一帶到達伏爾加河

**來源說法**

- 第一本書：13 日早晨LI 軍的砲兵開火後，步兵從西北面壓向馬馬耶夫崗；入夜德軍已進到崗西一英里的樹林與韃靼壕溝終點，市區邊緣。〔Q1〕
- 14 日：第 48 裝甲軍在南區到達車站並把一個突擊矛頭打到察里察河；察里察河以北，LI 軍兩個師並排衝進市中心，12 點拿下「主車站」，15 點在自來水廠（waterworks）到達伏爾加河。〔Q2〕〔Q3〕
- 到天黑，LI 軍占有近一英里河岸，反坦克砲擊沉兩艘渡輪和一艘汽船。〔Q4〕
- 第二本書：13 日第 6 軍團攻入市中心，越過馬馬耶夫崗，到達「第一車站」（Railroad Station I），離河三分之一英里。〔Q5〕
- 蘇聯戰史（Ziemke 轉述《偉大衛國戰爭史》）：主車站 14 日上午易手五次。〔Q6〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                         | 支持什麼                                     |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:173 | “On the morning of the 13th, Chuikov was in the Sixty-second Army command post, a dugout on Mamai Hill, when LI Corps' artillery opened up from behind Razgulyayevka.”           | 13 日LI 軍砲兵開火，崔可夫在馬馬耶夫崗掩蔽部 |
| Q2   | hyperwar-ziemke/decision-19.txt:177 | “The 14th was another dark day for the defense. In the south quarter, XXXXVIII Panzer Corps reached the railroad station and forced a spearhead through to the Tsaritsa.”        | 14 日第 48 裝甲軍南區到車站                  |
| Q3   | hyperwar-ziemke/decision-19.txt:177 | “North of the river, LI Corps rammed two divisions abreast into the center of the city, by 1200 had the main railroad station, and at 1500 reached the Volga at the waterworks.” | 14 日 12 點主車站、15 點自來水廠到河         |
| Q4   | hyperwar-ziemke/decision-19.txt:177 | “By dark, the corps held almost a mile of river bank, and antitank guns set up there had sunk two ferries and a steamer.”                                                        | 14 日天黑占有近一英里河岸                    |
| Q5   | hyperwar-ziemke/defeat-3.txt:86     | “On 13 September Sixth Army attacked into the center of the city past Mamai Hill and to Railroad Station I, a third of a mile from the river.”                                   | 13 日總攻、到第一車站（第二本書）            |
| Q6   | hyperwar-ziemke/decision-19.txt:182 | “the main railroad station changed hands five times on the morning of the 14th”                                                                                                  | 主車站 14 日上午易手五次（蘇聯戰史說法）     |
| Q7   | hyperwar-ziemke/defeat-3.txt:92     | “the Sixth Army troops needed a week to push from the station through to the river”                                                                                              | 第二本書：從車站推到河邊花了一週             |

**與候選說法不同的地方**：①日期：總攻起日兩本書不同。第一本寫 13 日早晨砲擊與推進、14 日攻入市中心；第二本寫 13 日（總攻日）到車站。建議事件日期寫 9 月 13 日開始、9 月 14 日為主要突破日。②到河：第一本寫 14 日 15 點在自來水廠到河並占一英里河岸；第二本寫從車站推到河邊花了一週（"needed a week"）。兩說並存，列 C，建議資料寫「14 日一部到達河岸，掌握河岸需數日」，不要寫 14 日完全控制河岸。③「中央車站」：第一本寫 "the main railroad station"，第二本寫 "Railroad Station I"；Ziemke 沒有說是今 Волгоград-1，座標使用該站。④Ziemke 的 LI Corps 譯作 LI 軍（軍長賽德利茨），不要和LI 軍混用。

**建議寫進資料的內容**：日期 1942-09-13（發起）／09-14（到車站與河邊）；地點：市中心、中央車站、自來水廠；標題「德軍衝進市中心，14 日到達車站與河岸」；說明：第 6 軍團LI 軍與第 48 裝甲軍分南北進攻，14 日中午拿下主車站，下午在自來水廠到河；等級 C（河岸掌握程度兩書不同）；未確認：自來水廠的精確座標（查不到獨立座標，借用河岸一帶）。

**地點座標**

| 地點                                           | 經度   | 緯度   | 來源                                                                                            |
| ---------------------------------------------- | ------ | ------ | ----------------------------------------------------------------------------------------------- |
| 中央車站（Railroad Station I，今 Волгоград I） | 44.514 | 48.713 | 俄文維基百科「Волгоград I」條目座標（48.7125, 44.51361）                                        |
| 馬馬耶夫崗（Mamai Hill，Height 102）           | 44.537 | 48.742 | 維基數據 Q820002（48.7414, 44.5353）；俄文維基百科「Мамаев курган」48.74222, 44.53694           |
| 察里察河（Tsaritsa）河口一帶                   | 44.514 | 48.698 | 俄文維基百科「Царица (приток Волги)」條目座標（48.6975, 44.5142），為該條目標示點，不一定是河口 |

備註：自來水廠 (waterworks) 單獨座標查不到，不要硬給

#### E2-05. 近衛第 13 步兵師渡河進入市區（1942-09-14/15 夜）

**候選說法**：9 月 14/15 夜 羅季姆采夫的近衛第 13 步兵師渡過伏爾加河進入市區

**來源說法**

- 14 日，史達林在克里姆林宮與朱可夫、華西列夫斯基商議另一件大事時收到當天戰況報告。〔Q1〕
- 他指示華西列夫斯基叫葉廖緬科把史達林格勒地區最好的一個師派進去，即近衛第 13 步兵師（師長羅季姆采夫少將）。〔Q2〕
- 羅季姆采夫當天下午在崔可夫的司令部；這個 1 萬人的師於「夜間」渡河。〔Q3〕
- 之後：羅季姆采夫「確實成功」打破德軍在車站以東的河岸控制。〔Q4〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                    | 支持什麼                                    |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:179 | “he was conferring with Zhukov and Vasilevskiy in the Kremlin on a matter that enormously enhanced the strategic value of holding any part of Stalingrad.”                                                  | 14 日報告送到史達林時他在克里姆林宮         |
| Q2   | hyperwar-ziemke/decision-19.txt:180 | “He instructed Vasilevskiy to have Eremenko send in the best division in the Stalingrad area, the 13th Guards Order of Lenin Rifle Division under Hero of the Soviet Union, General Mayor A. I. Rodimtsev.” | 指示派近衛第 13 師                          |
| Q3   | hyperwar-ziemke/decision-19.txt:180 | “Rodimtsev was at Chuikov's headquarters in the afternoon, and the 10,000-man division crossed the river during the night.”                                                                                 | 14 日下午羅季姆采夫到崔可夫司令部，當夜渡河 |
| Q4   | hyperwar-ziemke/decision-19.txt:183 | “Rodimtsev, however, did succeed in breaking the German hold on the Volga east of the railroad station.”                                                                                                    | 近衛第 13 師打破車站以東德軍的河岸控制      |

**與候選說法不同的地方**：日期：來源只寫「14 日（下午）」與「the night」，夜間渡河是 14/15 夜（由上下文推出：該段主題為 14 日，之後接「on the 14th and 15th」與 15 日的戰況）。第二本書（defeat-3.txt）沒有提到羅季姆采夫或近衛第 13 師（全文 grep 落空，只是落空）。渡河地點來源只說 "the river"，沒有寫登陸點。

**建議寫進資料的內容**：日期 1942-09-14（下午抵司令部）／渡河 14/15 夜；地點：史達林格勒市區西岸（登陸點來源未寫）；標題「近衛第 13 步兵師夜渡伏爾加河」；說明：史達林指示派出最好的一個師，約 1 萬人於夜間渡河進入市區，隨後打破車站以東的德軍河岸控制；等級 A（僅第一本書）；未確認：具體登陸點、渡河人數是否全師（來源寫 10,000-man division）。

**地點座標**

| 地點                           | 經度   | 緯度   | 來源                                                                                  |
| ------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------- |
| 伏爾加格勒（史達林格勒）市中心 | 44.498 | 48.712 | Natural Earth populated places（tools/.cache/ne_10m_populated_places_simple.geojson） |

備註：登陸點來源未寫，用市中心作定位點

#### E2-06. 馬馬耶夫崗易手（1942-09-15/16）

**候選說法**：9 月 15～16 日 馬馬耶夫崗易手

**來源說法**

- 第一本書：德軍LI 軍 15 日拿下馬馬耶夫崗；隔天羅季姆采夫的一個團猛攻，若干蘇聯說法稱該團奪回並守住至少再十天。〔Q1〕
- 但第 6 軍團的紀錄顯示 15 日後蘇軍多次嘗試都沒能把德軍趕下崗。〔Q2〕
- 第二本書只寫 14 日後馬馬耶夫崗與車站的戰鬥激烈到分不出誰攻誰守，沒寫誰在何日擁有高地。〔Q3〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                               | 支持什麼                                           |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:182 | “The LI Corps took Mamai Hill on the 15th. The next day, one of Rodimtsev's regiments stormed it, and some Soviet accounts maintain the regiment retook it and held it for at least another ten days.” | 15 日德軍拿下；16 日蘇軍一個團猛攻，蘇聯說法稱奪回 |
| Q2   | hyperwar-ziemke/decision-19.txt:183 | “The Sixth Army records, on the other hand, indicate that repeated Soviet attempts failed to dislodge the Germans from the hill after the 15th.”                                                       | 德軍紀錄：15 日後德軍保有高地                      |
| Q3   | hyperwar-ziemke/defeat-3.txt:86     | “In the succeeding days the fighting at Mamai Hill and the railroad station became so heavy that it was all but impossible”                                                                            | 第二本書：戰鬥激烈到難分攻守                       |

**與候選說法不同的地方**：德蘇說法衝突（Ziemke 並列兩說，沒有裁決）：德方紀錄 15 日起德軍持有；蘇聯說法稱 16 日起蘇軍奪回並守住至少十天。列 C。建議資料寫「15 日德軍攻佔，16 日蘇軍反攻，之後歸屬各說不一」，不要寫成明確的易手結果。

**建議寫進資料的內容**：日期 1942-09-15（德軍佔領）／09-16（蘇軍反攻）；地點馬馬耶夫崗（Height 102）；標題「馬馬耶夫崗爭奪開始」；說明：德軍 15 日拿下，16 日近衛第 13 師一個團攻上，歸屬德蘇說法不一；等級 C；未確認：誰實際持有及何時。

**地點座標**

| 地點                                 | 經度   | 緯度   | 來源                                                                                  |
| ------------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------- |
| 馬馬耶夫崗（Mamai Hill，Height 102） | 44.537 | 48.742 | 維基數據 Q820002（48.7414, 44.5353）；俄文維基百科「Мамаев курган」48.74222, 44.53694 |

#### E2-07. 哈爾德被免職，蔡茨勒接任（1942-09-24）

**候選說法**：9 月 24 日哈爾德被免去陸軍參謀總長，蔡茨勒接任

**來源說法**

- 第一本書：希特勒 9 月 24 日免去哈爾德陸軍總參謀長職務，新任為蔡茨勒（Kurt Zeitzler，步兵上將）。〔Q1〕〔Q2〕
- 陸軍部 20-261a：9 月 9 日哈爾德得到通知希特勒打算免他的職，理由是他「已經無法負荷職位的心理要求」；蔡茨勒 24 日接替。〔Q3〕〔Q4〕
- 第二本書第 3 章只在別處提到哈爾德（defeat-3.txt:248，談曼斯坦的資歷），沒有寫免職。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                            | 支持什麼                                                                                                    |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-21.txt:278 | “Apparently doing that also was uppermost in his mind on 24 September when he dismissed Halder as chief of the Army General Staff.” | 24 日免職                                                                                                   |
| Q2   | hyperwar-ziemke/decision-21.txt:278 | “The new chief of the General Staff, General der Infanterie Kurt Zeitzler”                                                          | 蔡茨勒為新任總參謀長                                                                                        |
| Q3   | blau/pam20-261a.txt:10799           | “fied on the same day that Hitler intended to relieve him because he”                                                               | 9 月 9 日（同日）通知哈爾德希特勒打算免他（上一行為 "On 9 September … List … resignation"，見 10788-10790） |
| Q4   | blau/pam20-261a.txt:10801           | “der Infanterie (Lt. Gen.) Kurt Zeitzler replaced Haider on 24”                                                                     | 蔡茨勒 24 日接替哈爾德（OCR 把 Halder 印成 Haider；月份 September 在下一行 10802）                          |

**與候選說法不同的地方**：日期一致（Ziemke 與 20-261a 都是 24 日；20-261a 的 "24" 後面的 September 在下一行，需連看兩行，第 10801 行本身只有「24」）。候選說「被免去…蔡茨勒接任」成立。地點：來源沒寫免職當天在哪；20-261a:10826 寫 1942 年 9 月危機期間有目擊者在希特勒的文尼察大本營，但沒寫 24 日當天，不能斷言。

**建議寫進資料的內容**：日期 1942-09-24；地點：希特勒大本營（文尼察東北「狼人」），來源未明寫當天地點，建議標「推定」；標題「希特勒免去哈爾德，蔡茨勒接任總參謀長」；說明：希特勒 9 月 9 日起向哈爾德透露要免他，24 日正式免職，蔡茨勒接任；等級 A；未確認：免職當天的具體地點。

**地點座標**

| 地點                                                       | 經度   | 緯度   | 來源                                                                  |
| ---------------------------------------------------------- | ------ | ------ | --------------------------------------------------------------------- |
| 文尼察（Vinnitsa，希特勒「狼人」大本營在其東北約 10 英里） | 28.468 | 49.232 | OpenStreetMap Nominatim（49.232, 28.468，首輪查詢成功）；在地圖範圍外 |

備註：文尼察在地圖範圍外；來源僅說危機期間希特勒在文尼察（BL:10826），24 日當天地點不確定

#### E2-08. 保盧斯宣告市中心已確保（1942-09-26）

**候選說法**：9 月 26 日保盧斯宣告市中心已拿下（納粹旗升上市中心廣場的建築）

**來源說法**

- 第一本書：保盧斯 26 日下午宣告市中心已確保，此前碼頭、最後幾棟政府建築與崔可夫原司令部的大掩蔽部已被攻佔。〔Q1〕
- 保盧斯當天的報告：「中午起，德國戰旗已在黨部大樓上飄揚」。〔Q2〕
- 但抵抗「實際上遠遠沒有結束」。〔Q3〕
- 第二本書：26 日保盧斯報告第 6 軍團已在紅場的政府大樓上升起納粹旗。〔Q4〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                               | 支持什麼                                                 |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:209 | “Paulus declared the center of the city secured on the afternoon on the 26th, after the docks, the last government buildings, and the big bunker in which Chuikov's headquarters had been were taken.” | 26 日下午宣告市中心確保                                  |
| Q2   | hyperwar-ziemke/decision-19.txt:209 | “"Since noon," he reported, "the German war flag has been flying over the party buildings."”                                                                                                           | 中午起戰旗飄在黨部大樓（來源為第 6 軍團戰爭日誌，註 52） |
| Q3   | hyperwar-ziemke/decision-19.txt:209 | “The resistance was actually far from over on either side of the Tsaritsa”                                                                                                                             | 抵抗仍在                                                 |
| Q4   | hyperwar-ziemke/defeat-3.txt:93     | “on the 26th Paulus reported that the army had raised the Swastika over the government building in the Red Square”                                                                                     | 26 日在紅場政府大樓升納粹旗（第二本書）                  |

**與候選說法不同的地方**：兩本書日期一致（26 日）。建築說法略異：第一本是 "party buildings"（黨部大樓），第二本是 "the government building in the Red Square"（紅場的政府大樓）。候選的「市中心廣場的建築」符合第二本；兩者都是德方（第 6 軍團戰爭日誌）報告，不是蘇軍承認。列 A，說明裡兩個稱呼並列。

**建議寫進資料的內容**：日期 1942-09-26；地點：市中心廣場（紅場，今 Площадь Павших Борцов）一帶；標題「德軍宣告市中心已拿下，戰旗升上市中心建築」；說明：保盧斯報告中午起戰旗飄在黨部／政府大樓上，宣告市中心確保，但抵抗仍在察里察河兩側；等級 A；未確認：旗是哪一棟建築（兩書稱呼不同）。

**地點座標**

| 地點                                               | 經度   | 緯度   | 來源                                                              |
| -------------------------------------------------- | ------ | ------ | ----------------------------------------------------------------- |
| 市中心廣場（Red Square，今 Площадь Павших Борцов） | 44.515 | 48.708 | 俄文維基百科「Площадь Павших Борцов」條目座標（48.70833, 44.515） |

#### E2-09. 蘇軍方面軍改組與改名（1942-09-28）

**候選說法**：9 月 28 日蘇軍改組方面軍：原史達林格勒方面軍改稱頓河方面軍（羅科索夫斯基），東南方面軍改稱史達林格勒方面軍（葉廖緬科）

**來源說法**

- 第一本書：羅科索夫斯基被調來接掌史達林格勒方面軍，該方面軍 9 月 28 日改名頓河方面軍。〔Q1〕
- 葉廖緬科卸下兼任的雙重指揮，保留東南方面軍，該方面軍改名後成為史達林格勒方面軍。〔Q2〕
- 第二本書同樣的改組，但沒有寫日期。〔Q3〕
- 數字註：Ziemke 引《蘇聯軍事史》與蘇聯戰史（註 53：IVOVSS vol. II pp. 242-44、IVMV vol. V p. 187），這是 Ziemke 轉述蘇聯出版的戰史。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                              | 支持什麼                       |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Q1   | hyperwar-ziemke/decision-19.txt:211 | “General Rokossovskiy, who had proved himself during the summer at Bryansk Front, was being brought in to take over Stalingrad Front, which on 28 September was renamed Don Front.”   | 28 日改名頓河方面軍            |
| Q2   | hyperwar-ziemke/decision-19.txt:211 | “Eremenko relinquished his double command but kept Southeast Front, which, renamed, became Stalingrad Front.”                                                                         | 東南方面軍改名史達林格勒方面軍 |
| Q3   | hyperwar-ziemke/defeat-3.txt:95     | “General Leytenant Konstantin K. Rokossovskiy assumed command of Stalingrad Front, which was renamed Don Front. Yeremenko took command of Southeast Front, renamed Stalingrad Front.” | 第二本書：同一改組，無日期     |

**與候選說法不同的地方**：①28 日這個日期只用在「史達林格勒方面軍→頓河方面軍」；東南方面軍改名來源寫 "renamed" 沒有明寫同一天，把兩個改名都放 28 日是推論（B）。②羅科索夫斯基「就任」日：第一本寫 "was being brought in"，第二本寫 "assumed command"，也都沒有單獨寫到任日。

**建議寫進資料的內容**：日期 1942-09-28（頓河方面軍改名日；東南→史達林格勒方面軍同日為推論）；地點：沒有（指揮機構調整）；標題「蘇軍改組方面軍，頓河方面軍成立」；說明：羅科索夫斯基接掌改名為頓河方面軍的原史達林格勒方面軍，葉廖緬科專任改名後的史達林格勒方面軍；等級 A（東南方面軍改名日 B）。

**地點座標**

（這個事件沒有對應的地點）

#### E2-10. 德軍攻向工廠區與奧爾洛夫卡；10 月 6 日暫停進攻（1942-09-27 至 10-06）

**候選說法**：9 月底～10 月初德軍攻向工廠區的工人新村與奧爾洛夫卡突出部；10 月 6 日保盧斯因步兵耗盡暫停進攻

**來源說法**

- 保盧斯下令 9 月 27 日開始向北進攻；第一天的目標包括 107.5 高地、其西北的街區與「紅十月」工人新村西北的溝谷。〔Q1〕〔Q2〕
- 28 日LI 軍拿下「街壘」居民點約一半；30 日第 14 裝甲軍從北面攻入奧爾洛夫卡。〔Q3〕〔Q4〕
- 10 月 1 日起「拉鋸戰」，保盧斯與參謀長多次警告步兵不足。〔Q5〕
- 10 月 6 日：第 6 軍團戰爭日誌記「因步兵戰鬥兵力異常低下，軍團向史達林格勒的攻勢必須暫時中止」。〔Q6〕
- 第二本書：6 日保盧斯暫時停止攻擊；有一個師的步兵營平均只剩 3 名軍官、11 名士官、62 人。〔Q7〕
- 同日（6 日）希特勒「重申完全佔領史達林格勒是 B 集團軍群最重要任務」。〔Q8〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                  | 支持什麼                              |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Q1   | hyperwar-ziemke/decision-19.txt:209 | “but he had issued orders three days before to start the drive north on the 27th.”                                                                        | 9 月 27 日開始向北進攻（命令 3 天前） |
| Q2   | hyperwar-ziemke/decision-19.txt:213 | “The objectives taken were "Height 107.5, the blocks of houses northwest of there, and the gully northwest of Krasny Oktyabr [the worker's settlement]."” | 第一天目標（戰爭日誌）                |
| Q3   | hyperwar-ziemke/decision-19.txt:213 | “On the 28th, LI Corps took "about half" of the Barrikady settlement”                                                                                     | 28 日街壘居民點約一半                 |
| Q4   | hyperwar-ziemke/decision-19.txt:213 | “The 30th brought no change at LI Corps, but XIV Panzer Corps broke into Orlovka from the north.”                                                         | 30 日第 14 裝甲軍攻入奧爾洛夫卡       |
| Q5   | hyperwar-ziemke/decision-19.txt:219 | “On 1 October, "in seesawing battle," Sixth Army held what it had so far taken”                                                                           | 10 月 1 日拉鋸戰                      |
| Q6   | hyperwar-ziemke/decision-19.txt:221 | “"The army's attack into Stalingrad had to be temporarily suspended [today] because of the exceptionally low infantry combat strengths."”                 | 10 月 6 日暫停（第 6 軍團戰爭日誌）   |
| Q7   | hyperwar-ziemke/defeat-3.txt:109    | “On 6 October Paulus temporarily stopped the attack in Stalingrad. His infantry strength was too low.”                                                    | 第二本書：6 日暫停（步兵兵力太低）    |
| Q8   | hyperwar-ziemke/decision-22.txt:8   | “"reaffirmed the total occupation of Stalingrad as Army Group B's most important mission."”                                                               | 6 日希特勒重申                        |

**與候選說法不同的地方**：日期兩書一致（6 日）。候選說「工人新村」：Ziemke 把 Krasny Oktyabr 稱為 "the worker's settlement"（D19 Q2），且 D19:127 說工廠西邊有工人居民點（workers' settlements）。Ziemke 沒有寫「暫停是因為步兵耗盡」以外的原因，措辭一致。「9 月底～10 月初」的「奧爾洛夫卡突出部」：來源只有 "Orlovka" 一詞，沒有寫「突出部」（salient），建議寫「奧爾洛夫卡」。

**建議寫進資料的內容**：日期 1942-09-27 至 10-06（暫停日 10-06）；地點：「街壘」「紅十月」工人居民點、奧爾洛夫卡；標題「德軍北攻工廠區，10 月 6 日因步兵耗盡暫停」；說明：9 月 27 日起第 6 軍團北攻，30 日第 14 裝甲軍攻入奧爾洛夫卡，10 月 6 日因步兵兵力過低暫停；等級 A。

**地點座標**

| 地點                                | 經度   | 緯度   | 來源                                                                                                          |
| ----------------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------- |
| 奧爾洛夫卡（Orlovka）               | 44.534 | 48.847 | 俄文維基百科「Орловка (село, Волгоградская область)」（48.8465, 44.5338）；推定與 Ziemke 的 Orlovka 同一地，B |
| 「街壘」廠（Barrikady gun factory） | 44.580 | 48.776 | 俄文維基百科「Баррикады (производственное объединение)」條目座標（48.776, 44.58）                             |
| 「紅十月」廠（Krasny Oktyabr）      | 44.562 | 48.762 | 俄文維基百科「Красный Октябрь (Волгоград)」與維基數據 Q580093 相同（48.762, 44.562）                          |

#### E2-11. 羅馬尼亞第 3 軍團接手頓河防線（1942-10-10（兩書說法不一））

**候選說法**：10 月 10 日前後 羅馬尼亞第 3 軍團接手克列茨卡亞到謝拉菲莫維奇一帶的頓河防線

**來源說法**

- 第一本書：10 月 10 日羅馬尼亞第 3 軍團接管霍皮奧爾河（Khoper）（Khoper）以東的頓河防線。〔Q1〕
- 第一本書：第 3 軍團共 11 個師，自 A 集團軍群調來；希特勒 9 月初同意調動。〔Q2〕〔Q3〕
- 第二本書：9 月底羅馬尼亞第 3 軍團上來接管第 6 軍團在頓河以西的防線，保盧斯開始把重心東移。〔Q4〕
- 陸軍部 20-261a：羅馬尼亞第 3 軍團已就位於義大利第 8 軍團與德軍第 6 軍團之間；24 日該軍團向陸軍總部抱怨要守 105 英里。〔Q5〕〔Q6〕
- 謝拉菲莫維奇橋頭堡在羅馬尼亞第 3 軍團防區（Ziemke 第一本書，10 月底）。〔Q7〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                     | 支持什麼                                                                                                                   |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:20  | “On the 10th, Rumanian Third Army took over the Don front east of the Khoper River.”                                         | 10 日接管霍皮奧爾河（Khoper）以東頓河防線                                                                                  |
| Q2   | hyperwar-ziemke/decision-19.txt:196 | “Rumanian Third Army, eleven divisions all told, was coming in from Army Group A.”                                           | 11 個師、自 A 集團軍群調來                                                                                                 |
| Q3   | hyperwar-ziemke/decision-19.txt:198 | “Hitler had finally let Third Army be transferred, in early September”                                                       | 9 月初獲准調動                                                                                                             |
| Q4   | hyperwar-ziemke/defeat-3.txt:101    | “began shifting his full weight east when the Rumanian Third Army moved up to take over Sixth Army's front west of the Don.” | 第二本書：9 月底接管頓河以西防線                                                                                           |
| Q5   | blau/pam20-261a.txt:10900           | “After the Romanian Third Army had finally arrived and taken up”                                                             | 羅馬尼亞第 3 軍團終於到達並占位（OCR；下一行起接「along the Don between the Italian Eighth and the German Sixth Armies」） |
| Q6   | blau/pam20-261a.txt:10908           | “the Romanian Third Army would have to defend a 105-mile sector”                                                             | 24 日羅馬尼亞第 3 軍團需要防守 105 英里                                                                                    |
| Q7   | hyperwar-ziemke/decision-21.txt:369 | “the buildup against Army Group B was limited to the Serafimovich bridgehead in the Rumanian Third Army sector”              | 謝拉菲莫維奇橋頭堡在羅馬尼亞第 3 軍團防區                                                                                  |

**與候選說法不同的地方**：①日期（列 C）：第一本寫 10 月 10 日接管霍皮奧爾河（Khoper）以東頓河防線；第二本寫 9 月底「上來接管」；兩者可能是「到達與逐段接防」的不同階段，來源沒有說明。建議寫「9 月底起逐步接防，10 月 10 日接管霍皮奧爾河（Khoper）以東」。②「克列茨卡亞到謝拉菲莫維奇」：來源沒有逐字寫這個區段界線；只能由「頓河戰線」「謝拉菲莫維奇橋頭堡在羅馬尼亞第 3 軍團防區」推得，克列茨卡亞在這條線上是一個 URANUS 的突破點（D22:136），但接防區段的起訖兩地名來源沒寫，不能寫成事實。

**建議寫進資料的內容**：日期 1942-10-10（Ziemke 第一本書）；地點：頓河防線（霍皮奧爾河（Khoper）以東），謝拉菲莫維奇橋頭堡在其防區；標題「羅馬尼亞第 3 軍團接管頓河防線」；說明：自 9 月底起上來接防，10 月 10 日接管霍皮奧爾河（Khoper）以東頓河正面，使德軍第 6 軍團可把兵力調入市區；等級 C；未確認：防區起訖地名。

**地點座標**

| 地點                         | 經度   | 緯度   | 來源                                                                                                    |
| ---------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------- |
| 克列茨卡亞（Kletskaya）      | 43.062 | 49.315 | 英文／俄文維基百科「Клетская」條目座標（49.31472, 43.06194）；位在頓河北岸，今日同名聚落                |
| 謝拉菲莫維奇（Serafimovich） | 42.733 | 49.583 | 俄文維基百科「Серафимович (город)」條目座標（49.58333, 42.73333）；在地圖範圍內（東經 42.7、北緯 49.6） |

備註：兩地僅作防線兩端參考，來源沒有說這就是接防的起訖點

#### E2-12. 德軍進攻拖拉機廠並打進「街壘」廠（1942-10-14 至 17）

**候選說法**：10 月 14 日德軍對拖拉機廠發動大規模進攻；10 月 15～17 日拿下拖拉機廠，打進「街壘」廠

**來源說法**

- 14 日清晨，保盧斯把前進指揮所設在拖拉機廠西邊的戈羅季什切；第 14 裝甲師約 10 點進入拖拉機廠。〔Q1〕
- 15 日 7 點前，第 14 裝甲師一個裝甲擲彈兵團打到拖拉機廠以東的伏爾加河；天黑拖拉機廠與磚廠已被佔領，第 62 集團軍橋頭堡被一分為二。〔Q2〕〔Q3〕
- 16 日中午德軍已拿下一半「街壘」（gun factory）；17 日拿下槍砲廠與其西邊街區。〔Q4〕〔Q5〕
- 第二本書：10 月 14 日重新發動進攻，「第二天」德軍拿下北區拖拉機廠並到達伏爾加河，把橋頭堡一分為二。〔Q6〕
- 術語：Ziemke 把 "the Barrikady gun factory" 與 "gun factory" 當同一座工廠，即「街壘」廠。〔Q7〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                           | 支持什麼                                     |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:37  | “The tanks and panzer grenadiers of the 14th Panzer Division had moved out at daylight in light rain. They were into the tractor factory by 1000.” | 14 日 10 點進入拖拉機廠                      |
| Q2   | hyperwar-ziemke/decision-22.txt:37  | “by 0700 the next morning, it had one of its panzer grenadier regiments through to the Volga east of the tractor factory.”                         | 15 日 7 點到達拖拉機廠以東的河岸             |
| Q3   | hyperwar-ziemke/decision-22.txt:37  | “the tractor factory and brickworks were occupied;”                                                                                                | 15 日天黑拖拉機廠與磚廠被佔領                |
| Q4   | hyperwar-ziemke/decision-22.txt:39  | “The 14th Panzer and 305th Infantry Divisions turned south in the morning on the 16th. They had half of the gun factory by 1200.”                  | 16 日中午拿下一半街壘廠                      |
| Q5   | hyperwar-ziemke/decision-22.txt:39  | “When the gun factory and the blocks of houses to the west of it were taken on the 17th”                                                           | 17 日拿下街壘廠與西邊街區                    |
| Q6   | hyperwar-ziemke/defeat-3.txt:119    | “The second day, the Germans took the tractor factory in the northern quarter and reached the Volga, splitting the bridgehead in two.”             | 第二本書：第二天拿下拖拉機廠、到河、一分為二 |
| Q7   | hyperwar-ziemke/decision-19.txt:127 | “the Krasny Oktyabr metallurgical works, a bread bakery, the Barrikady gun factory, a brick works, a large tractor plant”                          | "Barrikady gun factory" 即街壘廠             |

**與候選說法不同的地方**：日期兩書一致（14 日開打、15 日拿下拖拉機廠）。細節：候選「15～17 日拿下拖拉機廠、打進街壘廠」中，拖拉機廠 15 日天黑前已佔領，街壘廠 16 日午前半、17 日全部；建議拆成兩點日期 15 日（拖拉機廠、河岸）與 16-17 日（街壘廠）。「大規模進攻」是候選措辭，來源 D22:25 說保盧斯計畫「分段拿下、由北往南」。

**建議寫進資料的內容**：日期 1942-10-14（發起）／10-15（拖拉機廠、河岸）／10-16~17（街壘廠）；地點：拖拉機廠、磚廠、斯巴達科夫卡、街壘廠；標題「德軍拿下拖拉機廠，切斷第 62 集團軍橋頭堡並打進街壘廠」；說明：14 日第 14 裝甲師與第 305 步兵師領頭，15 日到河把橋頭堡一分為二，16-17 日攻下街壘廠；等級 A。

**地點座標**

| 地點                                | 經度   | 緯度   | 來源                                                                                                                                                                               |
| ----------------------------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 拖拉機廠（Tractor Factory）         | 44.606 | 48.802 | 維基數據 Q2562433（48.8022, 44.6061）；俄文維基百科同                                                                                                                              |
| 「街壘」廠（Barrikady gun factory） | 44.580 | 48.776 | 俄文維基百科「Баррикады (производственное объединение)」條目座標（48.776, 44.58）                                                                                                  |
| 斯巴達科夫卡（Spartakovka）         | 44.633 | 48.817 | 俄文維基百科「Спартановка」條目座標（48.81667, 44.63333）                                                                                                                          |
| 雷諾克（Rynok）                     | 44.646 | 48.825 | 俄文維基百科「Рынок (посёлок, Сталинград)」條目座標（48.82472, 44.64611）                                                                                                          |
| 戈羅季什切（Gorodishche）           | 44.476 | 48.809 | 俄文維基百科「Городище (Волгоградская область)」條目座標（48.80917, 44.47611）。保盧斯 10 月 14 日前進指揮所位置，Ziemke 寫「in Gorodishche, west of the tractor factory」，對得上 |

#### E2-13. 德軍攻進「紅十月」廠（1942-10-23）

**候選說法**：10 月 23 日前後 德軍攻進「紅十月」廠

**來源說法**

- 第一本書：LI 軍 23 日由第 79 步兵師領頭再度動起來，下午已占冶金廠一半、麵包廠西邊街區與大半麵包廠，入夜在伏爾加河有一個矛頭。〔Q1〕〔Q2〕
- 第二本書：23 日（特別順利的一天）德軍拿下「紅十月」冶金廠一半、幾個街區與大半麵包廠遺跡。〔Q3〕
- 術語：D19:127 把 "the Krasny Oktyabr metallurgical works" 並列；第一本書用 "metallurgical works/plant" 代稱。

**引文**

| 代號 | 檔案:行號                          | 逐字引文                                                                                                                                         | 支持什麼                        |
| ---- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:57 | “The LI Corps, under General Seydlitz, went back into motion on the 23d with 79th Infantry Division in the lead.”                                | 23 日LI 軍再度動起來            |
| Q2   | hyperwar-ziemke/decision-22.txt:57 | “It had half of the metallurgical works, the blocks of houses west of the bread bakery, and most of the bakery itself in its hands by afternoon” | 下午占冶金廠一半                |
| Q3   | hyperwar-ziemke/defeat-3.txt:122   | “On an especially successful day, 23 October, they took half the "Red October" metallurgical works”                                              | 第二本書：23 日拿下紅十月廠一半 |

**與候選說法不同的地方**：日期兩書一致（23 日）。第一本書把這個工廠稱 "metallurgical works"，第二本書直接稱 "Red October"，兩者對應紅十月冶金廠，Ziemke 沒有明說是同一座但上下文（D19:127 列廠序）支持。「攻進」：兩書寫的是「拿下一半」，建議寫「攻佔約一半」。

**建議寫進資料的內容**：日期 1942-10-23；地點「紅十月」廠；標題「德軍攻佔紅十月廠一半」；說明：第 79 步兵師領頭，23 日下午占冶金廠約一半與麵包廠，入夜在伏爾加河有一個矛頭；等級 A。

**地點座標**

| 地點                           | 經度   | 緯度   | 來源                                                                                 |
| ------------------------------ | ------ | ------ | ------------------------------------------------------------------------------------ |
| 「紅十月」廠（Krasny Oktyabr） | 44.562 | 48.762 | 俄文維基百科「Красный Октябрь (Волгоград)」與維基數據 Q580093 相同（48.762, 44.562） |

#### E2-14. 蘇軍反攻計畫「天王星」的提出、批准與準備（1942-09-12 至 11-13（各階段））

**候選說法**：10 月底 蘇軍在西南方面軍（瓦圖京）重新設立之下準備反攻；反攻計畫「天王星」由朱可夫、華西列夫斯基提出並獲史達林批准（哪幾天、怎麼說的）

**來源說法**

- 提出：朱可夫自述，9 月 12 日他與華西列夫斯基、史達林討論如何打破第 6 軍團在伏爾加河北的控制時，兩人想到要另找辦法；兩人隔天花一整天在總參謀部研究，深夜回史達林辦公室提出「繼續以積極防禦消耗敵人；準備反攻，在史達林格勒給敵人毀滅性打擊」。〔Q1〕
- 批准：9 月 27 或 28 日朱可夫與華西列夫斯基回莫斯科，提出標在地圖上、兩人簽名的反攻構想，史達林討論後在上面寫「Approved」並簽名。〔Q2〕〔Q3〕
- Ziemke 的評論：這個構想「顯然不是史達林的，而是朱可夫與華西列夫斯基的」。〔Q4〕
- 這一段（12–13 日提出、27–28 日批准）是 Ziemke 轉述朱可夫回憶錄（"As Zhukov tells it"），是蘇聯方面的說法。
- 第二本書：10 月 4 日朱可夫與華西列夫斯基代表最高統帥部主持會議，「開始」史達林格勒反攻的規畫。〔Q5〕
- 準備：西南方面軍司令部 10 月 28 日才「前調」，司令瓦圖京；接管第 6、近衛第 1、第 63、第 5 坦克、第 21 集團軍。〔Q6〕〔Q7〕
- 保密：各方面軍司令直到 10 月中才被告知；10 月 15 日起方面軍奉令轉入防禦。〔Q8〕
- 11 月 13 日：朱可夫與華西列夫斯基向政治局與最高統帥部說明「天王星」。〔Q9〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                 | 支持什麼                            |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Q1   | hyperwar-ziemke/decision-21.txt:181 | “As Zhukov tells it, he, Vasilevskiy, and Stalin were discussing on 12 September how to break Sixth Army's hold on the Volga north of Stalingrad”                                        | 9 月 12 日討論（朱可夫自述）        |
| Q2   | hyperwar-ziemke/decision-21.txt:181 | “Late in the month, on the 27th or the 28th, they returned to Moscow and presented their conception of the counteroffensive plotted on a map”                                            | 9 月 27 或 28 日提出構想            |
| Q3   | hyperwar-ziemke/decision-21.txt:181 | “Stalin added the word "Approved" and his signature.”                                                                                                                                    | 史達林批准、簽名                    |
| Q4   | hyperwar-ziemke/decision-21.txt:173 | “the idea, apparently, was not Stalin's but Zhukov's and Vasilevskiy's.”                                                                                                                 | 構想出自朱可夫與華西列夫斯基        |
| Q5   | hyperwar-ziemke/defeat-3.txt:172    | “On 4 October Zhukov and Vasilevskiy, representing the Stavka, headed a conference that initiated planning for a Soviet counteroffensive at Stalingrad.”                                 | 第二本書：10 月 4 日會議啟動規畫    |
| Q6   | hyperwar-ziemke/defeat-3.txt:172    | “On 28 October, Headquarters, Southwest Front, under General Leytenant N. F. Vatutin, moved in to take command of Sixth, First Guards, Sixty-third, Fifth Tank, and Twenty-first Armies” | 10 月 28 日西南方面軍司令部前調     |
| Q7   | hyperwar-ziemke/decision-21.txt:205 | “Headquarters, Southwest Front, was not brought forward until 28 October.”                                                                                                               | 第一本書：10 月 28 日才前調         |
| Q8   | hyperwar-ziemke/decision-21.txt:203 | “The front commanders were not told about the secret of URANUS until mid-October”                                                                                                        | 方面軍司令 10 月中才得知            |
| Q9   | hyperwar-ziemke/decision-22.txt:85  | “On 13 November, Zhukov and Vasilevskiy explained URANUS to the members of the Politburo and the Stavka”                                                                                 | 11 月 13 日向政治局與最高統帥部說明 |

**與候選說法不同的地方**：兩本書的起點不同（列 C）：第一本書寫構想 9 月 12–13 日提出、27/28 日批准（朱可夫說法，轉述）；第二本書寫 10 月 4 日會議「initiated planning」。兩說不矛盾（前者是構想，後者是規畫會議），但日期不同，建議資料寫「9 月底批准構想（朱可夫自述），10 月 4 日開規畫會議，10 月 28 日西南方面軍司令部前調」。「重新設立」：來源寫 "activate a new front headquarters"（啟用新方面軍司令部），不是「重新設立」，建議寫「新設」。「怎麼說的」：批准的詞是 "Approved"（朱可夫轉述）。

**建議寫進資料的內容**：日期 1942-09-12（討論）／09-27 或 28（批准，朱可夫自述）／10-04（規畫會議）／10-28（西南方面軍前調）／11-13（向政治局說明）；地點：莫斯科（史達林辦公室，來源寫 "Stalin's office"、"returned to Moscow"）；標題「蘇軍批准並準備『天王星』反攻」；等級 C（各階段日期兩書不同）；未確認：批准日確切是 27 或 28 日。

**地點座標**

| 地點                               | 經度   | 緯度   | 來源                                                                                     |
| ---------------------------------- | ------ | ------ | ---------------------------------------------------------------------------------------- |
| 莫斯科（史達林辦公室、最高統帥部） | 37.614 | 55.754 | Natural Earth populated places；在地圖範圍外                                             |
| 克列茨卡亞（Kletskaya）            | 43.062 | 49.315 | 英文／俄文維基百科「Клетская」條目座標（49.31472, 43.06194）；位在頓河北岸，今日同名聚落 |

備註：克列茨卡亞是西南方面軍主攻區域上游的地標（D21:184 "upstream from Kletskaya"）；司令部本身位置來源未寫

#### E2-15. 德軍最後一次進攻，在「街壘」廠以東到達伏爾加河（1942-11-11）

**候選說法**：11 月 11 日德軍最後一次進攻（工兵營），在「街壘」廠以東到達伏爾加河，把柳德尼科夫師隔開

**來源說法**

- 第一本書：11 日開打前 4 小時，在零下的天氣中，LI 軍在槍砲廠（街壘廠）以東發動進攻；入夜一個矛頭到達俯瞰伏爾加河的懸崖、另一個到河邊。〔Q1〕〔Q2〕
- 第二本書：11 日德軍在較大橋頭堡北端附近突破到河，「切斷了一個師」。〔Q3〕
- 第一本書有一節標題「The Last Round」，並寫到約 16 日之後已不可能再有「最後一次大推進」的想法與談論。〔Q4〕〔Q5〕
- 工兵營：第一本書 11 月 3 日寫 OKH 將調 5 個工兵營給保盧斯，要與步兵合編為裝甲擲彈兵團幕僚指揮的戰鬥群；但沒有逐字寫 11 日這次進攻用了工兵營。〔Q6〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                   | 支持什麼                       |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Q1   | hyperwar-ziemke/decision-22.txt:109 | “Four hours before daylight on the 11th, in freezing weather, Seydlitz struck east of the gun factory.”                                                                    | 11 日在槍砲廠以東發動進攻      |
| Q2   | hyperwar-ziemke/decision-22.txt:109 | “By nightfall, one spearhead had reached the cliff overlooking the river and another was on the shore.”                                                                    | 入夜到達懸崖與河岸             |
| Q3   | hyperwar-ziemke/defeat-3.txt:126    | “On 11 November the Germans broke through to the river near the northern end of the larger bridgehead and cut off one division.”                                           | 第二本書：突破到河、切斷一個師 |
| Q4   | hyperwar-ziemke/decision-22.txt:119 | “There could not be any more thought or talk of one last big push in Stalingrad.”                                                                                          | 之後不再有「最後大推進」的想法 |
| Q5   | hyperwar-ziemke/decision-22.txt:107 | “The Last Round”                                                                                                                                                           | 節標題「最後一輪」             |
| Q6   | hyperwar-ziemke/decision-22.txt:86  | “Sixth Army, he added, would be getting the five pioneer battalions in the next week, and they should be combined with infantry under panzer grenadier regimental staffs.” | 5 個工兵營將編入（11 月 3 日） |

**與候選說法不同的地方**：①「柳德尼科夫」：兩本書都沒有出現 Lyudnikov／Ludnikov／Liudnikov 這個名字（對 hyperwar-ziemke 全部 txt 用三種拼法 grep 皆落空，只是落空）；第二本書只寫「切斷一個師」，沒有師名，不能把「柳德尼科夫師」寫進資料。②「工兵營」：來源沒有逐字寫 11 日進攻用了工兵營，只寫 3 日說 5 個工兵營將配屬；建議不要寫進這一則的說明。③「最後一次」：第一本書只說之後「不可能再有最後大推進」，沒有「這是最後一次進攻」的明確句子，但 17 日希特勒仍令保盧斯再次進攻、保盧斯 17-18 日只在北面小有進展（D22:130），所以「最後一次大規模進攻」可寫成「最後一次大規模進攻（兩書由上下文得出）」，B+。

**建議寫進資料的內容**：日期 1942-11-11；地點：「街壘」廠以東伏爾加河岸；標題「德軍突破到河岸，切斷蘇軍一個師」；說明：LI 軍清晨發起進攻，入夜到達河岸，把第 62 集團軍橋頭堡北端附近一個師切斷；等級 A（師名查不到、「最後一次」B+）。

**地點座標**

| 地點                                | 經度   | 緯度   | 來源                                                                              |
| ----------------------------------- | ------ | ------ | --------------------------------------------------------------------------------- |
| 「街壘」廠（Barrikady gun factory） | 44.580 | 48.776 | 俄文維基百科「Баррикады (производственное объединение)」條目座標（48.776, 44.58） |

#### E2-16. 德方對頓河側翼蘇軍集結的判斷與處置（1942-10-中 至 11-18）

**候選說法**：11 月上中旬 德方對頓河側翼蘇軍集結的判斷：誰警告過、希特勒與陸軍總部怎麼處置（第 48 裝甲軍調到羅馬尼亞第 3 軍團後方等）

**來源說法**

- 陸軍總部東線外軍處（Foreign Armies East）：10 月 31 日判斷謝拉菲莫維奇橋頭堡的活動「不是大規模攻擊的前兆」；11 月 6 日仍確信蘇軍主攻在中央集團軍群。〔Q1〕〔Q2〕
- 10 月 12 日，東線外軍處長蓋倫（Gehlen）向蔡茨勒提報告供希特勒參考；報告認為蘇軍可能選擇托羅佩茨突出部。〔Q3〕
- 希特勒：10 月 26 日、11 月 2 日兩度憂慮頓河沿線與羅斯托夫方向的「標準攻擊」；11 月 2 日取消空軍野戰師的調動，改調 1 個裝甲師與 2 個步兵師自西線調來，但對曼斯坦說預期攻擊「在冬季之中」，不會立即。〔Q4〕〔Q5〕〔Q6〕
- 11 月 8 日起，外軍處辨認出第 5 坦克集團軍的一個師；10 日辨認出另一個師與西南方面軍司令部（D21:384，D3:156）。
- 11 月 12 日，B 集團軍群、第 6 軍團、第 4 裝甲軍團都產生「尖銳的擔憂」；外軍處認為情況仍不清楚，但「必須考慮」近期攻擊羅馬尼亞第 3 軍團、切斷通往史達林格勒的鐵路。〔Q7〕〔Q8〕
- 處置：10 日 B 集團軍群把第 48 裝甲軍司令部移到羅馬尼亞第 3 軍團區，第 29 摩托化師待命；12 日魏克斯要保盧斯從工兵與砲兵單位擠出 1 萬人在羅馬尼亞軍後方組支援防線；霍特說蘇軍的調動不只是為了加強防禦。〔Q9〕〔Q10〕〔Q11〕
- 第二本書：11 月 16 日魏克斯決定把第 22 裝甲師從義大利第 8 軍團調到羅馬尼亞第 3 軍團，與羅馬尼亞第 1 裝甲師組成預備軍，由第 48 裝甲軍司令部指揮。〔Q12〕
- 外軍處仍找不到第 5 坦克集團軍的任何一個裝甲單位，無線電判斷該集團軍還在奧廖爾—蘇希尼奇一帶。〔Q13〕

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                                          | 支持什麼                                       |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-21.txt:369 | “On the 31st, the branch concluded that the activity in the bridgehead did not presage a major attack and would probably result in nothing more than a local effort of some kind.”                                                                | 10 月 31 日外軍處判斷                          |
| Q2   | hyperwar-ziemke/decision-21.txt:383 | “As late as 6 November, the branch was certain the Soviet main offensive would be against Army Group Center and if there were to be one on the Don, it would come later.”                                                                         | 11 月 6 日外軍處判斷                           |
| Q3   | hyperwar-ziemke/decision-21.txt:359 | “Six weeks later, on 12 October, Colonel Reinhard Gehlen, chief of the Foreign Armies East gave Zeitzler, for Hitler, a report”                                                                                                                   | 10 月 12 日蓋倫報告                            |
| Q4   | hyperwar-ziemke/decision-21.txt:374 | “On 2 November, when aerial photographs revealed that the Russians had thrown several new bridges across the Don to the Serafimovich bridgehead, he once more predicted a major thrust toward Rostov.”                                            | 希特勒 11 月 2 日預測                          |
| Q5   | hyperwar-ziemke/decision-21.txt:374 | “he canceled the order concerning them and substituted a panzer division and two infantry divisions from the Western Theater.”                                                                                                                    | 取消空軍野戰師，改調西線部隊                   |
| Q6   | hyperwar-ziemke/decision-21.txt:376 | “To Manstein, he said he anticipated an attack "in the course of the winter."”                                                                                                                                                                    | 希特勒預期攻擊在冬季期間                       |
| Q7   | hyperwar-ziemke/decision-21.txt:385 | “By the 12th, enough confirmation had come in to raise sharp ripples of concern in the staffs at Army Group B, Sixth Army, and Fourth Panzer Army.”                                                                                               | 11 月 12 日各司令部產生擔憂                    |
| Q8   | hyperwar-ziemke/decision-21.txt:385 | “an attack in the near future against Rumanian Third Army with the objective of cutting the railroad to Stalingrad and thereby threatening the German forces farther east and compelling a withdrawal from Stalingrad must be taken into account” | 外軍處 12 日判斷                               |
| Q9   | hyperwar-ziemke/decision-22.txt:99  | “On the 10th, the army group transferred the Headquarters, XXXXVIII Panzer Corps, into the Rumanian Third Army area”                                                                                                                              | 10 日第 48 裝甲軍司令部調入羅馬尼亞第 3 軍團區 |
| Q10  | hyperwar-ziemke/decision-22.txt:111 | “During the day, Weichs told him to squeeze 10,000 men out of his engineer and artillery units to man a support line behind the Rumanians.”                                                                                                       | 12 日魏克斯要求擠出 1 萬人                     |
| Q11  | hyperwar-ziemke/decision-22.txt:111 | “One thing was certain, he remarked, the Russians were not going through all the trouble just to strengthen their defenses.”                                                                                                                      | 霍特的判斷                                     |
| Q12  | hyperwar-ziemke/defeat-3.txt:162    | “Instead, on 16 November, he decided to shift the 22d Panzer Division from Italian Eighth Army to Rumanian Third Army”                                                                                                                            | 11 月 16 日調第 22 裝甲師（第二本書）          |
| Q13  | hyperwar-ziemke/decision-21.txt:386 | “Not a single one of the army's armored elements could be located.”                                                                                                                                                                               | 外軍處找不到第 5 坦克集團軍裝甲單位            |

**與候選說法不同的地方**：①第 48 裝甲軍的處置，兩書不一致（列 C）：第一本書 D22:99 寫 10 日 B 集團軍群把第 48 裝甲軍司令部「已調入」羅馬尼亞第 3 軍團區；第二本書 D3:162 寫 16 日魏克斯才「決定」把第 22 裝甲師調去、並讓「從第 4 裝甲軍團調來」的第 48 裝甲軍司令部指揮預備軍，且 9 日他曾考慮調第 29 摩托化師但作罷（第二本書）。建議寫「10 日司令部先行移動，16 日決定編成預備軍」。②「誰警告過」：來源有的是 Hoth（12 日）、B 集團軍群參謀長 Sodenstern（19 日通報攻勢開始，D22:139，在範圍外）、Weichs（9、12、16 日的處置）、外軍處的分階段判斷；沒有看到單一「警告者」。③希特勒的處置不是「不理會」：11 月 2 日改調 3 個師，但預期要到 12 月（D3:154 推測，是 Ziemke 的推論 "it appears"）。

**建議寫進資料的內容**：日期 1942-11-02（希特勒）／11-10（第 48 裝甲軍司令部）／11-12（外軍處與各司令部）／11-16（第 22 裝甲師）；地點：頓河沿線（謝拉菲莫維奇橋頭堡、羅馬尼亞第 3 軍團防區）；標題「德軍察覺頓河側翼集結，但判斷主攻仍在中央」；等級 A（兩書有出入處為 C）。

**地點座標**

| 地點                         | 經度   | 緯度   | 來源                                                                                                    |
| ---------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------- |
| 謝拉菲莫維奇（Serafimovich） | 42.733 | 49.583 | 俄文維基百科「Серафимович (город)」條目座標（49.58333, 42.73333）；在地圖範圍內（東經 42.7、北緯 49.6） |

#### E2-17. 史達林批准反攻日期（1942-11-13 前後（日期來源未寫））

**候選說法**：11 月 13 日前後 史達林批准反攻日期：西南與頓河方面軍 11 月 19 日、史達林格勒方面軍 11 月 20 日

**來源說法**

- 11 月 13 日，朱可夫與華西列夫斯基向政治局與最高統帥部說明「天王星」，保證各級指揮部「從方面軍到團」都知道並理解計畫。〔Q1〕
- 19 日 7 點 20 分，第 5 坦克集團軍與第 21 集團軍的砲兵收到警報暗號 "Sirena"；〔Q2〕頓河方面軍的第 65 集團軍同日上午也發起進攻（D22:155）。
- 史達林格勒方面軍 20 日發動進攻，葉廖緬科因起霧推遲數小時。〔Q3〕
- 第二本書：蘇軍 19 日在史達林格勒開始攻勢；次日第 57 與第 51 集團軍突破羅馬尼亞第 6 軍正面。〔Q4〕〔Q5〕
- 「史達林批准 19 日／20 日兩個日期」這件事：兩本書、20-261a 都沒有寫誰在何時批准了日期（見「沒查到」）。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                          | 支持什麼                              |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:85  | “On 13 November, Zhukov and Vasilevskiy explained URANUS to the members of the Politburo and the Stavka”                          | 11 月 13 日向政治局與最高統帥部說明   |
| Q2   | hyperwar-ziemke/decision-22.txt:136 | “received the alert code word Sirena”                                                                                             | 19 日收到警報暗號 Sirena              |
| Q3   | hyperwar-ziemke/decision-22.txt:159 | “Stalingrad Front began the offensive on the 20th after General Eremenko had delayed the start for several hours because of fog.” | 史達林格勒方面軍 20 日發起            |
| Q4   | hyperwar-ziemke/defeat-3.txt:208    | “the Russians opened the offensive at Stalingrad on 19 November 1942.”                                                            | 第二本書：19 日開始                   |
| Q5   | hyperwar-ziemke/defeat-3.txt:212    | “The next day Fifty-seventh and Fifty-first Armies broke through the front of Rumanian VI Corps”                                  | 第二本書：次日第 57、第 51 集團軍突破 |

**與候選說法不同的地方**：候選的「史達林批准日期」查不到：Ziemke 兩本書只寫 11 月 13 日說明計畫給政治局與最高統帥部，沒有寫「批准」二字、也沒有寫 19/20 日這兩個日期是那天定的；實際進攻日 19 日（西南、頓河方面軍）與 20 日（史達林格勒方面軍）有證據。建議事件寫成「11 月 13 日向政治局說明計畫」，不要寫「史達林批准日期」。西南方面軍 19 日、頓河方面軍 19 日、史達林格勒方面軍 20 日對得上。

**建議寫進資料的內容**：日期 1942-11-13（說明計畫，查得到）／批准日期（查不到）；地點：莫斯科（最高統帥部，來源未寫地點）；標題「朱可夫與華西列夫斯基向政治局說明『天王星』」；說明：11 月 13 日向政治局與最高統帥部說明計畫；19 日西南與頓河方面軍、20 日史達林格勒方面軍發動；等級 A（說明日）／查不到（批准）。

**地點座標**

| 地點                               | 經度   | 緯度   | 來源                                         |
| ---------------------------------- | ------ | ------ | -------------------------------------------- |
| 莫斯科（史達林辦公室、最高統帥部） | 37.614 | 55.754 | Natural Earth populated places；在地圖範圍外 |

備註：來源未寫說明的地點

#### E2-18. 希特勒在慕尼黑發表演說（1942-11-08）

**候選說法**：11 月 8 日希特勒在慕尼黑演說，稱史達林格勒實際上已經拿下（來源若有記載）

**來源說法**

- 第一本書：希特勒 11 月 8 日早晨抵達慕尼黑，當晚啤酒館政變紀念日聚會氣氛低落。〔Q1〕
- Ziemke 寫這場演說「沒有一貫的主題」，他幾乎不提北非，並「笨拙地」把史達林格勒說成「一個巨大的轉運中心」，又替自己沒能結束這場戰鬥辯解。〔Q2〕
- 希特勒說他要避免「另一個凡爾登」，所以只用「很小的突擊群」，時間不重要。〔Q3〕
- 第二本書沒有這場演說（grep Munich 只出現在註腳書名）。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                              | 支持什麼                                         |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Q1   | hyperwar-ziemke/decision-21.txt:380 | “in Munich on the morning of 8 November coincided with the Allied landings in North Africa”                                                                           | 11 月 8 日早晨抵達慕尼黑                         |
| Q2   | hyperwar-ziemke/decision-21.txt:380 | “tried lamely to inflate the strategic significance of Stalingrad (as "a gigantic transshipment center") and to explain away his failure to finish the battle there.” | 演說內容：誇大史達林格勒的戰略意義並替未完成辯解 |
| Q3   | hyperwar-ziemke/decision-21.txt:380 | “He was determined to avoid "another Verdun," he said, and therefore was employing "very small assault groups," and time was not important.”                          | 避免另一個凡爾登                                 |

**與候選說法不同的地方**：候選說的「稱史達林格勒實際上已經拿下」：Ziemke 沒有這樣寫，反而寫他在「解釋為什麼沒能結束戰鬥」。候選這一半不被來源支持，不要寫入。日期 8 日抵達與「當晚」演說有來源；地點慕尼黑有來源，具體場地（啤酒館）來源只寫 "the anniversary of the 1923 Beer Hall Putsch" 與聚會，沒寫館名。

**建議寫進資料的內容**：日期 1942-11-08；地點慕尼黑（在地圖範圍外）；標題「希特勒在慕尼黑演說，稱史達林格勒為『巨大轉運中心』」；說明：在政變紀念聚會上，幾乎不談北非，辯解沒有結束史達林格勒戰鬥、說只用小突擊群；等級 A（取代候選的「已拿下」說法）；若要保留「已拿下」，需另找一手來源（不是這兩本書）。

**地點座標**

| 地點             | 經度   | 緯度   | 來源                                         |
| ---------------- | ------ | ------ | -------------------------------------------- |
| 慕尼黑（Munich） | 11.573 | 48.132 | Natural Earth populated places；在地圖範圍外 |

#### 來源有、清單沒有

| 日期          | 事件                                                                                                                                                      | 檔案:行號                           | 逐字引文                                                                                         | 備註                                                       |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 1942-09-03    | 史達林打電報給朱可夫，要求北面部隊立即攻擊，稱史達林格勒「今天或明天就可能被拿下」                                                                        | hyperwar-ziemke/decision-19.txt:103 | “The situation at Stalingrad has worsened. The enemy is within three versts”                     | D3:76 也寫 "Stalin's 3 September call for a counterattack" |
| 1942-09-04    | LI 軍拿下古姆拉克車站（Gumrak Station），取得攻入史達林格勒的位置                                                                                         | hyperwar-ziemke/decision-19.txt:135 | “During the day on 4 September, Sixth Army's LI Corps took Gumrak Station”                       |                                                            |
| 1942-09-06/07 | 保盧斯與第 14 裝甲軍軍長維特斯海姆爭論，保盧斯說「史達林格勒必須先陷落」；維特斯海姆 16 日被調走，由胡貝接任                                              | hyperwar-ziemke/decision-19.txt:150 | “"Stalingrad must fall," he said, "to free strength for the north front."”                       | D19:201「called away to another assignment」               |
| 1942-09-17/18 | 蘇軍史達林格勒方面軍與東南方面軍準備進攻，近衛第 1、第 24、第 64 集團軍；18 日在科特盧班兩側發動，未突破                                                  | hyperwar-ziemke/decision-19.txt:191 | “The offensive began in the north, on both sides of Kotluban on the 18th”                        | D19:185 寫 17 日接到進攻命令                               |
| 1942-09-28    | 希特勒在柏林體育宮演說，稱「當我們拿下史達林格勒…那不算什麼」；保證「沒有人能把我們從那裡趕走」（D3:107 作 28 日，D21:319 寫「At the end of September」） | hyperwar-ziemke/defeat-3.txt:107    | “On 28 September he opened the drive for the Winter Relief at the Sportpalast in Berlin”         | 兩書日期寫法不同，第二本書明寫 28 日                       |
| 1942-10-08    | 蘇軍大口徑砲兵開始從伏爾加河東岸向城內射擊                                                                                                                | hyperwar-ziemke/decision-22.txt:18  | “On 8 October, massed Soviet heavy artillery began firing into the city from east of the Volga.” |                                                            |
| 1942-10-14    | 陸軍總部發布「作戰命令第 1 號」：夏秋戰役「已結束」（除正在進行與規畫中的作戰），冬季陣地不准撤退                                                         | hyperwar-ziemke/decision-21.txt:294 | “Operations Order No. 1, issued on 14 October”                                                   |                                                            |
| 1942-11-07    | 史達林在十月革命紀念演說拿掉「一步也不許後退」，改說「敵人將再次感受到紅軍的新打擊」                                                                      | hyperwar-ziemke/decision-22.txt:84  | “The day is not far off when the enemy will feel the force of new blows by the Red Army.”        |                                                            |
| 1942-11-17    | 希特勒下令要保盧斯再次一試，趁伏爾加河浮冰蘇軍更困難                                                                                                      | hyperwar-ziemke/defeat-3.txt:127    | “On 17 November, in an order to Sixth Army, Hitler stated”                                       | 第一本書 D22:119-123 有全文                                |
| 1942-09-09    | A 集團軍群司令李斯特當晚請辭，希特勒親自接掌 A 集團軍群（20-261a）                                                                                        | blau/pam20-261a.txt:10788           | “List was asked to hand in his resignation, which he did on the evening”                         | 下一行 10789 接 of 9 September                             |

#### 部隊位置線索

| 日期（事情發生日） | 部隊                                                                                            | 地點                                                                            | 做什麼                                                       | 檔案:行號                           | 逐字引文                                                                                                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1942-09-04         | 第 6 軍團 LI 軍                                                                                 | 古姆拉克車站（Gumrak Station）                                                  | 拿下車站，取得攻入史達林格勒的位置                           | hyperwar-ziemke/decision-19.txt:135 | “During the day on 4 September, Sixth Army's LI Corps took Gumrak Station”                                                                                                                                    |
| 1942-09-04         | 第 4 裝甲軍團                                                                                   | 察里察河以南，沿鐵路在沃羅波諾沃以東                                            | 從南面逼近                                                   | hyperwar-ziemke/decision-19.txt:135 | “Fourth Panzer Army was bearing in south of the Tsaritsa along the railroad east of Voroponovo”                                                                                                               |
| 1942-09-05         | 第 66 集團軍、第 24 集團軍（蘇軍）                                                              | 德軍第 14 裝甲軍北面防線對面                                                    | 9 點、13 點先後加入反擊                                      | hyperwar-ziemke/decision-19.txt:139 | “Sixty-sixth Army joined in at 0900 and Twenty-fourth Army at 1300.”                                                                                                                                          |
| 1942-09-07         | 第 6 軍團 LI 軍                                                                                 | 拉茲古利亞耶夫卡車站（Razgulyayevka Station），在馬馬耶夫崗東北 5 英里          | 14 小時內把戰線向東延伸到該站                                | hyperwar-ziemke/decision-19.txt:152 | “The LI Corps attacked at daylight on the 7th and in fourteen hours stretched its line east to Razgulyayevka Station, which put it five miles northeast of Mamai Hill.”                                       |
| 1942-09-10         | 第 4 裝甲軍團（第 29 摩托化師）                                                                 | 庫波羅斯諾耶（Kuporosnoye）                                                     | 一個營到達伏爾加河，夜裡河邊被擊退                           | hyperwar-ziemke/decision-19.txt:155 | “the 29th Motorized Division got a battalion through to the Volga at the southern Stalingrad suburb of Kuporosnoye”                                                                                           |
| 1942-09-10         | 蘇軍第 62、第 64 集團軍                                                                         | 史達林格勒市區與南郊之間                                                        | 被第 4 裝甲軍團楔入隔開，第 62 集團軍被隔在城內              | hyperwar-ziemke/decision-19.txt:157 | “Fourth Panzer Army drove a wedge between Sixty-second and Sixty-fourth Armies isolating Sixty-second Army inside the city”                                                                                   |
| 1942-09-13         | 蘇軍第 62 集團軍（崔可夫）                                                                      | 司令部：馬馬耶夫崗掩蔽部→夜裡移到察里察河旁的掩蔽部                             | 遭 LI 軍砲兵與步兵進攻後南移                                 | hyperwar-ziemke/decision-19.txt:173 | “Chuikov moved his command post south during the night to a bunker close to the Tsaritsa River”                                                                                                               |
| 1942-09-14         | 第 48 裝甲軍（第 4 裝甲軍團）                                                                   | 南區，車站與察里察河                                                            | 到達車站，矛頭打到察里察河                                   | hyperwar-ziemke/decision-19.txt:177 | “In the south quarter, XXXXVIII Panzer Corps reached the railroad station and forced a spearhead through to the Tsaritsa.”                                                                                    |
| 1942-09-14         | 第 6 軍團 LI 軍                                                                                 | 市中心主車站、自來水廠                                                          | 12 點主車站、15 點在自來水廠到河                             | hyperwar-ziemke/decision-19.txt:177 | “North of the river, LI Corps rammed two divisions abreast into the center of the city, by 1200 had the main railroad station, and at 1500 reached the Volga at the waterworks.”                              |
| 1942-09-14/15      | 蘇軍近衛第 13 步兵師（羅季姆采夫）                                                              | 渡伏爾加河進入史達林格勒                                                        | 夜間渡河                                                     | hyperwar-ziemke/decision-19.txt:180 | “the 10,000-man division crossed the river during the night”                                                                                                                                                  |
| 1942-09-15         | 第 6 軍團 LI 軍                                                                                 | 馬馬耶夫崗                                                                      | 拿下（蘇聯說法稱 16 日被奪回）                               | hyperwar-ziemke/decision-19.txt:182 | “The LI Corps took Mamai Hill on the 15th.”                                                                                                                                                                   |
| 1942-09-17         | 第 6 軍團 LI 軍、第 48 裝甲軍                                                                   | 察里察河，在崔可夫司令部掩蔽部上游不到一英里                                    | 兩軍會合                                                     | hyperwar-ziemke/decision-19.txt:185 | “On the 17th, LI Corps and XXXXVIII Panzer Corps made contact with each other on the Tsaritsa”                                                                                                                |
| 1942-09-17         | 蘇軍第 62 集團軍司令部（崔可夫）                                                                | 「紅十月」廠附近                                                                | 夜裡北移                                                     | hyperwar-ziemke/decision-19.txt:185 | “Chuikov and his staff moved north to the vicinity of the Krasny Oktyabr works during the night.”                                                                                                             |
| 1942-09-17         | 蘇軍近衛第 1 集團軍與第 24 集團軍（北）、第 64 集團軍（南）                                     | 史達林格勒北面與南面                                                            | 接獲轉入進攻的命令                                           | hyperwar-ziemke/decision-19.txt:185 | “First Guards and Twenty-fourth Armies would strike from the north and Sixty-fourth Army from the south.”                                                                                                     |
| 1942-09-18         | 蘇軍史達林格勒方面軍北翼各集團軍（近衛第 1、第 24 等）                                          | 科特盧班（Kotluban）兩側                                                        | 發動進攻，數日內未突破                                       | hyperwar-ziemke/decision-19.txt:191 | “The offensive began in the north, on both sides of Kotluban on the 18th”                                                                                                                                     |
| 1942-09-24         | 第 48 裝甲軍                                                                                    | 察里察河口（伏爾加河）                                                          | 到達河口                                                     | hyperwar-ziemke/decision-19.txt:207 | “XXXXVIII Panzer Corps reached the Volga at the mouth of the Tsaritsa”                                                                                                                                        |
| 1942-09-28         | 羅馬尼亞各師（第 4 裝甲軍團右翼）                                                               | 貝克托夫卡（Beketovka）以南                                                     | 被蘇軍半心半意的攻擊擊退，兩天後才在一個德軍裝甲師增援下止住 | hyperwar-ziemke/decision-22.txt:20  | “On 28 September, several of their divisions on the army's right flank south of Beketovka had given way before a halfhearted Soviet attack”                                                                   |
| 1942-09-28         | 第 6 軍團 LI 軍                                                                                 | 「街壘」居民點、「紅十月」廠                                                    | 拿下「街壘」居民點約一半與「紅十月」廠西部                   | hyperwar-ziemke/decision-19.txt:213 | “the "western part" of the Krasny Oktyabr works”                                                                                                                                                              |
| 1942-09-30         | 第 6 軍團第 14 裝甲軍                                                                           | 奧爾洛夫卡（Orlovka）                                                           | 從北面攻入                                                   | hyperwar-ziemke/decision-19.txt:213 | “XIV Panzer Corps broke into Orlovka from the north”                                                                                                                                                          |
| 1942-10-10         | 羅馬尼亞第 3 軍團                                                                               | 頓河防線，霍皮奧爾河（Khoper）以東                                              | 接管                                                         | hyperwar-ziemke/decision-22.txt:20  | “On the 10th, Rumanian Third Army took over the Don front east of the Khoper River.”                                                                                                                          |
| 1942-10-14         | 第 6 軍團第 14 裝甲軍                                                                           | 斯巴達科夫卡（Spartakovka）西緣                                                 | 天黑時到達                                                   | hyperwar-ziemke/decision-22.txt:37  | “By dark, XIV Panzer Corps was at the western edge of Spartakovka”                                                                                                                                            |
| 1942-10-14         | 第 6 軍團（保盧斯）                                                                             | 戈羅季什切（Gorodishche），拖拉機廠以西                                         | 前進指揮所                                                   | hyperwar-ziemke/decision-22.txt:37  | “Paulus set up his forward command post in Gorodishche, west of the tractor factory.”                                                                                                                         |
| 1942-10-15         | 蘇軍第 62 集團軍司令部（崔可夫）                                                                | 懸崖上的掩蔽部，「街壘」廠以東伏爾加河上方                                      | 德軍第 14 裝甲師前線離該指揮所僅 300 碼                      | hyperwar-ziemke/decision-22.txt:37  | “just 300 yards from Chuikov's command post that was dug into the cliff above the Volga east of the gun factory”                                                                                              |
| 1942-10-17         | 蘇軍第 62 集團軍司令部（崔可夫）                                                                | 化學廠（Lazur）以東的河岸                                                       | 移動指揮所                                                   | hyperwar-ziemke/decision-22.txt:73  | “Chuikov, who had shifted his command post on the 17th, to the river bank east of the chemical plant”                                                                                                         |
| 1942-10-23         | 第 6 軍團 LI 軍（第 79 步兵師領頭）                                                             | 冶金廠、麵包廠                                                                  | 攻占冶金廠一半                                               | hyperwar-ziemke/decision-22.txt:57  | “It had half of the metallurgical works”                                                                                                                                                                      |
| 1942-10 月底       | 蘇軍第 62 集團軍                                                                                | 西岸兩個小橋頭堡，各約半英里深                                                  | 守住                                                         | hyperwar-ziemke/decision-22.txt:74  | “All Sixty-second Army held on the west bank were two small bridgeheads about a half-mile deep”                                                                                                               |
| 1942-10-28         | 蘇軍西南方面軍司令部（瓦圖京）；其下第 6、近衛第 1、第 63、第 5 坦克、第 21 集團軍              | 頓河，克列茨卡亞上游                                                            | 前調接管                                                     | hyperwar-ziemke/defeat-3.txt:172    | “Headquarters, Southwest Front, under General Leytenant N. F. Vatutin, moved in to take command of Sixth, First Guards, Sixty-third, Fifth Tank, and Twenty-first Armies on the Don upstream from Kletskaya.” |
| 1942-10 月底       | 蘇軍頓河方面軍：第 65、第 24、第 66 集團軍；史達林格勒方面軍：第 62、第 64、第 57、第 51 集團軍 | 頓河方面軍在克列茨卡亞與伏爾加河之間；史達林格勒方面軍在市區與第 4 裝甲軍團對面 | 配置                                                         | hyperwar-ziemke/defeat-3.txt:172    | “Don Front, its sector reduced by better than half, kept Sixty-fifth, Twenty-fourth, and Sixty-sixth Armies on the front between Kletskaya and the Volga”                                                     |
| 1942-10 月底       | 羅馬尼亞第 4 軍團司令部與 VII 軍（3 個師）                                                      | 第 4 裝甲軍團右翼（南）                                                         | 調入                                                         | hyperwar-ziemke/decision-22.txt:165 | “Rumanian Fourth Army, and VII Corps, with three divisions, had been brought in at the end of October.”                                                                                                       |
| 1942-11-04         | 義大利第 8 軍團（B 集團軍群）                                                                   | 頓河沿線，與羅馬尼亞第 3 軍團並列                                               | 後方將配置自西線調來的第 6 裝甲師與兩個步兵師作預備          | hyperwar-ziemke/defeat-3.txt:154    | “where they were to be employed as a ready reserve behind the Italian Eighth and Rumanian Third Armies”                                                                                                       |
| 1942-11-06 前後    | 蘇軍第 5 坦克集團軍                                                                             | 羅馬尼亞第 3 軍團對面                                                           | 完成調動（第二本書「about 6 November」）                     | hyperwar-ziemke/defeat-3.txt:172    | “completing the redeployment on about 6 November”                                                                                                                                                             |
| 1942-11-09         | 蘇軍第 5 坦克集團軍                                                                             | 自奧廖爾—蘇希尼奇方向 500 英里夜行軍                                            | 最後一夜行軍（第一本書；與上一列差 3 天，列 C）              | hyperwar-ziemke/decision-21.txt:207 | “the last on the night of 9 November”                                                                                                                                                                         |
| 1942-11-08/10      | 蘇軍第 5 坦克集團軍的師與西南方面軍司令部                                                       | 羅馬尼亞第 3 軍團對面                                                           | 被德軍外軍處辨認                                             | hyperwar-ziemke/decision-21.txt:384 | “on the 8th, a division of Fifth Tank Army was identified opposite Rumanian Third Army”                                                                                                                       |
| 1942-11-10         | 第 48 裝甲軍司令部                                                                              | 羅馬尼亞第 3 軍團區（自第 4 裝甲軍團調出）                                      | 調入；第 29 摩托化師待命                                     | hyperwar-ziemke/decision-22.txt:99  | “On the 10th, the army group transferred the Headquarters, XXXXVIII Panzer Corps, into the Rumanian Third Army area”                                                                                          |
| 1942-11-11         | 第 6 軍團 LI 軍                                                                                 | 「街壘」廠以東                                                                  | 進攻，入夜到河                                               | hyperwar-ziemke/decision-22.txt:109 | “Four hours before daylight on the 11th, in freezing weather, Seydlitz struck east of the gun factory.”                                                                                                       |
| 1942-11-16         | 第 22 裝甲師（自義大利第 8 軍團）                                                               | 調往羅馬尼亞第 3 軍團                                                           | 決定調動，與羅馬尼亞第 1 裝甲師組預備軍                      | hyperwar-ziemke/defeat-3.txt:162    | “he decided to shift the 22d Panzer Division from Italian Eighth Army to Rumanian Third Army”                                                                                                                 |
| （計畫，非位置）   | 蘇軍第 21 集團軍、頓河方面軍第 65 集團軍                                                        | 克列茨卡亞一帶                                                                  | 計畫突破，包圍頓河以西 4 個德軍師                            | hyperwar-ziemke/decision-21.txt:194 | “elements of Twenty-first Army and Don Front's Sixty-fifth Army were to break through past Kletskaya”                                                                                                         |
| （計畫，非位置）   | 蘇軍第 57、第 51 集團軍                                                                         | 史達林格勒以南                                                                  | 計畫突破第 4 裝甲軍團—羅馬尼亞第 4 軍團之線                  | hyperwar-ziemke/decision-21.txt:194 | “Fifty-seventh and Fifty-first Armies would cut through the Fourth Panzer-Rumanian Fourth Army line south of Stalingrad”                                                                                      |

#### 主張與決定

| 日期          | 誰                                       | 主張或決定什麼                                                                               | 檔案:行號                           | 逐字引文                                                                                                                                                                                         |
| ------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1942-09-06    | 維特斯海姆（第 14 裝甲軍）對保盧斯       | 主張把進攻史達林格勒擱置，前線戰線已「緊繃到極限」，需要更多步兵與持續空中支援               | hyperwar-ziemke/decision-19.txt:144 | “He had to have more infantry, he said, and constant air support, even if it meant putting off the attack into Stalingrad indefinitely”                                                          |
| 1942-09-06    | 保盧斯                                   | 回說清楚維特斯海姆的處境，但另有想法：「史達林格勒必須陷落」才能騰出北面的兵力               | hyperwar-ziemke/decision-19.txt:150 | “"Stalingrad must fall," he said, "to free strength for the north front."”                                                                                                                       |
| 1942-09-07/08 | 保盧斯對賽德利茨                         | 賽德利茨提議當天或次日打進市區，保盧斯說不行，LI 軍要先保持機動                              | hyperwar-ziemke/decision-19.txt:152 | “but Paulus now told them they could not.”                                                                                                                                                       |
| 1942-09-10    | 史達林與朱可夫                           | 史達林同意朱可夫對北面的評估：再用同樣兵力同樣部署打下去沒用                                 | hyperwar-ziemke/decision-19.txt:157 | “Stalin had to concur in Zhukov's assessment that on the north front, "further attacks with the same troops”                                                                                     |
| 1942-09-12    | 朱可夫與華西列夫斯基對史達林             | 提議：繼續以積極防禦消耗敵人，同時準備反攻（朱可夫自述）                                     | hyperwar-ziemke/decision-21.txt:181 | “First, to continue wearing out the enemy with active defense; second, to begin preparation for a counteroffensive”                                                                              |
| 1942-09-14    | 史達林                                   | 指示把史達林格勒地區最好的師（近衛第 13 師）派進去                                           | hyperwar-ziemke/decision-19.txt:180 | “He instructed Vasilevskiy to have Eremenko send in the best division in the Stalingrad area”                                                                                                    |
| 1942-09-20    | 保盧斯                                   | 再度否決轉入防禦，因「世界對史達林格勒『城牆』的關注」使軍團主力必須在此                     | hyperwar-ziemke/decision-19.txt:201 | “He rejected it again on the 20th because "world-wide interest in the 'wall'”                                                                                                                    |
| 1942-09-24    | 希特勒對哈爾德                           | 說必須以「對理念的狂熱信念」「教育」總參謀部                                                 | hyperwar-ziemke/decision-21.txt:278 | “In their last interview together he told Halder that it was now necessary to "educate" the General Staff in "fanatical faith in the Idea"”                                                      |
| 1942-10-03    | 保盧斯對魏克斯                           | 稱攻下單一街區都要經過冗長重整湊齊少數可用突擊兵力                                           | hyperwar-ziemke/decision-19.txt:219 | “Paulus told Weichs on the 3d, "At present even the breaking out of individual blocks of houses can only be accomplished after lengthy regroupings”                                              |
| 1942-10-04    | 保盧斯                                   | 警告沒有預備隊，蘇軍若反擊戰線可能守不住（第二本書）                                         | hyperwar-ziemke/defeat-3.txt:106    | “On 4 October he warned that he had no reserves and the Russians, if they counterattacked, might break through.”                                                                                 |
| 1942-10-06    | 希特勒                                   | 重申完全佔領史達林格勒為 B 集團軍群最重要任務                                                | hyperwar-ziemke/decision-22.txt:8   | “"reaffirmed the total occupation of Stalingrad as Army Group B's most important mission."”                                                                                                      |
| 1942-10-14    | 希特勒（作戰命令第 1 號）                | 冬季陣地不准撤退；被包圍部隊原地防守直到解圍                                                 | hyperwar-ziemke/decision-21.txt:294 | “Troops cutoff and encircled were to defend themselves where they stood until they were relieved”                                                                                                |
| 1942-10-26    | 希特勒                                   | 憂慮頓河沿線攻勢，下令空軍野戰師加強義大利、匈牙利、羅馬尼亞防線                             | hyperwar-ziemke/decision-21.txt:372 | “On 26 October, he reiterated his concern and ordered in air force field divisions to stiffen the Italian, Hungarian, and Rumanian fronts on the Don.”                                           |
| 1942-11-01    | 保盧斯與魏克斯及參謀長                   | 商討新兵力：第 79 步兵師已衰弱到不能再擔任較大任務                                           | hyperwar-ziemke/decision-22.txt:65  | “"how the attack on Stalingrad can be nourished with new forces, since the strength of the 79th Infantry Division has so far declined that it can no longer be considered for larger missions."” |
| 1942-11-03    | 第 6 軍團參謀長施密特對 B 集團軍群參謀長 | 反對以工兵營代替步兵：工兵「無論如何不能代替步兵」                                           | hyperwar-ziemke/decision-22.txt:71  | “Schmidt, however, replied that the engineers could "in no way be a substitute for infantry."”                                                                                                   |
| 1942-11-05/06 | 希特勒對保盧斯（經 B 集團軍群）          | 攻擊化學廠之前，先拿下槍砲廠與冶金廠以東兩段仍在蘇軍手中的地區                               | hyperwar-ziemke/decision-22.txt:89  | “The Fuehrer has ordered: Before resuming the attack to capture the Lazur Chemical Plant,”                                                                                                       |
| 1942-11-05    | 兩位參謀長與蔡茨勒                       | 認為這樣做耗費兵力過多，很可能排除之後打化學廠                                               | hyperwar-ziemke/decision-22.txt:87  | “The two chiefs of staff agreed--as later did General Zeitzler, chief of the General Staff--that doing so would consume too much strength”                                                       |
| 1942-11-09    | 魏克斯                                   | 考慮把第 29 摩托化師調到羅馬尼亞第 3 軍團後方，但因第 4 裝甲軍團也預期受攻而作罷（第二本書） | hyperwar-ziemke/defeat-3.txt:162    | “considered taking the 29th Motorized Infantry Division from Fourth Panzer Army and stationing it behind Rumanian Third Army but dropped the idea”                                               |
| 1942-11-12    | 魏克斯                                   | 要求保盧斯從工兵與砲兵單位擠出 1 萬人，在羅馬尼亞軍後方建支援線                              | hyperwar-ziemke/decision-22.txt:111 | “During the day, Weichs told him to squeeze 10,000 men out of his engineer and artillery units to man a support line behind the Rumanians.”                                                      |
| 1942-11-17    | 希特勒對保盧斯                           | 要求領導與部隊「再次」至少打到槍砲廠與冶金廠處的伏爾加河                                     | hyperwar-ziemke/decision-22.txt:121 | “I am aware of the difficulties of the fighting in Stalingrad and of the decline in combat strengths.”                                                                                           |
| 1942-11-17    | 保盧斯回覆                               | 稱指揮官與他完全依命令精神行動                                                               | hyperwar-ziemke/decision-22.txt:127 | “I beg to report to the Fuehrer that the commanders in Stalingrad and I are acting entirely in the sense of this order”                                                                          |

#### 未證實的線索（記憶或維基百科，沒有找到出處）

- E2-03：9 月 12 日保盧斯與魏克斯（或個別）到文尼察見希特勒，希特勒要求加緊攻城——這是記憶，這輪沒有查維基百科，也沒找到本機來源
- E2-15：11 月 11 日被切斷的師是柳德尼科夫的第 138 步兵師，所謂「柳德尼科夫島」——這是記憶，本機兩書未出現名字
- E2-17：朱可夫回憶錄寫史達林在 11 月中旬批准 19 日（西南、頓河）與 20 日（史達林格勒方面軍）的開始日——這是記憶，本機兩書沒有
- E2-18：希特勒 11 月 8 日在慕尼黑演說中有類似「我要到達伏爾加河上某個城市……這個城市碰巧叫史達林的名字……我們已經拿下了」的話——這是記憶，不是 Ziemke 的句子，未取得原文，不能引用

#### 沒查到／不確定

- E2-03 保盧斯 9 月 12 日到文尼察見希特勒：對 hyperwar-ziemke 全部 txt、blau/pam20-261a.txt、dapam/*.txt 用 Vinnitsa／Winniza／Vinitsa grep，命中的只有大本營位置的敘述（decision-17.txt:29、defeat-1.txt:7、pam20-261a.txt:9826、10775、10826 等），沒有 12 日的會面。查不到。
- E2-15 「柳德尼科夫」：對 hyperwar-ziemke 全部 txt 用 Lyudnikov／Ludnikov／Liudnikov grep 零命中；來源只寫「切斷一個師」。
- E2-17 史達林「批准」19 日與 20 日兩個日期：兩本書只寫 13 日向政治局說明計畫，沒有寫批准與日期定案的說法。
- E2-18 希特勒稱史達林格勒「已經拿下」：Ziemke 寫的是他替自己沒能結束戰鬥辯解；第二本書沒有這場演說。
- E2-11 羅馬尼亞第 3 軍團防區「克列茨卡亞到謝拉菲莫維奇」的起訖：來源沒有逐字寫。
- E2-04 自來水廠（waterworks）的單獨座標：上網查不到（俄文維基百科無對應條目座標），不給。
- E2-01 9 月 5 日反擊的具體地名：來源只寫「第 14 裝甲軍北面防線」。
- 蘇聯情報局逐日戰報、最高統帥部訓令、德軍國防軍公報：未取得（BRIEF-COMMON.md 說明）。
- OpenStreetMap Nominatim：兩次請求同一個查詢都回 HTTP 629（無法使用），同一網址未再試；座標改以維基數據與維基百科 API 取得，且各查詢之間先後遇過 429（Too Many Requests），間隔拉長後成功。
- 不確定：蘇聯戰史與回憶錄裡的細節（例如 9 月 12–13 日的提案、第 62 集團軍任命日）都是 Ziemke 轉述，本輪沒有取得蘇方原文。

## 第三部分：11 月 19 日至 12 月 31 日（E3）

查證報告 E3，涵蓋 1942 年 11 月 19 日至 12 月 31 日。以下原文放入，標題降兩級。

### E3：1942 年 11 月 19 日至 12 月 31 日 事件查證

#### 怎麼查的

- 讀過並逐段對照：`hyperwar-ziemke/decision-22.txt` 第 132–247 行、`decision-23.txt` 第 6–245 行、`defeat-3.txt` 第 204–376 行、`defeat-4.txt` 第 6–135 行（四段都整段讀過，不只靠搜尋）。為了 E3-05、E3-15 的數字，另外讀了 `decision-23.txt` 第 246–258、278、482 行、`defeat-4.txt` 第 136–152 行與兩書的註腳（`decision-22.txt` 第 348–370 行、`decision-23.txt` 第 382–488 行、`defeat-4.txt` 第 272–280 行）。
- 簡稱：`decision-*` 是 Ziemke、Bauer《Moscow to Stalingrad》（1987，簡稱「Decision」）；`defeat-*` 是 Ziemke《Stalingrad to Berlin》（1968，簡稱「Defeat」）。表中的路徑都在 `/tmp/pf-stalingrad-1942/fulltext/hyperwar-ziemke/` 底下。
- 另查：`blau/pam20-261a.txt`（只到 1942 年夏季到秋季的計畫，grep Paulus、Seydlitz、encircl 等，沒有 11 月以後的內容，沒用到）；`avalon-imt/imt-02-11-46.txt`、`imt-02-12-46.txt`（grep 這一段的關鍵字，沒有可用內容）；`dapam/pam20-234-encircled-forces.txt`（grep Stalingrad、Paulus、Manstein 等，查不到這一批事件的內容）。`sovinformburo/`、`weisungen/` 兩個資料夾是空的，蘇聯情報局戰報與元首指令全文**未取得**。
- 日期的推法：Ziemke 寫「on the 21st」「on the 23d」這類話時，月份由上文推出；每個推法都寫在該事件裡。Decision 註腳常附德軍檔案的日期（例如 `24.11.42`），註腳行也當引文使用。
- 座標：Natural Earth（`tools/.cache/ne_10m_populated_places_simple.geojson`）只有少數大城；其餘用 OpenStreetMap Nominatim。部分查詢被 Nominatim 伺服器回 629 錯誤，查不到的寫「座標未取得」，沒有用記憶補。
- 範圍內沒有出現的蘇軍集團軍：第 24、第 66、第 62、第 64 集團軍（這四段全文沒有這幾個番號，grep 實跑過）；突擊第 5、近衛第 1、近衛第 3、近衛第 2 集團軍有出現，見部隊位置表。

#### 結論摘要

| 編號  | 採用日期                                                 | 等級            | 和候選說法的差異                                                                                                                                                                          |
| ----- | -------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E3-01 | 1942-11-19                                               | A               | 日期、部隊都相符；「克列茨卡亞橋頭堡」Ziemke 只寫「頓河上、克列茨卡亞以西」，沒寫橋頭堡；第 65 集團軍屬頓河方面軍，這四段沒明寫                                                           |
| E3-02 | 1942-11-20                                               | A               | 相符；被突破的是羅馬尼亞第 6 軍（當時屬第 4 裝甲軍團戰區），羅馬尼亞第 4 軍團司令部是後來才接管                                                                                           |
| E3-03 | 1942-11-21                                               | A（部分查不到） | 司令部移動相符；「希特勒令保盧斯回到包圍圈內」**查不到**，Ziemke 只寫 21 日希特勒令第 6 軍團原地不動，22 日保盧斯自己飛進包圍圈                                                           |
| E3-04 | 1942-11-22                                               | A               | 相符（卡拉奇頓河橋由第 26 坦克軍一個營在 22 日拂曉前奪取；保盧斯 22 日上午飛抵古姆拉克機場）                                                                                              |
| E3-05 | 1942-11-23（深夜）                                       | C               | 日期相符；合攏處的蘇軍番號兩書不同（Decision：第 4 機械化軍；Defeat：第 4「騎兵」軍）；合攏當時的被圍人數兩書都沒寫，只有 12 月 18 日的口糧人數 24.6 萬                                   |
| E3-06 | 1942-11-22～24（含 26、27 日後續）                       | A               | 相符；五位軍長只寫「五位軍長同意」，沒有名單；戈林承諾 600 噸；蔡茨勒是「強烈表示懷疑」                                                                                                   |
| E3-07 | 1942-11-23/24 夜（備忘錄 11-25）                         | A（備忘錄 B）   | 賽德利茨後撤相符；里希特霍芬 11 月 25 日意見相符；「備忘錄」只在註腳看到一份 11 月 25 日的 LI 軍文件，內文未取得                                                                          |
| E3-08 | 1942-11-20 成立、11-27 正式啟動                          | A               | 候選寫「11-27 成立」：Ziemke 是 20 日下令成立、27 日正式啟動；編成還含羅馬尼亞第 4 軍團                                                                                                   |
| E3-09 | 1942-11-下旬～12-上旬（奇爾河）；霍利特支隊 12-24 才成立 | A               | **霍利特集團軍級支隊在這段時間還不存在**（12 月 24 日才由第 17 軍參謀部組成）；11 月底守奇爾河的是第 17 軍與羅馬尼亞第 3 軍團，第 48 裝甲軍 12 月初在奇爾河下游橋頭堡                     |
| E3-10 | 1942-12-12                                               | A               | 相符（第 6、第 23 裝甲師當時還在路上，12 日出擊時第 57 裝甲軍只有兩師）                                                                                                                   |
| E3-11 | 1942-12-16                                               | A               | 相符；Ziemke 寫的是蘇軍第 6 集團軍與近衛第 1 集團軍，沒有在這句寫方面軍名稱                                                                                                               |
| E3-12 | 1942-12-19（曼斯坦）、12-21（施密特）                    | A               | 距離：35 英里（約 56 公里）；希特勒不准；保盧斯、施密特 12 月 21 日、23 日、26 日的說法見主張表                                                                                           |
| E3-13 | 1942-12-24                                               | A（部分查不到） | Ziemke 是 24 日（不是 23 日）蘇軍前鋒到塔欽斯卡亞；**沒寫坦克軍番號、沒寫機場被佔**；被抽走的是**第 11 裝甲師**，**查不到第 6 裝甲師被抽走**                                              |
| E3-14 | 1942-12-24；12-29                                        | A               | 相符；Ziemke 寫「退到阿克賽河」，沒寫「以南」；12 月 29 日上午收復科捷利尼科沃                                                                                                            |
| E3-15 | 1942-12-01～23                                           | A/C             | 12 月 1–23 日平均 90 噸/日（兩書一致）；12 月 10 日左右第 6 軍團自報平均 70 噸；兩書對「300 噸」意義說法不同（C）；皮托姆尼克在這四段只出現在 1 月（失守日兩書不同：1 月 12 日 vs 16 日） |
| E3-16 | 1942-12-28                                               | A               | 日期來自註腳（《作戰命令第 2 號》28.12.42）；內容是 A 集團軍群逐步撤到薩爾斯克，兩書對「左翼／右翼」寫法不同（C）                                                                         |

#### E3-01. 「天王星」開始（1942-11-19）

**候選說法**：1942-11-19 「天王星」開始：西南方面軍第 5 坦克集團軍、第 21 集團軍從謝拉菲莫維奇與克列茨卡亞橋頭堡突破羅馬尼亞第 3 軍團；頓河方面軍第 65 集團軍同日進攻。

**來源說法**

- Decision：11 月 18 日夜裡下大雪；19 日 0720 謝拉菲莫維奇橋頭堡的第 5 坦克集團軍炮兵與克列茨卡亞以西頓河上的第 21 集團軍炮兵收到警報暗號，0850 第一梯隊步兵（第 5 坦克集團軍的近衛第 14、第 47 步兵師與步兵第 119、第 124 師）進攻〔Q1〕〔Q2〕〔Q3〕。
- Decision：第 5 坦克集團軍與第 21 集團軍中午前（1200）突破羅馬尼亞防線〔Q4〕；第 65 集團軍上午也進攻，但面對第 6 軍團左翼的德軍師，只前進約 3 英里，另兩個集團軍前進 13 至 14 英里〔Q5〕。
- Defeat：蘇軍 1942 年 11 月 19 日開始在史達林格勒的攻勢；第 5 坦克集團軍與第 21 集團軍在 0850 對羅馬尼亞第 3 軍團投入步兵；第 65 集團軍同日上午進攻〔Q6〕〔Q7〕〔Q8〕。
- 兩書沒有寫到「西南方面軍」「頓河方面軍」的歸屬（這四段範圍內）；方面軍歸屬照候選說法需另找來源，這裡不採用為已查證。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                               | 支持什麼                                       |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:136 | “At 0720 on the 19th, Fifth Tank Army's artillery, in the Serafimovich bridgehead on the Don 110 miles northwest of Stalingrad”                        | 19 日 0720 第 5 坦克集團軍在謝拉菲莫維奇橋頭堡 |
| Q2   | hyperwar-ziemke/decision-22.txt:136 | “and Twenty-first Army's artillery, on the Don west of Kletskaya, received the alert code word Sirena”                                                 | 第 21 集團軍在克列茨卡亞以西頓河上             |
| Q3   | hyperwar-ziemke/decision-22.txt:136 | “At 0850, the first infantry echelon, Fifth Tank Army's 14th and 47th Guards Rifle Divisions and 119th and 124th Rifle Divisions, went on the attack.” | 0850 第 5 坦克集團軍步兵出擊                   |
| Q4   | hyperwar-ziemke/decision-22.txt:155 | “Fifth Tank and Twenty-first Armies had both cracked the Rumanian line by 1200”                                                                        | 中午前突破羅馬尼亞第 3 軍團防線                |
| Q5   | hyperwar-ziemke/decision-22.txt:155 | “Sixty-fifth Army, under General Leytenant P. I. Batov, also had begun its attack in the morning”                                                      | 第 65 集團軍同日上午進攻                       |
| Q6   | hyperwar-ziemke/defeat-3.txt:208    | “the Russians opened the offensive at Stalingrad on 19 November 1942.”                                                                                 | Defeat：攻勢日期 1942-11-19                    |
| Q7   | hyperwar-ziemke/defeat-3.txt:208    | “Fifth Tank Army and the Twenty-first Army launched their infantry against Rumanian Third Army.”                                                       | Defeat：兩個集團軍攻羅馬尼亞第 3 軍團          |
| Q8   | hyperwar-ziemke/defeat-3.txt:210    | “Sixty-fifth Army also began its attack on the morning of the 19th”                                                                                    | Defeat：第 65 集團軍同日進攻                   |

**與候選說法不同的地方**：候選寫「克列茨卡亞橋頭堡」，Ziemke 只寫第 21 集團軍炮兵在「頓河上、克列茨卡亞以西」，沒用「橋頭堡」一詞（Q2）。兩書日期一致，沒有 C。
**建議寫進資料的內容**：日期 1942-11-19；地點：謝拉菲莫維奇（Serafimovich）橋頭堡與克列茨卡亞（Kletskaya）以西頓河一帶；標題「『天王星』攻勢開始」；說明：19 日清晨蘇軍第 5 坦克集團軍與第 21 集團軍自頓河北岸兩處突破羅馬尼亞第 3 軍團，第 65 集團軍同日進攻但進展有限。等級 A。尚未確認：方面軍歸屬（西南／頓河）在這四段沒寫。
**地點座標**

| 地點                         | 經度   | 緯度   | 來源                                                                                                                                        |
| ---------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 謝拉菲莫維奇（Serafimovich） | 42.733 | 49.584 | OSM Nominatim（Серафимович，town，Волгоградская обл.）；到史達林格勒直線約 160 公里，與 Ziemke 寫的「西北 110 英里」大致吻合，無同名衝突    |
| 克列茨卡亞（Kletskaya）      | 43.059 | 49.312 | OSM Nominatim（Клетская，village，Клетский район，Волгоградская обл.）；Ziemke 寫「頓河上、克列茨卡亞以西」，本點為村落，橋頭堡確切位置未查 |

#### E3-02. 史達林格勒方面軍從南面突破（1942-11-20）

**候選說法**：1942-11-20 史達林格勒方面軍第 57、第 51 集團軍從城南湖區突破羅馬尼亞第 4 軍團（第 6 軍）。

**來源說法**

- Decision：史達林格勒方面軍 20 日開始進攻（葉廖緬科因起霧延遲數小時）；第 57 集團軍（托爾布欣）與第 51 集團軍（特魯方諾夫）在別克托夫卡以南的湖區突破羅馬尼亞第 6 軍〔Q1〕〔Q2〕。
- Defeat：次日（20 日）第 57、第 51 集團軍突破別克托夫卡橋頭堡以南的羅馬尼亞第 6 軍防線〔Q3〕。
- 第 6 軍的隸屬：第 4 裝甲軍團被突破後只剩第 4 軍團司令部、羅馬尼亞第 6 與第 7 軍和第 16 摩托化步兵師在包圍圈外〔Q4〕；後來「羅馬尼亞第 4 軍團司令部」才接管兩個羅馬尼亞軍（見 E3-09 的 Q4 及部隊表）。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                              | 支持什麼                                           |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:159 | “Stalingrad Front began the offensive on the 20th after General Eremenko had delayed the start for several hours because of fog.”                     | 20 日開始、起霧延遲                                |
| Q2   | hyperwar-ziemke/decision-22.txt:159 | “broke through the Rumanian VI Corps front along the lake chain south of Beketovka”                                                                   | 在別克托夫卡以南湖區突破羅馬尼亞第 6 軍            |
| Q3   | hyperwar-ziemke/defeat-3.txt:212    | “The next day Fifty-seventh and Fifty-first Armies broke through the front of Rumanian VI Corps south of the Beketovka bridgehead.”                   | Defeat：同一事實（「次日」承上文 19 日，即 20 日） |
| Q4   | hyperwar-ziemke/decision-22.txt:172 | “Outside the pocket, Hoth had left only the Headquarters, Rumanian Fourth Army, Rumanian VI and VII Corps, and the 16th Motorized Infantry Division.” | 第 4 裝甲軍團被切成兩半後的剩餘部隊                |

**與候選說法不同的地方**：候選寫「羅馬尼亞第 4 軍團（第 6 軍）」；Ziemke 寫被突破的是「羅馬尼亞第 6 軍」，在第 4 裝甲軍團戰區，沒寫它當時屬於羅馬尼亞第 4 軍團（Q2、Q4）。Defeat 的「次日」是從上文「19 November」推出 20 日，與 Decision 的「on the 20th」一致。
**建議寫進資料的內容**：日期 1942-11-20；地點：別克托夫卡（Beketovka）以南湖區；標題「史達林格勒方面軍從南面突破」；說明：第 57、第 51 集團軍突破羅馬尼亞第 6 軍；等級 A。
**地點座標**

| 地點                    | 經度   | 緯度   | 來源                                                                                                                                    |
| ----------------------- | ------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| 別克托夫卡（Beketovka） | 44.415 | 48.599 | Wikidata Q25395453（Бекетовка，今伏爾加格勒市區的舊村）；同名村落另見烏里揚諾夫斯克州等地，因 Ziemke 寫在史達林格勒南方，取伏爾加格勒者 |

#### E3-03. 第 6 軍團司令部撤出、希特勒令原地不動（1942-11-21）

**候選說法**：1942-11-21 第 6 軍團司令部從戈盧賓斯基撤往下奇爾斯卡亞；希特勒令保盧斯回到包圍圈內。

**來源說法**

- Decision：21 日希特勒（在貝格霍夫）令第 6 軍團「不管暫時被包圍的危險」原地不動〔Q1〕。
- Decision：命令送到保盧斯時他在包圍圈外、奇爾河後方的下奇爾斯卡亞（第 6 軍團冬季司令部所在）；他在戈盧賓斯基（頓河畔、卡拉奇北方十英里）的前進指揮所一直待到 21 日將近 1200，蘇軍坦克出現在西面草原才離開〔Q2〕〔Q3〕。
- Defeat：同一事實，寫的地名拼法是 Golubinskaya，並且寫「將近正午」〔Q4〕〔Q5〕。
- 「希特勒令保盧斯回到包圍圈內」：這四段範圍內**查不到**（grep 實跑過 Hitler…Paulus…return）。Ziemke 寫的是 22 日上午「保盧斯飛進包圍圈」（E3-04）。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                  | 支持什麼                              |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:196 | “Hitler ordered Sixth Army to stand where it was "regardless of the danger of a temporary encirclement."”                                                                 | 21 日希特勒令原地不動                 |
| Q2   | hyperwar-ziemke/decision-22.txt:199 | “Hitler's order reached Paulus at Nizhne Chirskaya behind the Chir River and outside the developing encirclement, where Sixth Army's winter headquarters had been built.” | 保盧斯在下奇爾斯卡亞                  |
| Q3   | hyperwar-ziemke/decision-22.txt:199 | “He had stayed in his forward command post at Golubinskiy, on the Don ten miles north of Kalach, until nearly 1200 on the 21st”                                           | 戈盧賓斯基前進指揮所待到 21 日近 1200 |
| Q4   | hyperwar-ziemke/defeat-3.txt:258    | “On 21 November Hitler ordered Sixth Army to stand where it was”                                                                                                          | Defeat：同一命令                      |
| Q5   | hyperwar-ziemke/defeat-3.txt:261    | “He had stayed at his forward command post at Golubinskaya, on the bank of the Don ten miles north of Kalach, until nearly noon”                                          | Defeat：同一事實（拼法 Golubinskaya） |

**與候選說法不同的地方**：(1) 戈盧賓斯基是**前進指揮所**，下奇爾斯卡亞是冬季司令部，不是單純「撤往」；(2) 「令保盧斯回到包圍圈內」查不到；(3) 地名拼法 Golubinskiy（Decision）與 Golubinskaya（Defeat）不同，對應頓河畔的同一處（座標見下，需要人看一下是 хутор Голубинский 還是 станица Голубинская）。
**建議寫進資料的內容**：日期 1942-11-21；地點：戈盧賓斯基→下奇爾斯卡亞；標題「第 6 軍團司令部撤出戈盧賓斯基」；說明：蘇軍坦克逼近，保盧斯將前進指揮所撤往奇爾河後方的下奇爾斯卡亞，同日希特勒命第 6 軍團原地固守；等級 A。尚未確認：「令回包圍圈」不採用。
**地點座標**

| 地點                                    | 經度   | 緯度   | 來源                                                                                                                                                                                                                       |
| --------------------------------------- | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 戈盧賓斯基（Golubinskiy／Golubinskaya） | 43.565 | 48.848 | OSM Nominatim（Голубинская，village，Калачёвский район）；在卡拉奇（北緯 48.682）以北約 18 公里＝11.5 英里，與 Ziemke「頓河上卡拉奇以北十英里」（16.1 公里）大致吻合，多約 15%；OSM 只查到 Голубинская，沒查到 Голубинский |
| 下奇爾斯卡亞（Nizhne Chirskaya）        | 43.086 | 48.360 | Wikidata Q963271（Нижний Чир，Суровикинский район）；1952 年水庫與此處關係未查，取今址                                                                                                                                     |

#### E3-04. 卡拉奇頓河橋被奪、保盧斯飛進包圍圈（1942-11-22）

**候選說法**：1942-11-22 蘇軍坦克奪取卡拉奇的頓河橋；保盧斯飛進包圍圈（古姆拉克）。

**來源說法**

- Decision：22 日拂曉前，第 26 坦克軍一個營奪取卡拉奇的頓河橋並在橋邊結成刺蝟陣〔Q1〕。
- Decision：同日上午保盧斯飛進包圍圈，從古姆拉克機場用無線電告知希特勒俄軍已佔卡拉奇、第 6 軍團被包圍〔Q2〕；Ziemke 指出報告「嚴格說來不正確」：卡拉奇的德軍撐到次日〔Q3〕。
- Defeat：同一事實〔Q4〕〔Q5〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                      | 支持什麼                           |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:205 | “In a daring raid before dawn on the morning of the 22d, a battalion from XXVI Tank Corps captured the Don Bridge at Kalach and formed a hedgehog around it.”                 | 22 日拂曉前奪橋（Decision）        |
| Q2   | hyperwar-ziemke/decision-22.txt:207 | “That morning, Paulus flew into the pocket. From the Gumrak airfield, he informed Hitler by radio that the Russians had taken Kalach and that Sixth Army had been encircled.” | 保盧斯飛入、古姆拉克機場           |
| Q3   | hyperwar-ziemke/decision-22.txt:208 | “The Germans in Kalach held out until the next day”                                                                                                                           | 卡拉奇德軍撐到 23 日               |
| Q4   | hyperwar-ziemke/defeat-3.txt:261    | “In a daring raid before dawn on the morning of 22 November, a battalion from XXVI Tank Corps captured the Don bridge at Kalach and formed a hedgehog around it.”             | Defeat：同一事實，明寫 22 November |
| Q5   | hyperwar-ziemke/defeat-3.txt:263    | “From the Gumrak airfield, he informed Hitler by radio that the Russians had taken Kalach and that Sixth Army was encircled.”                                                 | Defeat：古姆拉克機場               |

**與候選說法不同的地方**：無日期差異。「卡拉奇橋被奪」與「包圍圈合攏」差一天（合攏在 23 日，見 E3-05）。
**建議寫進資料的內容**：日期 1942-11-22；地點：卡拉奇（Kalach）頓河橋、古姆拉克（Gumrak）機場；標題「蘇軍奪取卡拉奇頓河橋」；說明：第 26 坦克軍一個營拂曉前突襲奪橋；同日保盧斯飛抵古姆拉克並向希特勒報告被圍（報告略早於實際合攏）；等級 A。
**地點座標**

| 地點                                   | 經度   | 緯度   | 來源                                                                                                |
| -------------------------------------- | ------ | ------ | --------------------------------------------------------------------------------------------------- |
| 卡拉奇（Kalach-na-Donu，頓河畔卡拉奇） | 43.538 | 48.682 | OSM Nominatim（Калач-на-Дону，town，Калачёвский район）；要的是頓河畔卡拉奇，不是沃羅涅日州的 Калач |
| 古姆拉克（Gumrak）                     | 44.378 | 48.779 | Wikidata Q4152111（古姆拉克車站，Гумрак railway station）；機場舊址未另查到座標，以車站為近似       |

#### E3-05. 包圍圈合攏（1942-11-23）

**候選說法**：1942-11-23 西南方面軍與史達林格勒方面軍在蘇維埃茨基會師，包圍圈合攏；被圍人數各來源怎麼說。

**來源說法**

- Decision：23 日深夜（「late on the 23d」；上文 22 日、「the next day」推出）第 4 坦克軍渡過頓河、再前進十英里，互換綠色信號彈後，與「第 4 機械化軍」在蘇維埃茨基（Sovetskiy）會師，合攏包圍圈〔Q1〕。
- Defeat：同一事件、同一地點，但會師對象寫成「第 4 **騎兵**軍」〔Q2〕。（Decision 自己在 11 月 20 日一段把第 51 集團軍的機動部隊寫成「第 4 機械化軍與第 4 坦克軍」〔Q3〕；兩書的差別列 C，建議資料先採 Decision 的「機械化軍」（與它自己 11 月 20 日一段的番號一致）；這只是兩書之間的取捨，**需要另一個來源再確認**，不是定論。）
- 被圍人數：這四段範圍內**沒有**合攏當時的總人數。有的數字是：12 月 18 日第 6 軍團報告口糧人數 246,000（含 13,000 羅馬尼亞人、19,300 俄國輔助人員、6,000 傷兵）〔Q4〕〔Q5〕；Decision 註腳 65 引蘇聯戰史（IVMV）說第 6 軍團兵力 250,000（註腳掛在 1 月 1 日的句子下，日期為 1943 年初，**不是合攏當時**）〔Q6〕；第 6 軍團 11 月 22 日至 12 月 23 日損失 28,000 人〔Q7〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                          | 支持什麼                                                                |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:208 | “It was late on the 23d, that, after an exchange of green recognition flares, IV Tanks Corps, which had crossed the Don and covered another ten miles, met IV Mechanized Corps at Sovetskiy and closed the ring.”                 | Decision：23 日深夜在蘇維埃茨基會師                                     |
| Q2   | hyperwar-ziemke/defeat-3.txt:263    | “it was late on that day, the 23rd, that, after an exchange of green recognition flares, IV Tank Corps, which had crossed the Don and covered the intervening ten miles, met IV Cavalry Corps at Sovetskiy, and closed the ring.” | Defeat：同日同地，對象為「騎兵軍」                                      |
| Q3   | hyperwar-ziemke/decision-22.txt:178 | “sending its mobile forces, IV Mechanized Corps and IV Tank Corps, in a wide sweep northwestward to complete the encirclement near Kalach”                                                                                        | 第 51 集團軍的機動部隊是第 4 機械化軍與第 4 坦克軍（Decision 內部對照） |
| Q4   | hyperwar-ziemke/decision-23.txt:151 | “On 18 December, the army reported a ration strength of 246,000, including 13,000 Rumanians, 19,300 Russian auxiliaries, and 6,000 wounded”                                                                                       | 12 月 18 日口糧人數（Decision）                                         |
| Q5   | hyperwar-ziemke/defeat-4.txt:49     | “On 18 December the army reported a ration strength of 246,000, including 13,000 Rumanians, 19,300 Russian auxiliaries, and 6,000 wounded”                                                                                        | 同上（Defeat 一致）                                                     |
| Q6   | hyperwar-ziemke/decision-23.txt:482 | “IVMV, vol. VI, p. 76 gives the Don Front strength as 212,000 and Sixth Army's as 250,000.”                                                                                                                                       | 蘇聯戰史對第 6 軍團兵力的數字（註腳，時點為 1943 年 1 月初）            |
| Q7   | hyperwar-ziemke/decision-23.txt:149 | “Sixth Army had lost 28,000 men between 22 November and 23 December.”                                                                                                                                                             | 11/22–12/23 的損失                                                      |

**與候選說法不同的地方**：(1) 候選說「西南方面軍與史達林格勒方面軍」會師：Ziemke 只寫軍番號（第 4 坦克軍與第 4 機械化軍／騎兵軍），這四段沒有寫方面軍；(2) 兩書對會師部隊的番號不同（機械化軍 vs 騎兵軍）列 C；(3) 合攏當時被圍人數查不到，不要把 12 月 18 日的 246,000 或 1943 年 1 月的 250,000 寫成合攏當天的數字。
**建議寫進資料的內容**：日期 1942-11-23（深夜）；地點：蘇維埃茨基（Sovetskiy，卡拉奇東南）；標題「包圍圈合攏」；說明：蘇軍第 4 坦克軍與第 4 機械化軍在蘇維埃茨基會師，第 6 軍團等被圍；人數欄寫「未定」或附「12 月 18 日口糧人數 246,000（Ziemke）」；等級 C（會師部隊番號兩書不同）。
**地點座標**

| 地點                                       | 經度   | 緯度   | 來源                                                                                                                                                                                               |
| ------------------------------------------ | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 蘇維埃茨基（Sovetskiy，今 Пятиморск 一帶） | 43.612 | 48.645 | Wikidata Q4385840（Пятиморск，Калачёвский район），依 BRIEF 指定「Sovetskiy ≈ 今 Пятиморск 一帶」；此點在卡拉奇東南約 7 公里，與 Ziemke 寫「渡頓河後再十英里」不完全吻合，座標為近似，建議人工複查 |

#### E3-06. 突圍或固守（1942-11-22～24，另含 11-26、27 的後續）

**候選說法**：保盧斯、魏克斯、五位軍長與賽德利茨主張突圍；希特勒 11 月 24 日決定固守，戈林保證空運（每日噸數），蔡茨勒反對。

**來源說法**

- Decision：22 日保盧斯的電報——若南面建不起防線，唯一辦法是放棄史達林格勒、撤出北面、向西南突圍，並要求自由裁量權〔Q1〕〔Q2〕。
- 23 日整天保盧斯等不到希特勒的決定；希特勒回狼穴途中，並不時打電話要蔡茨勒在他到達前不要做任何決定〔Q3〕。23 日深夜保盧斯發第二次呼籲，附上「五位軍長」同意〔Q4〕；魏克斯另發電報支持〔Q5〕。
- 24 日早上曼斯坦到魏克斯處，魏克斯說第 6 軍團陣地守不住；曼斯坦自己的估計比保盧斯與魏克斯樂觀〔Q6〕〔Q7〕。
- 希特勒 24 日一早已做最後決定（不等曼斯坦意見）：命保盧斯收縮西北與西南面後守住包圍圈，並承諾空運〔Q8〕〔Q9〕；戈林保證空軍每天能運 600 噸，希特勒不理蔡茨勒「強烈表示的懷疑」〔Q10〕。
- 26 日希特勒致曼斯坦的信：放棄城市就是放棄 1942 年「最大的成就」，必須不計代價守住〔Q11〕。
- Defeat：同一組事實，且明寫「11 月 24 日」希特勒命令與 600 噸的承諾〔Q12〕〔Q13〕。
- 五位軍長沒有名單（查不到）。蔡茨勒的立場：Ziemke 只寫他對戈林的空運承諾「強烈表示懷疑」，並未寫他「反對固守」；11 月 27 日他對曼斯坦說自己也沒有下令突圍的權力〔Q14〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                    | 支持什麼                    |
| ---- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:210 | “If a front could not be built on the south, the only solution, as he saw it, was to evacuate Stalingrad, to give up the north front, pull the army together, and to break out to the southwest toward Fourth Panzer Army.” | 22 日保盧斯的主張           |
| Q2   | hyperwar-ziemke/decision-22.txt:210 | “He requested discretionary authority to give such orders if they became necessary.”                                                                                                                                        | 要求自由裁量權              |
| Q3   | hyperwar-ziemke/decision-22.txt:212 | “at intervals, was admonishing Zeitzler by telephone not to make any decisions until he arrived”                                                                                                                            | 23 日希特勒要蔡茨勒等他回來 |
| Q4   | hyperwar-ziemke/decision-22.txt:213 | “buttressing his request with the statement that his five corps commanders concurred in his estimate.”                                                                                                                      | 23 日深夜：五位軍長同意     |
| Q5   | hyperwar-ziemke/decision-22.txt:214 | “In a separate message, Weichs seconded Paulus' request.”                                                                                                                                                                   | 魏克斯支持                  |
| Q6   | hyperwar-ziemke/decision-22.txt:224 | “where Weichs told him Sixth Army's position was untenable.”                                                                                                                                                                | 24 日魏克斯對曼斯坦說守不住 |
| Q7   | hyperwar-ziemke/decision-22.txt:224 | “He agreed that a breakout was the safest course and that to hold out would be extremely dangerous, but he said he could not concur "at present" with Army Group B's stand in favor of a breakout.”                         | 曼斯坦的估計                |
| Q8   | hyperwar-ziemke/decision-22.txt:230 | “decision on Sixth Army early on the 24th, without waiting for Manstein's opinion.”                                                                                                                                         | 希特勒 24 日一早已決定      |
| Q9   | hyperwar-ziemke/decision-22.txt:230 | “He instructed Paulus to draw his northwest and southwest fronts inward slightly and then to hold the pocket, and he promised to supply Sixth Army by air.”                                                                 | 命令內容                    |
| Q10  | hyperwar-ziemke/decision-22.txt:230 | “an assurance from Reichsmarschall Goering, commander in chief, air force--accepted over Zeitzler's strenuously expressed doubts--that the air force would be able to fly 600 tons of supplies per day into the pocket.”    | 戈林 600 噸／日、蔡茨勒懷疑 |
| Q11  | hyperwar-ziemke/decision-22.txt:232 | “To evacuate the city, he said, would mean giving up the "most substantial achievement" of the 1942 campaign; therefore, the city would have to be held regardless of the cost”                                             | 26 日希特勒致曼斯坦         |
| Q12  | hyperwar-ziemke/defeat-3.txt:277    | “On 24 November he ordered Sixth Army to draw the northwest and southwest fronts inward slightly and then hold the pocket.”                                                                                                 | Defeat：11 月 24 日的命令   |
| Q13  | hyperwar-ziemke/defeat-3.txt:278    | “Over Zeitzler's strenuously expressed doubts, Goering had assured him that the Air Force would be able to transport 600 tons of supplies per day into the pocket.”                                                         | Defeat：戈林 600 噸         |
| Q14  | hyperwar-ziemke/decision-22.txt:236 | “Zeitzler told him that he, too, would not be given the authority to order a breakout”                                                                                                                                      | 27 日蔡茨勒對曼斯坦         |

**與候選說法不同的地方**：(1) 候選說「蔡茨勒反對」：來源只寫他「強烈表示懷疑」空運承諾（Q10），並寫他本人也沒有下令突圍的權力（Q14），沒寫他反對固守；(2) 日期：保盧斯 22 日電報、23 日深夜第二次呼籲、24 日希特勒決定，兩書一致；(3) 賽德利茨的主張在 25 日之後（見 E3-07）。
**建議寫進資料的內容**：日期 1942-11-24（決定日）；標題「希特勒決定固守史達林格勒」；說明：保盧斯、魏克斯與五位軍長主張突圍，曼斯坦當時不同意立即突圍，希特勒 24 日決定固守並依戈林每日 600 噸的空運承諾；等級 A。

**地點座標**：本事件為決策，無新增地點。

#### E3-07. 賽德利茨擅自後撤、里希特霍芬意見、賽德利茨的備忘錄（1942-11-23/24～25）

**候選說法**：1942-11-23/24 賽德利茨擅自讓 LI 軍北翼後撤；11 月 25 日里希特霍芬的意見；賽德利茨的備忘錄。

**來源說法**

- Decision：23 日深夜保盧斯第二次呼籲之後的「夜裡」，賽德利茨認為突圍不可避免、必須讓希特勒面對既成事實，開始把 LI 軍幾個師從包圍圈東北端往後撤〔Q1〕；「次日早上」（24 日）希特勒要求完整報告，並禁止再有違反《作戰命令第 1 號》的行動；魏克斯辯稱是撤到預備陣地以騰出一個師〔Q2〕〔Q3〕；希特勒起疑保盧斯，反而把整個北面防線交給賽德利茨負責〔Q4〕。
- Defeat：同一事實，並說希特勒「立即且憤怒地抗議」〔Q5〕。
- 里希特霍芬：11 月 25 日報告他有 298 架 Ju-52、需要 500 架，並建議讓第 6 軍團突圍，希特勒「斷然拒絕」〔Q6〕〔Q7〕；Defeat 同〔Q8〕。
- 賽德利茨看到 24 日命令後，向保盧斯說絕無守住的可能：不突圍就在短時間內被消滅，並指空運是「抓稻草」（11 月 23 日只有 30 架 Ju-52）〔Q9〕；保盧斯斥他管閒事，但實質同意〔Q10〕。
- 「備忘錄」：註腳 60 引了一份「LI 軍指揮官第 603/42 號，致第 6 軍團司令，25.11.42」的德軍檔案——應該就是候選所稱備忘錄，日期是 11 月 25 日〔Q11〕。Ziemke 正文沒有用「備忘錄」一詞，也沒有轉述內文細節；文件全文**未取得**。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                       | 支持什麼                            |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:216 | “During the night, Seydlitz, having concluded that a breakout was inevitable and that Hitler would have to be presented a fait accompli, began pulling back several LI Corps divisions on the northeastern tip of the pocket.” | 夜裡賽德利茨後撤 LI 軍數個師        |
| Q2   | hyperwar-ziemke/decision-22.txt:216 | “The next morning, Hitler demanded a full report on the LI Corps withdrawal and forbade any further actions contrary to Operations Order No. 1.”                                                                               | 次日早上希特勒反應                  |
| Q3   | hyperwar-ziemke/decision-22.txt:216 | “Weichs attempted to gloss over the matter by explaining that the troops had been taken back to prepared positions to gain a division for other employment”                                                                    | 魏克斯辯解                          |
| Q4   | hyperwar-ziemke/decision-22.txt:222 | “he apparently was not aware, command of the entire north front, making him personally responsible for holding that side of the pocket.”                                                                                       | 希特勒把北面防線交賽德利茨          |
| Q5   | hyperwar-ziemke/defeat-3.txt:272    | “began pulling back several of his divisions on the northeastern tip of the pocket--which brought a prompt and angry protest from Hitler.”                                                                                     | Defeat：後撤與希特勒抗議            |
| Q6   | hyperwar-ziemke/decision-23.txt:22  | “General Richthofen, the commander of Fourth Air Force, reported on 25 November that he had 298 JU-52 transports; he needed 500 to supply Stalingrad.”                                                                         | 里希特霍芬 11/25 的報告             |
| Q7   | hyperwar-ziemke/decision-23.txt:22  | “And he recommended that Sixth Army be allowed to break out, a suggestion that Hitler "rejected out of hand."”                                                                                                                 | 建議突圍、被拒                      |
| Q8   | hyperwar-ziemke/defeat-3.txt:314    | “He recommended that Sixth Army be allowed to break out, a suggestion which Hitler "rejected out of hand."”                                                                                                                    | Defeat：同                          |
| Q9   | hyperwar-ziemke/decision-22.txt:234 | “On seeing the order of 24 November, Seydlitz told Paulus there could be no question of holding; the army either had to breakout or succumb within a short time.”                                                              | 賽德利茨對保盧斯                    |
| Q10  | hyperwar-ziemke/decision-22.txt:234 | “Paulus told Seydlitz to keep out of affairs that were no concern of his but, nevertheless, agreed with Seydlitz in substance”                                                                                                 | 保盧斯的反應                        |
| Q11  | hyperwar-ziemke/decision-22.txt:368 | “Der Kommandierende General des LI A.K., Nr. 603/42, an den Herrn Oberbefehlshaber der 6. Armee, 25.11.42, AOK 6 75107/3 file”                                                                                                 | 註腳 60：LI 軍致第 6 軍團，25.11.42 |

**與候選說法不同的地方**：(1) 日期推算：「During the night」緊接 23 日深夜的第二次呼籲，所以後撤在 23 日夜到 24 日凌晨（Defeat 寫「that night」承上文 23 日）；(2) 「備忘錄」只能由註腳 60 的檔案編號推測，不是正文明寫；(3) 里希特霍芬 25 日的意見兩書一致。
**建議寫進資料的內容**：日期 1942-11-24（後撤事件，起於 23/24 夜）；標題「賽德利茨擅自後撤 LI 軍北翼」；說明：賽德利茨認為突圍不可避免，夜裡先把 LI 軍數個師從東北角後撤，希特勒震怒，反而令他負責整個北面防線；同月 25 日里希特霍芬也建議突圍而被希特勒拒絕；等級 A（備忘錄細節 B，只有註腳）。

**地點座標**：包圍圈東北角無具名地點，不新增座標。

#### E3-08. 頓河集團軍群成立與曼斯坦對突圍的判斷（1942-11-20 成立、11-27 正式啟動）

**候選說法**：1942-11-27 頓河集團軍群（曼斯坦）成立，接管第 6 軍團、第 4 裝甲軍團、羅馬尼亞第 3 軍團；曼斯坦當時對突圍的判斷。

**來源說法**

- Decision：20 日希特勒下令成立頓河集團軍群，編成含第 6 軍團、羅馬尼亞第 3 軍團、第 4 裝甲軍團、羅馬尼亞第 4 軍團，曼斯坦任司令，需約一週轉移司令部〔Q1〕。
- Decision：27 日（「the next day, the 27th」承 26 日）頓河集團軍群正式啟動；曼斯坦當天得知更多內情〔Q2〕。Defeat：曼斯坦 27 日接任司令〔Q3〕；Defeat 也寫 20 日成立〔Q4〕。
- 曼斯坦的判斷（24 日估計）：突圍是最安全的路，固守極為危險，但「目前」不同意 B 集團軍群主張立即突圍；相信 12 月初可以展開解圍；若解圍部隊集結不了，突圍仍可能成為必要〔Q5〕〔Q6〕；Defeat 同〔Q7〕。
- 保盧斯 26 日私函求他授權時，曼斯坦知道希特勒的想法，沒有回覆〔Q8〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                     | 支持什麼               |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Q1   | hyperwar-ziemke/decision-22.txt:191 | “On 20 November, Hitler created a new army group, Army Group Don, which would be composed of Sixth Army, Rumanian Third Army, Fourth Panzer Army, and Rumanian Fourth Army, and he gave Field Marshal Manstein the command.” | 20 日下令成立與編成    |
| Q2   | hyperwar-ziemke/decision-22.txt:236 | “After Army Group Don was formally activated on the next day, the 27th, Manstein learned more.”                                                                                                                              | 27 日正式啟動          |
| Q3   | hyperwar-ziemke/defeat-3.txt:290    | “Manstein, who assumed command of Army Group Don on 27 November, knew Hitler's plans and did not reply.”                                                                                                                     | Defeat：27 日接任      |
| Q4   | hyperwar-ziemke/defeat-3.txt:238    | “On 20 November Hitler created a new army group, Army Group Don,”                                                                                                                                                            | Defeat：20 日成立      |
| Q5   | hyperwar-ziemke/decision-22.txt:224 | “He said he believed a relief operation could start in early December if the promised reinforcements were supplied.”                                                                                                         | 曼斯坦：12 月初可解圍  |
| Q6   | hyperwar-ziemke/decision-22.txt:224 | “At the same time, he warned that the breakout could still become necessary if a relief force could not be assembled.”                                                                                                       | 曼斯坦：突圍仍可能必要 |
| Q7   | hyperwar-ziemke/defeat-3.txt:275    | “He agreed that the breakout was the safest course and that an attempt to hold out was extremely dangerous; but he did not support an immediate attempt.”                                                                    | Defeat：曼斯坦的估計   |
| Q8   | hyperwar-ziemke/decision-22.txt:236 | “Manstein knew Hitler's thinking and did not answer.”                                                                                                                                                                        | 對保盧斯 26 日來信不回 |

**與候選說法不同的地方**：候選寫「11-27 成立」：來源是 11 月 20 日下令成立、11 月 27 日正式啟動（Q1、Q2、Q4），建議資料分別寫兩個日期，主日期用 11-27。編成不含「羅馬尼亞第 4 軍團」的話與 Ziemke 不符（Q1 有列）。
**建議寫進資料的內容**：日期 1942-11-27；標題「頓河集團軍群正式啟動」；說明：20 日希特勒下令成立、27 日啟動，曼斯坦任司令，轄第 6 軍團、第 4 裝甲軍團與羅馬尼亞第 3、第 4 軍團；曼斯坦 24 日的估計是突圍最安全但目前不同意立即突圍、期待 12 月初解圍；等級 A。
**地點座標**：司令部具體地點這四段沒寫（只寫 24 日曼斯坦到魏克斯的司令部），不新增座標。

#### E3-09. 奇爾河戰線（1942-11 月底～12 月初）

**候選說法**：11 月底～12 月初奇爾河戰線：霍利特集團軍級支隊與第 48 裝甲軍守奇爾河，蘇軍第 5 坦克集團軍進攻。

**來源說法**

- 11 月底：頓河集團軍群前線，第 17 軍守奇爾河北段，羅馬尼亞第 3 軍團守其南到奇爾河與頓河匯流處；實際上第 17 軍有大部分剩下的羅馬尼亞部隊，德軍只有兩個步兵師；羅馬尼亞第 3 軍團名存實亡〔Q1〕〔Q2〕。蘇軍 11 月 28 日已集中 94 個師旅對付第 6 軍團，只有 49 個單位對付第 4 裝甲軍團與羅馬尼亞第 3 軍團，真正在線上的不超過 20 個〔Q3〕。
- 12 月 1 日：第 48 裝甲軍由第 4 裝甲軍團指揮，要從奇爾河下游一個小橋頭堡向卡拉奇打（次要攻擊）；軍部把原有兩個師（第 22 裝甲師、羅馬尼亞第 1 裝甲師）留在奇爾河前線，接管三個新到的師（第 11 裝甲師、第 336 步兵師、第 7 空軍野戰師）〔Q4〕。
- 12 月 3 日：蘇軍西南方面軍在羅馬尼亞第 3 軍團戰區再度沿奇爾河活動，曼斯坦被迫把第 48 裝甲軍的三個師投入，等於讓該軍退出「冬季風暴」〔Q5〕。Defeat 同為 12 月 3 日〔Q6〕。
- 12 月 13 日前後：第 48 裝甲軍在奇爾河與頓河—奇爾河橋頭堡僅能守住，對手是蘇軍第 5 坦克與突擊第 5 集團軍（突擊第 5 集團軍由兩個步兵師與一個坦克軍由大本營預備隊新編成）〔Q7〕〔Q8〕。12 月 14 日頓河以東的橋頭堡部分撤出〔Q9〕。
- 霍利特：Armeeabteilung Hollidt 是 12 月 24 日才由第 17 軍參謀部成立，曼斯坦交給它整個北面防線〔Q10〕；Defeat 同〔Q11〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                             | 支持什麼                                       |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:10  | “On the Army Group Don front, XVII Corps held the line of the Chir in the north, and Rumanian Third Army held the rest south to the confluence of the Chir and Don.” | 11 月底奇爾河防線                              |
| Q2   | hyperwar-ziemke/decision-23.txt:10  | “Rumanian Third Army existed in name only; German staff officers manned its headquarters; and a scratch force of small German units held its front.”                 | 羅馬尼亞第 3 軍團名存實亡                      |
| Q3   | hyperwar-ziemke/decision-23.txt:8   | “By 28 November, they had concentrated 94 divisions and brigades against Sixth Army and had only 49 units opposing Fourth Panzer Army and Rumanian Third Army”       | 11/28 蘇軍兵力配置（Ziemke 引的數字）          |
| Q4   | hyperwar-ziemke/decision-23.txt:26  | “For a secondary effort toward Kalach, out of a small German bridgehead on the lower Chir, Fourth Panzer Army was given XXXXVIII Panzer Corps.”                      | 12/1 第 48 裝甲軍的任務                        |
| Q5   | hyperwar-ziemke/decision-23.txt:33  | “On 3 December, Southwest Front again became active along the Chir, in the Rumanian Third Army sector”                                                               | 12/3 蘇軍西南方面軍沿奇爾河進攻                |
| Q6   | hyperwar-ziemke/defeat-3.txt:327    | “On 3 December the Russians also became active along the Chir in the Rumanian Third Army sector”                                                                     | Defeat：同                                     |
| Q7   | hyperwar-ziemke/decision-23.txt:49  | “XXXXVIII Panzer Corps barely held its own against the Fifth Tank and Fifth Shock Armies”                                                                            | 12/13 第 48 裝甲軍對第 5 坦克與突擊第 5 集團軍 |
| Q8   | hyperwar-ziemke/decision-23.txt:50  | “Fifth Shock Army was newly formed out of two rifle divisions and a tank corps from the Stavka reserves.”                                                            | 突擊第 5 集團軍的來歷                          |
| Q9   | hyperwar-ziemke/decision-23.txt:59  | “On the 14th, however, the part of the Don-Chir bridgehead east of the Don had to be evacuated.”                                                                     | 12/14 橋頭堡東半部撤出                         |
| Q10  | hyperwar-ziemke/decision-23.txt:178 | “Headquarters, Armeeabteilung Hollidt, under General der Infanterie Karl Hollidt, the XVII Corps commander, and gave it command of the whole north front.”           | 霍利特支隊 12/24 成立                          |
| Q11  | hyperwar-ziemke/defeat-4.txt:74     | “He created the Headquarters, Armeeabteilung Hollidt, under General der Infanterie Karl Hollidt, and gave it command of the north flank.”                            | Defeat：同（12/24 一段）                       |

**與候選說法不同的地方**：(1) 「霍利特集團軍級支隊」在 11 月底～12 月初**還不存在**，12 月 24 日（Q10 承上文 "On 24 December"）才由第 17 軍參謀部改編；11 月底守奇爾河北段的是第 17 軍；(2) 第 48 裝甲軍 11 月 20 日後曾退過奇爾河西岸（見部隊表），12 月 1 日起在奇爾河下游橋頭堡；(3) 蘇軍 12 月 3 日的進攻是西南方面軍沿奇爾河，Decision 沒有直接寫「第 5 坦克集團軍」是 12 月 3 日的進攻主力（只在 12 月 13 日一段點名）。
**建議寫進資料的內容**：日期 1942-12-03（蘇軍沿奇爾河再度進攻）；標題「奇爾河戰線再起戰火」；說明：第 17 軍與羅馬尼亞第 3 軍團守奇爾河，第 48 裝甲軍在下游橋頭堡；12 月 3 日蘇軍西南方面軍進攻使第 48 裝甲軍被迫就地防禦，退出「冬季風暴」；12 月 24 日霍利特支隊才成立；等級 A。
**地點座標**

| 地點                                                                | 經度   | 緯度   | 來源                                                                                               |
| ------------------------------------------------------------------- | ------ | ------ | -------------------------------------------------------------------------------------------------- |
| 奇爾河與頓河匯流處、下奇爾斯卡亞（Nizhne Chirskaya，今 Нижний Чир） | 43.086 | 48.360 | Wikidata Q963271（Нижний Чир，Суровикинский район）；1952 年水庫與此處關係未查，取今址             |
| 奇爾車站（Chir Station）                                            | 43.160 | 48.483 | Wikidata Q4516139（Chir railway station，奇爾車站）；是否即 Ziemke 所指第 6 軍團鐵路終點未另行確認 |

#### E3-10. 「冬季風暴」開始（1942-12-12）

**候選說法**：1942-12-12 「冬季風暴」開始：第 4 裝甲軍團第 57 裝甲軍（第 6、第 23 裝甲師）從科捷利尼科沃往東北進攻。

**來源說法**

- Decision：12 月 1 日頓河集團軍群開始準備解圍，代號 WINTERGEWITTER（「冬季風暴」）；主攻是第 4 裝甲軍團的第 57 裝甲軍，配兩個新到的裝甲師（第 6、第 23），從科捷利尼科沃附近往東北打向史達林格勒〔Q1〕〔Q2〕。
- Decision：曼斯坦 12 月 10 日決定繼續，定在 12 月 12 日早上〔Q3〕；12 日早上準時出發，第 57 裝甲軍進展不錯但不算突出〔Q4〕。Defeat：同〔Q5〕〔Q6〕。
- 實際兵力：12 月 9 日「冬季風暴」已縮水為兩個師的行動〔Q7〕；17 日起第 57 裝甲軍因第 17 裝甲師加入而成三個師（見 E3-12 前段）。

**引文**

| 代號 | 檔案:行號                          | 逐字引文                                                                                                                                                                                                             | 支持什麼                                              |
| ---- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:26 | “On 1 December, Army Group Don began preparing the relief, under the code name WINTERGEWITTER ("winter storm").”                                                                                                     | 12/1 開始準備、代號                                   |
| Q2   | hyperwar-ziemke/decision-23.txt:26 | “The main effort went to Fourth Panzer Army's LVII Panzer Corps, which, with two fresh panzer divisions (6th and 23d) then on the way, would push northeastward from the vicinity of Kotelnikovo toward Stalingrad.” | 第 57 裝甲軍、第 6 與第 23 裝甲師、科捷利尼科沃往東北 |
| Q3   | hyperwar-ziemke/decision-23.txt:35 | “Nevertheless, the next day, Manstein decided to go ahead, and he set the time for the morning of 12 December.”                                                                                                      | 12/10 決定、12/12 出擊                                |
| Q4   | hyperwar-ziemke/decision-23.txt:41 | “Jumping off on time on the morning of the 12th, LVII Panzer Corps made good, though not spectacular, progress.”                                                                                                     | 12 日準時出擊                                         |
| Q5   | hyperwar-ziemke/defeat-3.txt:329   | “Nevertheless, the next day Manstein decided to go ahead, and he set the time for the morning of 12 December”                                                                                                        | Defeat：12/12                                         |
| Q6   | hyperwar-ziemke/defeat-3.txt:342   | “Jumping off on time on the morning of 12 December--the German forces being probably about equal to those opposing them--LVII Panzer Corps made good, though not spectacular, progress.”                             | Defeat：同；雙方兵力約略相當                          |
| Q7   | hyperwar-ziemke/decision-23.txt:35 | “By 9 December, WINTERGEWITTER had dwindled to a two-division operation.”                                                                                                                                            | 12/9 縮為兩個師                                       |

**與候選說法不同的地方**：候選把第 6、第 23 裝甲師當成出擊時就在軍內；Ziemke 寫 12 月 1 日它們「正在路上」，12 月 9 日已縮為兩個師（Q7），沒有逐師寫 12 日出擊序列。Decision 與 Defeat 日期一致。
**建議寫進資料的內容**：日期 1942-12-12；地點：科捷利尼科沃（Kotelnikovo）；標題「『冬季風暴』解圍開始」；說明：第 4 裝甲軍團第 57 裝甲軍自科捷利尼科沃向東北推進，目標是解救被圍的第 6 軍團；等級 A。
**地點座標**

| 地點                        | 經度   | 緯度   | 來源                                                                                                                         |
| --------------------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| 科捷利尼科沃（Kotelnikovo） | 43.141 | 47.633 | OSM Nominatim（Котельниково，town，Котельниковский район，Волгоградская обл.）；Wikidata Q155426 為 43.133, 47.633，兩者相符 |

#### E3-11. 「小土星」開始（1942-12-16）

**候選說法**：1942-12-16 「小土星」開始：西南方面軍與沃羅涅日方面軍突破義大利第 8 軍團。

**來源說法**

- Decision：12 月 16 日蘇軍第 6 集團軍（卡里托諾夫）與近衛第 1 集團軍（庫茲涅佐夫）從諾瓦亞卡利特瓦以東突破頓河上義大利第 8 軍團防線；次日近衛第 3 集團軍加入〔Q1〕；20 日義大利第 Celere、Sforzesca 兩師崩潰、帶垮兩個羅馬尼亞師；四天內撕開 100 英里缺口〔Q2〕。
- Decision 先前寫計畫：「土星」行動 12 月 2 日由大本營批准；後來縮小成「小土星」〔Q3〕〔Q4〕。（計畫中近衛第 1、第 3 集團軍屬西南方面軍，沃羅涅日方面軍第 6 集團軍作側翼掩護〔Q5〕。）
- Defeat：同一天，「蘇軍第 6 集團軍突破義大利防線」〔Q6〕；但寫 Celere、Sforzesca 崩潰是「On the 10th」，與 Decision 的 20 日不同，應為印刷錯誤（OCR 或原書），列 C，建議採用 Decision 的 20 日〔Q7〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                             | 支持什麼                        |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:120 | “On 16 December, Sixth Army, under General Leytenant F. M. Kharitonov, and First Guards Army, under General Kuznetsov, broke into the Italian Eighth Army's line on the Don east of Novaya Kalitva.” | 12/16 突破義大利第 8 軍團       |
| Q2   | hyperwar-ziemke/decision-23.txt:121 | “and on the 20th, the Celere and Sforzesca Divisions on the Italian Eighth Army right flank collapsed”                                                                                               | 12/20 兩個義大利師崩潰          |
| Q3   | hyperwar-ziemke/decision-23.txt:106 | “SATURN became MALYY SATURN ("small SATURN").”                                                                                                                                                       | 計畫由「土星」縮成「小土星」    |
| Q4   | hyperwar-ziemke/decision-23.txt:92  | “On 2 December, Stalin and the Stavka approved the plan as Operation SATURN and set the readiness date as 10 December.”                                                                              | 12/2 批准「土星」               |
| Q5   | hyperwar-ziemke/decision-23.txt:92  | “Voronezh Front's Sixth Army would provide flank cover and strike toward Voroshilovgrad.”                                                                                                            | 沃羅涅日方面軍第 6 集團軍的任務 |
| Q6   | hyperwar-ziemke/defeat-4.txt:31     | “Soviet Sixth Army broke through the Italian line east of Novaya Kalitva, sweeping an Italian corps out of its path.”                                                                                | Defeat：12/16                   |
| Q7   | hyperwar-ziemke/defeat-4.txt:31     | “On the 10th the Celere and Sforzesca Divisions on the Italian Eighth Army right flank collapsed”                                                                                                    | Defeat：寫成 10th（疑誤）       |

**與候選說法不同的地方**：(1) Ziemke 在突破的那句沒有寫方面軍名稱，方面軍歸屬由上文計畫段（Q5）推得：第 6 集團軍屬沃羅涅日方面軍、近衛第 1 與第 3 集團軍屬西南方面軍；(2) 義大利兩師崩潰日期兩書不同（20 vs 10），列 C，採 20 日；(3) 「小土星」之名在 Decision 是 12 月 13 日夜的縮減決定（見來源有清單沒有），正式攻勢仍是 12 月 16 日。
**建議寫進資料的內容**：日期 1942-12-16；地點：諾瓦亞卡利特瓦（Novaya Kalitva）以東頓河一線；標題「『小土星』行動開始」；說明：蘇軍第 6、近衛第 1 集團軍突破頓河上義大利第 8 軍團防線，次日近衛第 3 集團軍加入；等級 A（崩潰日期 C）。
**地點座標**

| 地點                             | 經度   | 緯度   | 來源                                                                                                                |
| -------------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------- |
| 諾瓦亞卡利特瓦（Novaya Kalitva） | 40.014 | 50.077 | Wikidata Q4322131（Новая Калитва，Воронежская обл.，Россошанский район）；Nominatim 查詢被伺服器擋下，只有 Wikidata |
| 米列羅沃（Millerovo）            | 40.397 | 48.938 | Natural Earth（ne_10m_populated_places_simple.geojson，Millerovo）                                                  |

#### E3-12. 第 57 裝甲軍抵梅什科瓦河、曼斯坦要求突圍（1942-12-19）

**候選說法**：1942-12-19 第 57 裝甲軍到梅什科瓦河（距包圍圈約多少公里）；曼斯坦要求第 6 軍團突圍（「雷霆」Donnerschlag），希特勒不准放棄史達林格勒，保盧斯與參謀長施密特以燃料不足等理由未動。

**來源說法**

- 距離：12 月 19 日第 57 裝甲軍甩開膠著、衝到梅什科瓦河，「離包圍圈 35 英里」（約 56 公里，1 英里＝1.609 公里換算）〔Q1〕；Defeat 同〔Q2〕。
- 曼斯坦（19 日，註腳 15 註明 19.12.42）告訴希特勒：第 57 裝甲軍很可能無法與第 6 軍團接上，也無法開出永久通道；唯一辦法是令第 6 軍團突圍，北面與史達林格勒逐步收縮、朝第 57 裝甲軍南進〔Q3〕〔Q4〕；並通知保盧斯準備「雷霆」（DONNERSCHLAG），待命但不得在命令前行動〔Q5〕；Defeat 同〔Q6〕。
- 希特勒拒絕批准「雷霆」，第 6 軍團要原地待命至與第 57 裝甲軍確實接觸、能有序撤出；同時要空運足夠燃料讓第 6 軍團有 30 英里的機動力（他聽說只夠 18 英里）〔Q7〕〔Q8〕。
- 12 月 21 日：曼斯坦的參謀長舒爾茨與第 6 軍團參謀長施密特用新裝的高頻通訊談；施密特說軍團 24 日可以開始，但突圍後撐不久；若要守史達林格勒，空運補給與補充兵比較好〔Q9〕；他與保盧斯都視撤出為「在必要之前要避免的絕望之舉」〔Q10〕；Defeat 補充施密特回答 OKH 的問題時說軍團現有燃料只夠 12 英里〔Q11〕。
- Ziemke 的評斷：曼斯坦與保盧斯都「迴避」了「雷霆」的責任，因為兩人沒有希特勒批准都不能合法下令〔Q12〕；希特勒當天長談後「似乎已無法做決定」〔Q13〕。
- 12 月 23 日曼斯坦與保盧斯的電傳：保盧斯要求授權開始準備；曼斯坦答「今天不能給」；保盧斯估計需 6 天準備、30 萬加侖油與 500 噸口糧〔Q14〕〔Q15〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                    | 支持什麼                       |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Q1   | hyperwar-ziemke/decision-23.txt:61  | “On the 19th, LVII Panzer Corps shook itself loose and drove to the Mishkova, thirty-five miles from the pocket.”                                                                           | 12/19 抵梅什科瓦河、距 35 英里 |
| Q2   | hyperwar-ziemke/defeat-3.txt:356    | “On the 19th LVII Panzer Corps suddenly shook itself loose and pushed to the Mishkova, thirty-five miles from the pocket.”                                                                  | Defeat：同（35 英里）          |
| Q3   | hyperwar-ziemke/decision-23.txt:61  | “he believed the only answer was to order Sixth Army to break out, gradually pulling back its fronts on the north and in Stalingrad as it pushed toward LVII Panzer Corps on the south.”    | 曼斯坦主張突圍                 |
| Q4   | hyperwar-ziemke/decision-23.txt:382 | “O.B. der H. Gr. Don, Ia Nr. 0368/42, an Chef des Generalstabes des Heeres zur sofortigen Vorlage beim Fuehrer, 19.12.42”                                                                   | 註腳 15：曼斯坦電報 19.12.42   |
| Q5   | hyperwar-ziemke/decision-23.txt:63  | “To Paulus, Manstein sent notice to get ready for Operation DONNERSCHLAG ("thunderbolt"), which would be the breakout.”                                                                     | 通知保盧斯準備「雷霆」         |
| Q6   | hyperwar-ziemke/defeat-3.txt:356    | “He believed the only answer was to order the army to break out, gradually pulling back its fronts on the north and in Stalingrad as it moved toward LVII Panzer Corps.”                    | Defeat：曼斯坦主張突圍         |
| Q7   | hyperwar-ziemke/decision-23.txt:65  | “Hitler, encouraged by LVII Panzer Corps' getting to the Mishkova, refused to approve DONNERSCHLAG.”                                                                                        | 希特勒不准                     |
| Q8   | hyperwar-ziemke/decision-23.txt:69  | “that the army had only enough fuel to go eighteen miles.”                                                                                                                                  | 希特勒聽說只夠 18 英里         |
| Q9   | hyperwar-ziemke/decision-23.txt:71  | “Schmidt replied that the army could start on 24 December, but he did not believe it could continue to hold the pocket for any length of time thereafter if the first losses were heavy.”   | 12/21 施密特                   |
| Q10  | hyperwar-ziemke/decision-23.txt:71  | “they regarded evacuation, under any circumstances, as an act of desperation to be avoided until it became absolutely necessary.”                                                           | 施密特與保盧斯的看法           |
| Q11  | hyperwar-ziemke/defeat-3.txt:361    | “declared that the army's fuel on hand was only enough for twelve miles”                                                                                                                    | Defeat：燃料只夠 12 英里       |
| Q12  | hyperwar-ziemke/decision-23.txt:75  | “both Manstein and Paulus had sidestepped the responsibility for DONNERSCHLAG, which neither could legally order without Hitler's approval.”                                                | 兩人都沒有合法權限             |
| Q13  | hyperwar-ziemke/decision-23.txt:75  | “"the Fuehrer seemed no longer capable of making a decision."”                                                                                                                              | 12/21 希特勒                   |
| Q14  | hyperwar-ziemke/decision-23.txt:158 | “Paulus replied that the breakout had become more difficult because the Russians had strengthened their line, but if an attempt were to be made, it was better done right away than later.” | 12/23 保盧斯                   |
| Q15  | hyperwar-ziemke/decision-23.txt:164 | “He added that he thought the army would need at least six days to get ready and 300,000 more gallons of motor fuel plus 500 tons of rations before it could attempt to break out.”         | 12/23 保盧斯的條件             |

**與候選說法不同的地方**：(1) 「雷霆」要求的日期是 19 日（註腳 15 與 Defeat 皆 19th）；(2) 施密特與保盧斯「以燃料不足為由未動」：Ziemke 寫的是——希特勒不准、曼斯坦自己也無權下令、12 月 21 日施密特說可以 24 日開始但要附帶補給條件、23 日保盧斯要求 6 天準備與油料口糧、26 日說沒有補給走廊就無法突圍（見主張表），不是單純燃料；(3) 燃料有兩個數字，是不同的人在不同的日子說的：希特勒 19 日聽說只夠 18 英里（Q8；Defeat 第 359 行也這樣寫），施密特 21 日說 12 英里（Q11，只有 Defeat），不要混成同一個數字（原先寫「兩書不同」，2026-12-06 主持人重讀後更正）；(4) 35 英里＝約 56 公里（兩書一致）。
**建議寫進資料的內容**：日期 1942-12-19；地點：梅什科瓦河（Mishkova）；標題「第 57 裝甲軍抵梅什科瓦河，曼斯坦請求突圍」；說明：第 57 裝甲軍衝到梅什科瓦河，距包圍圈 35 英里（約 56 公里）；曼斯坦當天要求第 6 軍團突圍（雷霆），希特勒拒絕；等級 A；尚未確認：施密特不動的具體理由是補給條件與權限，不是單一的「燃料不足」。
**地點座標**

| 地點                   | 經度   | 緯度   | 來源                                                                                                                                                                                                               |
| ---------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 梅什科瓦河（Myshkova） | 43.840 | 48.131 | OSM Nominatim（река Мышкова 的一段，Октябрьский район）；河有多段（43.271,48.348／43.594,48.201／43.840,48.131），取最靠東北、離包圍圈最近的一段；與 Ziemke 的 35 英里（約 56 公里）同量級，但只是近似，需人工複查 |

#### E3-13. 蘇軍衝到塔欽斯卡亞、解圍實際結束（1942-12-23/24）

**候選說法**：1942-12-23/24 蘇軍坦克軍衝到塔欽斯卡亞機場；曼斯坦抽走第 6 裝甲師去救頓河中游，解圍作戰實際結束。

**來源說法**

- Decision：12 月 24 日近衛第 1 集團軍前鋒打到塔欽斯卡亞，近衛第 3 集團軍到莫羅佐夫斯克炮程內〔Q1〕；Defeat 寫成「瓦圖京把前鋒推到塔欽斯卡亞」〔Q2〕。
- 蘇軍「坦克軍」番號與「機場被佔」：兩書**都沒寫**；只有曼斯坦要「奪回」塔欽斯卡亞的空運基地（暗示已被佔）〔Q3〕。
- 曼斯坦抽走的是第 11 裝甲師（取自第 4 裝甲軍團），**不是第 6 裝甲師**〔Q3〕；希特勒 24 日一早僅授權轉移第 57 裝甲軍的「部分單位」去保護莫羅佐夫斯克與塔欽斯卡亞兩個空運基地〔Q4〕。第 6 裝甲師調離：這四段範圍內查不到。
- 前一日（23 日）曼斯坦向希特勒說需要至少一個、也許兩個師離開第 57 裝甲軍去守左翼，等於放棄短期解圍〔Q5〕；Ziemke 明寫「解圍已失敗」（23 日下午的電傳段開頭）〔Q6〕；12 月 21 日已寫「冬季風暴」實際失敗〔Q7〕；29 日科捷利尼科沃失守，蘇軍「抹掉冬季風暴的最後痕跡」〔Q8〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                                                                                   | 支持什麼                 |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Q1   | hyperwar-ziemke/decision-23.txt:173 | “On 24 December, First Guards Army pushed a spearhead through to Tatsinskaya, and Third Guards Army came within artillery range of Morozovsk.”                                                             | 12/24 前鋒到塔欽斯卡亞   |
| Q2   | hyperwar-ziemke/defeat-4.txt:74     | “On 24 December Vatutin pushed a spearhead through to Tatsinskaya and came within artillery range of Morozovsk.”                                                                                           | Defeat：同               |
| Q3   | hyperwar-ziemke/decision-23.txt:174 | “To hold the air-supply base for Sixth Army at Morozovsk and recapture the one at Tatsinskaya, Manstein had to take the 11th Panzer Division from Fourth Panzer Army.”                                     | 抽走第 11 裝甲師         |
| Q4   | hyperwar-ziemke/decision-23.txt:140 | “He authorized Manstein to transfer "elements" of LVII Panzer Corps to the army group left flank to protect the air bases at Morozovsk and Tatsinskaya, which were essential for Sixth Army's air supply.” | 希特勒 24 日一早授權     |
| Q5   | hyperwar-ziemke/decision-23.txt:138 | “On the 23d, Manstein told Hitler that he would have to take at least one division, perhaps two, away for LVII Panzer Corps to cover Army Group Don's left flank.”                                         | 12/23 曼斯坦的請求       |
| Q6   | hyperwar-ziemke/decision-23.txt:158 | “The relief attempt had failed.”                                                                                                                                                                           | 解圍失敗（12/23 段開頭） |
| Q7   | hyperwar-ziemke/decision-23.txt:75  | “In effect WINTERGEWITTER had failed”                                                                                                                                                                      | 12/21 已實質失敗         |
| Q8   | hyperwar-ziemke/decision-23.txt:208 | “and Second Guards and Fifty-first Armies on taking Kotelnikovo, which they did on the morning of 29 December, had wiped out the last of WINTERGEWITTER.”                                                  | 12/29 最後痕跡           |

**與候選說法不同的地方**：(1) 日期：Ziemke 明寫 24 日，沒有 23 日；(2) 「坦克軍」與「機場」查不到，只能寫「前鋒打到塔欽斯卡亞」；(3) 被抽走的是第 11 裝甲師，不是第 6 裝甲師；(4) 「解圍作戰實際結束」Ziemke 的說法是 21 日（Q7）「實質失敗」、23 日「失敗」、29 日科捷利尼科沃失守為「最後痕跡」，沒有單一結束日。
**建議寫進資料的內容**：日期 1942-12-24；地點：塔欽斯卡亞（Tatsinskaya）；標題「蘇軍前鋒打到塔欽斯卡亞」；說明：近衛第 1 集團軍前鋒打到塔欽斯卡亞、近衛第 3 集團軍進入莫羅佐夫斯克炮程，威脅第 6 軍團的主要空運基地；曼斯坦被迫調走第 11 裝甲師與第 57 裝甲軍部分單位，解圍行動無法繼續；等級 A。尚未確認：蘇軍坦克軍番號、機場是否被佔。
**地點座標**

| 地點                      | 經度   | 緯度   | 來源                                                                                        |
| ------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------- |
| 塔欽斯卡亞（Tatsinskaya） | 41.281 | 48.194 | OSM Nominatim（Тацинская，town，Ростовская обл.）；機場 Wikidata Q7688259 為 41.278, 48.167 |
| 莫羅佐夫斯克（Morozovsk） | 41.833 | 48.350 | Wikidata Q159222（Морозовск，Ростовская обл.）；機場未另查座標，以城鎮為近似                |

#### E3-14. 近衛第 2 集團軍反擊、收復科捷利尼科沃（1942-12-24；12-29）

**候選說法**：1942-12-24 蘇軍近衛第 2 集團軍與第 51 集團軍反擊，把第 57 裝甲軍推回阿克賽河以南；12 月 29 日收復科捷利尼科沃。

**來源說法**

- 12 月 24 日：近衛第 2 集團軍（馬利諾夫斯基）把第 57 裝甲軍逼回阿克賽河〔Q1〕；Defeat 同，並註明近衛第 2 集團軍是史達林格勒方面軍趕到梅什科瓦河的〔Q2〕。
- 12 月 25 日曼斯坦的報告：第 51 與近衛第 2 集團軍幾天內將試圖在阿克賽河上包圍第 4 裝甲軍團；羅馬尼亞第 6、第 7 軍已不可靠；第 57 裝甲軍兩個師湊不出 19 輛坦克〔Q3〕〔Q4〕。
- 12 月 27 日羅馬尼亞第 7 軍崩潰〔Q5〕；12 月 28 日午後霍特讓第 57 裝甲軍經科捷利尼科沃撤到薩爾河〔Q6〕；Defeat 寫「from Kotelnikovo」，兩書差一個介詞〔Q7〕。
- 12 月 29 日上午蘇軍近衛第 2 與第 51 集團軍佔領科捷利尼科沃〔Q8〕。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                             | 支持什麼                  |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:173 | “That same day, Second Guards Army, General Malinovskiy commanding, forced LVII Panzer Corps back to the Aksay River.”                               | 12/24 退到阿克賽河        |
| Q2   | hyperwar-ziemke/defeat-4.txt:74     | “That same day Second Guards Army, rushed to the Mishkova by Stalingrad Front, threw LVII Panzer Corps back to the Aksay River.”                     | Defeat：同                |
| Q3   | hyperwar-ziemke/decision-23.txt:180 | “In a few days, he said, Fifty-first and Second Guards Armies would attempt to encircle Fourth Panzer Army on the Aksay River.”                      | 12/25 曼斯坦的預測        |
| Q4   | hyperwar-ziemke/decision-23.txt:180 | “the two divisions of LVII Panzer Corps could muster no more than nineteen tanks between them.”                                                      | 第 57 裝甲軍只剩 19 輛    |
| Q5   | hyperwar-ziemke/decision-23.txt:182 | “The next day, Rumanian VII Corps, on LVII Panzer Corps' east flank, collapsed and fell into a disorganized retreat.”                                | 12/27 羅馬尼亞第 7 軍崩潰 |
| Q6   | hyperwar-ziemke/decision-23.txt:193 | “On the afternoon of 28 December, Hoth had to rescue LVII Panzer Corps by allowing it to withdraw past Kotelnikovo to the Sal River.”                | 12/28 撤到薩爾河          |
| Q7   | hyperwar-ziemke/defeat-4.txt:92     | “On the afternoon of 28 December Fourth Panzer Army had to rescue LVII Panzer Corps by permitting it to withdraw from Kotelnikovo to the Sal River.” | Defeat：同                |
| Q8   | hyperwar-ziemke/decision-23.txt:208 | “Second Guards and Fifty-first Armies on taking Kotelnikovo, which they did on the morning of 29 December”                                           | 12/29 收復科捷利尼科沃    |

**與候選說法不同的地方**：(1) 「阿克賽河以南」：Ziemke 只寫「退到阿克賽河」，沒寫方位；(2) 24 日的反擊主體只寫近衛第 2 集團軍，第 51 集團軍是 25 日、29 日才出現；(3) Decision 說撤退是「經過科捷利尼科沃」，Defeat 說「從科捷利尼科沃」，列 C（不影響 12-29 收復）。
**建議寫進資料的內容**：日期 1942-12-24（反擊）與 1942-12-29（收復）；地點：阿克賽河、科捷利尼科沃；標題「蘇軍反擊並收復科捷利尼科沃」；說明：24 日近衛第 2 集團軍把第 57 裝甲軍逼回阿克賽河，29 日上午近衛第 2 與第 51 集團軍佔領科捷利尼科沃，「冬季風暴」的最後痕跡被抹去；等級 A。
**地點座標**

| 地點                                          | 經度   | 緯度   | 來源                                                                                                                                                                                             |
| --------------------------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 科捷利尼科沃（Kotelnikovo）                   | 43.141 | 47.633 | OSM Nominatim（Котельниково，town，Котельниковский район，Волгоградская обл.）；Wikidata Q155426 為 43.133, 47.633，兩者相符                                                                     |
| 阿克賽河（Aksay，頓河支流 Аксай Есауловский） | 43.460 | 47.978 | OSM Nominatim（Заливский，village，Октябрьский район）；Decision 寫第 57 裝甲軍 12-13 在阿克賽河的 Zalivskiy 奪橋；河的 Wikidata 兩段（Q2603687 43.167,48.029；Q32200430 43.942,47.937）涵蓋此點 |

#### E3-15. 12 月的空運實績（1942-12）

**候選說法**：1942-12 月 空運實績：每日平均運到多少噸（各來源的數字）、主要機場皮托姆尼克、塔欽斯卡亞與莫羅佐夫斯克。

**來源說法**

- 12 月 1 日至 23 日空運平均每日 90 噸；只有 12 月 7 日一天達到 300 噸〔Q1〕〔Q2〕。
- 第 6 軍團自己在 12 月 10 日前後的報告：平均每日只運到 70 噸〔Q3〕〔Q4〕。
- 11 月底的實況：29 日起飛 38 架 Ju-52 與 21 架 He-111，其中 12 架 Ju-52 與 13 架 He-111 降落在包圍圈內〔Q5〕。
- 承諾與需求：戈林 11 月 24 日承諾每天 600 噸〔Q6〕；12 月 23 日保盧斯需要每日 550 噸、里希特霍芬認為最多送 200 噸〔Q7〕；12 月 31 日希特勒令戈林至少提高到 300 噸〔Q8〕。
- 機場：第 6 軍團的空運基地在包圍圈外是塔欽斯卡亞與莫羅佐夫斯克（Ziemke 稱為「air bases」，天氣晴時包圍圈內大霧）〔Q9〕；包圍圈內的皮托姆尼克是「兩個機場中比較好的」，古姆拉克也是機場〔Q10〕；皮托姆尼克失守時間在 1 月，Decision 16 日、Defeat 12 日，列 C〔Q10〕〔Q11〕。這四段範圍內沒有 12 月皮托姆尼克的具體運量。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                             | 支持什麼                                                           |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Q1   | hyperwar-ziemke/decision-23.txt:256 | “supplies airlifted in had averaged 90 tons a day and on only one day, 7 December, did they reach the army's daily minimum requirement of 300 tons.” | Decision：12/1–23 平均 90 噸（上一行寫 Between 1 and 23 December） |
| Q2   | hyperwar-ziemke/defeat-4.txt:138    | “Between 1 and 23 December the amounts airlifted into the pocket had averaged 90 tons a day.”                                                        | Defeat：同                                                         |
| Q3   | hyperwar-ziemke/decision-23.txt:35  | “Sixth Army reported that an average of only seventy tons of supplies a day were being flown in”                                                     | 第 6 軍團自報 70 噸（12/10 前後）                                  |
| Q4   | hyperwar-ziemke/defeat-3.txt:330    | “Sixth Army reported that an average of only 70 tons of supplies per day had been flown in”                                                          | Defeat：同                                                         |
| Q5   | hyperwar-ziemke/decision-23.txt:23  | “On 29 November, 38 JU-52s (maximum load 1 ton per plane) and 21 HE-111s (maximum load 1,000 pounds per plane) took off.”                            | 11/29 起飛數                                                       |
| Q6   | hyperwar-ziemke/decision-22.txt:230 | “the air force would be able to fly 600 tons of supplies per day into the pocket”                                                                    | 戈林 600 噸承諾                                                    |
| Q7   | hyperwar-ziemke/decision-23.txt:138 | “Paulus needed 550 tons a day, but Richthofen believed 200 tons were the most that could be delivered.”                                              | 12/23 需求與供給能力                                               |
| Q8   | hyperwar-ziemke/decision-23.txt:199 | “Hitler, he said, had ordered Reichsmarschall Goering, commander in chief, air force, to raise the air supply to at least 300 tons a day.”           | 12/31 提高到 300 噸                                                |
| Q9   | hyperwar-ziemke/decision-23.txt:156 | “Consequently, when the skies over the air bases at Tatsinskaya and Morozovsk were clear, the Stalingrad pocket was sometimes buried in fog.”        | 塔欽斯卡亞與莫羅佐夫斯克空運基地                                   |
| Q10  | hyperwar-ziemke/decision-23.txt:278 | “Early on the 16th, Sixth Army lost Pitomnik, the better of its two airfields in the pocket.”                                                        | 皮托姆尼克（Decision：16 日）                                      |
| Q11  | hyperwar-ziemke/defeat-4.txt:152    | “On 12 January the army lost Pitomnik, the better of its two airstrips.”                                                                             | 皮托姆尼克（Defeat：12 日）                                        |
| Q12  | hyperwar-ziemke/defeat-4.txt:138    | “on only one day, 7 December, had the air supply reached 300 tons, the daily tonnage promised and about half the army's daily requirement.”          | Defeat：300 噸是「承諾的日噸數、約為需求的一半」                   |

**與候選說法不同的地方**：(1) 「300 噸」的意義兩書不同：Decision 說那是「軍團每日最低需求」（Q1），Defeat 說那是「承諾的日噸數、約為軍團每日需求的一半」（Q12），列 C；(2) 70 噸與 90 噸是不同時點、不同口徑（前者是 12/10 前第 6 軍團自報平均，後者是 12/1–23 事後平均）；(3) 皮托姆尼克 12 月的使用沒有直接記載，僅在 1 月失守時提到。
**建議寫進資料的內容**：日期 1942-12（整月，以 12-01 至 12-23 為準）；標題「12 月的空運：平均每日約 90 噸」；說明：戈林承諾每天 600 噸，實際 12 月 1–23 日平均 90 噸，僅 12 月 7 日達 300 噸；空運基地在塔欽斯卡亞與莫羅佐夫斯克；等級 A（300 噸意義 C）。
**地點座標**

| 地點                          | 經度   | 緯度   | 來源                                                                                                              |
| ----------------------------- | ------ | ------ | ----------------------------------------------------------------------------------------------------------------- |
| 皮托姆尼克（Pitomnik）        | 44.250 | 48.742 | Wikidata Q873482（Pitomnik Airfield，皮托姆尼克機場）；OSM 的同名「Питомник」（市區工業區）與卡拉奇區同名處不採用 |
| 塔欽斯卡亞機場（Tatsinskaya） | 41.278 | 48.167 | Wikidata Q7688259（Tatsinskaya Airfield，塔欽斯卡亞機場）                                                         |
| 莫羅佐夫斯克（Morozovsk）     | 41.833 | 48.350 | Wikidata Q159222（Морозовск，Ростовская обл.）；機場未另查座標，以城鎮為近似                                      |
| 古姆拉克（Gumrak）            | 44.378 | 48.779 | Wikidata Q4152111（古姆拉克車站，Гумрак railway station）；機場舊址未另查到座標，以車站為近似                     |

#### E3-16. 《作戰命令第 2 號》：A 集團軍群自高加索後撤（1942-12-28）

**候選說法**：1942-12-28 希特勒同意 A 集團軍群從高加索後撤（與本章的關係：頓河集團軍群要守住羅斯托夫）。

**來源說法**

- Decision：27 日曼斯坦抗議（第 4 裝甲軍團面對 43 個單位，A 集團軍群對面只有同數量，要求自 A 調兵到頓河）〔Q1〕；希特勒以《作戰命令第 2 號》回應：A 集團軍群沿黑海岸與高加索的戰線要「左翼」逐步後撤到薩爾斯克，第 4 裝甲軍團必要時可退到齊姆良斯基—薩爾斯克一線，曼斯坦在他自己決定的時間接管〔Q2〕。
- 日期：註腳 50（Decision）與註腳 21（Defeat，OCR 把「12」印成「72」）標明《作戰命令第 2 號》日期 28.12.42〔Q3〕〔Q4〕。
- Defeat：同一命令，寫「右翼」逐步後撤到薩爾斯克〔Q5〕；Defeat 與 Decision 在「左翼／右翼」不同，列 C（Decision 後文又稱「向後彎左翼」〔Q6〕）。
- 與本章關係：A 集團軍群與第 4 裝甲軍團都靠經過羅斯托夫的鐵路〔Q7〕；12 月 28 日曼斯坦同日向希特勒報告第 4 裝甲軍團守不住寬正面〔Q8〕。Ziemke 的措辭是希特勒「以命令回應」並自稱「逐步」後撤，不是寫「同意」。

**引文**

| 代號 | 檔案:行號                           | 逐字引文                                                                                                                                              | 支持什麼                                               |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Q1   | hyperwar-ziemke/decision-23.txt:185 | “Manstein protested that Fourth Panzer Army's two panzer divisions and the 16th Motorized Infantry Division faced a total of forty-three enemy units” | 12/27 曼斯坦抗議                                       |
| Q2   | hyperwar-ziemke/decision-23.txt:191 | “Army Group A, holding its line on the Black Sea coast and in the Caucasus, was to swing its left flank back by stages to Salsk”                      | 《作戰命令第 2 號》內容                                |
| Q3   | hyperwar-ziemke/decision-23.txt:452 | “OKH, GenStdH, Op. Abt. Nr. 421042/42, Operationsbefehl Nr. 2, 28.12.42, H. Gr. Don 39694/6 file”                                                     | 註腳 50：日期 28.12.42                                 |
| Q4   | hyperwar-ziemke/defeat-4.txt:276    | “OKH, GenStdH, Op. Abt. Nr. 421042/42, Operationsbefehl Nr. 2, 28.72.42, H. Gr. Don 39694/6 file.”                                                    | Defeat 註腳 21（"28.72.42" 為原檔錯字，應為 28.12.42） |
| Q5   | hyperwar-ziemke/defeat-4.txt:89     | “Army Group A, holding its line on the Black Sea coast and in the Caucasus, would swing its right flank back by stages to Salsk”                      | Defeat：右翼                                           |
| Q6   | hyperwar-ziemke/decision-23.txt:214 | “The decision to bend back the left flank of Army Group A was a significant step”                                                                     | Decision：左翼                                         |
| Q7   | hyperwar-ziemke/decision-23.txt:85  | “Both Army Group A and Fourth Panzer Army were tied to the railroad through Rostov”                                                                   | 與羅斯托夫的關係                                       |
| Q8   | hyperwar-ziemke/decision-23.txt:195 | “On the 28th, Manstein had told Hitler that Fourth Panzer Army was no longer capable of holding a broad front south of the Don”                       | 12/28 曼斯坦報告                                       |

**與候選說法不同的地方**：(1) 日期來自註腳（命令日 28.12.42），正文沒有逐日寫；(2) 候選說「同意後撤」：來源是希特勒下達的命令，內容是有條件、分段的後撤；(3) 左翼／右翼兩書不同（C）。
**建議寫進資料的內容**：日期 1942-12-28；標題「《作戰命令第 2 號》：A 集團軍群開始後撤」；說明：希特勒下令 A 集團軍群自高加索逐步後撤到薩爾斯克，曼斯坦日後接管，頓河集團軍群要為 A 集團軍群守住羅斯托夫通路；等級 A（左右翼細節 C）。
**地點座標**

| 地點                                                  | 經度   | 緯度   | 來源                                                                |
| ----------------------------------------------------- | ------ | ------ | ------------------------------------------------------------------- |
| 薩爾斯克（Salsk）                                     | 41.542 | 46.478 | Natural Earth（Salsk）；緯度 46.478 低於地圖下緣 47.0，在地圖範圍外 |
| 羅斯托夫（Rostov-on-Don）：在這四段只當方向，不查座標 | —      | —      | —                                                                   |

#### 來源有、清單沒有

| 日期        | 事情                                                                   | 檔案:行號                           | 逐字引文                                                                                                                                                                     |
| ----------- | ---------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11-19（夜） | 魏克斯下令停止史達林格勒市區所有攻勢，抽三個裝甲師與一個步兵師出城     | hyperwar-ziemke/decision-22.txt:157 | “The development of the situation at Rumanian Third Army compels radical measures to secure forces to protect the deep flank of Sixth Army.”                                 |
| 11-20       | 希特勒下令成立頓河集團軍群（見 E3-08）                                 | hyperwar-ziemke/decision-22.txt:191 | “On 20 November, Hitler created a new army group, Army Group Don, which would be composed of Sixth Army, Rumanian Third Army, Fourth Panzer Army, and Rumanian Fourth Army,” |
| 11-23（夜） | 史達林令華西列夫斯基擬定西南方面軍與沃羅涅日方面軍攻勢（「土星」前身） | hyperwar-ziemke/decision-23.txt:89  | “on the night of 23 November, Stalin instructed General Vasilevskiy, chief of the General Staff, to work up a plan for an offensive by Southwest Front”                      |
| 11-25       | 西方面軍與加里寧方面軍開始「火星」行動                                 | hyperwar-ziemke/decision-23.txt:109 | “West Front and Kalinin Front began MARS on the morning of 25 November.”                                                                                                     |
| 12-02       | 史達林與大本營批准「土星」，預備日 12-10                               | hyperwar-ziemke/decision-23.txt:92  | “On 2 December, Stalin and the Stavka approved the plan as Operation SATURN and set the readiness date as 10 December.”                                                      |
| 12-04       | 史達林與華西列夫斯基決定圍殲第 6 軍團，行動代號「指環」（KOLTSO）      | hyperwar-ziemke/decision-23.txt:98  | “the code name KOLTSO ("ring").”                                                                                                                                             |
| 12-02 起    | 頓河與史達林格勒方面軍連續一週猛攻包圍圈                               | hyperwar-ziemke/decision-23.txt:32  | “after 2 December, Don and Stalingrad Fronts hit the pocket hard for a week and tied the three divisions down in defensive fighting.”                                        |
| 12-12       | 希特勒對蔡茨勒：「無論如何不能放棄史達林格勒」                         | hyperwar-ziemke/decision-23.txt:47  | “"I have reached one conclusion, Zeitzler. We cannot, under any circumstances, give that [pointing to Stalingrad] up.”                                                       |
| 12-12       | 近衛第 2 集團軍轉給史達林格勒方面軍，「指環」暫停                      | hyperwar-ziemke/decision-23.txt:102 | “In any event, the loss of Second Guards Army put KOLTSO in abeyance.”                                                                                                       |
| 12-13（夜） | 大本營決定縮小「土星」（Vasilevskiy 的說法）                           | hyperwar-ziemke/decision-23.txt:104 | “the Stavka made "the very important decision" to reduce SATURN.”                                                                                                            |
| 12-23       | 曼斯坦與保盧斯電傳（見 E3-12）                                         | hyperwar-ziemke/decision-23.txt:160 | “Manstein replied, "That authority I cannot give today. I am hoping for a decision tomorrow.”                                                                                |
| 12-24       | 曼斯坦的名言：「請想想如果我們指揮的是對面……」                         | hyperwar-ziemke/decision-23.txt:169 | “Manstein concluded, "I ask that it be considered how the battle would develop if we commanded on the other side."”                                                          |
| 12-31       | 曼斯坦告訴保盧斯：集團軍群首要目標是解救第 6 軍團，但軍團必須再撐一陣  | hyperwar-ziemke/decision-23.txt:199 | “On New Year's Eve, Manstein told Paulus that Army Group Don's primary objective was to liberate Sixth Army”                                                                 |

#### 部隊位置線索

| 日期（事情發生日）      | 部隊                                               | 地點                                          | 做什麼                                                                        | 檔案:行號                           | 逐字引文                                                                                                                                                               |
| ----------------------- | -------------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11-21                   | 德軍第 6 軍團司令部                                | 戈盧賓斯基→下奇爾斯卡亞                       | 前進指揮所撤出，命令到達時在冬季司令部                                        | hyperwar-ziemke/decision-22.txt:199 | “Hitler's order reached Paulus at Nizhne Chirskaya behind the Chir River and outside the developing encirclement”                                                      |
| 11-22                   | 德軍第 6 軍團司令部（保盧斯）                      | 古姆拉克機場                                  | 保盧斯飛入包圍圈                                                              | hyperwar-ziemke/decision-22.txt:207 | “That morning, Paulus flew into the pocket.”                                                                                                                           |
| 11-20                   | 德軍第 4 裝甲軍團                                  | 史達林格勒南方                                | 20 日當天被切成兩半，第 4 軍與第 29 摩托化師被困在包圍圈內                    | hyperwar-ziemke/decision-22.txt:172 | “Fourth Panzer Army was split in two by the end of the day.”                                                                                                           |
| 11-20                   | 德軍第 16 摩托化步兵師（第 4 裝甲軍團）            | 哈爾胡塔（Khalkuta）→雅什庫利（Jashkul）      | 被切斷、向西突出                                                              | hyperwar-ziemke/decision-22.txt:172 | “was cut off at Khalkuta on the 20th and had to fight its way west to Jashkul”                                                                                         |
| 11-24                   | 德軍第 4 裝甲軍團（霍特）                          | 科捷利尼科沃以北                              | 以羅馬尼亞部隊與後勤人員試圖擋住蘇軍                                          | hyperwar-ziemke/defeat-3.txt:304    | “Hoth attempted to stop the Russians north of Kotelnikovo”                                                                                                             |
| 11 月下旬（原文未寫日） | 德軍第 4 裝甲軍團殘部與羅馬尼亞第 6、第 7 軍       | —                                             | 改稱霍特集團軍（Armeegruppe Hoth），羅馬尼亞第 4 軍團司令部接管兩個羅馬尼亞軍 | hyperwar-ziemke/decision-23.txt:11  | “the remnants of Fourth Panzer Army and Rumanian VI and VII Corps were redesignated Armeegruppe Hoth.”                                                                 |
| 12-12                   | 德軍第 57 裝甲軍                                   | 科捷利尼科沃附近→東北                         | 「冬季風暴」出擊                                                              | hyperwar-ziemke/decision-23.txt:41  | “Jumping off on time on the morning of the 12th, LVII Panzer Corps made good, though not spectacular, progress.”                                                       |
| 12-13                   | 德軍第 57 裝甲軍                                   | 阿克賽河、扎利夫斯基（Zalivskiy）             | 到阿克賽河並奪橋                                                              | hyperwar-ziemke/decision-23.txt:49  | “On the second day, LVII Panzer Corps reached the Aksay River and captured a bridge at Zalivskiy”                                                                      |
| 12-17、18               | 德軍第 57 裝甲軍（三個師）                         | 庫姆斯基（Kumskiy，阿克賽河與梅什科瓦河中途） | 陷入戰鬥                                                                      | hyperwar-ziemke/decision-23.txt:59  | “LVII Panzer Corps, increased to three divisions by 17th Panzer Division, became tied down in fighting around Kumskiy, halfway between the Askay and Mishkova rivers.” |
| 12-19                   | 德軍第 57 裝甲軍                                   | 梅什科瓦河（距包圍圈 35 英里）                | 衝到河邊                                                                      | hyperwar-ziemke/decision-23.txt:61  | “On the 19th, LVII Panzer Corps shook itself loose and drove to the Mishkova, thirty-five miles from the pocket.”                                                      |
| 12-24                   | 德軍第 57 裝甲軍                                   | 阿克賽河                                      | 被近衛第 2 集團軍逼退                                                         | hyperwar-ziemke/decision-23.txt:173 | “That same day, Second Guards Army, General Malinovskiy commanding, forced LVII Panzer Corps back to the Aksay River.”                                                 |
| 12-28                   | 德軍第 57 裝甲軍                                   | 科捷利尼科沃→薩爾河                           | 撤退                                                                          | hyperwar-ziemke/decision-23.txt:193 | “On the afternoon of 28 December, Hoth had to rescue LVII Panzer Corps by allowing it to withdraw past Kotelnikovo to the Sal River.”                                  |
| 11-20                   | 德軍第 48 裝甲軍                                   | 奇爾河西岸                                    | 勉強脫逃到西岸                                                                | hyperwar-ziemke/decision-22.txt:169 | “barely managed to escape to the west bank of the Chir River”                                                                                                          |
| 12-01                   | 德軍第 48 裝甲軍                                   | 奇爾河下游橋頭堡                              | 軍部接管三個新到的師，原有兩個師留在奇爾河前線                                | hyperwar-ziemke/decision-23.txt:26  | “Headquarters, XXXXVIII Panzer Corps, left its two original divisions, 22d Panzer Division and 1st Rumanian Armored Division, in the front on the Chir”                |
| 12-03                   | 德軍第 48 裝甲軍                                   | 奇爾河羅馬尼亞第 3 軍團戰區                   | 三個師被迫投入防禦                                                            | hyperwar-ziemke/decision-23.txt:33  | “forcing Manstein to commit the three divisions for XXXXVIII Panzer Corps there”                                                                                       |
| 12-24                   | 霍利特集團軍級支隊                                 | 北面防線（奇爾河一帶）                        | 由第 17 軍參謀部組成，接管整個北面防線                                        | hyperwar-ziemke/decision-23.txt:178 | “Headquarters, Armeeabteilung Hollidt, under General der Infanterie Karl Hollidt, the XVII Corps commander, and gave it command of the whole north front.”             |
| 11-19                   | 羅馬尼亞第 3 軍團                                  | 頓河北岸（謝拉菲莫維奇、克列茨卡亞一帶）      | 被第 5 坦克與第 21 集團軍擊潰                                                 | hyperwar-ziemke/decision-22.txt:155 | “Rumanian Third Army had practically collapsed under the first assault”                                                                                                |
| 12-24                   | 羅馬尼亞第 3 軍團司令部                            | 頓河（Donets）後方                            | 被送到頓涅茨河後整編殘兵                                                      | hyperwar-ziemke/decision-23.txt:178 | “Manstein sent the Headquarters, Rumanian Third Army, behind the Donets to collect Rumanian stragglers”                                                                |
| 11-20                   | 羅馬尼亞第 6 軍（第 4 裝甲軍團戰區）               | 別克托夫卡以南湖區                            | 被第 57、第 51 集團軍突破                                                     | hyperwar-ziemke/decision-22.txt:159 | “broke through the Rumanian VI Corps front along the lake chain south of Beketovka”                                                                                    |
| 12-27                   | 羅馬尼亞第 7 軍                                    | 第 57 裝甲軍東翼                              | 崩潰、撤退                                                                    | hyperwar-ziemke/decision-23.txt:182 | “The next day, Rumanian VII Corps, on LVII Panzer Corps' east flank, collapsed and fell into a disorganized retreat.”                                                  |
| 12-16                   | 義大利第 8 軍團                                    | 頓河、諾瓦亞卡利特瓦以東                      | 防線被突破                                                                    | hyperwar-ziemke/decision-23.txt:120 | “broke into the Italian Eighth Army's line on the Don east of Novaya Kalitva.”                                                                                         |
| 12-20                   | 義大利第 8 軍團右翼的 Celere、Sforzesca 兩師       | 頓河                                          | 崩潰，帶垮兩個羅馬尼亞師                                                      | hyperwar-ziemke/decision-23.txt:121 | “the Celere and Sforzesca Divisions on the Italian Eighth Army right flank collapsed, carrying with them two Rumanian divisions”                                       |
| 11-19                   | 蘇軍第 5 坦克集團軍                                | 謝拉菲莫維奇橋頭堡                            | 進攻                                                                          | hyperwar-ziemke/decision-22.txt:136 | “Fifth Tank Army's artillery, in the Serafimovich bridgehead on the Don 110 miles northwest of Stalingrad”                                                             |
| 11-20                   | 蘇軍第 5 坦克集團軍                                | 卡拉奇、奇爾車站                              | 兩個坦克軍繼續向卡拉奇與奇爾車站推進，騎兵軍清理奇爾河線                      | hyperwar-ziemke/decision-22.txt:170 | “the army's two tank corps continued on toward Kalach and Chir Station while VIII Cavalry Corps”                                                                       |
| 11-19                   | 蘇軍第 21 集團軍                                   | 頓河、克列茨卡亞以西                          | 進攻                                                                          | hyperwar-ziemke/decision-22.txt:136 | “and Twenty-first Army's artillery, on the Don west of Kletskaya, received the alert code word Sirena”                                                                 |
| 11-19                   | 蘇軍第 65 集團軍                                   | 第 6 軍團左翼（頓河一帶）                     | 進攻，只推進約 3 英里                                                         | hyperwar-ziemke/decision-22.txt:155 | “but it faced German divisions on the left flank of Sixth Army and made almost no progress”                                                                            |
| 11-20                   | 蘇軍第 57 集團軍                                   | 別克托夫卡以南湖區                            | 突破後向第 6 軍團側翼轉進                                                     | hyperwar-ziemke/decision-22.txt:174 | “After the breakthrough, Fifty-seventh Army had the relatively limited mission of turning in on the flank of Sixth Army”                                               |
| 11-20                   | 蘇軍第 51 集團軍                                   | 往西北卡拉奇、往西南科捷利尼科沃              | 機動部隊繞卡拉奇完成合圍，步兵向科捷利尼科沃掩護左翼                          | hyperwar-ziemke/decision-22.txt:178 | “mission of sending its mobile forces, IV Mechanized Corps and IV Tank Corps, in a wide sweep northwestward to complete the encirclement near Kalach”                  |
| 11-27                   | 蘇軍第 51 集團軍                                   | 科捷利尼科沃（距炮程內）                      | 謹慎前進                                                                      | hyperwar-ziemke/decision-23.txt:11  | “By 27 November, Kotelnikovo was within Soviet artillery range; but”                                                                                                   |
| 12-13                   | 蘇軍第 5 坦克與突擊第 5 集團軍                     | 奇爾河、頓河—奇爾河橋頭堡                     | 進攻第 48 裝甲軍                                                              | hyperwar-ziemke/decision-23.txt:49  | “XXXXVIII Panzer Corps barely held its own against the Fifth Tank and Fifth Shock Armies”                                                                              |
| 12-24                   | 蘇軍近衛第 1 集團軍                                | 塔欽斯卡亞                                    | 前鋒打到                                                                      | hyperwar-ziemke/decision-23.txt:173 | “On 24 December, First Guards Army pushed a spearhead through to Tatsinskaya”                                                                                          |
| 12-24                   | 蘇軍近衛第 3 集團軍                                | 莫羅佐夫斯克                                  | 進入炮程                                                                      | hyperwar-ziemke/decision-23.txt:173 | “and Third Guards Army came within artillery range of Morozovsk.”                                                                                                      |
| 12-16                   | 蘇軍第 6 集團軍（沃羅涅日方面軍）與近衛第 1 集團軍 | 頓河、諾瓦亞卡利特瓦以東                      | 突破                                                                          | hyperwar-ziemke/decision-23.txt:120 | “On 16 December, Sixth Army, under General Leytenant F. M. Kharitonov, and First Guards Army, under General Kuznetsov, broke into the Italian Eighth Army's line”      |
| 12-24                   | 蘇軍近衛第 2 集團軍                                | 梅什科瓦河→阿克賽河                           | 逼退第 57 裝甲軍                                                              | hyperwar-ziemke/decision-23.txt:173 | “That same day, Second Guards Army, General Malinovskiy commanding, forced LVII Panzer Corps back to the Aksay River.”                                                 |
| 12-29                   | 蘇軍近衛第 2 與第 51 集團軍                        | 科捷利尼科沃                                  | 佔領                                                                          | hyperwar-ziemke/decision-23.txt:208 | “Second Guards and Fifty-first Armies on taking Kotelnikovo, which they did on the morning of 29 December”                                                             |

未列入：蘇軍第 24、第 66、第 62、第 64 集團軍（四段範圍內查不到番號）；蘇軍第 4 坦克軍／第 4 機械化軍在 E3-05；其餘羅馬尼亞軍在 E3-02 與 E3-09。

#### 主張與決定

| 日期                     | 誰                           | 主張或決定什麼                                                                               | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                    |
| ------------------------ | ---------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11-21                    | 希特勒                       | 第 6 軍團原地不動，不管暫時被圍                                                              | hyperwar-ziemke/decision-22.txt:196 | “Hitler ordered Sixth Army to stand where it was "regardless of the danger of a temporary encirclement."”                                                                                                                   |
| 11-22                    | 保盧斯                       | 若南面建不起防線，放棄史達林格勒、向西南突圍，並要自由裁量權                                 | hyperwar-ziemke/decision-22.txt:210 | “If a front could not be built on the south, the only solution, as he saw it, was to evacuate Stalingrad, to give up the north front, pull the army together, and to break out to the southwest toward Fourth Panzer Army.” |
| 11-23                    | 希特勒                       | 回狼穴途中，要蔡茨勒在他到達前不要做決定                                                     | hyperwar-ziemke/decision-22.txt:212 | “at intervals, was admonishing Zeitzler by telephone not to make any decisions until he arrived”                                                                                                                            |
| 11-23（夜）              | 保盧斯                       | 第二次呼籲，要求突圍的自由，說五位軍長同意                                                   | hyperwar-ziemke/decision-22.txt:213 | “buttressing his request with the statement that his five corps commanders concurred in his estimate.”                                                                                                                      |
| 11-23（夜）              | 魏克斯                       | 另電支持保盧斯的請求                                                                         | hyperwar-ziemke/decision-22.txt:214 | “In a separate message, Weichs seconded Paulus' request.”                                                                                                                                                                   |
| 11-23/24（夜）           | 賽德利茨                     | 認為突圍不可避免、要讓希特勒面對既成事實，擅自後撤 LI 軍北翼                                 | hyperwar-ziemke/decision-22.txt:216 | “having concluded that a breakout was inevitable and that Hitler would have to be presented a fait accompli”                                                                                                                |
| 11-24                    | 魏克斯                       | 對曼斯坦說第 6 軍團陣地守不住                                                                | hyperwar-ziemke/decision-22.txt:224 | “where Weichs told him Sixth Army's position was untenable.”                                                                                                                                                                |
| 11-24                    | 曼斯坦                       | 突圍是最安全的路，但目前不同意 B 集團軍群的立即突圍主張；12 月初可解圍                       | hyperwar-ziemke/decision-22.txt:224 | “but he said he could not concur "at present" with Army Group B's stand in favor of a breakout.”                                                                                                                            |
| 11-24                    | 希特勒                       | 收縮西北、西南面後固守包圍圈，承諾空運                                                       | hyperwar-ziemke/decision-22.txt:230 | “He instructed Paulus to draw his northwest and southwest fronts inward slightly and then to hold the pocket, and he promised to supply Sixth Army by air.”                                                                 |
| 11-24                    | 戈林                         | 保證每日空運 600 噸                                                                          | hyperwar-ziemke/decision-22.txt:230 | “that the air force would be able to fly 600 tons of supplies per day into the pocket.”                                                                                                                                     |
| 11-24                    | 蔡茨勒                       | 對戈林的空運承諾強烈表示懷疑（Ziemke 沒有寫他反對固守）                                      | hyperwar-ziemke/decision-22.txt:230 | “accepted over Zeitzler's strenuously expressed doubts”                                                                                                                                                                     |
| 11-25                    | 里希特霍芬                   | 報告只有 298 架 Ju-52（需 500 架），建議讓第 6 軍團突圍；被希特勒斷然拒絕                    | hyperwar-ziemke/decision-23.txt:22  | “And he recommended that Sixth Army be allowed to break out, a suggestion that Hitler "rejected out of hand."”                                                                                                              |
| 11-24 起                 | 賽德利茨                     | 對保盧斯：不可能守住，要嘛突圍要嘛短期內被消滅；空運是抓稻草                                 | hyperwar-ziemke/decision-22.txt:234 | “On seeing the order of 24 November, Seydlitz told Paulus there could be no question of holding”                                                                                                                            |
| 11-24 起                 | 保盧斯                       | 斥責賽德利茨管閒事，但實質同意                                                               | hyperwar-ziemke/decision-22.txt:234 | “Paulus told Seydlitz to keep out of affairs that were no concern of his but, nevertheless, agreed with Seydlitz in substance”                                                                                              |
| 11-26                    | 保盧斯                       | 私函致曼斯坦，再次要求自由裁量權，並指出頭三天空運只有承諾的一小部分                         | hyperwar-ziemke/decision-22.txt:234 | “on the 26th, in a personal letter to Manstein, again asked for authority to act at his own discretion”                                                                                                                     |
| 11-26                    | 希特勒                       | 放棄城市等於放棄 1942 年最大的成就，必須不計代價守住                                         | hyperwar-ziemke/decision-22.txt:232 | “the city would have to be held regardless of the cost”                                                                                                                                                                     |
| 11-27                    | 蔡茨勒                       | 對曼斯坦說自己也沒有下令突圍的權力                                                           | hyperwar-ziemke/decision-22.txt:236 | “Zeitzler told him that he, too, would not be given the authority to order a breakout”                                                                                                                                      |
| 11-27 之後（原文 Later） | 里希特霍芬                   | 後來告訴曼斯坦：飛機一天連 300 噸都送不到                                                    | hyperwar-ziemke/decision-22.txt:240 | “the planes would not be able to deliver even 300 tons of supplies a day”                                                                                                                                                   |
| 11-27                    | 希特勒                       | 號召包圍圈部隊堅守，把突破變成蘇軍的敗仗                                                     | hyperwar-ziemke/decision-22.txt:240 | “Hitler had called on the troops in the pocket to stand fast and to convert the breakthrough into a Soviet defeat as they had the one at Kharkov in the spring.”                                                            |
| 12-03                    | 希特勒                       | 提醒曼斯坦蘇軍各師總是比乍看更小更弱                                                         | hyperwar-ziemke/decision-23.txt:37  | “he cautioned Manstein to bear in mind that Soviet divisions were always smaller and weaker than they at first appeared to be”                                                                                              |
| 12-12                    | 希特勒                       | 對蔡茨勒：無論如何不能放棄史達林格勒                                                         | hyperwar-ziemke/decision-23.txt:47  | “"I have reached one conclusion, Zeitzler. We cannot, under any circumstances, give that [pointing to Stalingrad] up.”                                                                                                      |
| 12-13                    | 曼斯坦與希特勒               | 曼斯坦要第 17 裝甲師接手橋頭堡攻擊、第 16 摩托化師增援第 57 裝甲軍；希特勒只放了第 17 裝甲師 | hyperwar-ziemke/decision-23.txt:57  | “Hitler released the 17th Panzer Division but not the 16th Motorized Infantry Division.”                                                                                                                                    |
| 12-19                    | 曼斯坦                       | 第 57 裝甲軍恐怕接不上、開不出永久通道，只有令第 6 軍團突圍                                  | hyperwar-ziemke/decision-23.txt:61  | “he believed the only answer was to order Sixth Army to break out, gradually pulling back its fronts on the north and in Stalingrad as it pushed toward LVII Panzer Corps on the south.”                                    |
| 12-19                    | 曼斯坦                       | 通知保盧斯準備「雷霆」，但命令前不得行動                                                     | hyperwar-ziemke/decision-23.txt:63  | “Paulus was to get ready but was not to start until ordered.”                                                                                                                                                               |
| 12-19                    | 希特勒                       | 不准「雷霆」；第 6 軍團原地待命至與第 57 裝甲軍確實接觸                                      | hyperwar-ziemke/decision-23.txt:65  | “Hitler, encouraged by LVII Panzer Corps' getting to the Mishkova, refused to approve DONNERSCHLAG.”                                                                                                                        |
| 12-21                    | 施密特（第 6 軍團參謀長）    | 軍團 24 日可以開始，但突圍後撐不久；若要守史達林格勒不如空運補給                             | hyperwar-ziemke/decision-23.txt:71  | “Schmidt replied that the army could start on 24 December, but he did not believe it could continue to hold the pocket for any length of time thereafter if the first losses were heavy.”                                   |
| 12-21                    | 施密特（第 6 軍團參謀長）    | 軍團現有燃料只夠 12 英里（Defeat）                                                           | hyperwar-ziemke/defeat-3.txt:361    | “declared that the army's fuel on hand was only enough for twelve miles”                                                                                                                                                    |
| 12-21                    | 保盧斯與施密特               | 撤出是在必要前應避免的絕望之舉                                                               | hyperwar-ziemke/decision-23.txt:71  | “they regarded evacuation, under any circumstances, as an act of desperation to be avoided until it became absolutely necessary.”                                                                                           |
| 12-21                    | 舒爾茨（頓河集團軍群參謀長） | 轉達曼斯坦：「雷霆」尚未批准，但想盡快準備好                                                 | hyperwar-ziemke/decision-23.txt:71  | “The operation had not been approved, he added, but Manstein wanted to be ready to go ahead as soon as possible”                                                                                                            |
| 12-23                    | 曼斯坦                       | 向希特勒說要抽走至少一個、也許兩個師；若空運無法保證，突圍是唯一解                           | hyperwar-ziemke/decision-23.txt:138 | “If, as it appeared, air supply could not be guaranteed, Manstein saw a breakout as the only solution despite the risk.”                                                                                                    |
| 12-23                    | 保盧斯                       | 若要突圍，越快越好；要求授權開始準備                                                         | hyperwar-ziemke/decision-23.txt:158 | “Then he asked, "Do you empower me to begin the preparations? Once begun, they cannot be reversed."”                                                                                                                        |
| 12-23                    | 曼斯坦                       | 答：今天不能給授權，期待明天有決定                                                           | hyperwar-ziemke/decision-23.txt:160 | “Manstein replied, "That authority I cannot give today. I am hoping for a decision tomorrow.”                                                                                                                               |
| 12-24（早）              | 希特勒                       | 授權曼斯坦調第 57 裝甲軍「部分單位」去守莫羅佐夫斯克與塔欽斯卡亞                             | hyperwar-ziemke/decision-23.txt:140 | “He authorized Manstein to transfer "elements" of LVII Panzer Corps to the army group left flank”                                                                                                                           |
| 12-24                    | 希特勒                       | 對曼斯坦三個方案以一串問題回應，沒有決定                                                     | hyperwar-ziemke/decision-23.txt:167 | “Again, Hitler could not make up his mind and countered with a series of questions.”                                                                                                                                        |
| 12-26                    | 保盧斯                       | 損失、嚴寒與饑餓使軍團無法突圍，除非先打通補給走廊                                           | hyperwar-ziemke/decision-23.txt:182 | “it could not execute the breakout and evacuation unless a supply corridor to the pocket were opened first”                                                                                                                 |
| 12-27                    | 希特勒                       | 令 Don 與 A 集團軍群守原地，B 集團軍群重取羅西—米列羅沃鐵路線                                | hyperwar-ziemke/decision-23.txt:184 | “Hitler, however, was still looking for a cheap way out, and on the 27th, he ordered Army Groups Don and A to hold where they were”                                                                                         |
| 12-27                    | 曼斯坦                       | 抗議兵力對比，主張從 A 調兵到頓河                                                            | hyperwar-ziemke/decision-23.txt:189 | “He was convinced, he wrote, that events would compel a shift of forces from A to Don.”                                                                                                                                     |
| 12-28                    | 希特勒                       | 《作戰命令第 2 號》：A 集團軍群後撤到薩爾斯克（見 E3-16）                                    | hyperwar-ziemke/decision-23.txt:191 | “Army Group A, holding its line on the Black Sea coast and in the Caucasus, was to swing its left flank back by stages to Salsk”                                                                                            |
| 12-28                    | 曼斯坦                       | 第 4 裝甲軍團守不住寬正面，打算轉向東保護 A 集團軍群後方                                     | hyperwar-ziemke/decision-23.txt:195 | “He said he intended to turn Fourth Panzer Army east south of the Sal River to protect the rear of Army Group A”                                                                                                            |
| 12-31                    | 曼斯坦                       | 對保盧斯：首要目標是解救第 6 軍團，但軍團要再撐一陣                                          | hyperwar-ziemke/decision-23.txt:199 | “On New Year's Eve, Manstein told Paulus that Army Group Don's primary objective was to liberate Sixth Army, but the army would have to hold out in the pocket a while longer.”                                             |

#### 未證實的線索（記憶或維基百科，沒有找到出處）

- 記憶，無出處：合攏當時包圍圈內人數常被引為約 25 萬至 33 萬人，且包含羅馬尼亞與俄國輔助人員；本批來源只有 12 月 18 日的 246,000 與註腳的 250,000，不能當合攏日人數用。
- 記憶，無出處：塔欽斯卡亞突襲是蘇軍第 24 坦克軍所為；這四段沒有寫軍番號。
- 記憶，無出處：第 6 裝甲師後來被調去支援頓河中游戰線；這四段沒有此事，只寫 11 月 4 日第 6 裝甲師由海峽沿岸調往 B 集團軍群（`defeat-3.txt:154`），12 月 1 日預計歸第 57 裝甲軍（Q2 of E3-10）。

#### 沒查到／不確定

- E3-01：方面軍歸屬（西南／頓河）。
- E3-03：希特勒令保盧斯「回到包圍圈內」。
- E3-05：合攏當時被圍人數；兩書對會師友軍番號的差異（機械化軍／騎兵軍）。
- E3-06：五位軍長的名單與各自意見。
- E3-07：賽德利茨「備忘錄」的內文。
- E3-13：蘇軍攻佔塔欽斯卡亞的坦克軍番號、機場被佔的明確記載、第 6 裝甲師被抽走。
- E3-15：12 月皮托姆尼克機場的具體運量。
- 蘇軍第 24、第 66、第 62、第 64 集團軍：四段範圍內沒有。

## 第四部分：1943 年 1 月 1 日至 2 月 2 日（E4）

查證報告 E4，涵蓋 1943-01-01 至 1943-02-02（報告標題：「指環」作戰到投降，以及全戰役數字）。以下原文放入，標題降兩級。

### E4：1943-01-01 至 1943-02-02 事件查證（「指環」作戰到投降，以及全戰役數字）

#### 怎麼查的

- 整段讀過：`hyperwar-ziemke/decision-23.txt` 第 197–350 行（正文）與 482–536 行（註腳）、`defeat-4.txt` 第 44–233 行（正文）與 308–356 行（註腳）。`decision-24.txt` 逐行掃過談史達林格勒結果的段落（第 8–34、57 行）；`decision-23.txt` 第 87–102 行（「指環」計畫的由來，E4-01 要用）也讀了。
- 為 E4-13 補讀了 `defeat-5.txt` 第 17、44、54–72 行（交辦範圍外，只為了 1 月下旬到 2 月初的羅斯托夫方向）。
- 紐倫堡：`avalon-imt/imt-02-11-46.txt` 只有第 711 行提到史達林格勒（魯登科問保盧斯的職位），沒有戰況；`imt-02-12-46.txt` 讀了第 187–205、295–360、435–475、617–627、825–830 行。保盧斯只給了一個日期（約 1 月 20 日）與一句希特勒方面的回電，沒有給被俘人數；全部只當他個人說法。
- 座標：Natural Earth（`tools/.cache/ne_10m_populated_places_simple.geojson`）只有伏爾加格勒、羅斯托夫、米列羅沃、薩利斯克、埃利斯塔、別拉亞卡利特瓦、卡緬斯克-沙赫京斯基；其餘用維基數據（P625）與 OSM Nominatim（卡拉奇、馬馬耶夫崗）；Nominatim 對我的請求回 HTTP 629（限流），所以拖拉機廠、紅場、紅十月廠、卡爾波夫斯卡亞站、察里察河、伏爾加格勒-1 站改用俄文維基百科的座標欄位（只當線索，等級 B，已在表中註明）。
- 維基百科的**事件頁面**沒有查（本機兩本官方戰史已足夠支持，且被限流）。
- 查不到的事照實寫「查不到」。「Stalingradskiy 機場」「馬里諾夫卡突出部」「紅十月新村會師」在兩本書的這個範圍裡都沒有出現。
- 引文自查：用 `LC_ALL=C command grep -n -F "引文" 檔案` 對每則引文在標示的那一行實跑，結果見回報（腳本放 `/tmp/pf-stalingrad-1942/work/E4/verify_quotes.py`）。

#### 結論摘要

| 編號  | 採用日期                                                                                                                            | 等級                                                                                       | 與候選說法的差異                                                                                 |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| E4-01 | 1943-01-01（命令前夜 12-31 發出）頓河方面軍轄整個包圍圈周邊                                                                         | A（改隸三個集團軍的番號只有間接證據，B）                                                   | 來源只寫「三個集團軍」，沒有逐一點名 62、64、57；Defeat 註 38 列出頓河方面軍七個集團軍           |
| E4-02 | 1943-01-08～09（兩次勸降都被拒）；遞交日期查不到                                                                                    | C（兩書寫法不同：Decision 一次、Defeat 兩次）                                              | 候選「1 月 8 日遞交、9 日被拒」中的「遞交」日來源沒寫；Defeat 只說 10 日前「兩天」都被拒         |
| E4-03 | 1943-01-10                                                                                                                          | A                                                                                          | 「馬里諾夫卡突出部」兩書都沒有，只有「西面的鼻子（western "nose"）」                             |
| E4-04 | 1 月 12 日夜到羅索什卡河一線；1 月 15 日突破該線；皮托姆尼克 1 月 16 日（Decision）或 1 月 12 日（Defeat）                          | C（皮托姆尼克日期兩書相差 4 天；建議採 1 月 16 日）                                        | 候選「14 或 16 日」：14 日來源沒有；12 日是 Defeat                                               |
| E4-05 | 蘇軍暫停 1 月 18～21 日（由「17 日之後四天」推得，僅 Decision）；保盧斯 1 月 20 日報告；17 日前後保盧斯請求投降、希特勒拒絕：查不到 | 暫停 A（單一來源）；請求與拒絕 查不到                                                      | 兩書都沒有「17 日前後」的請求與拒絕；有的是 20 日報告與 22 日電報                                |
| E4-06 | 1 月 22 日恢復總攻；古姆拉克失守於 1 月 20/21 日夜（僅 Defeat）；史達林格勒斯基機場：查不到                                         | C（古姆拉克日期與候選「22/23 日」不同）                                                    | 候選說 22/23 日失守，Defeat 寫「20 日報告之後的次一夜」；Decision 沒寫古姆拉克失守               |
| E4-07 | 1943-01-22 夜（保盧斯電報與希特勒回電）                                                                                             | A                                                                                          | 電文沒有明說「請求投降」，問的是「What orders should I give」；曼斯坦與蔡茨勒 1 月的態度，查不到 |
| E4-08 | 1943-01-26                                                                                                                          | A                                                                                          | 兩書只寫馬馬耶夫崗，沒有「紅十月新村」                                                           |
| E4-09 | 1943-01-30（由「俘虜前一天」推得）                                                                                                  | A                                                                                          | 與候選一致；兩書沒有寫晉升的具體時刻                                                             |
| E4-10 | 1943-01-31                                                                                                                          | A                                                                                          | 向誰、哪個蘇軍部隊投降，兩書都沒寫（查不到）                                                     |
| E4-11 | 1943-02-02（由「1 日」加「次日 0840」推得）                                                                                         | A                                                                                          | 兩書只寫 XI Corps 最後一封電報與「又撐了 48 小時」，沒有寫「投降」二字                           |
| E4-12 | 見該節                                                                                                                              | A（各數字是「Ziemke 轉述蘇聯戰史」，不是獨立計數）；147,000「死者」 vs 147,200「死傷」為 C | 兩書的 147,000／147,200 說法不同                                                                 |
| E4-13 | 1943-01-15～19 前後戰線；1 月下旬到 2 月初羅斯托夫方向                                                                              | A（日期粗，只到「第三週末」）                                                              | 沒有確切「1 月 19 日」的單日記載，只有「15–19 日」區間與「第三週末」                             |

#### E4-01. 頓河方面軍統一指揮，「指環」計畫與延期（1942-12 月底～1943-01-01）

**候選說法**：蘇軍把消滅包圍圈的任務統一交給頓河方面軍（羅科索夫斯基），第 62、64、57 集團軍改隸；「指環」計畫與延期。

**來源說法**

- 1942 年 12 月 4 日莫斯科，史達林與華西列夫斯基決定另外消滅第 6 軍團，史達林定代號「KOLTSO（環）」；主攻由頓河方面軍從西面穿過包圍圈，原定 12 月 18 日前就緒。〔Q1〕〔Q2〕
- 12 月 12 日德軍「冬季風暴」之後，第 2 近衛集團軍被調走，「指環」暫時擱置。這是 Ziemke 轉述蘇聯方面的說法（Vasilevskiy、Rokossovskiy 的回憶錄）。〔Q3〕
- 12 月 31 日夜發出南線第一階段的命令；史達林格勒方面軍 1 月 1 日改名南方方面軍。〔Q4〕〔Q5〕
- 1 月 1 日起，史達林格勒方面軍交出三個集團軍後，頓河方面軍以七個集團軍、281,000 人控制整個包圍圈周邊。〔Q5〕〔Q6〕
- 沃羅諾夫（Voronov）任統帥部駐頓河方面軍代表。〔Q7〕〔Q8〕
- 「指環」因沒有新的機動兵力，計畫修訂為分階段推進；原定 1 月 6 日開始、七天完成，延到 1 月 10 日。〔Q9〕〔Q10〕〔Q11〕
- 頓河方面軍的七個集團軍（Defeat 註 38）：第 21、24、57、62、64、65、66。〔Q12〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                                                    | 支持什麼                                |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:94  | “In Moscow, on 4 December, Stalin and Vasilevskiy decided also to finish off Sixth Army, and Stalin gave the operation”                                                                                     | 12 月 4 日決定消滅第 6 軍團             |
| Q2   | hyperwar-ziemke/decision-23.txt:98  | “the code name KOLTSO ("ring"). The object would be to split the pocket on an east-west axis and then wipe out the two parts in succession.”                                                                | 代號與目標（接 Q1，跨頁）               |
| Q3   | hyperwar-ziemke/decision-23.txt:102 | “In any event, the loss of Second Guards Army put KOLTSO in abeyance.”                                                                                                                                      | 12 月中擱置                             |
| Q4   | hyperwar-ziemke/decision-23.txt:209 | “The orders for the first phase in the south went out on the night of 31 December.”                                                                                                                         | 12 月 31 日夜發命令                     |
| Q5   | hyperwar-ziemke/defeat-4.txt:101    | “Stalingrad Front, after transfer of its three armies on the south face of the Stalingrad pocket to Don Front, was renamed South Front on 1 January”                                                        | 三個集團軍轉交頓河方面軍、1 月 1 日改名 |
| Q6   | hyperwar-ziemke/decision-23.txt:248 | “After Stalingrad Front relinquished three of its armies for Operation DON on 1 January, General Rokossovskiy's Don Front controlled the entire perimeter of the pocket with seven armies, 281,000 troops.” | 頓河方面軍轄整個周邊                    |
| Q7   | hyperwar-ziemke/decision-23.txt:249 | “General Voronov took over as Stavka representative with Don Front.”                                                                                                                                        | 沃羅諾夫                                |
| Q8   | hyperwar-ziemke/defeat-4.txt:146    | “General Polkovnik Nikolai N. Voronov was assigned as Stavka representative.”                                                                                                                               | 同上（Defeat）                          |
| Q9   | hyperwar-ziemke/decision-23.txt:249 | “The initial objective was still to split the pocket on a west-east line, but it would be done by stages instead of in a single sweep”                                                                      | 計畫分階段                              |
| Q10  | hyperwar-ziemke/decision-23.txt:250 | “KOLTSO, originally scheduled to begin on 6 January and to take seven days, was postponed to the 10th.”                                                                                                     | 延期到 1 月 10 日                       |
| Q11  | hyperwar-ziemke/defeat-4.txt:148    | “The final push, originally scheduled to begin on 6 January and take seven days, started on 10 January”                                                                                                     | 同上（Defeat）                          |
| Q12  | hyperwar-ziemke/defeat-4.txt:310    | “Don Front commanded Twenty-first, Twenty-fourth, Fifty-seventh, Sixty-second, Sixty-fourth, Sixty-fifth, and Sixty-sixth Armies.”                                                                          | 七個集團軍名單（註 38）                 |

**與候選說法不同的地方**：來源只說「三個集團軍」轉交，沒有逐一寫出是 62、64、57。「改隸三個集團軍」的番號是我由「Defeat 註 38 的七個集團軍」減去「Decision 第 260 行已在西面作戰的 65、21、24 與 Defeat 的 66」推得（需另外確認），等級 B。「12 月底」這一點：有書面證據的是 12 月 31 日夜的命令與 1 月 1 日的改隸，12 月 29 日、30 日的任何改隸兩書都沒寫。
**建議寫進資料的內容**：日期 1943-01-01；地點不需要單點（方面軍）；標題「頓河方面軍統一指揮包圍圈」；說明：史達林格勒方面軍把三個集團軍交給頓河方面軍，後者以七個集團軍、蘇方數字 281,000 人包圍第 6 軍團；「指環」原定 1 月 6 日開始，延到 10 日（Ziemke 轉述蘇聯戰史）；等級 A；未確認：三個改隸集團軍的番號。
**地點座標**：（此事件不需單點）

#### E4-02. 蘇軍向第 6 軍團遞交最後通牒（1943-01-08～09）

**候選說法**：1 月 8 日遞交最後通牒，1 月 9 日被拒。

**來源說法**

- Decision：在「指環」延到 10 日期間，羅科索夫斯基向保盧斯發出投降最後通牒，被拒絕；沒有日期。〔Q1〕
- Defeat：1 月 10 日開始時，第 6 軍團「在前兩天」已拒絕了（複數）投降最後通牒；由此推得 1 月 8 日與 9 日。註腳 40 是蘇聯的〈Sbornik Nomer 6〉。〔Q2〕
- 德方：統帥部 2 月 3 日的國防軍公報說「敵人兩次要求投降都被光榮地拒絕了」（Decision-24 引）。〔Q3〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                              | 支持什麼                     |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:250 | “Rokossovskiy sent Paulus a surrender ultimatum, which was rejected.”                                 | 有一份勸降、被拒（無日期）   |
| Q2   | hyperwar-ziemke/defeat-4.txt:148    | “started on 10 January after Sixth Army had rejected surrender ultimatums on the two preceding days.” | 1 月 8、9 日兩次被拒（推得） |
| Q3   | hyperwar-ziemke/decision-24.txt:21  | “The enemy's two demands for capitulation were proudly rejected.”                                     | 德方公報也說「兩次」         |

**與候選說法不同的地方**：Decision 單數、Defeat 與 OKW 公報複數；「1 月 8 日遞交」的日期兩書都沒直接寫，只有 Defeat 的「前兩天」。ultimatum 內容、條件、由誰遞交：兩書都沒寫（查不到）。
**建議寫進資料的內容**：日期 1943-01-08（至 09）；標題「蘇軍勸降，第 6 軍團拒絕」；說明：「指環」開始前，蘇軍向第 6 軍團發出投降最後通牒，在 1 月 10 日前兩天被拒；等級 C（兩書寫法不同）；未確認：遞交的確切日期與條件。
**地點座標**：（不需單點）

#### E4-03. 「指環」開始，從西面壓縮包圍圈（1943-01-10）

**候選說法**：第 65、21、24 等集團軍從西面主攻；包圍圈西端（馬里諾夫卡突出部）被壓縮。

**來源說法**

- 1 月 10 日早晨，第 65、21、24 集團軍對包圍圈西面的「鼻子（western "nose"）」發動「指環」，羅科索夫斯基當時在第 65 集團軍司令巴托夫的指揮所。〔Q1〕
- 計畫：第一階段由第 65 集團軍從西北朝東南向卡爾波夫斯卡亞站（Karpovskaya Station）打主攻。〔Q2〕
- 第一天推進二、三英里；當夜保盧斯報告已無法撐到 2 月中。〔Q3〕〔Q5〕
- 攻擊主要對著西面與南面防線，這兩面是圍困後臨時拼起來的，較弱。〔Q4〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                               | 支持什麼                     |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:260 | “Sixty-fifth, Twenty-first, and Twenty-fourth Armies began KOLTSO against the western "nose" of the pocket.”                           | 1 月 10 日、三個集團軍、西面 |
| Q2   | hyperwar-ziemke/decision-23.txt:249 | “Sixty-fifth Army would carry the main effort with a thrust from the northwest to the southeast toward Karpovskaya Station.”           | 第一階段主攻方向             |
| Q3   | hyperwar-ziemke/decision-23.txt:261 | “The first day brought gains of two or three miles, which was disappointing for Rokossovskiy but dismaying for Paulus.”                | 第一天進展                   |
| Q4   | hyperwar-ziemke/defeat-4.txt:150    | “it was directed mainly against the pocket's west and south fronts, which were weak, having been improvised after the encirclement.”   | 攻擊對象（Defeat）           |
| Q5   | hyperwar-ziemke/defeat-4.txt:150    | “Late on 10 January Paulus reported that after that day's fighting there was no longer any prospect of holding out until mid-February” | 保盧斯 10 日的報告           |

**與候選說法不同的地方**：「馬里諾夫卡突出部」兩書都沒出現，只稱「西面的鼻子」，不要用這個地名（查不到）。1 月 10 日的蘇軍規模（兵力、坦克）：Decision 與 Defeat 的蘇聯數字見 E4-12。
**建議寫進資料的內容**：日期 1943-01-10；地點：包圍圈西側（卡爾波夫斯卡亞站方向，見座標表）；標題「『指環』作戰開始」；說明：第 65、21、24 集團軍從西面發動攻擊，第一天推進二、三英里；等級 A；未確認：「馬里諾夫卡」一名。
**地點座標**

| 地點                                          | 經度   | 緯度   | 來源                                                                                                                                 |
| --------------------------------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| 卡爾波夫斯卡亞站 Karpovskaya（今 Карповская） | 44.065 | 48.679 | 俄文維基百科「Карповская (станция)」座標欄位（線索，B）。該站是 Ziemke 的 Karpovskaya Station 的判斷理由：同在史達林格勒西側鐵路線上 |

#### E4-04. 包圍圈被壓到羅索什卡河一線，再到市區外圍；皮托姆尼克失守（1943-01-12～17）

**候選說法**：1 月 12～17 日壓到羅索什卡河一線，再到市區外圍；1 月 14 或 16 日皮托姆尼克機場失守。

**來源說法**

- 德軍在 1 月 10 日之後兩天內向後退了 19 英里，退到羅索什卡河一線（即史達林格勒原先的外圍防線）；12 日夜到達，蘇軍完成第一階段。〔Q1〕〔Q2〕
- 13、14 日蘇軍重整，主攻改由第 21 集團軍朝西打向沃羅波諾沃車站，第 65 集團軍則指向皮托姆尼克。（Decision 第 263 行）
- 1 月 15 日第 65、21 集團軍（北面加第 24，南面加第 57、64）突破羅索什卡線。〔Q3〕
- 皮托姆尼克失守：Decision 說「16 日清晨」，Defeat 說「1 月 12 日」。〔Q4〕〔Q5〕兩書的腳註都引同一頁 Schroeter, Stalingrad, p. 166。〔Q8〕〔Q9〕
- 1 月 17 日蘇軍完成第二階段，到達沃羅波諾沃車站向西北到羅索什卡的一線，包圍圈縮小約三分之二，但七天預定時間用完。〔Q6〕〔Q7〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                             | 支持什麼                       |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Q1   | hyperwar-ziemke/decision-23.txt:263 | “The Germans managed to prevent an outright breakthrough in the next two days by maneuvering back nineteen miles to the line of the Rossoshka River.”                | 退到羅索什卡河                 |
| Q2   | hyperwar-ziemke/decision-23.txt:263 | “When they reached the Rossoshka on the night of the 12th, the Soviet armies, which had kept the offensive going night and day, completed the first stage of KOLTSO” | 12 日夜、第一階段完成          |
| Q3   | hyperwar-ziemke/decision-23.txt:265 | “joined on the north by Twenty-fourth Army and on the south by Fifty-seventh and Sixty-fourth Armies, cracked the Rossoshka line on 15 January”                      | 15 日突破                      |
| Q4   | hyperwar-ziemke/decision-23.txt:278 | “Early on the 16th, Sixth Army lost Pitomnik, the better of its two airfields in the pocket.”                                                                        | 皮托姆尼克 16 日（Decision）   |
| Q5   | hyperwar-ziemke/defeat-4.txt:152    | “On 12 January the army lost Pitomnik, the better of its two airstrips.”                                                                                             | 皮托姆尼克 12 日（Defeat）     |
| Q6   | hyperwar-ziemke/decision-23.txt:280 | “Don Front completed the second stages of KOLTSO on the 17th, reaching a line running from Voroponovo Station northwest to Rossoshka.”                               | 17 日第二階段完成              |
| Q7   | hyperwar-ziemke/decision-23.txt:280 | “The area of the pocket had been reduced by about two-thirds”                                                                                                        | 面積縮小約三分之二             |
| Q8   | hyperwar-ziemke/decision-23.txt:498 | “Schroeter, Stalingrad, p. 166”                                                                                                                                      | 註 73 的出處（Decision）       |
| Q9   | hyperwar-ziemke/defeat-4.txt:318    | “Schroeter, Stalingrad, p. 166.”                                                                                                                                     | 註 42 的出處（Defeat），同一頁 |
| Q10  | hyperwar-ziemke/defeat-4.txt:155    | “from the Soviet point of view, the first phase of the final attack was a disappointment.”                                                                           | 蘇方第一階段不如預期           |

**與候選說法不同的地方**：皮托姆尼克失守日 Decision 是 1 月 16 日、Defeat 是 1 月 12 日，兩者都不是候選的「14 日」。這是 C。**建議採 1 月 16 日**，理由（我的判斷，不是來源寫的）：Decision 是較晚出版的修訂版（1987），兩書引同一頁 Schroeter p.166；而且依 Decision 第 263 行，12 日夜德軍剛退到羅索什卡河、15 日才被突破，皮托姆尼克（今座標東經 44.250）在羅索什卡河（東經 44.02～44.14）之東，12 日就失守與「德軍 12 日夜還守著羅索什卡線」互相牴觸。建議資料註明「Defeat 作 1 月 12 日」。
**建議寫進資料的內容**：日期 1943-01-12（退到羅索什卡河）、01-15（突破）、01-16（皮托姆尼克）、01-17（第二階段完成）；地點見座標；標題「包圍圈被壓縮，皮托姆尼克機場失守」；說明：德軍退到羅索什卡河一線後被突破，皮托姆尼克（較好的機場）失守，包圍圈縮小約三分之二；等級 C（皮托姆尼克日期）；未確認：14 日之說。
**地點座標**

| 地點                                                    | 經度   | 緯度   | 來源                                                      |
| ------------------------------------------------------- | ------ | ------ | --------------------------------------------------------- |
| 羅索什卡河 Rossoshka（今 Россошка，河）                 | 44.018 | 48.718 | 維基數據 Q1094260（P625，河上單點）                       |
| 羅索什卡村                                              | 44.141 | 48.829 | 維基數據 Q24324757（P625）                                |
| 皮托姆尼克機場 Pitomnik                                 | 44.250 | 48.742 | 維基數據 Q873482 Pitomnik Airfield（P625）                |
| 沃羅波諾沃車站 Voroponovo（今 им. Максима Горького 站） | 44.337 | 48.682 | 維基數據 Q17462325（P625；「Воропоново」是該項的別名，B） |

#### E4-05. 1 月 17 日前後：蘇軍暫停重整；保盧斯的報告（1943-01-18～21）

**候選說法**：蘇軍暫停幾天重整；保盧斯再請求准許投降或突圍、希特勒拒絕（哪幾天、怎麼說）。

**來源說法**

- 蘇軍在 17 日之後「重整四天」（18～21 日，由「17 日之後四天」推得）；Decision 說原訂七天時間已用完，原因據蘇方戰史是情報錯誤，以為保盧斯只有 8～8.5 萬人，實際接近 20 萬。〔Q1〕〔Q2〕〔Q6〕
- 暫停期間，保盧斯 1 月 20 日報告「要塞」撐不過幾天。Defeat 寫成「蘇軍進逼」的 20 日。〔Q2〕〔Q3〕
- 保盧斯在紐倫堡（1946-02-12）說：約 1 月 20 日他報告情況已無法忍受，最高統帥部回覆「投降不可能……」。這是保盧斯自己的話，不是戰況依據。〔Q4〕〔Q5〕
- 15 日希特勒在保盧斯多次懇求後任命米爾希統一指揮空運（這是請求空運，不是請求投降）。〔Q7〕
- 同期：19 日左右蘇軍佔領塔欽斯卡亞，空運基地被迫移到羅斯托夫與新切爾卡斯克（距包圍圈 200 英里以上）。〔Q8〕〔Q9〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                         | 支持什麼                                           |
| ---- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:285 | “For four days after the 17th, Rokossovskiy again regrouped.”                                                                                                                    | 重整四天                                           |
| Q2   | hyperwar-ziemke/decision-23.txt:285 | “During the pause, Paulus reported, on the 20th, that the "fortress" could not hold out more than a few days longer.”                                                            | 20 日報告                                          |
| Q3   | hyperwar-ziemke/defeat-4.txt:168    | “Paulus reported on 20 January that the "fortress" could not hold out more than a few days longer.”                                                                              | 同上（Defeat）                                     |
| Q4   | avalon-imt/imt-02-12-46.txt:355     | “About 20 January, as I said, I had made a report that conditions had reached such a measure of misery and of suffering through cold, hunger, and epidemics as to be unbearable” | 保盧斯的紐倫堡說法：約 1 月 20 日的報告            |
| Q5   | avalon-imt/imt-02-12-46.txt:357     | “"Capitulation is impossible. The 6th Army will do its historic duty by fighting to the utmost, in order to make the reconstruction of the Eastern front possible."”             | 保盧斯轉述的回電（與 Ziemke 的 22 日電文措辭不同） |
| Q6   | hyperwar-ziemke/decision-23.txt:280 | “but the seven days allotted to KOLTSO were used up.”                                                                                                                            | 七天預定時間用完                                   |
| Q7   | hyperwar-ziemke/decision-23.txt:265 | “after repeated pleas from Paulus, Hitler appointed Generalfeldmarschall Erhard Milch to direct the air supply for Sixth Army.”                                                  | 15 日任命米爾希                                    |
| Q8   | hyperwar-ziemke/defeat-4.txt:166    | “Two days later the Russians took Tatsinskaya, forcing the planes to shift to bases at Rostov and Novocherkassk, over 200 miles from the pocket.”                                | 塔欽斯卡亞（17 日後兩天，即 19 日左右）            |
| Q9   | hyperwar-ziemke/decision-23.txt:276 | “landings in the pocket were becoming exceedingly dangerous, and in another four days, Southwest Front would take the air base at Tatsinskaya”                                   | 同上（Decision，以 15 日起算四天）                 |

**與候選說法不同的地方**：兩書在 1 月 17 日前後都沒有寫「保盧斯請求准許投降或突圍、希特勒拒絕」；Ziemke 寫的 20 日報告沒有明說「請求」，也沒有寫希特勒當日的回覆。保盧斯與希特勒對投降／突圍的「明確一問一答」在兩書裡是 22 日夜（見 E4-07）。Defeat 沒有「蘇軍暫停」的明文；「暫停」只在 Decision。保盧斯紐倫堡的回電引文（Q5）措辭是「Capitulation is impossible」，與 Ziemke 的 22 日電文「Surrender is out of the question」不同；他沒有說是哪一天（他說「about 20 January」的報告，之後的回覆），我不確定兩者是不是同一份，不要合併。
**建議寫進資料的內容**：日期 1943-01-18（至 21）；標題「蘇軍暫停重整，保盧斯報告『要塞』撐不過幾天」；說明：1 月 17 日第二階段完成，蘇軍重整四天；保盧斯 20 日報告無法再守；等級 A（暫停僅 Decision）；未確認：17 日前後保盧斯請求投降或突圍的說法（查不到）。
**地點座標**：塔欽斯卡亞見 E4-13 表。

#### E4-06. 1 月 22 日蘇軍恢復總攻；古姆拉克機場失守，空運停止（1943-01-22 前後）

**候選說法**：1 月 22 日恢復總攻；1 月 22/23 日古姆拉克機場失守，最後一個機場（史達林格勒斯基）也丟了，空運停止。

**來源說法**

- 「指環」最後階段 1 月 22 日開始：第 57 集團軍步兵從西南沿鐵路三英里寬正面，在沃羅波諾沃車站突破，旗幟飄揚地進入史達林格勒；缺口無法封閉。〔Q1〕〔Q2〕〔Q3〕
- 古姆拉克：Defeat 說保盧斯 1 月 20 日報告之後「next night（次一夜）」古姆拉克失守，空運只剩空投一途（推得 20/21 日夜）。〔Q4〕〔Q5〕Decision 沒有寫古姆拉克失守。
- 17 日第四航空軍一度暫停古姆拉克降落（兩書皆有，Decision 說是飛行員誤報部隊撤退）。〔Q6〕〔Q7〕
- 皮托姆尼克失守後，古姆拉克是包圍圈裡「還在第 6 軍團手上」的另一個機場。〔Q8〕
- 25 日第 6 軍團請空軍只空投糧食，不要彈藥（砲太少）。〔Q9〕〔Q10〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                                                      | 支持什麼                                 |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:287 | “The final stage of KOLTSO began on 22 January.”                                                                                                                                                              | 22 日開始                                |
| Q2   | hyperwar-ziemke/decision-23.txt:287 | “Fifty-seventh Army's infantry, pressing in from the southwest on a three-mile-wide front along the railroad, broke through at Voroponovo Station and marched east into Stalingrad with battle flags flying.” | 沃羅波諾沃突破                           |
| Q3   | hyperwar-ziemke/defeat-4.txt:175    | “The day of 22 January marked the beginning of Sixth Army's death agony.”                                                                                                                                     | 同上（Defeat）                           |
| Q4   | hyperwar-ziemke/defeat-4.txt:169    | “During the next night Gumrak was”                                                                                                                                                                            | 20 日報告之後「次一夜」（跨頁，接 Q5）   |
| Q5   | hyperwar-ziemke/defeat-4.txt:173    | “lost, leaving airdrops the army's only means of supply.”                                                                                                                                                     | 古姆拉克失守、只剩空投                   |
| Q6   | hyperwar-ziemke/decision-23.txt:278 | “On the 17th, Fourth Air Force for a time also suspended landings at Gumrak after a pilot mistakenly reported the troops were retreating past it.”                                                            | 17 日暫停古姆拉克降落                    |
| Q7   | hyperwar-ziemke/defeat-4.txt:165    | “On the 17th, after a pilot reported German troops falling back toward Stalingrad on either side of the airstrip, Fourth Air Force for a time suspended landings at Gumrak.”                                  | 同上（Defeat）                           |
| Q8   | hyperwar-ziemke/decision-23.txt:278 | “Five attempted to land and crashed on the airstrip at Gumrak, which was still in Sixth Army's hands.”                                                                                                        | 古姆拉克當時仍在第 6 軍團手中            |
| Q9   | hyperwar-ziemke/decision-23.txt:311 | “Sixth Army, by then, had asked the air force to drop only food: ammunition was not needed, there were too few guns.”                                                                                         | 只要糧食空投（Decision，日期為 26 日前） |
| Q10  | hyperwar-ziemke/defeat-4.txt:193    | “A day earlier Sixth Army had asked the Air Force to drop only food, ammunition was not needed--there were too few guns.”                                                                                     | 25 日（相對於 26 日的「前一天」）        |

**與候選說法不同的地方**：古姆拉克失守日期：Defeat 為 1 月 20/21 日夜（以「次一夜」推得，僅 Defeat），Decision 沒寫；候選的「22/23 日」兩書都沒有。史達林格勒斯基（Stalingradskiy）機場：兩書這個範圍裡沒有出現，查不到。「空運停止」：兩書只寫「空投成為唯一補給」，不是「停止」。
**建議寫進資料的內容**：日期 1943-01-22（總攻）；01-21 前後（古姆拉克，Defeat 單一來源，註明）；標題「蘇軍恢復總攻，古姆拉克失守」；說明：1 月 22 日蘇軍第 57 集團軍突破沃羅波諾沃車站進入市區；Defeat 說古姆拉克機場已在 20 日之後次一夜失守，補給只剩空投；等級 C（古姆拉克日期）；未確認：史達林格勒斯基機場。
**地點座標**

| 地點                      | 經度   | 緯度   | 來源                                                                                                                                           |
| ------------------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 古姆拉克（今 Гумрак；站） | 44.378 | 48.779 | 維基數據 Q4152111 Gumrak railway station（P625）；今伏爾加格勒機場在 44.347, 48.782（Q1433263），1943 年機場位置兩者之間，不取機場座標，等級 B |
| 沃羅波諾沃車站            | 44.337 | 48.682 | 同 E4-04                                                                                                                                       |

#### E4-07. 保盧斯請求指示、希特勒拒絕（1943-01-22 夜）

**候選說法**：1 月 22～24 日保盧斯請求准許投降（電文怎麼說）、曼斯坦與蔡茨勒的態度、希特勒拒絕。

**來源說法**

- 1 月 22 日夜，保盧斯經 OKH 電告希特勒（Decision、Defeat 的電文相同）：糧盡，包圍圈裡有 12,000 以上無人照料的傷員，「彈藥已盡的部隊面對重砲支援下的大規模進攻，我該下什麼命令？最快的決定是必要的，因為瓦解已在某些地方開始」。〔Q1〕〔Q2〕〔Q3〕
- 希特勒回電：「投降不可能。部隊要戰到最後。」並要縮小要塞，只讓還能打的部隊守。〔Q4〕〔Q5〕
- 曼斯坦：12 月 31 日曾對保盧斯說集團軍群的首要目標是解圍，但第 6 軍團必須再撐一陣，Ziemke 評為「曼斯坦等於向第 6 軍團道別」。〔Q6〕〔Q7〕1 月的曼斯坦、蔡茨勒對投降的態度：兩書這個範圍裡沒有寫（查不到）。
- 28 日希特勒在深夜情況會議上最關心的是盡快重建「一個」第 6 軍團。〔Q8〕
- 保盧斯 1946 年在紐倫堡被問為何不違令突圍，答：因為當時有人對他說，第 6 軍團堅守會決定德國人民的命運。（只是他事後的說法）〔Q9〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                                                | 支持什麼                            |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:289 | “That night, Paulus radioed to Hitler via the OKH:”                                                                                                                                                     | 22 日夜、經 OKH                     |
| Q2   | hyperwar-ziemke/decision-23.txt:291 | “Rations exhausted. Over 12,000 unattended wounded in the pocket. What orders should I give to troops who have no more ammunition and are subjected to mass attacks supported by heavy artillery fire?” | 電文前半                            |
| Q3   | hyperwar-ziemke/decision-23.txt:291 | “The quickest decision is necessary since disintegration is already starting in some places.”                                                                                                           | 電文後半                            |
| Q4   | hyperwar-ziemke/decision-23.txt:295 | “Surrender is out of the question.”                                                                                                                                                                     | 希特勒回電                          |
| Q5   | hyperwar-ziemke/decision-23.txt:297 | “The troops will defend themselves to the last.”                                                                                                                                                        | 同上                                |
| Q6   | hyperwar-ziemke/decision-23.txt:199 | “Manstein told Paulus that Army Group Don's primary objective was to liberate Sixth Army, but the army would have to hold out in the pocket a while longer.”                                            | 12 月 31 日曼斯坦對保盧斯           |
| Q7   | hyperwar-ziemke/decision-23.txt:200 | “Whether he knew it or not, Manstein had said farewell to Sixth Army.”                                                                                                                                  | Ziemke 的評斷（不是曼斯坦自己的話） |
| Q8   | hyperwar-ziemke/decision-23.txt:313 | “Hitler's desire to have "a" Sixth Army reconstituted quickly”                                                                                                                                          | 28 日希特勒的想法                   |
| Q9   | avalon-imt/imt-02-12-46.txt:445     | “Because at that time it was represented to me that by holding out with the army which I led, the fate of the German people would be decided.”                                                          | 保盧斯 1946 年的說法                |
| Q10  | hyperwar-ziemke/defeat-4.txt:177    | “That night Paulus radioed Hitler via the OKH:”                                                                                                                                                         | Defeat 同一份電文                   |
| Q11  | hyperwar-ziemke/defeat-4.txt:183    | “Surrender is out of the question.”                                                                                                                                                                     | Defeat 的回電，措辭與 Decision 相同 |

**與候選說法不同的地方**：「22～24 日」：兩書的電報在 22 日，沒有 23、24 日；保盧斯電文**沒有明說**「請求准許投降」，問的是「該給部隊什麼命令」，Ziemke 也沒有說這是投降請求，只是希特勒的回電是「Surrender is out of the question」。曼斯坦、蔡茨勒 1 月 22～24 日的態度：查不到（Decision 註 76 的電文出處是「an Gen. Zeitzler zur Weitergabe an den Fuehrer」，只說明電文是請蔡茨勒轉呈，沒寫他的意見）。
**建議寫進資料的內容**：日期 1943-01-22（夜）；地點：史達林格勒包圍圈（第 6 軍團司令部，座標見「部隊位置線索」）；標題「保盧斯請求指示，希特勒：投降不可能」；說明：保盧斯經 OKH 電告糧盡、傷員無人照料、彈藥已盡；希特勒回電禁止投降並要求縮小要塞；等級 A；未確認：曼斯坦與蔡茨勒 1 月的立場。
**地點座標**：（見「部隊位置線索」）

#### E4-08. 第 21 與第 62 集團軍會師，包圍圈被切成南北兩塊（1943-01-26）

**候選說法**：1 月 26 日第 21 與第 62 集團軍在馬馬耶夫崗／紅十月新村會師。

**來源說法**

- 1 月 26 日第 62 集團軍佔領馬馬耶夫崗（Mamai Hill），第 21 集團軍的坦克從西面來與其會合，把包圍圈切成兩半。〔Q1〕〔Q2〕
- 之後 XI Corps 在市區北緣拖拉機廠一帶成周邊；第 6 軍團司令部與 LI、VIII、XIV 裝甲軍守在主車站（Railroad Station I）周圍與西北。〔Q2〕〔Q3〕
- 南線的 IV 軍（Ziemke 寫「IV Panzer Corps」）同日被蘇軍從南面渡察里察河的攻勢消滅。〔Q4〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                                                            | 支持什麼         |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:304 | “On 26 January, Sixty-second Army took Mamai Hill, and tanks of Twenty-first Army, coming from the west, linked up there to split the pocket in two.”                                                               | 會師與日期       |
| Q2   | hyperwar-ziemke/defeat-4.txt:192    | “On 26 January Sixty-second Army captured Mamai Hill, and tanks of Twenty-first Army linked up from the west to split the pocket in two.”                                                                           | 同上（Defeat）   |
| Q3   | hyperwar-ziemke/defeat-4.txt:192    | “XI Corps formed a perimeter anchored on the tractor works on the northern edge of Stalingrad while Sixth Army headquarters, and LI, VIII, and XIV Panzer Corps dug in around and northwest of Railroad Station I.” | 北、南兩塊的部署 |
| Q4   | hyperwar-ziemke/decision-23.txt:311 | “The IV Panzer Corps, which had been holding the south front, was destroyed on that day by a Soviet push across the Tsaritsa River from the south.”                                                                 | 南線 IV 軍被消滅 |

**與候選說法不同的地方**：兩書只寫馬馬耶夫崗，沒有「紅十月新村」（Red October 一帶）；會師的地點用「Mamai Hill」。兩書沒說這一天是德軍南、北兩塊的分界，但說了「split the pocket in two」。
**建議寫進資料的內容**：日期 1943-01-26；地點：馬馬耶夫崗（44.537, 48.742）；標題「蘇軍在馬馬耶夫崗會師，包圍圈被切成兩半」；說明：第 62 集團軍佔領馬馬耶夫崗，與從西面來的第 21 集團軍坦克會合；等級 A；未確認：紅十月新村。
**地點座標**

| 地點                                                | 經度   | 緯度   | 來源                                                                                  |
| --------------------------------------------------- | ------ | ------ | ------------------------------------------------------------------------------------- |
| 馬馬耶夫崗 Mamai Hill（Мамаев курган）              | 44.537 | 48.742 | OSM Nominatim（peak，「Мамаев курган, Волгоград」）                                   |
| 拖拉機廠（Волгоградский тракторный завод）          | 44.606 | 48.802 | 俄文維基百科座標欄位（Nominatim 限流，B）                                             |
| 察里察河（Царица）河口附近                          | 44.514 | 48.697 | 俄文維基百科「Царица (приток Волги)」座標欄位（單點，B）                              |
| 主車站（Волгоград-1，Ziemke 的 Railroad Station I） | 44.514 | 48.712 | 俄文維基百科「Волгоград I」座標欄位（Ziemke 的 Railroad Station I 就是此站的推斷，B） |

#### E4-09. 希特勒晉升保盧斯為元帥（1943-01-30）

**候選說法**：1 月 30 日希特勒晉升保盧斯為元帥。

**來源說法**

- 保盧斯在 1 月 31 日被俘的「前一天」晉升元帥（推得 1 月 30 日），成為第一個被俘的德國元帥。〔Q1〕〔Q2〕
- Decision 說希特勒本以為這個晉升會讓保盧斯選擇另一條路，保盧斯投降後希特勒評：「保盧斯在不朽的門檻前向後轉」。〔Q3〕〔Q6〕
- 紐倫堡：保盧斯自己只說「我必須接受授予我的這個頭銜」；另說他晉升之後沒有發電報道謝。（他個人的說法）〔Q4〕〔Q5〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                              | 支持什麼                    |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:323 | “Promoted to field marshal just the day before, he became the first German officer of that rank ever to have been taken prisoner.”                                                    | 31 日的前一天               |
| Q2   | hyperwar-ziemke/defeat-4.txt:204    | “Paulus, failing to appreciate all the implications of his promotion to generalfeldmarschall the day before, became the first German officer of that rank ever to be taken prisoner.” | 同上（Defeat）              |
| Q3   | hyperwar-ziemke/decision-23.txt:323 | “Hitler, who had expected the promotion to lead Paulus to a different choice, declared”                                                                                               | 希特勒的預期（接 Q6，同行） |
| Q4   | avalon-imt/imt-02-12-46.txt:327     | “Yes, I had to take that title which was conferred upon me.”                                                                                                                          | 保盧斯 1946 年自述          |
| Q5   | avalon-imt/imt-02-12-46.txt:463     | “I did not send a telegram then. After my promotion I did not send a telegram.”                                                                                                       | 保盧斯自述                  |
| Q6   | hyperwar-ziemke/decision-23.txt:323 | “Paulus did an about-face on the threshold of immortality.”                                                                                                                           | 希特勒的評語                |

**與候選說法不同的地方**：兩書都沒有寫 30 日的具體時刻、通知方式與頒布者；「希特勒晉升」是 Ziemke 以「Hitler, who had expected the promotion」間接寫出，沒有直接寫「Hitler promoted」。日期 30 日是由「31 日的前一天」推得。
**建議寫進資料的內容**：日期 1943-01-30；地點：（第 6 軍團司令部，座標見位置表）；標題「保盧斯晉升元帥」；說明：1 月 30 日保盧斯被晉升為元帥，隔天成為第一個被俘的德國元帥；等級 A（日期為推得）。
**地點座標**：（不需單點）

#### E4-10. 南口袋投降：保盧斯在市中心百貨公司地下室被俘（1943-01-31）

**候選說法**：1 月 31 日南口袋投降：保盧斯在市中心百貨公司地下室的司令部被俘（向誰、哪個部隊）。

**來源說法**

- 1 月 31 日 0615，設在紅場（Red Square）百貨公司（Univermag）地下室的第 6 軍團司令部電台發出：「俄國人到了門口。我們準備銷毀〔電台設備〕」；一小時後最後一份電報：「我們在銷毀〔設備〕」。〔Q1〕〔Q2〕〔Q8〕〔Q4〕
- 保盧斯投降自己、幕僚與身邊部隊，但拒絕命令 XI Corps 照做。〔Q3〕
- 最後階段：29 日南口袋被分開，司令部在南面一小塊；30 日夜 LI、VIII 軍被逼到一座原蘇軍工兵營房周圍，次日清晨投降；司令部在紅場周圍 300 碼周邊內，由 194 擲彈兵團殘部守衛。〔Q5〕〔Q6〕〔Q7〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                             | 支持什麼                                        |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:321 | “At 0615 on the morning of 31 January, the radio operator at Sixth Army headquarters in the basement of the Univermag ("department store") on Red Square sent the following message” | 31 日 0615、地下室、紅場                        |
| Q2   | hyperwar-ziemke/decision-23.txt:321 | “Russians are at the door. We are preparing to destroy [the radio equipment].”                                                                                                       | 電文                                            |
| Q3   | hyperwar-ziemke/decision-23.txt:322 | “Paulus surrendered himself, his staff, and those troops with him but refused to give an order to XI Corps to do the same.”                                                          | 保盧斯投降，不命令 XI 軍                        |
| Q4   | hyperwar-ziemke/decision-23.txt:321 | “An hour later, the last transmission from Sixth Army came through: "We are destroying [the equipment]."”                                                                            | 最後電報                                        |
| Q5   | hyperwar-ziemke/decision-23.txt:319 | “VIII Corps had been pushed into a small area around a former Soviet Army engineer barracks, where they surrendered the following morning.”                                          | LI、VIII 軍投降（接 Q5 前半「LI and」在上一行） |
| Q6   | hyperwar-ziemke/decision-23.txt:319 | “Sixth Army headquarters was inside a 300-yard perimeter around the Red Square held by the survivors of the 194th Grenadier Regiment.”                                               | 司令部周邊                                      |
| Q7   | hyperwar-ziemke/defeat-4.txt:201    | “The headquarters staff, Sixth Army, and survivors of the 194th Grenadier Regiment still held a 300-yard perimeter around the Red Square.”                                           | 同上（Defeat）                                  |
| Q8   | hyperwar-ziemke/defeat-4.txt:203    | “At 0615 on the morning of 31 January the radio operator at army headquarters in the basement of the Univermag on Red Square sent the following message”                             | 同上（Defeat）                                  |

**與候選說法不同的地方**：向誰（哪個蘇軍部隊、誰接受）投降：兩書都沒寫，查不到；保盧斯被俘的**確切時刻與地點**也沒寫，只有「0615 電報」、「最後電報一小時後」。Defeat 在這一行誤寫成「LI and VII Corps」（應為 VIII）。
**建議寫進資料的內容**：日期 1943-01-31；地點：紅場百貨公司（Univermag）地下室（座標採紅場，見下，B）；標題「保盧斯投降，南口袋崩潰」；說明：第 6 軍團司令部在紅場百貨公司地下室，上午發出最後電報後保盧斯投降，但沒有命令北面 XI 軍照做；等級 A；未確認：向誰投降。
**地點座標**

| 地點                                       | 經度   | 緯度   | 來源                                                                                                                                                        |
| ------------------------------------------ | ------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 紅場（今 Площадь Павших борцов）與百貨公司 | 44.515 | 48.708 | 俄文維基百科「Площадь Павших борцов」座標欄位。「Ziemke 的 Red Square ＝ 今 Павших борцов 廣場」是我的推斷，兩書沒寫，百貨公司建築本身沒有查到獨立座標（B） |
| 工兵營房（engineer barracks）              | —      | —      | 來源沒寫位置，查不到                                                                                                                                        |

#### E4-11. 北口袋（施特雷克爾的第 11 軍）在工廠區投降，戰役結束（1943-02-02）

**候選說法**：2 月 2 日北口袋（施特雷克爾的第 11 軍）在工廠區投降，戰役結束。

**來源說法**

- 拖拉機廠一帶的北口袋，33,000 人的 XI 軍（施特雷克爾）在保盧斯投降後又撐了 48 小時。〔Q1〕〔Q5〕
- 2 月 1 日希特勒要軍「戰到最後一人」。〔Q2〕
- 次日（2 月 2 日）0840，頓河集團軍群收到施特雷克爾的最後電報：「XI 軍六個師已盡了職責，元首萬歲，德國萬歲。」〔Q3〕〔Q4〕〔Q6〕
- 國防軍統帥部 2 月 3 日的公報宣告：「史達林格勒之戰已經結束」。〔Q7〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                    | 支持什麼                |
| ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:325 | “In the pocket around the tractor works, 33,000 men of XI Corps, under General der Infanterie Karl Strecker, fought on for another forty-eight hours.”      | 33,000 人、再撐 48 小時 |
| Q2   | hyperwar-ziemke/decision-23.txt:325 | “On 1 February, Hitler called on the corps to fight to the last man”                                                                                        | 2 月 1 日               |
| Q3   | hyperwar-ziemke/decision-23.txt:326 | “At 0840 the next morning, Army Group Don received the last message from Strecker:”                                                                         | 次日 0840               |
| Q4   | hyperwar-ziemke/decision-23.txt:328 | “XI Corps, with its six divisions, has done its duty to the last.”                                                                                          | 電文                    |
| Q5   | hyperwar-ziemke/defeat-4.txt:206    | “In the north pocket around the tractor works, the 33,000 men of XI Corps, under General der Infanterie Karl Strecker, held out another forty-eight hours.” | 同上（Defeat）          |
| Q6   | hyperwar-ziemke/defeat-4.txt:207    | “At 0840 the next day Army Group Don received the last message from the north pocket:”                                                                      | 同上（Defeat）          |
| Q7   | hyperwar-ziemke/decision-24.txt:21  | “The battle for Stalingrad has ended.”                                                                                                                      | 2 月 3 日 OKW 公報      |

**與候選說法不同的地方**：兩書沒有寫「投降」二字，也沒寫投降的對象與地點；「2 月 2 日」是由「2 月 1 日」與「次日 0840」推得。「工廠區」：兩書只寫「拖拉機廠一帶」，沒有提「街壘」「紅十月」。
**建議寫進資料的內容**：日期 1943-02-02；地點：拖拉機廠一帶（44.606, 48.802，B）；標題「北口袋最後電報，戰役結束」；說明：第 11 軍（施特雷克爾）在拖拉機廠周邊又撐了兩天，2 月 2 日 0840 發出最後電報；等級 A；未確認：投降的具體過程與對象。
**地點座標**：拖拉機廠見 E4-08 表。

#### E4-12. 數字：被圍人數、空運傷員、俘虜、屍體、蘇軍損失

**候選說法**：被圍人數、空運運出的傷員、俘虜（蘇方說 91,000 人、其中將官幾人）、蘇方清點的德軍屍體、蘇軍損失。

**來源說法（每個數字誰說的）**

- 被圍人數：Ziemke 引德軍檔案，12 月 18 日第 6 軍團報告的**糧食人數**是 246,000（含羅馬尼亞人 13,000、俄籍輔助人員 19,300、傷員 6,000）。〔Q11〕蘇聯戰史〈IVMV〉估計第 6 軍團 250,000、頓河方面軍 212,000；〈Sbornik 6〉說頓河方面軍原以為保盧斯只有 8～8.5 萬人，實際接近 20 萬。這是 Ziemke 轉述蘇聯戰史。〔Q12〕〔Q13〕保盧斯自己在紐倫堡說包圍圈裡有「20 個德國師與兩個羅馬尼亞師」。〔Q19〕
- 德軍損失：Ziemke 自己的評估「somewhat over two hundred thousand men」，總數「從未確定」。〔Q1〕
- 空運出的傷員：30,000（兩書同；Decision 註 89 出處為 Arntz〈Die Wende des Krieges〉，德方；Defeat 在該句沒有註）。〔Q2〕〔Q3〕〔Q16〕
- 蘇方的清點：Decision：147,000 具德軍屍體、91,000 人被俘，含 24 名將官與 2,500 名其他軍官（出處註 90：IVOVSS vol.3 p.62、VOV p.190、Kratkaya Istoriya p.223）。〔Q4〕〔Q15〕Defeat：蘇聯的「最新數字」德軍死傷 147,200、被俘 91,000 以上，含 24 名將官與 2,500 名其他軍官（出處註 60：IVOV (R) III 62），Ziemke 說這比原先公布的低很多、但「仍似乎偏高」。〔Q5〕〔Q6〕〔Q15〕
- 蘇軍損失：蘇聯沒有公布。Ziemke 以兩個騎兵軍（VIII、III）11 月 19 日到 12 月 2 日損失 36% 與 45% 推測「必也很大」，並列出頓河方面軍 1 月 10 日到 2 月 2 日的彈藥消耗。〔Q7〕〔Q8〕〔Q9〕〔Q10〕
- 頓河方面軍 1 月初的兵力：Defeat 說蘇聯數字 281,000 人與 250 輛坦克；Decision 同為 281,000 人，但註 65 說〈IVMV〉給 212,000。〔Q6a〕〔Q13〕
- 第 6 軍團 11 月 22 日到 12 月 23 日損失 28,000 人（Ziemke 引德軍檔案）。〔Q17〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                                             | 支持什麼                                       |
| ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Q1   | hyperwar-ziemke/decision-23.txt:334 | “In the Stalingrad pocket the Germans lost somewhat over two hundred thousand men. The exact total was apparently never determined.”                                                                 | 德軍損失 20 萬餘、總數未定                     |
| Q2   | hyperwar-ziemke/decision-23.txt:334 | “During the fighting, 30,000 wounded were flown out.”                                                                                                                                                | 空運傷員 30,000                                |
| Q3   | hyperwar-ziemke/defeat-4.txt:217    | “During the fighting 30,000 wounded were flown out.”                                                                                                                                                 | 同上（Defeat）                                 |
| Q4   | hyperwar-ziemke/decision-23.txt:335 | “The Soviet accounts state that 147,000 German dead were counted on the battlefield and 91,000 Germans were taken prisoner, including 24 generals and 2,500 officers of lesser rank.”                | 蘇方：屍體 147,000、俘虜 91,000、將官 24       |
| Q5   | hyperwar-ziemke/defeat-4.txt:217    | “set the German casualties at 147,200 killed and wounded and over 91,000 captured, the latter including 24 generals and 2,500 officers of lesser rank.”                                              | 蘇方（Defeat）：死傷 147,200、俘虜 91,000 以上 |
| Q6   | hyperwar-ziemke/defeat-4.txt:217    | “The latest Soviet figures, which are substantially lower than those originally given but still apparently high”                                                                                     | Ziemke 的限定                                  |
| Q6a  | hyperwar-ziemke/defeat-4.txt:147    | “Don Front in early January had a strength, according to Soviet figures, of 281,000 men and 250 tanks.”                                                                                              | 頓河方面軍 1 月初兵力                          |
| Q7   | hyperwar-ziemke/decision-23.txt:336 | “The Soviet Union has not released figures on its own losses in the Stalingrad battle.”                                                                                                              | 蘇軍損失未公布                                 |
| Q8   | hyperwar-ziemke/defeat-4.txt:218    | “The Soviet Union has not made public its own losses.”                                                                                                                                               | 同上（Defeat）                                 |
| Q9   | hyperwar-ziemke/decision-23.txt:336 | “the casualties given for two units, III Cavalry and VIII Cavalry Corps--36 percent and 45 percent, respectively, from 19 November to 2 December”                                                    | 兩個騎兵軍損失率                               |
| Q10  | hyperwar-ziemke/decision-23.txt:336 | “Don Front's ammunition expenditure between 10 January and 2 February 1943: 911,000 artillery rounds of calibers up to 152-mm., 990,000 mortar shells, and 24,000,000 machine gun and rifle rounds.” | 彈藥消耗（Ziemke 引〈Sbornik 9〉）             |
| Q11  | hyperwar-ziemke/defeat-4.txt:49     | “On 18 December the army reported a ration strength of 246,000, including 13,000 Rumanians, 19,300 Russian auxiliaries, and 6,000 wounded”                                                           | 12 月 18 日糧食人數                            |
| Q12  | hyperwar-ziemke/decision-23.txt:284 | “Don Front, they said, had gone into the offensive believing Paulus had eighty to eighty-five thousand troops, but it turned out he had closer to two hundred thousand”                              | 蘇聯戰史的說法                                 |
| Q13  | hyperwar-ziemke/decision-23.txt:482 | “IVMV, vol. VI, p. 76 gives the Don Front strength as 212,000 and Sixth Army's as 250,000.”                                                                                                          | 蘇聯戰史的兵力數字                             |
| Q15  | hyperwar-ziemke/decision-23.txt:532 | “IVOVSS, vol. III, p. 62; VOV, p. 190; VOV (Kratkaya Istoriya), p. 223.”                                                                                                                             | 註 90 的出處（蘇聯戰史）                       |
| Q15b | hyperwar-ziemke/defeat-4.txt:354    | “IVOV (R), III, 62.”                                                                                                                                                                                 | 註 60 的出處（同一冊同一頁）                   |
| Q16  | hyperwar-ziemke/decision-23.txt:530 | “Arntz, "Die Wende des Krieges."”                                                                                                                                                                    | 註 89（傷員空運）的出處                        |
| Q17  | hyperwar-ziemke/defeat-4.txt:47     | “Sixth Army lost 28,000 men between 22 November and 23 December.”                                                                                                                                    | 11/22～12/23 損失                              |
| Q19  | avalon-imt/imt-02-12-46.txt:827     | “Even in the cauldron at Stalingrad, where I had 20 German infantry, armored, and motorized divisions, and two Romanian divisions”                                                                   | 保盧斯自述包圍圈的師數                         |

**與候選說法不同的地方**：兩書對蘇方數字寫法不同：Decision「147,000 具屍體」，Defeat「147,200 死傷」（兩書註腳引的是同一冊同一頁 IVOVSS vol.3 p.62）；這是 C，建議資料寫成「蘇聯戰史稱：被俘 91,000 人（含將官 24 人）；德軍死亡／死傷約 147,000」，並註明 Decision 作「屍體」、Defeat 作「死傷 147,200」，都是 Ziemke 轉述蘇聯戰史，不要當作獨立計數。保盧斯在紐倫堡沒有給被俘人數（查不到）。所謂「91,000」是被俘總數；「23 萬」等包圍人數兩書都沒有給單一數字，Ziemke 只說「somewhat over two hundred thousand men」。
**建議寫進資料的內容**：日期 1943-02-02（全戰役收尾，數字欄）；標題「數字：被圍、被俘、損失」；說明：Ziemke 評估德軍損失 20 萬餘；蘇聯戰史稱俘虜 91,000（將官 24、其他軍官 2,500），德軍死傷或屍體約 147,000；30,000 名傷員空運出去；蘇軍損失蘇方沒公布；等級 A（各數字是蘇方說法的轉述）／C（147,000 與 147,200 的寫法不同）。
**地點座標**：（不需）

#### E4-13. 包圍圈外：頓河集團軍群退向頓涅茨河與馬內奇河；A 集團軍群經羅斯托夫後撤（1943-01）

**候選說法**：1 月 19 日前後的戰線；2 月初羅斯托夫方向。

**來源說法**

- 1 月 5 日霍利特集團軍級支隊放棄莫洛佐夫斯克（離史達林格勒最近的機場），退了 40 英里（六天）。〔Q1〕
- 1 月第二週：霍利特繼續退向頓涅茨河，第 4 裝甲軍團（經希特勒許可）退到面朝北的曼尼奇運河（Manich Canal）一線。〔Q2〕
- 1 月第三週末（Decision）／1 月 15～19 日（Defeat）：弗雷特-皮科集團軍級支隊救出約 14,000 人，退到頓涅茨河後面；霍利特也到了結冰的河後；第 4 裝甲軍團在頓河與普羅列塔爾斯卡亞之間的曼尼奇運河設強點防禦；第 1 裝甲軍團把左翼向北延伸，在薩利斯克以東與第 4 裝甲軍團接上。〔Q3〕〔Q4〕〔Q5〕〔Q6〕
- 最近處：霍利特支隊離包圍圈 165 英里，第 4 裝甲軍團離 190 英里。〔Q7〕
- 羅斯托夫方向：1 月 13 日起 A 集團軍群想經羅斯托夫撤退；蘇軍南面強渡曼尼奇，威脅羅斯托夫與第 4 裝甲軍團後方；1 月 27 日希特勒下令第 1 裝甲軍團司令部等經羅斯托夫調到頓河集團軍群；2 月初增援的兩個裝甲師被積雪困在羅斯托夫以北。（Defeat 第 5 章）〔Q8〕〔Q9〕〔Q10〕〔Q11〕

**引文**

| 代號 | 檔案:行號 或 網址                   | 逐字引文                                                                                                                                                                                                                  | 支持什麼                             |
| ---- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Q1   | hyperwar-ziemke/decision-23.txt:224 | “On the 5th, having retreated forty miles in six days, Hollidt gave up Morozovsk, the air base closest to Stalingrad.”                                                                                                    | 1 月 5 日莫洛佐夫斯克                |
| Q2   | hyperwar-ziemke/decision-23.txt:237 | “and Hitler allowed Fourth Panzer Army to swing back to a line facing north along the Manich Canal.”                                                                                                                      | 曼尼奇運河                           |
| Q3   | hyperwar-ziemke/decision-23.txt:243 | “By the end of the third week in the month, Armeeabteilung Fretter-Pico, after having extricated some fourteen thousand of its troops from an encirclement near Millerovo, was in a line behind the Donets.”              | 第三週末的戰線                       |
| Q4   | hyperwar-ziemke/decision-23.txt:243 | “Armeeabteilung Hollidt likewise had gained the slight protection of the frozen river.”                                                                                                                                   | 霍利特在頓涅茨河後                   |
| Q5   | hyperwar-ziemke/defeat-4.txt:133    | “Between 15 and 19 January the stage was set for new decisions which, in fact, were already overdue.”                                                                                                                     | 15～19 日區間（Defeat）              |
| Q6   | hyperwar-ziemke/defeat-4.txt:134    | “On the Manich Canal between the Don and Prolyetarskaya Fourth Panzer Army set up a strongpoint defense, and First Panzer Army extended its left flank north to tie in east of Salsk.”                                    | 曼尼奇運河與薩利斯克（Defeat）       |
| Q7   | hyperwar-ziemke/decision-23.txt:244 | “At the closest point, Armeeabteilung Hollidt was 165 miles from the Stalingrad pocket, and Fourth Panzer Army was 190 miles from it”                                                                                     | 離包圍圈距離                         |
| Q8   | hyperwar-ziemke/defeat-5.txt:17     | “Army Group Don stayed tied down on the Donets and east of Rostov protecting the rear of Army Group A.”                                                                                                                   | 頓河集團軍群在頓涅茨河與羅斯托夫以東 |
| Q9   | hyperwar-ziemke/defeat-5.txt:44     | “South of the Don they forced their way across the Manich, threatening Rostov and the rear of Fourth Panzer Army.”                                                                                                        | 蘇軍越過曼尼奇（日期見 1 月下旬）    |
| Q10  | hyperwar-ziemke/defeat-5.txt:58     | “On 27 January, at the last minute, he ordered Headquarters, First Panzer Army, two corps headquarters, one panzer division, one infantry division, and two security divisions transferred via Rostov to Army Group Don.” | 1 月 27 日經羅斯托夫調動             |
| Q11  | hyperwar-ziemke/defeat-5.txt:71     | “his main reinforcements, the 3d and 11th Panzer Divisions, were stalled north of Rostov by snowdrifts.”                                                                                                                  | 2 月 1 日前後                        |

**與候選說法不同的地方**：兩書沒有「1 月 19 日」單日戰線，只有「第三週末」與「15～19 日」；候選的「2 月初羅斯托夫」兩書只有 Defeat 第 5 章寫到「羅斯托夫以北被積雪困住」。這段 Defeat 第 5 章超出交辦範圍，只當補充。「A 集團軍群經羅斯托夫後撤」：Defeat 說 Kleist 要求全軍經羅斯托夫撤出「but it was too late for that」（defeat-5.txt:59），所以不是單純「經羅斯托夫後撤」。
**建議寫進資料的內容**：日期 1943-01-19（前後）；標題「包圍圈外：頓河集團軍群退到頓涅茨河、曼尼奇運河」；說明：1 月第三週末，霍利特與弗雷特-皮科支隊在頓涅茨河後，第 4 裝甲軍團守曼尼奇運河，離包圍圈 165～190 英里；等級 A（日期為區間）。
**地點座標**

| 地點                                           | 經度   | 緯度   | 來源                                                                      |
| ---------------------------------------------- | ------ | ------ | ------------------------------------------------------------------------- |
| 莫洛佐夫斯克（機場）                           | 41.783 | 48.317 | 維基數據 Q4303113 Morozovsk airbase（P625）；城 41.833, 48.350（Q159222） |
| 塔欽斯卡亞（站）                               | 41.286 | 48.191 | 維基數據 Q4452884（P625）                                                 |
| 米列羅沃                                       | 40.397 | 48.938 | Natural Earth populated places（維基數據 Q158872 為 40.400, 48.917）      |
| 卡緬斯克-沙赫京斯基                            | 40.252 | 48.332 | Natural Earth populated places                                            |
| 別拉亞卡利特瓦（Belokalitvenskaya）            | 40.786 | 48.187 | Natural Earth populated places                                            |
| 羅斯托夫                                       | 39.711 | 47.237 | Natural Earth populated places（維基數據 Q908 為 39.710, 47.222）         |
| 薩利斯克（在地圖範圍外，緯度 46.5）            | 41.542 | 46.478 | Natural Earth populated places                                            |
| 普羅列塔爾斯克（Prolyetarskaya，在地圖範圍外） | 41.719 | 46.703 | 維基數據 Q184185（P625）                                                  |
| 埃利斯塔（在地圖範圍外）                       | 44.209 | 46.329 | Natural Earth populated places                                            |
| 曼尼奇運河                                     | —      | —      | 運河沒有單點，查不到                                                      |

#### 來源有、清單沒有

- 1 月 15 日：希特勒任命米爾希元帥統一指揮第 6 軍團空運（decision-23.txt:265、defeat-4.txt:158 與 164）。
- 1 月 19 日左右：塔欽斯卡亞空軍基地被蘇軍佔領，運輸機改到羅斯托夫與新切爾卡斯克（decision-23.txt:276、defeat-4.txt:166）。
- 1 月 25 日：第 6 軍團請空軍只投糧食（defeat-4.txt:193）。
- 1 月 26 日：IV 軍（Ziemke 寫「IV Panzer Corps」）在南面被消滅（decision-23.txt:311、defeat-4.txt:192）。
- 1 月 28 日：第 6 軍團停止給傷員配給；希特勒要重建第 6 軍團（decision-23.txt:313、defeat-4.txt:195）。
- 1 月 29 日：XIV 裝甲軍不復存在；夜間十個小組試圖向西突圍（decision-23.txt:315、defeat-4.txt:201）。
- 1 月 30 日夜到 31 日晨：LI、VIII 軍在工兵營房投降（decision-23.txt:319、defeat-4.txt:201；兩書行文都是「下一夜、次日早晨」，由 29 日推得）。
- 1 月 25 日：史達林向南線各方面軍發第一道嘉獎令；1 月 18 日朱可夫晉升蘇聯元帥（decision-24.txt:11、57）；2 月 3 日 OKW 公報（decision-24.txt:21）。
- 12 月 23 日起的突圍討論（曼斯坦與保盧斯的電傳會議）：defeat-4.txt:58–60，見下表。

#### 部隊位置線索

「地點」欄是來源原文的地名，今日座標見各事件的座標表；來源沒寫的地方寫「查不到」。

| 日期（事情發生日）   | 部隊                                             | 地點                                                   | 做什麼                                                           | 檔案:行號                           | 逐字引文                                                                                                                                                                                                                  |
| -------------------- | ------------------------------------------------ | ------------------------------------------------------ | ---------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1943-01-01           | 頓河方面軍（羅科索夫斯基）                       | 整個包圍圈周邊                                         | 控制周邊，七個集團軍                                             | hyperwar-ziemke/decision-23.txt:248 | “General Rokossovskiy's Don Front controlled the entire perimeter of the pocket with seven armies, 281,000 troops.”                                                                                                       |
| 1943-01-05           | 霍利特集團軍級支隊                               | 莫洛佐夫斯克                                           | 放棄                                                             | hyperwar-ziemke/decision-23.txt:224 | “On the 5th, having retreated forty miles in six days, Hollidt gave up Morozovsk, the air base closest to Stalingrad.”                                                                                                    |
| 1943-01-10           | 蘇軍第 65、21、24 集團軍                         | 包圍圈西面                                             | 發動「指環」                                                     | hyperwar-ziemke/decision-23.txt:260 | “Sixty-fifth, Twenty-first, and Twenty-fourth Armies began KOLTSO against the western "nose" of the pocket.”                                                                                                              |
| 1943-01-12（夜）     | 第 6 軍團                                        | 羅索什卡河                                             | 退到該線                                                         | hyperwar-ziemke/decision-23.txt:263 | “When they reached the Rossoshka on the night of the 12th”                                                                                                                                                                |
| 1943-01-13～14       | 蘇軍第 21、65 集團軍                             | 沃羅波諾沃車站、皮托姆尼克方向                         | 重整；第 21 集團軍朝西打向沃羅波諾沃，第 65 集團軍指向皮托姆尼克 | hyperwar-ziemke/decision-23.txt:263 | “which would be heading due west toward Voroponovo Station while Sixty-fifth Army aimed past Pitomnik.”                                                                                                                   |
| 1943-01-15           | 蘇軍第 65、21 集團軍（北面第 24，南面第 57、64） | 羅索什卡線                                             | 突破                                                             | hyperwar-ziemke/decision-23.txt:265 | “joined on the north by Twenty-fourth Army and on the south by Fifty-seventh and Sixty-fourth Armies, cracked the Rossoshka line on 15 January”                                                                           |
| 1943-01-16           | 第 6 軍團                                        | 皮托姆尼克                                             | 失去機場                                                         | hyperwar-ziemke/decision-23.txt:278 | “Early on the 16th, Sixth Army lost Pitomnik, the better of its two airfields in the pocket.”                                                                                                                             |
| 1943-01-17           | 蘇軍頓河方面軍                                   | 沃羅波諾沃車站到羅索什卡                               | 完成第二階段，到達此線                                           | hyperwar-ziemke/decision-23.txt:280 | “reaching a line running from Voroponovo Station northwest to Rossoshka.”                                                                                                                                                 |
| 1943-01-22           | 蘇軍第 57 集團軍                                 | 沃羅波諾沃車站                                         | 從西南突破，進入市區                                             | hyperwar-ziemke/decision-23.txt:287 | “broke through at Voroponovo Station and marched east into Stalingrad with battle flags flying.”                                                                                                                          |
| 1943-01-26           | 蘇軍第 62 集團軍；第 21 集團軍（坦克）           | 馬馬耶夫崗                                             | 佔領並會師                                                       | hyperwar-ziemke/defeat-4.txt:192    | “On 26 January Sixty-second Army captured Mamai Hill, and tanks of Twenty-first Army linked up from the west to split the pocket in two.”                                                                                 |
| 1943-01-26           | 第 11 軍                                         | 拖拉機廠、市區北緣                                     | 成周邊                                                           | hyperwar-ziemke/defeat-4.txt:192    | “XI Corps formed a perimeter anchored on the tractor works on the northern edge of Stalingrad”                                                                                                                            |
| 1943-01-26           | 第 6 軍團司令部；LI、VIII、XIV 裝甲軍            | 主車站（Railroad Station I）周圍與西北                 | 據守                                                             | hyperwar-ziemke/defeat-4.txt:192    | “while Sixth Army headquarters, and LI, VIII, and XIV Panzer Corps dug in around and northwest of Railroad Station I.”                                                                                                    |
| 1943-01-26           | IV 軍（Ziemke 寫 IV Panzer Corps）               | 南線、察里察河                                         | 被蘇軍從南面渡河攻勢消滅                                         | hyperwar-ziemke/defeat-4.txt:192    | “IV Panzer Corps, which had been holding the south front, was destroyed on that day by a Russian push across the Zaritsa River from the south.”                                                                           |
| 1943-01-29           | 第 6 軍團司令部；LI、VIII 軍；XIV 裝甲軍         | 南口袋小塊；北面殘部                                   | 司令部在南面一小塊，LI、VIII 軍殘部在北面；XIV 裝甲軍不復存在    | hyperwar-ziemke/defeat-4.txt:201    | “By 29 January the south pocket was split, leaving army headquarters in a small enclave in the south and the remnants of LI and VIII Corps in the north.”                                                                 |
| 1943-01-30 夜～31 晨 | LI、VIII 軍                                      | 原蘇軍工兵營房（今址查不到）                           | 次日晨投降                                                       | hyperwar-ziemke/decision-23.txt:319 | “VIII Corps had been pushed into a small area around a former Soviet Army engineer barracks, where they surrendered the following morning.”                                                                               |
| 1943-01-30～31       | 第 6 軍團司令部；第 194 擲彈兵團殘部             | 紅場周圍 300 碼周邊                                    | 守衛司令部                                                       | hyperwar-ziemke/decision-23.txt:319 | “Sixth Army headquarters was inside a 300-yard perimeter around the Red Square held by the survivors of the 194th Grenadier Regiment.”                                                                                    |
| 1943-01-31           | 第 6 軍團司令部                                  | 紅場百貨公司地下室                                     | 發最後電報、投降                                                 | hyperwar-ziemke/decision-23.txt:321 | “in the basement of the Univermag ("department store") on Red Square sent the following message”                                                                                                                          |
| 1943-01-31～02-02    | 第 11 軍（施特雷克爾，33,000 人）                | 拖拉機廠一帶                                           | 又撐 48 小時                                                     | hyperwar-ziemke/decision-23.txt:325 | “In the pocket around the tractor works, 33,000 men of XI Corps, under General der Infanterie Karl Strecker, fought on for another forty-eight hours.”                                                                    |
| 1943-01-第三週末     | 弗雷特-皮科集團軍級支隊                          | 頓涅茨河後面                                           | 救出約 14,000 人                                                 | hyperwar-ziemke/decision-23.txt:243 | “By the end of the third week in the month, Armeeabteilung Fretter-Pico, after having extricated some fourteen thousand of its troops from an encirclement near Millerovo, was in a line behind the Donets.”              |
| 1943-01-第三週末     | 第 4 裝甲軍團；第 1 裝甲軍團                     | 曼尼奇運河（頓河與普羅列塔爾斯卡亞之間）；薩利斯克以東 | 強點防禦；左翼向北延伸                                           | hyperwar-ziemke/defeat-4.txt:134    | “On the Manich Canal between the Don and Prolyetarskaya Fourth Panzer Army set up a strongpoint defense, and First Panzer Army extended its left flank north to tie in east of Salsk.”                                    |
| 1943-01-27           | 第 1 裝甲軍團司令部（A 集團軍群）                | 經羅斯托夫                                             | 調到頓河集團軍群                                                 | hyperwar-ziemke/defeat-5.txt:58     | “On 27 January, at the last minute, he ordered Headquarters, First Panzer Army, two corps headquarters, one panzer division, one infantry division, and two security divisions transferred via Rostov to Army Group Don.” |

注：第 6 軍團司令部 1 月 10～25 日的所在，兩書沒有寫（查不到）。蘇軍第 66 集團軍只出現在 Defeat 註 38 的七個集團軍名單，這個範圍裡沒有它的行動紀錄；第 8 軍、第 4 軍（Ziemke 的 IV Panzer Corps）的位置見上表。

#### 主張與決定

| 日期                   | 誰                                      | 主張或決定什麼                                               | 檔案:行號                           | 逐字引文                                                                                                                                                                      |
| ---------------------- | --------------------------------------- | ------------------------------------------------------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1942-12-23             | 曼斯坦                                  | 與保盧斯電傳會議：突圍權限不能當天給                         | hyperwar-ziemke/defeat-4.txt:60     | “That authority I cannot give today. I am hoping for a decision tomorrow.”                                                                                                    |
| 1942-12-23             | 保盧斯                                  | 突圍已更難，要做就越早越好                                   | hyperwar-ziemke/defeat-4.txt:58     | “Paulus replied that the breakout had become more difficult because the Russians had strengthened their line, but if it had to be, it was better done right away than later.” |
| 1942-12-26             | 保盧斯                                  | 沒有先打開補給走廊，無法突圍與撤離                           | hyperwar-ziemke/defeat-4.txt:83     | “so sapped his army's strength that it could not execute the breakout and evacuation unless a supply corridor into the pocket was opened first.”                              |
| 1942-12-31             | 曼斯坦                                  | 首要目標是解圍，但第 6 軍團必須再撐一陣                      | hyperwar-ziemke/decision-23.txt:199 | “Manstein told Paulus that Army Group Don's primary objective was to liberate Sixth Army, but the army would have to hold out in the pocket a while longer.”                  |
| 1943-01（10 日前兩天） | 羅科索夫斯基／第 6 軍團                 | 勸降被拒                                                     | hyperwar-ziemke/decision-23.txt:250 | “Rokossovskiy sent Paulus a surrender ultimatum, which was rejected.”                                                                                                         |
| 1943-01-08～09         | 第 6 軍團（保盧斯）                     | 拒絕勸降（複數）                                             | hyperwar-ziemke/defeat-4.txt:148    | “after Sixth Army had rejected surrender ultimatums on the two preceding days.”                                                                                               |
| 1943-01-10（夜）       | 保盧斯                                  | 報告無法撐到 2 月中，要求提前解圍、補給與補充營              | hyperwar-ziemke/defeat-4.txt:150    | “Late on 10 January Paulus reported that after that day's fighting there was no longer any prospect of holding out until mid-February”                                        |
| 1943-01-13             | 保盧斯                                  | 報告砲彈當日用完，砲被棄置                                   | hyperwar-ziemke/defeat-4.txt:153    | “Paulus reported on the 13th that there the artillery ammunition would run out by the end of the day and the guns were being abandoned where they stood.”                     |
| 1943-01-15             | 希特勒                                  | 在保盧斯多次懇求後，任命米爾希統一空運                       | hyperwar-ziemke/decision-23.txt:265 | “after repeated pleas from Paulus, Hitler appointed Generalfeldmarschall Erhard Milch to direct the air supply for Sixth Army.”                                               |
| 1943-01-18～21         | 羅科索夫斯基                            | 暫停重整四天                                                 | hyperwar-ziemke/decision-23.txt:285 | “For four days after the 17th, Rokossovskiy again regrouped.”                                                                                                                 |
| 1943-01-20             | 保盧斯                                  | 報告「要塞」撐不過幾天                                       | hyperwar-ziemke/defeat-4.txt:168    | “Paulus reported on 20 January that the "fortress" could not hold out more than a few days longer.”                                                                           |
| 約 1943-01-20          | 保盧斯（1946 年紐倫堡自述）／最高統帥部 | 他說自己報告情況已無法忍受；回覆是投降不可能（日期不確定）   | avalon-imt/imt-02-12-46.txt:357     | “"Capitulation is impossible. The 6th Army will do its historic duty by fighting to the utmost, in order to make the reconstruction of the Eastern front possible."”          |
| 1943-01-22（夜）       | 保盧斯                                  | 糧盡、傷員無人照料，問該給無彈藥的部隊什麼命令，要求最快決定 | hyperwar-ziemke/decision-23.txt:291 | “The quickest decision is necessary since disintegration is already starting in some places.”                                                                                 |
| 1943-01-22（夜）       | 希特勒                                  | 拒絕投降；戰到最後；縮小要塞                                 | hyperwar-ziemke/decision-23.txt:295 | “Surrender is out of the question.”                                                                                                                                           |
| 1943-01-22（夜）       | 希特勒                                  | 縮小要塞只讓能打的部隊守                                     | hyperwar-ziemke/decision-23.txt:297 | “If possible, the size of the fortress is to be reduced so that it can be held by the troops still capable of fighting.”                                                      |
| 1943-01-28             | 希特勒                                  | 要盡快重建一個第 6 軍團                                      | hyperwar-ziemke/decision-23.txt:313 | “Hitler's desire to have "a" Sixth Army reconstituted quickly”                                                                                                                |
| 1943-01-31             | 保盧斯                                  | 投降本人與幕僚，但不命令 XI 軍照做                           | hyperwar-ziemke/decision-23.txt:322 | “Paulus surrendered himself, his staff, and those troops with him but refused to give an order to XI Corps to do the same.”                                                   |
| 1943-01-31             | 希特勒                                  | 對保盧斯投降的評語                                           | hyperwar-ziemke/decision-23.txt:323 | “Paulus did an about-face on the threshold of immortality.”                                                                                                                   |
| 1943-02-01             | 希特勒                                  | 要 XI 軍戰到最後一人                                         | hyperwar-ziemke/decision-23.txt:325 | “On 1 February, Hitler called on the corps to fight to the last man”                                                                                                          |
| 1943-02-02             | 施特雷克爾                              | 最後電報：XI 軍已盡職責                                      | hyperwar-ziemke/decision-23.txt:328 | “XI Corps, with its six divisions, has done its duty to the last.”                                                                                                            |
| 1946-02-12（事後說明） | 保盧斯                                  | 自述為何當時不違令突圍                                       | avalon-imt/imt-02-12-46.txt:445     | “Because at that time it was represented to me that by holding out with the army which I led, the fate of the German people would be decided.”                                |

蔡茨勒：兩書這個範圍裡只有他是電文轉呈與 2 日曼斯坦對他的電報的收件人，沒有他對投降／突圍的主張（查不到）。曼斯坦 1 月（10 日之後）對第 6 軍團處置的主張：查不到。

#### 未證實的線索（記憶或維基百科，沒有找到出處）

以下全是我的記憶，沒有在本機全文或可用網站找到出處，**不要直接寫進資料**：

- 蘇軍勸降書由沃羅諾夫與羅科索夫斯基簽署，1 月 8 日派軍使送交（記憶，未在範圍內找到）。
- 1 月 31 日保盧斯被帶到第 64 集團軍（舒米洛夫）司令部（Beketovka 一帶）（記憶）。
- 「紅場」就是今日的 Площадь Павших борцов，百貨公司（Универмаг）在該廣場上（我用於座標的推斷，未找到出處）。
- Ziemke 的 IV Panzer Corps 應為 IV Army Corps（記憶，兩書範圍內無佐證）。
- 古姆拉克機場約 1 月 22～23 日失守、「史達林格勒斯基」是最後機場（候選清單說法，兩書範圍內無此記載）。

#### 沒查到／不確定

- E4-01：改隸頓河方面軍的三個集團軍的番號（來源只寫「三個」）。
- E4-02：勸降遞交日期、條件、遞交人。
- E4-03：「馬里諾夫卡」。
- E4-05：1 月 17 日前後保盧斯請求投降或突圍、希特勒拒絕（兩書沒有）；保盧斯紐倫堡所說的回電是否與 22 日電文為同一份。
- E4-06：史達林格勒斯基機場；古姆拉克失守日期（只有 Defeat 單一來源）。
- E4-07：曼斯坦與蔡茨勒 1 月的態度。
- E4-10：向誰投降；保盧斯被俘的確切時間與地點；工兵營房的位置。
- E4-11：XI 軍投降的過程與對象；「投降」一詞兩書沒用。
- E4-12：Ziemke 沒有給單一的被圍人數；蘇軍損失未公布。
- 座標：拖拉機廠、紅場、察里察河、卡爾波夫斯卡亞站、伏爾加格勒-1 站、紅十月廠（44.562, 48.762，俄文維基百科）只有維基百科座標（B）；沃羅波諾沃車站是維基數據別名比對（B）；Kotelnikovo、Barrikady 廠、街壘廠未查（本事件沒用到）。

## 附錄：起草時的句子對照（縮稿前，僅供回溯）

下面是起草助手寫的「資料裡每一句話對應報告裡哪一則引文」，原樣放入，只把標題降級以配合本文件的層級。
最後一節「第二輪刪掉的句子」記的是縮稿時刪掉或縮短的句子。上半部的事件編號是第一輪的順序，以 id 為準。

### 史達林格勒戰役 events.ts 草稿筆記

每個事件的「句子對逐字引文」對照如下（來源檔：/tmp/pf-stalingrad-1942/verify/E1-E4.md）。

##### 1 don-bend-contact（07-17）

- 第 1 句（博科夫斯卡亞）：E1-02 Q1
- 第 2 句（蘇聯文獻與史家的起算日）：E1-02 Q2、Q3
- 第 3 句（7 月 12 日組成方面軍）：E1-01 Q1
- certaintyNote：E1-02「與候選說法不同」（兩書對蘇軍位置寫法）、部隊位置表 decision-17.txt:52、Q3

##### 2 stalingrad-ordered（07-19 至 07-23）

- 第 1 句（大本營在文尼察）：E1-03「來源有」段落 D17:29（我自己讀過原文：Hitler shifted the Fuehrer Headquarters … to Vinnitsa；14 日是報告「來源有、清單沒有」所列）
- 第 2 句（17 日夜命令）：E1-03 Q1、Q2（原文 decision-17.txt:68，我自己核對過）
- 第 3 句（19 日命令與撥軍）：E1-03 Q3、Q4（decision-17.txt:79–80 我自己核對過：LI Corps three infantry divisions；XIV Panzer Corps two motorized + one panzer）
- 第 4 句（23 日撞上主線與計畫）：E1-04 Q1、Q2
- 第 5 句（戈爾多夫）：E1-01 Q4
- certaintyNote：E1-03 Q6、Q7、Q8、「與候選說法不同」；E1-04 Q4 與「與候選說法不同」；E1-04 Q3（德軍日報）

##### 3 directive-45（07-23 至 07-25）

- 第 1 句：E1-05 Q1、Q2、Q3、Q4
- 第 2 句（BLAU IV／EDELWEISS）：E1-05 Q6
- 第 3 句（FISCHREIHER）：E1-05 Q7
- 第 4 句（陸軍部小冊）：E1-05 Q8（我核對了 pam20-261a.txt:10086–10090 全句：build up defense along the Don、advance toward Stalingrad、destroy forces assembling、block corridor）

##### 4 kalach-counterattack（07-25 至 07-28）

- 第 1 句：E1-06 Q1、Q2、部隊位置表 decision-17.txt:193（坦克軍與三百多輛）
- 第 2 句（24 日缺油、25 日「危機」）：E1-06 Q3、Q4（decision-17.txt:105 我核對過 24 日與「consolidated」）
- 第 3 句（26 日）：E1-06 Q5
- 第 4 句（482／600 輛）：E1-06 Q6、Q7
- 第 5 句（另一本）：E1-06 Q8、Q9

##### 5 order-227（07-28）

- 第 1 句：E1-07 Q1、Q4、Q5
- 第 2 句（數字）：E1-07 Q6、Q8、Q7（原文 wikitext 行 66–70 我核對過：「3 — 5 … заградительных отряда (до 200 человек в каждом)」，部署在「неустойчивых дивизий」直接後方、就地槍決）
- 第 3 句（德軍冬季撤退後設懲戒連營）：E1-07 Q9（wikitext 行 48–50 我核對過：более 100 штрафных рот、около десятка штрафных батальонов）
- 第 4 句：E1-07 Q2、Q10、Q11
- 附註：「100 多個懲戒連、約十個懲戒營」的數字我沒有寫進去；只寫「設立了懲戒連與懲戒營」。

##### 6 hoth-turns-northeast（07-31 至 08-03）

- 第 1 句：E1-08 Q1、Q2、Q3
- 第 2 句（陸軍部小冊）：E1-08 Q4、Q5
- 第 3 句（另一本官方戰史）：E1-08 Q6、E1-09 Q3
- 第 4 句（8 月 1–3 日）：E1-09 Q1、Q1b；部隊位置表 decision-19.txt:8（我核對過 captured several loaded Soviet troop trains near Kotelnikovo；Chuikov acting commander of Sixty-fourth Army）
- certaintyNote：E1-08「與候選說法不同」；E1-09「與候選說法不同」「地點座標」表

##### 7 southeast-front（08-05）

- 第 1 句：E1-10 Q1（decision-19.txt:13 我核對過：次日在總參謀部得知分界線從卡拉奇到察里察河，河「流經市區中央」）
- 第 2 句：E1-10 Q3、Q6
- 第 3 句（編成）：E1-10 Q5、部隊位置表 decision-19.txt:25
- 第 4 句（否決）：E1-10 Q2（decision-19.txt:13 我核對過：Stalin and Vasilevskiy told him …）
- 第 5 句（統一指揮）：E1-10 Q8、Q9、Q10；Q7 為 9 日決定
- certaintyNote：E1-10「與候選說法不同的地方」；Q8、Q9、Q10

##### 8 kalach-pocket（08-07 至 08-11）

- 第 1 句：E1-11 Q1、部隊位置表 decision-19.txt:32
- 第 2 句：E1-11 Q2
- 第 3 句：E1-11 Q1b、Q2b、Q3（decision-19.txt:32 我核對過：Together with the infantry of LI Corps … four more days … nearly fifty thousand）
- 第 4 句：E1-11 Q4

##### 9 don-bend-cleared（08-15 至 08-18）

- 第 1 句：E1-12 Q1、Q2
- 第 2 句：E1-12 Q3（decision-19.txt:45 我核對過「began the attack … on the 15th」）
- 第 3 句：E1-12 Q4、部隊位置表 decision-19.txt:45（first of his five divisions）
- 第 4 句：E1-12 Q5、Q6
- 備註：謝拉菲莫維奇橋頭堡見 Q5；座標表有謝拉菲莫維奇，但文字只提到、沒放進 places

##### 10 don-crossing（08-21）

- 第 1 句：E1-13 Q1；第 2 句：Q1b；第 3 句：Q2

##### 11 volga-reached（08-23）

- 第 1 句：E1-14 Q1b、部隊位置表 decision-19.txt:72（VIII Air Corps）
- 第 2 句：E1-14 Q1（引德國空軍史，註腳 16）
- 第 3 句：E1-14 Q2、Q7
- 第 4 句：E1-14 Q4
- certaintyNote：E1-14 Q3、Q5、「與候選說法不同」

##### 12 wietersheim（08-26）

- 第 1 句：E1-15 Q1（decision-19.txt:79 我核對過：a counterattack carried away three miles of its front between the rivers）
- 第 2 句：E1-15 Q1（Paulus replied "Do not retreat," … put LI and VIII Corps to work at stretching their lines east）
- 第 3 句：E1-15 Q4
- certaintyNote：E1-15 Q5

##### 13 armies-link-up（08-29 至 09-03）

- 第 1 句：E1-16 Q4、Q4b；第 2 句：Q6；第 3 句：Q7、Q8；第 4 句：Q10、Q9

##### 14 northern-counterattack（09-05）

- 第 1 句：E1-17 Q2、Q3、Q4
- 第 2 句：E2-01 Q1；第 3 句：E2-01 Q2；
- 第 4 句：E2-01 Q3、E1-17 Q9
- 第 5 句：E2-01 Q4、Q5、Q7
- certaintyNote：E1-17 Q10 與「與候選說法不同」；E2-01「與候選說法不同」④

##### 15 kuporosnoye（09-10）

- 第 1 句：E2-02 Q1（decision-19.txt:155 我核對過：29th Motorized Division、morning of the 10th）
- 第 2 句：E2-02 Q2
- 第 3 句：E2-02 Q1 後半（decision-19.txt:155：lost the half mile … overrun by furious charges from the north and south … four more days）
- 第 4 句：E2-02 Q3、Q4（defeat-3.txt:83–84）

##### 16 chuikov（09-12）

- 第 1 句：E2-03 Q1；第 2 句：E2-03 Q2、Q3；第 3 句：E2-03 Q4

##### 17 city-assault（09-13 至 09-14）

- 第 1 句：E2-04 Q1（decision-19.txt:173 我核對過：artillery from behind Razgulyayevka、infantry from northwest、woods a mile west of the hill、terminus of the Tatar Trench）
- 第 2 句：E2-04 Q2、Q3；第 3 句：E2-04 Q4、Q6；第 4 句：E2-04 Q5、Q7
- 註：報告原文把 LI Corps 寫成「LI 軍」，我一律寫「第 51 軍」（SPEC 第三節）。

##### 18 thirteenth-guards（09-15 至 09-16）

- 第 1 句：E2-05 Q1、Q2；第 2 句：E2-05 Q3、Q4
- 第 3 句：E2-06 Q1、Q2；第 4 句：E2-06 Q3（defeat-3.txt:86 我核對過：all but impossible to tell who was attacking and who defending）

##### 19 centre-secured（09-26）

- 第 1 句：E2-08 Q1；第 2 句：Q2；第 3 句：Q4；第 4 句：Q3

##### 20 don-front（09-28）

- 第 1 句：E2-09 Q1；第 2 句：Q2；第 3 句：Q3

##### 21 orlovka（09-27 至 10-06）

- 第 1 句：E2-10 Q1、Q2；第 2 句：Q3、Q4；第 3 句：Q5；第 4 句：Q6
- 第 5 句：E2-10 Q7（defeat-3.txt:109–115 我核對過 3 軍官、11 士官、62 人）、Q8

##### 22 rumanian-third-army（10-10）

- 第 1 句：E2-11 Q1、Q2、Q3
- 第 2 句：E2-11 Q4
- 第 3 句：E2-11 Q5；9 月 24 日、69 個營、105 英里：E2-11 Q6（pam20-261a.txt:10896–10910 我核對過：inquiry … on 24 September … 105-mile sector with 69 battalions）
- 第 4 句：E2-11 Q7
- certaintyNote：E2-11「與候選說法不同的地方」①②

##### 23 tractor-factory（10-14 至 10-17）

- 第 1 句：E2-12 Q1（decision-22.txt:37 我核對過：forward command post in Gorodishche, west of the tractor factory）
- 第 2 句：E2-12 Q2、Q3（decision-22.txt:37：Sixty-second Army's bridgehead was cut in two）
- 第 3 句：E2-12 Q4、Q5、Q7
- 第 4 句：E2-12 Q6

##### 24 red-october（10-23）

- 第 1 句：E2-13 Q1；第 2 句：E2-13 Q2（decision-22.txt:57 我核對過：at nightfall, had a spearhead on the Volga）
- 第 3 句：E2-13 Q3（defeat-3.txt:122 我核對過：greater part of the ruin that formerly had housed the municipal bakery）

##### 25 last-assault（11-11）

- 第 1 句：E2-15 Q1；第 2 句：Q2；第 3 句：Q3；第 4 句：Q4、Q5
- 備註：「柳德尼科夫」「工兵營」報告都說來源沒有，不寫（見「我拿不準的地方」）。

##### 26 uranus-prepared（11-13）

- 第 1 句：E2-14 Q1、Q2、Q3
- 第 2 句：E2-14 Q5、Q6
- 第 3 句：E2-14 Q8、Q9
- 第 4 句：E2-16 Q1、Q2、Q7、Q8
- 備註：希特勒 11 月 2 日的處置（E2-16 Q4–Q6）、第 48 裝甲軍司令部 10 日調動（Q9）、魏克斯 12 日要擠出 1 萬人（Q10，decision-22.txt:111 我核對過）、第 22 裝甲師 16 日（Q12）都沒有寫進 summary，只在 certaintyNote 提到有出入。
- 第 4 句裡的「司令部對側翼的擔憂」：E2-16 Q7。

##### 27 uranus-north（11-19）

- 第 1 句：E3-01 Q1、Q2；第 2 句：Q3；第 3 句：Q4、Q5（decision-22.txt:155 我核對過：about three miles / thirteen to fourteen miles）；第 4 句：Q6、Q7
- certaintyNote：E3-01「與候選說法不同的地方」；Q2 與 E3-01 備註「兩書沒有寫到方面軍歸屬」

##### 28 uranus-south（11-20）

- 第 1 句：E3-02 Q1；第 2 句：Q2（人名與番號：decision-22.txt:159 我核對過：Fifty-seventh Army, Tolbukhin；Fifty-first Army, Trufanov）；第 3 句：Q3
- certaintyNote：E3-02 Q4、「與候選說法不同的地方」

##### 29 paulus-headquarters（11-21）

- 第 1 句：E3-03 Q1（貝格霍夫：decision-22.txt:196 我核對過）；第 2 句：Q2；第 3 句：Q3（蘇軍坦克在西面草原：decision-22.txt:199 我核對過）；第 4 句：Q4、Q5
- certaintyNote：E3-03「與候選說法不同的地方」(1)(2)(3)

##### 30 kalach-bridge（11-22）

- 第 1 句：E3-04 Q1、Q4；第 2 句：Q2、Q5；第 3 句：Q3（decision-22.txt:208 我核對過：In the strict sense, Paulus' report was not quite correct … southern arm not completed）

##### 31 encirclement（11-23）

- 第 1 句：E3-05 Q1；第 2 句：Q4、Q5
- certaintyNote：E3-05 Q2、Q3、Q6、「與候選說法不同的地方」(1)(2)(3)
- 附註：Q7（損失 28,000 人）沒有寫進 summary。

##### 32 hold-or-break-out（11-22 至 11-24）

- 第 1 句：E3-06 Q1、Q2；第 2 句：E3-06 Q4、Q5 ＋ E3-07 Q1
- 第 3 句：E3-07 Q2、Q3、Q4；第 4 句：E3-06 Q8、Q9、Q10
- 第 5 句：E3-06 Q6、Q7（里希特霍芬 25 日、賽德利茨對保盧斯、26 日希特勒致曼斯坦信、27 日蔡茨勒：沒寫）
- certaintyNote：E3-06「與候選說法不同的地方」(1)；E3-07「與候選說法不同的地方」(1)(2)

##### 33 army-group-don（11-27）

- 第 1 句：E3-08 Q1；第 2 句：Q2、Q3、Q4；第 3 句：Q5、Q6、Q7
- 第 4 句：E3-08 Q8 ＋ defeat-3.txt:289（我核對過：on 26 November in a personal letter to Manstein again asked permission to act at his own discretion）
- certaintyNote：E3-08「與候選說法不同的地方」

##### 34 chir-front（11-28 至 12-03）

- 第 1 句：E3-09 Q1、Q2；第 2 句：Q3；第 3 句：Q4；第 4 句：Q5（decision-23.txt:33 我核對過：forcing Manstein to commit the three divisions for XXXXVIII Panzer Corps … drop the corps out of WINTERGEWITTER）、Q6
- certaintyNote：E3-09 Q10、Q11、「與候選說法不同的地方」(1)(3)、Q7 與 Q8
- 日期處理：E3-09 採用日期是 12-03，但清單 #34 排在 #35（12-01 起）之前，為了不破壞事件依起始日排序，起日取 11-28（Q3 的蘇軍兵力配置日），迄日 12-03。

##### 35 airlift（12-01 至 12-23）

- 第 1 句：E3-15 Q1、Q2、Q12；第 2 句：Q6、Q3、Q4、Q7；第 3 句：Q9、Q10
- certaintyNote：E3-15「與候選說法不同的地方」(1)(2)(3)、Q11（皮托姆尼克失守日見 pitomnik 事件）
- 說明：SPEC 要求「300 噸」「戈林答應的數字與第 6 集團軍要的數字」照 E3-06、E3-15 引文；保盧斯要的 550 噸取自 Q7。第 2 句的 Q5（11 月 29 日起飛數）沒寫。
- 說明：三句。

##### 36 winter-storm（12-12）

- 第 1 句：E3-10 Q1、Q2；第 2 句：Q7、Q3；第 3 句：Q4；第 4 句：Q5、Q6

##### 37 little-saturn（12-16）

- 第 1 句：E3-11 Q1（decision-23.txt:120 我核對過：The next day, Third Guards Army, under General Leytenant D. D. Lelyushenko, joined them）
- 第 2 句：E3-11 Q4、Q3；第 3 句：E3-11 Q6
- certaintyNote：E3-11 Q2、Q7、「與候選說法不同的地方」(1)(2)

##### 38 myshkova（12-19 至 12-23）

- 第 1 句：E3-12 Q1、Q2；第 2 句：Q3、Q4、Q5、Q6；第 3 句：Q7；第 4 句：Q9、Q10；第 5 句：Q15（decision-23.txt:164）＋ 曼斯坦「That authority I cannot give today」（E3 表「來源有、清單沒有」，decision-23.txt:160 我核對過）
- certaintyNote：E3-12 Q12、Q8、Q11、「與候選說法不同的地方」(2)(3)

##### 39 tatsinskaya（12-24）

- 第 1 句：E3-13 Q1、Q2；第 2 句：Q5（decision-23.txt:138 我核對過）；第 3 句：Q4（decision-23.txt:140 我核對過：early the next morning）；第 4 句：Q3
- certaintyNote：E3-13「與候選說法不同的地方」(1)(2)(3)

##### 40 kotelnikovo-retaken（12-24 至 12-29）

- 第 1 句：E3-14 Q1、Q2；第 2 句：Q3、Q4；第 3 句：Q5、Q6、Q7；第 4 句：Q8
- certaintyNote：E3-14「與候選說法不同的地方」(1)(2)(3)；阿克賽河座標：E3-14 座標表與部隊位置表 decision-23.txt:49（Zalivskiy 奪橋）

##### 41 ultimatum（01-08 至 01-09）

- 第 1 句：E4-01 Q5、Q6；第 2 句：E4-01 Q10、Q11、Q9、Q7、Q8
- 第 3 句：E4-02 Q1、Q2；第 4 句：E4-02 Q3（decision-24.txt:21 我核對過：OKW 3 月 2 日…是「3 February」公報全文）
- certaintyNote：E4-02「與候選說法不同的地方」；E4-01「與候選說法不同的地方」；E4-01 Q12（七個集團軍名單）；212,000：E4-12 Q13
- 備註：3 日期處理——事件日期照 SPEC 為 01-08 至 01-09（最後通牒），第 1、2 句的 1 月 1 日、1 月 6／10 日是背景，已在句中寫明日期。

##### 42 ring（01-10）

- 第 1 句：E4-03 Q1（decision-23.txt:260 我核對過：Rokossovskiy was with General Batov, commander of Sixty-fifth Army, at the latter's command post）
- 第 2 句：E4-03 Q2；第 3 句：E4-03 Q3；第 4 句：E4-03 Q4、Q5

##### 43 pitomnik（01-12 至 01-17）

- 第 1 句：E4-04 Q1、Q2；第 2 句：Q3；第 3 句：Q4、Q5；第 4 句：Q6、Q7 ＋ E4-05 Q6（七天用完，decision-23.txt:280）
- certaintyNote：E4-04 Q8、Q9、「與候選說法不同的地方」（含報告作者的判斷，我已標明是報告作者的判斷）

##### 44 final-assault（01-22）

- 第 1 句：E4-05 Q1、Q2、Q3；第 2 句：E4-06 Q4、Q5（僅 Defeat）
- 第 3 句：E4-06 Q1、Q2；第 4 句：E4-07 Q1、Q2、Q3（decision-23.txt:291 我核對過電文全文）、Q10；第 5 句：E4-07 Q4、Q5、Q11（decision-23.txt:295–297 我核對過：If possible, the size of the fortress is to be reduced）
- certaintyNote：E4-05 Q4、Q5（保盧斯紐倫堡說法）、E4-06「與候選說法不同的地方」、E4-07「與候選說法不同的地方」

##### 45 pocket-split（01-26）

- 第 1 句：E4-08 Q1、Q2；第 2 句：E4-08 Q3；第 3 句：E4-08 Q4
- 備註：第 3 句「第 4 軍（IV Panzer Corps）」：原文寫的是 IV Panzer Corps，專案譯名表只有 IV Corps = 第 4 軍，我照譯名表寫第 4 軍並括號註明原文寫法；請主持人確認這是不是該書筆誤。

##### 46 paulus-surrenders（01-30 至 01-31）

- 第 1 句：E4-09 Q1、Q2；第 2 句：E4-09 Q3、Q6；第 3 句：E4-10 Q1、Q2、Q8；第 4 句：E4-10 Q4
- 第 5 句：E4-10 Q3、Q5（decision-23.txt:319）；第 11 軍的拒絕：Q3
- 備註：第 5 句「第 51 軍與第 8 軍」：E4-10 Q5 的原文是 “VIII Corps had been pushed … where they surrendered the following morning”，報告說上一行有「LI and」；Defeat 把這行誤寫成「LI and VII Corps」。我寫第 51 軍與第 8 軍，依據是 Decision 上一行的「LI and」，報告也是這樣整理。
- certaintyNote：E4-09「與候選說法不同的地方」、Q4、Q5；E4-10「與候選說法不同的地方」與座標表

##### 47 north-pocket（02-02）

- 第 1 句：E4-11 Q1、Q5、Q2；第 2 句：Q3、Q4、Q6；第 3 句：Q7
- 第 4 句：E4-12 Q1、Q2、Q3；第 5 句：E4-12 Q4、Q5、Q6、Q7、Q8
- certaintyNote：E4-11「與候選說法不同的地方」、E4-12「與候選說法不同的地方」、Q15、Q15b、Q16、Q19（保盧斯沒給人數）

#### 缺座標（該事件 places 為空、camera 省略，或個別地點未列入）

- order-227（莫斯科）、don-front（指揮重組）、army-group-don（司令部位置來源未寫）、ultimatum（沒有單一地點）：places 與 camera 都省略，共 4 個事件。
- 個別地點因報告座標表沒有而未放入：貢恰里（Gonchary）、加夫里洛夫卡（Gavrilovka）、雷諾克（Rynok）、水廠、阿克賽河（兩條同名河無法分辨）、工兵營房、馬尼奇運河。

#### 我拿不準的地方

- 第 45 事件（pocket-split）：Ziemke 寫 "IV Panzer Corps"，我照來源寫成「第 4 軍」並在 certaintyNote 註明原文，不確定是否為抄寫錯誤。
- 第 46 事件（paulus-surrenders）：「第 51 軍與第 8 軍」的投降，來源寫 LI 與 VIII Corps（工兵營房一句兩處寫法不同）。
- 第 4 事件：蘇軍側細節轉述自回憶錄，我仍標 confirmed，宿主可考慮改 reported。
- 第 7 事件：8 月 5 日分割兩份報告一致，但其他細節有分歧，我標 disputed。
- 第 26 事件（uranus-prepared）：summary 較長、日期處理較勉強。
- 第 34 事件（chir-front）：日期調成 nov(28)–dec(3)，只為讓 startDay 排序在 airlift（dec(1)）之前。
- 第 12、28 事件：部分地點以市中心座標代表，非精確位置。
- 第 38 事件（little-saturn 附近）：「雷鳴」譯法不確定。
- 第 25 事件（last-assault）：來源沒有明說這是「最後一次」攻擊，標題用語需宿主再查。

#### 報告之間互相矛盾的地方

- E1-03：7 月 18 日 vs 19 日。
- E1-10：8 月 10 日 vs 13 日。
- E1-14：8 月 23 日 vs 24 日。
- E1-16：貢恰里 vs 皮托姆尼克。
- E1-17 與 E2-01：「第 1 突擊集團軍」說法不一致。
- E2-04：德軍抵達伏爾加河的程度。
- E2-06：馬馬耶夫崗由誰據守。
- E2-11：10 月 10 日 vs 9 月下旬。
- E3-05：機械化軍 vs 騎兵軍。
- E3-11：義軍師 12 月 10 日 vs 20 日崩潰。
- E3-12：燃料可行駛 18 vs 12 英里。
- E3-15：300 噸的涵義。
- E4-04：皮托姆尼克 1 月 12 日 vs 16 日失守。
- E4-12：被圍人數 147,000 vs 147,200。
- E4-02：勸降一次 vs 兩次。

#### 第二輪刪掉的句子

第二輪（縮稿）的處理方式：整句刪除或縮短；每個事件列出「原句未逐字留在 events.ts」的句子，一句一行。標「(S)」是 summary，「(N)」是 certaintyNote。縮短過的句子會以「原句」列出，新句子已留在 events.ts。另外：chir-front 的 startDay 改為 dec(3)（單日、移除 endDay），並把陣列照 startDay 重排（don-front 排在 orlovka 之後、hold-or-break-out 排在 kalach-bridge 之後、chir-front 排在 airlift 之後）；因此本檔上半部以第幾個事件稱呼的地方，以 id 為準。

##### don-bend-contact

- (S) 美國陸軍官方戰史記，蘇聯文獻把德軍 7 月 17 日出現在奇爾河當作史達林格勒防禦戰的開始；另一本官方戰史也說，蘇聯史家把這場戰役的起算日定在 7 月 17 日。
- (N) 蘇方以 7 月 17 日為起點，是美國官方戰史轉述蘇聯文獻與蘇聯史家的說法，不是蘇方原件。
- (N) 兩個師的番號來源沒寫。
- (N) 博科夫斯卡亞的座標取今日同名村落，是約略位置。

##### stalingrad-ordered

- (S) 希特勒的大本營 7 月 14 日起移到地圖範圍外的文尼察（Vinnitsa）。
- (S) 美國陸軍官方戰史記，他 7 月 17 日夜給 B 集團軍群的命令要第 6 集團軍已到博科夫斯卡亞的兩個師向東推進，並「朝史達林格勒方向取地」，使蘇軍難以在伏爾加河以西建立防禦。
- (S) 7 月 19 日的命令要保盧斯只留輕兵守頓河，「以大膽的高速突擊奪取史達林格勒」，並從第 4 裝甲集團軍撥給他第 51 軍（三個步兵師）與第 14 裝甲軍（兩個摩托化師、一個裝甲師）。
- (S) 7 月 23 日，第 6 集團軍在奇爾河以東撞上蘇軍的主線；保盧斯同日呈上奪城計畫：在卡拉奇兩側掃到頓河、順勢取得橋頭堡，再以兩側有步兵掩護的裝甲楔形隊形，跨過剩下的 30 英里。
- (N) 改令的日期兩本官方戰史不同：《Moscow to Stalingrad》寫 19 日（註腳記命令日期 19.7.42），《Stalingrad to Berlin》寫 18 日，希特勒把一個步兵軍與第 14 裝甲軍從羅斯托夫以北的集中地抽出交給保盧斯，兩天後第 14 裝甲軍到奇爾河，21 日取得橋頭堡後缺油停住；兩書都沒說依據。
- (N) 後一本把奪城的明確命令與第 24 裝甲軍的撥給綁在 7 月 23 日的指令，前一本寫第 24 裝甲軍司令部與第 24 裝甲師 22 日已轉給第 6 集團軍。
- (N) 第 6 集團軍撞上主線的細節出自德軍日報，來源沒有蘇方數字。
- (N) 地點只標卡拉奇與史達林格勒，命令本身不是在這兩處下的。

##### directive-45

- (S) 陸軍部小冊的寫法是 B 集團軍群在頓河構築防線之外，要向史達林格勒推進，消滅正在那裡集結的蘇軍，並封鎖頓河與伏爾加河之間的走廊。
- (N) 指令的發出地來源沒寫，希特勒的大本營當時在地圖範圍外的文尼察，所以地圖上只標指令針對的史達林格勒，座標是今日伏爾加格勒市中心。
- (N) 25 日是美國官方戰史說的送達日，陸軍部小冊沒寫送達日，也沒有 EDELWEISS、FISCHREIHER 這兩個代號。

##### kalach-counterattack

- (S) 德軍這一側，第 6 集團軍的日報 24 日只寫「鞏固」，因為第 14 裝甲軍的油料用盡；25 日，第 6 集團軍參謀長對 B 集團軍群作戰處長說：「暫時出現某種危機。
- (S) 德軍自稱第 14 裝甲軍在 7 月最後八天打掉 482 輛坦克、整個第 6 集團軍超過 600 輛；官方戰史說蘇方記載證實卡拉奇橋頭堡有強大的坦克部隊，但沒有德軍說的那麼多。
- (S) 另一本官方戰史寫第 6 集團軍缺油、彈藥也快用完而停下，蘇軍最高統帥部則把新組建的第 1、第 4 坦克集團軍投入。
- (N) 蘇軍反擊的日期、番號與坦克數是美國官方戰史轉述莫斯卡連科回憶錄，沒有蘇方原件；德軍打掉的坦克數是德軍自己的數字。
- (N) 缺油的日期只有一本寫 24 日，另一本寫 21 日取得橋頭堡之後缺油，指的是不同階段。

##### order-227

- (S) 原文還提到德軍在冬季撤退之後設立了懲戒連與懲戒營，並問蘇軍「不應向敵人學習嗎」。
- (S) 美國陸軍官方戰史說，蘇聯文獻沒有公布這道命令的全文，全文留在德軍檔案裡；該書引的德軍檔案譯文把懲戒營寫成每營 500 人、懲戒連寫成每集團軍三到五個，與俄文原文不同。
- (N) 數字照俄文原文（維基文庫謄本，附 RGVA 檔案出處）寫；美國官方戰史引的德軍檔案譯文數字不同，兩邊都列在說明裡。
- (N) 簽署地點來源沒寫，不放座標。

##### hoth-turns-northeast

- (S) 陸軍部小冊把這道命令記為 7 月 31 日哈爾德發給 A、B 兩個集團軍群，8 月 1 日起第 4 裝甲集團軍轉入史達林格勒方向的作戰。
- (S) 另一本官方戰史寫希特勒命令霍特在齊姆良斯卡亞轉向，沿頓河東岸從南面打史達林格勒，距離 120 英里。
- (S) 8 月 1 日，第 4 裝甲集團軍從齊姆良斯基與列蒙特納亞轉向東北；兩天後，在科捷利尼科沃附近俘獲數列滿載蘇軍的運兵列車，先遣隊到達史達林格勒東南 60 英里的阿克賽河，遇上第 64 集團軍代理司令楚伊科夫用該集團軍部隊與若干預備師編成的史達林格勒方面軍南集群。
- (N) 發令的人，兩本官方戰史寫希特勒，陸軍部小冊寫哈爾德，應是同一道陸軍總司令部的命令。
- (N) 「沿鐵路」之說來源沒有；來源只寫轉向東北與越過薩爾斯克到史達林格勒的鐵路。
- (N) 齊姆良斯卡亞的座標取今日齊姆良斯克，舊址是否被水庫淹沒沒有核實；兩處座標都是約略位置。

##### southeast-front

- (S) 美國陸軍官方戰史轉述葉廖緬科的回憶錄：8 月 1 日夜，史達林告訴他要把史達林格勒方面軍分成史達林格勒方面軍與東南方面軍；次日他在總參謀部得知，兩個方面軍的分界線從卡拉奇到流經市區中央的察里察河。
- (S) 戈爾多夫的史達林格勒方面軍有第 63、第 21、第 62 集團軍與第 4 坦克集團軍；葉廖緬科的東南方面軍有第 64、第 57、第 51 集團軍，以及從統帥部預備隊調出的近衛第 1 集團軍。
- (S) 之後兩個方面軍合歸葉廖緬科指揮：一本官方戰史作 8 月 10 日他接掌、赫魯雪夫任兩個方面軍的政治委員，另一本與蘇聯《第二次世界大戰史》作 13 日。
- (N) 8 月 5 日分設兩本官方戰史一致；兩個方面軍統一指揮的日期不同：《Moscow to Stalingrad》寫葉廖緬科 8 月 10 日接掌，《Stalingrad to Berlin》與蘇聯《第二次世界大戰史》（經前一書的註腳轉述）寫 13 日，後一本另寫 10 日統帥部讓史達林格勒方面軍隸屬東南方面軍司令部。
- (N) 正式命令的日期來源沒有。

##### kalach-pocket

- (S) 另一本官方戰史寫 7 日結束前被包圍的是第 62 集團軍與第 1 坦克集團軍的前出部隊。
- (S) 莫斯卡連科的說法是，第 1 坦克集團軍司令部 7 日把部隊交給第 62 集團軍。
- (N) 被圍的是第 62 集團軍的「主力」還是「前出部隊」，兩本官方戰史寫法不同。
- (N) 蘇方的損失數字沒有。
- (N) 口袋的位置來源只寫卡拉奇以西，座標只標卡拉奇，是約略位置。

##### don-bend-cleared

- (S) 近衛第 1 集團軍的莫斯卡連科 16 日把五個師中的第一個送過河，18 日重建了從克列緬斯卡亞到西羅京斯卡亞、長 20 英里的橋頭堡。
- (S) 這兩處橋頭堡（另一處在謝拉菲莫維奇）7 月 24 日就已存在；官方戰史說保盧斯後來沒能消除它們，蘇軍反而大幅擴大。
- (N) 近衛第 1 集團軍是「重建」橋頭堡，不是一直保住；各師的番號來源沒寫。

##### don-crossing

- (S) 另一本官方戰史把 21 日寫成第 14 裝甲軍「突出」，並說三天內向前衝到城北的伏爾加河，沒有提到韋爾佳奇。
- (N) 日期 8 月 21 日兩書一致；是哪支部隊在 21 日渡河，兩書寫法不同，這裡採《Moscow to Stalingrad》。
- (N) 蘇軍當面是哪支部隊來源沒寫。

##### volga-reached

- (S) 陸軍部小冊同樣記，23 日清晨第 6 集團軍一個軍渡過頓河，到達史達林格勒北面的伏爾加河。
- (N) 《Moscow to Stalingrad》與陸軍部小冊都記 8 月 23 日；《Stalingrad to Berlin》寫 21 日突出、三天後到伏爾加河，等於 24 日，並說該軍在河邊形成刺蝟陣地。
- (N) 到達的確切地點來源只寫「城北的伏爾加河」，所以地圖上標出發點韋爾佳奇與史達林格勒市中心，座標是約略位置。
- (N) 是哪個師衝在最前面、是否到雷諾克，這幾本讀過的來源都沒寫，不寫。

##### wietersheim

- (N) 保盧斯回覆的時刻來源沒寫。

##### armies-link-up

- (S) 31 日，第 4 裝甲集團軍乾淨地脫離卡爾波夫卡，魏克斯命令保盧斯與霍特在史達林格勒正東的皮托姆尼克會合。
- (S) 另一本官方戰史寫 9 月 2 日夜第 62、第 64 集團軍退到史達林格勒的內層防線，兩個德軍集團軍則在次日於皮托姆尼克附近接觸。
- (N) 貢恰拉與加夫里洛夫卡的座標沒有查到，不放；皮托姆尼克與沃羅波諾沃的座標是今日位置，是約略位置。
- (N) 來源沒有寫霍特「從阿布加涅羅沃改向西北」，不寫。

##### northern-counterattack

- (S) 另一本官方戰史說，近衛第 1、第 24、第 66 集團軍倉促部署，準備不足，但分量足以讓第 6 集團軍忙了好幾天；史達林要朱可夫隔天再試。
- (N) 《Moscow to Stalingrad》同一段後文把中間的集團軍寫成「第 1 突擊集團軍」，三個集團軍裡沒有它，是該書前後不一，這裡不用。
- (N) 反擊的起點村名來源沒寫，地圖只標史達林格勒，座標是今日市中心，是約略位置。

##### kuporosnoye

- (S) 另一本官方戰史把這一段寫成 9 月 8 日到 10 日三天內，第 4 裝甲集團軍以一個摩托化營為先鋒楔入到河，該營又花了五天才在河邊站穩，崔可夫的第 62 集團軍「實際上」被孤立在史達林格勒橋頭堡。
- (N) 兩本官方戰史的日期一致，範圍不同：一本寫 10 日早晨到河，另一本寫 8 至 10 日三天；站穩所花的時間，一本寫「四天混戰」，另一本寫「五天才站穩」。
- (N) 到河的確切時刻只有「10 日早晨」。
- (N) 座標取今日 Купоросный 條目的座標，視為當年的庫波羅斯諾耶是推定，是約略位置。

##### chuikov

- (S) 另一本官方戰史也寫崔可夫是第 62 集團軍司令，但沒有寫任命的日期。
- (N) 簡報地點來源沒寫，座標只用史達林格勒市中心定位，是約略位置。

##### city-assault

- (S) 另一本官方戰史把 13 日寫成第 6 集團軍攻入市中心、越過馬馬耶夫崗、到達離河三分之一英里的第一車站，並說第 6 集團軍的部隊花了一週才從車站推到河邊。
- (N) 德軍到河的程度兩本官方戰史寫法不同：《Moscow to Stalingrad》寫 14 日 15 時在自來水廠到河、天黑前占近一英里河岸；《Stalingrad to Berlin》寫從車站推到河邊花了一週。
- (N) 「主車站」與「第一車站」是不是同一座，官方戰史沒說；座標取今日 Волгоград-1 站，是約略位置。
- (N) 自來水廠沒有查到座標，不放。
- (N) 察里察河的座標是條目標示點，不一定是河口。
- (N) 主車站易手五次是官方戰史轉述蘇聯戰史。

##### thirteenth-guards

- (S) 另一本官方戰史只寫此後馬馬耶夫崗與車站的戰鬥激烈到難分誰攻誰守。
- (N) 馬馬耶夫崗在 15 日之後歸誰，德蘇說法不同，《Moscow to Stalingrad》並列兩說、沒有裁決，這裡不寫成明確的易手結果。
- (N) 渡河是 14 日夜，由上下文推出，登陸點來源沒寫；近衛第 13 師只見於《Moscow to Stalingrad》，另一本官方戰史沒有提到。
- (N) 座標：馬馬耶夫崗取條目座標，渡河以史達林格勒市中心定位，都是約略位置。

##### centre-secured

- (N) 座標取紅場（今陣亡戰士廣場）條目的座標，是約略位置。

##### don-front

- (S) 另一本官方戰史寫了同樣的改組，沒有寫日期。
- (N) 羅科索夫斯基到任的日期兩書都沒單獨寫。
- (N) 日期出自美國官方戰史轉述蘇聯出版的戰史。

##### orlovka

- (S) 」另一本官方戰史寫保盧斯 6 日暫時停止進攻，有一個師的步兵營平均只剩 3 名軍官、11 名士官和 62 名士兵；官方戰史也記，希特勒同日重申完全佔領史達林格勒是 B 集團軍群最重要的任務。
- (N) 兩本官方戰史對 10 月 6 日的日期一致。
- (N) 「突出部」一詞來源沒有，只寫奧爾洛夫卡。
- (N) 奧爾洛夫卡的座標取今日同名村落，視為同一地是推定；兩座工廠的座標取俄文維基百科條目的座標，都是約略位置。

##### rumanian-third-army

- (S) 另一本官方戰史寫，9 月底羅馬尼亞第 3 集團軍上來接管第 6 集團軍在頓河以西的防線，保盧斯開始把全部重心東移。
- (S) 陸軍部小冊記，該集團軍進駐頓河沿線、位於義大利第 8 集團軍與德軍第 6 集團軍之間；9 月 24 日，羅馬尼亞人向陸軍總司令部作戰處指出，他們要以 69 個營守 105 英里的正面。
- (N) 接防的時間兩本官方戰史不同：一本寫 10 月 10 日接管霍皮奧爾河以東，另一本寫 9 月底上來接管；也可能是「到達」與「逐段接防」的不同階段，來源沒有說明。
- (N) 防區從哪裡到哪裡，來源沒有寫地名，所以地圖只標謝拉菲莫維奇橋頭堡所在的謝拉菲莫維奇，座標取今日同名城鎮，是約略位置。

##### tractor-factory

- (S) 另一本官方戰史寫，德軍 14 日重新發動進攻，第二天拿下北區的拖拉機廠並到達伏爾加河，把橋頭堡一分為二。
- (N) 兩本官方戰史的日期一致。
- (N) 座標取俄文維基百科與維基數據條目的座標，是約略位置。

##### red-october

- (N) 座標取俄文維基百科與維基數據條目的座標，是約略位置。

##### last-assault

- (N) 被切斷的蘇軍師的名稱，來源沒寫。
- (N) 11 月 11 日這次進攻有沒有用到工兵營，來源也沒寫。
- (N) 座標取俄文維基百科條目的座標，是約略位置。

##### uranus-prepared

- (S) 據朱可夫自述（美國陸軍官方戰史轉述），9 月 12 日他與華西列夫斯基、史達林討論如何打破德軍第 6 集團軍對伏爾加河以北的控制；9 月 27 或 28 日，他們回到莫斯科，呈上標在地圖上的反攻構想，史達林在上面寫下「Approved」並簽名。
- (S) 另一本官方戰史寫，10 月 4 日朱可夫與華西列夫斯基代表蘇軍最高統帥部主持會議，啟動史達林格勒反攻的規畫；10 月 28 日，瓦圖京的西南方面軍司令部前調，接管蘇軍第 6、近衛第 1、第 63、第 5 坦克與第 21 集團軍。
- (S) 各方面軍司令直到 10 月中才被告知「天王星」（URANUS）的機密；11 月 13 日，朱可夫與華西列夫斯基向政治局與最高統帥部說明「天王星」。
- (S) 德軍陸軍總司令部的東線外軍處 10 月 31 日判斷謝拉菲莫維奇橋頭堡的活動不是大規模攻擊的前兆，11 月 6 日仍確信蘇軍的主攻會在中央集團軍群；12 日，B 集團軍群、第 6 集團軍與第 4 裝甲集團軍的司令部對頓河側翼的擔憂升高，外軍處也認為必須考慮蘇軍近期攻擊羅馬尼亞第 3 集團軍、切斷通往史達林格勒的鐵路。
- (N) 兩說不一定矛盾，但日期不同。
- (N) 9 月的部分是蘇方的說法，經美國官方戰史轉述，不是蘇方原件。
- (N) 史達林批准 19 日與 20 日兩個進攻日期，來源沒寫，不寫。
- (N) 討論、批准與說明都在莫斯科，在地圖範圍外，所以地圖標的是頓河北側的謝拉菲莫維奇與克列茨卡亞，座標取今日同名聚落，只是防線一帶的參考，來源沒說這就是進攻的起訖點。
- (N) 德方的處置（第 48 裝甲軍司令部 10 日調入羅馬尼亞第 3 集團軍區、魏克斯 12 日要保盧斯擠出 1 萬人、16 日決定調第 22 裝甲師）兩本官方戰史寫法有出入，這裡不寫進說明。

##### uranus-north

- (S) 8 時 50 分，第 5 坦克集團軍的第一梯隊步兵（近衛步兵第 14 師、近衛步兵第 47 師，與步兵第 119 師、步兵第 124 師）出擊。
- (S) 另一本官方戰史也寫，蘇軍 1942 年 11 月 19 日在史達林格勒開始攻勢，第 5 坦克集團軍與第 21 集團軍對羅馬尼亞第 3 集團軍投入步兵。
- (N) 讀過的來源沒有寫這幾個集團軍分屬哪個方面軍，這裡不寫。

##### uranus-south

- (S) 另一本官方戰史也寫，次日（即 20 日）第 57、第 51 集團軍在別克托夫卡橋頭堡以南突破羅馬尼亞第 6 軍的防線。
- (N) 官方戰史寫被突破的是羅馬尼亞第 6 軍，沒有寫它當時隸屬羅馬尼亞第 4 集團軍。
- (N) 另一本的「次日」是由上文的 19 日推出 20 日。

##### paulus-headquarters

- (S) 另一本官方戰史寫了同樣的命令與同樣的撤離，地名拼作 Golubinskaya，時間寫作「將近正午」。
- (N) 讀過的來源沒有寫「希特勒令保盧斯回到包圍圈內」，這裡不寫；官方戰史寫的是 22 日上午保盧斯自己飛進包圍圈，見下一個事件。
- (N) 戈盧賓斯基兩本書的拼法不同（Golubinskiy、Golubinskaya），座標取 OpenStreetMap 上的 Голубинская 村；下奇爾斯卡亞取今址，1952 年水庫與此處的關係沒查；兩處都是約略位置。

##### kalach-bridge

- (N) 古姆拉克的座標是古姆拉克車站，機場舊址沒有另查到，這裡以車站近似，是約略位置。

##### encirclement

- (N) 在蘇維埃茨基會師的對象，兩本官方戰史寫法不同：《Moscow to Stalingrad》寫機械化第 4 軍，《Stalingrad to Berlin》寫「第 4 騎兵軍」（IV Cavalry Corps）；前一本在 11 月 20 日一段把第 51 集團軍的機動部隊寫成機械化第 4 軍與坦克第 4 軍，這裡採前一本，但需要另一個來源確認，不是定論。
- (N) 來源只寫軍的番號，沒有寫方面軍。
- (N) 《Moscow to Stalingrad》的註腳引蘇聯戰史說第 6 集團軍兵力 250,000，那是 1943 年初的數字，不是合攏當時的人數；12 月 18 日的 246,000 也不是。
- (N) 蘇維埃茨基的座標取今日皮亞蒂莫爾斯克（Пятиморск）一帶，與官方戰史寫的「渡頓河後再十英里」不完全吻合，是約略位置。

##### hold-or-break-out

- (S) 11 月 22 日，保盧斯電告：若南面建不起防線，唯一的辦法是放棄史達林格勒、撤出北面戰線、把集團軍集中起來向西南朝第 4 裝甲集團軍突圍，並要求授予自由裁量權。
- (S) 23 日深夜，他發出第二次呼籲，附上他的五位軍長都同意他判斷的說法，魏克斯另發電報支持；同一夜，賽德利茨認為突圍不可避免、必須讓希特勒面對既成事實，開始把第 51 軍幾個師從包圍圈東北端往後撤。
- (S) 24 日早上，希特勒要求提出關於第 51 軍後撤的完整報告，並禁止再有違反《作戰命令第 1 號》的行動；魏克斯辯稱部隊只是撤到預備陣地以騰出一個師，希特勒卻反而把整個北面防線交給賽德利茨，要他負責守住包圍圈這一側。
- (S) 希特勒 24 日一早已做出決定，沒有等曼斯坦的意見：命令保盧斯把西北與西南面防線稍向內收，然後守住包圍圈，並承諾空運補給；戈林保證空軍每天能運 600 噸，蔡茨勒對此強烈表示懷疑，希特勒沒有採納。
- (S) 24 日早上曼斯坦到魏克斯處，魏克斯說第 6 集團軍的陣地守不住；曼斯坦同意突圍是最安全的路，但表示「目前」不贊成 B 集團軍群主張的立即突圍。
- (N) 五位軍長的名單來源沒寫。
- (N) 蔡茨勒只寫「強烈表示懷疑」戈林的空運承諾，來源沒有寫他反對固守。
- (N) 賽德利茨後撤的日期是從「夜裡」承接 23 日深夜的呼籲推出，約在 23 日夜到 24 日凌晨。
- (N) 賽德利茨 25 日致第 6 集團軍的文件只在註腳列了檔案編號，內文沒有取得，不寫。

##### army-group-don

- (S) 集團軍群 11 月 27 日正式啟動，曼斯坦當天得知更多內情；另一本官方戰史也寫他 27 日接任司令、20 日成立。
- (S) 曼斯坦在 24 日的估計是：突圍是最安全的路，固守極為危險，但他「目前」不贊成立即突圍；他相信只要承諾的增援到位，12 月初就可以展開解圍，若解圍的部隊集結不了，突圍仍可能成為必要。
- (S) 另一本官方戰史寫，保盧斯 26 日在給曼斯坦的私人信件中再度請求授權，曼斯坦知道希特勒的想法，沒有回覆。
- (N) 來源是 20 日下令成立、27 日正式啟動，所以事件日期用 27 日，不寫成 27 日成立。
- (N) 集團軍群的司令部所在地，讀過的來源沒寫，所以不放座標。

##### chir-front

- (S) 11 月底，在頓河集團軍群的正面，第 17 軍守著奇爾河北段，羅馬尼亞第 3 集團軍守著南面直到奇爾河與頓河匯流處；官方戰史說羅馬尼亞第 3 集團軍名存實亡，司令部由德軍參謀軍官坐鎮，防線由一支拼湊的德軍小部隊守著。
- (S) 官方戰史引的數字是，到 11 月 28 日蘇軍集中了 94 個師與旅對付第 6 集團軍，只有 49 個單位對付第 4 裝甲集團軍與羅馬尼亞第 3 集團軍。
- (S) 12 月 1 日，第 48 裝甲軍由第 4 裝甲集團軍指揮，要從奇爾河下游的一個小橋頭堡向卡拉奇發動次要攻擊。
- (S) 12 月 3 日，蘇軍西南方面軍在羅馬尼亞第 3 集團軍的戰區再度沿奇爾河活動，迫使曼斯坦把第 48 裝甲軍的三個師投入那裡，等於讓該軍退出「冬季風暴」；另一本官方戰史也寫 12 月 3 日蘇軍沿奇爾河活動。
- (N) 霍利特的集團軍級支隊（Armeeabteilung Hollidt）12 月 24 日才由第 17 軍參謀部成立，11 月底到 12 月初還不存在，所以這裡不寫它。
- (N) 12 月 3 日蘇軍進攻的主力是不是第 5 坦克集團軍，官方戰史沒寫，只在 12 月 13 日一段點名第 5 坦克集團軍與突擊第 5 集團軍。
- (N) 94 與 49 是官方戰史引用的數字，不是蘇方公布的數字。

##### airlift

- (N) 70 噸與 90 噸不是同一個口徑：前者是 12 月 10 日前後第 6 集團軍的自報平均，後者是事後算出的 12 月 1 日到 23 日平均。
- (N) 讀過的來源沒有 12 月皮托姆尼克的具體運量，它在來源裡是在 1 月失守時才被提到。
- (N) 座標取維基數據的機場條目，塔欽斯卡亞與莫羅佐夫斯克是以機場條目與城鎮座標近似，都是約略位置。

##### winter-storm

- (S) 另一本官方戰史也寫 12 月 12 日早晨出擊，並推估雙方的兵力大致相當。
- (N) 官方戰史寫第 6、第 23 裝甲師在 12 月 1 日時「正在路上」，沒有逐師寫 12 日出擊時的編成。
- (N) 兩本官方戰史的日期一致。

##### little-saturn

- (S) 另一本官方戰史也寫，蘇軍第 6 集團軍突破了諾瓦亞卡利特瓦以東的義大利防線，掃開了擋在路上的一個義大利軍。
- (N) 突破那一句沒有寫方面軍的名稱，這裡不寫方面軍。
- (N) 義大利的 Celere 與 Sforzesca 兩個師崩潰的日期兩本官方戰史不同：《Moscow to Stalingrad》作 20 日，《Stalingrad to Berlin》作「10 日」，後者可能是印刷錯誤，但沒有第三個來源核對，兩個日期都不寫進說明。
- (N) 這個座標只有維基數據的條目，伺服器查詢被擋，是約略位置。

##### myshkova

- (S) 12 月 19 日，第 57 裝甲軍甩開膠著，衝到梅什科瓦河，離包圍圈 35 英里（約 56 公里）；另一本官方戰史也寫 35 英里。
- (S) 曼斯坦同日向希特勒表示，他相信唯一的辦法是令第 6 集團軍突圍，一邊逐步收縮北面與史達林格勒市區的防線，一邊向南面的第 57 裝甲軍推進，並通知保盧斯準備「雷鳴」（DONNERSCHLAG）行動，也就是突圍。
- (S) 12 月 21 日，第 6 集團軍參謀長施密特回答說，集團軍可以在 24 日開始，但如果頭幾次損失很大，之後撐不了多久；他與保盧斯都把撤出視為在絕對必要之前要避免的絕望之舉。
- (N) 燃料有兩個數字，是不同的人在不同的日子說的，不是兩本書互相矛盾：希特勒 19 日聽說集團軍的車只夠走 18 英里，兩本官方戰史都這樣寫（`decision-23.txt:65–69`、`defeat-3.txt:359`）；施密特 21 日說現有的油只夠走 12 英里，只有《Stalingrad to Berlin》寫（`defeat-3.txt:361`）。事件的摘要兩個都沒有寫；導覽第 15 站用了 19 日的 18 英里。（2026-12-06 主持人重讀兩處原文後改寫；原先寫成「兩本官方戰史不同」是錯的。）
- (N) 保盧斯與施密特沒有動，來源給的是補給與授權的條件，不是單純燃料不足。

##### tatsinskaya

- (S) 12 月 24 日，近衛第 1 集團軍把一支前鋒推到塔欽斯卡亞，近衛第 3 集團軍進到莫羅佐夫斯克的砲程內；另一本官方戰史寫成瓦圖京把前鋒推到塔欽斯卡亞。
- (N) 官方戰史寫的是 24 日，不是 23 日。
- (N) 衝到塔欽斯卡亞的蘇軍坦克軍的番號，以及機場有沒有被佔，讀過的來源都沒寫，這裡不寫；官方戰史只說曼斯坦要「奪回」塔欽斯卡亞的空運基地。
- (N) 被抽走的是第 11 裝甲師，來源沒有寫第 6 裝甲師被抽走。
- (N) 塔欽斯卡亞與莫羅佐夫斯克的座標取今日城鎮，是約略位置。

##### kotelnikovo-retaken

- (S) 12 月 24 日，馬利諾夫斯基的近衛第 2 集團軍把第 57 裝甲軍逼回阿克賽河；另一本官方戰史說，這個集團軍是史達林格勒方面軍趕到梅什科瓦河的。
- (S) 27 日，在第 57 裝甲軍東翼的羅馬尼亞第 7 軍崩潰，陷入混亂後退；28 日午後，霍特讓第 57 裝甲軍經科捷利尼科沃撤到薩爾河，另一本官方戰史寫成「從科捷利尼科沃」撤到薩爾河。
- (N) 官方戰史只寫第 57 裝甲軍退到阿克賽河，沒有寫在河的哪一側。
- (N) 撤退是「經過」還是「從」科捷利尼科沃，兩本寫法不同，不影響 29 日收復。
- (N) 阿克賽河的座標取扎利夫斯基（Zalivskiy，第 57 裝甲軍 12 月 13 日在那裡奪橋）所在的聚落，只是河上的一個參考點，是約略位置。

##### ultimatum

- (S) 「指環」（KOLTSO）原定 1 月 6 日開始、七天完成，延到 1 月 10 日；計畫改為分階段推進，沃羅諾夫被派為蘇軍最高統帥部駐頓河方面軍的代表。
- (S) 德國國防軍最高統帥部 2 月 3 日的公報說：「敵人兩次要求投降都被光榮地拒絕了。
- (N) 遞交的日期兩書都沒有直接寫，1 月 8 日與 9 日是由「指環」開始前的「前兩天」推得；通牒的內容、條件與遞交的人兩書都沒寫。
- (N) 官方戰史只說三個集團軍轉交，沒有逐一點名，這裡不寫番號。
- (N) 這是指揮機構與文書往來的事，沒有單一地點，所以不放座標。

##### ring

- (N) 「馬里諾夫卡突出部」這個說法兩本官方戰史都沒有，只稱西面的「鼻子」，所以不用這個地名。
- (N) 卡爾波夫斯卡亞站的座標取俄文維基百科條目的座標欄位，是約略位置，只作西面進攻方向的參考。

##### pitomnik

- (S) 1 月 15 日，第 65、第 21 集團軍（北面加第 24 集團軍，南面加第 57、第 64 集團軍）突破羅索什卡一線。
- (N) 候選說法的「14 日」來源沒有。
- (N) 查證報告的作者認為，依《Moscow to Stalingrad》的時序，12 日夜德軍才剛退到皮托姆尼克以西的羅索什卡河，15 日才被突破，所以 12 日失守與它互相牴觸，傾向 16 日；這是報告作者的判斷，不是來源寫的，這裡兩說並列。
- (N) 座標取維基數據條目的座標，是約略位置。

##### final-assault

- (S) 「指環」的最後階段 1 月 22 日開始：第 57 集團軍的步兵從西南沿鐵路以三英里寬的正面壓進，在沃羅波諾沃車站突破，高舉戰旗向東進入史達林格勒。
- (N) 古姆拉克失守的日期只有《Stalingrad to Berlin》寫（由「次一夜」推得 20 至 21 日夜），《Moscow to Stalingrad》沒有寫古姆拉克失守；候選說法的 22 至 23 日兩書都沒有。
- (N) 蘇軍「重整四天」只見於《Moscow to Stalingrad》。
- (N) 保盧斯的電報沒有明說請求投降，問的是該給部隊什麼命令，希特勒回電的措辭兩書相同。
- (N) 保盧斯 1946 年在紐倫堡說，約 1 月 20 日報告之後，最高統帥部回電「投降不可能」（Capitulation is impossible），他沒有說是哪一天，措辭也與官方戰史的 22 日電文不同，這是他個人事後的說法，不與 22 日電文合併。
- (N) 曼斯坦與蔡茨勒在 1 月對投降的態度、「史達林格勒斯基機場」，讀過的來源都沒寫。
- (N) 古姆拉克的座標取古姆拉克車站，機場舊址在車站與今機場之間，是約略位置。

##### pocket-split

- (S) 《Moscow to Stalingrad》另寫，守南線的第 4 軍（該書寫作 IV Panzer Corps）同一天被蘇軍從南面渡過察里察河的攻勢消滅。
- (N) 兩本官方戰史只寫馬馬耶夫崗，沒有寫「紅十月新村」，會師地點用馬馬耶夫崗。
- (N) 主車站取今日伏爾加格勒 1 站的座標，「Ziemke 的 Railroad Station I 就是此站」是查證報告作者的推斷，兩書沒寫。
- (N) 拖拉機廠與主車站的座標取俄文維基百科條目的座標欄位，是約略位置。

##### paulus-surrenders

- (S) 」一小時後，第 6 集團軍的最後一份電報是：「我們在銷毀〔設備〕。
- (N) 晉升在 30 日是由「被俘的前一天」推得；兩書沒寫晉升的時刻、通知方式與頒布者，「希特勒晉升」是間接寫出的。
- (N) 向誰、哪一支蘇軍部隊投降，保盧斯被俘的確切時刻與地點，兩書都沒寫，只有 6 時 15 分的電報與一小時後的最後電報；工兵營房的位置來源沒寫，不放座標。
- (N) 保盧斯 1946 年在紐倫堡說他「必須接受授予我的這個頭銜」，晉升之後沒有發電報道謝，這是他個人事後的說法。
- (N) 座標取今日陣亡戰士廣場條目的座標，「Ziemke 的 Red Square 就是今日陣亡戰士廣場」是查證報告作者的推斷，兩書沒寫，是約略位置。

##### north-pocket

- (S) 」官方戰史自己的估計是，德軍在包圍圈裡損失了二十萬餘人，確切的總數似乎從未確定；30,000 名傷員被空運出去。
- (S) 官方戰史記，蘇方說戰場上清點到 147,000 具德軍屍體，91,000 名德軍被俘，含 24 名將官與 2,500 名其他軍官；另一本記蘇方的「最新數字」是德軍死傷 147,200、被俘 91,000 以上；蘇軍自己的損失，蘇方沒有公布。
- (N) 地點只寫「拖拉機廠一帶」，沒有提到「街壘」或「紅十月」。
- (N) 蘇方的數字是官方戰史轉述蘇聯戰史，兩書的註腳引的是同一冊同一頁，不是獨立的計數：《Moscow to Stalingrad》寫 147,000 具屍體，《Stalingrad to Berlin》寫 147,200 死傷，並說這比原先公布的低很多，但仍似乎偏高。
- (N) 德軍損失二十萬餘是官方戰史自己的評估；30,000 名傷員的數字，一本官方戰史註腳的出處是德方的 Arntz。
- (N) 保盧斯在紐倫堡沒有給被俘人數。
- (N) 座標取俄文維基百科條目的座標欄位，是約略位置。

##### 用字統一與其他修改

- 「楚伊科夫」改為「崔可夫」（hoth-turns-northeast）。
- 「中央車站」改為「主車站」（地點名與 city-assault 相關文字）。
- uranus-prepared 的「Approved」改為「批准」。
- pocket-split：第 4 軍的 IV Panzer Corps 說明移到 certaintyNote，並寫明兩本官方戰史在這裡都寫作 IV Panzer Corps（decision-23.txt:311、defeat-4.txt:192）。
- 說明文字中的「條目」「查證報告作者」「候選說法」「伺服器查詢被擋」等內部用語已全部拿掉或改寫。
