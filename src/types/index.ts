/** Результат одного вращения слот-машины. */
export interface SpinResult {
  reels: string[][];
  wins: Win[];
  totalWin: number;
  bet: number;
}

/** Описание отдельной выигрышной комбинации. */
export interface Win {
  symbol: string;
  count: number;
  positions: number[][];
  payout: number;
  type: 'line' | 'way';
}

/** Конфигурация отдельного символа и его таблица выплат (Paytable). */
export interface SymbolConfig {
  name: string;
  displayName: string;
  payout: {
    3: number;
    4: number;
    5: number;
  };
  isWild?: boolean;
}

export type PayType = 'lines' | 'ways';

/** Главная конфигурация математической модели. */
export interface SlotConfig {
  reelsCount: number;
  rowsCount: number;
  payType: PayType;
  defaultBet: number;
  symbols: SymbolConfig[];
  reels: string[][];
}