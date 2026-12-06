# 讀圖說明：史達林格勒戰役各晚的戰線

這份說明發給每一位讀圖者。同一批圖有兩位讀圖者各自獨立作業，互不參考；讀完後由另一個人比對、裁決。
請完整讀完再開始。

## 為什麼要讀

地圖網頁要畫出「到某一天晚上為止，德軍（含羅馬尼亞、義大利等盟軍）的戰線在哪裡」，以及 1942 年 11 月之後「被圍在史達林格勒的德軍還守著哪一塊」。
這一章沒有逐日的圖集，只有美國陸軍官方戰史裡幾張標了日期的態勢圖。你的工作是把圖上那條線**照圖讀成一串經緯度**。
畫面上會標明這是估計，但估計也要忠於圖：線畫在哪就讀在哪，不要依照你對戰史的印象去修。

## 圖在哪裡

資料夾 `maps/ziemke/`（交辦時會給完整路徑）。圖是工作用的暫存檔，不要複製到專案裡，也不要上網找別的圖來補。

圖出自 Earl F. Ziemke 與 Magna E. Bauer《Moscow to Stalingrad: Decision in the East》（美國陸軍軍史中心，1987，檔名開頭 `mts-`）
與 Earl F. Ziemke《Stalingrad to Berlin: The German Defeat in the East》（同中心，1968，檔名開頭 `stb-`）。兩本都是美國政府出版品。
每張都是 1901×2904 左右的灰階掃描，沒有經緯線，只有比例尺、河流與城鎮名；圖例都寫戰線是「approximate」。

| 批次 | 檔案 | 圖名 | 要讀的晚上（圖例上的日期） |
| --- | --- | --- | --- |
| 一 | `stb-map3-pdfp51.png` | The Advance to Stalingrad, 17 July–18 November 1942 | 7 月 17 日、7 月 25 日、8 月 18 日、9 月 2 日，四條「German front line」。右上角的市區插圖不用讀 |
| 一 | `mts-map31-pdfp366.png` | Operation Blau-Braunschweig | 圖例上標了日期的每一條線（預期是 7 月 14 日與 7 月 31 日） |
| 一 | `mts-map33-pdfp399.png` | The Advance to Stalingrad, 31 July–3 September 1942 | 7 月 31 日、8 月 19 日、9 月 3 日。左上角的市區插圖不用讀 |
| 二 | `mts-map42-pdfp485.png` | Operation Uranus, 19–23 November 1942 | 11 月 19 日的戰線。箭頭不是線，不用讀成線；箭頭尖端若標了日期與地名，記在 `arrowTips` |
| 二 | `stb-map4-pdfp64.png` | Stalingrad, November–December 1942 | 11 月 19 日、12 月 12 日、12 月 24 日三條「German front」；12 月 12 日與 24 日各有一圈圍住第 6 軍團的線，讀成 `pocket` |
| 二 | `mts-map43-pdfp503.png` | Malyy Saturn | 圖例上標了日期的每一條線（預期是 12 月 16 日與 1 月 19 日） |
| 二 | `stb-map5-pdfp80.png` | A Double Thrust at Rostov, 16 December 1942–19 January 1943 | 12 月 15 日、12 月 28 日、1 月 9 日、1 月 19 日 |
| 二 | `mts-map44-pdfp514.png` | Operation Koltso | 圖例上標了日期的每一圈（預期是 1 月 10、12、17 日），都讀成 `pocket`；圖上若畫了更晚的線也照讀 |
| 二 | `stb-map7-pdfp96.png` | Army Groups B and Don, 30 January–18 February 1943 | 1 月 15 日與 1 月 30 日，只讀落在下面「範圍」內的部分；整條都在範圍外就填 `null` 並在 `notes` 說明 |

交辦時會告訴你讀「批次一」或「批次二」。每張圖先讀圖例，確認哪一種線型對哪一天；圖例和上表不一樣時，以圖例為準，並在 `mapNotes` 寫出來。

## 範圍

