import { Win, SlotConfig, SymbolConfig } from '../types';

export class PayCalculator {
  private symbolMap: Map<string, SymbolConfig>;

  constructor(private config: SlotConfig) {
    this.symbolMap = new Map(this.config.symbols.map(s => [s.name, s]));
  }

  calculateWins(reels: string[][], bet: number): Win[] {
    return this.config.payType === 'ways' 
      ? this.calculateWaysWins(reels, bet)
      : this.calculateLinesWins(reels, bet);
  }

  // ==================== WAYS ====================
private calculateWaysWins(reels: string[][], bet: number): Win[] {
  const wins: Win[] = [];
  const rows = this.config.rowsCount;

  // Берем ВСЕ символы из конфига, у которых есть выплаты (игнорируем Wild как самостоятельную цель)
  const targetSymbols = this.config.symbols.filter(s => !s.isWild);

  // Идем по каждому возможному символу в игре
  for (const symbolConfig of targetSymbols) {
    const baseSymbol = symbolConfig.name;

    let ways = 1;           // текущий множитель путей
    let length = 0;         // длина цепочки
    const positions: number[][] = [];

    let canContinue = true;

    for (let reelIdx = 0; reelIdx < reels.length && canContinue; reelIdx++) {
      let matchesInReel = 0;
      const reelPositions: number[] = [];

      for (let row = 0; row < rows; row++) {
        const currentSymbol = reels[reelIdx][row];
        const currentSymConfig = this.symbolMap.get(currentSymbol);

        // Совпадение: либо мы нашли искомый символ, либо Wild
        if (currentSymbol === baseSymbol || currentSymConfig?.isWild === true) {
          matchesInReel++;
          reelPositions.push(row);
        }
      }

      if (matchesInReel > 0) {
        ways *= matchesInReel;
        length++;
        positions[reelIdx] = reelPositions;
      } else {
        // Нет ни символа, ни Вайлда - цепочка для этого символа прервана
        canContinue = false;
      }
    }

    if (length >= 3) {
      const multiplier = symbolConfig.payout[length as 3 | 4 | 5] || 0;
      const payout = multiplier * bet * ways;

      if (payout > 0) {
        // Собираем все позиции в плоский массив для подсветки на UI
        const flatPositions: number[][] = [];
        positions.forEach((pos, reel) => {
          pos.forEach(row => flatPositions.push([reel, row]));
        });

        wins.push({
          symbol: baseSymbol,
          count: length,
          positions: flatPositions,
          payout,
          type: 'way'
        });
      }
    }
  }

  return wins.sort((a, b) => b.payout - a.payout);
}

  // ==================== LINES ====================
  private calculateLinesWins(reels: string[][], bet: number): Win[] {
    const wins: Win[] = [];
    
    for (let row = 0; row < this.config.rowsCount; row++) {
      const baseSymbol = reels[0][row];
      const baseConfig = this.symbolMap.get(baseSymbol);
      if (!baseConfig) continue;

      let count = 1;
      const positions: number[][] = [[0, row]];

      for (let reel = 1; reel < this.config.reelsCount; reel++) {
        const currentSymbol = reels[reel][row];
        if (currentSymbol === baseSymbol || this.isWild(currentSymbol)) {
          count++;
          positions.push([reel, row]);
        } else {
          break;
        }
      }

      if (count >= 3) {
        const multiplier = baseConfig.payout[count as 3 | 4 | 5] || 0;
        const payout = multiplier * bet;

        if (payout > 0) {
          wins.push({
            symbol: baseSymbol,
            count,
            positions,
            payout,
            type: 'line'
          });
        }
      }
    }

    return wins.sort((a, b) => b.payout - a.payout);
  }

  private isWild(symbolName: string): boolean {
    return this.symbolMap.get(symbolName)?.isWild === true;
  }
}