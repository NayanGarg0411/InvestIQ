"use client";

import Link from "next/link";
import { PortfolioHolding } from "@/types";
import { formatCurrency, formatPercent, getChangeColor, getSignalBgColor, cn } from "@/lib/utils";

interface Props {
  holdings: PortfolioHolding[];
}

export default function HoldingsTable({ holdings }: Props) {
  return (
    <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-850">
            <tr>
              <th scope="col" className="px-6 py-4 font-medium">Stock</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Qty</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Avg Price</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Current Price</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Invested</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Current Value</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">P&L</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Day Change</th>
              <th scope="col" className="px-6 py-4 font-medium text-center">AI Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {holdings.map((holding) => {
              return (
                <tr key={holding.ticker} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link href={`/stocks/${holding.ticker}`} className="flex flex-col group">
                      <span className="font-semibold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                        {holding.ticker}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{holding.name}</span>
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-slate-900 dark:text-slate-200">
                    {holding.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-slate-700 dark:text-slate-300">
                    {formatCurrency(holding.avgPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-slate-700 dark:text-slate-300 font-semibold">
                    {formatCurrency(holding.currentPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-slate-700 dark:text-slate-300">
                    {formatCurrency(holding.investedValue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-slate-900 dark:text-slate-200">
                    {formatCurrency(holding.currentValue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex flex-col items-end">
                      <span className={cn("font-semibold", getChangeColor(holding.pnl))}>
                        {holding.pnl > 0 ? "+" : ""}{formatCurrency(holding.pnl)}
                      </span>
                      <span className={cn("text-xs font-medium", getChangeColor(holding.pnlPercent))}>
                        {formatPercent(holding.pnlPercent)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex flex-col items-end">
                      <span className={cn("font-medium", getChangeColor(holding.dayChange))}>
                        {holding.dayChange > 0 ? "+" : ""}{formatCurrency(holding.dayChange)}
                      </span>
                      <span className={cn("text-xs font-medium", getChangeColor(holding.dayChangePercent))}>
                        {formatPercent(holding.dayChangePercent)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase",
                      getSignalBgColor(holding.signal)
                    )}>
                      {holding.signal}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
