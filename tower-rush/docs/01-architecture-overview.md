# CDN 架構概述與目錄結構

> 拆分自 cdn-full-analysis.md | 產生日期：2026-03-25

---

## 一、目錄結構總覽

**總檔案數：118 個**，分為 3 大模組 + 靜態資源

```
cdn.gx-games-54rg78cw-allalt2.click/
├── fg-cdn/prd/root/                        ← 靜態資源 (字型、圖片、音效、Spine 動畫)
├── fg-client/prd/fg-towerrush-client/v98/  ← Tower Rush 遊戲客戶端 (15 JS)
└── gx-common-client/prd/
    ├── gx-engine-client/v24/               ← 共用引擎 UI 元件庫 (37 JS)
    └── gx-launcher-client/v49/             ← 啟動器/協調層 (22 JS)
```

---

## 二、架構概述 — Webpack Module Federation 微前端

```
Tower Rush Client (towerrush, v98)
    ├── consumes → launcher (window.launcher, v49)
    │                 └── consumes → engine (window.engine, v24)
    └── consumes → engine (window.engine, v24)
```

| 模組 | 角色 | Scope 名 | 全域變數 |
|------|------|----------|----------|
| `fg-towerrush-client` | 遊戲邏輯本體 | `towerrush` | — |
| `gx-engine-client` | 共用 UI 元件庫 (按鈕、表格、選單、主題) | `engine` | `window.engine` |
| `gx-launcher-client` | 遊戲協調層 (狀態管理、服務、資料獲取) | `launcher` | `window.launcher` |

### 共用依賴及版本

| 套件 | towerrush 宣告 | engine/launcher 提供 | Singleton |
|------|---------------|---------------------|-----------|
| react | 18.2.0 | 18.3.1 | Yes |
| react-dom | 18.2.0 | 18.3.1 | Yes |
| react-redux | 8.1.3 | 8.1.3 | Flexible |
| @reduxjs/toolkit | 2.6.1 | 2.8.2 | Yes |
| styled-components | 5.3.11 | 5.3.11 | Yes |
| pixi.js | 7.4.0 | — | Flexible |
| pixi-spine | 4.0.4 | — | Flexible |
| matter-js | 0.18.0 | — | Flexible |
| @sentry/react | 8.55.0 | — | Flexible |
| prop-types | 15.8.1 | — | Flexible |
