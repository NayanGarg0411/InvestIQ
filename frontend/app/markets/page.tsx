'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { MarketIndexCard } from '@/components/stocks/MarketIndexCard';
import { stockService } from '@/services/stockService';
import { mockAISignals } from '@/data/mockStocks';
import { Disclaimer } from '@/components/common/Disclaimer';
import { formatCurrency, formatPercent, getSignalBgColor } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Activity, TrendingUp, TrendingDown, Globe, RefreshCw, Radio } from 'lucide-react';
import { Stock, MarketIndex } from '@/types';

interface StockWithSignals extends Stock {
  price: number;
  signal: string;
}

export default function MarketsPage() {
  const [filter, setFilter] = useState('All');
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [stocks, setStocks] = useState<StockWithSignals[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLiveActive, setIsLiveActive] = useState(true);
  const [lastSync, setLastSync] = useState<string>('');

  const loadData = useCallback(async () => {
    try {
      setIsRefreshing(true);
      const [fetchedIndices, fetchedStocks] = await Promise.all([
        stockService.getMarketIndices(),
        stockService.getAll()
      ]);

      const mapped = fetchedStocks.map(stock => {
        const signalData = mockAISignals.find(s => s.ticker === stock.ticker);
        return {
          ...stock,
          price: stock.currentPrice,
          signal: signalData?.signal || (stock.changePercent > 1.5 ? 'BUY' : stock.changePercent < -1.5 ? 'SELL' : 'HOLD'),
        };
      });

      setIndices(fetchedIndices);
      setStocks(mapped);
      setLastSync(new Date().toLocaleTimeString());
      setIsLiveActive(fetchedStocks.some(s => s.isLive));
    } catch (err) {
      console.error('Error loading market data:', err);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 10000);
    return () => clearInterval(interval);
  }, [loadData]);

  let filteredStocks = stocks;
  if (filter === 'India') {
    filteredStocks = stocks.filter(s => s.exchange === 'NSE' || s.exchange === 'BSE');
  } else if (filter === 'US') {
    filteredStocks = stocks.filter(s => s.exchange === 'NASDAQ' || s.exchange === 'NYSE');
  }

  const gainers = [...filteredStocks].filter(s => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent).slice(0, 6);
  const losers = [...filteredStocks].filter(s => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent).slice(0, 6);
  const active = [...filteredStocks].sort((a, b) => b.volume - a.volume).slice(0, 6);

  const renderStockTable = (stockList: StockWithSignals[], title: string, icon: React.ReactNode) => (
    <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm md:text-base">
          {icon} {title}
        </h3>
        <span className="text-[10px] px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded font-semibold border border-emerald-500/20">
          LIVE FEED
        </span>
      </div>
      <div className="overflow-x-auto flex-grow">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs uppercase">
            <tr>
              <th className="px-4 py-3 font-medium">Symbol</th>
              <th className="px-4 py-3 font-medium text-right">Price</th>
              <th className="px-4 py-3 font-medium text-right">Change</th>
              <th className="px-4 py-3 font-medium text-center">Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {stockList.map((stock) => (
              <tr key={stock.ticker} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/stocks/${stock.ticker}`} className="font-bold text-slate-900 dark:text-white hover:text-emerald-500 transition-colors">
                    {stock.ticker}
                  </Link>
                  <div className="text-[11px] text-slate-400 truncate max-w-[120px]">{stock.name}</div>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-slate-900 dark:text-white">
                  {formatCurrency(stock.currentPrice, stock.currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className={`inline-flex items-center font-medium ${stock.changePercent >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stock.changePercent >= 0 ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                    {formatPercent(stock.changePercent)}
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                   <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getSignalBgColor(stock.signal || 'HOLD')}`}>
                    {stock.signal || 'HOLD'}
                  </span>
                </td>
              </tr>
            ))}
            {stockList.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-500">No data available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
            <Globe className="w-8 h-8 text-emerald-500" />
            Global & Indian Markets
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Track major market indices and active movers powered by Yahoo Finance data.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-500" />
            <span>{isLiveActive ? 'LIVE DATA: Yahoo Finance' : 'OFFLINE FALLBACK'}</span>
            {lastSync && <span className="text-slate-400 font-normal">| {lastSync}</span>}
          </div>

          <button
            onClick={loadData}
            disabled={isRefreshing}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Refresh now"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit">
            {['All', 'India', 'US'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  filter === f 
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Major Indices */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Major Market Indices</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {indices.map((index, i) => (
            <MarketIndexCard key={index.ticker || i} index={index} />
          ))}
        </div>
      </div>

      {/* Market Movers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {renderStockTable(gainers, "Top Gainers", <TrendingUp className="w-5 h-5 text-emerald-500" />)}
        {renderStockTable(losers, "Top Losers", <TrendingDown className="w-5 h-5 text-red-500" />)}
        {renderStockTable(active, "Most Active by Volume", <Activity className="w-5 h-5 text-indigo-500" />)}
      </div>

      <Disclaimer />
    </div>
  );
}
