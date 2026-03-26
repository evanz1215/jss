// ===== Game Status =====
export type GameStatus = 'START' | 'MIDDLE' | 'FINISH' | 'TEMPLE_BONUS' | 'TEMPLE_BONUS_MIDDLE';

// ===== Scale Factor =====
export const getScaleFactor = (isMobile: boolean) => (isMobile ? 0.75 : 1);

// ===== Tower Types =====
export interface TowerDimension {
  width: number;
  height: number;
  asset: string;
}

export function getTowerDimensions(xe: number): Record<string, TowerDimension> {
  return {
    tower1: { width: 191 * xe, height: 162 * xe, asset: 'tower1' },
    tower2: { width: 150 * xe, height: 180 * xe, asset: 'tower2' },
    tower3: { width: 141 * xe, height: 143 * xe, asset: 'tower3' },
    tower4: { width: 145 * xe, height: 173 * xe, asset: 'tower4' },
    tower5: { width: 143 * xe, height: 167 * xe, asset: 'tower5' },
    frozen: { width: 153 * xe, height: 172 * xe, asset: 'frozenTower' },
    temple: { width: 140 * xe, height: 138 * xe, asset: 'bonusTemple' },
    triple: { width: 160 * xe, height: 153 * xe, asset: 'bonusTriple' },
  };
}

// Bonus floor type names
export const BONUS_TYPE_NAMES = ['frozen', 'temple', 'triple'] as const;

export const BonusType = {
  FROZEN: 0,
  TEMPLE: 1,
  TRIPLE: 2,
  FROZEN_TEMPLE: 3,
} as const;

// ===== Floor Data =====
export interface FloorInfo {
  odd: number;
  floorType: number; // 1-5
  bonusType: number | null;
}

export interface FloorData {
  index: number;
  floorInfo: FloorInfo;
  outcome: 'success' | 'failure' | null;
  isFrozen?: boolean;
}

// ===== Player Info =====
export interface PlayerInfo {
  id: string;
  name: string;
  avatar?: string;
  bet: number;
  balance: number;
  possibleWin: number;
  win: number;
  winCoefficient: number;
  currency: string;
}

// ===== Game Info =====
export interface GameInfo {
  status: GameStatus;
  coefficients: number[];
  floorData: FloorData[];
  currentFloorIndex: number;
  checkHash?: string;
  salt?: string;
  word?: string;
  frozenCoefficients: number[];
  bonusWheelCoefficients: number[];
  isTempleFrozenWheel: boolean;
  isTempleFrozenWin: boolean;
}

// ===== Partner Config =====
export interface PartnerConfig {
  coinRate: number;
  currencyId: string;
  quickBets: number[];
  precision: number;
  defaultBet: number;
  minBet: number;
  maxBet: number;
  maxWin: number;
}

// ===== Leaderboard =====
export interface LeaderEntry {
  playerId: string;
  playerName: string;
  avatar?: string;
  amount: number;
  coefficient: number;
  currency: string;
}

// ===== History =====
export interface HistoryTicket {
  id: string;
  bet: number;
  win: number;
  coefficient: number;
  currency: string;
  timestamp: number;
  floors: FloorInfo[];
  checkHash?: string;
}

// ===== Player Bet (table row) =====
export interface PlayerBet {
  oddsId: string;
  oddsPlayerId: string;
  oddsPlayerName: string;
  oddsBet: number;
  oddsWin: number;
  oddsTime: string;
  oddsCurrency: string;
}

// ===== Temple Bonus Wheel =====
export const TEMPLE_WHEEL_COEFFICIENTS = [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4];

export interface TempleBonusState {
  isActive: boolean;
  winIndex: number;
  coefficient: number;
}

// ===== Sound Sprites =====
export const SOUND_SPRITES: Record<string, [number, number]> = {
  hang: [1000, 1700],
  floorDrop: [4000, 1300],
  floorDropTriple: [6000, 3000],
  frozenFloor: [10000, 2200],
  templeFloor: [14000, 2300],
  wheelRotate: [18000, 4800],
  templeBonusMount: [24000, 1500],
  templeBonusUnmount: [27000, 1500],
  floorFail: [30000, 1700],
  win: [32000, 2600],
  bigWin: [36000, 4000],
};

// ===== Physics Config =====
export const PHYSICS_CONFIG = {
  gravity: 5,
  towerFriction: 1,
  towerRestitution: 0,
  towerFrictionAir: 0.05,
  constraintStiffness: 0.4,
  mobileRopeLength: 66,
  dropDuration: 1000,
  swingTimeMobile: 1200,
  swingTimeDesktop: 1400,
  swingVerticalBounce: 16, // multiplied by xe
  angleToleranceDeg: 10,
  groundHeight: 15,
  shakeDuration: 150,
  shakeValues: [5, -5, 5, -5, 0],
};

// ===== Animation Durations =====
export const ANIM = {
  cameraScrollUp: 500,
  cameraScrollDown: 2000,
  towerAngleCorrection: 2000,
  templeZoomInScale: 1250,
  templeZoomInPivot: 1000,
  templeZoomOut: 500,
  wheelSpin: 4000,
  wheelBounce: 1000,
  wheelRounds: 9,
  coeffSmokeScale: 1000,
  coeffTextScaleIn: 200,
  dropSmokeScale: 1000,
  balloonReturn: 2000,
  sunRotation: 15000,
  floorResize: 300,
  finishCleanDelay: 1500,
  finishReadyDelay: 2000,
};

// ===== Big Win Threshold =====
export const BIG_WIN_THRESHOLD = 5;

// ===== Validation Error Codes =====
export const ValidationError = {
  MIN_BET: 2,
  MAX_BET: 12,
  FREE_BET: 27,
} as const;

// ===== Root Game State =====
export interface GameState {
  playerInfo: PlayerInfo;
  gameInfo: GameInfo;
  partnerConfig: PartnerConfig;
  templeBonusState: TempleBonusState;
  leadersCurrent: LeaderEntry[];
  leadersDaily: LeaderEntry[];
  leadersMonthly: LeaderEntry[];
  history: HistoryTicket[];
  playerBets: PlayerBet[];
  isIntroOpen: boolean;
  isTabsPopupOpen: boolean;
  additionalBetAmount: number;
  isReadyThrowFloor: boolean;
  isCashoutFrozen: boolean;
  resultCoefficients: { value: number; isFrozen: boolean }[];
}
