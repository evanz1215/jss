# 每個 JS 檔案逐一分析報告

> 產生日期：2026-03-25
> 分析範圍：fg-towerrush-client/v98 (15 檔)、gx-engine-client/v24 (37 檔)、gx-launcher-client/v49 (22 檔)
> 包含：每個 webpack module ID、所有 function、React 元件、Redux action、CSS 定位、動畫、商業邏輯、元件協作方式

---

## 目錄

- [第一部分：fg-towerrush-client/v98 (遊戲客戶端)](#第一部分fg-towerrush-clientv98-遊戲客戶端)
- [第二部分：gx-engine-client/v24 (共用引擎元件庫)](#第二部分gx-engine-clientv24-共用引擎元件庫)
- [第三部分：gx-launcher-client/v49 (啟動器協調層)](#第三部分gx-launcher-clientv49-啟動器協調層)

---

# 第一部分：fg-towerrush-client/v98 (遊戲客戶端)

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

### 2.13 資源載入 (Asset Loading)

**主要資源 (dn) — 優先載入**：
- 字型：RubikBlack
- Spine：frozenTower (tr_tower_rush_frozen.json + tr_all.atlas)
- Sprite sheets：globalBeforeLoadSpritePack (global.json), backgroundBack, backgroundFront, basisTower
- 圖片：buildBtn, betPartBorder, logo

**次要資源 (bn) — 延後載入**：
- 字型：RubikLight/Regular/Medium/Bold
- Spine：coefficientSmoke, bonusTempleFire, coefficientSmokeTriple, bonusTempleWheelFrameHighlight, bonusTempleWheelFrameSectorGlowSpine, dropSmoke
- 圖片：bonusTempleWheel, bonusTempleTextShine, win, lose, bigWin, sprite, bigWinPopupBG

**Sprite 紋理取得器 (mn)**：sun, shine, hook, hookCable, cloud1, cloud2, tower1-5, bonusTemple, bonusTriple

### 2.14 CSS 變數 (wn)

應用為 root 的 inline styles：`--appBg`, `--resultItemFrozen`, `--bigWinPopupBG`, `--bigWinBg`, `--bigWinPopupSprite`, `--winBg`, `--loseBg`, `--betPartBorder`, `--cashoutBtn`, `--cashoutBtnFrozen`, `--buildBtn`, `--buildBtnBolt`, `--betInputBackground`, `--quickBtnBackground`, `--buildBtnLines`, `--buildSnow`, `--halfBuildSnow`, `--cashoutSnow`, `--boardItem`, `--boardItemArrow`, `--resultRow`, `--resultRowArrow`

### 2.15 緩動函式庫 (At/Tt)

完整庫：Sinusoidal, Quadratic, Cubic, Quartic, Quintic, Exponential, Circular, Back (c1=2.70158), Elastic (period=2PI/3), Bounce (7.5625, 2.75), Quart, Quadric, Circ, Sine, easeExpo, easeQuart。每個都有 In/Out/InOut 變體。

### 2.16 Tween 引擎 (Lt/Nt)

- API：`.to(end, duration)`, `.easing(fn)`, `.yoyo(bool)`, `.delay(ms)`, `.repeat(n)`, `.onStart(fn)`, `.onUpdate(fn)`, `.onComplete(fn)`, `.destroy()`, `.skip()`
- 靜態方法：`update({delta})` 處理所有活躍實例，`removeAll()` 清除

### 2.17 動畫迴圈 (to/eo)

- `requestAnimationFrame` 迴圈
- 幀率偵測：120fps (<70fps delta), 30fps (20-33ms), 預設 60fps
- 修正因子：`Vr = deltaTime / (1000/60)`
- 方法：`add({name, callback})`, `addTimeOut(callback, ms)`, `remove(name)`, `setScale(n)`

### 2.18 Matter.js 物理 (Ho/qo)

**引擎設定**：`Engine.create()` with `gravity.y = 5`

**物理世界管理 (_t/Pt)**：
- `add(body)` — 加入引擎世界
- `remove({bodies, graphicDestroy})` — 從世界移除
- `translate({x, y})` — 平移整個世界 (相機捲動)
- `translateComplete()` — 重置平移偏移

**圖形-物體同步 (Ot/Bt)**：
- 維護 `{body, graphics, isConstraint}` 配對陣列
- `update()`：同步 PixiJS 容器位置/旋轉至 Matter.js 物體位置

### 2.19 碰撞處理 (Qo.setup → Jo)

**collisionStart**：
- `ground` label：重置塔層 outcome，friction=1，移除 currentTower ref
- `deadLine` label：如果塔層有 odd 和 outcome，dispatch `setFloorDataAfterCollision({odd})`，標記崩塌

**collisionActive (tower-tower)**：
- 偵測相鄰塔層 (index 差 = 1)
- 首次接觸觸發 `Lo.shake()` 螢幕震動
- **成功判定**：角度在 ±10 度內
  - 呼叫 `setFloorDataAfterCollision({odd, tripleIndex})`
  - 播放 drop smoke Spine 動畫
  - 呼叫 `beforeWorldTranslate` callback (處理獎勵類型變換)
  - 世界向上捲動 (`Xt`)
  - 設定塔層為靜態，角度=0，儲存位置
  - 冰凍獎勵：延遲 1 秒後呼叫 `setFrozeCoefficients` + `setFloorDataAfterCollision`
- **失敗判定**：塔層向側邊漂移 ("right"/"left" 追蹤)

**afterUpdate**：
- 成功塔層：以速度修正自動居中。最大速度 3 (mobile 依 ratio 調整)
  - 公式：`y = Math.abs(0.1 * p) > 2.5 ? 3 * sign * b : 0.1 * p`
- 失敗塔層：推離邊緣。friction=0，速度基於與前一塔層的距離

### 2.20 塔層建立

**io (createTowerBody)**：建立 Matter.js 物體
- 類型 1 (無獎勵)：使用 `fromVertices` 六角形：`[{140*xe,0}, {170*xe,80*xe}, {140*xe,160*xe}, {0,160*xe}, {-30*xe,80*xe}, {0,0}]`
- 其他類型：`rectangle` 配合配置的寬高
- 物體屬性：`friction: 1`, `label: "tower"`, `restitution: 0`, `frictionAir: 0.05`

**bo (createTower)**：完整塔層建立
- 遞增 towerCounter
- 建立 PixiJS Container (sortableChildren: true)
- 建立適當的塔層變體 (frozen spine, temple, triple, 或一般)

**lo (冰凍塔層)**：使用 Spine 動畫 "frozen_web"，pivot.y=-85.5
**co (神殿塔層)**：靜態紋理
**so (三倍塔層)**：使用 bonus 容器帶光芒效果

### 2.21 獎勵文字容器 (ao)

- 建立容器，縮放動畫 0→xe 持續 1000ms (Cubic.Out)
- 加入旋轉光芒 sprite (360°/4000ms, 無限重複, alpha=0.4, ADD 混合模式)
- 加入 bonus 文字 sprite (frozen/triple)

### 2.22 塔層獎勵變換 (mo)

| 獎勵類型 | 變換 |
|---------|------|
| **冰凍** | 替換 sprite 為冰凍 Spine，縮放物體 |
| **神殿** | 替換紋理，播放 `templeBonusMount`，放大場景 (scale 1→120, 1250ms, Cubic.In)，轉換至 TEMPLE_BONUS_MIDDLE 再到 TEMPLE_BONUS |
| **三倍** | 替換紋理為三倍變體 |

### 2.23 世界捲動 (Xt)

- 動畫：世界 Y 平移、背景 Y、雲朵容器 Y、氣球 skin Y
- 持續：下移 2000ms / 上移 500ms
- 緩動：Cubic.InOut
- 完成後：呼叫 `translateComplete()`，移除舊塔層 (最多保留 4 個)
- 修正最後塔層角度至 0 (2000ms, Cubic.Out)

### 2.24 約束/擺動系統

- 新塔層生成時建立兩個約束 (左/右附著點)，`stiffness: 0.4`
- Mobile：約束 `length: 66`
- 掉落 tween：降低約束 pointB.y，1000ms (Quadric.InOut)
- 50% 進度時呼叫 `setIsReadyThrowFloor(true)`
- 遞迴擺動：xStart↔xEnd 交替，週期 = 1200ms(mobile)/1400ms(desktop)
- 垂直彈跳：+16*xe pixels
- 音效：擺動開始時播放 "hang"

### 2.25 React 元件 (完整列表)

#### cl — App Root
- `useSelector(selectResources)`，包裹在 ErrorBoundary 中

#### ll — AppContainer
- `useFontSizeV3()` hook 自適應字型
- 設定 `data-theme={j}`，className "App"/"AppMobile"
- inline style：fontSize + 所有 CSS 變數

#### nl — GameLauncher wrapper
- `Suspense` fallback null
- `GameLauncher` HOC：version=2, gameName="towerrush", settingsConfig=B, socketListeners=ho

#### $s (GameCenter/Js) — 遊戲中心
- `useEffect`：mount 時呼叫 `Sr()` (資源載入)
- 渲染：`Li` (場景), Logo/Chat, `Ks` (mobile 分頁彈窗), `rs` (結果), `Ms` (圖示), `Va` (投注區), `ds` (大獎), `$i` (介紹)

#### Li — SceneResolver
- 計算解析度：Desktop 固定 1080x810，Mobile `width*scale x height*scale`
- 渲染 `Eo` > `ei` > `Ai`

#### Eo — PixiStage with Redux
- 包裹 react-pixi `Stage`，透過 `ReactReduxContext.Consumer`/`Provider` 傳遞 Redux

#### ei — SceneSetup
- Mount：`Jo.setup()` (物理 + 碰撞)
- Unmount：`to.removeAll()`, `fe.reset()`, `Jo.clear()`, `Ot.removeAll()`
- 渲染：`gameAssetsAreLoading` 完成後才顯示 children

#### Ai — SceneContainer
- 建立 Matter.js 物體：deadLine (sensor), ground (static, friction=1), basis-tower (static, slop=2)
- 渲染：`gi` (MainScene), `Ti` (TempleBonusOverlay), `ki` (CoefficientDisplay)

#### gi — MainScene
- 管理初始樓層從伺服器狀態恢復
- 渲染：`di` (Background), `oi` (Clouds), `pi` (BalloonSkin), `fi` (TowerComposition)

#### di — Background
- backgroundBack：全寬, height=3374
- sun：旋轉 360°/15000ms (無限), scale 0.4(mobile)/0.5(desktop)
- backgroundFront：錨定底部
- basisTower：250x155(mobile)/344x211(desktop)，地面居中

#### oi — Clouds
- 2 個雲朵 sprite，隨機 Y
- 水平移動：隨機速度 (最多 100000ms)，反彈
- Scale：隨機 0.2-0.53 * xe
- 緩動：Quadratic.InOut

#### fi — TowerComposition
- 管理塔層生成、約束建立、floorData 反應
- floorData 變更時：分離約束 (上移 100px/500ms)，收回纜繩
- 成功：收回後生成下一個塔層類型
- 失敗：1200ms 後觸發 `po` (清理)
- 獎勵 callbacks：frozen→隨機塔型 1-4；triple→500ms 間隔生成 3 層；temple→延遲至 TEMPLE_BONUS

#### ki — CoefficientDisplay
- 碰撞後顯示 "x{odd}" 文字
- Spine 煙霧動畫 (result_smoke/triple_bonus_smoke)
- 縮放動畫：0→1 持續 200ms (triple 100ms)
- 飛向結果動畫：移向結果欄，scale 1→0.2，alpha 1→0，300ms (triple 100ms)
- 文字樣式：RubikBold 96px, fill=#F5AD18 (贏) 或 #D83333 (輸), 白色描邊 3px

#### _i — TempleBonusScene
- 淡入 alpha 0→1 (1500ms, Cubic.In)
- 500ms 後觸發 `setBonusWheelWinIndex`
- 輪盤完成 + 2s 後淡出 (500ms)
- 場景縮回 (scale→1, pivot→center, 1500ms, Cubic.Out/Quart.In)
- 播放 "templeBonusUnmount"

#### Oi — BonusWheel
- 輪盤大小：mobile=`width/(ratio>1 ? 6*(ratio-1) : ratio+0.3)`, desktop=600
- Mount：加入 wheel_stone_idle Spine，scale 2.05
- winIndex 時：播放 wheel_stone_glow，觸發旋轉

#### zi — WheelFrame
- 倍率文字徑向排列：radius=356, sector angle=2PI/10
- 文字樣式：RubikBlack 52px, fill=#FFEDD8, dropShadow=#624213
- 旋轉動畫：`9*2PI - targetAngle` 持續 4000ms (Quadratic.InOut)，然後 -PI/20 回彈 1000ms (Quadratic.Out)
- 播放 "wheelRotate"

#### Va — BetPartContainer
- 使用 `useBetPartInput` hook
- 狀態動畫：`hideCashout`/`showCashout` CSS class 切換
- START→MIDDLE 觸發動畫，FINISH→START 觸發動畫
- FINISH 且 isNotBigWin 時渲染 `La` (WinLosePopup)

#### Ia — BuildButton
- START：觸發 `addStake`，驗證 balance(demo)/minBet/maxBet
- MIDDLE：觸發 `Step` 請求
- CSS：`halfButton`/`cancel` class
- `onKeyDown: preventDefault`

#### Oa — CashoutButton
- 顯示 possibleWin (AmountBox)
- Frozen：加入 `frozen` CSS class
- onClick：`Cashout` 請求

#### ba — BetInput
- Mobile：顯示格式化值，onClick 開啟鍵盤彈窗
- Desktop：文字輸入 + onKeyDown/onKeyUp/onChange/onPaste(preventDefault)
- SpinnerBtn：長按重複 (300ms 延遲, 150ms 間隔)

#### rs — ResultsBox
- 反轉 coefficients 陣列，新倍率時滾動至頂部
- Temple bonus 模式時隱藏
- Frozen 項目使用 `--resultItemFrozen` 背景

#### ds — BigWinPopup
- FINISH 且 winCoefficient >= 5 時顯示
- 播放 "bigWin"
- Backdrop zIndex 5
- 精靈動畫在 imageBox 中

#### La — WinLosePopup
- FINISH 且 (win===0 或 winCoefficient < 5) 時顯示
- win===0："Oops"/lose
- win>0："You Win" + 金額，播放 "win"

#### $i — IntroPopup
- 首次造訪 (localStorage "isShowIntro") 或 showIntroWithCoefficient 時顯示
- 2 頁：倍率說明 + 遊戲解釋 (Bonus floors + Winning odds)
- 點擊任意處翻頁或關閉

### 2.26 場景選項 ($) — Desktop (1080x810)

```
swayingTower: { y: 50*xe, time: 1400, yStart: -200*xe, xStart: 450, xEnd: 630 }
tower: { width: 140*xe, height: 175*xe }
ground: { height: 15, width: 1620, x: 540, y: 690 }
deadLine: { height: 15, width: 1080, x: 540, y: 560 }
basisTower: { x: 540, y: 597.5 }
hook: { hookY: -95 }
```

### 2.27 螢幕震動 (Lo/No)

`Lo.shake()`：動畫 SceneContainer 位置穿過 `[5, -5, 5, -5, 0]`，持續 150ms，Cubic.Out 緩動

### 2.28 Sentry 整合

```
DSN: "https://3beecb35b6bc8c5efb60f58a712c4a8d@sentry.digitain.tools/60"
tracesSampleRate: 1
replaysSessionSampleRate: 0.1
replaysOnErrorSampleRate: 1
```

### 2.29 背景音樂與 maxWin 通知訂閱

- 如果音樂 enabled+loaded 且未播放：播放 "background"
- 如果 `possibleWin >= maxWin` 且已改變：dispatch 通知 998

---

## 3. 113.js (30K) — react-redux 套件

| Module ID | 內容 |
|-----------|------|
| 8679 | `hoist-non-react-statics` — 複製靜態方法 |
| 9921 | `react-is` — React 元素類型 Symbol 定義 (60103-60121) |
| 9864 | 重新匯出 9921 |
| 6113 | **react-redux** — Provider, connect, useSelector, useDispatch, useStore, shallowEqual, ReactReduxContext |
| 8359 | 較新版 `react-is` (Symbol.for) |
| 2973 | 重新匯出 8359 |
| 3250 | `use-sync-external-store/shim` — useSyncExternalStore polyfill |
| 139 | `use-sync-external-store/with-selector` — selector 支援 |
| 1688 | 重新匯出 3250 |
| 2798 | 重新匯出 139 |

---

## 4. 208.js (125K) — React-PixiJS 整合層 (@pixi/react)

### Module 8810 — 完整的 React-PixiJS 橋接

**匯出 (28 個)**：AnimatedSprite, AppConsumer, AppContext, AppProvider, BitmapText, Container, Graphics, NineSlicePlane, ParticleContainer, PixiComponent, PixiFiber, SimpleMesh, SimpleRope, Sprite, Stage, TYPES, Text, TilingSprite, applyDefaultProps, createRoot, eventHandlers, render, unmountComponentAtNode, useApp, useTick, withFilters, withPixiApp

**事件處理器 (25 個 PixiJS 事件)**：click, mousedown, mousemove, mouseout, mouseover, mouseup, mouseupoutside, tap, touchstart, touchmove, touchend, touchendoutside, pointercancel, pointerout, pointerover, pointertap, pointerdown, pointerup, pointerupoutside, pointermove, rightclick, rightdown, rightup, rightupoutside, touchcancel

**React 18 Reconciler (PixiFiber)**：
- 基於 `react-reconciler` v0.29.0
- `createInstance(type, props)` — 從 TYPES map 建立 PIXI 顯示物件
- `commitUpdate` — 應用 prop 差異
- `appendChild/removeChild/insertBefore` — PIXI 顯示列表操作
- Mutation mode (supportsMutation: true)

**Stage 元件 (React class component)**：
- Props：width(800), height(600), onMount, onUnmount, raf(true), renderOnComponentChange(true)
- 生命週期：componentDidMount 建立 PIXI.Application，componentWillUnmount 銷毀

---

## 5. 280.js (328K) — PixiJS 核心模組

### Module 9187 — Earcut 三角化
多邊形三角化（耳切法），Z-order curve hashing (magic number 32767)

### Module 6729 — EventEmitter3
事件系統，"~" 前綴內部事件

### Module 7361 — PixiJS 常數
- BLEND_MODES (30 種)
- DRAW_MODES (7 種)
- FORMATS (13 種)
- SCALE_MODES：NEAREST, LINEAR
- WRAP_MODES：CLAMP, REPEAT, MIRRORED_REPEAT

### Module 1851 — PixiJS Core (主要渲染引擎)
- **紋理系統**：BaseTexture, Texture, RenderTexture, TextureGCSystem (maxIdle=3600)
- **幾何系統**：Buffer, Attribute, Geometry, BatchGeometry
- **著色器系統**：Program, Shader, UniformGroup, ShaderSystem
- **渲染系統 (20+)**：BackgroundSystem, BatchSystem, ContextSystem (WebGL 1/2), FilterSystem, FramebufferSystem, GeometrySystem, MaskSystem (4 種遮罩), StateSystem (30 種混合模式)
- **Renderer**：建構優先順序 = _view → textureGenerator → background → context → state → texture → buffer → geometry → framebuffer → mask → scissor → stencil → projection → textureGC → filter → renderTexture → batch → objectRenderer

### Module 8820 — 顯示物件層級
- `Bounds` — AABB 邊界追蹤
- `DisplayObject` — 基礎顯示物件 (transform, alpha, visible, filters, mask)
- `Container` — 子物件管理，Z-index 排序

### Module 3879 — Graphics
- 形狀建構：Circle, Polygon (earcut), Rectangle, RoundedRectangle
- 線條：JOIN (MITER/BEVEL/ROUND), CAP (BUTT/ROUND/SQUARE)
- 曲線：ArcUtils, BezierUtils, QuadraticUtils

### Module 540 — Sprite
- 紋理四邊形渲染，anchor, tint, blendMode
- `from()` 靜態工廠

### Module 8363 — Math 原語
- Matrix (2D 仿射變換), Point, ObservablePoint, Transform
- Rectangle, Circle, Ellipse, Polygon, RoundedRectangle
- GroupD8 (8 方向旋轉群)

### Module 5638 — Mesh Extras
- PlaneGeometry, RopeGeometry, SimplePlane, NineSlicePlane, SimpleMesh, SimpleRope

### Module 6723 — Mesh Core
- Mesh 基礎類別，MeshGeometry, MeshMaterial

### Module 961 — Assets 系統
- BackgroundLoader, Cache, Loader, Resolver, WorkerManager
- 格式偵測：avif, webp, png/jpg, mp4, webm, ogv
- FontFace API 整合

### Module 4116 — Ticker
- requestAnimationFrame 更新迴圈，targetFPMS=0.06 (60 FPS)
- UPDATE_PRIORITY：INTERACTION=50, HIGH=25, NORMAL=0, LOW=-25, UTILITY=-50

---

## 6. 300.js (55K) — PixiJS 擴展模組

| Module | 內容 |
|--------|------|
| 8440 | **Application + ResizePlugin** — 建立 renderer + stage，視窗 resize 處理 |
| 6522 | **ParticleContainer** — 最佳化粒子渲染 (maxSize=1500, batchSize=16384) |
| 8656 | **AnimatedSprite** — 逐幀動畫 (animationSpeed, loop, gotoAndPlay/Stop) |
| 6010 | **TilingSprite** — 磚塊紋理渲染，tileTransform/Position/Scale |
| 8013 | **BitmapFont + BitmapText** — 點陣字型系統，SDF/MSDF 著色器 |
| 4014 | **Text + TextMetrics + TextStyle** — Canvas 2D 文字渲染，26+ 樣式屬性 |

---

## 7. 424.js (100K) — PixiJS 完整匯出

### Module 7424 — 200+ 符號匯出

包含所有核心 + 擴展 + 額外功能：

**內建濾鏡**：
- AlphaFilter — alpha 乘算
- BlurFilter — 高斯模糊 (核心大小 [5,7,9,11,13,15])
- ColorMatrixFilter — 4x5 色彩矩陣 (brightness, tint, greyscale, hue, contrast, saturate, sepia, technicolor, polaroid, kodachrome 等 20+ 方法)
- DisplacementFilter — 位移映射
- FXAAFilter — 快速近似反鋸齒 (FXAA_REDUCE_MIN=1/128, FXAA_SPAN_MAX=8)
- NoiseFilter — 程序式噪點

**事件系統**：EventBoundary (DOM-like 事件傳播), EventSystem (綁定 DOM 事件)
**無障礙**：AccessibilityManager (Tab 鍵啟動螢幕閱讀器)
**壓縮紋理**：DDS/KTX 解析器
**Extract**：readPixels 從 WebGL framebuffer
**Spritesheet**：BATCH_SIZE=1000，支援旋轉/裁切/錨點

---

## 8. 693.js (349K) — Sentry SDK v8.55.0

### Module 3693 — 完整的 Sentry Browser SDK + React 整合

**145 個匯出**，涵蓋：

**核心**：Scope, BrowserClient, SentrySpan, captureException, captureMessage, captureEvent

**整合 (38 個)**：
| 整合 | 說明 |
|------|------|
| Breadcrumbs | console/dom/fetch/xhr/history 麵包屑 |
| BrowserApiErrors | 包裹 setTimeout/setInterval/requestAnimationFrame/addEventListener |
| BrowserTracing | 頁面載入和導航效能追蹤 |
| CaptureConsole | 捕獲 console.error 為事件 |
| Dedupe | 去重相同錯誤 |
| GlobalHandlers | window.onerror + unhandledrejection |
| Replay | Session replay 錄製 |
| ReplayCanvas | Canvas 錄製 |

**React 元件**：
- ErrorBoundary — componentDidCatch 捕獲，支援 fallback/showDialog/handled
- withErrorBoundary — HOC
- Profiler — ui.react.mount/update span 追蹤
- useProfiler — Hook 版本

**Redux 整合**：createReduxEnhancer — breadcrumb category="redux"，state context

**Transport**：makeFetchTransport — keepalive (body <= 60KB)，rate limiting

**堆疊追蹤解析器**：chrome, gecko, winjs, opera10, opera11。最大幀數 50

---

## 9. 788.js (101K) — styled-components v5.3.11

### Module 2788 — 完整 styled-components

**匯出**：styled (工廠), css, keyframes, createGlobalStyle, ThemeProvider/Context/Consumer, StyleSheetManager, ServerStyleSheet, isStyledComponent, withTheme

**CSS 處理**：Stylis 基礎，vendor prefixing (-webkit-/-moz-/-ms-)
**Hash 函式**：DJB2 `K(5381, string)` — `33 * hash ^ charCode`
**資料屬性**：`data-styled` version="5.3.11"

**洩漏的建構環境變數** (在 process.env 中)：
- 遊戲名稱：`towerrush`
- 版本：`98`
- 公開路徑：`https://fg-client.cdn-digi.com/prd/fg-towerrush-client`
- Launcher API：`https://lobby-api.jdduuee-54rg78cw.com`
- **Token (base64)**：`ZGlnaXRhaW5cYXp1cmUuZGV2b3BzOjJkaWJsaXF3NnVmemllZGNyam4zbzZnY2RzNTczbm1nanp3Y2VhN3plYzZ1a3poYTNrMnE=` (Azure DevOps PAT)

---

## 10. 808.js (353K) — pixi-spine 多版本 Spine 運行時

### Module 5808 — 完整 pixi-spine 庫

**支援 Spine 版本**：3.7, 3.8, 4.0, 4.1 (自動偵測)

**版本偵測**：`hr(t)` 解析版本字串 → VER37=37, VER38=38, VER40=40, VER41=41

**核心類別**：
- `SpineBase (Z)` — 抽象基礎類別 (extends Container)，所有版本的核心渲染邏輯
- `Spine (ur)` — 多版本 facade，自動選擇正確運行時
- `TextureAtlas (E)` — .atlas 檔案解析
- `AnimationState` — track-based 動畫混合系統
- `SkeletonJson/Binary` — 骨骼資料解析器

**SpineBase 關鍵方法**：
- `update(dt)` — 核心更新：apply state → update world transform → 迭代 slots → 更新 sprites/meshes → blending
- `createSprite(slot, attachment)` — 建立 SpineSprite (anchor 0.5)
- `createMesh(slot, attachment)` — 建立 SpineMesh (TRIANGLES)
- `hackTextureBySlotIndex/Name` — 運行時紋理替換

**CurveTimeline**：Bezier 曲線 BEZIER_SIZE=19 控制點。States：LINEAR=0, STEPPED=1, BEZIER=2

**旋轉數學 magic number**：`16384-(16384.499999999996-angle/360|0)` — 包裹至 [-180, 180]

---

## 11. 842.js (78K) — Matter.js 0.18.0

### Module 9842 — 完整 2D 物理引擎

**31 個子模組**：

| # | 模組 | 關鍵常數/功能 |
|---|------|-------------|
| 0 | Common | PRNG: `(9301*seed+49297)%233280`, nextId, topologicalSort |
| 1 | Bounds | AABB: create, update, contains, overlaps |
| 2 | Vector | 2D 向量運算 |
| 3 | Vertices | 多邊形: fromPath, contains, hull (Andrew's) |
| 4 | Events | on/off/trigger |
| 5 | Composite | 層級容器 (bodies/constraints/composites) |
| 6 | Body | 預設: density=0.001, friction=0.1, frictionStatic=0.5, frictionAir=0.01, slop=0.05, sleepThreshold=60 |
| 7 | Sleeping | motionWakeThreshold=0.18, motionSleepThreshold=0.08 |
| 8 | Collision | SAT (分離軸定理) |
| 9 | Pair | ID 格式: "A{id1}B{id2}" |
| 10 | Constraint | warming=0.4, torqueDampen=1, minLength=1e-6 |
| 11 | Axes | 從頂點提取唯一邊法線 |
| 12 | Bodies | rectangle, circle (max(10,min(25,radius)) 邊), polygon, fromVertices |
| 13 | Mouse | touch + mouse 處理 |
| 14 | Detector | Sort-and-sweep X 軸寬相碰撞 |
| 18 | Engine | positionIterations=6, velocityIterations=4, constraintIterations=2, gravity={x:0, y:1, scale:0.001} |
| 19 | Resolver | positionDampen=0.9, restingThresh=4 |
| 26 | Runner | fps=60, deltaSampleSize=60, requestAnimationFrame |

---

## 12. 697.js (851B) — prop-types 生產版

| Module | 內容 |
|--------|------|
| 2703 | 生產版 shim — 所有 validator 為 no-op |
| 5697 | 入口：`module.exports = require(2703)()` |
| 414 | Secret: `"SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"` |

匯出類型 (全部 no-op)：array, bigint, bool, func, number, object, string, symbol, any, arrayOf, element, elementType, instanceOf, node, objectOf, oneOf, oneOfType, shape, exact

---

## 13. 118.js / 654.js / 678.js (各 100B) — Chunk 完成標記

三個檔案都註冊相同 chunks `[118, 654, 678, 242]`，包含單一空模組 `4654: ()=>{}`

用途：解析 chunk 載入 promises，讓共享模組依賴 (pixi.js, pixi-spine, @pixi/react) 完成載入

---

# 第二部分：gx-engine-client/v24 (共用引擎元件庫)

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

---

# 第三部分：gx-launcher-client/v49 (啟動器協調層)

22 個 webpack chunks，負責遊戲協調、狀態管理和服務整合。

## 按功能分組

### GROUP 1：Redux 狀態管理

| Chunk | Module ID | 內容 |
|-------|-----------|------|
| 9734 | 4721, 9734 | **launcherSlice** — 中央 Redux slice。60+ selectors, 全部 actions, bonus reducers |
| 9879 | 9879 | **Redux Toolkit + Immer** — createSlice/configureStore/createAsyncThunk/createSelector/Immer/Reselect |
| 632 | 8517, 8914, 632 | **初始 Redux 狀態** — 完整 store 預設值 + 常數 (REMOTE_CLIENT_URLS, MAX_AUTOBET=100, MAX_AUTOCASHOUT=699999.99) |

#### launcherSlice 關鍵 Selectors

| Selector | 回傳值 |
|----------|--------|
| `selectPlayerBalance` | 玩家餘額 |
| `selectResources` | 翻譯資源 |
| `selectPopups` | 當前彈窗狀態 |
| `selectSettings` | 遊戲設定 |
| `selectCashBackInfo` | 回饋資訊 |
| `selectActiveLeaderBoardId` | 排行榜活躍 ID |
| `selectPartnerUIConfig` | 合作夥伴 UI 配置 |
| `selectNotifications` | 通知列表 |
| `selectToken` | 認證 token |
| `selectNetPosition` | 淨位置 |
| `selectBonuses` | 獎勵列表 |
| `selectGameAssetsAreLoading` | 資源載入中 |
| `selectIsDeactivated` | 帳號停用 |
| `selectHubIsConnected` | SignalR 連線狀態 |

### GROUP 2：SignalR 連線服務

| Chunk | Module ID | 內容 |
|-------|-----------|------|
| 1620 | 6866, 8718, 1620 | **ConnectionService** — SignalR 連線 + MessagePack 協議。匯出：ConnectionService, hubConnection, requestToServer, useSignalR, featuresHubConnection |

**ConnectionService 功能**：
- 使用 `@microsoft/signalr` + `@microsoft/signalr-protocol-msgpack`
- 自動重連、ping、錯誤處理
- `requestToServer` — 透過 SignalR 發送訊息
- `useSignalR` hook — React 元件中使用

### GROUP 3：Hub 請求模型

| Chunk | Module ID | 內容 |
|-------|-----------|------|
| 3370 | 6299 | **requestModelsV2** — BaseHubMethodNames (Ping/GetBalance/GetInitialState/GenerateHashCode/History/BonusInfo/BonusHistory/GetMaxWinners/GetLeaders/GetStatistics/GetGameResults/GetGameTickets/GetLastRoundTickets/ExpiredToken/Deactivated/LeaderboardStart/Finish/Info/PlayerWin/NetPosition), BaseHubRequests, BaseHubResponseModels, useBaseRequests |
| 3148 | 6299 | (重複，不同入口) |
| 3804 | 6299, 3804 | + **GetInitialStateMaxWinnersWrapper** — mount 時呼叫 getMaxWinners |
| 7311 | 687, 8713, 7311 | **requestModelsSlot** (Slot 專用) + **Controllers** (handleSoundsClick, openPopupDetails, handleGetPayTable, checkAutoBetValidation) + **MainMenuComponent** |

#### Controllers 商業邏輯

| Controller | 功能 |
|-----------|------|
| `handleSoundsClickController` | 切換音效/音樂 |
| `openPopupDetails` | 開啟促銷彈窗 |
| `handleGetPayTable` | 透過 SignalR 請求支付表 |
| `handleOpenRulesPopup` | 開啟規則彈窗 |
| `handleOpenChatPopup` | 開啟聊天彈窗 |
| `checkAutoBetValidation` | 驗證自動投注條件 (總損失/贏得/單次贏得限制) |

### GROUP 4：主佈局元件

| Chunk | Module ID | 元件 | 定位/佈局 |
|-------|-----------|------|----------|
| 1260 | 1260 | **LauncherGlassApp** — 主佈局 | flex row, 50.625em x 89em (desktop) |
| 1260 | 4825 | **BaseGameFallback** | under construction / session expired / waiting |
| 1260 | 1259 | **GameAsideInner** | 43.1875em height, rounded, themed bg |
| 1260 | 1519 | **BaseGlassLeftAside** | 左側欄 + logo |
| 1260 | 6750 | **BaseGlassRightAside** | 右側欄 + header + chat |

**LauncherGlassApp 渲染結構**：
```
CSS Variables → Loader → MediaPreloader → ConnectionService
├── Mobile: Header + Menu
├── Desktop: LeftAside + GameCenter + RightAside
├── Popups: Settings, Rules, Promotions, Cashback, Leaderboard, Chat, HashCode
├── Keyboard (mobile)
└── Notifications
```

### GROUP 5：遊戲頭部與工具列

| Chunk | Module ID | 元件 | 功能 |
|-------|-----------|------|------|
| 218 | 4458 | **GameHeader** | Desktop/mobile header, 通知, cashback glow, jackpot |
| 218 | 3820 | **useGameHeaderData** hook | 提供所有 header 資料 |
| 218 | 8715 | **importRemote** | 動態 Module Federation 載入器 — 載入 chat/leaderboard/rules/cashback 遠端 |
| 218 | 2093 | **ChatService** | 延遲載入 chat 微前端 |
| 218 | 661 | **GameAside** | 21.5em 寬, flex column, popup 時 blur |

### GROUP 6：彈窗服務

| Chunk | Module ID | 元件 | 管理的彈窗 |
|-------|-----------|------|-----------|
| 851 | 851 | **PopupService** | GlobalHistory, GlobalBonusHistory, PromotionsPopup, LeaderboardPopup/Table (remote), CheckHashCode, AboutHashCode, Mobile history/bonus, Keyboard, RulesService (remote), CashbackService (remote), ChatRegistryPopup (remote) |
| 2466 | 2466 | **PromotionsPopup** | Missions (remote), Leaderboard (remote), MoneyLand (remote), BankSystem (remote), Crashback (remote) |

### GROUP 7：設定與音效服務

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 2502 | 463 | **SettingsService** — 初始化音效/音樂, localStorage 持久化, GalaxsysSettings 自定義事件橋接 |
| 2502 | 1663 | 重新匯出 + `settings` 單例 (playSound/stopSound/setOnSound/playMusic/stopMusic/setOnMusic) |

### GROUP 8：通知服務

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 2051 | 2051 | **Mobile notification service** — toast 通知, 自動消除, portrait/landscape 適配 |

### GROUP 9：CSS 主題化

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 3758 | 1352 | **CSSVariablesLoader** — 從 JSON 載入 CSS 自定義屬性 (skinning), 透過 style.setProperty 應用至 :root |
| 3758 | 6567 | **MessagePack 回應反序列化** — GetBalance, GetInitialState, History, BonusInfo, Statistics, Leaders 等 |

### GROUP 10：工具/Helpers

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 6337 | 7749 | API 端點：`LAUNCHER_BACKEND_API_URL` = `https://lobby-api.jdduuee-54rg78cw.com` |
| 6337 | 6337 | **Helpers** — gameKindName, isMobile, isDemo, playerId, partnerId, culture, parseObjectToArray, getParamsFromUrl, mappedGlobalBonusHistory |

### GROUP 11：投注輸入 Hooks

| Chunk | Module ID | Hooks |
|-------|-----------|-------|
| 5544 | 8361 | **useBetPartInput** — 完整投注輸入管理 (增/減/倍/全押, 數字驗證, 鍵盤, FreeBet/FreeAmount 感知), **useNumberValidation** — 驗證 min/max |

### GROUP 12：Vendor 套件

| Chunk | Module ID | 套件 |
|-------|-----------|------|
| 6540 | 5287 | **React 18.3.1** 生產版 |
| 961 | 2551 | **ReactDOM 18.3.1** 生產版 |
| 4848 | 1020 | **JSX Runtime** (`react/jsx-runtime`) |
| 6257 | 6235 | **@msgpack/msgpack** — MessagePack 編碼/解碼 (用於 SignalR) |

### GROUP 13：錯誤邊界

| Chunk | Module ID | 功能 |
|-------|-----------|------|
| 7079 | 7079 | **ErrorBoundary** — componentDidCatch + window error/unhandledrejection 監聽 + Redux middleware 錯誤捕獲 |

---

## 安全性發現

多個檔案包含**洩漏的建構時環境變數**：
- **Azure DevOps PAT (base64)**：`ZGlnaXRhaW5cYXp1cmUuZGV2b3BzOjJkaWJsaXF3NnVmemllZGNyam4zbzZnY2RzNTczbm1nanp3Y2VhN3plYzZ1a3poYTNrMnE=`
- **Launcher API**：`https://lobby-api.jdduuee-54rg78cw.com`
- **所有 REACT_APP_\* 環境變數**（微前端路徑）
- **建構配置**（webpack 版本、node 版本、yarn 版本、所有 npm scripts）

---

## 跨檔案元件協作圖

```
main.js (Webpack Runtime)
  ├── 載入 window.engine (gx-engine-client/remoteEntry.js)
  │     └── 36 chunks: UI 元件、hooks、icons、表格、通知、CSS mixins
  ├── 載入 window.launcher (gx-launcher-client/remoteEntry.js)
  │     └── 21 chunks: Redux、SignalR、彈窗、設定、音效、佈局
  └── 載入 fg-towerrush-client chunks:
        ├── 5.js (主遊戲邏輯: Redux slice + React 元件 + PixiJS 場景 + Matter.js 物理 + Tween + 音效)
        │     ├── 引用 engine: icons, storage, api, helpers, hooks, constants, Shared/Global, TableWrapper, Buttons, Glass/Global
        │     ├── 引用 launcher: requestModelsV2, LauncherGlassApp, settingsService, launcherSlice, connectionService, errorBoundary, hooks, initialState, MaxWinnersWrapper, HistoryWrapper, LeaderBoardRightPane
        │     └── 使用 PixiJS (280+300+424), Matter.js (842), pixi-spine (808), styled-components (788), react-redux (113), Sentry (693)
        ├── 280.js (PixiJS 核心: 渲染器、紋理、幾何、著色器、顯示物件、Graphics、Sprite、Math)
        ├── 300.js (PixiJS 擴展: Application、ParticleContainer、AnimatedSprite、TilingSprite、BitmapText、Text)
        ├── 424.js (PixiJS 完整匯出 + 濾鏡 + 事件 + 無障礙 + Extract)
        ├── 208.js (React-PixiJS 橋接: Stage、Container、Sprite、Graphics + React Reconciler)
        ├── 808.js (pixi-spine: 多版本 Spine 運行時 3.7/3.8/4.0/4.1)
        ├── 842.js (Matter.js: 2D 物理引擎)
        ├── 693.js (Sentry v8.55.0: 錯誤追蹤 + React 整合 + Redux 整合)
        ├── 788.js (styled-components v5.3.11)
        ├── 113.js (react-redux)
        ├── 697.js (prop-types no-op)
        └── 118/654/678.js (chunk 完成標記)
```
