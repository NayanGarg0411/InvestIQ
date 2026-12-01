"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { mockWatchlist } from "@/data/mockPortfolio";
import { stockService } from "@/services/stockService";
import { formatCurrency, formatPercent, getChangeColor, getSignalBgColor, getRiskBgColor, cn } from "@/lib/utils";
import SentimentBadge from "@/components/news/SentimentBadge";
import { Disclaimer } from "@/components/common/Disclaimer";
import { Trash2, ArrowUpDown, Star, ExternalLink } from "lucide-react";
import { WatchlistItem } from "@/types";

type SortField = "ticker" | "price" | "change" | "confidence";
type SortOrder = "asc" | "desc";

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(mockWatchlist);
  const [sortField, setSortField] = useState<SortField>("ticker");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  useEffect(() => {
    stockService.getAll().then(stocks => {
      if (stocks && stocks.length > 0) {
        setWatchlist(prev => prev.map(item => {
          const live = stocks.find(s => s.ticker === item.ticker);
          if (!live) return item;
          return {
            ...item,
            price: live.currentPrice,
            change: live.change,
            changePercent: live.changePercent,
            signal: (live.changePercent >= 0.5 ? 'BUY' : live.changePercent <= -0.5 ? 'SELL' : 'HOLD') as 'BUY' | 'SELL' | 'HOLD' | 'WAIT',
            sentiment: (live.changePercent >= 0.5 ? 'positive' : live.changePercent <= -0.5 ? 'negative' : 'neutral') as 'positive' | 'negative' | 'neutral'
          };
        }));
      }
    }).catch(console.error);
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const sortedWatchlist = [...watchlist].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "ticker": comparison = a.ticker.localeCompare(b.ticker); break;
      case "price": comparison = a.price - b.price; break;
      case "change": comparison = a.changePercent - b.changePercent; break;
      case "confidence": comparison = a.confidence - b.confidence; break;
    }
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const removeStock = (ticker: string) => {
    setWatchlist(watchlist.filter(s => s.ticker !== ticker));
  };

  const SortIcon = ({ field }: { field: SortField }) => (
    <ArrowUpDown className={cn("inline-block w-4 h-4 ml-1", sortField === field ? "text-emerald-500" : "text-slate-400 opacity-0 group-hover:opacity-100")} />
  );

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
            Watchlist
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track high-priority stocks and receive model signal updates
          </p>
        </div>
        <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
          ● LIVE WATCHLIST
        </span>
      </div>

      <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-850">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium cursor-pointer group" onClick={() => handleSort("ticker")}>
                  Stock <SortIcon field="ticker" />
                </th>
                <th scope="col" className="px-6 py-4 font-medium text-right cursor-pointer group" onClick={() => handleSort("price")}>
                  Price <SortIcon field="price" />
                </th>
                <th scope="col" className="px-6 py-4 font-medium text-right cursor-pointer group" onClick={() => handleSort("change")}>
                  Day Change <SortIcon field="change" />
                </th>
                <th scope="col" className="px-6 py-4 font-medium text-center">AI Signal</th>
                <th scope="col" className="px-6 py-4 font-medium text-center cursor-pointer group" onClick={() => handleSort("confidence")}>
                  Confidence <SortIcon field="confidence" />
                </th>
                <th scope="col" className="px-6 py-4 font-medium text-center">Sentiment</th>
                <th scope="col" className="px-6 py-4 font-medium text-center">Risk Level</th>
                <th scope="col" className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {sortedWatchlist.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                    Your watchlist is empty.
                  </td>
                </tr>
              ) : (
                sortedWatchlist.map((stock) => (
                  <tr key={stock.ticker} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link href={`/stocks/${stock.ticker}`} className="flex flex-col group">
                        <span className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors flex items-center gap-1">
                          {stock.ticker} <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{stock.name}</span>
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-slate-900 dark:text-slate-200">
                      {formatCurrency(stock.price, stock.ticker.length > 4 ? 'INR' : 'USD')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex flex-col items-end">
                        <span className={cn("font-medium", getChangeColor(stock.change))}>
                          {stock.change > 0 ? "+" : ""}{stock.change.toFixed(2)}
                        </span>
                        <span className={cn("text-xs", getChangeColor(stock.changePercent))}>
                          {formatPercent(stock.changePercent)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase",
                        getSignalBgColor(stock.signal)
                      )}>
                        {stock.signal}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 max-w-[80px] mx-auto overflow-hidden">
                        <div 
                          className="bg-emerald-500 h-2 rounded-full" 
                          style={{ width: `${stock.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 inline-block">{stock.confidence}%</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <SentimentBadge sentiment={stock.sentiment} score={stock.sentiment === 'positive' ? 0.75 : stock.sentiment === 'negative' ? -0.6 : 0.1} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-xs font-semibold uppercase",
                        getRiskBgColor(stock.riskLevel)
                      )}>
                        {stock.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button 
                        onClick={() => removeStock(stock.ticker)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Remove from watchlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Disclaimer />
    </div>
  );
}
