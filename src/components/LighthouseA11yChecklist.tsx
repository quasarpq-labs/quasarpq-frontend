'use client';

import React, { useState } from 'react';

export interface A11yAuditItem {
  id: string;
  criterion: string;
  wcag: string;
  passed: boolean;
}

export interface LighthouseA11yChecklistProps {
  items: A11yAuditItem[];
}

export function LighthouseA11yChecklist({ items }: LighthouseA11yChecklistProps) {
  const [filterFailed, setFilterFailed] = useState(false);
  const visible = filterFailed ? items.filter((i) => !i.passed) : items;
  return (
    <section aria-label="Lighthouse accessibility audit checklist" className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-slate-100">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-cyan-300">WCAG &amp; Lighthouse Accessibility Audit</h2>
        <button type="button" aria-pressed={filterFailed} onClick={() => setFilterFailed((v) => !v)} className="rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400">
          {filterFailed ? 'Show all' : 'Show failed only'}
        </button>
      </div>
      <ul className="mt-3 space-y-2">
        {visible.map((item) => (
          <li key={item.id} className="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2 text-xs">
            <span>{item.criterion} <span className="text-slate-400">({item.wcag})</span></span>
            <span className={item.passed ? 'text-emerald-400' : 'text-rose-400'}>{item.passed ? 'PASS' : 'FAIL'}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
