# 本地源碼分析 — 服務層與 Hooks

> 拆分自 06-local-source-code.md | 來源：tower-rush/src/

---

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
