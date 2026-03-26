# UI組件、CSS特效與網路通訊

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

---

## 15. CSS 動畫與 UI 特效

### 關鍵幀動畫清單

| 動畫名稱 | 持續時間 | 用途 |
|---------|---------|------|
| `progressAnimation` | 15s | 載入進度條 translateX -85% → -10% |
| `progressAnimationEnd` | 60s | 載入完成 -10% → 0% |
| `vVuev` / `c6jrF` | 可變 | 歷史記錄水平捲動 |
| `B9qxv` / `CzYmS` | 0.6s | 下注列垂直收摺 (translateY → -100%) |
| `DiKkf` / `sWMkQ` | 0.6s | 下注控制寬度變化 (34em → 22.4em) |
| `Z8mYb` / `b074K` | 0.6s | 下注列高度收摺 (3em → 0) |
| `Zf6_7` / `UsXXo` | 30s/15s | 建造按鈕光線無限捲動 |
| `kArFO` | 0.2s | 賠率項目進入 translate(-1em,-1em) → (0,0) |
| `KoAw9` | 0.1s | 賠率項目淡出 opacity 1→0 |
| `DnWca` / `FK4Bp` | 0.76s | 大獎彈窗彈入 (scale 0→1.1→0.94→1.02→1) |
| `gFWTB` / `OSg_8` | 0.4s | 大獎彈窗彈出 (scale 1→1.25→0)，延遲 1.5s |
| `Izdjx` / `Ksyx2` | 0.5s | 大獎精靈 X 軸（11幀） |
| `mrs2U` / `OA8wq` | 1.5s | 大獎精靈 Y 軸（3列） |

### 下注面板過渡動畫

```
建造中 → 顯示 Cashout：
  - "showCashout" 動畫：滑入
  - 寬度：34em → 22.4em (0.6s)
  - 高度：3em → 0 (0.6s)

結束 → 回到下注：
  - "hideCashout" 動畫：滑出
  - 反向播放
```

### 按鈕互動回饋

所有按鈕：`:active { transform: scale(0.95) }`

### 建造按鈕特效

- 金色漸層背景：`radial-gradient(#ffcc49, #ffc60d, #f2b034)`
- 動態光線覆蓋：`var(--buildBtnLines)` 無限水平捲動 (30s)
- 螺栓裝飾：`.6em × .6em` 圓形，左右各一
- 文字：「建造」，`RubikBold 1em`，帶陰影 `#814f15`

---

## 16. React 組件架構與渲染管線

### 根組件樹

```
Redux Provider (store: Me)
  └── cl (Root Provider, 含 i18n)
        └── ll (App Shell, 含 font sizing + theme)
              └── nl (Game Wrapper, React.Suspense)
                    └── $s (Game Center Layout)
                          ├── Li (PixiJS Canvas Container)
                          ├── Ls/hs (Chat Button / Logo)
                          ├── Ks (Tabs Popup, 手機)
                          ├── rs (Results Coefficient Strip)
                          ├── Ms (Settings/Icons Toggle)
                          ├── Va (Bet Part Container)
                          │     ├── pa/ya (All-In Button)
                          │     ├── da/ba (Bet Input)
                          │     ├── fa (Spinner +/- Buttons)
                          │     ├── Ba/Oa (Cashout Button)
                          │     ├── Sa/Ia (Build Button)
                          │     └── La (Win/Loss Display)
                          ├── ds (Big Win Popup)
                          └── $i (Intro/Notification)
```

### PixiJS 內部組件樹

```
Stage (Redux Provider)
  └── $o/ei (Game Init, 等待資源載入)
        └── Li (Resolution Calculator)
              └── Ai (Physics World Setup)
                    └── gi (Scene Main Container)
                          ├── mi (Background)
                          ├── bi (Balloon Skin)
                          ├── ki (Coefficient Smoke)
                          └── ui/fi (Tower Composition)
                                ├── Hook Sprite
                                ├── Cable Sprite
                                └── Towers Container
                                      └── [動態方塊]
```

### PixiJS + Redux 橋接

```js
// Eo/Mo 組件（行 5434-5476）
// 將 PixiJS Stage 包裹在 ReactReduxContext.Provider 中
// 允許 PixiJS 組件讀取 Redux state
```

### 每幀渲染管線

```
1. 旋轉太陽
2. 漂移雲朵（環繞邊界）
3. 同步方塊精靈與物理體（位置 + 旋轉）
4. 同步吊鉤精靈到 constraint.pointB
5. 更新繩索精靈（位置、旋轉、高度）
6. 繪製起重機電纜線（Graphics）
```

### 關鍵 React Hook 與其觸發

