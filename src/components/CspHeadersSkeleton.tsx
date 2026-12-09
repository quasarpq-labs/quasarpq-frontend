'use client';

import React from 'react';

export function CspHeadersSkeleton({ rows = 4 }: { rows?: number }) {
  const items = Array.from({ length: Math.max(1, rows) }, (_, i) => i);
  return (
    <div role="status" aria-busy="true" aria-label="Checking security headers" className="animate-pulse rounded-xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="h-4 w-44 rounded bg-slate-800" />
      <div className="mt-3 space-y-2">
        {items.map((i) => (
          <div key={i} className="h-8 w-full rounded-lg bg-slate-900" />
        ))}
      </div>
      <span className="sr-only">Inspecting CSP headers...</span>
    </div>
  );
}
