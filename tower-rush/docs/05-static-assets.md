# fg-cdn 靜態資源完整清單

> 拆分自 cdn-full-analysis.md | 產生日期：2026-03-25

---

## 六、fg-cdn 靜態資源

### 6.1 字型 (`fonts/`)

**index.css** 共宣告 **57 個 @font-face**（46 個唯一字型家族）

| 語言/用途 | 字型 |
|----------|------|
| 主要 UI | Rubik (Light, Regular, Medium, Bold, Black, ExtraBold) |
| 波斯語 | IRANSansX, IRANSansXV (weight 600) |
| 亞美尼亞語 | Mardoto (Thin, Light, Regular, Medium, Bold, Black) |
| 韓語 | SeoulNamsanCebRegular |
| 裝飾/特殊 | DigitalDismay, FreckleFace, RowdiesBold, Voltaire |
| UI 備選 | Inter, Roboto, Jost, JosefinSans, Futura, BigShoulders, BebasNeue |
| 遊戲特化 | SmoochSans, Saira, Oswald, Gilroy, Goldman, Grandstander, LilitaOne, WorkSans |

**CDN 上實際存放的字型檔案 (Tower Rush 使用)：**

| 檔案 | 格式 | 大小 |
|------|------|------|
| RubikLight.woff | WOFF | 63K |
| RubikRegular.woff | WOFF | 67K |
| RubikMedium.woff | WOFF | 67K |
| RubikBold.woff | WOFF | 67K |
| RubikBlack.woff | WOFF | 88K |
| IRANSansX-Bold.woff2 | WOFF2 | 33K |
| MardotoBold.woff | WOFF | 36K |
| MardotoMedium.woff | WOFF | 36K |
| MardotoRegular.woff | WOFF | 37K |

### 6.2 圖片 (`images/`)

#### 通用

| 檔案 | 用途 |
|------|------|
| `loaderGS.svg` (869B) | 通用載入動畫 SVG |

#### 桌面版 (`towerrush/desktop/`)

| 檔案 | 大小 | 用途 |
|------|------|------|
| `bg.webp` | 196K | 主背景 |
| `background-back.webp` | 69K | 遠景背景 (視差) |
| `background-front.webp` | 190K | 前景背景 (含地面、太陽) |
| `basis-tower.webp` | 193K | 基礎塔台 |
| `headerBg.webp` | 4.5K | 頭部列背景 |
| `logo.webp` | 63K | 遊戲 Logo |
| `buildBtn.webp` | 48K | 「建造」按鈕 |
| `buildBtnLines.webp` | 20K | 建造按鈕動態線條 |
| `cashoutBtn.webp` | 40K | 「兌現」按鈕 |
| `betPartBorder.webp` | 4.4K | 投注區邊框 |
| `bonus-frozen.webp` | 24K | 冰凍獎勵圖示 |
| `bonus-temple.webp` | 26K | 神殿獎勵圖示 |
| `bonus-triple.webp` | 35K | 三倍獎勵圖示 |

#### 桌面版 - 介紹面板 (`towerrush/desktop/intro/`)

| 檔案 | 大小 | 用途 |
|------|------|------|
| `boardItem.webp` | 14K | 介紹面板棋盤格 |
| `boardItemArrow.webp` | 1.3K | 棋盤格箭頭 |
| `resultRow.webp` | 4.7K | 結果行 |
| `resultRowArrow.webp` | 1.6K | 結果行箭頭 |

#### 全域 (`towerrush/global/`)

| 檔案 | 大小 | 用途 |
|------|------|------|
| `betInputBackground.webp` | 17K | 投注輸入框背景 |
| `buildBtnBolt.webp` | 1.4K | 閃電裝飾 |
| `quickBtnBackground.webp` | 29K | 快捷按鈕背景 |
| `secondaryBtn.webp` | 7.4K | 次要按鈕 |
| `switchBtn.webp` | 5.6K | 分頁切換按鈕 |

#### Sprite Atlas (`towerrush/global/beforeLoad/`)

`global.json` + `global.webp` (1974x1741) — TexturePacker 產出

| 精靈名稱 | 尺寸 | 用途 |
|----------|------|------|
| hook | 33x72 | 吊鉤 |
| hook-cable | 187x43 | 吊鉤纜繩 |
| shine | 848x848 | 光芒效果 |
| sun | 719x720 | 太陽 |
| cloud-1 | 1068x258 | 雲朵 1 |
| cloud-2 | 1126x276 | 雲朵 2 |
| tower-1 | 383x323 | 塔層樣式 1 |
| tower-2 | 299x359 | 塔層樣式 2 |
| tower-3 | 281x285 | 塔層樣式 3 |
| tower-4 | 290x345 | 塔層樣式 4 |
| tower-5 | 285x333 | 塔層樣式 5 |
| bonus-temple | 279x272 | 神殿獎勵 |
| bonus-triple | 320x305 | 三倍獎勵 |

