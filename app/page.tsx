'use client';

import { useState } from 'react';
import { tradingPatterns } from '@/data/patterns';
import { PatternCategory } from '@/types/patterns';
import PatternCard from '@/components/PatternCard';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<PatternCategory>('all');

  const filteredPatterns = tradingPatterns.filter((pattern) => {
    if (selectedCategory === 'all') return true;
    return pattern.type === selectedCategory;
  });

  const categories: { value: PatternCategory; label: string; count: number }[] = [
    {
      value: 'all',
      label: 'All Patterns',
      count: tradingPatterns.length,
    },
    {
      value: 'bullish',
      label: 'Bullish',
      count: tradingPatterns.filter((p) => p.type === 'bullish').length,
    },
    {
      value: 'bearish',
      label: 'Bearish',
      count: tradingPatterns.filter((p) => p.type === 'bearish').length,
    },
    {
      value: 'continuation',
      label: 'Continuation',
      count: tradingPatterns.filter((p) => p.type === 'continuation').length,
    },
    {
      value: 'reversal',
      label: 'Reversal',
      count: tradingPatterns.filter((p) => p.type === 'reversal').length,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Swing Trading Patterns
              </h1>
              <p className="text-gray-400">
                Interactive patterns with entry and exit points for successful swing trading
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Patterns</p>
                <p className="text-2xl font-bold text-white">{tradingPatterns.length}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category.value
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {category.label}
                <span className="ml-2 text-xs opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Pattern Grid */}
        <div className="space-y-8">
          {filteredPatterns.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No patterns found in this category</p>
            </div>
          ) : (
            filteredPatterns.map((pattern) => (
              <PatternCard key={pattern.id} pattern={pattern} />
            ))
          )}
        </div>

        {/* Legend */}
        <div className="mt-12 bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold text-white mb-4">Chart Legend</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white"></div>
              <span className="text-gray-300">Entry Point - Where to enter the trade</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
              <span className="text-gray-300">Exit Point - Where to take profit</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-0.5 w-8 bg-red-500" style={{ borderTop: '2px dashed' }}></div>
              <span className="text-gray-300">Stop Loss - Risk management level</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-400">
              <strong className="text-white">Note:</strong> All patterns shown are educational examples.
              Success rates are historical averages. Always perform your own analysis and risk management
              before entering any trades.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-700 bg-gray-900/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Educational swing trading patterns • Not financial advice
          </p>
        </div>
      </footer>
    </main>
  );
}
