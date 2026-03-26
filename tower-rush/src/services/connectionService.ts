import * as signalR from '@microsoft/signalr';
import { store } from '../store';
import {
  setInitialState,
  setInitialStateHistory,
  addStake,
  step,
  setFinishGameState,
  setGameStatus,
  setBalance,
  setLeadersCurrent,
  setLeadersDaily,
  setLeadersMonthly,
  setBonusWheelWinIndex,
  setTempleBonusActive,
} from '../store/gameSlice';

class ConnectionService {
  private connection: signalR.HubConnection | null = null;
  private hubUrl: string = '';

  async connect(hubUrl: string): Promise<void> {
    this.hubUrl = hubUrl;

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    this.registerHandlers();

    try {
      await this.connection.start();
      console.log('SignalR connected');
    } catch (err) {
      console.error('SignalR connection error:', err);
      throw err;
    }
  }

  private registerHandlers(): void {
    if (!this.connection) return;

    // Initial game state
    this.connection.on('GetInitialState', (data) => {
      store.dispatch(
        setInitialState({
          playerInfo: data.playerInfo,
          gameInfo: data.gameInfo,
          leadersCurrent: data.leadersCurrent,
          leadersDaily: data.leadersDaily,
          leadersMonthly: data.leadersMonthly,
        })
      );
    });

    // History data
    this.connection.on('History', (data) => {
      store.dispatch(setInitialStateHistory(data.tickets));
    });

    // Bet placed response
    this.connection.on('AddStake', (data) => {
      if (data.error) {
        console.error('AddStake error:', data.error);
        return;
      }
      store.dispatch(
        addStake({
          floorsInfo: data.floorsInfo,
          isFinished: data.isFinished,
          winCoefficient: data.winCoefficient,
          balance: data.balance,
        })
      );
      store.dispatch(setBalance(data.balance));
    });

    // Step (build next floor) response
    this.connection.on('Step', (data) => {
      if (data.error) {
        console.error('Step error:', data.error);
        return;
      }
      store.dispatch(
        step({
          floorsInfo: data.floorsInfo,
          isFinished: data.isFinished,
          winCoefficient: data.winCoefficient,
          bonusType: data.bonusType ?? null,
        })
      );
    });

    // Game finished
    this.connection.on('FinishGame', (data) => {
      store.dispatch(
        setFinishGameState({
          win: data.win,
          winCoefficient: data.winCoefficient,
          balance: data.balance,
        })
      );
    });

    // Temple bonus wheel result
    this.connection.on('TempleBonusResult', (data) => {
      store.dispatch(setBonusWheelWinIndex(data.winIndex));
      store.dispatch(setTempleBonusActive(true));
      store.dispatch(setGameStatus('TEMPLE_BONUS'));
    });

    // Leaderboard updates
    this.connection.on('UpdateWinners', (data) => {
      if (data.current) store.dispatch(setLeadersCurrent(data.current));
      if (data.daily) store.dispatch(setLeadersDaily(data.daily));
      if (data.monthly) store.dispatch(setLeadersMonthly(data.monthly));
    });

    // Reconnection handling
    this.connection.onreconnecting(() => {
      console.log('SignalR reconnecting...');
    });

    this.connection.onreconnected(() => {
      console.log('SignalR reconnected');
    });

    this.connection.onclose(() => {
      console.log('SignalR connection closed');
    });
  }

  // ----- Hub Request Methods -----

  async addStake(betAmount: number): Promise<void> {
    await this.connection?.invoke('AddStake', { betAmount });
  }

  async step(): Promise<void> {
    await this.connection?.invoke('Step');
  }

  async cashout(): Promise<void> {
    await this.connection?.invoke('Cashout');
  }

  async getHistory(): Promise<void> {
    await this.connection?.invoke('GetHistory');
  }

  async getLeaders(type: 'current' | 'daily' | 'monthly'): Promise<void> {
    await this.connection?.invoke('GetLeaders', { type });
  }

  disconnect(): void {
    this.connection?.stop();
    this.connection = null;
  }
}

export const connectionService = new ConnectionService();
export default connectionService;
