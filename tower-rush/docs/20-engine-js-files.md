# gx-engine-client/v24 — JS 檔案逐一分析

> 拆分自 js-chunks-detail-analysis.md | 產生日期：2026-03-25

---

37 個 webpack chunks，提供 Galaxsys 遊戲平台的共用 UI 元件庫。

## 按功能分組

### GROUP 1：核心基礎設施

| Chunk | 檔案 | Module ID | 內容 |
|-------|------|-----------|------|
| 1193 | `1193.*.js` | 41179 | **MobileDetect** — 裝置/OS/瀏覽器嗅探 |
| 1344 | `1344.*.js` | 2694, 5556, 6925, 21020, 74848 | **PropTypes (生產版 no-op) + JSX runtime** — 基礎依賴 |
| 1534 | `1534.*.js` | 18512 | **useOrientationChange** hook — 監聽 portrait 媒體查詢 |
| 1783 | `1783.*.js` | 41783 | **localStorage 包裝器** — 以 gameKindName 為 key 前綴 |
| 8693 | `8693.*.js` | 8693 | **Key-Value 設定 store** — get/set/delete, 預設 precision=2 |
| 5629 | `5629.*.js` | (同 1344) | PropTypes/JSX 重複入口 |

### GROUP 2：CSS 工具系統

| Chunk | Module ID | 匯出的 mixins |
|-------|-----------|--------------|
| 1300 | 55103 | `styledFlex`, `fullSize`, `textTruncate`, `textGradient`, `centerPosition`, `scrollbarStyles`, `hiddenScrollbar`, `popupCloseButton`, `fullscreenBackdrop`, `popupContentPadding` |
| 1876 | 40194 | `styledFlex`, `styledButton`, `fullSize`, `textTruncate`, `textGradient`, `textWhiteUppercase`, `promotionScroll`, `promotionTitle` |

### GROUP 3：自定義 Hooks

| Chunk | Module ID | Hooks |
|-------|-----------|-------|
| 291 | 94206 | `useActiveElement`, `useBetPart`, `useBonus`, `useCurrentSecond`, `useDidUpdate`, `useFontSize`(V1/V2/V3), `useHostUrl`, `useNotification`, `useNumberInput`(V1/V2), `useOrientationChange`, `useOutsideClick`(V1/V2), `usePopup`, `useSignalR`, `useSounds`(V1/V2), `useTabControls`, `useWindowSize`, `useWindowVisibility` |
| 4206 | (多個) | hooks 實現程式碼 |

### GROUP 4：應用常數與配置

| Chunk | Module ID | 匯出 |
|-------|-----------|------|
| 5104 | 24659 | `CDN_URL`, `SLOT_CDN_URL`, `BonusTypes`/`BonusTypesById`, `GameStatus`, `PopupNames`/`BASE_POPUP_NAMES`, `TabNames`, 15+ `USELOBBY_*` 訊息類型, `gameKind`, `gameKindName`, `isDemo`, `isHistory`, `PROMOTIONS_TYPES` |
| 2754 | 12754 | **GalaxsysFrontendApi** — iframe-to-lobby postMessage 通訊橋接。映射 60+ 遊戲名稱至內部 ID |

### GROUP 5：第三方套件

| Chunk | Module ID | 套件 |
|-------|-----------|------|
| 4196 | 94196 | **Howler.js** — Web Audio API 音效管理 |
| 5794 | 86027 | **react-draggable** — 拖放功能 |
| 3249 | 38221+45041 | **lodash debounce + screenfull.js** |

### GROUP 6：遊戲頭部元件

| Chunk | Module ID | 元件 | 定位/樣式 |
|-------|-----------|------|----------|
| 82 | 60082 | **GameHeaderV2** — 右對齊桌面版頭部 | absolute, top-right, column flex, 8em height |
| 1750 | 21750 | **GameHeader** — 標準桌面版頭部 | 6.875em height, rounded corners, `var(--gameHeaderBg)` |
| (82) | 312 | **Avatar** — 圓形頭像 | 漸層背景 |
| (82) | 40593 | **Duration/Timer** — 經過時間計數器 | HH:MM:SS |
| (82) | 92222 | **NotificationContainer** — 通知管理 | 延遲載入 4 變體 (mobile/landscape/desktop/small) |

