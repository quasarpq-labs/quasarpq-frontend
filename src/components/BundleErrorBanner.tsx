'use client';

import React from 'react';

export interface BundleErrorBannerProps {
  message: string;
  onRetry?: () => void;
  retrying?: boolean;
}

export function BundleErrorBanner({ message, onRetry, retrying = false }: BundleErrorBannerProps) {
  return (
    <div role="alert" aria-live="assertive" className="flex flex-col gap-3 rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-100 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-rose-200">Failed to load bundle telemetry</p>
        <p className="mt-0.5 text-xs text-rose-300/90">{message}</p>
      </div>
      {onRetry && (
        <button type="button" onClick={onRetry} disabled={retrying} className="inline-flex items-center justify-center rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 text-xs font-medium text-rose-100 hover:bg-rose-500/30 focus:outline-none focus:ring-2 focus:ring-rose-400 disabled:opacity-50">
          {retrying ? 'Retrying...' : 'Retry'}
        </button>
      )}
    </div>
  );
}
