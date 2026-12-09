"use client";

import { AlertTriangle, RefreshCw, X } from "lucide-react";

export interface ErrorRetryBannerProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  retryLabel?: string;
  isRetrying?: boolean;
}

export function ErrorRetryBanner({
  title = "Action failed",
  message,
  onRetry,
  onDismiss,
  retryLabel = "Retry",
  isRetrying = false,
}: ErrorRetryBannerProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-100"
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
        />
        <div>
          <p className="font-semibold text-amber-200">{title}</p>
          <p className="mt-0.5 text-amber-100/90">{message}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            disabled={isRetrying}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/20 px-3 py-1.5 font-medium text-amber-100 transition hover:bg-amber-500/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-3.5 w-3.5 ${isRetrying ? "animate-spin" : ""}`}
            />
            {isRetrying ? "Retrying..." : retryLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss error banner"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-amber-200/80 transition hover:border-amber-400/30 hover:bg-amber-500/20 hover:text-amber-100"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
