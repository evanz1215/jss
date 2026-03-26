# fg-towerrush-client — main.js 與 5.js 核心架構

> 拆分自 19-towerrush-js-files.md | 產生日期：2026-03-25

---

## 1. main.js (11K) — Webpack Runtime & Module Federation 引導

### Webpack Module IDs
- **Module 354**：入口。載入 chunks `[416, 51, 439, 5]` 後綁定 module `4005`
- **Module 2196**：gx-engine-client 遠端容器載入器。建立 `<script>` 指向 `{origin}/gx-engine-client/remoteEntry.js`，透過 `window.engine` 暴露 `get()`/`init()`
- **Module 771**：gx-launcher-client 遠端容器載入器。指向 `{origin}/gx-launcher-client/remoteEntry.js`，透過 `window.launcher` 暴露

### Module Federation 共享模組映射

| 共享模組 | 版本 | Singleton | 對應 Chunk |
|----------|------|-----------|-----------|
| `@pixi/react` | 7.1.0 | No | 280, 300, 208, 416, 439, 654 |
| `@reduxjs/toolkit` | 2.6.1 | Yes | 816 |
| `@sentry/react` | 8.55.0 | No | 693, 416 |
| `matter-js` | 0.18.0 | No | 842 |
| `pixi-spine` | 4.0.4 | No | 280, 808, 678 |
| `pixi.js` | 7.4.0 | No | 280, 300, 424, 118 |
| `prop-types` | 15.8.1 | No | 697 |
| `react-dom` | 18.2.0 | Yes | 935, 416 |
| `react-redux` | 8.1.3 | No | 113, 416, 51 |
| `react` | 18.2.0 | Yes | 294 |
| `styled-components` | 5.3.11 | Yes | 788, 416 |

### 遠端模組映射 (Chunk 5 引用)

| Module ID | 遠端路徑 | 來源 |
|-----------|---------|------|
| 223 | `./icons` | engine |
| 248 | `./requestModelsV2` | launcher |
| 433 | `./LauncherGlassApp` | launcher |
| 701 | `./services/settingsService` | launcher |
| 1100 | `./storage` | engine |
| 1277 | `./launcherSlice` | launcher |
| 1350 | `./Shared/Global` | engine |
| 2351 | `./Shared/TableWrapper` | engine |
| 3562 | `./api` | engine |
| 3953 | `./services/connectionService` | launcher |
| 4364 | `./Glass/Global` | engine |
| 6345 | `./constants` | engine |
| 6606 | `./helpers` | engine |
| 7608 | `./hooks` | engine |
| 8148 | `./services/errorBoundary` | launcher |
| 8699 | `./Shared/Buttons` | engine |
| 9234 | `./hooks` | launcher |
| 9786 | `./initialState` | launcher |

### 語意版本比較器
包含完整 semver 解析器和比較器，用於 Module Federation 版本協商 (`versionParse`, `versionSatisfies`, 範圍運算子 `^`, `~`, `>=`, `>`)

### Script 載入逾時
`12e4` (120,000ms = 2 分鐘)

---

## 2. 5.js (407K) — 遊戲主邏輯 (Module 4005)

**這是最大且最重要的檔案**，包含整個 Tower Rush 遊戲的完整實現。

### 2.1 URL 參數與平台偵測

```
getTypedParamsFromURL() 提取：
token, mode, backUrl, partnerId, playerId, referer,
isMobile (→ w), gameKindName, activeGameId,
culture (→ v), isDemo (→ x), skinningName (→ k), theme (→ j)

S = w ? "mobile" : "desktop"  (裝置模式字串)
```

### 2.2 CDN 與資源配置

```
z.imagesCDNUrl = CDN_URL + "/images/towerrush"
z.fontsCDNUrl = CDN_URL + "/fonts"
z.spinesCDNUrl = CDN_URL + "/spines/towerrush/v2"
z.soundsCDNUrl = CDN_URL + "/sounds/towerrush"
```

### 2.3 音效配置 (B)

| 音效名稱 | 偏移(ms) | 持續(ms) |
|---------|---------|---------|
| hang | 1000 | 1700 |
| floorDrop | 4000 | 1300 |
| floorDropTriple | 6000 | 3000 |
| frozenFloor | 10000 | 2200 |
| templeFloor | 14000 | 2300 |
| wheelRotate | 18000 | 4800 |
| templeBonusMount | 24000 | 1500 |
| templeBonusUnmount | 27000 | 1500 |
| floorFail | 30000 | 1700 |
| win | 32000 | 2600 |
| bigWin | 36000 | 4000 |