網頁地圖的範圍是**東經 39.4 至 46.0 度、北緯 47.0 至 50.7 度**。
每條線只需要讀落在這個範圍裡的部分，再往外多讀一兩個點（讓人知道線是從哪個方向進出範圍的）。
線在紙面邊緣就斷了、還沒走到範圍邊界：照讀到紙面邊緣，在 `notes` 寫「線在紙面北緣／西緣結束」。

## 要讀出什麼

**戰線 `front`**：圖上德軍那一側與蘇軍那一側之間的線。點的順序一律**從北端（或西北端）走到南端（或東南端）**，沿著線一路走，不要來回跳。

- 圖上同一天的線斷成好幾段（中間留白、被文字蓋住、或圖例就是斷續的短線）：每一段各自成一筆，放在 `front` 陣列裡依序排列；不要自己把缺口連起來。缺口兩端相距多遠寫在 `notes`。
- 線沿著頓河（Don）、伏爾加河（Volga）、奇爾河（Chir）或其他河走的那幾段：點照樣要有，並在該點的 `onRiver` 填河名（圖上的英文拼法）。線只是靠近河、沒有貼著河走，就不要填。
- 線轉彎的地方一定要有點；直的一段，每 20 到 30 公里至少一個點。

**包圍圈 `pocket`**：11 月下旬以後，圍住史達林格勒德軍的那一圈。從最北的一點開始，**順時針**繞一圈，最後一點不必重複第一點。
圈在伏爾加河邊沒有畫線（靠河的那一面留白）就照讀到河邊，在 `notes` 註明「東面以伏爾加河為界，圖上沒有畫線」。
圖上只用一個示意的小圈表示口袋（例如只寫「6A」的圓圈）：填 `null`，在 `notes` 寫「示意圈，沒有讀」。

線上的點要**落在線上**，不是落在附近的城鎮上。做法：

1. 找線經過或靠近的地名，查出那個地名的經緯度。
2. 線剛好穿過那個城鎮，就用城鎮的座標，`where` 填 `"at"`。
3. 線在城鎮旁邊，就照圖上的比例尺估計偏移，把座標移到線上，`where` 填方位與距離，例如 `"8 km west of"`。
4. 河流也是對位的依據：專案裡 `public/map/stalingrad-1942/rivers.json` 有頓河、伏爾加河、頓涅茨河、奇爾河、霍皮奧爾河（Khopr）、梅德韋季察河（Medveditsa）、伊洛夫利亞河（Ilovlya）、薩爾河（Sal）等的經緯度折線（格式：`rivers[].name` 與 `rivers[].lines`，每條 line 是 `[經度, 緯度]` 的陣列）。線貼著河走的地方，點要取在這份折線上或緊鄰它。

地名座標的查法：先查 `tools/.cache/ne_10m_populated_places_simple.geojson`（Natural Earth），查不到用 OpenStreetMap Nominatim
（`https://nominatim.openstreetmap.org/search?q=地名&format=json&limit=3`，每次請求間隔至少一秒，User-Agent 用 `map-research/1.0`，請求裡不要帶任何其他資訊）。

**同名地點要小心**，查到的座標要落在圖上那個位置才算對：

- 圖上的 Kalach 是頓河畔卡拉奇（Kalach-na-Donu，約東經 43.5、北緯 48.7），不是沃羅涅日州的卡拉奇（約東經 41.0、北緯 50.4）。後者在某些圖上也會出現，要用相對位置分辨。
- Stalingrad 今稱 Volgograd；Voroshilovgrad 今稱 Luhansk；Tsimlyanskiy／Tsimlyanskaya 的舊鎮已沉入齊姆良水庫，用今天的 Tsimlyansk 當近似並在 `note` 註明；Kotelnikovo、Abganerovo、Kletskaya、Serafimovich、Kremenskaya、Veshenskaya、Bokovskaya、Morozovsk、Tatsinskaya、Millerovo、Surovikino、Nizhne-Chirskaya、Vertyachiy、Pitomnik、Gumrak、Karpovka、Beketovka 都是俄羅斯伏爾加格勒州或羅斯托夫州的地名。
- 頓河與齊姆良水庫：1942 年沒有水庫。齊姆良斯克到卡拉奇之間，今天的地圖是一片水面，當時是頓河河道；讀這一段時以圖上的河道為準。

