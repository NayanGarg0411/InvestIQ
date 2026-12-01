"use client";

import { mockPortfolio } from "@/data/mockPortfolio";
import PortfolioSummary from "@/components/portfolio/PortfolioSummary";
import HoldingsTable from "@/components/portfolio/HoldingsTable";
import PortfolioAllocation from "@/components/charts/PortfolioAllocation";
import { Lightbulb, Info } from "lucide-react";

export default function PortfolioPage() {
  const { sectorAllocation, currentValue, insights, holdings } = mockPortfolio;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Portfolio Overview</h1>
        <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
          ● ACTIVE PORTFOLIO
        </span>
      </div>

      <PortfolioSummary portfolio={mockPortfolio} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Current Holdings</h2>
          <HoldingsTable holdings={holdings} />
        </div>
        
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Sector Allocation</h2>
            <div className="h-[300px]">
              <PortfolioAllocation data={sectorAllocation} totalValue={currentValue} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-xl border border-indigo-100 dark:border-slate-700 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-indigo-900 dark:text-indigo-300 mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              AI Portfolio Insights
            </h2>
            <ul className="space-y-4">
              {insights.map((insight, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 text-indigo-600 dark:text-indigo-400 shrink-0">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {insight}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex gap-3 text-slate-500 dark:text-slate-400 text-sm">
        <Info className="w-5 h-5 shrink-0" />
        <p>
          <strong>Disclaimer:</strong> The AI-generated portfolio insights and signals displayed on this dashboard are for informational purposes only. This does not constitute financial advice. Always conduct your own research before making investment decisions.
        </p>
      </div>
    </div>
  );
}
