import { useState } from 'react';
import styled from 'styled-components';

const TabContainer = styled.div`
  position: relative;
`;

const TabList = styled.ul`
  list-style: none;
  display: flex;
  position: relative;
  padding: 0.5em 0.75em;
`;

const TabItem = styled.li<{ $active: boolean }>`
  flex: 1;
  text-align: center;
  padding: 0.5em;
  cursor: pointer;
  z-index: 1;

  span {
    font: 0.875em var(--mainFont);
    color: ${(p) => (p.$active ? '#fff' : 'rgba(var(--white), 0.5)')};
    transition: color 0.2s;
  }
`;

const Switcher = styled.li<{ $index: number; $count: number }>`
  position: absolute;
  bottom: 0.5em;
  left: 0.75em;
  height: calc(100% - 1em);
  width: ${(p) => 100 / p.$count}%;
  transform: translateX(${(p) => p.$index * 100}%);
  transition: transform 0.3s ease;
  pointer-events: none;

  div {
    width: 100%;
    height: 100%;
    background: url('/images/towerrush/global/switchBtn.webp') center / 100% 100% no-repeat;
    border-radius: 0.5em;
  }
`;

interface SliderTabsProps {
  tabs: { key: string; label: string }[];
  activeIndex: number;
  onChange: (index: number) => void;
}

export default function SliderTabs({ tabs, activeIndex, onChange }: SliderTabsProps) {
  return (
    <TabContainer>
      <TabList>
        {tabs.map((tab, i) => (
          <TabItem
            key={tab.key}
            $active={activeIndex === i}
            onClick={() => onChange(i)}
            data-testid={`slider-tabs-glass_tab-list_tab-${i}`}
            data-gtm={tab.label}
          >
            <span>{tab.label}</span>
          </TabItem>
        ))}
        <Switcher $index={activeIndex} $count={tabs.length}>
          <div />
        </Switcher>
      </TabList>
    </TabContainer>
  );
}
