'use client';

import React from 'react';

export function CspErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" aria-live="assertive" className="flex items-center justify-between gap-4 rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-xs text-rose-100">
      <div>
        <p className="font-semibold text-rose-200">Security header inspection failed</p>
        <p className="mt-0.5 text-rose-300/90">{message}</p>
      </div>
      {onRetry && (
        <button type="button" onClick={onRetry} className="rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 font-medium hover:bg-rose-500/30 focus:outline-none focus:ring-2 focus:ring-rose-400">
          Retry Check
        </button>
      )}
    </div>
  );
}
