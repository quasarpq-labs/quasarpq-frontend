'use client';

import React, { useState } from 'react';

export interface A11yBundleEntry {
  id: string;
  label: string;
  sizeKb: number;
}

export interface BundleMetricsA11yListProps {
  entries: A11yBundleEntry[];
  onSelect?: (entry: A11yBundleEntry) => void;
}

export function nextFocusableIndex(current: number, key: string, total: number): number {
  if (total <= 0) return -1;
  if (key === 'ArrowDown') return (current + 1) % total;
  if (key === 'ArrowUp') return (current - 1 + total) % total;
  if (key === 'Home') return 0;
  if (key === 'End') return total - 1;
  return current;
}

export function BundleMetricsA11yList({ entries, onSelect }: BundleMetricsA11yListProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      setActiveIndex((prev) => nextFocusableIndex(prev, e.key, entries.length));
    } else if ((e.key === 'Enter' || e.key === ' ') && entries[activeIndex]) {
      e.preventDefault();
      onSelect?.(entries[activeIndex]);
    }
  };
  return (
    <ul role="listbox" aria-label="Bundle chunks" tabIndex={0} onKeyDown={handleKeyDown} className="space-y-1 rounded-xl border border-slate-800 bg-slate-950/80 p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400">
      {entries.map((entry, idx) => {
        const selected = idx === activeIndex;
        return (
          <li key={entry.id} role="option" aria-selected={selected} onClick={() => { setActiveIndex(idx); onSelect?.(entry); }} className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs ${selected ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50' : 'text-slate-300'}`}>
            <span className="font-mono">{entry.label}</span>
            <span>{entry.sizeKb.toFixed(1)} kB</span>
          </li>
        );
      })}
    </ul>
  );
}
