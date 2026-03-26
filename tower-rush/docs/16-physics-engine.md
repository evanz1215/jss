# 物理引擎配置

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

### Matter.js 設定

| 參數 | 值 | 說明 |
|------|---|------|
| **gravity.y** | 5 | 重力加速度（預設為 1） |
| **gravity.scale** | 0.001 | 重力縮放 |
| Runner.tick | 手動每幀 | `Runner.tick(runner, engine, 1)` |

### 方塊物理屬性

| 屬性 | 值 | 說明 |
|------|---|------|
| friction | 1 | 高摩擦力 |
| restitution | 0 | 零回彈（完全非彈性碰撞） |
| frictionAir | 0.05 | 空氣阻力 |

### 靜態物體

| 物體 | 位置 Y | 寬度 | 高度 | 特殊屬性 |
|------|--------|------|------|---------|
| Ground | height - 120 (桌面) / -105 (手機) | 1.5× 螢幕寬 | 15 | friction=1, restitution=0 |
| DeadLine | height - 250 (桌面) / -200 (手機) | 螢幕寬 | 15 | **isSensor=true**（無物理碰撞） |
| BasisTower | ground.y - towerH/2 - 15/2 | 140×xe | 175×xe | slop=2 |

### 約束參數

| 參數 | 值 |
|------|---|
| stiffness | 0.4 |
| 手機 length | 66 |
| 連接點 A | 方塊左上角 (-width/2, -height/2) |
| 連接點 B | 方塊右上角 (+width/2, -height/2) |
| 世界錨點 | (startX, yStart - 35×xe) |

### 方塊類型尺寸

| 類型 | 寬度 | 高度 | 碰撞形狀 |
|------|------|------|---------|
| tower1 | 191×xe | 162×xe | **六邊形**（fromVertices，6 頂點） |
| tower2 | 150×xe | 180×xe | 矩形 |
| tower3 | 141×xe | 143×xe | 矩形 |
| tower4 | 145×xe | 173×xe | 矩形 |
| tower5 | 143×xe | 167×xe | 矩形 |
| frozen | 153×xe | 172×xe | 矩形 |
| temple | 140×xe | 138×xe | 矩形 |
| triple | 160×xe | 153×xe | 矩形 |
