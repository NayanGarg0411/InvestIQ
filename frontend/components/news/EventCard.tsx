"use client";

import { MarketEvent } from "@/types";
import { timeAgo, cn, getSentimentBgColor } from "@/lib/utils";
import SentimentBadge from "./SentimentBadge";
import { AlertTriangle, Globe, Building, Shield, Briefcase, Info, Lightbulb } from "lucide-react";

interface Props {
  event: MarketEvent;
}

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case "Geopolitical": return <Globe className="w-5 h-5" />;
    case "Economic": return <Briefcase className="w-5 h-5" />;
    case "Earnings": return <Building className="w-5 h-5" />;
    case "Regulatory": return <Shield className="w-5 h-5" />;
    default: return <AlertTriangle className="w-5 h-5" />;
  }
};

export default function EventCard({ event }: Props) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 shrink-0">
          <CategoryIcon category={event.category} />
        </div>
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded">
                  {event.category}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{timeAgo(event.timestamp)}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{event.title}</h3>
            </div>
            <SentimentBadge sentiment={event.sentiment} score={event.impactScore} />
          </div>
          
          <p className="text-slate-600 dark:text-slate-400 mb-4">{event.description}</p>
          
          <div className="flex flex-wrap gap-4 mb-4">
            {event.affectedSectors.length > 0 && (
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-500 block mb-1">Affected Sectors</span>
                <div className="flex gap-2">
                  {event.affectedSectors.map(sector => (
                    <span key={sector} className="text-xs font-medium px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300">
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {event.affectedTickers.length > 0 && (
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-500 block mb-1">Related Tickers</span>
                <div className="flex gap-2">
                  {event.affectedTickers.map(ticker => (
                    <span key={ticker} className="text-xs font-bold px-2 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 rounded">
                      {ticker}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30 rounded-lg p-4 flex gap-3 items-start">
            <Lightbulb className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-indigo-900 dark:text-indigo-300 mb-1">AI Interpretation</h4>
              <p className="text-sm text-slate-700 dark:text-slate-300">{event.aiInterpretation}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
