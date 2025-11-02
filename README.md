# Swing Trading Patterns App

An interactive web application that displays common swing trading patterns with clearly marked entry points, exit points, and stop-loss levels. Perfect for traders learning technical analysis and pattern recognition.

## Features

- **8 Common Trading Patterns**: Bull Flag, Double Bottom, Head and Shoulders, Cup and Handle, Ascending Triangle, Bear Flag, Falling Wedge, and Rising Wedge
- **Interactive Charts**: Visualize price movements with Recharts
- **Entry/Exit Points**: Clear markers showing optimal entry and exit positions
- **Stop Loss Levels**: Risk management indicators on each pattern
- **Pattern Filtering**: Filter by pattern type (Bullish, Bearish, Continuation, Reversal)
- **Pattern Details**: Success rates, risk/reward ratios, timeframes, and target profits
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Theme**: Easy on the eyes for extended trading sessions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Runtime**: Node.js

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd design-to-app-starter
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Pattern Types

### Bullish Patterns
- Patterns that indicate potential upward price movement
- Examples: Double Bottom, Falling Wedge

### Bearish Patterns
- Patterns that indicate potential downward price movement
- Examples: Head and Shoulders, Rising Wedge

### Continuation Patterns
- Patterns that suggest the current trend will continue
- Examples: Bull Flag, Bear Flag, Ascending Triangle

### Reversal Patterns
- Patterns that indicate a potential trend reversal
- Examples: Double Bottom, Head and Shoulders

## How to Use

1. **Browse Patterns**: Scroll through the list of trading patterns
2. **Filter**: Use the category buttons to filter by pattern type
3. **Analyze**: Study each chart to understand the pattern formation
4. **Learn Entry/Exit**: Blue dots show entry points, green dots show exit points
5. **Risk Management**: Red dashed lines indicate stop-loss levels

## Pattern Information

Each pattern card includes:
- **Chart Visualization**: Price movement over time
- **Entry Points**: Optimal positions to enter the trade
- **Exit Points**: Target profit levels
- **Stop Loss**: Risk management levels
- **Timeframe**: Expected pattern duration
- **Target Profit**: Expected profit percentage
- **Risk/Reward Ratio**: Risk to reward ratio
- **Success Rate**: Historical success percentage

## Disclaimer

**This application is for educational purposes only.** The patterns and data shown are examples and should not be considered financial advice. Always:
- Conduct your own research
- Practice proper risk management
- Never invest more than you can afford to lose
- Consider consulting with a financial advisor

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── PatternCard.tsx
│   └── PatternChart.tsx
├── data/
│   └── patterns.ts
├── types/
│   └── patterns.ts
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Contributing

Contributions are welcome! Feel free to:
- Add new trading patterns
- Improve visualizations
- Enhance the UI/UX
- Fix bugs
- Add new features

## License

MIT License - feel free to use this project for learning and development.

## Acknowledgments

- Trading pattern data based on common technical analysis principles
- Chart library provided by Recharts
- Built with Next.js and Tailwind CSS