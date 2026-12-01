'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Stock } from '@/types';
import { formatCurrency, formatPercent, getSignalBgColor } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

interface StockWithExtras extends Stock {
  price?: number;
  signal?: string;
  sentiment?: string;
}

interface TrendingStocksProps {
  stocks: StockWithExtras[];
}

const FILTERS = ['All', 'Indian', 'US', 'Technology', 'Banking & Finance', 'Energy', 'Healthcare'];

export function TrendingStocks({ stocks }: TrendingStocksProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredStocks = stocks.filter(stock => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Indian') return stock.exchange === 'NSE' || stock.exchange === 'BSE';
    if (activeFilter === 'US') return stock.exchange === 'NASDAQ' || stock.exchange === 'NYSE';
    return stock.sector === activeFilter;
  });

  return (
    <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-500" />
            Trending Stocks
          </h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-medium border border-emerald-500/20">● LIVE MARKET QUOTES</span>
        </div>
        <div className="flex overflow-x-auto pb-2 gap-2">
          {FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 text-sm rounded-full whitespace-nowrap transition-colors ${
                activeFilter === filter 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
              <th className="p-4 font-medium">Company</th>
              <th className="p-4 font-medium text-right">Price</th>
              <th className="p-4 font-medium text-right">24h Change</th>
              <th className="p-4 font-medium text-right">Volume</th>
              <th className="p-4 font-medium text-center">Sentiment</th>
              <th className="p-4 font-medium text-center">AI Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredStocks.slice(0, 10).map((stock) => (
              <tr key={stock.ticker} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                <td className="p-4">
                  <Link href={`/stocks/${stock.ticker}`} className="block">
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">{stock.ticker}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-[200px]">{stock.name}</div>
                  </Link>
                </td>
                <td className="p-4 text-right font-medium text-slate-900 dark:text-white">
                  {formatCurrency(stock.currentPrice, stock.currency)}
                </td>
                <td className="p-4 text-right">
                  <div className={`inline-flex items-center justify-end font-medium ${stock.changePercent >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stock.changePercent >= 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {formatPercent(stock.changePercent)}
                  </div>
                </td>
                <td className="p-4 text-right text-sm text-slate-600 dark:text-slate-300">
                  {(stock.volume / 1000000).toFixed(2)}M
                </td>
                <td className="p-4 text-center">
                  <span className={`text-xs px-2 py-1 rounded ${
                    stock.sentiment === 'BULLISH' ? 'bg-emerald-500/10 text-emerald-500' : 
                    stock.sentiment === 'BEARISH' ? 'bg-red-500/10 text-red-500' : 
                    'bg-amber-500/10 text-amber-500'
                  }`}>
                    {stock.sentiment || 'NEUTRAL'}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${getSignalBgColor(stock.signal || 'HOLD')}`}>
                    {stock.signal || 'HOLD'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {filteredStocks.slice(0, 10).map((stock) => (
          <Link key={stock.ticker} href={`/stocks/${stock.ticker}`} className="block p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-bold text-slate-900 dark:text-white">{stock.ticker}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stock.name}</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-slate-900 dark:text-white">{formatCurrency(stock.currentPrice, stock.currency)}</div>
                <div className={`text-xs font-medium flex items-center justify-end ${stock.changePercent >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {stock.changePercent >= 0 ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                  {formatPercent(stock.changePercent)}
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className={`text-[10px] px-2 py-0.5 rounded ${
                stock.sentiment === 'BULLISH' ? 'bg-emerald-500/10 text-emerald-500' : 
                stock.sentiment === 'BEARISH' ? 'bg-red-500/10 text-red-500' : 
                'bg-amber-500/10 text-amber-500'
              }`}>
                {stock.sentiment || 'NEUTRAL'}
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getSignalBgColor(stock.signal || 'HOLD')}`}>
                {stock.signal || 'HOLD'}
              </span>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredStocks.length === 0 && (
        <div className="p-8 text-center text-slate-500 dark:text-slate-400">
          No stocks match the selected filter.
        </div>
      )}
    </div>
  );
}
