# fg-towerrush-client — 第三方函式庫分析

> 拆分自 19-towerrush-js-files.md | 產生日期：2026-03-25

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
