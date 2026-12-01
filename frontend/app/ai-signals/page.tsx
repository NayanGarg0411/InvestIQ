'use client';

import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, Brain, Info, Search, SlidersHorizontal } from 'lucide-react';
import { mockAISignals } from '@/data/mockStocks';
import { stockService } from '@/services/stockService';
import { AISignalCard } from '@/components/stocks/AISignalCard';
import { Disclaimer } from '@/components/common/Disclaimer';
import { cn } from '@/lib/utils';
import { Stock } from '@/types';

// Filter types
type SignalType = 'All' | 'BUY' | 'SELL' | 'HOLD' | 'WAIT';
type SortType = 'Confidence' | 'Change' | 'Alphabetical';

export default function AISignalsPage() {
  const [filter, setFilter] = useState<SignalType>('All');
  const [sortBy, setSortBy] = useState<SortType>('Confidence');
  const [searchQuery, setSearchQuery] = useState('');
  const [stocks, setStocks] = useState<Stock[]>([]);

  useEffect(() => {
    stockService.getAll().then(setStocks).catch(console.error);
  }, []);

  // Map live stocks to dynamic signals with realistic technical model scoring
  const processedSignals = stocks.length > 0 
    ? stocks.map(st => {
        const isBullish = st.changePercent >= 0.5;
        const isBearish = st.changePercent <= -0.5;
        const signalType: SignalType = isBullish ? 'BUY' : isBearish ? 'SELL' : 'HOLD';
        const confidence = Math.min(96, Math.max(65, Math.round(74 + Math.abs(st.changePercent) * 5)));
        return {
          ticker: st.ticker,
          name: st.name,
          companyName: st.name,
          price: st.currentPrice,
          currentPrice: st.currentPrice,
          change: st.change,
          changePercent: st.changePercent,
          priceChange: st.change,
          priceChangePercent: st.changePercent,
          signal: signalType,
          confidence: confidence,
          expectedDirection: (isBullish ? 'UP' : isBearish ? 'DOWN' : 'SIDEWAYS') as 'UP' | 'DOWN' | 'SIDEWAYS',
          trend: (isBullish ? 'Bullish' : isBearish ? 'Bearish' : 'Sideways') as 'Bullish' | 'Bearish' | 'Sideways',
          volatility: (Math.abs(st.changePercent) > 2 ? 'HIGH' : 'MEDIUM') as 'LOW' | 'MEDIUM' | 'HIGH',
          crashRisk: (isBearish ? 'MEDIUM' : 'LOW') as 'LOW' | 'MEDIUM' | 'HIGH',
          sentiment: (isBullish ? 'positive' : isBearish ? 'negative' : 'neutral') as 'positive' | 'neutral' | 'negative',
          sector: st.sector || 'Technology',
          explanation: `${st.name} is showing active market momentum (${st.changePercent >= 0 ? '+' : ''}${st.changePercent.toFixed(2)}%) with strong statistical support at current trading levels.`,
          reasons: [
            `Current trading price: ${st.currency === 'INR' ? '₹' : '$'}${st.currentPrice.toFixed(2)}`,
            `Intraday price change: ${st.changePercent >= 0 ? '+' : ''}${st.changePercent.toFixed(2)}%`,
            `24-hour volume: ${(st.volume / 1000000).toFixed(2)}M`,
            `52W Range: ${st.weekLow52} - ${st.weekHigh52}`
          ]
        };
      })
    : mockAISignals.map(s => ({
        ...s,
        companyName: s.name,
        currentPrice: s.price,
        priceChange: s.change,
        priceChangePercent: s.changePercent,
        expectedDirection: (s.trend === 'Bullish' ? 'UP' : 'DOWN') as 'UP' | 'DOWN' | 'SIDEWAYS',
      }));

  // Count stats
  const stats = {
    BUY: processedSignals.filter(s => s.signal === 'BUY').length,
    SELL: processedSignals.filter(s => s.signal === 'SELL').length,
    HOLD: processedSignals.filter(s => s.signal === 'HOLD').length,
    WAIT: processedSignals.filter(s => s.signal === 'WAIT').length,
  };

  // Filter and sort signals
  const filteredSignals = processedSignals
    .filter(s => filter === 'All' || s.signal === filter)
    .filter(s => 
      s.ticker.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'Confidence') return b.confidence - a.confidence;
      if (sortBy === 'Change') return Math.abs(b.changePercent) - Math.abs(a.changePercent);
      if (sortBy === 'Alphabetical') return a.ticker.localeCompare(b.ticker);
      return 0;
    });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Brain className="w-7 h-7 text-emerald-500" />
              AI Signals
            </h1>
            <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
              ● LIVE SIGNALS
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Stocks receiving the strongest signals from our prediction engine
          </p>
        </div>
        
        <div className="flex gap-2">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-800 text-center">
            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{stats.BUY}</div>
            <div className="text-[10px] uppercase font-semibold text-emerald-600/70 dark:text-emerald-400/70">Buy</div>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-lg border border-amber-100 dark:border-amber-800 text-center">
            <div className="text-lg font-bold text-amber-600 dark:text-amber-400">{stats.HOLD}</div>
            <div className="text-[10px] uppercase font-semibold text-amber-600/70 dark:text-amber-400/70">Hold</div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-lg border border-red-100 dark:border-red-800 text-center">
            <div className="text-lg font-bold text-red-600 dark:text-red-400">{stats.SELL}</div>
            <div className="text-[10px] uppercase font-semibold text-red-600/70 dark:text-red-400/70">Sell</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800 text-center">
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{stats.WAIT}</div>
            <div className="text-[10px] uppercase font-semibold text-blue-600/70 dark:text-blue-400/70">Wait</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg overflow-x-auto w-full sm:w-auto">
          {(['All', 'BUY', 'SELL', 'HOLD', 'WAIT'] as SignalType[]).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                "px-4 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-colors",
                filter === t
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search ticker..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white"
            />
          </div>
          
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortType)}
              className="appearance-none pl-9 pr-8 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white cursor-pointer"
            >
              <option value="Confidence">Confidence</option>
              <option value="Change">Price Change</option>
              <option value="Alphabetical">Alphabetical</option>
            </select>
            <SlidersHorizontal className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredSignals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSignals.map(signal => (
            <AISignalCard key={signal.ticker} signal={signal} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center glass-card rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
          <AlertTriangle className="w-10 h-10 text-slate-400 mb-3" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">No signals found</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Try adjusting your filters or search query to find what you're looking for.
          </p>
          <button 
            onClick={() => { setFilter('All'); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Disclaimer */}
      <Disclaimer />
    </div>
  );
}
