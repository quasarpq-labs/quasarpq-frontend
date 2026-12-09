'use client';

import React from 'react';

export interface LighthouseScoreCardProps {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
}

export function scoreColor(score: number): string {
  if (score >= 90) return 'text-emerald-400';
  if (score >= 50) return 'text-amber-300';
  return 'text-rose-400';
}

export function LighthouseScoreCard(props: LighthouseScoreCardProps) {
  const entries = [
    { label: 'Performance', value: props.performance },
    { label: 'Accessibility', value: props.accessibility },
    { label: 'Best Practices', value: props.bestPractices },
    { label: 'SEO', value: props.seo },
  ];
  return (
    <section aria-label="Lighthouse scores" className="grid grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 sm:grid-cols-4">
      {entries.map((e) => (
        <div key={e.label} className="rounded-lg bg-slate-900/70 p-3 text-center">
          <p className={`text-xl font-bold ${scoreColor(e.value)}`}>{e.value}</p>
          <p className="mt-1 text-xs text-slate-300">{e.label}</p>
        </div>
      ))}
    </section>
  );
}
