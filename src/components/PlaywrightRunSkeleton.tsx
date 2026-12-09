'use client';

import React from 'react';

export function PlaywrightRunSkeleton({ count = 3 }: { count?: number }) {
  const rows = Array.from({ length: Math.max(1, count) }, (_, i) => i);
  return (
    <div role="status" aria-busy="true" aria-label="Loading Playwright CI runs" className="animate-pulse rounded-xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="h-4 w-36 rounded bg-slate-800" />
      <div className="mt-3 space-y-2">
        {rows.map((i) => (
          <div key={i} className="h-8 w-full rounded-lg bg-slate-900" />
        ))}
      </div>
      <span className="sr-only">Loading Playwright CI status...</span>
    </div>
  );
}
