'use client';

import React from 'react';
import { SHAPExplanation as SHAPExplanationType } from '@/types';
import { cn } from '@/lib/utils';
import { ArrowRight, BarChart3 } from 'lucide-react';

interface SHAPExplanationProps {
  explanation: SHAPExplanationType;
}

export default function SHAPExplanation({ explanation }: SHAPExplanationProps) {
  const sortedFeatures = [...explanation.features].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return (
    <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            Model Explainability (SHAP Values)
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Understanding the {explanation.modelType} model&apos;s decision process
          </p>
        </div>
        <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-500 rounded-full uppercase tracking-wider border border-indigo-500/20">
          Explainable AI
        </span>
      </div>

      <div className="p-5 bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row md:items-center justify-center gap-6 border-b border-slate-200 dark:border-slate-800">
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Base Value (Prior)</p>
          <p className="text-xl font-mono text-slate-700 dark:text-slate-300">{explanation.baseValue.toFixed(4)}</p>
        </div>
        <div className="hidden md:flex text-slate-400">
          <ArrowRight className="w-6 h-6" />
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Model Output Probability</p>
          <p className={cn("text-2xl font-mono font-bold", 
            explanation.outputValue > explanation.baseValue ? "text-emerald-500" : "text-red-500"
          )}>
            {explanation.outputValue.toFixed(4)}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-5 py-3 font-medium">Feature</th>
              <th className="px-5 py-3 font-medium">Description</th>
              <th className="px-5 py-3 font-medium text-right">Impact</th>
              <th className="px-5 py-3 font-medium text-center">Importance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedFeatures.map((feature, idx) => (
              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-5 py-3 font-semibold text-slate-900 dark:text-slate-200">{feature.feature}</td>
                <td className="px-5 py-3 text-slate-600 dark:text-slate-400">{feature.description}</td>
                <td className="px-5 py-3 text-right">
                  <span className={cn("font-mono font-bold", 
                    feature.impact > 0 ? "text-emerald-500" : "text-red-500"
                  )}>
                    {feature.impact > 0 ? '+' : ''}{feature.impact.toFixed(4)}
                  </span>
                </td>
                <td className="px-5 py-3 text-center">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-xs font-semibold uppercase",
                    feature.importance === 'high' ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                    feature.importance === 'medium' ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                    "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                  )}>
                    {feature.importance}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
