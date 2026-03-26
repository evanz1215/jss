# 失敗畫面、音效、動畫

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

### 失敗時的即時反應

| 順序 | 事件 | 時間 |
|------|------|------|
| 1 | 方塊物理滑落（friction=0, 施加偏移速度） | 即時 |
| 2 | 繩索收縮動畫 | 300ms |
| 3 | 失敗音效 `"floorFail"` | 800ms 後 |
| 4 | 等待 1200ms | |
| 5 | 塔樓崩塌清除 `po()` | |
| 6 | 鏡頭下移回原位 | 2000ms |
| 7 | 結束狀態設定 | |
| 8 | cleanData 重置 | 1500ms 後 |

### 失敗音效

```js
playSound("floorFail")  // sprite音效 [30000ms, 1700ms]
```

### 方塊滑落物理

```js
body.friction = 0;  // 完全無摩擦
// 根據初始速度方向，施加推力讓方塊從塔側滑落
// 方塊在重力作用下掉出畫面
```

### 失敗 UI 顯示

- **失敗無獎金**：`Fa` 組件顯示 "OOPs" 文字
  - 位置：`position: absolute; bottom: 0; z-index: 3; width: 38.25em; height: 8em`
  - 背景：`var(--loseBg)` (lose.webp)
  - 文字：`font: 2.5em RubikBold; color: #fff; transform: rotate(3.2deg)` — 微傾斜

- **條件**：`status === "FINISH" && win === 0 && winCoefficient < 5`
- **顯示位置**：取代下注面板，在畫面底部
- **CSS class**：`.losePopup`，添加到 bet part container

### 塔樓崩塌（`po()` 函數）

```js
function po({ forceFinish, callback }) {
    if (forceFinish) {
        // 過濾非靜態方塊（仍在掉落的）
        // 500ms 後移除所有方塊
        // 呼叫 Xt({ toDown: true }) 鏡頭下移
    } else {
        // 移除方塊（帶圖形銷毀）
        // 呼叫回調
    }
}
```

### 保留方塊數量
- 塔樓高度超過 4 層時，只保留最近 **4 個方塊**可見
- 舊方塊被移除：`t.length > 4 && remove(t.splice(0, t.length - 4))`
