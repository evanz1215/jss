# Tower Rush 技術文檔索引

> 產生日期：2026-03-25
> 分析來源：`cdn.gx-games-54rg78cw-allalt2.click` CDN 完整原始碼

---

## CDN 架構與檔案分析

| # | 文件 | 說明 |
|---|------|------|
| 01 | [01-architecture-overview.md](01-architecture-overview.md) | 目錄結構、Webpack Module Federation 微前端架構、共用依賴版本 |
| 02 | [02-towerrush-client.md](02-towerrush-client.md) | fg-towerrush-client v98 入口、遠端模組引入 |
| 03 | [03-engine-client.md](03-engine-client.md) | gx-engine-client v24 共用 UI 元件庫匯出清單 |
| 04 | [04-launcher-client.md](04-launcher-client.md) | gx-launcher-client v49 啟動器協調層匯出清單 |
| 05 | [05-static-assets.md](05-static-assets.md) | 字型、圖片、音效、Spine 動畫等靜態資源完整清單 |
| 07 | [07-business-logic-issues.md](07-business-logic-issues.md) | 商業邏輯總結、賠率/機率/獎勵系統、已發現的 bug 與安全問題 |

## 本地開發版原始碼分析

| # | 文件 | 說明 |
|---|------|------|
| 06a | [06a-local-types-state.md](06a-local-types-state.md) | 型別定義 (game.ts)、Redux 狀態管理 (gameSlice.ts) |
| 06b | [06b-local-services.md](06b-local-services.md) | 服務層 (mockService/connectionService/soundService)、Hooks |
| 06c | [06c-local-components.md](06c-local-components.md) | 組件層 (TowerPhysics/GameCanvas/全部 UI 組件) |

## 遊戲機制詳細分析

| # | 文件 | 說明 |
|---|------|------|
| 08 | [08-gameplay-overview.md](08-gameplay-overview.md) | 遊戲玩法、成功/失敗條件、流程總覽、失敗機率公式 |
| 09 | [09-canvas-control.md](09-canvas-control.md) | PixiJS Canvas 設定、場景圖層級、解析度計算 |
| 10 | [10-hanging-swing-mechanism.md](10-hanging-swing-mechanism.md) | 吊掛定位、雙繩約束、搖擺動畫、入場下降 |
| 11 | [11-drop-judgment.md](11-drop-judgment.md) | 斷繩釋放、伺服器判定、±10度角度容差、成功/失敗物理路徑 |
| 12 | [12-success-effects.md](12-success-effects.md) | 成功時的螢幕震動、煙霧、賠率飛入、小獎/大獎彈窗 |
| 13 | [13-failure-effects.md](13-failure-effects.md) | 失敗時的滑落動畫、音效、OOPs 顯示、塔樓崩塌 |
| 14 | [14-camera-state-machine.md](14-camera-state-machine.md) | 鏡頭上/下移、視差分層、5 個遊戲狀態與轉換圖 |
| 15 | [15-money-odds-bonus.md](15-money-odds-bonus.md) | TWD 貨幣、15 級賠率表、Frozen/Temple/Triple 獎勵系統 |
| 16 | [16-physics-engine.md](16-physics-engine.md) | Matter.js 配置、重力、碰撞體、約束參數 |
| 17 | [17-animations-sounds-assets.md](17-animations-sounds-assets.md) | 8 個 Spine 動畫、11 個音效、精靈圖集、CSS 變數素材 |
| 18 | [18-ui-components-network.md](18-ui-components-network.md) | React 組件樹、CSS 關鍵幀、SignalR Hub 方法、Sentry 配置 |

## JS 檔案逐一分析

| # | 文件 | 說明 |
|---|------|------|
| 19a | [19a-towerrush-main-entry.md](19a-towerrush-main-entry.md) | main.js 入口 + 5.js Redux/狀態/API 部分 |
| 19b | [19b-towerrush-game-logic.md](19b-towerrush-game-logic.md) | 5.js 物理/動畫/渲染/組件部分 |
| 19c | [19c-towerrush-vendor-libs.md](19c-towerrush-vendor-libs.md) | 13 個第三方函式庫 (PixiJS/Spine/Matter.js/Sentry 等) |
| 20 | [20-engine-js-files.md](20-engine-js-files.md) | gx-engine-client 37 個 JS 檔案分析 |
| 21 | [21-launcher-js-files.md](21-launcher-js-files.md) | gx-launcher-client 22 個 JS 檔案 + 安全性發現 + 協作圖 |

---

## 快速導覽

- **想知道遊戲怎麼玩？** → [08-gameplay-overview.md](08-gameplay-overview.md)
- **想看賠率和獎金計算？** → [15-money-odds-bonus.md](15-money-odds-bonus.md)
- **想了解方塊搖擺物理？** → [10-hanging-swing-mechanism.md](10-hanging-swing-mechanism.md) + [16-physics-engine.md](16-physics-engine.md)
- **想找特定音效/動畫？** → [17-animations-sounds-assets.md](17-animations-sounds-assets.md)
- **想看已知 Bug？** → [07-business-logic-issues.md](07-business-logic-issues.md)
- **想看網路 API？** → [18-ui-components-network.md](18-ui-components-network.md)
