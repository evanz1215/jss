# 動畫、音效與素材清單

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

---

## 12. Spine 動畫完整清單

所有 Spine 檔案使用 **Spine 4.1.24 版本**，幀率 **24 FPS**（0.0417s/幀）。

共用圖集：`tr_all.atlas` → `tr_all.webp`（2048×2036）

| 檔案名 | 動畫名稱 | 幀數 | 持續時間 | 用途 | 混合模式 |
|--------|---------|------|---------|------|---------|
| `tr_drop_smoke.json` | `drop_smoke` | 25×2 | 1.0s | 方塊著陸煙霧 | Normal |
| `tr_result_smoke.json` | `result_smoke` | 15 | 0.67s | 賠率顯示煙霧 | Normal |
| `tr_triple_bonus_smoke.json` | `triple_bonus_smoke` | 54 | 2.33s | 三倍獎勵煙霧 | Normal |
| `tr_tower_rush_frozen.json` | `frozen_web` | 38 | 1.6s | 冰凍效果（桌面） | Normal |
| `tr_tower_rush_frozen.json` | `frozen_web_idle` | 1(靜態) | 持續 | 冰凍靜態（桌面） | Normal |
| `tr_tower_rush_frozen.json` | `frozen_mob` | 38 | 1.6s | 冰凍效果（手機） | Normal |
| `tr_tower_rush_frozen.json` | `frozen_mob_idle` | 1(靜態) | 持續 | 冰凍靜態（手機） | Normal |
| `tr_bonus_sector_glow.json` | `sector_glow` | 25 | 1.33s | 轉盤扇區光效 | **Additive** |
| `tr_bonus_torch_fire_web.json` | `torch_fire_web` | 24 | 1.03s | 神殿火把（循環） | **Screen** |
| `tr_bonus_wheel_stone.json` | `wheel_stone_idle` | - | 0.33s | 轉盤石頭待機 | Normal |
| `tr_bonus_wheel_stone.json` | `wheel_stone_glow` | 57 | 4.67s | 轉盤石頭發光 | **Additive** |

---

## 13. 音效完整清單

所有音效來自單一 sprite 音檔 `sounds.mp3`，透過偏移和持續時間定位：

| 音效鍵名 | 偏移(ms) | 持續(ms) | 觸發時機 | 觸發位置 |
|---------|---------|---------|---------|---------|
| `hang` | 1000 | 1700 | 新方塊開始懸掛搖擺 | 5.js:6186 |
| `floorDrop` | 4000 | 1300 | 一般成功著陸 | 5.js:4840 |
| `floorDropTriple` | 6000 | 3000 | 三倍獎勵著陸 | 5.js:4838 |
| `frozenFloor` | 10000 | 2200 | 冰凍獎勵著陸 | 5.js:4834 |
| `templeFloor` | 14000 | 2300 | 神殿獎勵著陸 | 5.js:4836 |
| `wheelRotate` | 18000 | 4800 | 轉盤開始旋轉 | 5.js:6748 |
| `templeBonusMount` | 24000 | 1500 | 進入神殿獎勵放大 | 5.js:4638 |
| `templeBonusUnmount` | 27000 | 1500 | 退出神殿獎勵 | 5.js:7092 |
| `floorFail` | 30000 | 1700 | 方塊失敗/掉落 | 5.js:4832 |
| `win` | 32000 | 2600 | 小獎兌現 (coeff < 5) | 5.js:8163 |
| `bigWin` | 36000 | 4000 | 大獎兌現 (coeff ≥ 5) | 5.js:8656 |

**背景音樂**：`background.mp3`，設定為 `[0, 10000000, true]`（從 0ms 開始，無限循環）

**音效選擇邏輯**：
```js
sound = isFinished ? "floorFail"
  : bonusType === 0 ? "frozenFloor"
  : bonusType === 1 ? "templeFloor"
  : bonusType === 2 ? "floorDropTriple"
  : "floorDrop"
```

---

## 14. 精靈圖與素材對應

### TexturePacker 圖集 (global.json → global.webp, 1974×1741)

| 精靈名稱 | 尺寸 | 用途 |
|---------|------|------|
| `hook` | 33×72 | 吊鉤 |
| `hook-cable` | 187×43 | 吊鉤纜繩 |
| `tower-1` | 383×323 | 塔方塊變體1 |
| `tower-2` | 299×359 | 塔方塊變體2 |
| `tower-3` | 281×285 | 塔方塊變體3 |
| `tower-4` | 290×345 | 塔方塊變體4 |
| `tower-5` | 285×333 | 塔方塊變體5 |
| `cloud-1` | 1068×258 | 雲朵1 |
| `cloud-2` | 1126×276 | 雲朵2 |
| `sun` | 719×720 | 太陽（持續旋轉） |
| `shine` | 848×848 | 光暈覆蓋（獎勵用） |
| `bonus-temple` | 279×272 | 神殿獎勵方塊 |
| `bonus-triple` | 320×305 | 三倍獎勵方塊 |

### CSS 變數對應的圖片素材

| 變數名 | 圖片檔案 | 用途 |
|--------|---------|------|
| `--appBg` | `desktop/bg.webp` | 應用背景 |
| `--winBg` | `desktop/win.webp` | 贏得獎金背景 |
| `--loseBg` | `desktop/lose.webp` | 失敗背景 |
| `--betPartBorder` | `desktop/betPartBorder.webp` | 下注面板邊框 |
| `--buildBtn` | `desktop/buildBtn.webp` | 建造按鈕 |
| `--buildBtnLines` | `desktop/buildBtnLines.webp` | 建造按鈕動態線條 |
| `--buildBtnBolt` | `global/buildBtnBolt.webp` | 建造按鈕螺栓裝飾 |
| `--cashoutBtn` | `desktop/cashoutBtn.webp` | 兌現按鈕 |
| `--cashoutBtnFrozen` | `desktop/cashoutBtnFrozen.webp` | 冰凍狀態兌現按鈕 |
| `--betInputBackground` | `global/betInputBackground.webp` | 下注輸入框背景 |
| `--quickBtnBackground` | `global/quickBtnBackground.webp` | 快速下注按鈕背景 |
| `--bigWinPopupBG` | `desktop/bigWinPopupBG.webp` | 大獎彈窗背景 |
| `--bigWinBg` | `desktop/bigWin.webp` | 大獎圖片 |
| `--bigWinPopupSprite` | `desktop/sprite.webp` | 大獎精靈動畫圖集 |
| `--resultItemFrozen` | `global/resultItemFrozen.webp` | 冰凍賠率項背景 |

### PixiJS 場景背景精靈

| 名稱 | 用途 |
|------|------|
| `backgroundBack` | 背景後層（1090×3374） |
| `backgroundFront` | 背景前層 |
| `basisTower` | 基座塔（344×211） |
| `airBalloon` | 熱氣球 |
| `bonusTempleBackground` | 神殿獎勵背景 |
| `bonusTempleTextShine` | 神殿文字光暈 |
| `bonusTempleText` | 神殿文字 |
| `bonusTempleWheelFrozen` | 冰凍版轉盤 |
| `bonusTempleWheel` | 一般轉盤 |
| `bonusTempleWheelCenter` | 轉盤中心 |
| `bonusTempleWheelBackShadow` | 轉盤背景陰影 |
| `bonusTempleWheelFrameShadow` | 轉盤框架陰影 |
| `bonusTempleWheelArrow` | 轉盤指針 |
