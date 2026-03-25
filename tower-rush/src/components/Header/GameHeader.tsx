import styled from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';
import AmountBox from '../Shared/AmountBox';
import { MenuIcon, PingHighIcon } from '../Icons/SvgIcons';
import Clock from './Clock';

const HeaderContainer = styled.div`
  background: url('/images/towerrush/desktop/headerBg.webp') center center / 100% 100% no-repeat rgb(58, 58, 58);
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5em 0.75em;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1em;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75em;
`;

const WinInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25em;

  p {
    font: 0.875em var(--mainFont);
    color: rgba(var(--white), 0.7);
    margin: 0;
  }
`;

const BalanceBox = styled.div`
  white-space: nowrap;
  display: flex;
`;

const IconButton = styled.button`
  width: 1.5em;
  height: 1.5em;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ClockText = styled.div`
  font: 0.75em var(--mainFont);
  color: rgba(var(--white), 0.7);
`;

const PingBox = styled.div`
  width: 1.25em;
  height: 1.25em;
`;

export default function GameHeader() {
  const winAmount = useAppSelector((s) => s.game.playerInfo.win);
  const balance = useAppSelector((s) => s.game.playerInfo.balance);
  const currency = useAppSelector((s) => s.game.playerInfo.currency);

  return (
    <HeaderContainer>
      <HeaderRow>
        <LeftSection>
          <WinInfo>
            <p>赢 <span style={{ opacity: 0.5 }}>:</span></p>
            <p>{winAmount.toLocaleString()}</p>
          </WinInfo>
          <BalanceBox>
            <AmountBox amount={balance} currency={currency} testId="balance-box" />
          </BalanceBox>
        </LeftSection>
        <RightSection>
          <IconButton data-gtm="Game Menu">
            <MenuIcon />
          </IconButton>
        </RightSection>
      </HeaderRow>
      <HeaderRow>
        <div />
        <RightSection>
          <ClockText><Clock /></ClockText>
          <PingBox><PingHighIcon /></PingBox>
        </RightSection>
      </HeaderRow>
    </HeaderContainer>
  );
}
