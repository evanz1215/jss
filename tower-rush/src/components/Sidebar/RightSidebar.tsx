import { useState } from 'react';
import styled from 'styled-components';
import GameHeader from '../Header/GameHeader';
import SliderTabs from './SliderTabs';
import PlayerTable from './PlayerTable';
import LeaderboardPanel from '../Leaderboard/LeaderboardPanel';

const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

const PanelContent = styled.div`
  flex: 1;
  background: var(--gameAsideBg);
  overflow-y: auto;
`;

const TABS = [
  { key: 'players', label: '玩家' },
  { key: 'history', label: '歷史' },
  { key: 'top', label: '頂部' },
];

export default function RightSidebar() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SidebarContainer>
      <GameHeader />
      <PanelContent>
        <SliderTabs tabs={TABS} activeIndex={activeTab} onChange={setActiveTab} />
        {activeTab === 0 && <PlayerTable />}
        {activeTab === 1 && <LeaderboardPanel tabType="history" />}
        {activeTab === 2 && <LeaderboardPanel tabType="top" />}
      </PanelContent>
    </SidebarContainer>
  );
}
