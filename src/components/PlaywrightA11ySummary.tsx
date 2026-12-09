'use client';

import React, { useState } from 'react';

export interface PlaywrightSpecItem {
  id: string;
  name: string;
  passed: boolean;
}

export function PlaywrightA11ySummary({ specs }: { specs: PlaywrightSpecItem[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (specs.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (i + 1) % specs.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => (i - 1 + specs.length) % specs.length);
    }
  };
  return (
    <ul role="listbox" aria-label="Playwright specs" tabIndex={0} onKeyDown={onKeyDown} className="space-y-1 rounded-xl border border-slate-800 bg-slate-950/80 p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400">
      {specs.map((s, i) => (
        <li key={s.id} role="option" aria-selected={i === selectedIdx} onClick={() => setSelectedIdx(i)} className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs ${i === selectedIdx ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-300'}`}>
          <span className="font-mono">{s.name}</span>
          <span className={s.passed ? 'text-emerald-400' : 'text-rose-400'}>{s.passed ? 'PASS' : 'FAIL'}</span>
        </li>
      ))}
    </ul>
  );
}
