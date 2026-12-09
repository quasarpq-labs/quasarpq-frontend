'use client';

import React from 'react';

export interface CspHeaderSummary {
  name: string;
  enforced: boolean;
}

export function CspResponsiveGrid({ headers }: { headers: CspHeaderSummary[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {headers.map((h) => (
        <div key={h.name} className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs text-slate-200">
          <p className="font-mono font-semibold">{h.name}</p>
          <p className={h.enforced ? 'mt-1 text-emerald-400' : 'mt-1 text-amber-300'}>
            {h.enforced ? 'Enforced' : 'Report-Only'}
          </p>
        </div>
      ))}
    </div>
  );
}
