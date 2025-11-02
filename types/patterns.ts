export interface PricePoint {
  date: string;
  price: number;
  volume?: number;
}

export interface EntryExitPoint {
  date: string;
  price: number;
  type: 'entry' | 'exit' | 'stop-loss';
  reason: string;
}

export interface TradingPattern {
  id: string;
  name: string;
  type: 'bullish' | 'bearish' | 'continuation' | 'reversal';
  description: string;
  priceData: PricePoint[];
  entryPoints: EntryExitPoint[];
  exitPoints: EntryExitPoint[];
  stopLoss?: EntryExitPoint[];
  targetProfit: number; // percentage
  riskReward: number;
  successRate: number; // percentage
  timeframe: string;
}

export type PatternCategory = 'all' | 'bullish' | 'bearish' | 'continuation' | 'reversal';
