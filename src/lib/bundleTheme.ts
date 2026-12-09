export type BundleSeverity = "optimal" | "warning" | "critical";

export interface BundleMetricSummary {
  route: string;
  gzipKb: number;
  budgetKb: number;
}

export function classifyBundleSeverity(gzipKb: number, budgetKb: number): BundleSeverity {
  if (budgetKb <= 0) return "critical";
  const ratio = gzipKb / budgetKb;
  if (ratio <= 0.85) return "optimal";
  if (ratio <= 1.0) return "warning";
  return "critical";
}

export function getDarkQuantumBadgeClasses(severity: BundleSeverity): string {
  switch (severity) {
    case "optimal":
      return "border-emerald-400/35 bg-emerald-500/10 text-emerald-300";
    case "warning":
      return "border-amber-400/35 bg-amber-500/10 text-amber-300";
    case "critical":
      return "border-rose-400/40 bg-rose-500/15 text-rose-300";
  }
}
