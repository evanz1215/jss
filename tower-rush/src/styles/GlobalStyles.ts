import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  @font-face { font-family: 'RubikRegular'; src: url('/fonts/RubikRegular/RubikRegular.woff') format('woff'); }
  @font-face { font-family: 'RubikMedium'; src: url('/fonts/RubikMedium/RubikMedium.woff') format('woff'); }
  @font-face { font-family: 'RubikBold'; src: url('/fonts/RubikBold/RubikBold.woff') format('woff'); }
  @font-face { font-family: 'RubikBlack'; src: url('/fonts/RubikBlack/RubikBlack.woff') format('woff'); }
  @font-face { font-family: 'RubikLight'; src: url('/fonts/RubikLight/RubikLight.woff') format('woff'); }

  :root {
    --mainTransition: transform 0.3s linear;
    --mainScale: scale(0.95);
    --white: 255, 255, 255;
    --black: 0, 0, 0;
    --activeItemBgColor: linear-gradient(90deg, rgba(255,187,1,0.32) 0.06%, rgba(255,187,1,0) 99.95%);
    --activeItemBorderColor: #ffbb01;
    --activeIconColor: #ffdb78;
    --asideIconColor: rgba(194,142,0,0.7);
    --asideIconBorderColor: #ffdb78;
    --gameAsideBg: linear-gradient(180deg, #171717 0%, #1f1f1f 100%);
    --mainMenuBg: #292007;
    --mainMenuPopoverTitleColor: #ffdb78;
    --mainMenuPopoverIconColor: #ffdb78;
    --menuFooterTopBorderColor: #605a47;
    --mainMenuPopoverBeforeBg: linear-gradient(0deg, #211a06 36.76%, rgba(33,26,6,0) 100%);
    --rulesPopupBg: linear-gradient(180deg, #171717 0%, #171717 100%);
    --mainBackground: linear-gradient(167.28deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%);
    --mainPopupBg: linear-gradient(#171717 0%, #1f1f1f 100%);
    --gameControlsBg: rgba(26,24,18,0.32);
    --primaryButtonLayer1: linear-gradient(180deg, #ffac2c 0%, #8e6423 100%);
    --secondaryButtonLayer1: #ffc160;
    --bonusPopupButtonLayer1: linear-gradient(180deg, #da9432 0%, #ffb422 63.89%);
    --bonusPopupButtonLayer2: linear-gradient(92.65deg, #fcab2a 2.21%, #b97f3b 97.79%);
    --historyContainerBg: linear-gradient(180deg, #141310 0%, #221a05 100%);
    --tabsPopupBg: linear-gradient(180deg, #0f0c04 0%, #141310 0.01%, #221a04 100%);
    --betPartBg: radial-gradient(100% 100% at 50% 0%, #4d4d4d 0%, #292929 100%);
    --mainLayoutBorderColor: rgba(255,255,255,0.1) rgba(255,255,255,0.2) rgba(255,255,255,0.34);
    --tableRowBg: rgba(255,255,255,0.06);
    --tableRowBorderColor: rgba(255,255,255,0.1);
    --winRowBg: rgba(5,140,15,0.32);
    --winRowBorderColor: rgba(38,199,127,0) rgba(38,199,127,0.5) #26c77f;
    --bonusSwitcherDivider: rgba(144,144,144,0.15);
    --mainRadius: 0.5em;
    --mainRadiusMd: 0.375em;
    --mainRadiusSm: 0.25em;
    --mainRadiusBig: 0.75em;
    --mainFont: 'RubikRegular', 'IranSans', 'MardotoRegular', sans-serif;
    --mainFontLight: 'RubikLight', sans-serif;
    --mainFontMedium: 'RubikMedium', sans-serif;
    --mainFontBold: 'RubikBold', sans-serif;
    --mainFontNumber: 'RubikBold', sans-serif;
    --keyboardBg: #171717;

    /* Image vars set per-game */
    --appBg: url('/images/towerrush/desktop/bg.webp');
    --resultItemFrozen: url('/images/towerrush/global/resultItemFrozen.webp');
    --bigWinPopupBG: url('/images/towerrush/desktop/bigWinPopupBG.webp');
    --bigWinBg: url('/images/towerrush/desktop/bigWin.webp');
    --bigWinPopupSprite: url('/images/towerrush/desktop/sprite.webp');
    --winBg: url('/images/towerrush/desktop/win.webp');
    --loseBg: url('/images/towerrush/desktop/lose.webp');
    --betPartBorder: url('/images/towerrush/desktop/betPartBorder.webp');
    --cashoutBtn: url('/images/towerrush/desktop/cashoutBtn.webp');
    --cashoutBtnFrozen: url('/images/towerrush/desktop/cashoutBtnFrozen.webp');
    --buildBtn: url('/images/towerrush/desktop/buildBtn.webp');
    --buildBtnBolt: url('/images/towerrush/global/buildBtnBolt.webp');
    --betInputBackground: url('/images/towerrush/global/betInputBackground.webp');
    --quickBtnBackground: url('/images/towerrush/global/quickBtnBackground.webp');
    --buildBtnLines: url('/images/towerrush/desktop/buildBtnLines.webp');
    --boardItem: url('/images/towerrush/desktop/intro/boardItem.webp');
    --boardItemArrow: url('/images/towerrush/desktop/intro/boardItemArrow.webp');
    --resultRow: url('/images/towerrush/desktop/intro/resultRow.webp');
    --resultRowArrow: url('/images/towerrush/desktop/intro/resultRowArrow.webp');
  }

  @keyframes buildBtnLines {
    from { background-position-x: 0; }
    to { background-position-x: 26.75em; }
  }

  @keyframes progressAnimation {
    from { transform: translateX(-85%); }
    to { transform: translateX(-10%); }
  }

  @keyframes progressAnimationEnd {
    from { transform: translateX(-10%); }
    to { transform: translateX(0); }
  }

  @keyframes bigWinBounceIn {
    0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
    60% { transform: translate(-50%, -50%) scale(1.05); }
    100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  }

  @keyframes bigWinScaleOut {
    from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    to { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
  }

  @keyframes resultSlideIn {
    from { transform: translateX(2em); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }

  body {
    font-family: var(--mainFont);
    background-color: #000;
    color: #fff;
    overflow: hidden;
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    background: transparent;
    color: inherit;
    font-family: inherit;
  }

  input {
    border: none;
    outline: none;
    background: transparent;
    color: #fff;
    font-family: inherit;
  }

  ::-webkit-scrollbar { width: 0.125em; }
  ::-webkit-scrollbar-track { background: hsla(0,0%,100%,0.1); }
  ::-webkit-scrollbar-thumb { background: hsla(0,0%,100%,0.05); border-radius: 0.25em; }
`;

export default GlobalStyles;
