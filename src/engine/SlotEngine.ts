// src/engine/SlotEngine.ts
import { CONFIG } from '../config/config';
import { SpinResult, Win, SlotConfig } from '../types';
import { PayCalculator } from './PayCalculator';

export class SlotEngine {
  private config: SlotConfig;
  private payCalculator: PayCalculator;

  constructor() {
    this.config = CONFIG;
    this.payCalculator = new PayCalculator(this.config);
  }

  spin(bet: number = this.config.defaultBet): SpinResult {
    const reels: string[][] = this.generateReels();

    const wins = this.payCalculator.calculateWins(reels, bet);
    const totalWin = wins.reduce((sum, win) => sum + win.payout, 0);

    return {
      reels,
      wins,
      totalWin,
      bet
    };
  }

  private generateReels(): string[][] {
    const reels: string[][] = [];

    for (let i = 0; i < this.config.reelsCount; i++) {
      const reelSymbols: string[] = [];
      
      for (let j = 0; j < this.config.rowsCount; j++) {
        const randomIndex = Math.floor(Math.random() * this.config.reels[i].length);
        reelSymbols.push(this.config.reels[i][randomIndex]);
      }
      
      reels.push(reelSymbols);
    }

    return reels;
  }

printSpin(result: SpinResult): void {
  console.log('\n🎰 === SLOT SPIN RESULT === 🎰\n');

  const displayReels = result.reels.map(reel =>
    reel.map(symbol => {
      const sym = this.config.symbols.find(s => s.name === symbol);
      return sym ? sym.displayName : symbol;
    })
  );

  const CELL_WIDTH = 10;
  const TOTAL_WIDTH = CELL_WIDTH * 5 + 4;

  console.log('┌' + '─'.repeat(TOTAL_WIDTH) + '┐');

  for (let row = 0; row < this.config.rowsCount; row++) {
    let line = '│';

    for (let col = 0; col < this.config.reelsCount; col++) {
      let symbol = displayReels[col][row];

      const visualLength = symbol.length;
      const paddingLeft = Math.floor((CELL_WIDTH - visualLength) / 2);
      const paddingRight = CELL_WIDTH - visualLength - paddingLeft;

      line += ' '.repeat(paddingLeft) + symbol + ' '.repeat(paddingRight) + '│';
    }

    console.log(line);
  }

  console.log('└' + '─'.repeat(TOTAL_WIDTH) + '┘');

  console.log('');
  console.log(` Bet        : ${result.bet}`);
  console.log(` Total Win  : ${result.totalWin}`);

  if (result.wins.length > 0) {
    console.log('\n🎉 Wins:');
    result.wins.forEach((win, i) => {
      const sym = this.config.symbols.find(s => s.name === win.symbol)?.displayName || win.symbol;
      console.log(`  ${i + 1}. ${sym} x${win.count} → +${win.payout}`);
    });
  } else {
    console.log('\n😔 No wins this time');
  }

  console.log('\n' + '═'.repeat(60) + '\n');
}
}