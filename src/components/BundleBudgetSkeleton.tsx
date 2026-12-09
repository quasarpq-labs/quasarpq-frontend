'use client';

import React from 'react';

export interface BundleBudgetSkeletonProps {
  rows?: number;
}

export function normalizeSkeletonRows(rows: number): number {
  if (!Number.isFinite(rows)) return 4;
  return Math.max(1, Math.min(20, Math.floor(rows)));
}

export function BundleBudgetSkeleton({ rows = 4 }: BundleBudgetSkeletonProps) {
  const count = normalizeSkeletonRows(rows);
  const items = Array.from({ length: count }, (_, i) => i);
  return (
    <div role="status" aria-busy="true" aria-label="Loading bundle size metrics" className="animate-pulse rounded-xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="h-4 w-40 rounded bg-slate-800" />
      <div className="mt-4 space-y-3">
        {items.map((idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex justify-between">
              <div className="h-3 w-28 rounded bg-slate-800" />
              <div className="h-3 w-16 rounded bg-slate-800" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-800" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading bundle metrics...</span>
    </div>
  );
}
