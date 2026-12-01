'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { PricePoint } from '@/types';
import { cn, formatCurrency, formatLargeNumber } from '@/lib/utils';

interface PriceChartProps {
  data: PricePoint[];
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

const RANGES = ['1D', '1W', '1M', '3M', '6M', '1Y', '3Y', '5Y'];

export default function PriceChart({ data, timeRange, onTimeRangeChange }: PriceChartProps) {
  const isPositive = data.length > 1 && data[data.length - 1].close >= data[0].close;
  const strokeColor = isPositive ? '#10b981' : '#ef4444'; // emerald-500 or red-500
  const fillColor = isPositive ? 'url(#colorPositive)' : 'url(#colorNegative)';

  const formatXAxis = (tickItem: string) => {
    const date = new Date(tickItem);
    if (timeRange === '1D') return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (['1W', '1M'].includes(timeRange)) return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    return date.toLocaleDateString([], { month: 'short', year: '2-digit' });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload as PricePoint;
      return (
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg shadow-xl text-sm">
          <p className="text-slate-400 mb-2">{new Date(label).toLocaleString()}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            <span className="text-slate-400">Close:</span>
            <span className="font-semibold text-white">{formatCurrency(dataPoint.close)}</span>
            <span className="text-slate-400">Open:</span>
            <span className="font-semibold text-white">{formatCurrency(dataPoint.open)}</span>
            <span className="text-slate-400">High:</span>
            <span className="font-semibold text-white">{formatCurrency(dataPoint.high)}</span>
            <span className="text-slate-400">Low:</span>
            <span className="font-semibold text-white">{formatCurrency(dataPoint.low)}</span>
            <span className="text-slate-400">Volume:</span>
            <span className="font-semibold text-white">{formatLargeNumber(dataPoint.volume)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full flex flex-col space-y-4">
      <div className="flex flex-wrap gap-2">
        {RANGES.map((range) => (
          <button
            key={range}
            onClick={() => onTimeRangeChange(range)}
            className={cn(
              "px-3 py-1 text-xs font-medium rounded-full transition-colors",
              timeRange === range
                ? "bg-emerald-500 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            )}
          >
            {range}
          </button>
        ))}
      </div>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxis} 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              minTickGap={30}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              tickFormatter={(val) => `$${val}`} 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              orientation="right"
              width={60}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#64748b', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Area 
              type="monotone" 
              dataKey="close" 
              stroke={strokeColor} 
              fillOpacity={1} 
              fill={fillColor} 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
