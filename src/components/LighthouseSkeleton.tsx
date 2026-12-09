'use client';

import React from 'react';

export function LighthouseSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading Lighthouse audit" className="grid animate-pulse grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 sm:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex flex-col items-center rounded-lg bg-slate-900/70 p-3">
          <div className="h-7 w-10 rounded bg-slate-800" />
          <div className="mt-2 h-3 w-16 rounded bg-slate-800" />
        </div>
      ))}
      <span className="sr-only">Running Lighthouse audit...</span>
    </div>
  );
}
