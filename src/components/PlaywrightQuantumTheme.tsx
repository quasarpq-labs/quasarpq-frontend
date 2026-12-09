'use client';

import React from 'react';

export const QUANTUM_CI_THEME = {
  surface: 'bg-slate-950/90 border border-cyan-500/20 shadow-[0_0_24px_rgba(34,211,238,0.08)]',
  heading: 'text-cyan-300 tracking-wide',
  badgePass: 'border border-emerald-500/40 bg-emerald-950/50 text-emerald-300',
  badgeFail: 'border border-rose-500/40 bg-rose-950/50 text-rose-300',
} as const;

export function PlaywrightQuantumPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-2xl p-5 text-slate-100 ${QUANTUM_CI_THEME.surface}`}>
      <h3 className={`text-sm font-semibold ${QUANTUM_CI_THEME.heading}`}>{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}
