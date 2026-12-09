"use client";
import React from "react";

export interface MetadataEmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function MetadataEmptyState({
  title = "No OpenGraph metadata configured",
  description = "Add title, description, and og:image tags in your Next.js App Router layout or page metadata export to preview social cards.",
  actionLabel = "Generate default metadata",
  onAction,
  className = "",
}: MetadataEmptyStateProps) {
  return (
    <section
      aria-label="Empty metadata state"
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-950/70 px-6 py-10 text-center ${className}`.trim()}
    >
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="mb-4 text-sky-400">
        <rect x="6" y="10" width="44" height="36" rx="8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="20" cy="24" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M12 38L23 28L31 35L38 29L44 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h3 className="text-base font-semibold text-slate-100">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-400">{description}</p>
      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          {actionLabel}
        </button>
      ) : null}
    </section>
  );
}
