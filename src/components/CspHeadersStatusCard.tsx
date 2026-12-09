'use client';

import React from 'react';

export interface SecurityHeaderCheck {
  header: string;
  present: boolean;
  valuePreview: string;
}

export function CspHeadersStatusCard({ checks }: { checks: SecurityHeaderCheck[] }) {
  const passed = checks.filter((c) => c.present).length;
  return (
    <section aria-label="CSP and security headers status" className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-slate-100">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-cyan-300">CSP &amp; Security Headers</h2>
        <span className="text-xs text-slate-300">{passed}/{checks.length} active</span>
      </div>
      <ul className="mt-3 space-y-2">
        {checks.map((c) => (
          <li key={c.header} className="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2 text-xs">
            <span className="font-mono">{c.header}</span>
            <span className={c.present ? 'text-emerald-400' : 'text-rose-400'}>{c.present ? 'ACTIVE' : 'MISSING'}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
