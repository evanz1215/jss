# 成功畫面、音效、動畫

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

### 成功時的即時反應

| 順序 | 事件 | 位置 | 時間 |
|------|------|------|------|
| 1 | **螢幕震動** | 整個 scene-container | 150ms |
| 2 | **落地煙霧** (Spine: `drop_smoke`) | 方塊著陸位置 | 1.0s |
| 3 | **賠率煙霧** (Spine: `result_smoke`) | 賠率顯示區 | 0.67s |
| 4 | **賠率數字飛入** | 從方塊位置飛到賠率列 | 500ms |
| 5 | **鏡頭上移** | 整個場景 | 500ms |
| 6 | **新方塊出現** | 螢幕上方 | 上移完成後 |

### 螢幕震動（5.js 行 5476-5488）

```js
// [5, -5, 5, -5, 0] 像素的快速位移
new Lt({ value: 0 })
    .to({ value: [5, -5, 5, -5, 0] }, 150)  // 150ms 5幀關鍵幀
    .easing(Cubic.Out)
    .onUpdate(function(t) {
        container.position = { x: t.value, y: t.value };
    });
```
- 觸發條件：方塊首次碰撞且 `!body.isShaken`
- 影響範圍：整個 `scene-container`

### 落地煙霧動畫

```js
var smoke = new Spine(getResource("dropSmoke").spineData);
smoke.zIndex = 2;
smoke.pivot.y = -towerHeight / 2;
smoke.state.setAnimation(0, "drop_smoke", false);  // 播放一次
towerContainer.addChild(smoke);
```

- Spine 檔案：`tr_drop_smoke.json`
- 動畫名稱：`drop_smoke`
- 持續時間：**1.0 秒**，25 幀 @24fps
- 效果：雙側對稱煙霧（左邊 x=-73, 右邊 x=+73, scaleX=-1 鏡像）
- 位置：方塊頂部（pivot.y = -height/2）

### 賠率煙霧與飛入動畫

**煙霧特效**（Spine）：
```js
// 普通：coefficientSmoke → "result_smoke" 動畫
// 三倍獎勵：coefficientSmokeTriple → "triple_bonus_smoke" 動畫 (timeScale=1.5)
```

**賠率數字**：
```js
// 文字樣式
font: "96px RubikBold"
fill: isWin ? "#F5AD18" (金色) : "#D83333" (紅色)
stroke: "#FFFFFF" (白色描邊)
dropShadow: true

// 動畫序列
1. 縮放進入：scale 0→1，200ms，Cubic.Out
2. 等待 100-300ms
3. 飛向賠率列：scale 0.2, alpha 0，300ms，Cubic.In
```

### 兌現成功（小獎）

- **條件**：`status === "FINISH" && win > 0 && winCoefficient < 5`
- **音效**：`playSound("win")` — sprite音效 [32000ms, 2600ms]
- **畫面**：`Ea` 組件，顯示 "You Win" + 金額
- **位置**：`position: absolute; bottom: 0; z-index: 3; width: 100%; height: 7em`
- **樣式**：`background: var(--winBg)`，金色文字 `#ffdc5f`，RubikBold 字體

### 兌現成功（大獎 Big Win）

- **條件**：`status === "FINISH" && winCoefficient >= 5`
- **音效**：`playSound("bigWin")` — sprite音效 [36000ms, 4000ms]
- **畫面**：`ds` 組件，全螢幕彈窗帶 Backdrop
- **位置**：`zIndex: 5`，覆蓋整個遊戲區域
- **動畫**：
  - 彈入：`scale 0 → 1.1 → 0.94 → 1.02 → 1`，0.76s cubic-bezier
  - 精靈動畫：11幀 × 3列 sprite sheet，1.5s 循環
  - 彈出：`scale 1 → 1.25 → 0`，0.4s，延遲 1.5s 後播放
- **文字**：「恭喜」(Congratulations)、「You Win」、金額數字
