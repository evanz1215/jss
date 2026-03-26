# 商業邏輯總結與已發現問題

> 拆分自 cdn-full-analysis.md | 產生日期：2026-03-25

---

## 八、商業邏輯總結

### 8.1 遊戲流程

```
START
  │
  ├── addStake(bet) ──→ MIDDLE (扣除餘額, 建立首層)
  │                       │
  │                       ├── step() [成功, 無獎勵] ──→ MIDDLE (繼續建造)
  │                       ├── step() [成功, FROZEN] ──→ MIDDLE (鎖定兌現)
  │                       ├── step() [成功, TRIPLE] ──→ MIDDLE (特殊動畫)
  │                       ├── step() [成功, TEMPLE] ──→ TEMPLE_BONUS_MIDDLE
  │                       │                               │
  │                       │                               └──→ TEMPLE_BONUS (輪盤)
  │                       │                                       │
  │                       │                                       └──→ MIDDLE (獲得倍率)
  │                       │
  │                       ├── step() [失敗] ──→ FINISH (win=0, 樓層倒塌)
  │                       │
  │                       └── cashout() ──→ FINISH (win = bet * coefficient)
  │
  └── FINISH ──→ (1500ms) ──→ cleanData() ──→ START
```

### 8.2 賠率/風險模型

| 機制 | 值 |
|------|-----|
| 基礎倍率 | 1.2x ~ 22x (15 級遞增) |
| 失敗機率 | `10% + 樓層數 * 3%`，上限 60% |
| 大獎門檻 | 倍率 >= 5x |
| 神殿輪盤 | [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4] 等機率 |

### 8.3 獎勵系統

| 獎勵 | 觸發機率 | 條件 | 效果 |
|------|---------|------|------|
| 冰凍 (FROZEN) | 8% | 樓層 >= 3 | 鎖定兌現按鈕，藍色視覺效果 |
| 神殿 (TEMPLE) | 4% | 樓層 >= 3 | 觸發輪盤小遊戲，額外倍率加成 |
| 三倍 (TRIPLE) | 4% | 樓層 >= 3 | 特殊掉落動畫，三倍加成 |

### 8.4 貨幣系統

| 項目 | 值 |
|------|-----|
| 預設貨幣 | TWD (新台幣) |
| 初始餘額 | 10,000 |
| 預設投注 | 5 |
| 快捷投注 | [5, 10, 20, 50, 100] |
| 可能贏得 | bet * winCoefficient |

### 8.5 物理判定

| 項目 | 規則 |
|------|------|
| 成功條件 | 落地角度 <= ±10° |
| 成功處理 | 設為靜態, 角度歸零, 速度清零 |
| 失敗條件 | 落地角度 > ±10° 或觸碰死亡線 |
| 擺動速度 | Desktop 1400ms / Mobile 1200ms 週期 |
| 繩索掉落 | 1000ms, 二次 InOut 緩動 |

---

## 九、已發現的問題

### 9.1 編譯錯誤

| 位置 | 問題 |
|------|------|
| `connectionService.ts` | 引入 `setCheckHash` — gameSlice 中**未定義**此 action |

### 9.2 邏輯 Bug

| 位置 | 問題 |
|------|------|
| `mockService.ts:190` | `currentCoefficient * odd / currentCoefficient * odd` 因運算子優先序等於 `odd²`（死碼，被第 192 行覆蓋） |

### 9.3 Payload 不匹配

| 位置 | 問題 |
|------|------|
| `connectionService.ts` 的 `AddStake` handler | 使用 `floorData`/`coefficients` 欄位，但 reducer 預期 `floorsInfo`/`isFinished`/`winCoefficient` |
| `connectionService.ts` 的 `Step` handler | 使用 `coefficient` 欄位，但 reducer 預期 `winCoefficient`/`bonusType` |
| `connectionService.ts` 的 `FinishGame` handler | 傳入額外 `status` 欄位（reducer 已硬編碼 'FINISH'） |

### 9.4 未使用的定義

| 項目 | 說明 |
|------|------|
| `additionalBetAmount` | state 中定義但無元件讀取 |
| `isIntroOpen` | state 中定義但無元件讀取 |
| `isTabsPopupOpen` | state 中定義但無元件讀取 |
| `ValidationError` enum | 類型定義但從未引用 |
| `partnerConfig.quickBets` | 定義 [5,10,20,50,100] 但 UI 只有 x2 按鈕 |

### 9.5 版本衝突

| 問題 | 說明 |
|------|------|
| React 版本 | towerrush 宣告 18.2.0，engine/launcher 提供 18.3.1（singleton 取較高版） |
| RTK 版本 | towerrush 宣告 2.6.1，launcher 提供 2.8.2（singleton 取較高版） |

### 9.6 CSS 問題

| 問題 | 說明 |
|------|------|
| `SmoochSansBlack` | @font-face 重複宣告 (完全相同) |
| woff2 格式 | 部分宣告格式標記為 `format("woff")` 而非 `format("woff2")` |
| `font-display` | 57 個 @font-face 中僅 1 個 (JostRegular) 使用 `font-display: swap` |
