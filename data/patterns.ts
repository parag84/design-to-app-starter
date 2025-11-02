import { TradingPattern } from '@/types/patterns';

export const tradingPatterns: TradingPattern[] = [
  {
    id: 'bull-flag',
    name: 'Bull Flag',
    type: 'continuation',
    description: 'A bullish continuation pattern that forms after a strong upward move, followed by a consolidation period. Entry on breakout above flag resistance.',
    timeframe: '1-3 weeks',
    targetProfit: 15,
    riskReward: 3,
    successRate: 68,
    priceData: [
      { date: '2024-01-01', price: 100 },
      { date: '2024-01-02', price: 105 },
      { date: '2024-01-03', price: 110 },
      { date: '2024-01-04', price: 115 },
      { date: '2024-01-05', price: 120 },
      { date: '2024-01-06', price: 118 },
      { date: '2024-01-07', price: 116 },
      { date: '2024-01-08', price: 117 },
      { date: '2024-01-09', price: 115 },
      { date: '2024-01-10', price: 116.5 },
      { date: '2024-01-11', price: 114 },
      { date: '2024-01-12', price: 115.5 },
      { date: '2024-01-13', price: 121 },
      { date: '2024-01-14', price: 125 },
      { date: '2024-01-15', price: 128 },
      { date: '2024-01-16', price: 132 },
      { date: '2024-01-17', price: 138 },
    ],
    entryPoints: [
      { date: '2024-01-13', price: 121, type: 'entry', reason: 'Breakout above flag resistance with increased volume' }
    ],
    exitPoints: [
      { date: '2024-01-17', price: 138, type: 'exit', reason: 'Target reached (flagpole length projection)' }
    ],
    stopLoss: [
      { date: '2024-01-13', price: 112, type: 'stop-loss', reason: 'Below flag support' }
    ],
  },
  {
    id: 'double-bottom',
    name: 'Double Bottom',
    type: 'reversal',
    description: 'A bullish reversal pattern forming after a downtrend. Two distinct lows at similar price levels with a peak in between. Entry on breakout above neckline.',
    timeframe: '2-4 weeks',
    targetProfit: 20,
    riskReward: 4,
    successRate: 72,
    priceData: [
      { date: '2024-02-01', price: 150 },
      { date: '2024-02-02', price: 145 },
      { date: '2024-02-03', price: 140 },
      { date: '2024-02-04', price: 135 },
      { date: '2024-02-05', price: 132 },
      { date: '2024-02-06', price: 130 },
      { date: '2024-02-07', price: 134 },
      { date: '2024-02-08', price: 138 },
      { date: '2024-02-09', price: 142 },
      { date: '2024-02-10', price: 140 },
      { date: '2024-02-11', price: 136 },
      { date: '2024-02-12', price: 132 },
      { date: '2024-02-13', price: 130 },
      { date: '2024-02-14', price: 133 },
      { date: '2024-02-15', price: 137 },
      { date: '2024-02-16', price: 140 },
      { date: '2024-02-17', price: 143 },
      { date: '2024-02-18', price: 147 },
      { date: '2024-02-19', price: 151 },
      { date: '2024-02-20', price: 156 },
    ],
    entryPoints: [
      { date: '2024-02-17', price: 143, type: 'entry', reason: 'Breakout above neckline at 142' }
    ],
    exitPoints: [
      { date: '2024-02-20', price: 156, type: 'exit', reason: 'Target reached (neckline + distance from low)' }
    ],
    stopLoss: [
      { date: '2024-02-17', price: 128, type: 'stop-loss', reason: 'Below second bottom' }
    ],
  },
  {
    id: 'head-shoulders',
    name: 'Head and Shoulders',
    type: 'reversal',
    description: 'A bearish reversal pattern with three peaks - the middle (head) being highest, flanked by two lower peaks (shoulders). Entry on neckline breakdown.',
    timeframe: '3-5 weeks',
    targetProfit: 18,
    riskReward: 3.5,
    successRate: 75,
    priceData: [
      { date: '2024-03-01', price: 200 },
      { date: '2024-03-02', price: 205 },
      { date: '2024-03-03', price: 210 },
      { date: '2024-03-04', price: 208 },
      { date: '2024-03-05', price: 204 },
      { date: '2024-03-06', price: 206 },
      { date: '2024-03-07', price: 210 },
      { date: '2024-03-08', price: 215 },
      { date: '2024-03-09', price: 220 },
      { date: '2024-03-10', price: 216 },
      { date: '2024-03-11', price: 210 },
      { date: '2024-03-12', price: 205 },
      { date: '2024-03-13', price: 208 },
      { date: '2024-03-14', price: 212 },
      { date: '2024-03-15', price: 210 },
      { date: '2024-03-16', price: 206 },
      { date: '2024-03-17', price: 202 },
      { date: '2024-03-18', price: 196 },
      { date: '2024-03-19', price: 190 },
      { date: '2024-03-20', price: 184 },
    ],
    entryPoints: [
      { date: '2024-03-17', price: 202, type: 'entry', reason: 'Breakdown below neckline at 204' }
    ],
    exitPoints: [
      { date: '2024-03-20', price: 184, type: 'exit', reason: 'Target reached (neckline - head height)' }
    ],
    stopLoss: [
      { date: '2024-03-17', price: 213, type: 'stop-loss', reason: 'Above right shoulder' }
    ],
  },
  {
    id: 'cup-handle',
    name: 'Cup and Handle',
    type: 'continuation',
    description: 'A bullish continuation pattern resembling a tea cup. A rounded bottom (cup) followed by a small downward drift (handle). Entry on handle breakout.',
    timeframe: '4-8 weeks',
    targetProfit: 25,
    riskReward: 4.5,
    successRate: 70,
    priceData: [
      { date: '2024-04-01', price: 180 },
      { date: '2024-04-03', price: 175 },
      { date: '2024-04-05', price: 168 },
      { date: '2024-04-07', price: 162 },
      { date: '2024-04-09', price: 158 },
      { date: '2024-04-11', price: 156 },
      { date: '2024-04-13', price: 158 },
      { date: '2024-04-15', price: 162 },
      { date: '2024-04-17', price: 168 },
      { date: '2024-04-19', price: 172 },
      { date: '2024-04-21', price: 176 },
      { date: '2024-04-23', price: 179 },
      { date: '2024-04-25', price: 177 },
      { date: '2024-04-27', price: 174 },
      { date: '2024-04-29', price: 176 },
      { date: '2024-05-01', price: 178 },
      { date: '2024-05-03', price: 182 },
      { date: '2024-05-05', price: 188 },
      { date: '2024-05-07', price: 195 },
      { date: '2024-05-09', price: 203 },
      { date: '2024-05-11', price: 210 },
    ],
    entryPoints: [
      { date: '2024-05-03', price: 182, type: 'entry', reason: 'Breakout above handle and cup rim at 180' }
    ],
    exitPoints: [
      { date: '2024-05-11', price: 210, type: 'exit', reason: 'Target reached (cup depth added to breakout)' }
    ],
    stopLoss: [
      { date: '2024-05-03', price: 172, type: 'stop-loss', reason: 'Below handle low' }
    ],
  },
  {
    id: 'ascending-triangle',
    name: 'Ascending Triangle',
    type: 'continuation',
    description: 'A bullish continuation pattern with a flat upper resistance and rising lower support. Shows increasing buying pressure. Entry on resistance breakout.',
    timeframe: '2-4 weeks',
    targetProfit: 16,
    riskReward: 3.2,
    successRate: 73,
    priceData: [
      { date: '2024-06-01', price: 140 },
      { date: '2024-06-02', price: 145 },
      { date: '2024-06-03', price: 150 },
      { date: '2024-06-04', price: 148 },
      { date: '2024-06-05', price: 144 },
      { date: '2024-06-06', price: 146 },
      { date: '2024-06-07', price: 150 },
      { date: '2024-06-08', price: 149 },
      { date: '2024-06-09', price: 147 },
      { date: '2024-06-10', price: 148 },
      { date: '2024-06-11', price: 150 },
      { date: '2024-06-12', price: 149.5 },
      { date: '2024-06-13', price: 148.5 },
      { date: '2024-06-14', price: 149 },
      { date: '2024-06-15', price: 151 },
      { date: '2024-06-16', price: 154 },
      { date: '2024-06-17', price: 158 },
      { date: '2024-06-18', price: 162 },
      { date: '2024-06-19', price: 166 },
    ],
    entryPoints: [
      { date: '2024-06-15', price: 151, type: 'entry', reason: 'Breakout above resistance at 150 with volume' }
    ],
    exitPoints: [
      { date: '2024-06-19', price: 166, type: 'exit', reason: 'Target reached (triangle height added to breakout)' }
    ],
    stopLoss: [
      { date: '2024-06-15', price: 146, type: 'stop-loss', reason: 'Below recent support' }
    ],
  },
  {
    id: 'bear-flag',
    name: 'Bear Flag',
    type: 'continuation',
    description: 'A bearish continuation pattern after a sharp decline. Brief consolidation upward before continuation. Entry on breakdown below flag support.',
    timeframe: '1-2 weeks',
    targetProfit: 14,
    riskReward: 2.8,
    successRate: 65,
    priceData: [
      { date: '2024-07-01', price: 200 },
      { date: '2024-07-02', price: 195 },
      { date: '2024-07-03', price: 188 },
      { date: '2024-07-04', price: 182 },
      { date: '2024-07-05', price: 175 },
      { date: '2024-07-06', price: 178 },
      { date: '2024-07-07', price: 182 },
      { date: '2024-07-08', price: 180 },
      { date: '2024-07-09', price: 183 },
      { date: '2024-07-10', price: 181 },
      { date: '2024-07-11', price: 179 },
      { date: '2024-07-12', price: 181.5 },
      { date: '2024-07-13', price: 173 },
      { date: '2024-07-14', price: 168 },
      { date: '2024-07-15', price: 162 },
      { date: '2024-07-16', price: 156 },
      { date: '2024-07-17', price: 150 },
    ],
    entryPoints: [
      { date: '2024-07-13', price: 173, type: 'entry', reason: 'Breakdown below flag support at 177 (short entry)' }
    ],
    exitPoints: [
      { date: '2024-07-17', price: 150, type: 'exit', reason: 'Target reached (flagpole length projection)' }
    ],
    stopLoss: [
      { date: '2024-07-13', price: 184, type: 'stop-loss', reason: 'Above flag resistance' }
    ],
  },
  {
    id: 'falling-wedge',
    name: 'Falling Wedge',
    type: 'reversal',
    description: 'A bullish reversal pattern with converging trendlines sloping downward. Shows weakening selling pressure. Entry on upper trendline breakout.',
    timeframe: '3-6 weeks',
    targetProfit: 22,
    riskReward: 4.2,
    successRate: 71,
    priceData: [
      { date: '2024-08-01', price: 160 },
      { date: '2024-08-03', price: 156 },
      { date: '2024-08-05', price: 154 },
      { date: '2024-08-07', price: 152 },
      { date: '2024-08-09', price: 154 },
      { date: '2024-08-11', price: 151 },
      { date: '2024-08-13', price: 150 },
      { date: '2024-08-15', price: 152 },
      { date: '2024-08-17', price: 151 },
      { date: '2024-08-19', price: 152.5 },
      { date: '2024-08-21', price: 153 },
      { date: '2024-08-23', price: 154 },
      { date: '2024-08-25', price: 156 },
      { date: '2024-08-27', price: 160 },
      { date: '2024-08-29', price: 165 },
      { date: '2024-08-31', price: 172 },
      { date: '2024-09-02', price: 178 },
      { date: '2024-09-04', price: 185 },
    ],
    entryPoints: [
      { date: '2024-08-27', price: 160, type: 'entry', reason: 'Breakout above upper wedge trendline with volume surge' }
    ],
    exitPoints: [
      { date: '2024-09-04', price: 185, type: 'exit', reason: 'Target reached (wedge height added to breakout point)' }
    ],
    stopLoss: [
      { date: '2024-08-27', price: 151, type: 'stop-loss', reason: 'Below wedge support' }
    ],
  },
  {
    id: 'rising-wedge',
    name: 'Rising Wedge',
    type: 'reversal',
    description: 'A bearish reversal pattern with converging trendlines sloping upward. Shows weakening buying pressure despite higher prices. Entry on lower trendline breakdown.',
    timeframe: '3-5 weeks',
    targetProfit: 19,
    riskReward: 3.8,
    successRate: 69,
    priceData: [
      { date: '2024-09-05', price: 120 },
      { date: '2024-09-07', price: 124 },
      { date: '2024-09-09', price: 126 },
      { date: '2024-09-11', price: 125 },
      { date: '2024-09-13', price: 127 },
      { date: '2024-09-15', price: 130 },
      { date: '2024-09-17', price: 129 },
      { date: '2024-09-19', price: 131 },
      { date: '2024-09-21', price: 133 },
      { date: '2024-09-23', price: 132 },
      { date: '2024-09-25', price: 133.5 },
      { date: '2024-09-27', price: 134 },
      { date: '2024-09-29', price: 133 },
      { date: '2024-10-01', price: 128 },
      { date: '2024-10-03', price: 122 },
      { date: '2024-10-05', price: 116 },
      { date: '2024-10-07', price: 110 },
      { date: '2024-10-09', price: 105 },
    ],
    entryPoints: [
      { date: '2024-10-01', price: 128, type: 'entry', reason: 'Breakdown below lower wedge trendline (short entry)' }
    ],
    exitPoints: [
      { date: '2024-10-09', price: 105, type: 'exit', reason: 'Target reached (wedge height subtracted from breakdown)' }
    ],
    stopLoss: [
      { date: '2024-10-01', price: 135, type: 'stop-loss', reason: 'Above wedge resistance' }
    ],
  },
];
