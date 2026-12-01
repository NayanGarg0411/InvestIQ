'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AISignal } from '@/types';
import { formatCurrency, formatPercent, getSignalBgColor } from '@/lib/utils';
import { ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight, ArrowRight, BookmarkPlus, Zap } from 'lucide-react';

interface AISignalCardProps {
  signal: AISignal;
}

export function AISignalCard({ signal }: AISignalCardProps) {
  const [expanded, setExpanded] = useState(false);

  const DirectionIcon = signal.expectedDirection === 'UP' ? ArrowUpRight : signal.expectedDirection === 'DOWN' ? ArrowDownRight : ArrowRight;
  const directionColor = signal.expectedDirection === 'UP' ? 'text-emerald-500' : signal.expectedDirection === 'DOWN' ? 'text-red-500' : 'text-amber-500';

  return (
    <div className="glass-card rounded-xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800 hover:border-emerald-500/30 transition-colors">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{signal.ticker}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-medium border border-emerald-500/20">● LIVE AI SIGNAL</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{signal.companyName || 'Company'}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(signal.price || signal.currentPrice || 0, signal.ticker.length > 4 ? 'INR' : 'USD')}
            </div>
            <div className={`text-sm font-medium ${signal.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              {signal.change >= 0 ? '+' : ''}{signal.change.toFixed(2)} ({formatPercent(signal.changePercent || 0)})
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${getSignalBgColor(signal.signal)} text-white`}>
            {signal.signal}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Confidence</span>
            <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getSignalBgColor(signal.signal)}`}
                style={{ width: `${signal.confidence}%` }}
              />
            </div>
            <span className="text-xs font-medium dark:text-slate-300">{Math.round(signal.confidence)}%</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-[10px] uppercase px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
            Trend: {signal.trend}
          </span>
          <span className="text-[10px] uppercase px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
            Vol: {signal.volatility}
          </span>
          <span className="text-[10px] uppercase px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
            Risk: {signal.crashRisk}
          </span>
          <span className="text-[10px] uppercase px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
            Sentiment: {signal.sentiment}
          </span>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <DirectionIcon className={`w-4 h-4 ${directionColor}`} />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Expected Direction</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
            {signal.explanation}
          </p>
        </div>

        <button 
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-medium text-indigo-500 flex items-center hover:text-indigo-600 transition-colors"
        >
          {expanded ? <ChevronUp className="w-3 h-3 mr-1" /> : <ChevronDown className="w-3 h-3 mr-1" />}
          {expanded ? 'Hide Reasons' : 'View Reasons'}
        </button>

        {expanded && (
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-400 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-3">
            <ul className="list-disc pl-4 space-y-1">
              {signal.reasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="bg-slate-50 dark:bg-slate-900 p-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
        <Link 
          href={`/stocks/${signal.ticker}`}
          className="text-sm font-medium text-slate-900 dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
        >
          <Zap className="w-4 h-4" /> View Analysis
        </Link>
        <button className="text-slate-500 hover:text-emerald-500 transition-colors" aria-label="Add to Watchlist">
          <BookmarkPlus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
