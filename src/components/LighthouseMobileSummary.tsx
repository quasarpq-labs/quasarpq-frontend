"use client";

export interface LighthouseScores {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
}

export function getLighthouseScoreTone(score: number): string {
  if (score >= 90) return "border-emerald-400/35 bg-emerald-500/10 text-emerald-300";
  if (score >= 50) return "border-amber-400/35 bg-amber-500/10 text-amber-300";
  return "border-rose-400/35 bg-rose-500/10 text-rose-300";
}

export function LighthouseMobileSummary({ scores }: { scores: LighthouseScores }) {
  const entries: Array<{ label: string; score: number }> = [
    { label: "Performance", score: scores.performance },
    { label: "Accessibility", score: scores.accessibility },
    { label: "Best Practices", score: scores.bestPractices },
    { label: "SEO", score: scores.seo },
  ];

  return (
    <section
      aria-label="Lighthouse performance audit"
      className="rounded-2xl border border-sky-400/20 bg-[#0b1121] p-4 sm:p-5"
    >
      <h2 className="mb-3 text-sm font-semibold text-slate-100">
        Lighthouse Performance Audit
      </h2>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {entries.map((entry) => (
          <div
            key={entry.label}
            className="flex min-h-[76px] flex-col items-center justify-center rounded-xl border border-sky-400/15 bg-[#050814]/80 p-3 text-center"
          >
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-mono text-sm font-bold ${getLighthouseScoreTone(entry.score)}`}
            >
              {Math.round(entry.score)}
            </span>
            <span className="mt-1.5 text-[11px] font-medium text-slate-300">
              {entry.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
