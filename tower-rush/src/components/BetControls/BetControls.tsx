import styled from 'styled-components';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppStore';
import { setBetAmount } from '../../store/gameSlice';
import { MinusIcon, PlusIcon } from '../Icons/SvgIcons';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 50%;
  gap: 0.5em;
`;

const BetInputWrapper = styled.div`
  display: flex;
  align-items: center;
  background: var(--betInputBackground) center / cover no-repeat, rgba(0,0,0,0.2);
  box-shadow: 0 0 0.25em -1px #fff inset;
  border-radius: 0.5em;
  flex: 1;
`;

const SpinnerBtn = styled.button`
  background: rgba(0,0,0,0.32);
  border-radius: 50%;
  width: 2em;
  height: 2em;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 1em;
    height: 1em;
    fill: hsla(0,0%,100%,0.7);
  }

  &:hover svg { fill: #fff; }
`;

const BetInput = styled.input`
  width: 100%;
  text-align: center;
  font: 1em var(--mainFontMedium);
  color: #fff;
  background: transparent;
  padding: 0.5em 0;
`;

const QuickRow = styled.div`
  display: flex;
  gap: 0.5em;
  flex: 1;
`;

const QuickButton = styled.button`
  background: var(--quickBtnBackground) center / cover no-repeat, rgba(255,255,255,0.08);
  border-radius: 0.5em;
  padding: 0.5em 0.75em;
  transition: transform 0.3s linear;
  flex: 1;

  &:active { transform: var(--mainScale); }

  span {
    font: 1em var(--mainFontMedium);
    color: #fff;
  }
`;

export default function BetControls() {
  const dispatch = useAppDispatch();
  const betAmount = useAppSelector((s) => s.game.playerInfo.bet);
  const balance = useAppSelector((s) => s.game.playerInfo.balance);
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);
  const disabled = gameStatus !== 'START';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val >= 0) dispatch(setBetAmount(val));
  };

  return (
    <Wrapper>
      <BetInputWrapper>
        <SpinnerBtn onClick={() => dispatch(setBetAmount(betAmount - 1))} disabled={disabled}>
          <MinusIcon />
        </SpinnerBtn>
        <BetInput
          type="text"
          data-bet={betAmount}
          data-testid="bp-inp"
          value={betAmount}
          onChange={handleChange}
          disabled={disabled}
        />
        <SpinnerBtn onClick={() => dispatch(setBetAmount(betAmount + 1))} disabled={disabled}>
          <PlusIcon />
        </SpinnerBtn>
      </BetInputWrapper>

      <QuickRow>
        <QuickButton onClick={() => dispatch(setBetAmount(balance))} disabled={disabled}>
          <span>全押</span>
        </QuickButton>
        <QuickButton onClick={() => dispatch(setBetAmount(betAmount * 2))} disabled={disabled}>
          <span>x2</span>
        </QuickButton>
      </QuickRow>
    </Wrapper>
  );
}
