import styled, { keyframes } from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';
import AmountBox from '../Shared/AmountBox';
import { BIG_WIN_THRESHOLD } from '../../types/game';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(1em); }
  to { opacity: 1; transform: translateY(0); }
`;

// ===== Normal Lose =====
const LoseBox = styled.div`
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  width: 38.25em;
  height: 8em;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--loseBg) top center / cover no-repeat;
  animation: ${fadeIn} 0.3s ease-out;
`;

const LoseTitle = styled.div`
  font: 2.5em var(--mainFontBold);
  text-transform: uppercase;
  color: #fff;
  text-shadow: 0 1px 0.125em rgba(0, 0, 0, 0.24);
  transform: rotate(3.2deg);
`;

// ===== Normal Win =====
const WinBox = styled.div`
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  width: 38.25em;
  height: 8em;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25em;
  background: var(--winBg) top center / cover no-repeat;
  border-radius: 0.25em 0.25em 0 0;
  animation: ${fadeIn} 0.3s ease-out;
`;

const WinTitle = styled.div`
  font: 2.5em var(--mainFontBold);
  text-transform: uppercase;
  color: #ffdc5f;
  text-shadow:
    -1px -1px 0 #fff,
    1px -1px 0 #fff,
    -1px 1px 0 #fff,
    1px 1px 0 #fff,
    0 1px 0.5em #833f00;
`;

const WinAmount = styled.div`
  font: 1.375em var(--mainFontMedium);
  color: #fff;
  text-shadow: 0 0 5px rgba(0, 80, 48, 0.65);
`;

// ===== Big Win Popup =====
const bigWinIn = keyframes`
  0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
  60% { transform: translate(-50%, -50%) scale(1.05); }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
`;

const bigWinOut = keyframes`
  from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  to { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
`;

const BigWinBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 14;
  background: rgba(0, 0, 0, 0.7);
`;

const BigWinPopup = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 15;
  border-radius: 1em;
  width: 42em;
  height: 26.375em;
  padding: 12em 3.75em 3.75em;
  border: 1px solid #fbbb3b;
  background:
    var(--bigWinPopupBG) no-repeat center 10.3em / 42em 8em,
    radial-gradient(100% 100% at 50% 0%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);
  animation: ${bigWinIn} 0.76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,
    ${bigWinOut} 0.4s 1.5s forwards;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;
`;

const BigWinImage = styled.div`
  position: absolute;
  top: -7.6875em;
  left: 50%;
  transform: translateX(-50%);
  width: 35.375em;
  height: 15.375em;
  background: var(--bigWinBg) center / contain no-repeat;
`;

const BigWinLabel = styled.div`
  font: 1.5em var(--mainFont);
  color: rgba(var(--white), 0.7);
`;

const BigWinTitle = styled.div`
  font: 2.5em var(--mainFontBold);
  text-transform: uppercase;
  color: #ffdc5f;
`;

const BigWinAmountText = styled.div`
  font: 4em var(--mainFontMedium);
  letter-spacing: 0.64px;
  color: #fff;
`;

export default function WinLoseBanner() {
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);
  const win = useAppSelector((s) => s.game.playerInfo.win);
  const winCoeff = useAppSelector((s) => s.game.playerInfo.winCoefficient);
  const currency = useAppSelector((s) => s.game.playerInfo.currency);

  if (gameStatus !== 'FINISH') return null;

  const isBigWin = winCoeff >= BIG_WIN_THRESHOLD && win > 0;

  if (isBigWin) {
    return (
      <>
        <BigWinBackdrop />
        <BigWinPopup>
          <BigWinImage />
          <BigWinLabel>Congratulations</BigWinLabel>
          <BigWinTitle>You Win</BigWinTitle>
          <BigWinAmountText>
            {win.toLocaleString()} <b style={{ color: 'rgba(255,255,255,0.5)' }}>{currency}</b>
          </BigWinAmountText>
        </BigWinPopup>
      </>
    );
  }

  if (win > 0) {
    return (
      <WinBox>
        <WinTitle>WIN</WinTitle>
        <WinAmount>
          <AmountBox amount={win} currency={currency} />
        </WinAmount>
      </WinBox>
    );
  }

  return (
    <LoseBox>
      <LoseTitle>LOSE</LoseTitle>
    </LoseBox>
  );
}
