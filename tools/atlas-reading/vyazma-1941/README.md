# 維亞濟馬—布良斯克：圖集讀圖的讀數與產生工具

這個資料夾保存第三章「每晚的德軍前緣、紅色包圍圈、摩托化軍與集團軍司令部的位置」是怎麼從 1942 年德國陸軍總參謀部圖集讀出來的：
對位用的控制點、發給讀圖者的說明、兩組讀圖者各自的讀數、我的裁決，以及把它們變成資料檔的程式。
方法與結果的說明在 [docs/research/vyazma-front-situation.md](../../../docs/research/vyazma-front-situation.md)（前緣與包圍圈）
與 [docs/research/vyazma-unit-positions.md](../../../docs/research/vyazma-unit-positions.md)（部隊位置），這裡只講檔案與指令。

它是明斯克一章 `tools/atlas-reading/` 的同一套做法，程式是另外寫的，原因有三個：

- 圖集過了 7 月就不是每天一張。這 17 天只有 9 張（Library of Congress map51000141 的第 105 到 113 張），沒有圖的晚上不補。
- 圖取自 Library of Congress 的影像服務（IIIF），可以直接要整張圖的某一塊，不用自己拼。
- 這幾張是跨頁印的，書脊的摺線橫過圖的北邊；而且 9 月 30 日那一張（第 105 張）用的是另一張底圖。對位要分開處理。

掃描圖與裁出來的判讀圖是工作用的暫存檔，不放進版本庫。預設放在這個資料夾的 `work/`（已列入 `.gitignore`）；
設定環境變數 `ATLAS_WORK` 可以放到別處。

## 檔案

| 檔案 | 內容 |
| --- | --- |
| `sheets.py` | 哪一張圖是哪一晚、暫存檔放哪裡 |
| `fetch.sh` | 從 Library of Congress 的影像服務抓圖集第 N 張涵蓋這一章的那一塊，原解析度。一次一張，每張之間停兩秒 |
| `cp.json` | 參考圖（第 109 張，10 月 6 日）的控制點：城鎮符號的像素位置與現代座標，摺線以南 62 點、以北 10 點 |
| `cp105.json` | 第 105 張自己的控制點（67 點）。它的底圖不同，不能靠印刷特徵對到參考圖 |
| `georef.py` | 經緯度與參考圖像素的換算：摺線以南是二次式，以北再加一個仿射修正 |
| `register.py` | 把第 106 到 113 張對到參考圖（摺線南北各一個仿射變換），結果在 `reg/N.json` |
| `frame.py` | 把每一張重新取樣到參考圖的座標，之後同一個像素在每一晚都是同一個地方 |
| `tiles.py` | 裁出帶經緯線的判讀圖，每晚六塊 |
| `zoom.py` | 以某個經緯度為中心放大三倍，裁決時看細節用 |
| `BRIEF-COMMON.md` | 這一章發給所有查證助手的共用須知 |
| `READING-TASK.md` | 發給讀圖者的說明：讀前緣的符號與紅色的圈 |
| `UNITS-TASK.md` | 發給讀圖者的說明：讀裝甲師與摩托化師、摩托化軍的番號、司令部的旗 |
| `read/AF*.json`、`read/BF*.json` | A、B 兩組讀圖者的前緣與紅圈讀數，互相獨立。每組三位，各讀三個晚上 |
| `read/AU*.json`、`read/BU*.json` | 兩組的部隊讀數 |
| `overrides.json` | 我的裁決：補讀或拿掉的符號、不採用的圈、圈裡文字的讀法，各附理由 |
| `merge.py` | 合併兩組的前緣與紅圈讀數，套用裁決，寫出 `final-raw.json` |
| `final-raw.json` | 合併後留下的全部內容：每晚兩組各讀到什麼、哪些合併成一個、哪些被規則濾掉 |
| `gen_situations.py` | 從 `final-raw.json` 取出要寫進資料的部分，寫出 `final.json` 與 `src/app/data/scenarios/vyazma-1941/situations.ts` |
| `final.json` | 寫進資料的結果：每晚的線與採用的圈 |
| `units_compare.py` | 把兩組的部隊讀數配對，寫出 `units-raw.json`，並列出只有一組讀到、或兩組相差超過 20 公里的 |
| `units-raw.json` | 部隊讀數的配對結果 |

部隊位置不是程式產生的：`german-motorized-corps.ts` 與 `german-armies.ts` 是我依 `units-raw.json` 與放大圖手寫的，
規則在研究文件的「寫進資料時的規則」。每晚的態勢（`situations.ts`）才是程式產生的，不手改。

## 重跑

以下指令在專案根目錄執行。

只重新產生資料檔，不需要圖檔，也不需要額外的套件：

```bash
python3 tools/atlas-reading/vyazma-1941/gen_situations.py
pnpm format
pnpm test
```

改了 `overrides.json` 或讀數，要先重新合併。`merge.py` 只用標準函式庫；找得到掃描圖時它會另外畫一張對照圖，那時才需要 numpy 與 OpenCV：

```bash
python3 tools/atlas-reading/vyazma-1941/merge.py
python3 tools/atlas-reading/vyazma-1941/gen_situations.py
```

從頭重做（抓圖、對位、裁圖）。對位與裁圖的程式要用 numpy 與 OpenCV（`pip install numpy opencv-python-headless`，建議裝在虛擬環境裡）：

```bash
sh tools/atlas-reading/vyazma-1941/fetch.sh 105 106 107 108 109 110 111 112 113
python3 tools/atlas-reading/vyazma-1941/register.py 106 107 108 109 110 111 112 113
python3 tools/atlas-reading/vyazma-1941/tiles.py 105 106 107 108 109 110 111 112 113
python3 tools/atlas-reading/vyazma-1941/zoom.py 1013 34.3 55.2 /tmp/zoom.jpg
```

產生後跑 `pnpm test`：`scenario.spec.ts` 會檢查前緣、包圍圈和事件、部隊位置有沒有互相矛盾。

## 裁決可以做的更動

`overrides.json` 以晚上（`MMDD`）為鍵：

| 寫法 | 作用 |
| --- | --- |
| `"drop_front": [[經度, 緯度]]` | 拿掉合併後的某個符號（6 公里內） |
| `"add_front": [[經度, 緯度, "番號"]]` | 補上兩組都沒有讀到的符號 |
| `"drop_rings": [[經度, 緯度]]` | 不採用某個圈，以圈的中心指定（15 公里內） |
| `"ring_from": {"經度,緯度": "A"}` | 兩組都畫了這個圈時，用哪一組的輪廓；不寫就用 A 組的 |
| `"ring_text": {"經度,緯度": "文字"}` | 圈裡印的字，以我在掃描圖上讀到的為準。圈裡沒有字、用引線接到方框的，寫成 `{"box": "方框的字"}` |
| `"why": {"經度,緯度": "理由"}` | 每一處更動的理由，必填 |

## 做的時候學到的

- 底圖上城鎮符號的位置本身有誤差，個別城鎮可以差到五、六公里；控制點要多，而且要看殘差，不能只挑幾個大城。
- 摺線以北的頁面往書脊裡彎，掃描出來是被壓縮的，要另外修正；兩側各自對位。
- 讀圖者容易把前緣後方的符號也列進來。規則（同一緯度帶只留最東邊的符號）要寫在程式裡，不要靠讀圖者自己取捨。
- 讀圖者要邊讀邊寫 JSON，不要讀完才一次寫：中途中斷時，前面的讀數才保得住。
