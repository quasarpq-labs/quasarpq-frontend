'use client';

import React from 'react';

export interface BundleMetric {
  route: string;
  gzipKb: number;
  budgetKb: number;
}

export interface BundleBudgetCardProps {
  metrics: BundleMetric[];
  title?: string;
}

export function evaluateBundleStatus(gzipKb: number, budgetKb: number): 'ok' | 'warn' | 'over' {
  if (gzipKb > budgetKb) return 'over';
  if (gzipKb >= budgetKb * 0.85) return 'warn';
  return 'ok';
}

export function BundleBudgetCard({ metrics, title = 'Bundle Size Budget' }: BundleBudgetCardProps) {
  return (
    <section aria-label={title} className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-slate-100">
      <h2 className="text-sm font-semibold tracking-wide text-cyan-300">{title}</h2>
      <ul className="mt-3 space-y-2">
        {metrics.map((m) => {
          const status = evaluateBundleStatus(m.gzipKb, m.budgetKb);
          const pct = Math.min(100, Math.round((m.gzipKb / Math.max(1, m.budgetKb)) * 100));
          const badge = status === 'over' ? 'text-rose-400' : status === 'warn' ? 'text-amber-300' : 'text-emerald-400';
          return (
            <li key={m.route} className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-slate-200">{m.route}</span>
                <span className={badge}>{m.gzipKb.toFixed(1)} kB / {m.budgetKb} kB</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
