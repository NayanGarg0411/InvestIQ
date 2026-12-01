"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { formatCurrency, formatPercent } from "@/lib/utils";

interface SectorData {
  sector: string;
  value: number;
  percentage: number;
}

interface Props {
  data: SectorData[];
  totalValue: number;
}

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6", "#f43f5e", "#6366f1"];

export default function PortfolioAllocation({ data, totalValue }: Props) {
  return (
    <div className="w-full h-full min-h-[300px] flex flex-col relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={110}
            paddingAngle={2}
            dataKey="value"
            nameKey="sector"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="stroke-slate-900 dark:stroke-slate-950 stroke-2" />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{ backgroundColor: 'var(--tw-colors-slate-900)', borderColor: 'var(--tw-colors-slate-800)' }}
            itemStyle={{ color: 'var(--tw-colors-slate-200)' }}
          />
          <Legend 
            layout="vertical" 
            verticalAlign="middle" 
            align="right"
            formatter={(value, entry, index) => (
              <span className="text-sm text-slate-700 dark:text-slate-300">
                {value} ({formatPercent(data[index].percentage)})
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-[20px] pr-[150px]">
        <span className="text-sm text-slate-500 dark:text-slate-400">Total Value</span>
        <span className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(totalValue)}</span>
      </div>
    </div>
  );
}
