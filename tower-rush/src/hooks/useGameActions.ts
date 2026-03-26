import { useCallback, useRef } from 'react';
import { useAppDispatch, useAppSelector } from './useAppStore';
import {
  addStake,
  step,
  setFinishGameState,
  setGameStatus,
  setIsReadyThrowFloor,
  cleanData,
  addHistoryTicket,
  setBonusWheelWinIndex,
  setTempleBonusActive,
} from '../store/gameSlice';
import { mockApi } from '../services/mockService';
import { soundService } from '../services/soundService';
import { BIG_WIN_THRESHOLD, ANIM } from '../types/game';

export function useGameActions() {
  const dispatch = useAppDispatch();
  const bet = useAppSelector((s) => s.game.playerInfo.bet);
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);
  const balance = useAppSelector((s) => s.game.playerInfo.balance);
  const cleanTimerRef = useRef<number>(0);

  const handleAddStake = useCallback(() => {
    if (gameStatus !== 'START' || bet > balance) return;

    const result = mockApi.addStake(bet);
    dispatch(addStake({
      floorsInfo: result.floorsInfo,
      isFinished: result.isFinished,
      winCoefficient: result.winCoefficient,
      balance: result.balance,
    }));
    dispatch(setIsReadyThrowFloor(true));
  }, [dispatch, bet, gameStatus, balance]);

  const handleStep = useCallback(() => {
    if (gameStatus !== 'MIDDLE') return;

    dispatch(setIsReadyThrowFloor(false));
    const result = mockApi.step();

    dispatch(step({
      floorsInfo: result.floorsInfo,
      isFinished: result.isFinished,
      winCoefficient: result.winCoefficient,
      bonusType: result.bonusType ?? null,
    }));

    if (result.isFinished) {
      // Floor will fail - game over
      setTimeout(() => {
        soundService.play('floorFail');
        dispatch(setFinishGameState({ win: 0, winCoefficient: result.winCoefficient, balance: 0 }));

        // Schedule cleanup
        cleanTimerRef.current = window.setTimeout(() => {
          dispatch(cleanData());
        }, ANIM.finishCleanDelay);
      }, 800);
    } else {
      // Determine sound based on bonus type
      if (result.bonusType === 0) {
        soundService.play('frozenFloor');
      } else if (result.bonusType === 1) {
        soundService.play('templeFloor');
        // Trigger temple bonus
        setTimeout(() => {
          dispatch(setGameStatus('TEMPLE_BONUS_MIDDLE'));
          soundService.play('templeBonusMount');
          setTimeout(() => {
            dispatch(setGameStatus('TEMPLE_BONUS'));
            const bonusResult = mockApi.templeBonusResult();
            dispatch(setBonusWheelWinIndex(bonusResult.winIndex));
            dispatch(setTempleBonusActive(true));
          }, 500);
        }, 1000);
      } else if (result.bonusType === 2) {
        soundService.play('floorDropTriple');
      } else {
        soundService.play('floorDrop');
      }
      // Don't set isReadyThrowFloor here — the rope drop animation's 50% progress
      // callback in TowerPhysics controls when the next build click is allowed
    }
  }, [dispatch, gameStatus]);

  const handleCashout = useCallback(() => {
    if (gameStatus !== 'MIDDLE') return;

    const result = mockApi.cashout();

    dispatch(setFinishGameState({
      win: result.win,
      winCoefficient: result.winCoefficient,
      balance: result.balance,
    }));

    if (result.winCoefficient >= BIG_WIN_THRESHOLD) {
      soundService.play('bigWin');
    } else {
      soundService.play('win');
    }

    // Add to history
    dispatch(addHistoryTicket({
      id: `ticket_${Date.now()}`,
      bet,
      win: result.win,
      coefficient: result.winCoefficient,
      currency: 'TWD',
      timestamp: Date.now(),
      floors: [],
    }));

    cleanTimerRef.current = window.setTimeout(() => {
      dispatch(cleanData());
    }, ANIM.finishCleanDelay);
  }, [dispatch, gameStatus, bet]);

  return { handleAddStake, handleStep, handleCashout };
}
