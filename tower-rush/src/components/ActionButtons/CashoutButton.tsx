import styled from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';
import { useGameActions } from '../../hooks/useGameActions';
import AmountBox from '../Shared/AmountBox';

const Button = styled.button<{ $frozen: boolean; $active: boolean }>`
  background: ${(p) =>
    p.$frozen
      ? 'linear-gradient(to bottom, #6a8aaa, #3a5a7a), radial-gradient(#5588aa, #336688, #1a4466)'
      : 'linear-gradient(to bottom, #b9ddff, #3481c9), radial-gradient(#68b6ff, #2476c2, #215e98)'};
  border-radius: 0.5em;
  height: 100%;
  flex: 0 0 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  transition: opacity 0.2s;
  opacity: ${(p) => (p.$active && !p.$frozen ? 1 : 0.5)};

  &:active:not(:disabled) { transform: var(--mainScale); }
`;

const Inner = styled.div`
  background: var(--cashoutBtn) center / cover no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0.5em;
`;

const FrozenInner = styled(Inner)`
  background: var(--cashoutBtnFrozen) center / cover no-repeat;
`;

const Label = styled.span`
  text-transform: uppercase;
  font: 1.5em var(--mainFontBold);
  text-shadow: 0 0.125em 0.25em #23598a;
  color: #fff;
`;

export default function CashoutButton() {
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);
  const possibleWin = useAppSelector((s) => s.game.playerInfo.possibleWin);
  const currency = useAppSelector((s) => s.game.playerInfo.currency);
  const isFrozen = useAppSelector((s) => s.game.isCashoutFrozen);
  const { handleCashout } = useGameActions();

  const isActive = gameStatus === 'MIDDLE';

  const InnerComponent = isFrozen ? FrozenInner : Inner;

  return (
    <Button
      onClick={handleCashout}
      disabled={!isActive || isFrozen}
      $frozen={isFrozen}
      $active={isActive}
    >
      <InnerComponent>
        <Label>兌現</Label>
        <AmountBox amount={isActive ? possibleWin : 0} currency={currency} />
      </InnerComponent>
    </Button>
  );
}
