# gx-launcher-client/v49 — JS 檔案逐一分析

> 拆分自 js-chunks-detail-analysis.md | 產生日期：2026-03-25

---

22 個 webpack chunks，負責遊戲協調、狀態管理和服務整合。

## 按功能分組

### GROUP 1：Redux 狀態管理

| Chunk | Module ID | 內容 |
|-------|-----------|------|
| 9734 | 4721, 9734 | **launcherSlice** — 中央 Redux slice。60+ selectors, 全部 actions, bonus reducers |
| 9879 | 9879 | **Redux Toolkit + Immer** — createSlice/configureStore/createAsyncThunk/createSelector/Immer/Reselect |
| 632 | 8517, 8914, 632 | **初始 Redux 狀態** — 完整 store 預設值 + 常數 (REMOTE_CLIENT_URLS, MAX_AUTOBET=100, MAX_AUTOCASHOUT=699999.99) |

#### launcherSlice 關鍵 Selectors

| Selector | 回傳值 |
|----------|--------|
| `selectPlayerBalance` | 玩家餘額 |
| `selectResources` | 翻譯資源 |
| `selectPopups` | 當前彈窗狀態 |
| `selectSettings` | 遊戲設定 |
| `selectCashBackInfo` | 回饋資訊 |
| `selectActiveLeaderBoardId` | 排行榜活躍 ID |
| `selectPartnerUIConfig` | 合作夥伴 UI 配置 |
| `selectNotifications` | 通知列表 |
| `selectToken` | 認證 token |
| `selectNetPosition` | 淨位置 |
| `selectBonuses` | 獎勵列表 |
| `selectGameAssetsAreLoading` | 資源載入中 |
| `selectIsDeactivated` | 帳號停用 |
| `selectHubIsConnected` | SignalR 連線狀態 |

### GROUP 2：SignalR 連線服務

| Chunk | Module ID | 內容 |
|-------|-----------|------|
| 1620 | 6866, 8718, 1620 | **ConnectionService** — SignalR 連線 + MessagePack 協議。匯出：ConnectionService, hubConnection, requestToServer, useSignalR, featuresHubConnection |

**ConnectionService 功能**：
- 使用 `@microsoft/signalr` + `@microsoft/signalr-protocol-msgpack`
- 自動重連、ping、錯誤處理
- `requestToServer` — 透過 SignalR 發送訊息
- `useSignalR` hook — React 元件中使用

### GROUP 3：Hub 請求模型

| Chunk | Module ID | 內容 |
|-------|-----------|------|
| 3370 | 6299 | **requestModelsV2** — BaseHubMethodNames (Ping/GetBalance/GetInitialState/GenerateHashCode/History/BonusInfo/BonusHistory/GetMaxWinners/GetLeaders/GetStatistics/GetGameResults/GetGameTickets/GetLastRoundTickets/ExpiredToken/Deactivated/LeaderboardStart/Finish/Info/PlayerWin/NetPosition), BaseHubRequests, BaseHubResponseModels, useBaseRequests |
| 3148 | 6299 | (重複，不同入口) |
| 3804 | 6299, 3804 | + **GetInitialStateMaxWinnersWrapper** — mount 時呼叫 getMaxWinners |
| 7311 | 687, 8713, 7311 | **requestModelsSlot** (Slot 專用) + **Controllers** (handleSoundsClick, openPopupDetails, handleGetPayTable, checkAutoBetValidation) + **MainMenuComponent** |

#### Controllers 商業邏輯

| Controller | 功能 |
|-----------|------|
| `handleSoundsClickController` | 切換音效/音樂 |
| `openPopupDetails` | 開啟促銷彈窗 |
| `handleGetPayTable` | 透過 SignalR 請求支付表 |
| `handleOpenRulesPopup` | 開啟規則彈窗 |
| `handleOpenChatPopup` | 開啟聊天彈窗 |
| `checkAutoBetValidation` | 驗證自動投注條件 (總損失/贏得/單次贏得限制) |

### GROUP 4：主佈局元件

| Chunk | Module ID | 元件 | 定位/佈局 |
|-------|-----------|------|----------|
| 1260 | 1260 | **LauncherGlassApp** — 主佈局 | flex row, 50.625em x 89em (desktop) |
| 1260 | 4825 | **BaseGameFallback** | under construction / session expired / waiting |
| 1260 | 1259 | **GameAsideInner** | 43.1875em height, rounded, themed bg |
| 1260 | 1519 | **BaseGlassLeftAside** | 左側欄 + logo |
| 1260 | 6750 | **BaseGlassRightAside** | 右側欄 + header + chat |

**LauncherGlassApp 渲染結構**：
```
CSS Variables → Loader → MediaPreloader → ConnectionService
├── Mobile: Header + Menu
├── Desktop: LeftAside + GameCenter + RightAside
├── Popups: Settings, Rules, Promotions, Cashback, Leaderboard, Chat, HashCode
├── Keyboard (mobile)
└── Notifications
```

### GROUP 5：遊戲頭部與工具列

| Chunk | Module ID | 元件 | 功能 |
|-------|-----------|------|------|
| 218 | 4458 | **GameHeader** | Desktop/mobile header, 通知, cashback glow, jackpot |
| 218 | 3820 | **useGameHeaderData** hook | 提供所有 header 資料 |
| 218 | 8715 | **importRemote** | 動態 Module Federation 載入器 — 載入 chat/leaderboard/rules/cashback 遠端 |
| 218 | 2093 | **ChatService** | 延遲載入 chat 微前端 |
| 218 | 661 | **GameAside** | 21.5em 寬, flex column, popup 時 blur |

### GROUP 6：彈窗服務

