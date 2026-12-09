'use client';

import React from 'react';

export interface PlaywrightViewportMetric {
  viewport: 'mobile' | 'tablet' | 'desktop';
  widthPx: number;
  passed: boolean;
}

export function PlaywrightResponsiveGrid({ metrics }: { metrics: PlaywrightViewportMetric[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((m) => (
        <div key={m.viewport} className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs text-slate-200">
          <div className="flex items-center justify-between">
            <span className="font-semibold capitalize">{m.viewport}</span>
            <span className={m.passed ? 'text-emerald-400' : 'text-rose-400'}>{m.passed ? 'PASS' : 'FAIL'}</span>
          </div>
          <p className="mt-1 font-mono text-slate-400">{m.widthPx}px</p>
        </div>
      ))}
    </div>
  );
}
