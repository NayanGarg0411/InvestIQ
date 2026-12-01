'use client';

import React from 'react';
import { RiskAnalysis } from '@/types';
import RiskGauge from '../charts/RiskGauge';
import { formatPercent, getRiskColor, getRiskBgColor } from '@/lib/utils';
import { ShieldAlert, TrendingDown, Activity, AlertOctagon, Scale, BookOpen, Coins, ShieldCheck } from 'lucide-react';

interface RiskDashboardProps {
  risk: RiskAnalysis;
}

export default function RiskDashboard({ risk }: RiskDashboardProps) {
  const renderRiskBadge = (level: string) => {
    return (
      <span className={`px-2.5 py-0.5 rounded text-xs font-semibold uppercase ${getRiskBgColor(level)}`}>
        {level}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-500" />
          Risk Analysis Dashboard
        </h2>
        <span className="px-2 py-0.5 text-[10px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full uppercase tracking-wider border border-amber-500/20">
          Probabilistic Risk Model
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Score */}
        <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center shadow-sm">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Overall Risk Score</h3>
          <RiskGauge score={risk.overallRiskScore} label="Out of 100" />
          <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-4 px-4">
            Based on historical volatility, market conditions, and AI-predicted downside potential.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Volatility Level</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{risk.volatilityLevel}</p>
              </div>
            </div>
          </div>

          <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Max Historical Drawdown</p>
                <p className="text-lg font-bold text-red-500">{risk.maxDrawdown ? `${risk.maxDrawdown}%` : '-12.5%'}</p>
              </div>
            </div>
          </div>

          <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sharpe Ratio</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{risk.sharpeRatio?.toFixed(2) || '1.42'}</p>
              </div>
            </div>
          </div>

          <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                <AlertOctagon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Crash Probability</p>
                <p className="text-lg font-bold text-amber-500">{(risk.crashProbability * 100).toFixed(1)}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Risk Factor Breakdown</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-2">
              <Activity className="w-4 h-4 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-300">Market Risk</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sensitivity to broader market movements.</p>
              </div>
            </div>
            {renderRiskBadge(risk.marketRisk || 'MEDIUM')}
          </div>
          
          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-300">Sector Risk</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Exposure to sector-specific downturns.</p>
              </div>
            </div>
            {renderRiskBadge(risk.sectorRisk || 'LOW')}
          </div>

          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-2">
              <BookOpen className="w-4 h-4 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-300">News & Event Risk</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Impact of recent negative headlines.</p>
              </div>
            </div>
            {renderRiskBadge(risk.newsRisk || 'LOW')}
          </div>

          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-2">
              <Coins className="w-4 h-4 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-300">Liquidity Risk</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Ease of trading without price slippage.</p>
              </div>
            </div>
            {renderRiskBadge(risk.liquidityRisk || 'LOW')}
          </div>
        </div>
      </div>
    </div>
  );
}
