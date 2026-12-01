'use client';

import React from 'react';
import { PredictionResult, SHAPExplanation } from '@/types';
import { getSignalColor, getSignalBgColor } from '@/lib/utils';
import { CheckCircle2, AlertTriangle, Brain, Info } from 'lucide-react';
import FeatureContributionChart from '../charts/FeatureContribution';

interface AIReasoningSectionProps {
  prediction: PredictionResult;
  explanation: SHAPExplanation;
}

export default function AIReasoningSection({ prediction, explanation }: AIReasoningSectionProps) {
  const signalColor = getSignalColor(prediction.signal);
  const signalBgColor = getSignalBgColor(prediction.signal);

  // Normalize reasons to string array if structured or plain
  const reasonsList: string[] = Array.isArray(prediction.reasons) 
    ? prediction.reasons 
    : ((prediction.reasons as unknown as { positive?: string[] })?.positive || []);

  const riskFactorsList: string[] = Array.isArray(prediction.riskFactors)
    ? prediction.riskFactors
    : ((prediction.reasons as unknown as { negative?: string[] })?.negative || []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-emerald-500" />
            Why is InvestIQ giving this signal?
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Analysis powered by {prediction.modelUsed}
          </p>
        </div>
        
        <div className={`px-4 py-2 rounded-lg flex items-center gap-3 ${signalBgColor}`}>
          <span className={`text-lg font-bold ${signalColor}`}>
            {prediction.signal}
          </span>
          <div className="w-px h-6 bg-current opacity-20"></div>
          <div className="flex flex-col">
            <span className="text-xs uppercase font-medium opacity-70">Confidence</span>
            <span className={`text-sm font-bold ${signalColor}`}>
              {Math.round((prediction.confidence > 1 ? prediction.confidence : prediction.confidence * 100))}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Positive Factors & Indicators
          </h3>
          <ul className="space-y-3">
            {reasonsList.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                <span>{reason}</span>
              </li>
            ))}
            {reasonsList.length === 0 && (
              <li className="text-sm text-slate-500 italic">No significant positive factors identified.</li>
            )}
          </ul>
        </div>

        <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Model Risk Factors & Headwinds
          </h3>
          <ul className="space-y-3">
            {riskFactorsList.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                <span>{reason}</span>
              </li>
            ))}
            {riskFactorsList.length === 0 && (
              <li className="text-sm text-slate-500 italic">No significant risk factors identified.</li>
            )}
          </ul>
        </div>
      </div>

      <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-500" />
            Feature Contributions (SHAP Values)
          </h3>
          <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-500/10 text-blue-500 rounded-full uppercase tracking-wider border border-blue-500/20">
            Model Explanation
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          This chart visualizes which features had the most impact on the model&apos;s decision. Green bars push the signal towards BUY, red bars indicate downside weight.
        </p>
        <FeatureContributionChart features={explanation.features} />
      </div>
    </div>
  );
}
