# Canvas 畫面控制

> 拆分自 gameplay-mechanics-analysis.md | 來源：cdn.gx-games-54rg78cw-allalt2.click

### 解析度設定

| 平台 | 畫布尺寸 | 渲染解析度 | 背景透明度 |
|------|---------|-----------|-----------|
| 桌面版 | **1080 × 810** 固定 | resolution: 2（Retina 2x） | 透明 (backgroundAlpha: 0) |
| 手機版 | 動態計算 | resolution: 2 | 透明 |

**手機版解析度計算**（5.js 行 7383-7398）：
```js
// aspect ratio = clientWidth / clientHeight
if (width > 500) scale = 500 / width;
else scale *= aspectRatio * (600 / width);
width = clientWidth * scale;
height = clientHeight * scale;
```

### 場景圖（Scene Graph）層級結構

```
app.stage
  └── scene-container (sortableChildren=true)
        └── scene-main-container (pivot=中心, position=中心)
              ├── background-container (zIndex=1)
              │     ├── background-back (1090×3374, 顯示底部區段)
              │     ├── background-front-container
              │     │     ├── background-sun (錨點=中心, scale=0.5, 持續旋轉)
              │     │     ├── shine (scale=0.8, alpha=0.35)
              │     │     └── background-front (錨點=(0,1))
              │     └── basis-tower (344×211, 基座塔方塊)
              ├── clouds-container (zIndex=1)
              │     └── cloud sprites ×3（持續水平漂移）
              └── tower-composition-container (zIndex=1)
                    ├── tower-constraint-hook (錨點=(0.55, 0.99))
                    ├── tower-constraint-cable (寬度=140, zIndex=2)
                    ├── towers-container (zIndex=1, sortableChildren)
                    │     └── [動態方塊精靈]
                    └── crane-cable (Graphics繪線, zIndex=10)
```

### 觸控設定
```js
renderer.view.style.touchAction = "auto";
renderer.events.autoPreventDefault = false;
```

### 太陽旋轉
- 無限旋轉：每 **15,000ms** 旋轉 360 度
- `new Lt({ angle: 0 }).to({ angle: 360 }, 15000).repeat(Infinity)`

### 雲朵漂移

| 雲朵 | X起始 | Y位置 | 縮放 | 速度(px/frame) |
|------|-------|-------|------|---------------|
| cloud-1 | 100 | -50 | 0.4 | 0.15 |
| cloud-2 | 600 | 20 | 0.35 | -0.1 |
| cloud-1 | 900 | -30 | 0.3 | 0.12 |

- 環繞邊界：x > 螢幕寬+300 時傳送到 -300；x < -400 時傳送到 螢幕寬+300
- 透明度：alpha = 0.6