背景音樂：`background: [0, 10000000, true]` (循環)

### 2.4 遊戲狀態常數

| 變數 | 值 | 用途 |
|------|-----|------|
| O | "START" | 開始狀態 |
| C | "MIDDLE" | 遊戲中 |
| P | "FINISH" | 結束 |
| _ | "TEMPLE_BONUS" | 神殿獎勵 |
| T | "TEMPLE_BONUS_MIDDLE" | 神殿獎勵過渡 |
| A | 3374 | 背景高度(px) |
| D | "isShowIntro" | localStorage key |

### 2.5 塔層尺寸 (ke)

縮放因子 `xe = w ? 0.75 : 1`

| 塔層 | 資源名 | 寬 | 高 |
|------|--------|-----|-----|
| tower1 | "tower1" | 191\*xe | 162\*xe |
| tower2 | "tower2" | 150\*xe | 180\*xe |
| tower3 | "tower3" | 141\*xe | 143\*xe |
| tower4 | "tower4" | 145\*xe | 173\*xe |
| tower5 | "tower5" | 143\*xe | 167\*xe |
| frozen | "frozenTower" | 153\*xe | 172\*xe |
| temple | "bonusTemple" | 140\*xe | 138\*xe |
| triple | "bonusTriple" | 160\*xe | 153\*xe |

### 2.6 場景狀態儲存 (fe) — 本地可變狀態

| Key | 變數 | 說明 |
|-----|------|------|
| "engine" | V | Matter.js 引擎 |
| "fontSize" | q | 當前字型大小 |
| "deadLine" | H | 死亡線物體 |
| "ballonSkin" | X | 氣球 skin 容器 |
| "towerBodies" | G | 塔層物體陣列 |
| "currentTower" | Q | 當前掉落中的塔層 |
| "towerCounter" | J | 計數器，從 1 開始 |
| "scene-options" | $ | 場景尺寸與位置配置 |
| "SceneContainer" | ee | 主場景容器 ref |
| "towersContainer" | te | 塔層 PixiJS 容器 |
| "clouds-container" | ne | 雲朵容器 |
| "scene-resolution" | re | {width, height, scale, ratio} |
| "backgroundGraphic" | oe | 背景 sprite ref |
| "towerCableGraphic" | ie | 纜繩圖形 ref |
| "prevTowerPosition" | ae | 上一塔層位置 {x, y} |
| "bodiesWorldStartPoint" | le | 初始世界最大 Y |
| "scene-main-container" | se | 主場景容器 |
| "tower-constraint-hook" | pe | 吊鉤 sprite |
| "tower-constraint-cable" | ye | 纜繩 sprite |
| "recursiveMoveTween" | — | 擺動 tween |
| "towerDropTween" | — | 掉落 tween |

方法：`get(key)`, `set(key, val)`, `actions.addTowerBodies(body)`, `reset()`, `remove(key)`

### 2.7 Redux Slice: "game" — 完整 Actions

| # | Action | 商業邏輯 |
|---|--------|---------|
| 1 | `setInitialState` | 解析 gameInfo/partnerInfo/gameResult/partnerConfig。設定 bet = `bet || defaultBet || minBet`。bonusType 3 映射為 1。有 floors 則 status=MIDDLE，否則 START |
| 2 | `setInitialStateHistory` | 過濾 win !== null 的歷史記錄 |
| 3 | `addStake` | 處理新投注回應：設定 gameId、status=MIDDLE、floor data、bonus 類型映射、cashout frozen 狀態。betType 3/4 跳過餘額更新 |
| 4 | `step` | 處理 step 回應，類似 addStake 但不更新 gameId/balance |
| 5 | `setFinishGameState` | 推入歷史 (unshift)、status=FINISH、遞增 demoGamesCount、儲存 hash |
| 6 | `setIsTabsPopupOpen` | 切換分頁彈窗 |
| 7 | `setPlayerPressed` | 設定 pressed 狀態 |
| 8 | `setGameStatus` | 設定遊戲狀態 |
| 9 | `setBetAmount` | 透過 toNumberString 設定投注 |
| 10 | `setAdditionalBetAmount` | 設定額外投注 (FreeBet) |
| 11 | `setFloorDataAfterCollision` | 設定碰撞資料。tripleIndex===2 或有 odd 時更新 possibleWin |
| 12 | `setIsReadyThrowFloor` | 控制樓層投擲就緒 |
| 13 | `setBonusWheelWinIndex` | 設定神殿輪盤結果 |
| 14 | `setFrozeCoefficients` | 凍結所有倍率，isCashOutFrozen=true |
| 15 | `resetFloorData` | 附加新倍率 {odd, isFrozen}，清除碰撞資料 |
| 16 | `clearBonusTempleData` | 重置神殿獎勵狀態，status=MIDDLE |
| 17 | `resetActon` | pressed=false |
| 18 | `cleanData` | 重置至 START，保留特定值 |
| 19 | `setIsIntroOpen` | 控制介紹彈窗 |