### GROUP 7：餘額/ID/網路元件

| Chunk | Module ID | 元件 | 功能 |
|-------|-----------|------|------|
| 3718 | 17710 | **AmountBox** | 顯示貨幣金額，RTL 支援 |
| 3718 | 16496 | **BalanceBox** | 餘額顯示 + 隱藏切換 (眼睛圖示) |
| 3718 | 43718 | **IdBalanceBlock** | 組合 "ID: 12345" + Balance + Ping + NetPosition |
| 3718 | 73883 | **NetPosition** | 淨贏/虧顯示 |
| 3718 | 1733 | **Ping** | 延遲載入 4 種信號強度 SVG (<50ms/<180ms/<300ms/300ms+) |

### GROUP 8：表格系統

| Chunk | Module ID | 元件 | 樣式 |
|-------|-----------|------|------|
| 3970 | 23451 | **Table** | 表頭/表體，win 高亮，選擇 |
| 3970 | 83523 | **TableBody** | 可滾動，自定義滾動條 |
| 3970 | 44378 | **TableHeader** | 2.5em height |
| 3970 | 24765 | **TableRow** | win 樣式 (綠色漸層), 選中狀態 |
| 3970 | 22005 | **TableRowCell** | 單一儲存格 |
| 8725 | 19309 | **HistoryTicketTable** | Glass 主題歷史票券 |

### GROUP 9：遊戲特定 UI

| Chunk | Module ID | 元件 | 定位/功能 |
|-------|-----------|------|----------|
| 6411 | 98792 | **CheckHashCode** | 公平驗證表單 (key/salt/hash 輸入) |
| 5682 | 25682 | **LogoContainer** | 6.875em 方形, rounded, bordered |
| 4271 | 64271 | **NoConnectionPartial** | 全螢幕黑色覆蓋 (rgba(0,0,0,0.7)) + no-signal SVG |
| 7956 | 67956 | **Backdrop** | 全螢幕半透明 + blur(9px), z-index 2(mobile)/4(desktop) |
| 6373 | 76373 | **Loader** | 全螢幕黑色載入畫面, loaderGS.svg/ninjaLoader.gif |
| 9323 | 21704 | **Promotions** | 促銷頁面, CDN 背景圖 |

### GROUP 10：表單元件

| Chunk | Module ID | 元件 | 互動邏輯 |
|-------|-----------|------|---------|
| 2974 | 1754 | **ToggleButton** | on/off 切換開關 |
| 2974 | 82974 | **AutoBetPopupField** | 數字輸入 + ±spinner + 啟用/禁用 toggle |
| 2974 | 23904 | **SpinnerButtons** | 長按重複 (300ms delay, 150ms interval) |
| 2974 | 61101 | **SpinnerLoader** | CSS-only 旋轉載入動畫 |

### GROUP 11：通知系統

| Chunk | Module ID | 元件 | 動畫 |
|-------|-----------|------|------|
| 2222 | 92222 | **NotificationContainer** | 延遲載入 4 佈局變體 |
| 6879 | 59260 | **NotificationDesktop** | slide-in/slide-out (translateX), 顏色編碼 by status |

### GROUP 12：SVG 圖示庫

| Chunk | Module ID | 圖示 |
|-------|-----------|------|
| 5052 | (多個) | PresentIcon, HistoryIcon, HomeIcon, MusicIcon, SettingsIcon, SoundIcon, StatisticsIcon, BadgeIcon, RandomIcon, Plus/Minus, 信號強度 (4 級), BonusActive — 共 30+ 個 |
| 2207 | 2207 | Close/X 圖示 (42x42) |
| 3139 | 42297+80930+86565 | 右箭頭, 左 chevron, 播放按鈕 |

### GROUP 13：遊戲結果

| Chunk | Module ID | 元件 | 樣式 |
|-------|-----------|------|------|
| 8832 | 83339 | **ResultItem** | 顏色編碼 (.low/.mid/.high/.extraHigh), CSS var `--resultItemBg` |
