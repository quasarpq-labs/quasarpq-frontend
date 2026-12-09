'use client';

import React from 'react';

export function CspEmptyState({ message = 'No CSP directives configured yet.' }: { message?: string }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center">
      <svg aria-hidden="true" className="h-10 w-10 text-cyan-400/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7.5 4.5v5.25c0 4.5-3.2 8.55-7.5 9.75-4.3-1.2-7.5-5.25-7.5-9.75V7.5L12 3z" />
      </svg>
      <p className="mt-3 text-xs text-slate-300">{message}</p>
    </div>
  );
}
