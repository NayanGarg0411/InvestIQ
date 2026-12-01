import React from 'react';
import { MarketIndex } from '@/types';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MarketIndexCardProps {
  index: MarketIndex;
}

export function MarketIndexCard({ index }: MarketIndexCardProps) {
  const isPositive = index.change >= 0;
  const changeColor = isPositive ? 'text-emerald-500' : 'text-red-500';
  const Icon = isPositive ? TrendingUp : TrendingDown;

  return (
    <div className="glass-card p-4 rounded-xl min-w-[200px] flex-shrink-0">
      <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{index.name}</div>
      <div className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        {index.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
      </div>
      <div className={`flex items-center text-sm font-medium ${changeColor}`}>
        <Icon className="w-4 h-4 mr-1" />
        {index.change > 0 ? '+' : ''}{index.change.toFixed(2)} ({formatPercent(index.changePercent)})
      </div>
    </div>
  );
}