動畫群組：
- **"cloud"**: cloud-1, cloud-2 (2 幀)
- **"tower"**: tower-1 ~ tower-5 (5 幀)

#### Favicon

| 檔案 | 大小 |
|------|------|
| `towerrush/favicon/favicon.ico` | 16K |

### 6.3 音效 (`sounds/towerrush/`)

| 檔案 | 大小 | 用途 |
|------|------|------|
| `background.mp3` | 464K | 背景音樂 (循環) |
| `sounds.mp3` | 628K | SFX 音效精靈表 |

**SFX Sprite 定義 (11 個音效)：**

| 名稱 | 偏移(ms) | 持續(ms) | 觸發時機 |
|------|---------|---------|---------|
| `hang` | 0 | 600 | 吊鉤掛住樓層 |
| `floorDrop` | 700 | 800 | 一般樓層掉落 |
| `floorDropTriple` | 1600 | 1200 | 三倍獎勵樓層掉落 |
| `frozenFloor` | 2900 | 1000 | 冰凍樓層觸發 |
| `templeFloor` | 4000 | 1500 | 神殿樓層觸發 |
| `wheelRotate` | 5600 | 3000 | 神殿輪盤旋轉 |
| `templeBonusMount` | 8700 | 1000 | 神殿獎勵啟動 |
| `templeBonusUnmount` | 9800 | 800 | 神殿獎勵結束 |
| `floorFail` | 10700 | 1500 | 樓層掉落失敗 |
| `win` | 12300 | 2000 | 一般勝利 |
| `bigWin` | 14400 | 3000 | 大獎 (>=5x) |

### 6.4 Spine 骨骼動畫 (`spines/towerrush/v2/`)

全部使用 **Spine 4.1.24**，統一 24fps (0.0417s/frame)

| 檔案 | 動畫名稱 | 時長 | 幀數 | 模式 | 混合模式 | 用途 |
|------|---------|------|------|------|---------|------|
| `tr_bonus_sector_glow.json` | sector_glow | 1.33s | 25 | once | additive | 神殿輪盤扇區發光 |
| `tr_bonus_torch_fire_web.json` | torch_fire_web | 1.03s | 24 | loop | screen | 神殿火炬火焰 |
| `tr_bonus_wheel_stone.json` | wheel_stone_glow | 4.67s | 多階段 | once+loop | additive | 輪盤石頭發光 |
| | wheel_stone_idle | 0.33s | 靜態 | — | — | 輪盤石頭待機 |
| `tr_drop_smoke.json` | drop_smoke | 1.0s | 25x2 | once | normal | 樓層掉落煙霧 (左右鏡像) |
| `tr_result_smoke.json` | result_smoke | 0.67s | 15 | once | normal | 結果煙霧 |
| `tr_tower_rush_frozen.json` | frozen_web | 1.67s | 38 | once | normal | 冰凍效果 (Web) |
| | frozen_web_idle | 靜態 | 38夾止 | — | normal | 冰凍待機 (Web) |
| | frozen_mob | 1.67s | 38 | once | normal | 冰凍效果 (Mobile) |
| | frozen_mob_idle | 靜態 | 38夾止 | — | normal | 冰凍待機 (Mobile) |
| `tr_triple_bonus_smoke.json` | triple_bonus_smoke | 2.33s | 54 | once | normal | 三倍獎勵煙霧 |

**Atlas (`tr_all.atlas`, 24K)** — 所有 Spine 動畫共用的紋理座標映射

#### Spine 骨骼細節

**tr_bonus_wheel_stone.json** — 最複雜的 Spine 動畫：
- 骨骼：root, Stone (scaleX/Y: 1.3985)
- 4 個 Slot：Wheel_stone (主體), start/middle/end (三階段發光)
- wheel_stone_glow 動畫分三階段：
  - start: t=0~0.83s, 20幀序列, once
  - middle: t=0.83~3.2s, 9幀序列, loop + RGBA 淡出
  - end: t=3.2~4.67s, 28幀序列, once

**tr_tower_rush_frozen.json** — 雙版本 (Web/Mobile)：
- 骨骼：root, mob (用於 Mobile 版縮放 x=0.774, y=0.848)
- 6 個 Slot：3 對 Web/Mobile 版本
- 靜態主圖 (Frozen_webmain) + 38幀動畫序列 + 最終幀靜態
