"use client";

import React, { useState } from "react";
import { Gauge, Package, Sparkles } from "lucide-react";

export interface BundleStrategyExample {
  id: "dynamic-import" | "icon-tree-shake" | "lazy-stellar-sdk";
  title: string;
  beforeKb: number;
  afterKb: number;
  snippet: string;
  rationale: string;
}

export const BUNDLE_STRATEGIES: BundleStrategyExample[] = [
  {
    id: "dynamic-import",
    title: "Dynamic Route & Studio Code-Splitting",
    beforeKb: 261,
    afterKb: 168,
    snippet: `const VaultStudio = dynamic(() => import("./VaultStudio"), { ssr: false });`,
    rationale:
      "Defers VaultStudio client hydration until the user opens the vault tab, shrinking First Load JS on /.",
  },
  {
    id: "icon-tree-shake",
    title: "Named ES Imports for lucide-react Icons",
    beforeKb: 48,
    afterKb: 4,
    snippet: `import { Shield, Gauge } from "lucide-react";`,
    rationale:
      "Ensures webpack/Turbopack drops unused SVG icon definitions from the shared client chunk.",
  },
  {
    id: "lazy-stellar-sdk",
    title: "On-Demand Stellar SDK & WOTS+ Loading",
    beforeKb: 142,
    afterKb: 22,
    snippet: `const { signWotsTransaction } = await import("@/lib/wots");`,
    rationale:
      "Loads heavy cryptographic primitives only when a signing or verification action is triggered.",
  },
];

export function calculateBundleSavings(strategies: BundleStrategyExample[]): {
  totalBeforeKb: number;
  totalAfterKb: number;
  savedKb: number;
  reductionPercent: number;
} {
  const totalBeforeKb = strategies.reduce((acc, s) => acc + s.beforeKb, 0);
  const totalAfterKb = strategies.reduce((acc, s) => acc + s.afterKb, 0);
  const savedKb = Math.max(0, totalBeforeKb - totalAfterKb);
  const reductionPercent =
    totalBeforeKb > 0 ? Math.round((savedKb / totalBeforeKb) * 100) : 0;
  return { totalBeforeKb, totalAfterKb, savedKb, reductionPercent };
}

export function BundleOptimizationExample() {
  const [activeId, setActiveId] = useState<BundleStrategyExample["id"]>("dynamic-import");
  const active =
    BUNDLE_STRATEGIES.find((item) => item.id === activeId) ?? BUNDLE_STRATEGIES[0];
  const summary = calculateBundleSavings(BUNDLE_STRATEGIES);

  return (
    <section
      aria-labelledby="bundle-opt-heading"
      className="rounded-2xl border border-sky-400/20 bg-[#0b1121] p-6 text-slate-100 shadow-lg"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge className="h-5 w-5 text-sky-400" aria-hidden="true" />
          <h2 id="bundle-opt-heading" className="text-lg font-semibold text-white">
            Bundle Size Optimization Examples
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          -{summary.savedKb} kB ({summary.reductionPercent}% reduction)
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Optimization strategies">
        {BUNDLE_STRATEGIES.map((strategy) => {
          const selected = strategy.id === active.id;
          return (
            <button
              key={strategy.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(strategy.id)}
              className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                selected
                  ? "border-sky-400/60 bg-sky-400/15 text-white"
                  : "border-slate-800 bg-[#050814] text-slate-300 hover:border-sky-400/30"
              }`}
            >
              {strategy.title}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#050814] p-4">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
            <Package className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            {active.title}
          </span>
          <span>
            {active.beforeKb} kB -&gt; <strong className="text-emerald-300">{active.afterKb} kB</strong>
          </span>
        </div>
        <pre className="overflow-x-auto rounded-lg border border-sky-400/15 bg-[#0b1121] p-3 font-mono text-xs text-sky-200">
          <code>{active.snippet}</code>
        </pre>
        <p className="mt-3 text-xs leading-relaxed text-slate-300">{active.rationale}</p>
      </div>
    </section>
  );
}

export default BundleOptimizationExample;
