# 落下與判定機制

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

### 斷繩釋放（5.js 行 6013-6030）

當玩家點擊建造/伺服器回傳層數資料時：

```js
// 1. 斷開約束
constraintA.bodyA = null;
constraintB.bodyA = null;

// 2. 停止所有搖擺動畫
recursiveMoveTween.destroy();
towerDropTween.destroy();

// 3. 繩索錨點上收動畫（500ms）
new Lt({ y: constraintA.pointB.y })
    .to({ y: constraintA.pointB.y - 100 }, 500)
    .easing(Quadric.InOut)
    .onComplete(function() {
        // 移除約束
        Matter.Composite.remove(world, [constraintA, constraintB]);
    });

// 4. 繩索圖形高度動畫（300ms 縮為 0）
new Lt({ height: cableGraphic.height })
    .to({ height: 0 }, 300)
    .easing(Cubic.InOut);
```

### 結果判定（伺服器 vs 客戶端）

**重要：結果由伺服器預先決定，非客戶端物理判定。**

```js
// 伺服器回傳資料中
body.outcome = isFinished ? "failure" : "success";
```

客戶端根據 `outcome` 值執行不同的物理模擬：

### 成功路徑（outcome === "success"）

**角度自動校正**（每物理幀）：
```js
// 10% 的角度校正，朝向 0 度
Body.setAngle(body, angle + 0.1 * Math.abs(angle) * (angle > 0 ? -1 : 1));
```

**水平位置推力**（朝塔中心）：
```js
offset = centerX - position.x;
velocity = Math.abs(0.1 * offset) > 2.5
    ? 3 * (offset > 0 ? 1 : -1) * mobileRatio  // 封頂速度 3
    : 0.1 * offset;                                // 偏移的 10%
Body.setVelocity(body, { x: velocity, y: body.velocity.y });
```

**碰撞鎖定**（角度在 ±10度 內時）：
```js
angleDeg = (180 / Math.PI * body.angle) % 360;
if (angleDeg > -10 && angleDeg < 10) {
    // 吸附定位
    Body.setPosition(body, { x: body.position.x, y: prevBody.position.y - (prevH + bodyH)/2 });
    Body.setAngle(body, 0);
    body.isStatic = true;  // 變為靜態不可動
    body.outcome = undefined;
}
```

### 失敗路徑（outcome === "failure"）

```js
body.friction = 0;  // 無摩擦，自由滑動

// 追蹤初始速度方向
if (velocity.x > 0) direction = "right";
else direction = "left";

// 如果已偏離塔中心超過半個方塊寬度
if (gap > towerWidth/2) {
    velocity.x = 2 / (gap / halfWidth) * directionSign;  // 繼續推離
} else {
    velocity.x = offset/100 + 4 * directionSign;  // 加速推離
}
```

### DeadLine 感應（5.js 行 5575-5583）

```js
// 如果方塊觸碰到 deadLine 感應器
if (otherBody.label === "deadLine" && body.odd && body.outcome) {
    dispatch(setFloorDataAfterCollision({ odd }));
    body.crashed = true;
}
```
