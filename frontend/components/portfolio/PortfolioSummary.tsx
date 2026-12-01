"use client";

import { Portfolio } from "@/types";
import { formatCurrency, formatPercent, getChangeColor, cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Wallet, DollarSign, Activity } from "lucide-react";

interface Props {
  portfolio: Portfolio;
}

export default function PortfolioSummary({ portfolio }: Props) {
  const isPositiveDay = portfolio.dayChange >= 0;
  const isPositiveTotal = portfolio.totalPnl >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Invested</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{formatCurrency(portfolio.totalInvested)}</h3>
          </div>
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
            <Wallet className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Current Value</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{formatCurrency(portfolio.currentValue)}</h3>
          </div>
          <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total P&L</p>
            <div className="flex items-baseline gap-2">
              <h3 className={cn("text-2xl font-bold", getChangeColor(portfolio.totalPnl))}>
                {portfolio.totalPnl > 0 ? "+" : ""}{formatCurrency(portfolio.totalPnl)}
              </h3>
            </div>
            <p className={cn("text-sm mt-1 font-medium", getChangeColor(portfolio.totalPnlPercent))}>
              {portfolio.totalPnlPercent > 0 ? "+" : ""}{formatPercent(portfolio.totalPnlPercent)} All time
            </p>
          </div>
          <div className={cn("p-2 rounded-lg", 
            isPositiveTotal ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
          )}>
            <Activity className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Day Change</p>
            <div className="flex items-baseline gap-2">
              <h3 className={cn("text-2xl font-bold", getChangeColor(portfolio.dayChange))}>
                {portfolio.dayChange > 0 ? "+" : ""}{formatCurrency(portfolio.dayChange)}
              </h3>
            </div>
            <p className={cn("text-sm mt-1 flex items-center gap-1 font-medium", getChangeColor(portfolio.dayChangePercent))}>
              {isPositiveDay ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {portfolio.dayChangePercent > 0 ? "+" : ""}{formatPercent(portfolio.dayChangePercent)} Today
            </p>
          </div>
          <div className={cn("p-2 rounded-lg", 
            isPositiveDay ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
          )}>
            {isPositiveDay ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          </div>
        </div>
      </div>
    </div>
  );
}
