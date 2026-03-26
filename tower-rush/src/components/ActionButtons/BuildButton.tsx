import styled, { keyframes } from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';
import { useGameActions } from '../../hooks/useGameActions';

const scrollLines = keyframes`
  from { background-position-x: 0; }
  to { background-position-x: 26.75em; }
`;

const ButtonWrapper = styled.div`
  flex: 0 0 10em;
  display: flex;
`;

const Button = styled.button<{ $disabled: boolean }>`
  position: relative;
  width: 100%;
  height: 100%;
  background:
    var(--buildBtn) center left / cover no-repeat,
    radial-gradient(100% 100% at 49.73% 0%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);
  border-radius: 0.5em;
  text-transform: uppercase;
  background-blend-mode: luminosity, normal;
  overflow: hidden;
  opacity: ${(p) => (p.$disabled ? 0.5 : 1)};
  transition: transform 0.1s;

  &:active:not(:disabled) { transform: var(--mainScale); }

  &::before, &::after {
    content: '';
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 0.6em;
    height: 0.6em;
    border-radius: 50%;
    background: var(--buildBtnBolt) center / contain no-repeat;
    filter: drop-shadow(0px 0.5px 0px #da8827);
  }

  &::before { left: 0.5em; }
  &::after { right: 0.5em; }
`;

const AnimatedLines = styled.div`
  position: absolute;
  inset: 0;
  background: var(--buildBtnLines) repeat-x 0 0 / 26.75em 5.75em;
  animation: ${scrollLines} 15s linear infinite;
  pointer-events: none;
`;

const Label = styled.span`
  position: relative;
  z-index: 1;
  font: 1.5em var(--mainFontBold);
  letter-spacing: 0.04em;
  text-shadow: 0 0.125em 0.25em #814f15;
  color: #fff;
`;

export default function BuildButton() {
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);
  const isReady = useAppSelector((s) => s.game.isReadyThrowFloor);
  const balance = useAppSelector((s) => s.game.playerInfo.balance);
  const bet = useAppSelector((s) => s.game.playerInfo.bet);
  const { handleAddStake, handleStep } = useGameActions();

  const isStart = gameStatus === 'START';
  const isPlaying = gameStatus === 'MIDDLE';
  const canAct = isStart ? bet <= balance : isPlaying && isReady;

  const handleClick = () => {
    if (!canAct) return;
    if (isStart) handleAddStake();
    else handleStep();
  };

  return (
    <ButtonWrapper>
      <Button onClick={handleClick} disabled={!canAct} $disabled={!canAct} data-testid="b-btn">
        <AnimatedLines />
        <Label>{isStart ? '開始' : '建造'}</Label>
      </Button>
    </ButtonWrapper>
  );
}
