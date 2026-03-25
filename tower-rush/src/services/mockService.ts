import type {
  FloorInfo,
  PlayerBet,
  PartnerConfig,
  HistoryTicket,
  LeaderEntry,
} from '../types/game';

// ===== Random Helpers =====
function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
function randInt(min: number, max: number) {
  return Math.floor(rand(min, max + 1));
}
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ===== Coefficient Generation =====
// Each floor has increasing coefficients, with ~15% chance of failure
const BASE_COEFFICIENTS = [1.2, 1.4, 1.6, 1.9, 2.2, 2.7, 3.2, 4.0, 5.0, 6.5, 8.0, 10.0, 13.0, 17.0, 22.0];

function generateFloorCoefficient(floorIndex: number): number {
  const base = BASE_COEFFICIENTS[Math.min(floorIndex, BASE_COEFFICIENTS.length - 1)];
  const variance = base * 0.15;
  return +(base + rand(-variance, variance)).toFixed(2);
}

// ===== Floor Generation =====
function generateBonusType(floorIndex: number): number | null {
  if (floorIndex < 2) return null;
  const roll = Math.random();
  if (roll < 0.08) return 0; // frozen 8%
  if (roll < 0.12) return 1; // temple 4%
  if (roll < 0.16) return 2; // triple 4%
  return null;
}

function shouldCrash(floorIndex: number): boolean {
  // Increasing chance of failure per floor
  const baseChance = 0.1 + floorIndex * 0.03;
  return Math.random() < Math.min(baseChance, 0.6);
}

// ===== Mock Game State =====
let currentGameId = '';
let floorIndex = 0;
let currentCoefficient = 1;
let isFinished = false;
let currentBet = 0;

export const MOCK_PARTNER_CONFIG: PartnerConfig = {
  coinRate: 1,
  currencyId: 'TWD',
  quickBets: [5, 10, 20, 50, 100],
  precision: 2,
  defaultBet: 5,
  minBet: 1,
  maxBet: 10000,
  maxWin: 500000,
};

// ===== Mock Player Names =====
const PLAYER_NAMES = [
  'Player_8821', 'Lucky_Cat', 'TW_Gamer99', 'BigWin_Pro', 'Tower_King',
  'Ace_Master', 'Gold_Rush', 'Moon_Walker', 'Star_Light', 'Fire_Storm',
  'Ice_Queen', 'Dragon_88', 'Phoenix_7', 'Thunder_X', 'Silver_Fox',
];

// ===== Generate Fake Player Bets =====
export function generatePlayerBets(count = 15): PlayerBet[] {
  const bets: PlayerBet[] = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const bet = pick([5, 10, 20, 50, 100, 200, 500]);
    const coeff = +(rand(1.2, 15)).toFixed(2);
    const won = Math.random() > 0.4;
    const time = new Date(now.getTime() - randInt(0, 300) * 1000);
    bets.push({
      oddsId: `bet_${Date.now()}_${i}`,
      oddsPlayerId: `p_${randInt(1000, 9999)}`,
      oddsPlayerName: pick(PLAYER_NAMES),
      oddsBet: bet,
      oddsWin: won ? +(bet * coeff).toFixed(2) : 0,
      oddsTime: `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`,
      oddsCurrency: 'TWD',
    });
  }
  return bets;
}

// ===== Generate Fake Leaders =====
export function generateLeaders(count = 10): LeaderEntry[] {
  return Array.from({ length: count }, (_, i) => ({
    playerId: `p_${randInt(1000, 9999)}`,
    playerName: pick(PLAYER_NAMES),
    amount: +(rand(100, 50000)).toFixed(2),
    coefficient: +(rand(2, 25)).toFixed(2),
    currency: 'TWD',
  })).sort((a, b) => b.amount - a.amount);
}

// ===== Generate Fake History =====
export function generateHistory(count = 8): HistoryTicket[] {
  return Array.from({ length: count }, (_, i) => {
    const bet = pick([5, 10, 20, 50, 100]);
    const coeff = +(rand(1.2, 12)).toFixed(2);
    const won = Math.random() > 0.35;
    return {
      id: `ticket_${Date.now()}_${i}`,
      bet,
      win: won ? +(bet * coeff).toFixed(2) : 0,
      coefficient: coeff,
      currency: 'TWD',
      timestamp: Date.now() - randInt(60, 7200) * 1000,
      floors: [],
    };
  });
}

// ===== Mock API Methods =====
export const mockApi = {
  getInitialState() {
    return {
      playerInfo: {
        id: 'player_001',
        name: 'TW_Player',
        bet: MOCK_PARTNER_CONFIG.defaultBet,
        balance: 10000,
        possibleWin: 0,
        win: 0,
        winCoefficient: 1,
        currency: 'TWD',
      },
      gameInfo: {
        status: 'START' as const,
        coefficients: [],
        floorData: [],
        currentFloorIndex: 0,
        frozenCoefficients: [],
        bonusWheelCoefficients: [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4],
        isTempleFrozenWheel: false,
        isTempleFrozenWin: false,
      },
      partnerConfig: MOCK_PARTNER_CONFIG,
      leadersCurrent: generateLeaders(),
      leadersDaily: generateLeaders(),
      leadersMonthly: generateLeaders(),
      history: generateHistory(),
      playerBets: generatePlayerBets(),
    };
  },

  addStake(betAmount: number) {
    currentGameId = `game_${Date.now()}`;
    floorIndex = 0;
    currentCoefficient = 1;
    isFinished = false;
    currentBet = betAmount;

    const odd = generateFloorCoefficient(0);
    currentCoefficient = odd;

    const floorInfo: FloorInfo = {
      odd,
      floorType: randInt(1, 5),
      bonusType: null,
    };

    return {
      gameId: currentGameId,
      validation: null,
      floorsInfo: [floorInfo],
      isFinished: false,
      win: 0,
      winCoefficient: odd,
      balance: -betAmount, // delta
      nextFloorType: randInt(1, 5),
    };
  },

  step() {
    floorIndex++;
    const crashed = shouldCrash(floorIndex);
    const bonusType = crashed ? null : generateBonusType(floorIndex);
    const odd = generateFloorCoefficient(floorIndex);

    if (!crashed) {
      currentCoefficient = +(currentCoefficient * odd / currentCoefficient * odd).toFixed(2);
      // Simplified: just use the new coefficient as cumulative
      currentCoefficient = odd;
    }

    isFinished = crashed;

    const floorInfo: FloorInfo = {
      odd,
      floorType: randInt(1, 5),
      bonusType,
    };

    const win = crashed ? 0 : +(currentBet * odd).toFixed(2);

    return {
      gameId: currentGameId,
      validation: null,
      floorsInfo: [floorInfo],
      isFinished: crashed,
      win: crashed ? 0 : win,
      winCoefficient: odd,
      nextFloorType: randInt(1, 5),
      bonusType,
    };
  },

  cashout() {
    const win = +(currentBet * currentCoefficient).toFixed(2);
    isFinished = true;
    return {
      gameId: currentGameId,
      win,
      winCoefficient: currentCoefficient,
      balance: win, // delta
    };
  },

  templeBonusResult() {
    const winIndex = randInt(0, 9);
    return {
      winIndex,
      coefficient: [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4][winIndex],
    };
  },
};
