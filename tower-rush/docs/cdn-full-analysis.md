# CDN `cdn.gx-games-54rg78cw-allalt2.click` 完整檔案分析報告

> 產生日期：2026-03-25
> 分析範圍：CDN 靜態資源、fg-towerrush-client v98、gx-engine-client v24、gx-launcher-client v49、tower-rush 本地開發版原始碼

---

## 目錄

- [一、目錄結構總覽](#一目錄結構總覽)
- [二、架構概述 — Webpack Module Federation 微前端](#二架構概述--webpack-module-federation-微前端)
- [三、fg-towerrush-client v98 — 遊戲客戶端](#三fg-towerrush-client-v98--遊戲客戶端)
- [四、gx-engine-client v24 — 共用引擎元件庫](#四gx-engine-client-v24--共用引擎元件庫)
- [五、gx-launcher-client v49 — 啟動器協調層](#五gx-launcher-client-v49--啟動器協調層)
- [六、fg-cdn 靜態資源](#六fg-cdn-靜態資源)
- [七、Tower Rush 本地開發版原始碼分析](#七tower-rush-本地開發版原始碼分析)
- [八、商業邏輯總結](#八商業邏輯總結)
- [九、已發現的問題](#九已發現的問題)

---

## 一、目錄結構總覽

**總檔案數：118 個**，分為 3 大模組 + 靜態資源

```
cdn.gx-games-54rg78cw-allalt2.click/
├── fg-cdn/prd/root/                        ← 靜態資源 (字型、圖片、音效、Spine 動畫)
├── fg-client/prd/fg-towerrush-client/v98/  ← Tower Rush 遊戲客戶端 (15 JS)
└── gx-common-client/prd/
    ├── gx-engine-client/v24/               ← 共用引擎 UI 元件庫 (37 JS)
    └── gx-launcher-client/v49/             ← 啟動器/協調層 (22 JS)
```

---

## 二、架構概述 — Webpack Module Federation 微前端

```
Tower Rush Client (towerrush, v98)
    ├── consumes → launcher (window.launcher, v49)
    │                 └── consumes → engine (window.engine, v24)
    └── consumes → engine (window.engine, v24)
```

| 模組 | 角色 | Scope 名 | 全域變數 |
|------|------|----------|----------|
| `fg-towerrush-client` | 遊戲邏輯本體 | `towerrush` | — |
| `gx-engine-client` | 共用 UI 元件庫 (按鈕、表格、選單、主題) | `engine` | `window.engine` |
| `gx-launcher-client` | 遊戲協調層 (狀態管理、服務、資料獲取) | `launcher` | `window.launcher` |

### 共用依賴及版本

| 套件 | towerrush 宣告 | engine/launcher 提供 | Singleton |
|------|---------------|---------------------|-----------|
| react | 18.2.0 | 18.3.1 | Yes |
| react-dom | 18.2.0 | 18.3.1 | Yes |
| react-redux | 8.1.3 | 8.1.3 | Flexible |
| @reduxjs/toolkit | 2.6.1 | 2.8.2 | Yes |
| styled-components | 5.3.11 | 5.3.11 | Yes |
| pixi.js | 7.4.0 | — | Flexible |
| pixi-spine | 4.0.4 | — | Flexible |
| matter-js | 0.18.0 | — | Flexible |
| @sentry/react | 8.55.0 | — | Flexible |
| prop-types | 15.8.1 | — | Flexible |

---

## 三、fg-towerrush-client v98 — 遊戲客戶端

### 3.1 main.js (11K) — Webpack Entry Point

- Module Federation bootstrap，載入 remotes `engine` 和 `launcher`
- 動態建構 CDN URL：`https://cdn.${domain}/fg-client/prd/fg-towerrush-client/v${version}/`
- 入口 module 354 載入 chunks `[416, 51, 439, 5]` 後綁定 module 4005
- Script 載入逾時：120 秒 (120000ms)

### 3.2 從 engine 引入的遠端模組

| 模組路徑 | 用途 |
|----------|------|
| `./icons` | UI 圖示 |
| `./storage` | 儲存服務 |
| `./Shared/Global` | 共用全域 UI 元件 |
| `./Shared/TableWrapper` | 表格包裝元件 |
| `./api` | API 服務層 |
| `./constants` | 共用常數 |
| `./helpers` | 工具函式 |
| `./hooks` | 共用 React Hooks |
| `./Shared/Buttons` | 按鈕元件 |
| `./Glass/Global` | Glass 主題全域 UI |

### 3.3 從 launcher 引入的遠端模組

| 模組路徑 | 用途 |
|----------|------|
| `./requestModelsV2` | 請求資料模型 |
| `./LauncherGlassApp` | Glass 主題啟動器殼層 |
| `./services/settingsService` | 設定服務 |
| `./launcherSlice` | Redux slice |
| `./services/connectionService` | WebSocket 連線服務 |
| `./services/errorBoundary` | 錯誤邊界元件 |
| `./hooks` | 啟動器 Hooks |
| `./initialState` | 初始 Redux 狀態 |
| `./GetInitialStateMaxWinnersWrapper` | 最大贏家資料獲取 |
| `./GetInitialStateHistoryWrapper` | 歷史資料獲取 |
| `./LeaderBoardRightPane` | 排行榜 UI 面板 |

### 3.4 其他 chunks

| 檔案 | 大小 | 用途 |
|------|------|------|
| 5.js | 407K | 主要遊戲邏輯 |
| 808.js | 353K | 大型應用邏輯 chunk |
| 693.js | 349K | Sentry 錯誤追蹤整合 |
| 280.js | 328K | 大型應用邏輯 chunk |
| 208.js | 125K | 中型邏輯 chunk |
| 424.js | 100K | 中型邏輯 chunk |
| 788.js | 101K | 中型邏輯 chunk |
| 842.js | 78K | 較小邏輯 chunk |
| 300.js | 55K | 較小邏輯 chunk |
| 113.js | 30K | 較小邏輯 chunk |
| 697.js | 851B | prop-types 生產版 (no-op validators) |
| 118.js, 654.js, 678.js | 100B 各 | Stub / entry points |

---

## 四、gx-engine-client v24 — 共用引擎元件庫

共 37 個 webpack chunks，提供整個遊戲平台的共用 UI 元件。

### 4.1 主題系統 (4 大主題)

| 主題 | 匯出模組 |
|------|---------|
| **Glass** | `CheckHashCode`, `HistoryTicketTable`, `SliderTabs`, `SpinnerButtons`, `Global`, `Mobile/KeyboardMinesCount`, `Mobile/KeyboardPopup` |
| **Ornament** | `CheckHashCode`, `NineSliceAdvanced`, `SliderTabs`, `Global`, `Mobile/GlobalHistory`, `Mobile/Keyboard` |
| **Fishing** | `ProgressLoader`, `Global` |
| **Slot** | `Global/*`, `Desktop/*`, `Mobile/*`, `Landscape/*` |

### 4.2 按鈕元件 (20+)

`AnimationOnOff`, `BonusButton`, `BurgerButton`, `Button`, `CashbackButton`, `ChatBtn`, `CheckBtn`, `InfoBtn`, `JackpotButton`, `LeadBoardHeaderButton`, `LeaderBoardBtn`, `MusicToggle`, `NewSoundOnOff`, `SoundOnOff`, `SoundOnOffSlot`, `SoundToggle`, `SpinnerButtons`, `ToggleButton`, `CopyButton`, `LinkButtonsWrapper`, `ReplayButton`, `ShareButton`

### 4.3 全域共用元件 (40+)

`AboutHashCode`, `AmountBox`, `AutoBetPopup`, `Avatar`, `Backdrop`, `Badge`, `BalanceBox`, `BetBox`, `BonusIcon`, `BonusListBar`, `BonusWinPopup`, `BoxTable`, `Clock`, `DocumentAndMobileVerified`, `Drag`, `Duration`, `ErrorPage`, `FadeIn`, `IdBalanceBlock`, `If`, `IntroCoeffBlock`, `IntroPaginationBlock`, `IsDrag`, `LazyList`, `LoadMedia`, `Loader`, `LogoContainer`, `MainMenu`, `NetPosition`, `NoConnectionPartial`, `NotificationContainer`, `Orientationchange`, `PartnerMessagePopup`, `Ping`, `PromotionNotification`, `Promotions`

### 4.4 桌面版元件

`BonusAside`, `GameHeader`, `GameHeaderRightAligned`, `GameHeaderV2`, `GlobalHistory`, `NotificationDesktop`, `NotificationDesktopSmall`

### 4.5 服務模組

`./api`, `./storage`, `./helpers`, `./hooks`, `./constants`, `./context`, `./services`, `./EngineSharedDataService`, `./sharedStyledComponents`, `./icons`

---

## 五、gx-launcher-client v49 — 啟動器協調層

共 22 個 webpack chunks，負責遊戲協調、狀態管理和服務整合。

### 5.1 App Shell (按主題)

- `LauncherOrnamentApp`
- `LauncherFishingApp`
- `LauncherGlassApp`
- `LauncherSlotApp`

### 5.2 佈局元件

- `BaseOrnamentLeftAside`, `BaseOrnamentRightAside`
- `BaseGlassLeftAside`, `BaseGlassRightAside`
- `BaseSlotRightAside`, `LeaderBoardRightPane`

### 5.3 狀態管理

- `launcherSlice` (Redux slice)
- `initialState`

### 5.4 資料獲取包裝器

| 包裝器 | 用途 |
|--------|------|
| `GetInitialStateHistoryWrapper` | 歷史資料獲取 |
| `GetInitialStateMaxWinnersWrapper` | 最大贏家資料獲取 |
| `GetInitialStateLeadersWrapper` | 排行榜資料獲取 |
| `GetInitialStateStatisticsWrapper` | 統計資料獲取 |
| `GetInitialStateGameResultsWrapper` | 遊戲結果資料獲取 |
| `GetInitialStateGameTicketsWrapper` | 遊戲票券資料獲取 |
| `GetLastRoundTicketsWrapper` | 最近一輪票券獲取 |

### 5.5 服務層

| 服務 | 用途 |
|------|------|
| `connectionService` | SignalR WebSocket 即時通訊 |
| `errorBoundary` | 錯誤邊界 |
| `popupService` | 彈窗管理 |
| `bonusService` | 獎勵系統 |
| `notificationService` | 通知系統 |
| `notificationServiceSlot` | Slot 遊戲專用通知 |
| `settingsService` | 遊戲設定 |
| `pixiService` | PixiJS 渲染服務 |
| `GTMTrackerService` | Google Tag Manager 分析追蹤 |

### 5.6 其他匯出

- `requestModelsV2`, `requestModelsSlot` — API 請求/回應模型
- `hooks`, `helpers`, `constants`, `controllers`
- `base`, `baseTurbo` — 基礎遊戲配置
- `AutoBetPopupWrapper`, `BaseGameFallback`, `useSettings`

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

---

## 七、Tower Rush 本地開發版原始碼分析

### 7.1 技術棧

| 技術 | 版本 |
|------|------|
| React | 19.2.4 |
| TypeScript | 5.9.3 |
| Redux Toolkit | 2.11.2 |
| react-redux | 9.2.0 |
| PixiJS | 8.17.1 |
| Matter.js | 0.20.0 |
| styled-components | 6.3.12 |
| @microsoft/signalr | 10.0.0 |
| Vite | 8.0.1 |
| ESLint | 9.39.4 |

### 7.2 類型定義 (`types/game.ts`)

#### 遊戲狀態機

```typescript
type GameStatus = 'START' | 'MIDDLE' | 'FINISH' | 'TEMPLE_BONUS' | 'TEMPLE_BONUS_MIDDLE'
```

#### 獎勵類型枚舉

```typescript
enum BonusType {
  FROZEN = 0,        // 冰凍：鎖定兌現
  TEMPLE = 1,        // 神殿：觸發輪盤小遊戲
  TRIPLE = 2,        // 三倍：特殊掉落動畫
  FROZEN_TEMPLE = 3  // 冰凍神殿
}
```

#### 驗證錯誤枚舉

```typescript
enum ValidationError {
  MIN_BET = 2,
  MAX_BET = 12,
  FREE_BET = 27
}
```

#### 核心介面

| 介面 | 關鍵欄位 | 說明 |
|------|---------|------|
| `FloorInfo` | odd, floorType, bonusType | 單一樓層資訊 |
| `FloorData` | index, floorInfo, outcome, isFrozen | 樓層完整資料 |
| `PlayerInfo` | id, name, bet, balance, possibleWin, win, winCoefficient, currency | 玩家資訊 |
| `GameInfo` | status, coefficients[], floorData[], currentFloorIndex, checkHash, salt, word, frozenCoefficients[], bonusWheelCoefficients[], isTempleFrozenWheel, isTempleFrozenWin | 遊戲資訊 |
| `PartnerConfig` | coinRate, currencyId, quickBets, precision, defaultBet, minBet, maxBet, maxWin | 合作夥伴配置 |
| `LeaderEntry` | playerId, playerName, avatar, amount, coefficient, currency | 排行榜條目 |
| `HistoryTicket` | id, bet, win, coefficient, currency, timestamp, floors[], checkHash | 歷史記錄 |
| `PlayerBet` | oddsId, oddsPlayerId, oddsPlayerName, oddsBet, oddsWin, oddsTime, oddsCurrency | 玩家投注 |
| `TempleBonusState` | isActive, winIndex, coefficient | 神殿獎勵狀態 |
| `GameState` | 包含以上所有 + isIntroOpen, isTabsPopupOpen, additionalBetAmount, isReadyThrowFloor, isCashoutFrozen, resultCoefficients[] | 完整遊戲狀態 |
| `TowerDimension` | width, height, asset | 塔層尺寸 |

#### 物理常數 (`PHYSICS_CONFIG`)

| 常數 | 值 | 說明 |
|------|-----|------|
| gravity | 5 | 重力加速度 |
| towerFriction | 1 | 塔層摩擦力 |
| towerRestitution | 0 | 塔層彈性 (無反彈) |
| towerFrictionAir | 0.05 | 空氣阻力 |
| constraintStiffness | 0.4 | 繩索剛度 |
| mobileRopeLength | 66 | Mobile 繩索長度 |
| dropDuration | 1000 | 掉落時間 (ms) |
| swingTimeMobile | 1200 | Mobile 擺動週期 (ms) |
| swingTimeDesktop | 1400 | Desktop 擺動週期 (ms) |
| swingVerticalBounce | 16 | 擺動垂直彈跳 |
| angleToleranceDeg | 10 | 成功判定角度容差 (度) |
| groundHeight | 15 | 地面高度 |
| shakeDuration | 150 | 震動持續時間 (ms) |
| shakeValues | [5, -5, 5, -5, 0] | 震動序列 (px) |

#### 動畫常數 (`ANIM`)

| 常數 | 值 (ms) | 說明 |
|------|---------|------|
| cameraScrollUp | 500 | 相機上移 |
| cameraScrollDown | 2000 | 相機下移 |
| towerAngleCorrection | 2000 | 塔層角度修正 |
| templeZoomInScale | 1250 | 神殿放大 |
| templeZoomInPivot | 1000 | 神殿放大中心 |
| templeZoomOut | 500 | 神殿縮小 |
| wheelSpin | 4000 | 輪盤旋轉 |
| wheelBounce | 1000 | 輪盤彈跳 |
| wheelRounds | 9 | 輪盤旋轉圈數 |
| coeffSmokeScale | 1000 | 倍率煙霧 |
| coeffTextScaleIn | 200 | 倍率文字放大 |
| dropSmokeScale | 1000 | 掉落煙霧 |
| balloonReturn | 2000 | 氣球返回 |
| sunRotation | 15000 | 太陽旋轉週期 |
| floorResize | 300 | 樓層縮放 |
| finishCleanDelay | 1500 | 結束清理延遲 |
| finishReadyDelay | 2000 | 結束就緒延遲 |

#### 其他常數

| 常數 | 值 | 說明 |
|------|-----|------|
| BIG_WIN_THRESHOLD | 5 | 大獎倍數門檻 |
| TEMPLE_WHEEL_COEFFICIENTS | [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4] | 神殿輪盤倍率表 |
| BONUS_TYPE_NAMES | ['frozen', 'temple', 'triple'] | 獎勵類型名稱 |

#### 工具函式

| 函式 | 簽名 | 說明 |
|------|------|------|
| `getScaleFactor` | `(isMobile: boolean) => number` | mobile: 0.75, desktop: 1 |
| `getTowerDimensions` | `(xe: number) => Record<string, TowerDimension>` | 回傳 tower1-5 + frozen/temple/triple 尺寸 |

### 7.3 Redux Store

#### store/index.ts

```typescript
export const store = configureStore({ reducer: { game: gameReducer } })
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

#### store/gameSlice.ts — 26 個 Action Creators

| # | Action | 參數類型 | 商業邏輯 |
|---|--------|---------|---------|
| 1 | `setInitialState` | `Partial<GameState>` | 合併初始狀態至 state |
| 2 | `setInitialStateHistory` | `HistoryTicket[]` | 設定 `state.history` |
| 3 | `setBetAmount` | `number` | **clamp(minBet, maxBet)**，設定 `playerInfo.bet` |
| 4 | `setAdditionalBetAmount` | `number` | 設定 `state.additionalBetAmount` |
| 5 | `setBalance` | `number` | 直接設定 `playerInfo.balance` |
| 6 | `updateBalance` | `number` | 餘額增減 `playerInfo.balance += payload` |
| 7 | `setPossibleWin` | `number` | 設定 `playerInfo.possibleWin` |
| 8 | `setGameStatus` | `GameStatus` | 切換 `gameInfo.status` |
| 9 | `addStake` | `{floorsInfo, isFinished, winCoefficient, balance}` | 狀態→MIDDLE，扣除餘額，`possibleWin = bet * winCoefficient`，重置樓層資料 |
| 10 | `step` | `{floorsInfo, isFinished, winCoefficient, bonusType}` | 新增樓層 (bonusType===0 標記冰凍)，更新倍率，推入 resultCoefficients，isFinished 時 win=0 |
| 11 | `setFloorOutcome` | `{index, outcome}` | 設定指定樓層結果 |
| 12 | `setIsReadyThrowFloor` | `boolean` | 控制是否可投擲下一層 |
| 13 | `setFinishGameState` | `{win, winCoefficient, balance}` | 狀態→FINISH，設定贏得金額，更新餘額 |
| 14 | `setFrozeCoefficients` | `number[]` | 設定冰凍倍率列表 |
| 15 | `setCashoutFrozen` | `boolean` | 鎖定/解鎖兌現按鈕 |
| 16 | `setBonusWheelWinIndex` | `number` | 設定輪盤結果，計算 `coefficient = bonusWheelCoefficients[winIndex]` |
| 17 | `setTempleBonusActive` | `boolean` | 啟動/關閉神殿獎勵 |
| 18 | `setLeadersCurrent` | `LeaderEntry[]` | 即時排行榜 |
| 19 | `setLeadersDaily` | `LeaderEntry[]` | 今日排行榜 |
| 20 | `setLeadersMonthly` | `LeaderEntry[]` | 本月排行榜 |
| 21 | `setPlayerBets` | `PlayerBet[]` | 其他玩家投注列表 |
| 22 | `addHistoryTicket` | `HistoryTicket` | 新增歷史 (unshift, 上限 50 筆, pop 溢出) |
| 23 | `setPartnerConfig` | `PartnerConfig` | 設定合作夥伴配置 |
| 24 | `setIsIntroOpen` | `boolean` | 開關介紹面板 |
| 25 | `setIsTabsPopupOpen` | `boolean` | 開關分頁彈窗 |
| 26 | `cleanData` | `void` | 重置：status→START，清除 floorData/coefficients/frozenCoefficients/resultCoefficients，重置 win/winCoefficient/possibleWin/isReadyThrowFloor/isCashoutFrozen/templeBonusState |

#### 初始狀態

```
playerInfo.bet = 5
playerInfo.balance = 0
playerInfo.currency = 'TWD'
gameInfo.status = 'START'
partnerConfig.quickBets = [5, 10, 20, 50, 100]
gameInfo.bonusWheelCoefficients = TEMPLE_WHEEL_COEFFICIENTS
```

### 7.4 Hooks

#### hooks/useAppStore.ts

| Hook | 類型 |
|------|------|
| `useAppDispatch` | `useDispatch.withTypes<AppDispatch>()` |
| `useAppSelector` | `useSelector.withTypes<RootState>()` |

#### hooks/useGameActions.ts — 3 大核心遊戲操作

##### `handleAddStake()` — 開始遊戲/下注

```
1. Guard: gameStatus !== 'START' || bet > balance → return
2. 呼叫 mockApi.addStake(bet)
3. dispatch addStake({ floorsInfo, isFinished, winCoefficient, balance })
4. dispatch setIsReadyThrowFloor(true)
```

Dependencies: `[dispatch, bet, gameStatus, balance]`

##### `handleStep()` — 建造下一層

```
1. Guard: gameStatus !== 'MIDDLE' → return
2. dispatch setIsReadyThrowFloor(false)
3. 呼叫 mockApi.step()
4. dispatch step({ floorsInfo, isFinished, winCoefficient, bonusType })
5. 如果 isFinished:
   └─ setTimeout(800ms) → play('floorFail')
      → dispatch setFinishGameState({ win: 0, winCoefficient, balance: 0 })
      → setTimeout(finishCleanDelay=1500ms) → dispatch cleanData()
6. 如果成功, 依 bonusType:
   ├─ FROZEN(0): play('frozenFloor')
   ├─ TEMPLE(1): play('templeFloor')
   │   → setTimeout(1000ms) → dispatch setGameStatus('TEMPLE_BONUS_MIDDLE')
   │   → play('templeBonusMount')
   │   → setTimeout(500ms) → dispatch setGameStatus('TEMPLE_BONUS')
   │   → mockApi.templeBonusResult()
   │   → dispatch setBonusWheelWinIndex + setTempleBonusActive(true)
   ├─ TRIPLE(2): play('floorDropTriple')
   └─ 一般: play('floorDrop')
7. dispatch setIsReadyThrowFloor(true)
```

Dependencies: `[dispatch, gameStatus]`

##### `handleCashout()` — 兌現離場

```
1. Guard: gameStatus !== 'MIDDLE' → return
2. 呼叫 mockApi.cashout()
3. dispatch setFinishGameState({ win, winCoefficient, balance })
4. winCoefficient >= BIG_WIN_THRESHOLD(5) → play('bigWin'), 否則 play('win')
5. dispatch addHistoryTicket({ id, bet, win, coefficient, currency: 'TWD', timestamp, floors: [] })
6. setTimeout(finishCleanDelay=1500ms) → dispatch cleanData()
```

Dependencies: `[dispatch, gameStatus, bet]`

### 7.5 API/服務層

#### services/mockService.ts — 模擬伺服器

##### 輔助函式 (不匯出)

| 函式 | 簽名 | 說明 |
|------|------|------|
| `rand` | `(min, max) => number` | 隨機浮點數 |
| `randInt` | `(min, max) => number` | 隨機整數 |
| `pick` | `<T>(arr: T[]) => T` | 隨機取陣列元素 |
| `generateFloorCoefficient` | `(floorIndex) => number` | 查表 BASE_COEFFICIENTS[min(index,14)] + ±15% 變異 |
| `generateBonusType` | `(floorIndex) => number \| null` | index < 2 → null; 8% 冰凍, 4% 神殿, 4% 三倍 |
| `shouldCrash` | `(floorIndex) => boolean` | 基礎失敗率 0.1 + index*0.03, 上限 0.6 |

##### 基礎倍率表

```
BASE_COEFFICIENTS = [1.2, 1.4, 1.6, 1.9, 2.2, 2.7, 3.2, 4.0, 5.0, 6.5, 8.0, 10.0, 13.0, 17.0, 22.0]
```

##### 模組級狀態 (不匯出)

`currentGameId`, `floorIndex`, `currentCoefficient`, `isFinished`, `currentBet`

##### mockApi 方法

| 方法 | 參數 | 回傳 | 商業邏輯 |
|------|------|------|---------|
| `getInitialState()` | — | 完整初始狀態 | balance: 10000, defaultBet: 5, 生成 leaderboards 和 history |
| `addStake(betAmount)` | `number` | `{gameId, validation, floorsInfo, isFinished, win, winCoefficient, balance, nextFloorType}` | 重置遊戲狀態、生成首層倍率、balance = -betAmount |
| `step()` | — | `{gameId, validation, floorsInfo, isFinished, win, winCoefficient, nextFloorType, bonusType}` | 遞增 floorIndex、shouldCrash() 判定、generateBonusType()、generateFloorCoefficient() |
| `cashout()` | — | `{gameId, win, winCoefficient, balance}` | **win = bet * currentCoefficient** |
| `templeBonusResult()` | — | `{winIndex, coefficient}` | 隨機 0~9，查表取倍率 |

##### 資料產生器 (匯出)

| 函式 | 參數 | 說明 |
|------|------|------|
| `generatePlayerBets` | `(count=15)` | 60% 勝率的模擬投注 |
| `generateLeaders` | `(count=10)` | 按金額排序的排行榜 |
| `generateHistory` | `(count=8)` | 65% 勝率的歷史記錄 |

#### services/connectionService.ts — SignalR 即時連線

##### SignalR Hub 事件處理 (8 個)

| 事件 | dispatch 動作 |
|------|--------------|
| `GetInitialState` | `setInitialState(data)` |
| `History` | `setInitialStateHistory(data.tickets)` |
| `AddStake` | `addStake(data)` + `setBalance(data.balance)` |
| `Step` | `step(data)` |
| `FinishGame` | `setFinishGameState(data)` |
| `TempleBonusResult` | `setBonusWheelWinIndex(data.winIndex)` + `setTempleBonusActive(true)` + `setGameStatus('TEMPLE_BONUS')` |
| `UpdateWinners` | 條件式更新排行榜 |
| `CheckHash` | `setCheckHash(data)` **(未定義)** |

連線狀態處理：`onreconnecting`, `onreconnected`, `onclose` (console.log)

##### SignalR 呼叫方法 (5 個)

| 方法 | Hub 呼叫 | 用途 |
|------|----------|------|
| `addStake(betAmount)` | `invoke('AddStake', {betAmount})` | 下注 |
| `step()` | `invoke('Step')` | 建造下一層 |
| `cashout()` | `invoke('Cashout')` | 兌現 |
| `getHistory()` | `invoke('GetHistory')` | 取得歷史 |
| `getLeaders(type)` | `invoke('GetLeaders', {type})` | 取得排行榜 (current/daily/monthly) |

其他方法：`connect(hubUrl)`, `disconnect()`

#### services/soundService.ts — 音效管理

| 方法 | 簽名 | 說明 |
|------|------|------|
| `load()` | `async () => Promise<void>` | 建立 AudioContext，fetch + decode 兩個 MP3 |
| `play(name)` | `(name: keyof typeof SOUND_SPRITES) => void` | 播放 SFX sprite (切片 buffer start/duration) |
| `startMusic()` | `() => void` | 播放循環背景音樂 |
| `stopMusic()` | `() => void` | 停止背景音樂 |
| `toggleMute()` | `() => boolean` | 切換靜音，回傳新值 |
| `toggleMusic()` | `() => boolean` | 切換音樂，停止或啟動，回傳新值 |

私有欄位：`audioCtx`, `sfxBuffer`, `bgBuffer`, `bgSource`, `isMuted`, `isMusicMuted`

### 7.6 物理引擎 (`physics/TowerPhysics.ts`)

**Matter.js 2D 物理引擎**

#### 介面

```typescript
interface SceneConfig { width: number; height: number; isMobile: boolean }
interface TowerPhysicsCallbacks { onFloorLanded; onFloorFailed; onShake }
interface FloorBody { body: Matter.Body; index: number; outcome: 'success' | 'failure' | null; floorInfo: FloorInfo }
```

#### 靜態物體

| 物體 | 類型 | 屬性 |
|------|------|------|
| `ground` | Static | friction: 1 |
| `deadLine` | Static Sensor | 掉到此處即失敗 |
| `basisTower` | Static | slop: 2 |

#### 核心機制

| 功能 | 方法 | 實現 |
|------|------|------|
| 吊掛樓層 | `createHangingFloor(floorIndex, floorInfo, outcome)` | 雙繩約束 (constraintA + constraintB)，左右半寬偏移 |
| 繩降動畫 | `animateRopeDrop(stackHeight, startY, onComplete)` | 從 -200 下降至目標高度，二次 InOut 緩動 (`t < 0.5 ? 2*t*t : -1 + (4-2t)*t`) |
| 擺動 | `startSwing()` | xStart/xEnd 間二次 InOut 緩動交替，遞迴呼叫 |
| 停止擺動 | `stopSwing()` | cancelAnimationFrame |
| 掉落 | `dropFloor()` | 停止擺動，設定 isDropping，移除雙繩約束 |
| 碰撞判定 | `setupCollisionEvents()` | 監聽 `'collisionStart'`：死亡線→失敗；地面/塔台/塔層→檢查角度 |
| 角度判定 | `handleFloorContact()` | 角度 ≤ ±10° → 成功(設為靜態, 角度歸零)；否則→失敗 |
| 示範樓層 | `createIdleFloor()` | index=-1, odd=1.32, floorType=1, 開始擺動 |

#### 建構參數計算

```
xe = getScaleFactor(isMobile)  // mobile: 0.75, desktop: 1
groundY = height - (isMobile ? 105 : 120)
deadLineY = height - (isMobile ? 200 : 250)
basisX = width / 2
xStart = isMobile ? ratio-based : 450
xEnd = width - xStart
towerWidth = 140 * xe
towerHeight = 175 * xe
hookY = -95
```

#### 公開 API (16 個方法)

| 方法 | 回傳 | 說明 |
|------|------|------|
| `createHangingFloor(floorIndex, floorInfo, outcome)` | void | 建立吊掛中的新樓層 |
| `dropFloor()` | void | 釋放當前樓層 |
| `start()` | void | 啟動 Matter.js Runner |
| `update()` | void | No-op (Runner 自動更新) |
| `getFloors()` | FloorBody[] | 取得所有已落地樓層 + 當前樓層 |
| `getBasisTower()` | Matter.Body | 取得基礎塔台物體 |
| `getGround()` | Matter.Body | 取得地面物體 |
| `reset()` | void | 停止擺動，移除所有樓層和約束 |
| `destroy()` | void | 停止擺動，停止 Runner，清除 World 和 Engine |
| `getFloorCount()` | number | 已落地樓層數 |
| `createIdleFloor()` | void | 建立示範擺動樓層 |
| `removeIdleFloor()` | void | 移除示範樓層 (index === -1) |
| `getHookPosition()` | {x, y} \| null | 取得吊鉤位置 |
| `getCurrentFloor()` | FloorBody \| null | 取得當前吊掛/掉落中的樓層 |
| `getConstraints()` | {a, b} \| null | 取得雙繩約束 |
| `getGroundY()`, `getBasisX()`, `getXe()` | number | 取得場景參數 |

### 7.7 UI 元件 — 完整互動邏輯

#### App.tsx — 根元件

```
App
├── Provider (Redux store)
├── GlobalStyles
├── GameInitializer (useEffect on mount):
│   ├── mockApi.getInitialState()
│   ├── dispatch setInitialState(...)
│   ├── dispatch setPlayerBets(initialState.playerBets)
│   ├── soundService.load()
│   └── setInterval(5000ms) → dispatch setPlayerBets(generatePlayerBets())
└── GameLayout
```

#### GameLayout.tsx — 主佈局

```
AppWrapper > AppInner > ContentWrapper > HeightFull > DesktopLayout
├── MainContainer#main-container
│   ├── GameCanvas
│   ├── LogoContainer > img (logo.webp)
│   ├── FairnessButton > InfoButton > ShieldCheckIcon
│   ├── ResultsColumn
│   ├── WinLoseBanner
│   └── BetPanel > BetPanelInner
│       ├── BetRow > BetControls + CashoutButton
│       └── RightBuild > BuildButton
└── RightSidebar
```

Styled components (不匯出): `AppWrapper`, `AppInner`, `ContentWrapper`, `DesktopLayout`, `HeightFull`, `MainContainer`, `LogoContainer`, `FairnessButton`, `InfoButton`, `InfoButtonInner`, `BetPanel`, `BetPanelInner`, `LeftControls`, `BetRow`, `RightBuild`

#### GameCanvas.tsx — PixiJS 遊戲畫布

**常數：**
- SCENE_WIDTH=1080, SCENE_HEIGHT=810, SCENE_FULL_HEIGHT=3374, XE=1
- TOWER_FRAME: floorType 1-5 → texture keys 'tower-1'~'tower-5'
- BONUS_FRAME: bonusType 0/1/2 → texture keys
- TOWER_SPRITE_DIMS: 每種 texture 的尺寸

**Refs (useRef)：**
`wrapperRef`, `physicsRef`, `appRef`, `sheetRef`, `floorSpritesRef` (Map), `hookSpriteRef`, `cableSpriteRef`, `bgBackRef`, `cloudsContainerRef`, `sunSpriteRef`, `sceneMainRef`, `prevFloorCountRef`

**Redux 狀態：**
- `gameStatus`, `floorData` (via useAppSelector)

**Callbacks：**
- `handleFloorLanded(_floorIndex, success)`: 失敗→dispatch setGameStatus('FINISH')；成功→dispatch setIsReadyThrowFloor(true)
- `handleFloorFailed(_floorIndex)`: play('floorFail'), dispatch setGameStatus('FINISH')
- `handleShake()`: CSS transform 震動序列 (3px, -3px, 2px, -2px, 0) 每 30ms

**useEffect #1 — PixiJS + Physics 初始化：**
- 建立 Application (2160x1620 at resolution 2, antialias, backgroundAlpha: 0)
- 載入 sprite atlas (`/images/towerrush/global/beforeLoad/global.json` + `.webp`)
- 載入背景 textures: `background-back.webp`, `background-front.webp`, `basis-tower.webp`
- 場景圖構建：
  - `scene-container` (sortableChildren) > `scene-main-container` (pivoted)
  - `background-container` (zIndex 1): 遠景 + 前景(太陽/光芒/地面) + 基礎塔台
  - `clouds-container`: 3 朵雲 (持續漂移, 邊緣循環)
  - `tower-composition-container`: 吊鉤 sprite + 纜繩 sprite + towers container
- 建立 TowerPhysics 實例，啟動，建立示範樓層
- **Ticker 渲染循環：**
  1. 旋轉太陽 (持續)
  2. 漂移雲朵 (wraps at edges)
  3. 同步物理引擎樓層 position/rotation → PixiJS sprites (按需建立)
  4. 同步吊鉤 sprite 位置
  5. 同步纜繩 sprite (從塔頂伸向吊鉤)
- **第二個 Ticker callback：** Graphics API 繪製起重機垂直纜繩線
- Cleanup: destroy physics, PixiJS app, clear sprite map

**useEffect #2 — 新樓層資料 (deps: [floorData])：**
- Guards: 無物理 / 無樓層 / 數量未變
- 移除示範樓層 sprite (index -1) 和物理 idle floor
- createHangingFloor(最新 floorData)
- setTimeout(600ms): dropFloor() + play('hang')

**useEffect #3 — 遊戲重置 (deps: [gameStatus])：**
- gameStatus === 'START': reset physics, clear prevFloorCountRef, destroy all floor sprites, createIdleFloor

#### BuildButton.tsx

**Redux：** `gameStatus`, `isReady`, `balance`, `bet`
**Hook：** `useGameActions()` → `handleAddStake`, `handleStep`

**商業邏輯：**
- `isStart = gameStatus === 'START'`
- `isPlaying = gameStatus === 'MIDDLE'`
- `canAct = isStart ? bet <= balance : isPlaying && isReady`

**事件：** `handleClick()` → `isStart ? handleAddStake() : handleStep()`
**UI：** 按鈕文字 "開始" (START) / "建造" (MIDDLE)，帶動態捲動線條 (30s infinite animation)

#### CashoutButton.tsx

**Redux：** `gameStatus`, `possibleWin`, `currency`, `isFrozen`
**Hook：** `useGameActions()` → `handleCashout`

**商業邏輯：**
- `isActive = gameStatus === 'MIDDLE'`
- 按鈕 disabled when `!isActive || isFrozen`
- `isFrozen` 時使用 `FrozenInner` 樣式 (藍色漸層)

**事件：** `onClick={handleCashout}`
**UI：** "兌現" + `<AmountBox amount={isActive ? possibleWin : 0}>`

#### BetControls.tsx

**Redux：** `dispatch`, `betAmount`, `balance`, `gameStatus`
**商業邏輯：** `disabled = gameStatus !== 'START'`

**事件處理器：**

| 控制 | onClick | 說明 |
|------|---------|------|
| 全押按鈕 | `dispatch(setBetAmount(balance))` | 投注全部餘額 |
| − 按鈕 | `dispatch(setBetAmount(betAmount - 1))` | 減少 1 |
| + 按鈕 | `dispatch(setBetAmount(betAmount + 1))` | 增加 1 |
| x2 按鈕 | `dispatch(setBetAmount(betAmount * 2))` | 翻倍 |
| 輸入框 onChange | `parseFloat(value) → setBetAmount(val)` | 直接輸入 (NaN 保護) |

#### ResultsColumn.tsx

**Redux：** `resultCoefficients`, `gameStatus`
**商業邏輯：** 隱藏條件 = `resultCoefficients.length === 0 || gameStatus === 'START'`
**UI：** 垂直倍率徽章列 (如 x1.2, x1.5)，冰凍層藍/白配色，一般金色，slideIn 動畫

#### WinLoseBanner.tsx

**Redux：** `gameStatus`, `win`, `winCoeff`, `currency`
**商業邏輯：** 僅 `FINISH` 狀態顯示

三種渲染路徑：
1. **大獎** (`winCoeff >= 5 && win > 0`): 全螢幕 Backdrop + BigWinPopup (scale-in/out animation) + "Congratulations" + "You Win" + 金額
2. **一般勝利** (`win > 0`): 底部橫幅 WinBanner + "WIN" + AmountBox
3. **失敗**: 底部橫幅 LoseBanner + "LOSE"

#### GameHeader.tsx

**Redux：** `winAmount`, `balance`, `currency`
**UI：** "赢 :" + winAmount | AmountBox(balance, currency) | Clock | PingHighIcon | MenuIcon

#### Clock.tsx

**State：** `[time, setTime] = useState(() => formatTime(new Date()))`
**useEffect (deps: [])：** `setInterval(1000ms)` → setTime(formatTime(new Date()))
**Helper：** `formatTime(date) → 'HH:MM'` 零填充

#### SvgIcons.tsx — 5 個 SVG 圖示

| 元件 | 用途 |
|------|------|
| `MinusIcon` | 減少按鈕 (水平線) |
| `PlusIcon` | 增加按鈕 (十字) |
| `ShieldCheckIcon` | 公平性盾牌勾選 |
| `MenuIcon` | 漢堡選單 (3 線) |
| `PingHighIcon` | 3 格訊號強度 (綠色漸層) |

#### AmountBox.tsx

**Props：** `{ amount: number; currency: string; testId?: string }`
**UI：** `amount.toLocaleString()` + currency，附 `data-testid`

#### RightSidebar.tsx

**State：** `[activeTab, setActiveTab] = useState(0)`
**常數：** `TABS = [{key:'players', label:'玩家'}, {key:'history', label:'歷史'}, {key:'top', label:'頂部'}]`

**渲染：**
- GameHeader
- SliderTabs (tabs, activeIndex, onChange)
- 條件面板：index 0 → PlayerTable | index 1 → LeaderboardPanel(history) | index 2 → LeaderboardPanel(top)

#### SliderTabs.tsx

**Props：** `{ tabs: {key, label}[]; activeIndex: number; onChange: (index) => void }`
**UI：** Tab 列表 + 滑動指示器 (Switcher)，`translateX(index * 100%)`，寬度 `100/count%`

#### PlayerTable.tsx

**Redux：** `playerBets`
**UI：** 表格欄位 "球员 ID" | "賭注 TWD" | "赢取 TWD" | "投注时间"
- 勝利行 (oddsWin > 0) 使用 `--winRowBg` 背景色和綠色 WinCell
- 非勝利行 oddsWin 顯示 "-"

#### LeaderboardPanel.tsx

**Props：** `{ tabType: 'history' | 'top' }`
**State：** `[subTab, setSubTab] = useState<'current' | 'daily' | 'monthly'>('current')`
**Redux：** `leadersCurrent`, `leadersDaily`, `leadersMonthly`, `history`

**兩種模式：**
1. `tabType === 'history'`: 歷史列表，顯示 `x{coefficient.toFixed(2)}` + 贏得金額。空狀態："暫無歷史記錄"
2. `tabType === 'top'`: 3 子分頁 ("即時"/"今日"/"本月")，依 subTab 選取 leaders 陣列，顯示 playerName + amount.toLocaleString() + `x{coefficient.toFixed(2)}`。空狀態："暫無資料"

**事件：** 子分頁按鈕 `onClick={() => setSubTab('current'|'daily'|'monthly')}`

### 7.8 全域樣式 (`styles/GlobalStyles.ts`)

**@font-face 宣告：** RubikRegular, RubikMedium, RubikBold, RubikBlack, RubikLight (all .woff)

**CSS 自訂屬性 (50+)：** 顏色, 漸層, 字型, 圓角, 圖片 URL, z-index 結構

**關鍵動畫 Keyframes：**

| 動畫名 | 用途 |
|--------|------|
| `buildBtnLines` | 建造按鈕線條滾動 |
| `progressAnimation` | 載入進度條 (-85% → -10%) |
| `progressAnimationEnd` | 進度條結束 (-10% → 0%) |
| `bigWinBounceIn` | 大獎彈入 |
| `bigWinScaleOut` | 大獎縮出 |
| `resultSlideIn` | 倍率徽章滑入 |

**全域重置：** `* { margin: 0; padding: 0; box-sizing: border-box }`，html/body/#root 全尺寸，user-select: none
**按鈕/輸入重置：** cursor pointer, no borders/outlines, transparent backgrounds
**滾動條：** thin, translucent

---

## 八、商業邏輯總結

### 8.1 遊戲流程

```
START
  │
  ├── addStake(bet) ──→ MIDDLE (扣除餘額, 建立首層)
  │                       │
  │                       ├── step() [成功, 無獎勵] ──→ MIDDLE (繼續建造)
  │                       ├── step() [成功, FROZEN] ──→ MIDDLE (鎖定兌現)
  │                       ├── step() [成功, TRIPLE] ──→ MIDDLE (特殊動畫)
  │                       ├── step() [成功, TEMPLE] ──→ TEMPLE_BONUS_MIDDLE
  │                       │                               │
  │                       │                               └──→ TEMPLE_BONUS (輪盤)
  │                       │                                       │
  │                       │                                       └──→ MIDDLE (獲得倍率)
  │                       │
  │                       ├── step() [失敗] ──→ FINISH (win=0, 樓層倒塌)
  │                       │
  │                       └── cashout() ──→ FINISH (win = bet * coefficient)
  │
  └── FINISH ──→ (1500ms) ──→ cleanData() ──→ START
```

### 8.2 賠率/風險模型

| 機制 | 值 |
|------|-----|
| 基礎倍率 | 1.2x ~ 22x (15 級遞增) |
| 失敗機率 | `10% + 樓層數 * 3%`，上限 60% |
| 大獎門檻 | 倍率 >= 5x |
| 神殿輪盤 | [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4] 等機率 |

### 8.3 獎勵系統

| 獎勵 | 觸發機率 | 條件 | 效果 |
|------|---------|------|------|
| 冰凍 (FROZEN) | 8% | 樓層 >= 3 | 鎖定兌現按鈕，藍色視覺效果 |
| 神殿 (TEMPLE) | 4% | 樓層 >= 3 | 觸發輪盤小遊戲，額外倍率加成 |
| 三倍 (TRIPLE) | 4% | 樓層 >= 3 | 特殊掉落動畫，三倍加成 |

### 8.4 貨幣系統

| 項目 | 值 |
|------|-----|
| 預設貨幣 | TWD (新台幣) |
| 初始餘額 | 10,000 |
| 預設投注 | 5 |
| 快捷投注 | [5, 10, 20, 50, 100] |
| 可能贏得 | bet * winCoefficient |

### 8.5 物理判定

| 項目 | 規則 |
|------|------|
| 成功條件 | 落地角度 <= ±10° |
| 成功處理 | 設為靜態, 角度歸零, 速度清零 |
| 失敗條件 | 落地角度 > ±10° 或觸碰死亡線 |
| 擺動速度 | Desktop 1400ms / Mobile 1200ms 週期 |
| 繩索掉落 | 1000ms, 二次 InOut 緩動 |

---

## 九、已發現的問題

### 9.1 編譯錯誤

| 位置 | 問題 |
|------|------|
| `connectionService.ts` | 引入 `setCheckHash` — gameSlice 中**未定義**此 action |

### 9.2 邏輯 Bug

| 位置 | 問題 |
|------|------|
| `mockService.ts:190` | `currentCoefficient * odd / currentCoefficient * odd` 因運算子優先序等於 `odd²`（死碼，被第 192 行覆蓋） |

### 9.3 Payload 不匹配

| 位置 | 問題 |
|------|------|
| `connectionService.ts` 的 `AddStake` handler | 使用 `floorData`/`coefficients` 欄位，但 reducer 預期 `floorsInfo`/`isFinished`/`winCoefficient` |
| `connectionService.ts` 的 `Step` handler | 使用 `coefficient` 欄位，但 reducer 預期 `winCoefficient`/`bonusType` |
| `connectionService.ts` 的 `FinishGame` handler | 傳入額外 `status` 欄位（reducer 已硬編碼 'FINISH'） |

### 9.4 未使用的定義

| 項目 | 說明 |
|------|------|
| `additionalBetAmount` | state 中定義但無元件讀取 |
| `isIntroOpen` | state 中定義但無元件讀取 |
| `isTabsPopupOpen` | state 中定義但無元件讀取 |
| `ValidationError` enum | 類型定義但從未引用 |
| `partnerConfig.quickBets` | 定義 [5,10,20,50,100] 但 UI 只有 x2 按鈕 |

### 9.5 版本衝突

| 問題 | 說明 |
|------|------|
| React 版本 | towerrush 宣告 18.2.0，engine/launcher 提供 18.3.1（singleton 取較高版） |
| RTK 版本 | towerrush 宣告 2.6.1，launcher 提供 2.8.2（singleton 取較高版） |

### 9.6 CSS 問題

| 問題 | 說明 |
|------|------|
| `SmoochSansBlack` | @font-face 重複宣告 (完全相同) |
| woff2 格式 | 部分宣告格式標記為 `format("woff")` 而非 `format("woff2")` |
| `font-display` | 57 個 @font-face 中僅 1 個 (JostRegular) 使用 `font-display: swap` |
