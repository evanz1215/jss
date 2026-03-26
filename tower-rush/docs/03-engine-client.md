# gx-engine-client v24 — 共用引擎元件庫分析

> 拆分自 cdn-full-analysis.md | 產生日期：2026-03-25

---

## 四、gx-engine-client v24 — 共用引擎元件庫

共 37 個 webpack chunks，提供整個遊戲平台的共用 UI 元件。

### 4.1 主題系統 (4 大主題)

| 主題 | 匯出模組 |
|------|---------|
| **Glass** | `CheckHashCode`, `HistoryTicketTable`, `SliderTabs`, `SpinnerButtons`, `Global`, `Mobile/KeyboardMinesCount`, `Mobile/KeyboardPopup` |
| **Ornament** | `CheckHashCode`, `NineSliceAdvanced`, `SliderTabs`, `Global`, `Mobile/GlobalHistory`, `Mobile/Keyboard` |
| **Fishing** | `ProgressLoader`, `Global` |
| **Slot** | `Global/*`, `Desktop/*`, `Mobile/*`, `Landscape/*` |

### 4.2 按鈕元件 (20+)

`AnimationOnOff`, `BonusButton`, `BurgerButton`, `Button`, `CashbackButton`, `ChatBtn`, `CheckBtn`, `InfoBtn`, `JackpotButton`, `LeadBoardHeaderButton`, `LeaderBoardBtn`, `MusicToggle`, `NewSoundOnOff`, `SoundOnOff`, `SoundOnOffSlot`, `SoundToggle`, `SpinnerButtons`, `ToggleButton`, `CopyButton`, `LinkButtonsWrapper`, `ReplayButton`, `ShareButton`

### 4.3 全域共用元件 (40+)

`AboutHashCode`, `AmountBox`, `AutoBetPopup`, `Avatar`, `Backdrop`, `Badge`, `BalanceBox`, `BetBox`, `BonusIcon`, `BonusListBar`, `BonusWinPopup`, `BoxTable`, `Clock`, `DocumentAndMobileVerified`, `Drag`, `Duration`, `ErrorPage`, `FadeIn`, `IdBalanceBlock`, `If`, `IntroCoeffBlock`, `IntroPaginationBlock`, `IsDrag`, `LazyList`, `LoadMedia`, `Loader`, `LogoContainer`, `MainMenu`, `NetPosition`, `NoConnectionPartial`, `NotificationContainer`, `Orientationchange`, `PartnerMessagePopup`, `Ping`, `PromotionNotification`, `Promotions`

### 4.4 桌面版元件

`BonusAside`, `GameHeader`, `GameHeaderRightAligned`, `GameHeaderV2`, `GlobalHistory`, `NotificationDesktop`, `NotificationDesktopSmall`

### 4.5 服務模組

`./api`, `./storage`, `./helpers`, `./hooks`, `./constants`, `./context`, `./services`, `./EngineSharedDataService`, `./sharedStyledComponents`, `./icons`
