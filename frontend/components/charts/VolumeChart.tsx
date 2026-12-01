'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { PricePoint } from '@/types';
import { formatLargeNumber } from '@/lib/utils';

interface VolumeChartProps {
  data: PricePoint[];
}

export default function VolumeChart({ data }: VolumeChartProps) {
  const formatXAxis = (tickItem: string) => {
    const date = new Date(tickItem);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload as PricePoint;
      return (
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg shadow-xl text-sm">
          <p className="text-slate-400">{new Date(label).toLocaleDateString()}</p>
          <p className="font-semibold text-white">Vol: {formatLargeNumber(dataPoint.volume)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[150px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatXAxis} 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            hide
          />
          <YAxis 
            tickFormatter={(val) => formatLargeNumber(val)} 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            orientation="right"
            width={60}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#334155', opacity: 0.4 }} />
          <Bar dataKey="volume" radius={[2, 2, 0, 0]}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.close >= entry.open ? '#10b981' : '#ef4444'} 
                fillOpacity={0.8}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
