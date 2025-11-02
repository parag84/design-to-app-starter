'use client';

import { TradingPattern } from '@/types/patterns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceDot,
  ReferenceLine,
} from 'recharts';

interface PatternChartProps {
  pattern: TradingPattern;
}

export default function PatternChart({ pattern }: PatternChartProps) {
  // Combine all data points with markers
  const chartData = pattern.priceData.map((point) => {
    const entry = pattern.entryPoints.find((e) => e.date === point.date);
    const exit = pattern.exitPoints.find((e) => e.date === point.date);
    const stopLoss = pattern.stopLoss?.find((s) => s.date === point.date);

    return {
      date: point.date.substring(5), // Show MM-DD
      price: point.price,
      entryPrice: entry?.price,
      exitPrice: exit?.price,
      stopLossPrice: stopLoss?.price,
    };
  });

  // Get min and max for Y-axis
  const prices = pattern.priceData.map((p) => p.price);
  const minPrice = Math.min(...prices) * 0.95;
  const maxPrice = Math.max(...prices) * 1.05;

  const getTypeColor = () => {
    if (pattern.type === 'bullish' || pattern.type === 'continuation') {
      return '#10b981';
    }
    return '#ef4444';
  };

  return (
    <div className="w-full h-[400px] bg-gray-900 rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="date"
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            domain={[minPrice, maxPrice]}
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#f3f4f6' }}
          />
          <Legend />

          <Line
            type="monotone"
            dataKey="price"
            stroke={getTypeColor()}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
            name="Price"
          />

          {/* Entry points */}
          {pattern.entryPoints.map((entry, idx) => {
            const dataPoint = chartData.find((d) => d.entryPrice === entry.price);
            if (!dataPoint) return null;

            return (
              <ReferenceDot
                key={`entry-${idx}`}
                x={dataPoint.date}
                y={entry.price}
                r={8}
                fill="#3b82f6"
                stroke="#ffffff"
                strokeWidth={2}
              />
            );
          })}

          {/* Exit points */}
          {pattern.exitPoints.map((exit, idx) => {
            const dataPoint = chartData.find((d) => d.exitPrice === exit.price);
            if (!dataPoint) return null;

            return (
              <ReferenceDot
                key={`exit-${idx}`}
                x={dataPoint.date}
                y={exit.price}
                r={8}
                fill="#10b981"
                stroke="#ffffff"
                strokeWidth={2}
              />
            );
          })}

          {/* Stop loss points */}
          {pattern.stopLoss?.map((stop, idx) => {
            return (
              <ReferenceLine
                key={`stop-${idx}`}
                y={stop.price}
                stroke="#ef4444"
                strokeDasharray="5 5"
                strokeWidth={2}
                label={{
                  value: 'Stop Loss',
                  position: 'right',
                  fill: '#ef4444',
                  fontSize: 12,
                }}
              />
            );
          })}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
