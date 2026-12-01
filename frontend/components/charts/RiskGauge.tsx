'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

interface RiskGaugeProps {
  score: number;
  label?: string;
}

export default function RiskGauge({ score, label = "Risk Score" }: RiskGaugeProps) {
  // Normalize score between 0-100
  const normalizedScore = Math.min(Math.max(score, 0), 100);
  
  const getColor = (s: number) => {
    if (s <= 33) return '#10b981'; // emerald-500
    if (s <= 66) return '#f59e0b'; // amber-500
    return '#ef4444'; // red-500
  };

  const getLabel = (s: number) => {
    if (s <= 33) return 'Low Risk';
    if (s <= 66) return 'Medium Risk';
    return 'High Risk';
  };

  const color = getColor(normalizedScore);
  const textLabel = getLabel(normalizedScore);
  
  // Data for semi-circle
  const data = [
    { name: 'Score', value: normalizedScore, color: color },
    { name: 'Remaining', value: 100 - normalizedScore, color: '#334155' } // slate-700
  ];

  return (
    <div className="flex flex-col items-center justify-center relative h-[200px] w-[200px]">
      <div className="absolute inset-0 flex flex-col items-center justify-center top-12">
        <span className="text-4xl font-bold text-white">{normalizedScore}</span>
        <span className="text-xs font-medium text-slate-400 mt-1">{label}</span>
        <span className={cn("text-sm font-semibold mt-1", 
          normalizedScore <= 33 ? "text-emerald-500" :
          normalizedScore <= 66 ? "text-amber-500" : "text-red-500"
        )}>
          {textLabel}
        </span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="75%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
            isAnimationActive={true}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
