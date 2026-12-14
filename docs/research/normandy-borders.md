# 諾曼第登陸：界線

**狀態：這一章地圖上沒有畫任何界線（2026-12-14）。要改 `src/app/data/scenarios/normandy-1944/borders.ts` 或 `tools/map-chapters.mjs` 裡這一章的 `borders`，先改這份文件。**

對應史達林格勒一章的 [stalingrad-borders.md](stalingrad-borders.md)：沒有界線要查證。

## 為什麼是空的

這張地圖的範圍是西經 2.0 度到東經 0.25 度、北緯 48.8 到 49.9 度（`tools/map-chapters.mjs` 裡這一章的 `bounds`）：科唐坦半島、卡爾瓦多斯海岸與塞納河口南岸，陸地全在法國境內，沒有國界穿過。

兩件要說清楚的事：

- **1944 年 6 月這一帶是德國占領區。** 占領區不是國界，這一章不畫；每個地名的「當時歸屬」寫的是德軍占領下的法國（見 [normandy-place-names.md](normandy-place-names.md)）。
- **圖的西緣有一處不屬於法國的礁石。** 美軍每日態勢圖的底圖在北緯 49.3 度、西經 1.9 度一帶印有「Ecréhou」（埃克雷烏礁）。就我所知它屬於海峽群島的澤西島，不是法國領土；這一點我沒有另外查證。底圖的高程資料在那裡沒有陸地，畫面上是海，所以沒有東西可以畫界線，也沒有標地名。海峽群島的幾個大島（澤西、根西、奧爾德尼）都在圖的西界以外。

這份文件沒有寫、也沒有畫省（Manche、Calvados 等）的界線。

## 怎麼確認它是空的

2026-12-14 打開這四個地方看過：

| 檔案                                               | 內容                                                                                                 |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `src/app/data/scenarios/normandy-1944/borders.ts`  | `export const NORMANDY_BORDERS: readonly HistoricalBorder[] = [];`，空陣列                           |
| `tools/map-chapters.mjs`（`NORMANDY_1944`）        | `borders: { source: 'natural-earth', lines: [] }`，`lines` 是空的                                    |
| `public/map/normandy-1944/borders.json`            | `{"source":"Lines stated by the chapter; each names its own source","borders":[]}`，`borders` 是空的 |
| `src/app/data/scenarios/normandy-1944/scenario.ts` | `borders: NORMANDY_BORDERS`，即上面那個空陣列                                                        |

之後如果要加界線：先在這份文件寫下是哪一條線、出自哪個來源、用什麼年代的版本，再改 `borders.ts` 與 `tools/map-chapters.mjs`，並重新烘焙底圖（`pnpm bake:map normandy-1944`）。

## 底圖的其他處理

河流、鐵路與地形不屬於界線：河流與地名的處理見 [normandy-place-names.md](normandy-place-names.md)，鐵路見 [normandy-railways.md](normandy-railways.md)；卡朗坦一帶的沼澤照陸地畫、1944 年德軍放水淹沒的範圍沒有畫，見 [decisions.md](../decisions.md) D154。
