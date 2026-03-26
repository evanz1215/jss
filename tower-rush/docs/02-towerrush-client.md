# fg-towerrush-client v98 — 遊戲客戶端分析

> 拆分自 cdn-full-analysis.md | 產生日期：2026-03-25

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
