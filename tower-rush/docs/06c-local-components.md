# 本地源碼分析 — 組件層

> 拆分自 06-local-source-code.md | 來源：tower-rush/src/

---

### 7.6 物理引擎 (`physics/TowerPhysics.ts`)

**Matter.js 2D 物理引擎**

#### 介面

```typescript
interface SceneConfig { width: number; height: number; isMobile: boolean }
interface TowerPhysicsCallbacks { onFloorLanded; onFloorFailed; onShake }
interface FloorBody { body: Matter.Body; index: number; outcome: 'success' | 'failure' | null; floorInfo: FloorInfo }
```

#### 靜態物體

| 物體 | 類型 | 屬性 |
|------|------|------|
| `ground` | Static | friction: 1 |
| `deadLine` | Static Sensor | 掉到此處即失敗 |
| `basisTower` | Static | slop: 2 |

#### 核心機制

| 功能 | 方法 | 實現 |
|------|------|------|
| 吊掛樓層 | `createHangingFloor(floorIndex, floorInfo, outcome)` | 雙繩約束 (constraintA + constraintB)，左右半寬偏移 |
| 繩降動畫 | `animateRopeDrop(stackHeight, startY, onComplete)` | 從 -200 下降至目標高度，二次 InOut 緩動 (`t < 0.5 ? 2*t*t : -1 + (4-2t)*t`) |
| 擺動 | `startSwing()` | xStart/xEnd 間二次 InOut 緩動交替，遞迴呼叫 |
| 停止擺動 | `stopSwing()` | cancelAnimationFrame |
| 掉落 | `dropFloor()` | 停止擺動，設定 isDropping，移除雙繩約束 |
| 碰撞判定 | `setupCollisionEvents()` | 監聽 `'collisionStart'`：死亡線→失敗；地面/塔台/塔層→檢查角度 |
| 角度判定 | `handleFloorContact()` | 角度 ≤ ±10° → 成功(設為靜態, 角度歸零)；否則→失敗 |
| 示範樓層 | `createIdleFloor()` | index=-1, odd=1.32, floorType=1, 開始擺動 |

#### 建構參數計算

```
xe = getScaleFactor(isMobile)  // mobile: 0.75, desktop: 1
groundY = height - (isMobile ? 105 : 120)
deadLineY = height - (isMobile ? 200 : 250)
basisX = width / 2
xStart = isMobile ? ratio-based : 450
xEnd = width - xStart
towerWidth = 140 * xe
towerHeight = 175 * xe
hookY = -95
```

#### 公開 API (16 個方法)

| 方法 | 回傳 | 說明 |
|------|------|------|
| `createHangingFloor(floorIndex, floorInfo, outcome)` | void | 建立吊掛中的新樓層 |
| `dropFloor()` | void | 釋放當前樓層 |
| `start()` | void | 啟動 Matter.js Runner |
| `update()` | void | No-op (Runner 自動更新) |
| `getFloors()` | FloorBody[] | 取得所有已落地樓層 + 當前樓層 |
| `getBasisTower()` | Matter.Body | 取得基礎塔台物體 |
| `getGround()` | Matter.Body | 取得地面物體 |
| `reset()` | void | 停止擺動，移除所有樓層和約束 |
| `destroy()` | void | 停止擺動，停止 Runner，清除 World 和 Engine |
| `getFloorCount()` | number | 已落地樓層數 |
| `createIdleFloor()` | void | 建立示範擺動樓層 |
| `removeIdleFloor()` | void | 移除示範樓層 (index === -1) |
| `getHookPosition()` | {x, y} \| null | 取得吊鉤位置 |
| `getCurrentFloor()` | FloorBody \| null | 取得當前吊掛/掉落中的樓層 |
| `getConstraints()` | {a, b} \| null | 取得雙繩約束 |
| `getGroundY()`, `getBasisX()`, `getXe()` | number | 取得場景參數 |

