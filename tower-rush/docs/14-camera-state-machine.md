# 鏡頭控制與遊戲狀態機

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

---

## 7. 鏡頭/視角控制

### 上移（成功堆疊後）

```js
Xt({ height: floorHeight })
// 持續時間：500ms
// 緩動：Cubic.InOut
// 影響：
//   - tower-composition-container：Y 軸平移 +height
//   - background-container：Y 軸平移（封頂在 0）
//   - clouds-container：平移 height/4（視差效果）
//   - balloon-skin：平移 height/2（視差效果）
```

- 使用 `_t.translate({ y: n })` 平移整個 Matter.js 世界
- 完成後呼叫 `_t.translateComplete()` 重置偏移追蹤

### 下移（失敗/重置時）

```js
Xt({ toDown: true, callback })
// 持續時間：2000ms
// 緩動：Cubic.InOut
// 影響：
//   - 計算總需平移量：p = ground - world.bounds.max.y
//   - 最後方塊角度校正至 0（2000ms 動畫）
//   - deadLine 位置更新
//   - 背景回到起始位置
//   - 雲朵回到 y=0
```

### 視差分層

| 層 | 移動比例 | 說明 |
|----|---------|------|
| tower-composition | 100% | 塔樓完整移動 |
| balloon-skin | 50% | 半速視差 |
| clouds-container | 25% | 四分之一速視差 |
| background | 依比例 | 有限滾動（封頂 0） |

### 氣球擺動

```js
// 熱氣球左右擺動
// 持續時間：10,000ms 一次
// 緩動：Quadric.InOut
// 從 xStart 到 xEnd 來回遞迴
```

---

## 8. 遊戲狀態機與輪迴架構

### 狀態定義

| 常數 | 值 | 含義 |
|------|---|------|
| `O` | `"START"` | 初始/待機，可下注 |
| `C` | `"MIDDLE"` | 遊戲進行中，堆疊塔樓 |
| `P` | `"FINISH"` | 遊戲結束，顯示結果 |
| `_` | `"TEMPLE_BONUS"` | 神殿獎勵轉盤進行中 |
| `T` | `"TEMPLE_BONUS_MIDDLE"` | 進入神殿獎勵的過渡狀態 |

### 完整狀態轉換圖

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  START ──(addStake)──→ MIDDLE ──(step 成功)──→ MIDDLE  │
│    ↑                     │                       │      │
│    │                     │ (temple bonus)         │      │
│    │                     ↓                        │      │
│    │              TEMPLE_BONUS_MIDDLE              │      │
│    │                     │ (500ms)                │      │
│    │                     ↓                        │      │
│    │              TEMPLE_BONUS                    │      │
│    │                     │ (轉盤結果)             │      │
│    │                     └─→ MIDDLE               │      │
│    │                                              │      │
│    │              (step 失敗 或 cashout)           │      │
│    │                     ↓                        │      │
│    └──(cleanData)── FINISH                        │      │
│         1500ms後                                  │      │
└─────────────────────────────────────────────────────────┘
```

### 各轉換觸發點

**START → MIDDLE**（行 730-765）：
- 觸發：`addStake` reducer
- 條件：玩家點擊「建造」+ 伺服器回傳 AddStake 回應
- 動作：設定 floorData、winCoefficient、coefficients、扣除餘額

**MIDDLE → MIDDLE**（行 767-795）：
- 觸發：`step` reducer
- 條件：玩家再次點擊「建造」+ 伺服器回傳 Step 回應
- 動作：新增樓層資料、更新賠率

**MIDDLE → TEMPLE_BONUS_MIDDLE**（行 4639）：
- 觸發：神殿方塊成功著陸
- 動作：播放 `templeBonusMount` 音效、場景開始放大

**TEMPLE_BONUS_MIDDLE → TEMPLE_BONUS**（行 4662）：
- 觸發：500ms 延遲後自動
- 動作：切換至轉盤模式

**TEMPLE_BONUS → MIDDLE**（行 980）：
- 觸發：`clearBonusTempleData` reducer
- 條件：轉盤動畫完成
- 動作：場景縮回、清除獎勵狀態

**MIDDLE → FINISH**（行 822）：
- 觸發：`setFinishGameState` reducer
- 條件：`isFinished === true`（失敗）或玩家 Cashout
- 動作：設定 win 金額、更新歷史記錄

**FINISH → START**（行 988-1016）：
- 觸發：`cleanData` reducer
- 條件：`BetsInterval`（預設 1500ms）後自動
- 動作：重置所有玩家/遊戲狀態回初始值

### 互動控制閘門

- `isReadyThrowFloor`：方塊下降動畫完成 50% 時才啟用（防止過早點擊）
- `playerInfo.pressed`：點擊建造後立即設為 true，等待伺服器回應
- 每次 Step 開始時設為 false，伺服器回傳後才允許下一次操作

### 遊戲迴圈（RAF）

```js
// 自訂 requestAnimationFrame 迴圈
// 偵測畫面更新率：30fps / 60fps / 120fps
// 校正因子：Vr = frameTime / (1000/60) — 正規化物理步進
// 每幀依序呼叫：
1. Lt.update()     // 更新所有 Tween 動畫
2. Ho.update()     // 更新 Matter.js 物理引擎
3. Ot.update()     // 同步 PixiJS 圖形與物理體
```
