# gx-launcher-client v49 — 啟動器協調層分析

> 拆分自 cdn-full-analysis.md | 產生日期：2026-03-25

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
