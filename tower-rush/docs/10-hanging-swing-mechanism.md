# 吊掛建築物定位與晃動機制

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

### 縮放因子

```js
xe = isMobile ? 0.75 : 1  // 全域縮放因子
```

### 搖擺配置（5.js 行 7408-7450）

| 參數 | 桌面值 | 手機值 | 說明 |
|------|--------|--------|------|
| `swayingTower.y` | 50 | 37.5 | 繩索錨點的最終 Y 位置 |
| `swayingTower.time` | **1400ms** | **1200ms** | 每半次搖擺的時間 |
| `swayingTower.yStart` | -200 | -150 | 初始 Y 位置（螢幕上方外） |
| `swayingTower.xStart` | 450 | 動態計算 | 搖擺左邊界 |
| `swayingTower.xEnd` | 630 | 動態計算 | 搖擺右邊界 |
| `tower.width` | 140 | 105 | 碰撞體統一寬度 |
| `tower.height` | 175 | 131.25 | 碰撞體統一高度 |
| `hook.hookY` | -95 | -95 | 掛鉤 Y 位置 |

### 繩索約束系統（Matter.js）

每個懸掛方塊使用 **兩條約束繩**：

```js
constraintA = {
    bodyA: towerBody,
    stiffness: 0.4,                    // 繩索剛度
    pointA: { x: -width/2, y: -height/2 },  // 方塊左上角
    pointB: { x: startX, y: yStart - 35*xe } // 世界錨點
};
constraintB = {
    bodyA: towerBody,
    stiffness: 0.4,
    pointA: { x: +width/2, y: -height/2 },  // 方塊右上角
    pointB: 同上  // 共享同一世界錨點
};
// 手機版額外設定：length = 66
```

兩條繩索從方塊的**左上角**和**右上角**連接到**同一個世界錨點**，形成 V 字形吊掛。

### 下降動畫（入場）

```js
// 從 yStart 下降到 swayingTower.y，1000ms，二次緩動
new Lt({ y: constraintA.pointB.y })
    .to({ y: swayingTower.y }, 1000)
    .easing(Quadric.InOut)
    .onUpdate(function(e, progress) {
        constraintA.pointB.y = e.y;
        constraintB.pointB.y = e.y;
        if (progress > 0.5) setIsReadyThrowFloor(true);  // 50% 時啟用互動
    });
```

### 搖擺動畫（來回擺動）

```js
function swing(isDropComplete) {
    new Lt({ x: anchorX, y: anchorY })
        .to({
            x: directionIsRight ? xEnd : xStart,  // 搖到對面
            y: [anchorY + 16*xe, anchorY]           // 輕微垂直彈跳
        }, time)  // 1200ms(手機) 或 1400ms(桌面)
        .easing(Quadric.InOut)  // 平滑加減速
        .onUpdate(function(e) {
            constraintA.pointB.x = e.x;
            constraintB.pointB.x = e.x;
            // 下降完成後才更新 Y
            if (isDropComplete) {
                constraintA.pointB.y = e.y;
                constraintB.pointB.y = e.y;
            }
        })
        .onComplete(function() {
            directionIsRight = !directionIsRight;  // 反轉方向
            swing(isDropComplete);                  // 遞迴繼續
        });
}
```

**搖擺機制關鍵：**
- 初始方向隨機：`Math.random() < 0.5`
- 錨點在 `xStart` 和 `xEnd` 之間來回移動
- 每半次擺動有 **16×xe 像素**的垂直彈跳（桌面16px，手機12px）
- 緩動函數：**Quadric.InOut**（起步和停止都是平滑的）
- 方塊本身因重力和約束物理，自然跟隨錨點形成鐘擺效果

### 掛鉤精靈同步

掛鉤（hook）精靈的位置每幀與 `constraint.pointB` 同步，旋轉角度與約束角度同步。
