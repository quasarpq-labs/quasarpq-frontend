'use client';

import React from 'react';

export const CSP_QUANTUM_TOKENS = {
  panel: 'rounded-2xl border border-cyan-500/25 bg-slate-950/90 p-5 text-slate-100',
  header: 'text-sm font-semibold tracking-wide text-cyan-300',
  pillOk: 'rounded-md bg-emerald-950/60 px-2 py-0.5 text-emerald-300 border border-emerald-500/30',
} as const;

export function CspQuantumPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={CSP_QUANTUM_TOKENS.panel}>
      <h2 className={CSP_QUANTUM_TOKENS.header}>{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
