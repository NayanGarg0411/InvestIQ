import { Info } from 'lucide-react';

export function Disclaimer() {
  return (
    <div className="flex items-start gap-2 p-3 rounded-lg bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-6">
      <Info className="h-4 w-4 shrink-0 mt-0.5" />
      <p>
        AI-generated market signals are probabilistic estimates based on available data and model assumptions. 
        They are not guaranteed outcomes or personalized financial advice. Always conduct your own research 
        before making investment decisions.
      </p>
    </div>
  );
}