### 2.8 Middleware (Re)

- 攔截 `game/setGameStatus`：START 時且 bonus switcher 未禁用 → 啟動 bonus 服務
- 攔截 `launcher/setBonusEnabled`：FreeBet 類型 → 在 START/MIDDLE 設定/清除 additionalBet

### 2.9 Selectors (完整列表)

| Selector | 回傳值 |
|----------|--------|
| `Le` | maxBet, status, defaultBetAmount, isDisabled, isBetButtonDisabled, isFinishAndLose, additionalBetAmount, isNotBigWin (winCoefficient < 5) |
| `Ze` | strAllIn, isDisabled (FreeBet 在非 demo 時) |
| `We` | status, buttonText (strBuild/strFreeBet/strFreeAmount) |
| `Ue` | win, strYouWin, currencyId |
| `Ke` | leaderBoard active id |
| `Ye` | leadersMonthly, leadersCurrent, history, resources, activeLeaderBoardId |
| `Ve` | possibleWin, strCashout, currencyId, isCashOutFrozen |
| `qe` | coefficients, isHide (temple bonus 模式), strResults |
| `He` | bonusWheelCoefficients, winIndex, isTempleFrozenWheel |
| `Xe` | floorData, isTempleBonusMode |
| `Ge` | status 是否為 TEMPLE_BONUS 或 TEMPLE_BONUS_MIDDLE |
| `Qe` | status 是否為 TEMPLE_BONUS |
| `Je` | strYouWin, strCongratulations, win, currencyId, isShow (FINISH && winCoefficient >= 5) |
| `$e` | isShow (FINISH && (win===0 \|\| winCoefficient < 5)), win |
| `et` | sound, music, isHide (temple bonus modes) |
| `tt` | !gameInfo.isIntroOpen |

### 2.10 Hub 請求與回應模型

**請求類型 (nr)**：`Step`, `Cashout`, `AddStake`, `FinishGame`, `StepValidation`, `CashoutValidation`, `AddStakeValidation`

**Hub 請求**：
- `Step()` — 建造下一層
- `Cashout()` — 兌現
- `AddStake({bet, betType, bonusId})` — 下注

**betType 邏輯**：1=一般, 3=FreeBet, 4=FreeAmount

**驗證碼**：2=minBet, 12=maxBet, 27→115 (重映射), 28=強制重置遊戲

### 2.11 API/伺服器呼叫

- `requestToServer(new or.AddStake({bet, betType, bonusId}))` — 下注
- `requestToServer(new or.Step())` — 建造
- `requestToServer(new or.Cashout())` — 兌現
- `I("GalaxsysFrontendApi")` — 取得 API 實例
- `I("GalaxsysRound", {state: "finish", data: {bet, win}})` — 回報回合結束 (非 demo)
- `I("GalaxsysBet", {bet})` — 回報投注變更 (非 demo)

### 2.12 Socket 監聽器 (ho 函式)

| 事件 | 處理邏輯 |
|------|---------|
| **GetInitialState** | dispatch `setInitialState` |
| **History** | dispatch `setInitialStateHistory` |
| **AddStake** | 依 bonusType 播放音效，dispatch `addStake`，通知 id=0。如果結束，呼叫 `Br(0)` |
| **Step** | 播放音效，dispatch `step`。如果結束，呼叫 `Br(win)` |
| **AddStakeValidation** | 處理驗證碼 2/12/27/28。碼 28 觸發 `po({forceFinish:true})` |
| **StepValidation** | 同上，碼 28 觸發強制結束 |
| **FinishGame** | dispatch `updateSharedBigWinCoefficient`, `setFinishGameState`, `setIsReadyThrowFloor(false)`。100ms 後呼叫 `po({forceFinish:true})` |
| **CashoutValidation** | dispatch `resetActon`，通知 999 |

**BetsInterval**：結束後等待 `1000 * uiConfigs.BetsInterval` (預設 1500ms) 才 `cleanData`
