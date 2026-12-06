# 查證用的小工具

做法國戰役一章時寫的四支工具，加上淞滬會戰一章補的一支，之後的章節可以直接用。流程見 [docs/chapter-playbook.md](../../docs/chapter-playbook.md)。
它們處理的影片、網頁與全文都放在工作暫存區，不放進專案。

| 檔案 | 做什麼 |
| --- | --- |
| `ocr-frames.swift` | 用 macOS 內建的文字辨識讀出一個資料夾裡每張圖的文字，用來讀燒在影片畫面上的字幕 |
| `html2txt.py` | 把存下來的網頁轉成可以搜尋的純文字 |
| `check_quotes.py` | 檢查研究文件裡的每句引文是不是真的在來源全文裡 |
| `units_table.py` | 從部隊資料檔列出每一筆位置，產生研究文件裡「寫進資料的位置」對照表 |
| `units-table.mjs` | 同一件事，但直接載入章節資料而不是讀程式碼的寫法，不必配合每一章的小函式命名；做淞滬會戰一章時寫的，四章都能用。加 `--check <文件>` 可以檢查文件裡的對照表有沒有和資料脫節 |

## 讀影片的字幕

字幕燒在畫面下方時，每兩秒擷取一格字幕區域，再辨識。裁切的比例要先看一格畫面決定；法國戰役那支影片是畫面高度的 81% 到 98%。

```bash
ffmpeg -v error -i video.mp4 -vf "fps=1/2,crop=iw:ih*0.17:0:ih*0.81,scale=iw*2:ih*2" -q:v 3 frames/f_%05d.jpg
```

```bash
swiftc -O tools/research/ocr-frames.swift -o /tmp/ocr-frames
```

```bash
/tmp/ocr-frames frames > raw.tsv
```

每行是「檔名、Tab、文字」。第 n 張圖對應影片的第 (n−1)×2 秒。連續相同的行去掉之後，89 分鐘的影片約 2,500 行。
字幕以外的地圖標籤也會被讀進同一行，整理時要自己分辨。辨識出來的旁白是受版權保護的內容，只當工作用的暫存檔。

先看影片的結構：在結果裡搜尋「幾月幾號」，列出每個日期第一次出現的時間，就知道影片把時間花在哪一段。

## 把官方戰史抓成可以搜尋的全文

```bash
curl -sS -o ch3.html 'https://…/chapter-3.html'
```

```bash
python3 tools/research/html2txt.py ch3.html ch3.txt
```

抓完先看每個檔的開頭與大小：網站回「找不到頁面」時一樣會存成檔案（法國戰役一章就遇過，官方戰史的補充篇第一次抓到的是錯誤頁）。

## 檢查引文

```bash
python3 tools/research/check_quotes.py <全文資料夾> docs/research/<文件>.md
```

列出沒有逐字找到的引文。加上 `--fuzzy` 會再找最接近的段落並給相似度，用來分辨「只是掃描辨識的雜訊」和「全文裡根本沒有」：

```bash
python3 tools/research/check_quotes.py <全文資料夾> docs/research/<文件>.md --fuzzy
```

沒有找到不一定是錯：引文若出自網頁、掃描圖或圖上的標籤，全文裡本來就沒有。要看的是「聲稱出自這些全文、卻找不到」的那幾句。
這支程式只確認句子存在，不確認它說的是不是資料寫的那一天、那支部隊；寫進資料前，上下文還是要自己讀。

## 產生「寫進資料的位置」對照表

部隊位置的研究文件要有一張表，列出資料檔裡實際寫了哪些位置。這張表從資料檔產生，不要手抄，兩邊才不會對不上：

```bash
python3 tools/research/units_table.py src/app/data/scenarios/france-1940/ german-motorized-corps.ts german-armies.ts allied-armies.ts
```

輸出是 Markdown 表格，每支部隊一張，貼進 `docs/research/<章節>-unit-positions.md`。資料改了就重跑一次再貼。
它認的是法國一章的寫法（`placed(may(14), 經度, 緯度, '說明', SEEN 或 RELAYED, 來源, '約略的原因')`）；
新的一章若換了輔助函式的名字，要改程式開頭的對照。

## 部隊位置的對照表

```bash
node tools/research/units-table.mjs <章節>
```

印出這一章每個部隊、每一筆位置的表（日期、座標、核對程度、說明、來源），貼進研究文件。改過資料之後檢查文件有沒有跟上：

```bash
node tools/research/units-table.mjs <章節> --check docs/research/<文件>.md
```

有哪一列不在文件裡就列出來，並以非零狀態結束。它用的是 Angular 建置工具帶進來的 esbuild，不寫任何檔案到專案裡。
