import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { setInitialState, setPlayerBets } from './store/gameSlice';
import { mockApi, generatePlayerBets } from './services/mockService';
import { soundService } from './services/soundService';
import GlobalStyles from './styles/GlobalStyles';
import GameLayout from './components/Layout/GameLayout';

function GameInitializer() {
  useEffect(() => {
    // Load initial game state from mock
    const initialState = mockApi.getInitialState();
    store.dispatch(
      setInitialState({
        playerInfo: initialState.playerInfo,
        gameInfo: initialState.gameInfo,
        partnerConfig: initialState.partnerConfig,
        leadersCurrent: initialState.leadersCurrent,
        leadersDaily: initialState.leadersDaily,
        leadersMonthly: initialState.leadersMonthly,
        history: initialState.history,
      })
    );
    store.dispatch(setPlayerBets(initialState.playerBets));

    // Load sounds
    soundService.load();

    // Periodically refresh player bets (simulate live data)
    const interval = setInterval(() => {
      store.dispatch(setPlayerBets(generatePlayerBets()));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return null;
}

export default function App() {
  return (
    <Provider store={store}>
      <GlobalStyles />
      <GameInitializer />
      <GameLayout />
    </Provider>
  );
}
