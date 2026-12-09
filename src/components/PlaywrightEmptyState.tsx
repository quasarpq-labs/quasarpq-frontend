'use client';

import React from 'react';

export interface PlaywrightEmptyStateProps {
  title?: string;
  description?: string;
}

export function PlaywrightEmptyState({
  title = 'No Playwright CI runs recorded yet',
  description = 'Trigger a pull request or workflow dispatch to view end-to-end test telemetry.',
}: PlaywrightEmptyStateProps) {
  return (
    <div role="status" className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center">
      <svg aria-hidden="true" className="h-10 w-10 text-cyan-400/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p className="mt-3 text-sm font-semibold text-slate-200">{title}</p>
      <p className="mt-1 max-w-sm text-xs text-slate-400">{description}</p>
    </div>
  );
}
