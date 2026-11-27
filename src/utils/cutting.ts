export interface CutRequest {
  length: number;
  quantity: number;
}

export interface StockLayout {
  cuts: number[];
  used: number;
  waste: number;
}

export interface OptimizationResult {
  stockLength: number;
  kerf: number;
  stocks: StockLayout[];
  unplaced: number[];
  totalWaste: number;
}

export function optimizeCuts(
  stockLength: number,
  kerf: number,
  cuts: CutRequest[],
): OptimizationResult {
  const pieces: number[] = [];
  for (const cut of cuts) {
    if (cut.length <= 0 || cut.quantity <= 0) continue;
    for (let i = 0; i < cut.quantity; i++) pieces.push(cut.length);
  }
  // Sort descending for best-fit decreasing.
  pieces.sort((a, b) => b - a);

  const stocks: StockLayout[] = [];
  const unplaced: number[] = [];

  for (const piece of pieces) {
    if (piece > stockLength) {
      unplaced.push(piece);
      continue;
    }

    let bestIndex = -1;
    let bestLeftover = Infinity;
    for (let i = 0; i < stocks.length; i++) {
      const stock = stocks[i];
      const kerfCost = stock.cuts.length > 0 ? kerf : 0;
      const newUsed = stock.used + kerfCost + piece;
      if (newUsed <= stockLength) {
        const leftover = stockLength - newUsed;
        if (leftover < bestLeftover) {
          bestLeftover = leftover;
          bestIndex = i;
        }
      }
    }

    if (bestIndex >= 0) {
      const stock = stocks[bestIndex];
      const kerfCost = stock.cuts.length > 0 ? kerf : 0;
      stock.cuts.push(piece);
      stock.used += kerfCost + piece;
      stock.waste = stockLength - stock.used;
    } else {
      stocks.push({ cuts: [piece], used: piece, waste: stockLength - piece });
    }
  }

  const totalWaste = stocks.reduce((sum, s) => sum + s.waste, 0);
  return { stockLength, kerf, stocks, unplaced, totalWaste };
}
