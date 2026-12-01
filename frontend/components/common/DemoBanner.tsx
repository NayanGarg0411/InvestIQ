'use client';

import { useState, useEffect } from 'react';
import { X, AlertTriangle } from 'lucide-react';

export function DemoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-emerald-950/40 border-b border-emerald-500/20 px-4 py-1.5 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 text-emerald-300 text-xs max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <p>
            <span className="font-bold text-white">Live Market Feed Active</span> — Streaming real-time market quotes via Yahoo Finance API & persisted historical analytics.
          </p>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="p-1 hover:bg-emerald-800/40 rounded transition-colors shrink-0 text-emerald-400 hover:text-white"
          aria-label="Dismiss banner"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