### 7.7 UI 元件 — 完整互動邏輯

#### App.tsx — 根元件

```
App
├── Provider (Redux store)
├── GlobalStyles
├── GameInitializer (useEffect on mount):
│   ├── mockApi.getInitialState()
│   ├── dispatch setInitialState(...)
│   ├── dispatch setPlayerBets(initialState.playerBets)
│   ├── soundService.load()
│   └── setInterval(5000ms) → dispatch setPlayerBets(generatePlayerBets())
└── GameLayout
```

#### GameLayout.tsx — 主佈局

```
AppWrapper > AppInner > ContentWrapper > HeightFull > DesktopLayout
├── MainContainer#main-container
│   ├── GameCanvas
│   ├── LogoContainer > img (logo.webp)
│   ├── FairnessButton > InfoButton > ShieldCheckIcon
│   ├── ResultsColumn
│   ├── WinLoseBanner
│   └── BetPanel > BetPanelInner
│       ├── BetRow > BetControls + CashoutButton
│       └── RightBuild > BuildButton
└── RightSidebar
```

Styled components (不匯出): `AppWrapper`, `AppInner`, `ContentWrapper`, `DesktopLayout`, `HeightFull`, `MainContainer`, `LogoContainer`, `FairnessButton`, `InfoButton`, `InfoButtonInner`, `BetPanel`, `BetPanelInner`, `LeftControls`, `BetRow`, `RightBuild`

#### GameCanvas.tsx — PixiJS 遊戲畫布

**常數：**
- SCENE_WIDTH=1080, SCENE_HEIGHT=810, SCENE_FULL_HEIGHT=3374, XE=1
- TOWER_FRAME: floorType 1-5 → texture keys 'tower-1'~'tower-5'
- BONUS_FRAME: bonusType 0/1/2 → texture keys
- TOWER_SPRITE_DIMS: 每種 texture 的尺寸

**Refs (useRef)：**
`wrapperRef`, `physicsRef`, `appRef`, `sheetRef`, `floorSpritesRef` (Map), `hookSpriteRef`, `cableSpriteRef`, `bgBackRef`, `cloudsContainerRef`, `sunSpriteRef`, `sceneMainRef`, `prevFloorCountRef`

**Redux 狀態：**
- `gameStatus`, `floorData` (via useAppSelector)

**Callbacks：**
- `handleFloorLanded(_floorIndex, success)`: 失敗→dispatch setGameStatus('FINISH')；成功→dispatch setIsReadyThrowFloor(true)
- `handleFloorFailed(_floorIndex)`: play('floorFail'), dispatch setGameStatus('FINISH')
- `handleShake()`: CSS transform 震動序列 (3px, -3px, 2px, -2px, 0) 每 30ms

**useEffect #1 — PixiJS + Physics 初始化：**
- 建立 Application (2160x1620 at resolution 2, antialias, backgroundAlpha: 0)
- 載入 sprite atlas (`/images/towerrush/global/beforeLoad/global.json` + `.webp`)
- 載入背景 textures: `background-back.webp`, `background-front.webp`, `basis-tower.webp`
- 場景圖構建：
  - `scene-container` (sortableChildren) > `scene-main-container` (pivoted)
  - `background-container` (zIndex 1): 遠景 + 前景(太陽/光芒/地面) + 基礎塔台
  - `clouds-container`: 3 朵雲 (持續漂移, 邊緣循環)
  - `tower-composition-container`: 吊鉤 sprite + 纜繩 sprite + towers container
- 建立 TowerPhysics 實例，啟動，建立示範樓層
- **Ticker 渲染循環：**
  1. 旋轉太陽 (持續)
  2. 漂移雲朵 (wraps at edges)
  3. 同步物理引擎樓層 position/rotation → PixiJS sprites (按需建立)
  4. 同步吊鉤 sprite 位置
  5. 同步纜繩 sprite (從塔頂伸向吊鉤)