| Chunk | Module ID | 元件 | 管理的彈窗 |
|-------|-----------|------|-----------|
| 851 | 851 | **PopupService** | GlobalHistory, GlobalBonusHistory, PromotionsPopup, LeaderboardPopup/Table (remote), CheckHashCode, AboutHashCode, Mobile history/bonus, Keyboard, RulesService (remote), CashbackService (remote), ChatRegistryPopup (remote) |
| 2466 | 2466 | **PromotionsPopup** | Missions (remote), Leaderboard (remote), MoneyLand (remote), BankSystem (remote), Crashback (remote) |

### GROUP 7：設定與音效服務

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 2502 | 463 | **SettingsService** — 初始化音效/音樂, localStorage 持久化, GalaxsysSettings 自定義事件橋接 |
| 2502 | 1663 | 重新匯出 + `settings` 單例 (playSound/stopSound/setOnSound/playMusic/stopMusic/setOnMusic) |

### GROUP 8：通知服務

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 2051 | 2051 | **Mobile notification service** — toast 通知, 自動消除, portrait/landscape 適配 |

### GROUP 9：CSS 主題化

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 3758 | 1352 | **CSSVariablesLoader** — 從 JSON 載入 CSS 自定義屬性 (skinning), 透過 style.setProperty 應用至 :root |
| 3758 | 6567 | **MessagePack 回應反序列化** — GetBalance, GetInitialState, History, BonusInfo, Statistics, Leaders 等 |

### GROUP 10：工具/Helpers

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 6337 | 7749 | API 端點：`LAUNCHER_BACKEND_API_URL` = `https://lobby-api.jdduuee-54rg78cw.com` |
| 6337 | 6337 | **Helpers** — gameKindName, isMobile, isDemo, playerId, partnerId, culture, parseObjectToArray, getParamsFromUrl, mappedGlobalBonusHistory |

### GROUP 11：投注輸入 Hooks

| Chunk | Module ID | Hooks |
|-------|-----------|-------|
| 5544 | 8361 | **useBetPartInput** — 完整投注輸入管理 (增/減/倍/全押, 數字驗證, 鍵盤, FreeBet/FreeAmount 感知), **useNumberValidation** — 驗證 min/max |

### GROUP 12：Vendor 套件

| Chunk | Module ID | 套件 |
|-------|-----------|------|
| 6540 | 5287 | **React 18.3.1** 生產版 |
| 961 | 2551 | **ReactDOM 18.3.1** 生產版 |
| 4848 | 1020 | **JSX Runtime** (`react/jsx-runtime`) |
| 6257 | 6235 | **@msgpack/msgpack** — MessagePack 編碼/解碼 (用於 SignalR) |

### GROUP 13：錯誤邊界

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 7079 | 7079 | **ErrorBoundary** — componentDidCatch + window error/unhandledrejection 監聽 + Redux middleware 錯誤捕獲 |

---

## 安全性發現

多個檔案包含**洩漏的建構時環境變數**：
- **Azure DevOps PAT (base64)**：`ZGlnaXRhaW5cYXp1cmUuZGV2b3BzOjJkaWJsaXF3NnVmemllZGNyam4zbzZnY2RzNTczbm1nanp3Y2VhN3plYzZ1a3poYTNrMnE=`
- **Launcher API**：`https://lobby-api.jdduuee-54rg78cw.com`
- **所有 REACT_APP_\* 環境變數**（微前端路徑）
- **建構配置**（webpack 版本、node 版本、yarn 版本、所有 npm scripts）

---

## 跨檔案元件協作圖

```
main.js (Webpack Runtime)
  ├── 載入 window.engine (gx-engine-client/remoteEntry.js)
  │     └── 36 chunks: UI 元件、hooks、icons、表格、通知、CSS mixins
  ├── 載入 window.launcher (gx-launcher-client/remoteEntry.js)
  │     └── 21 chunks: Redux、SignalR、彈窗、設定、音效、佈局
  └── 載入 fg-towerrush-client chunks:
        ├── 5.js (主遊戲邏輯: Redux slice + React 元件 + PixiJS 場景 + Matter.js 物理 + Tween + 音效)
        │     ├── 引用 engine: icons, storage, api, helpers, hooks, constants, Shared/Global, TableWrapper, Buttons, Glass/Global
        │     ├── 引用 launcher: requestModelsV2, LauncherGlassApp, settingsService, launcherSlice, connectionService, errorBoundary, hooks, initialState, MaxWinnersWrapper, HistoryWrapper, LeaderBoardRightPane
        │     └── 使用 PixiJS (280+300+424), Matter.js (842), pixi-spine (808), styled-components (788), react-redux (113), Sentry (693)
        ├── 280.js (PixiJS 核心: 渲染器、紋理、幾何、著色器、顯示物件、Graphics、Sprite、Math)
        ├── 300.js (PixiJS 擴展: Application、ParticleContainer、AnimatedSprite、TilingSprite、BitmapText、Text)
        ├── 424.js (PixiJS 完整匯出 + 濾鏡 + 事件 + 無障礙 + Extract)
        ├── 208.js (React-PixiJS 橋接: Stage、Container、Sprite、Graphics + React Reconciler)
        ├── 808.js (pixi-spine: 多版本 Spine 運行時 3.7/3.8/4.0/4.1)
        ├── 842.js (Matter.js: 2D 物理引擎)
        ├── 693.js (Sentry v8.55.0: 錯誤追蹤 + React 整合 + Redux 整合)
        ├── 788.js (styled-components v5.3.11)
        ├── 113.js (react-redux)
        ├── 697.js (prop-types no-op)
        └── 118/654/678.js (chunk 完成標記)
```
