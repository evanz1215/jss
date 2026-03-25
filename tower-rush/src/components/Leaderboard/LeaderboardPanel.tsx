import { useState } from 'react';
import styled from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';

const Container = styled.div`
  padding: 0.5em;
`;

const SubTabs = styled.div`
  display: flex;
  gap: 0.25em;
  margin-bottom: 0.5em;
`;

const SubTab = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 0.4em;
  font: 0.75em var(--mainFont);
  border-radius: var(--mainRadiusSm);
  background: ${(p) => (p.$active ? 'rgba(255,255,255,0.12)' : 'transparent')};
  color: ${(p) => (p.$active ? '#fff' : 'rgba(var(--white), 0.4)')};
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2em;
`;

const Entry = styled.div<{ $isWin?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.4em 0.5em;
  background: ${(p) => (p.$isWin ? 'var(--winRowBg)' : 'var(--tableRowBg)')};
  border-radius: var(--mainRadiusSm);
  font-size: 0.8em;
`;

const Name = styled.span`
  color: rgba(var(--white), 0.8);
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Amount = styled.span<{ $positive?: boolean }>`
  color: ${(p) => (p.$positive ? '#26c77f' : 'rgba(var(--white), 0.6)')};
  font-family: var(--mainFontMedium);
  margin-left: 0.5em;
`;

const Coeff = styled.span`
  color: #ffd35c;
  font-family: var(--mainFontBold);
  margin-left: 0.5em;
  min-width: 3em;
  text-align: right;
`;

const Empty = styled.div`
  text-align: center;
  padding: 2em;
  color: rgba(var(--white), 0.3);
  font-size: 0.8em;
`;

interface Props {
  tabType: 'history' | 'top';
}

export default function LeaderboardPanel({ tabType }: Props) {
  const [subTab, setSubTab] = useState<'current' | 'daily' | 'monthly'>('current');
  const leadersCurrent = useAppSelector((s) => s.game.leadersCurrent);
  const leadersDaily = useAppSelector((s) => s.game.leadersDaily);
  const leadersMonthly = useAppSelector((s) => s.game.leadersMonthly);
  const history = useAppSelector((s) => s.game.history);

  if (tabType === 'history') {
    return (
      <Container>
        <List>
          {history.length === 0 ? (
            <Empty>暫無歷史記錄</Empty>
          ) : (
            history.map((t) => (
              <Entry key={t.id} $isWin={t.win > 0}>
                <Name>x{t.coefficient.toFixed(2)}</Name>
                <Amount $positive={t.win > 0}>
                  {t.win > 0 ? `+${t.win.toLocaleString()}` : '0'} {t.currency}
                </Amount>
              </Entry>
            ))
          )}
        </List>
      </Container>
    );
  }

  const leaders = subTab === 'current' ? leadersCurrent : subTab === 'daily' ? leadersDaily : leadersMonthly;

  return (
    <Container>
      <SubTabs>
        <SubTab $active={subTab === 'current'} onClick={() => setSubTab('current')}>即時</SubTab>
        <SubTab $active={subTab === 'daily'} onClick={() => setSubTab('daily')}>今日</SubTab>
        <SubTab $active={subTab === 'monthly'} onClick={() => setSubTab('monthly')}>本月</SubTab>
      </SubTabs>
      <List>
        {leaders.length === 0 ? (
          <Empty>暫無資料</Empty>
        ) : (
          leaders.map((entry, i) => (
            <Entry key={`${entry.playerId}-${i}`}>
              <Name>{entry.playerName}</Name>
              <Amount $positive>{entry.amount.toLocaleString()} {entry.currency}</Amount>
              <Coeff>x{entry.coefficient.toFixed(2)}</Coeff>
            </Entry>
          ))
        )}
      </List>
    </Container>
  );
}