| Hook | 組件 | 監聽值 | 動作 |
|------|------|--------|------|
| `useEffect([floorData])` | Tower Composition | floorData 變更 | 斷繩、設碰撞回調 |
| `useEffect([floorType])` | Tower Composition | 方塊類型變更 | 創建新懸掛方塊 |
| `useEffect([isTempleBonusMode])` | Tower Composition | 神殿模式退出 | 清除獎勵、恢復鏡頭 |
| `useLayoutEffect([])` | Background | 初始化 | 定位背景、啟動太陽旋轉 |
| `useEffect([])` | Balloon | 初始化 | 啟動氣球擺動 |
| `useEffect([collisionData])` | Coefficient | 碰撞後資料 | 播放賠率煙霧/文字動畫 |
| `useEffect([winIndex])` | Wheel | 轉盤結果 | 觸發轉盤旋轉 |
| `useEffect([status])` | Bet Part | 遊戲狀態 | 管理 Cashout 顯示/隱藏動畫 |

---

## 17. 網路通訊與 Hub 方法

### SignalR Hub 方法

**客戶端發送（Request）：**

| 方法名 | 用途 | 載荷 |
|--------|------|------|
| `AddStake` | 下注開始遊戲 | `{ bet, betType, bonusId }` |
| `Step` | 放置下一層 | `{}` |
| `Cashout` | 兌現離場 | `{}` |
| `AddStakeValidation` | 下注驗證 | 自動 |
| `StepValidation` | 步驟驗證 | 自動 |
| `CashoutValidation` | 兌現驗證 | 自動 |

**伺服器推送（Response）：**

| 方法名 | 資料 | 客戶端處理 |
|--------|------|-----------|
| `GetInitialState` | 初始遊戲狀態 | `setInitialState` |
| `History` | 歷史記錄 | `setInitialStateHistory` |
| `AddStake` | `{ floorsInfo, isFinished, winCoefficient, balance, nextFloorType }` | dispatch `addStake`、播放音效、處理結束 |
| `Step` | `{ floorsInfo, isFinished, winCoefficient, bonusType, nextFloorType }` | dispatch `step`、播放音效、處理結束 |
| `FinishGame` | `{ win, winCoefficient, balance }` | 更新大獎賠率、設定結束狀態、清除塔樓 |
| `AddStakeValidation` | `{ code, message }` | 顯示通知（code 2=最低注, 12=最高注, 27=免費注, 28=強制結束） |
| `StepValidation` | `{ code, message }` | 顯示驗證通知 |
| `CashoutValidation` | `{ code }` | 顯示兌現驗證（code 999） |

### 驗證錯誤碼

| Code | 含義 |
|------|------|
| 2 | 低於最低下注額 |
| 12 | 超過最高下注額 |
| 27 | 免費投注相關 |
| 28 | 強制結束遊戲（呼叫 `po({ forceFinish: true })`） |
| 999 | 兌現驗證失敗 |

### 通訊協定

- **傳輸層**：SignalR (WebSocket)
- **序列化**：MessagePack 二進制協定
- **訊息格式**：Protobuf-like 結構（`or.AddStake`）
- **發送方式**：`Qn.requestToServer(message)`

---

## 附錄：完整動畫時間常數

| 常數名 | 值(ms) | 用途 |
|--------|--------|------|
| cameraScrollUp | 500 | 鏡頭上移 |
| cameraScrollDown | 2000 | 鏡頭下移 |
| towerAngleCorrection | 2000 | 方塊角度校正 |
| templeZoomInScale | 1250 | 神殿放大縮放 |
| templeZoomInPivot | 1000 | 神殿鏡頭對準 |
| templeZoomOut | 500 | 神殿縮回 |
| wheelSpin | 4000 | 轉盤旋轉 |
| wheelBounce | 1000 | 轉盤回彈 |
| wheelRounds | 9圈 | 轉盤轉圈數 |
| coeffSmokeScale | 1000 | 賠率煙霧 |
| coeffTextScaleIn | 200 | 賠率文字進入 |
| dropSmokeScale | 1000 | 落地煙霧 |
| balloonReturn | 2000 | 氣球回位 |
| sunRotation | 15000 | 太陽一圈 |
| floorResize | 300 | 繩索收縮 |
| finishCleanDelay | 1500 | 結束清理延遲 |
| finishReadyDelay | 2000 | 結束就緒延遲 |
| shakeDuration | 150 | 螢幕震動 |
| swingTimeMobile | 1200 | 手機搖擺半周期 |
| swingTimeDesktop | 1400 | 桌面搖擺半周期 |
| dropDuration | 1000 | 繩索下降 |

---

## 附錄：Sentry 監控配置

```js
DSN: "https://3beecb35b6bc8c5efb60f58a712c4a8d@sentry.digitain.tools/60"
tracesSampleRate: 1           // 100% trace 採樣
replaysSessionSampleRate: 0.1 // 10% session replay
replaysOnErrorSampleRate: 1   // 100% 錯誤時 replay
// 忽略：SignalR 連線問題、React prop-types 警告、defaultProps 棄用
```
