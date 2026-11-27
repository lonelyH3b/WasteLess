/// <reference types="jest" />
import { optimizeCuts } from '../src/utils/cutting';

describe('optimizeCuts', () => {
  it('packs cuts into one stock when they fit', () => {
    const res = optimizeCuts(100, 0, [{ length: 30, quantity: 3 }]);
    expect(res.stocks.length).toBe(1);
    expect(res.stocks[0].cuts).toEqual([30, 30, 30]);
    expect(res.totalWaste).toBe(10);
  });

  it('uses multiple stocks when needed', () => {
    const res = optimizeCuts(100, 0, [{ length: 60, quantity: 2 }]);
    expect(res.stocks.length).toBe(2);
  });

  it('accounts for kerf between cuts', () => {
    const res = optimizeCuts(100, 5, [{ length: 48, quantity: 2 }]);
    // 48 + 5 + 48 = 101 > 100, so two stocks
    expect(res.stocks.length).toBe(2);
  });

  it('marks cuts longer than stock as unplaced', () => {
    const res = optimizeCuts(100, 0, [{ length: 120, quantity: 1 }]);
    expect(res.stocks.length).toBe(0);
    expect(res.unplaced).toEqual([120]);
  });
});
