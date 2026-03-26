# fg-towerrush-client — 5.js 遊戲邏輯詳析

> 拆分自 19-towerrush-js-files.md | 產生日期：2026-03-25

---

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
