# 史達林格勒戰役：界線

**狀態：這一章地圖上沒有畫任何界線（2026-12-06）。要改 `src/app/data/scenarios/stalingrad-1942/borders.ts` 或 `tools/map-chapters.mjs` 裡這一章的 `borders`，先改這份文件。**

對應淞滬一章的 [shanghai-borders.md](shanghai-borders.md)，但這一章短得多：沒有界線要查證。

## 為什麼是空的

這張地圖的範圍是東經 39.4–46.0 度、北緯 47.0–50.7 度（`tools/map-chapters.mjs` 裡這一章的 `bounds`）。這一章的前提是：這個範圍在 1942 年全在蘇聯境內，沒有國界穿過，所以沒有國界要畫。
這個前提是章節立項時的判斷，專案裡沒有另附來源，這份文件也沒有重新查證它。

這份文件沒有寫、也沒有畫行政區（州、區）的界線。

## 怎麼確認它是空的

2026-12-06 打開這四個地方看過：

| 檔案                                                 | 內容                                                                                                 |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `src/app/data/scenarios/stalingrad-1942/borders.ts`  | `export const STALINGRAD_BORDERS: readonly HistoricalBorder[] = [];`，空陣列                         |
| `tools/map-chapters.mjs`（`STALINGRAD_1942`）        | `borders: { source: 'natural-earth', lines: [] }`，`lines` 是空的                                    |
| `public/map/stalingrad-1942/borders.json`            | `{"source":"Lines stated by the chapter; each names its own source","borders":[]}`，`borders` 是空的 |
| `src/app/data/scenarios/stalingrad-1942/scenario.ts` | `borders: STALINGRAD_BORDERS`，即上面那個空陣列                                                      |

之後如果要加界線：先在這份文件寫下是哪一條線、出自哪個來源、用什麼年代的版本，再改 `borders.ts` 與 `tools/map-chapters.mjs`，並重新烘焙底圖（`pnpm bake:map stalingrad-1942`）。

## 底圖的其他處理

河流、鐵路與地形不屬於界線：河流與地名的處理見 [stalingrad-place-names.md](stalingrad-place-names.md)，鐵路見 [stalingrad-railways.md](stalingrad-railways.md)。
