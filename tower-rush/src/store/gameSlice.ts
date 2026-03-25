import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type {
  GameState,
  GameStatus,
  FloorData,
  FloorInfo,
  PlayerBet,
  LeaderEntry,
  HistoryTicket,
  PartnerConfig,
} from '../types/game';
import { TEMPLE_WHEEL_COEFFICIENTS } from '../types/game';

const initialState: GameState = {
  playerInfo: {
    id: '',
    name: '',
    bet: 5,
    balance: 0,
    possibleWin: 0,
    win: 0,
    winCoefficient: 1,
    currency: 'TWD',
  },
  gameInfo: {
    status: 'START',
    coefficients: [],
    floorData: [],
    currentFloorIndex: 0,
    frozenCoefficients: [],
    bonusWheelCoefficients: TEMPLE_WHEEL_COEFFICIENTS,
    isTempleFrozenWheel: false,
    isTempleFrozenWin: false,
  },
  partnerConfig: {
    coinRate: 1,
    currencyId: 'TWD',
    quickBets: [5, 10, 20, 50, 100],
    precision: 2,
    defaultBet: 5,
    minBet: 1,
    maxBet: 10000,
    maxWin: 500000,
  },
  templeBonusState: { isActive: false, winIndex: -1, coefficient: 1 },
  leadersCurrent: [],
  leadersDaily: [],
  leadersMonthly: [],
  history: [],
  playerBets: [],
  isIntroOpen: false,
  isTabsPopupOpen: false,
  additionalBetAmount: 0,
  isReadyThrowFloor: false,
  isCashoutFrozen: false,
  resultCoefficients: [],
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    // ── Initial State ──
    setInitialState(state, action: PayloadAction<Partial<GameState>>) {
      return { ...state, ...action.payload };
    },
    setInitialStateHistory(state, action: PayloadAction<HistoryTicket[]>) {
      state.history = action.payload;
    },

    // ── Player Info ──
    setBetAmount(state, action: PayloadAction<number>) {
      const val = Math.max(state.partnerConfig.minBet, Math.min(action.payload, state.partnerConfig.maxBet));
      state.playerInfo.bet = val;
    },
    setAdditionalBetAmount(state, action: PayloadAction<number>) {
      state.additionalBetAmount = action.payload;
    },
    setBalance(state, action: PayloadAction<number>) {
      state.playerInfo.balance = action.payload;
    },
    updateBalance(state, action: PayloadAction<number>) {
      state.playerInfo.balance += action.payload;
    },
    setPossibleWin(state, action: PayloadAction<number>) {
      state.playerInfo.possibleWin = action.payload;
    },

    // ── Game Status ──
    setGameStatus(state, action: PayloadAction<GameStatus>) {
      state.gameInfo.status = action.payload;
    },

    // ── AddStake (start game) ──
    addStake(
      state,
      action: PayloadAction<{
        floorsInfo: FloorInfo[];
        isFinished: boolean;
        winCoefficient: number;
        balance: number;
      }>
    ) {
      const { floorsInfo, isFinished, winCoefficient } = action.payload;
      state.gameInfo.status = 'MIDDLE';
      state.playerInfo.balance += action.payload.balance;
      state.playerInfo.winCoefficient = winCoefficient;
      state.playerInfo.possibleWin = +(state.playerInfo.bet * winCoefficient).toFixed(2);

      const floor: FloorData = {
        index: 0,
        floorInfo: floorsInfo[0],
        outcome: isFinished ? 'failure' : 'success',
      };
      state.gameInfo.floorData = [floor];
      state.gameInfo.currentFloorIndex = 0;
      state.gameInfo.coefficients = [winCoefficient];
      state.resultCoefficients = [{ value: winCoefficient, isFrozen: false }];
    },

    // ── Step (build next floor) ──
    step(
      state,
      action: PayloadAction<{
        floorsInfo: FloorInfo[];
        isFinished: boolean;
        winCoefficient: number;
        bonusType: number | null;
      }>
    ) {
      const { floorsInfo, isFinished, winCoefficient, bonusType } = action.payload;
      const newIndex = state.gameInfo.floorData.length;

      const floor: FloorData = {
        index: newIndex,
        floorInfo: floorsInfo[0],
        outcome: isFinished ? 'failure' : 'success',
        isFrozen: bonusType === 0,
      };

      state.gameInfo.floorData.push(floor);
      state.gameInfo.currentFloorIndex = newIndex;
      state.gameInfo.coefficients.push(winCoefficient);
      state.playerInfo.winCoefficient = winCoefficient;
      state.playerInfo.possibleWin = +(state.playerInfo.bet * winCoefficient).toFixed(2);
      state.resultCoefficients.push({ value: winCoefficient, isFrozen: bonusType === 0 });

      if (isFinished) {
        state.playerInfo.win = 0;
        state.playerInfo.winCoefficient = winCoefficient;
      }
    },

    // ── Floor Physics Result ──
    setFloorOutcome(state, action: PayloadAction<{ index: number; outcome: 'success' | 'failure' }>) {
      const floor = state.gameInfo.floorData.find((f) => f.index === action.payload.index);
      if (floor) floor.outcome = action.payload.outcome;
    },
    setIsReadyThrowFloor(state, action: PayloadAction<boolean>) {
      state.isReadyThrowFloor = action.payload;
    },

    // ── Finish Game ──
    setFinishGameState(
      state,
      action: PayloadAction<{
        win: number;
        winCoefficient: number;
        balance: number;
      }>
    ) {
      state.gameInfo.status = 'FINISH';
      state.playerInfo.win = action.payload.win;
      state.playerInfo.winCoefficient = action.payload.winCoefficient;
      state.playerInfo.balance += action.payload.balance;
    },

    // ── Frozen ──
    setFrozeCoefficients(state, action: PayloadAction<number[]>) {
      state.gameInfo.frozenCoefficients = action.payload;
    },
    setCashoutFrozen(state, action: PayloadAction<boolean>) {
      state.isCashoutFrozen = action.payload;
    },

    // ── Temple Bonus ──
    setBonusWheelWinIndex(state, action: PayloadAction<number>) {
      state.templeBonusState.winIndex = action.payload;
      state.templeBonusState.coefficient =
        state.gameInfo.bonusWheelCoefficients[action.payload] ?? 1;
    },
    setTempleBonusActive(state, action: PayloadAction<boolean>) {
      state.templeBonusState.isActive = action.payload;
    },

    // ── Leaderboards ──
    setLeadersCurrent(state, action: PayloadAction<LeaderEntry[]>) {
      state.leadersCurrent = action.payload;
    },
    setLeadersDaily(state, action: PayloadAction<LeaderEntry[]>) {
      state.leadersDaily = action.payload;
    },
    setLeadersMonthly(state, action: PayloadAction<LeaderEntry[]>) {
      state.leadersMonthly = action.payload;
    },
    setPlayerBets(state, action: PayloadAction<PlayerBet[]>) {
      state.playerBets = action.payload;
    },

    // ── History ──
    addHistoryTicket(state, action: PayloadAction<HistoryTicket>) {
      state.history.unshift(action.payload);
      if (state.history.length > 50) state.history.pop();
    },

    // ── Partner Config ──
    setPartnerConfig(state, action: PayloadAction<PartnerConfig>) {
      state.partnerConfig = action.payload;
    },

    // ── UI ──
    setIsIntroOpen(state, action: PayloadAction<boolean>) {
      state.isIntroOpen = action.payload;
    },
    setIsTabsPopupOpen(state, action: PayloadAction<boolean>) {
      state.isTabsPopupOpen = action.payload;
    },

    // ── Clean / Reset ──
    cleanData(state) {
      state.gameInfo.status = 'START';
      state.gameInfo.floorData = [];
      state.gameInfo.currentFloorIndex = 0;
      state.gameInfo.coefficients = [];
      state.gameInfo.frozenCoefficients = [];
      state.playerInfo.win = 0;
      state.playerInfo.winCoefficient = 1;
      state.playerInfo.possibleWin = 0;
      state.isReadyThrowFloor = false;
      state.isCashoutFrozen = false;
      state.resultCoefficients = [];
      state.templeBonusState = { isActive: false, winIndex: -1, coefficient: 1 };
    },
  },
});

export const {
  setInitialState,
  setInitialStateHistory,
  setBetAmount,
  setAdditionalBetAmount,
  setBalance,
  updateBalance,
  setPossibleWin,
  setGameStatus,
  addStake,
  step,
  setFloorOutcome,
  setIsReadyThrowFloor,
  setFinishGameState,
  setFrozeCoefficients,
  setCashoutFrozen,
  setBonusWheelWinIndex,
  setTempleBonusActive,
  setLeadersCurrent,
  setLeadersDaily,
  setLeadersMonthly,
  setPlayerBets,
  addHistoryTicket,
  setPartnerConfig,
  setIsIntroOpen,
  setIsTabsPopupOpen,
  cleanData,
} = gameSlice.actions;

export default gameSlice.reducer;
