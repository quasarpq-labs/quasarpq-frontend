"use client";

import { classifyBundleSeverity, getDarkQuantumBadgeClasses, type BundleMetricSummary } from "@/lib/bundleTheme";

export interface BundleOptimizationCardProps {
  metrics: BundleMetricSummary[];
}

export function BundleOptimizationCard({ metrics }: BundleOptimizationCardProps) {
  return (
    <section
      aria-label="Bundle size optimization"
      className="rounded-2xl border border-sky-400/20 bg-[#0b1121]/90 p-5 shadow-[0_0_32px_rgba(56,189,248,0.08)] backdrop-blur"
    >
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-sky-400/15 pb-3">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-100">
            Bundle Size Optimization
          </h2>
          <p className="text-xs text-slate-400">
            First-load JS budgets across App Router chunks
          </p>
        </div>
        <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
          DARK-QUANTUM
        </span>
      </div>

      <div className="space-y-2.5">
        {metrics.map((item) => {
          const severity = classifyBundleSeverity(item.gzipKb, item.budgetKb);
          const pct = Math.min(100, Math.round((item.gzipKb / Math.max(1, item.budgetKb)) * 100));
          return (
            <div
              key={item.route}
              className="rounded-xl border border-sky-400/10 bg-[#050814]/80 p-3 transition hover:border-sky-400/30"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-200">{item.route}</span>
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase ${getDarkQuantumBadgeClasses(severity)}`}
                >
                  {item.gzipKb.toFixed(1)} kB / {item.budgetKb} kB
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
