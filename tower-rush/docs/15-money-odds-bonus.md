# 金錢賠率與獎勵系統

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

---

## 9. 金錢與賠率系統

### 貨幣

- 預設貨幣：**TWD（新台幣）**
- 精度：小數點後 2 位
- 預設押注：5
- 押注範圍：[1, 10,000]
- 最大獎金：500,000

### 快速下注選項

```
[5, 10, 20, 50, 100]
```

### 基礎賠率表

依層數遞增的賠率（BASE_COEFFICIENTS，共 15 級）：

| 層數 | 基礎賠率 | 變異範圍(±15%) |
|------|---------|---------------|
| 0 | 1.2x | 1.02 ~ 1.38 |
| 1 | 1.4x | 1.19 ~ 1.61 |
| 2 | 1.6x | 1.36 ~ 1.84 |
| 3 | 1.9x | 1.62 ~ 2.19 |
| 4 | 2.2x | 1.87 ~ 2.53 |
| 5 | 2.7x | 2.30 ~ 3.11 |
| 6 | 3.2x | 2.72 ~ 3.68 |
| 7 | 4.0x | 3.40 ~ 4.60 |
| 8 | 5.0x | 4.25 ~ 5.75 |
| 9 | 6.5x | 5.53 ~ 7.48 |
| 10 | 8.0x | 6.80 ~ 9.20 |
| 11 | 10.0x | 8.50 ~ 11.50 |
| 12 | 13.0x | 11.05 ~ 14.95 |
| 13 | 17.0x | 14.45 ~ 19.55 |
| 14+ | 22.0x | 18.70 ~ 25.30 |

### 賠率計算公式

```js
function generateFloorCoefficient(floorIndex) {
    base = BASE_COEFFICIENTS[Math.min(floorIndex, 14)];
    variance = base * 0.15;
    return +(base + random(-variance, variance)).toFixed(2);
}
```

### 獎金計算

- **可能獎金**：`possibleWin = +(bet * winCoefficient).toFixed(2)`
- **兌現獎金**：`win = +(currentBet * currentCoefficient).toFixed(2)`
- **大獎門檻**：`winCoefficient >= 5` 觸發 Big Win 彈窗

### 下注流程

```
1. 玩家設定金額 → 檢查 [minBet, maxBet] 範圍 → 檢查餘額是否足夠
2. 發送 AddStake { bet, betType, bonusId } 到伺服器
3. 伺服器扣除餘額，回傳第一層結果
4. 每次 Step：伺服器計算是否失敗，生成賠率
5. Cashout：伺服器計算最終獎金，加回餘額
```

### 下注類型

| betType | 觸發條件 |
|---------|---------|
| 1 | 一般下注 |
| 3 | FreeBet（免費投注） |
| 4 | FreeAmount（免費金額） |

---

## 10. 獎勵系統（Frozen/Temple/Triple）

### 獎勵觸發機率

- **觸發條件**：樓層 ≥ 2 且該層未失敗
- **機率分布**：

| 獎勵類型 | 機率 | bonusType 值 |
|---------|------|-------------|
| 冰凍 (Frozen) | **8%** | 0 |
| 神殿 (Temple) | **4%** | 1 |
| 三倍 (Triple) | **4%** | 2 |
| 無獎勵 | 84% | null |

```js
function generateBonusType(floorIndex) {
    if (floorIndex < 2) return null;  // 前兩層不可能有獎勵
    r = Math.random();
    if (r < 0.08) return 0;   // Frozen
    if (r < 0.12) return 1;   // Temple
    if (r < 0.16) return 2;   // Triple
    return null;
}
```

### 冰凍獎勵 (Frozen, bonusType=0)

**觸發效果：**
1. 方塊使用 `frozenTower` Spine 動畫，播放 `"frozen_web"` 動畫（1.6秒，38幀）
2. 之後切換至 `"frozen_web_idle"` 靜態展示
3. **所有已累積的賠率被「冰凍」鎖定**：`isFrozen = true`
4. `possibleWin` 更新為 `comingPossibleWin`（伺服器計算的新可能獎金）
5. Cashout 按鈕顯示冰凍樣式（`.frozen` CSS class，使用 `cashoutBtnFrozen.webp`）
6. 賠率條目顯示藍色高亮（`#6788ff`，背景 `resultItemFrozen.webp`）

**音效**：`"frozenFloor"` [10000ms, 2200ms]

**方塊尺寸**：153×172 × xe

### 神殿獎勵 (Temple, bonusType=1)

**觸發效果：**

| 時間軸 | 事件 |
|--------|------|
| 0ms | 方塊著陸，替換為神殿圖形 |
| 0ms | 播放 `"templeBonusMount"` 音效 |
| 0ms | 場景縮放：scale 1→120，1250ms，Cubic.In |
| 0ms | 鏡頭對準：pivot 移到神殿方塊，1000ms，Cubic.Out |
| 500ms | 狀態 → `TEMPLE_BONUS_MIDDLE` |
| 1000ms | 狀態 → `TEMPLE_BONUS` |
| | 神殿場景淡入：alpha 0→1，1500ms |
| +500ms | 觸發轉盤旋轉 |

**轉盤配置：**
```
bonusWheelCoefficients: [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4]
// 10個扇區：
// 1.5x × 2 = 20%
// 2x   × 2 = 20%
// 3x   × 2 = 20%
// 4x   × 1 = 10%
// 5x   × 2 = 20%
// 7x   × 1 = 10%
```

**轉盤旋轉物理：**
```js
rotateTo = 9 * 2*PI - sectorAngle * winIndex  // 轉 9 圈 + 定位到結果
// 持續時間：4000ms，Quadratic.InOut 緩動
// 過衝：多轉 PI/20，再回彈 1000ms (Quadratic.Out)
// 扇區定位使用三角函數：半徑 356px
```

**轉盤音效**：`"wheelRotate"` [18000ms, 4800ms]

**退出序列：**
1. 場景淡出：alpha 1→0，500ms
2. 播放 `"templeBonusUnmount"` 音效
3. 場景縮放回 1：1500ms，Cubic.Out
4. 鏡頭回到中心：1500ms，Quart.In
5. 狀態回到 MIDDLE

**神殿附加元素：**
- 兩支火把（Spine: `"torch_fire_web"`）放置在鏡像位置，Screen 混合模式
- 神殿文字光暈旋轉：4000ms/圈，無限循環
- 扇區光效（Spine: `"sector_glow"`）：1.33秒，Additive 混合
- 石頭高亮（Spine: `"wheel_stone_idle"` / `"wheel_stone_glow"`）

**方塊尺寸**：140×138 × xe

### 三倍獎勵 (Triple, bonusType=2)

**觸發效果：**
1. 一次放置 **3 個方塊**（而非 1 個）
2. 每個方塊間隔 **500ms** 放置
3. 使用 `bonusTriple` 圖形，body.outcome 設為 `"bonus-triple"`
4. Spine 動畫：`"triple_bonus_smoke"` (2.33秒，54幀)，timeScale=1.5（加速50%）
5. 第 3 個方塊（index=2）放置後，觸發世界上移

**三倍獎勵文字動畫**（`ao` 函數）：
```js
// 1. 發光精靈：blendMode=ADD, alpha=0.4, scale=0.4
//    持續旋轉 360度/4000ms，無限循環
// 2. 文字（"TRIPLE"）：scale 0→xe，1000ms，Cubic.Out
```

**音效**：`"floorDropTriple"` [6000ms, 3000ms]

**方塊尺寸**：160×153 × xe
