import styled, { keyframes } from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';

const slideIn = keyframes`
  from { transform: translateX(-7em) translateY(-1em); opacity: 0; }
  to { transform: translateX(0) translateY(0); opacity: 1; }
`;

const Container = styled.div`
  position: absolute;
  top: 17.875em;
  right: 0.6875em;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  z-index: 5;
`;

const Label = styled.div`
  height: 2em;
  display: flex;
  align-items: center;

  span {
    font-size: 0.9375em;
    color: hsla(0, 0%, 100%, 0.7);
    text-transform: capitalize;
  }
`;

const ScrollArea = styled.div`
  max-height: 13.125em;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.25em;
  align-items: flex-end;
`;

const ResultItem = styled.div<{ $isFrozen: boolean }>`
  width: 3.5625em;
  height: 1.75em;
  border-radius: 0.375em;
  border: 1px solid ${(p) => (p.$isFrozen ? '#fff' : '#ffd35c')};
  background: ${(p) =>
    p.$isFrozen
      ? 'var(--resultItemFrozen) center / cover no-repeat'
      : 'rgba(251, 176, 59, 0.32)'};
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.64px;
  animation: ${slideIn} 0.3s ease-out;

  span {
    font: 0.75em var(--mainFontBold);
    color: ${(p) => (p.$isFrozen ? '#4fc3f7' : '#ffd35c')};
  }
`;

export default function ResultsColumn() {
  const resultCoefficients = useAppSelector((s) => s.game.resultCoefficients);
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);

  if (resultCoefficients.length === 0 || gameStatus === 'START') return null;

  return (
    <Container>
      <Label>
        <span>x倍率</span>
      </Label>
      <ScrollArea>
        {resultCoefficients.map((coeff, i) => (
          <ResultItem key={i} $isFrozen={coeff.isFrozen}>
            <span>x{coeff.value}</span>
          </ResultItem>
        ))}
      </ScrollArea>
    </Container>
  );
}
