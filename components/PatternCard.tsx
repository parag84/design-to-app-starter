'use client';

import { TradingPattern } from '@/types/patterns';
import PatternChart from './PatternChart';

interface PatternCardProps {
  pattern: TradingPattern;
}

export default function PatternCard({ pattern }: PatternCardProps) {
  const getTypeBadgeColor = () => {
    switch (pattern.type) {
      case 'bullish':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'bearish':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'continuation':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'reversal':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {pattern.name}
            </h3>
            <p className="text-gray-400 text-sm">{pattern.description}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeBadgeColor()}`}
          >
            {pattern.type.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="p-6">
        <PatternChart pattern={pattern} />
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-900/50">
        <div>
          <p className="text-xs text-gray-500 uppercase mb-1">Timeframe</p>
          <p className="text-white font-semibold">{pattern.timeframe}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase mb-1">Target Profit</p>
          <p className="text-green-400 font-semibold">+{pattern.targetProfit}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase mb-1">Risk/Reward</p>
          <p className="text-blue-400 font-semibold">{pattern.riskReward}:1</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase mb-1">Success Rate</p>
          <p className="text-purple-400 font-semibold">{pattern.successRate}%</p>
        </div>
      </div>

      {/* Entry/Exit Points */}
      <div className="p-6 space-y-4">
        {/* Entry Points */}
        <div>
          <h4 className="text-sm font-semibold text-blue-400 mb-2 flex items-center">
            <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
            Entry Points
          </h4>
          {pattern.entryPoints.map((entry, idx) => (
            <div key={idx} className="ml-5 text-sm text-gray-300">
              <span className="font-mono text-white">${entry.price.toFixed(2)}</span>
              {' - '}
              <span className="text-gray-400">{entry.reason}</span>
            </div>
          ))}
        </div>

        {/* Exit Points */}
        <div>
          <h4 className="text-sm font-semibold text-green-400 mb-2 flex items-center">
            <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
            Exit Points
          </h4>
          {pattern.exitPoints.map((exit, idx) => (
            <div key={idx} className="ml-5 text-sm text-gray-300">
              <span className="font-mono text-white">${exit.price.toFixed(2)}</span>
              {' - '}
              <span className="text-gray-400">{exit.reason}</span>
            </div>
          ))}
        </div>

        {/* Stop Loss */}
        {pattern.stopLoss && pattern.stopLoss.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center">
              <span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span>
              Stop Loss
            </h4>
            {pattern.stopLoss.map((stop, idx) => (
              <div key={idx} className="ml-5 text-sm text-gray-300">
                <span className="font-mono text-white">${stop.price.toFixed(2)}</span>
                {' - '}
                <span className="text-gray-400">{stop.reason}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
