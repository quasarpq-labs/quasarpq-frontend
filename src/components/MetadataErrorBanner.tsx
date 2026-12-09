"use client";
import React from "react";

export interface MetadataErrorBannerProps {
  message: string;
  missingTags?: string[];
  onRetry?: () => void;
  retrying?: boolean;
  className?: string;
}

export function formatMissingTagsSummary(missingTags: string[] | undefined): string {
  if (!missingTags || missingTags.length === 0) return "";
  return `Missing required tags: ${missingTags.join(", ")}`;
}

export function MetadataErrorBanner({
  message,
  missingTags,
  onRetry,
  retrying = false,
  className = "",
}: MetadataErrorBannerProps) {
  const summary = formatMissingTagsSummary(missingTags);
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-rose-100 ${className}`.trim()}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-rose-200">Metadata inspection failed</p>
          <p className="mt-1 text-sm text-rose-100/90">{message}</p>
          {summary ? <p className="mt-1 font-mono text-xs text-rose-300">{summary}</p> : null}
        </div>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            disabled={retrying}
            className="shrink-0 rounded-lg border border-rose-400/50 bg-rose-500/20 px-3.5 py-2 text-xs font-medium text-rose-100 transition hover:bg-rose-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {retrying ? "Retrying..." : "Retry inspection"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
