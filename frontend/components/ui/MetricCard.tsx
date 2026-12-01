import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  changePercent?: string;
  icon?: LucideIcon;
  className?: string;
  isPositive?: boolean | null;
}

export function MetricCard({
  title,
  value,
  change,
  changePercent,
  icon: Icon,
  className,
  isPositive,
}: MetricCardProps) {
  const isUp = isPositive === undefined ? (changePercent && !changePercent.startsWith('-')) : isPositive;

  return (
    <div className={cn("glass-card p-4 rounded-xl flex flex-col justify-between", className)}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        {Icon && <Icon className="w-4 h-4 text-slate-400" />}
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
        {(change || changePercent) && (
          <div className="flex items-center mt-1">
            <span
              className={cn(
                "text-sm font-medium",
                isUp ? "text-emerald-500" : "text-red-500"
              )}
            >
              {change} {changePercent && `(${changePercent})`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