圖小、字細的地方，先放大再讀：用 ffmpeg 把局部裁下來放大，存到你自己的暫存資料夾（交辦時會給路徑），再用看圖工具看。
例：`ffmpeg -v error -y -i X.png -vf "crop=寬:高:左:上,scale=iw*2:ih*2:flags=lanczos" crop.png`（這台機器沒有裝 PIL）。
每張圖至少放大看過線經過的每一段。整張圖直接看只夠用來找方位，不夠用來讀線。

## 讀不準的時候

- 圖上線斷了、被符號蓋住、或兩種線型分不清：照你能看到的讀，在該點的 `note` 寫明，並把這一晚的 `confidence` 降為 `"low"`。
- 整條線在圖上找不到：這一晚填 `"front": null`，在 `notes` 寫原因。**不要用別張圖或自己的印象補。**
- 同一天出現在兩張圖上（例如 7 月 31 日、11 月 19 日、1 月 19 日）：各讀一筆，互不參考，不要讓兩筆「看起來一致」。

## 輸出格式

一個 JSON 檔（交辦時會給路徑），格式如下。所有經緯度用十進位度、小數三位。

```json
{
  "reader": "A",
  "batch": 1,
  "mapNotes": {
    "stb-map3-pdfp51.png": "圖例、比例尺（多少像素等於幾公里）、你怎麼判斷哪條線是哪一天。"
  },
  "evenings": [
    {
      "date": "1942-07-25",
      "map": "stb-map3-pdfp51.png",
      "lineOnMap": "標 25 Jul 的粗點線",
      "confidence": "medium",
      "front": [
        [
          { "place": "Serafimovich", "where": "at", "lon": 42.733, "lat": 49.583, "onRiver": "Don", "note": "" },
          { "place": "Kletskaya", "where": "6 km south of", "lon": 43.06, "lat": 49.26, "onRiver": null, "note": "" }
        ]
      ],
      "pocket": null,
      "arrowTips": [],
      "notes": "線的北端從紙面西北角沿頓河進入範圍。"
    }
  ]
}
```

- `front` 是「段」的陣列，每一段是點的陣列；只有一段時也要包成陣列。沒有線就填 `null`。
- `pocket` 是點的陣列（一圈），沒有就填 `null`。一筆裡可以同時有 `front` 與 `pocket`。
- `arrowTips` 是 `{ "label": "22 NOV", "place": "Kalach", "lon": …, "lat": … }` 的陣列，沒有就填空陣列。
- `confidence` 是 `"high"`、`"medium"` 或 `"low"`。

## 完成前自己檢查

- 每一段的點是照順序排的（由北到南一路走；包圍圈順時針），沒有來回跳。
- 用程式把每一段相鄰兩點的距離印出來，超過 60 公里的要回頭看是不是漏了轉彎。
- 填了 `onRiver` 的點，用 `rivers.json` 算它到那條河折線的距離，超過 6 公里的要回頭看（齊姆良斯克到卡拉奇之間的頓河除外，見上面水庫的說明）。
- 每個座標都在東經 38 至 47、北緯 46 至 51.5 之內；落在外面多半是查到同名地點。
- 檔案是合法的 JSON（`python3 -m json.tool 檔案` 能過）。

## 回報

只回：輸出檔路徑、讀了幾個晚上幾條線、哪幾筆是 `low` 與原因、圖例和上表不一樣的地方。不要貼座標。
不確定的就寫「不確定」，不要編造。只寫交辦指定的那一個輸出檔，不要動專案裡的其他檔案。
若失敗：回報你做了什麼／錯誤訊息原文／已試過什麼／建議下一步。
