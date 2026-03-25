import styled from 'styled-components';
import { useAppSelector } from '../../hooks/useAppStore';

const Container = styled.div`
  width: 100%;
`;

const TableHeader = styled.div`
  display: flex;
  padding: 0.5em 0.75em;
  border-bottom: 1px solid rgba(var(--white), 0.1);
`;

const HeaderCell = styled.div`
  flex: 1;
  font: 0.75em var(--mainFont);
  color: rgba(var(--white), 0.4);
  text-align: center;

  &:first-child { text-align: left; }
`;

const TableBody = styled.div`
  max-height: 36em;
  overflow-y: auto;
`;

const TableRow = styled.div<{ $isWin: boolean }>`
  display: flex;
  align-items: center;
  padding: 0.4em 0.75em;
  background: ${(p) => (p.$isWin ? 'var(--winRowBg)' : 'var(--tableRowBg)')};
  border-bottom: 1px solid rgba(var(--white), 0.05);

  &:hover { background: rgba(var(--white), 0.08); }
`;

const Cell = styled.div`
  flex: 1;
  font: 0.8em var(--mainFont);
  color: rgba(var(--white), 0.8);
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:first-child { text-align: left; }
`;

const WinCell = styled(Cell)`
  color: #26c77f;
  font-family: var(--mainFontMedium);
`;

export default function PlayerTable() {
  const playerBets = useAppSelector((s) => s.game.playerBets);

  return (
    <Container>
      <TableHeader>
        <HeaderCell>球员 ID</HeaderCell>
        <HeaderCell>賭注 TWD</HeaderCell>
        <HeaderCell>赢取 TWD</HeaderCell>
        <HeaderCell>投注时间</HeaderCell>
      </TableHeader>
      <TableBody>
        {playerBets.map((bet) => (
          <TableRow key={bet.oddsId} $isWin={bet.oddsWin > 0}>
            <Cell>{bet.oddsPlayerName}</Cell>
            <Cell>{bet.oddsBet}</Cell>
            {bet.oddsWin > 0 ? (
              <WinCell>{bet.oddsWin.toLocaleString()}</WinCell>
            ) : (
              <Cell>-</Cell>
            )}
            <Cell>{bet.oddsTime}</Cell>
          </TableRow>
        ))}
      </TableBody>
    </Container>
  );
}
