"use client";
import React from "react";

export interface MetadataPreviewSkeletonProps {
  rows?: number;
  showImagePlaceholder?: boolean;
  className?: string;
}

export function clampSkeletonRows(rows: number | undefined): number {
  if (typeof rows !== "number" || Number.isNaN(rows)) return 3;
  return Math.max(1, Math.min(6, Math.floor(rows)));
}

export function MetadataPreviewSkeleton({
  rows = 3,
  showImagePlaceholder = true,
  className = "",
}: MetadataPreviewSkeletonProps) {
  const count = clampSkeletonRows(rows);
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading metadata preview"
      className={`animate-pulse rounded-xl border border-slate-800 bg-slate-950/80 p-5 ${className}`.trim()}
    >
      {showImagePlaceholder && (
        <div className="mb-4 h-36 w-full rounded-lg bg-slate-800/80" />
      )}
      <div className="h-4 w-2/3 rounded bg-slate-800" />
      <div className="mt-3 space-y-2">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="h-3 w-full rounded bg-slate-800/70" />
        ))}
      </div>
    </div>
  );
}
