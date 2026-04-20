export type PayType = 'lines' | 'ways';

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

export const SYMBOLS: SymbolConfig[] = [
  { name: 'diamond', displayName: '💎', payout: { 3: 10, 4: 15, 5: 25 } },
  { name: 'gold',    displayName: '🌕', payout: { 3: 5, 4: 10, 5: 20 } },
  { name: 'silver',  displayName: '🥈', payout: { 3: 3, 4: 5,  5: 8 } },
  { name: 'A',       displayName: 'A',  payout: { 3: 1.5, 4: 2,  5: 3.5 } },
  { name: 'K',       displayName: 'K',  payout: { 3: 0.8,  4: 1.5,  5: 2 } },
  { name: 'Q',       displayName: 'Q',  payout: { 3: 0.6,  4: 1.25,  5: 1.50 } },
  { name: 'J',       displayName: 'J',  payout: { 3: 0.25,  4: 0.50,  5: 0.80  } },
  { 
    name: 'wild', 
    displayName: '🌟', 
    payout: { 3: 15, 4: 35, 5: 50 },
    isWild: true 
  },
];

const REEL_WEIGHTS = [
  // Reel 1: Нет Вайлдов, много J и Q, всего 1 Бриллиант
  { diamond: 1, gold: 3, silver: 5, A: 8, K: 10, Q: 15, J: 20, wild: 0 },
  
  // Reel 2: Появляется Вайлд, чуть больше дорогих символов
  { diamond: 2, gold: 4, silver: 6, A: 10, K: 12, Q: 15, J: 20, wild: 3 },
  
  // Reel 3: Балансный барабан
  { diamond: 2, gold: 4, silver: 6, A: 10, K: 12, Q: 15, J: 20, wild: 4 },
  
  // Reel 4: Много вайлдов для "доезда" комбинаций
  { diamond: 2, gold: 3, silver: 5, A: 8,  K: 10, Q: 12, J: 15, wild: 5 },
  
  // Reel 5: Снова нет Вайлдов, чтобы не переплачивать за x5 комбинации
  { diamond: 1, gold: 2, silver: 4, A: 8,  K: 10, Q: 15, J: 20, wild: 0 },
];

// Функция перемешивания массива
function shuffleArray(array: string[]): string[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Генератор барабанов на основе весов
function generateReels(weights: Record<string, number>[]): string[][] {
  return weights.map(reelWeight => {
    const reelStrip: string[] = [];
    
    // Заполняем ленту нужным количеством каждого символа
    for (const [symbolName, count] of Object.entries(reelWeight)) {
      for (let i = 0; i < count; i++) {
        reelStrip.push(symbolName);
      }
    }
    
    // Перемешиваем ленту, чтобы символы шли вразнобой
    return shuffleArray(reelStrip);
  });
}

// Генерируем финальные ленты для конфига
export const REELS = generateReels(REEL_WEIGHTS);

export const CONFIG = {
  reelsCount: 5,
  rowsCount: 3,
  payType: 'lines' as PayType,     // ← Здесь менять режим: 'ways' или 'lines'
  defaultBet: 10,
  symbols: SYMBOLS,
  reels: REELS,
} as const;