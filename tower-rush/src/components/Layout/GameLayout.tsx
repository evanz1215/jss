import styled from 'styled-components';
import GameCanvas from '../Game/GameCanvas';
import BetControls from '../BetControls/BetControls';
import CashoutButton from '../ActionButtons/CashoutButton';
import BuildButton from '../ActionButtons/BuildButton';
import RightSidebar from '../Sidebar/RightSidebar';
import ResultsColumn from '../Results/ResultsColumn';
import WinLoseBanner from '../Results/WinLoseBanner';
import { ShieldCheckIcon } from '../Icons/SvgIcons';

const AppWrapper = styled.div`
  color: #fff;
  width: 100%;
  height: 100%;
  font-size: 17.7px;
  background: var(--appBg) no-repeat top / 120em 55em #140d02;
`;

const AppInner = styled.div`
  width: 100%;
  height: 100%;
`;

const ContentWrapper = styled.div`
  height: 100%;
  width: 100%;
`;

const DesktopLayout = styled.div`
  display: flex;
  flex-direction: row;
  height: 50.625em;
  width: 89em;
  margin: auto;
  position: relative;
`;

const HeightFull = styled.div`
  height: 100%;
`;

// Game canvas area
const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  color: #fff;
  flex: 0 0 66.5em;
  border: 1px solid;
  border-color: hsla(0, 0%, 100%, 0.1) hsla(0, 0%, 100%, 0.2) hsla(0, 0%, 100%, 0.336);
  width: 66.5em;
  margin-right: 1em;
  height: 50.625em;
  border-radius: 1em;
  overflow: hidden;
  position: relative;
`;

// Logo
const LogoContainer = styled.div`
  position: absolute;
  top: 1em;
  left: 1em;
  width: 10.6em;
  height: 6.625em;
  z-index: 5;
  pointer-events: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

// Top-right fairness icon
const FairnessButton = styled.div`
  position: absolute;
  top: 1em;
  right: 1em;
  z-index: 10;
`;

const InfoButton = styled.button`
  width: 2em;
  height: 2em;
  border-radius: 50%;
  background: linear-gradient(180deg, #fff 0%, #0086b0 100%);
  padding: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const InfoButtonInner = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(100% 100% at 50% 0%, #92d0de 11.46%, #0086b0 100%);
  padding: 0.35em;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// Bottom bet panel
const BetPanel = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  z-index: 3;
  transform: translateX(-50%);
  background:
    var(--betPartBorder) top center / contain no-repeat,
    var(--betPartBg);
  border-radius: 0.25em 0.25em 0 0;
`;

const BetPanelInner = styled.div`
  width: 38.25em;
  height: 8em;
  padding: 1em;
  display: flex;
  align-items: stretch;
  gap: 0.5em;
`;

const BetRow = styled.div`
  display: flex;
  flex: 1;
  gap: 0.5em;
`;

const RightBuild = styled.div`
  flex: 0 0 auto;
  display: flex;
`;

export default function GameLayout() {
  return (
    <AppWrapper>
      <AppInner>
        <ContentWrapper>
          <HeightFull>
            <DesktopLayout>
              <MainContainer id="main-container">
                <GameCanvas />

                <LogoContainer>
                  <img src="/images/towerrush/desktop/logo.webp" alt="Tower Rush" />
                </LogoContainer>

                <FairnessButton>
                  <InfoButton>
                    <InfoButtonInner>
                      <ShieldCheckIcon />
                    </InfoButtonInner>
                  </InfoButton>
                </FairnessButton>

                <ResultsColumn />
                <WinLoseBanner />

                <BetPanel>
                  <BetPanelInner>
                    <BetRow>
                      <BetControls />
                      <CashoutButton />
                    </BetRow>
                    <RightBuild>
                      <BuildButton />
                    </RightBuild>
                  </BetPanelInner>
                </BetPanel>
              </MainContainer>

              <RightSidebar />
            </DesktopLayout>
          </HeightFull>
        </ContentWrapper>
      </AppInner>
    </AppWrapper>
  );
}
