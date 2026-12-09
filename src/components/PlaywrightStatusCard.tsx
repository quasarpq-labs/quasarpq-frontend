'use client';

import React from 'react';

export interface PlaywrightSuiteRun {
  suite: string;
  passed: number;
  failed: number;
  durationMs: number;
}

export interface PlaywrightStatusCardProps {
  runs: PlaywrightSuiteRun[];
  workflowUrl?: string;
}

export function summarizePlaywrightRuns(runs: PlaywrightSuiteRun[]) {
  const totalPassed = runs.reduce((acc, r) => acc + r.passed, 0);
  const totalFailed = runs.reduce((acc, r) => acc + r.failed, 0);
  return { totalPassed, totalFailed, healthy: totalFailed === 0 && totalPassed > 0 };
}

export function PlaywrightStatusCard({ runs, workflowUrl }: PlaywrightStatusCardProps) {
  const summary = summarizePlaywrightRuns(runs);
  return (
    <section aria-label="Playwright CI workflow status" className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-slate-100">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-cyan-300">Playwright CI Status</h2>
        <span className={summary.healthy ? 'text-xs text-emerald-400' : 'text-xs text-rose-400'}>
          {summary.totalPassed} passed / {summary.totalFailed} failed
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {runs.map((r) => (
          <li key={r.suite} className="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2 text-xs">
            <span className="font-mono">{r.suite}</span>
            <span className="text-slate-300">{r.passed}/{r.passed + r.failed} ({r.durationMs}ms)</span>
          </li>
        ))}
      </ul>
      {workflowUrl && (
        <a href={workflowUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-cyan-400 underline">
          View CI Run
        </a>
      )}
    </section>
  );
}
