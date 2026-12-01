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
  Cell,
  ReferenceLine
} from 'recharts';
import { FeatureContribution } from '@/types';
import { cn } from '@/lib/utils';

interface FeatureContributionChartProps {
  features: FeatureContribution[];
}

export default function FeatureContributionChart({ features }: FeatureContributionChartProps) {
  // Sort by absolute impact descending
  const sortedFeatures = [...features].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const feature = payload[0].payload as FeatureContribution;
      return (
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg shadow-xl text-sm z-50">
          <p className="font-semibold text-white mb-1">{feature.feature}</p>
          <p className="text-slate-300 text-xs mb-2 max-w-[200px]">{feature.description}</p>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Impact:</span>
            <span className={cn("font-semibold", feature.impact >= 0 ? "text-emerald-500" : "text-red-500")}>
              {feature.impact > 0 ? '+' : ''}{feature.impact.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs mt-1">
            <span className="text-slate-400">Importance:</span>
            <span className={cn(
              "px-1.5 py-0.5 rounded text-[10px] font-medium uppercase",
              feature.importance === 'high' ? "bg-emerald-500/20 text-emerald-500" :
              feature.importance === 'medium' ? "bg-amber-500/20 text-amber-500" :
              "bg-slate-500/20 text-slate-400"
            )}>
              {feature.importance}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={sortedFeatures} 
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} opacity={0.5} />
          <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis 
            dataKey="feature" 
            type="category" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
            width={120}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#334155', opacity: 0.2 }} />
          <ReferenceLine x={0} stroke="#64748b" />
          <Bar dataKey="impact" radius={[0, 4, 4, 0]} barSize={18}>
            {sortedFeatures.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.impact >= 0 ? '#10b981' : '#ef4444'} 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
