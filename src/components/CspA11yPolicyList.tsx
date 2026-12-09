'use client';

import React, { useState } from 'react';

export interface CspDirectiveItem {
  directive: string;
  value: string;
}

export function CspA11yPolicyList({ directives }: { directives: CspDirectiveItem[] }) {
  const [idx, setIdx] = useState(0);
  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (directives.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIdx((i) => (i + 1) % directives.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIdx((i) => (i - 1 + directives.length) % directives.length);
    }
  };
  return (
    <ul role="listbox" aria-label="CSP directives" tabIndex={0} onKeyDown={onKeyDown} className="space-y-1 rounded-xl border border-slate-800 bg-slate-950/80 p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400">
      {directives.map((d, i) => (
        <li key={d.directive} role="option" aria-selected={i === idx} onClick={() => setIdx(i)} className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs ${i === idx ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-300'}`}>
          <span className="font-mono">{d.directive}</span>
          <span className="truncate pl-4 text-slate-400">{d.value}</span>
        </li>
      ))}
    </ul>
  );
}
