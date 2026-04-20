import { SlotEngine } from './engine/SlotEngine';

const engine = new SlotEngine();

console.log('🎰 Запуск слот-машины...\n');

// Для теста крутим 1 спин (можно поставить 5 или 10)
for (let i = 0; i < 1; i++) {
  const result = engine.spin(10);
  engine.printSpin(result);
}