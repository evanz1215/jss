# 本地源碼分析 — 型別定義與狀態管理

> 拆分自 06-local-source-code.md | 來源：tower-rush/src/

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
