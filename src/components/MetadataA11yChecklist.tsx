"use client";
import React, { useState } from "react";

export interface MetadataTagItem {
  id: string;
  property: string;
  content: string;
  valid: boolean;
}

export interface MetadataA11yChecklistProps {
  items: MetadataTagItem[];
  onSelect?: (item: MetadataTagItem) => void;
  className?: string;
}

export function getNextFocusIndex(currentIndex: number, key: string, total: number): number {
  if (total <= 0) return -1;
  if (key === "ArrowDown") return (currentIndex + 1) % total;
  if (key === "ArrowUp") return (currentIndex - 1 + total) % total;
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  return currentIndex;
}

export function MetadataA11yChecklist({ items, onSelect, className = "" }: MetadataA11yChecklistProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-950/90 p-4 ${className}`.trim()}>
      <h3 id="og-a11y-heading" className="text-sm font-semibold text-slate-100">OpenGraph Tag Audit</h3>
      <ul role="listbox" aria-labelledby="og-a11y-heading" className="mt-3 space-y-2">
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <li key={item.id} role="option" aria-selected={isSelected}>
              <button
                type="button"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => { setActiveIndex(idx); onSelect?.(item); }}
                onKeyDown={(e) => {
                  const next = getNextFocusIndex(idx, e.key, items.length);
                  if (next !== idx) { e.preventDefault(); setActiveIndex(next); }
                }}
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-left text-xs text-slate-200 transition hover:border-sky-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="font-mono text-sky-300">{item.property}</span>
                <span className="truncate text-slate-400">{item.content}</span>
                <span aria-label={item.valid ? "Valid tag" : "Invalid tag"} className={item.valid ? "text-emerald-400" : "text-rose-400"}>
                  {item.valid ? "PASS" : "FAIL"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
