"use client";
import React from "react";

export interface MetadataFieldEntry {
  key: string;
  value: string;
}

export interface MetadataResponsiveGridProps {
  entries: MetadataFieldEntry[];
  className?: string;
}

export function MetadataResponsiveGrid({ entries, className = "" }: MetadataResponsiveGridProps) {
  return (
    <div
      className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`.trim()}
      data-testid="metadata-responsive-grid"
    >
      {entries.map((entry) => (
        <div
          key={entry.key}
          className="min-w-0 rounded-lg border border-slate-800 bg-slate-950/90 p-3.5 sm:p-4"
        >
          <p className="truncate font-mono text-[11px] uppercase tracking-wider text-sky-400">
            {entry.key}
          </p>
          <p className="mt-1 break-words text-sm text-slate-200">{entry.value}</p>
        </div>
      ))}
    </div>
  );
}