- **第二個 Ticker callback：** Graphics API 繪製起重機垂直纜繩線
- Cleanup: destroy physics, PixiJS app, clear sprite map

**useEffect #2 — 新樓層資料 (deps: [floorData])：**
- Guards: 無物理 / 無樓層 / 數量未變
- 移除示範樓層 sprite (index -1) 和物理 idle floor
- createHangingFloor(最新 floorData)
- setTimeout(600ms): dropFloor() + play('hang')

**useEffect #3 — 遊戲重置 (deps: [gameStatus])：**
- gameStatus === 'START': reset physics, clear prevFloorCountRef, destroy all floor sprites, createIdleFloor

#### BuildButton.tsx

**Redux：** `gameStatus`, `isReady`, `balance`, `bet`
**Hook：** `useGameActions()` → `handleAddStake`, `handleStep`

**商業邏輯：**
- `isStart = gameStatus === 'START'`
- `isPlaying = gameStatus === 'MIDDLE'`
- `canAct = isStart ? bet <= balance : isPlaying && isReady`

**事件：** `handleClick()` → `isStart ? handleAddStake() : handleStep()`
**UI：** 按鈕文字 "開始" (START) / "建造" (MIDDLE)，帶動態捲動線條 (30s infinite animation)

#### CashoutButton.tsx

**Redux：** `gameStatus`, `possibleWin`, `currency`, `isFrozen`
**Hook：** `useGameActions()` → `handleCashout`

**商業邏輯：**
- `isActive = gameStatus === 'MIDDLE'`
- 按鈕 disabled when `!isActive || isFrozen`
- `isFrozen` 時使用 `FrozenInner` 樣式 (藍色漸層)

**事件：** `onClick={handleCashout}`
**UI：** "兌現" + `<AmountBox amount={isActive ? possibleWin : 0}>`

#### BetControls.tsx

**Redux：** `dispatch`, `betAmount`, `balance`, `gameStatus`
**商業邏輯：** `disabled = gameStatus !== 'START'`

**事件處理器：**

| 控制 | onClick | 說明 |
|------|---------|------|
| 全押按鈕 | `dispatch(setBetAmount(balance))` | 投注全部餘額 |
| − 按鈕 | `dispatch(setBetAmount(betAmount - 1))` | 減少 1 |
| + 按鈕 | `dispatch(setBetAmount(betAmount + 1))` | 增加 1 |
| x2 按鈕 | `dispatch(setBetAmount(betAmount * 2))` | 翻倍 |
| 輸入框 onChange | `parseFloat(value) → setBetAmount(val)` | 直接輸入 (NaN 保護) |

#### ResultsColumn.tsx

**Redux：** `resultCoefficients`, `gameStatus`
**商業邏輯：** 隱藏條件 = `resultCoefficients.length === 0 || gameStatus === 'START'`
**UI：** 垂直倍率徽章列 (如 x1.2, x1.5)，冰凍層藍/白配色，一般金色，slideIn 動畫

#### WinLoseBanner.tsx

**Redux：** `gameStatus`, `win`, `winCoeff`, `currency`
**商業邏輯：** 僅 `FINISH` 狀態顯示

三種渲染路徑：
1. **大獎** (`winCoeff >= 5 && win > 0`): 全螢幕 Backdrop + BigWinPopup (scale-in/out animation) + "Congratulations" + "You Win" + 金額
2. **一般勝利** (`win > 0`): 底部橫幅 WinBanner + "WIN" + AmountBox
3. **失敗**: 底部橫幅 LoseBanner + "LOSE"

#### GameHeader.tsx

**Redux：** `winAmount`, `balance`, `currency`
**UI：** "赢 :" + winAmount | AmountBox(balance, currency) | Clock | PingHighIcon | MenuIcon

#### Clock.tsx

