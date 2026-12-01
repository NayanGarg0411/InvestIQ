'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

interface SentimentData {
  date: string;
  sentimentScore: number;
}

interface SentimentChartProps {
  data: SentimentData[];
}

export default function SentimentChart({ data }: SentimentChartProps) {
  const formatXAxis = (tickItem: string) => {
    const date = new Date(tickItem);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const score = payload[0].value as number;
      return (
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg shadow-xl text-sm">
          <p className="text-slate-400">{new Date(label).toLocaleDateString()}</p>
          <p className="font-semibold flex items-center gap-2">
            Sentiment: 
            <span className={score >= 0 ? "text-emerald-500" : "text-red-500"}>
              {score > 0 ? '+' : ''}{score.toFixed(2)}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Create gradient that changes at 0
  const gradientOffset = () => {
    const dataMax = Math.max(...data.map((i) => i.sentimentScore));
    const dataMin = Math.min(...data.map((i) => i.sentimentScore));

    if (dataMax <= 0) {
      return 0;
    }
    if (dataMin >= 0) {
      return 1;
    }

    return dataMax / (dataMax - dataMin);
  };

  const off = gradientOffset();

  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatXAxis} 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            minTickGap={20}
          />
          <YAxis 
            domain={[-1, 1]}
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#64748b', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <ReferenceLine y={0} stroke="#64748b" strokeOpacity={0.8} />
          <defs>
            <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset={off} stopColor="#10b981" stopOpacity={0.8} />
              <stop offset={off} stopColor="#ef4444" stopOpacity={0.8} />
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="sentimentScore" 
            stroke="url(#splitColor)" 
            fill="url(#splitColor)" 
            fillOpacity={0.3}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
