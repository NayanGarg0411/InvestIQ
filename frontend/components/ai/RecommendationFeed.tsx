import React from 'react';
import Link from 'next/link';
import { AISignal } from '@/types';
import { getSignalBgColor } from '@/lib/utils';
import { Zap, Clock, ArrowRight } from 'lucide-react';

interface RecommendationFeedProps {
  signals: AISignal[];
}

export function RecommendationFeed({ signals }: RecommendationFeedProps) {
  return (
    <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-indigo-500" />
          AI Recommendations Feed
        </h2>
      </div>
      
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {signals.slice(0, 5).map((signal, idx) => (
          <div key={idx} className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-slate-900 dark:text-white text-base">
                Why {signal.ticker} is receiving a {signal.signal} signal
              </h3>
              <span className={`text-[10px] px-2 py-1 rounded-full font-bold text-white whitespace-nowrap ${getSignalBgColor(signal.signal)}`}>
                {signal.signal}
              </span>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {Math.floor(Math.random() * 12) + 1}h ago
              </span>
              <span>Confidence: {Math.round(signal.confidence)}%</span>
              <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-medium">AI ENGINE</span>
            </div>
            
            <ul className="mb-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4">
              {signal.reasons.slice(0, 2).map((reason, rIdx) => (
                <li key={rIdx}>{reason}</li>
              ))}
            </ul>
            
            <Link 
              href={`/stocks/${signal.ticker}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-500 hover:text-indigo-600 transition-colors"
            >
              View Full Reasoning <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
