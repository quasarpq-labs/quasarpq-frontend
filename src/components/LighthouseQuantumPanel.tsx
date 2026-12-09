'use client';

import React from 'react';

export const LIGHTHOUSE_QUANTUM_STYLES = {
  container: 'rounded-2xl border border-cyan-500/25 bg-slate-950/90 p-5 text-slate-100',
  title: 'text-sm font-semibold tracking-wide text-cyan-300',
  divider: 'border-t border-slate-800/80',
} as const;

export function LighthouseQuantumPanel({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className={LIGHTHOUSE_QUANTUM_STYLES.container}>
      <h2 className={LIGHTHOUSE_QUANTUM_STYLES.title}>{heading}</h2>
      <div className={`mt-3 pt-3 ${LIGHTHOUSE_QUANTUM_STYLES.divider}`}>{children}</div>
    </section>
  );
}