**State：** `[time, setTime] = useState(() => formatTime(new Date()))`
**useEffect (deps: [])：** `setInterval(1000ms)` → setTime(formatTime(new Date()))
**Helper：** `formatTime(date) → 'HH:MM'` 零填充

#### SvgIcons.tsx — 5 個 SVG 圖示

| 元件 | 用途 |
|------|------|
| `MinusIcon` | 減少按鈕 (水平線) |
| `PlusIcon` | 增加按鈕 (十字) |
| `ShieldCheckIcon` | 公平性盾牌勾選 |
| `MenuIcon` | 漢堡選單 (3 線) |
| `PingHighIcon` | 3 格訊號強度 (綠色漸層) |

#### AmountBox.tsx

**Props：** `{ amount: number; currency: string; testId?: string }`
**UI：** `amount.toLocaleString()` + currency，附 `data-testid`

#### RightSidebar.tsx

**State：** `[activeTab, setActiveTab] = useState(0)`
**常數：** `TABS = [{key:'players', label:'玩家'}, {key:'history', label:'歷史'}, {key:'top', label:'頂部'}]`

**渲染：**
- GameHeader
- SliderTabs (tabs, activeIndex, onChange)
- 條件面板：index 0 → PlayerTable | index 1 → LeaderboardPanel(history) | index 2 → LeaderboardPanel(top)

#### SliderTabs.tsx

**Props：** `{ tabs: {key, label}[]; activeIndex: number; onChange: (index) => void }`
**UI：** Tab 列表 + 滑動指示器 (Switcher)，`translateX(index * 100%)`，寬度 `100/count%`

#### PlayerTable.tsx

**Redux：** `playerBets`
**UI：** 表格欄位 "球员 ID" | "賭注 TWD" | "赢取 TWD" | "投注时间"
- 勝利行 (oddsWin > 0) 使用 `--winRowBg` 背景色和綠色 WinCell
- 非勝利行 oddsWin 顯示 "-"

#### LeaderboardPanel.tsx

**Props：** `{ tabType: 'history' | 'top' }`
**State：** `[subTab, setSubTab] = useState<'current' | 'daily' | 'monthly'>('current')`
**Redux：** `leadersCurrent`, `leadersDaily`, `leadersMonthly`, `history`

**兩種模式：**
1. `tabType === 'history'`: 歷史列表，顯示 `x{coefficient.toFixed(2)}` + 贏得金額。空狀態："暫無歷史記錄"
2. `tabType === 'top'`: 3 子分頁 ("即時"/"今日"/"本月")，依 subTab 選取 leaders 陣列，顯示 playerName + amount.toLocaleString() + `x{coefficient.toFixed(2)}`。空狀態："暫無資料"

**事件：** 子分頁按鈕 `onClick={() => setSubTab('current'|'daily'|'monthly')}`

### 7.8 全域樣式 (`styles/GlobalStyles.ts`)

**@font-face 宣告：** RubikRegular, RubikMedium, RubikBold, RubikBlack, RubikLight (all .woff)

**CSS 自訂屬性 (50+)：** 顏色, 漸層, 字型, 圓角, 圖片 URL, z-index 結構

**關鍵動畫 Keyframes：**

| 動畫名 | 用途 |
|--------|------|
| `buildBtnLines` | 建造按鈕線條滾動 |
| `progressAnimation` | 載入進度條 (-85% → -10%) |
| `progressAnimationEnd` | 進度條結束 (-10% → 0%) |
| `bigWinBounceIn` | 大獎彈入 |
| `bigWinScaleOut` | 大獎縮出 |
| `resultSlideIn` | 倍率徽章滑入 |

**全域重置：** `* { margin: 0; padding: 0; box-sizing: border-box }`，html/body/#root 全尺寸，user-select: none
**按鈕/輸入重置：** cursor pointer, no borders/outlines, transparent backgrounds
**滾動條：** thin, translucent
