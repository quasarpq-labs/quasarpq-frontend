import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export type QuantumSurfaceVariant = "space" | "panel" | "elevated" | "interactive";
export type QuantumAccent = "cyan" | "emerald" | "amber" | "rose";

export const DARK_QUANTUM_TOKENS = {
  colors: {
    space: "#050814",
    panel: "#0b1121",
    panelHover: "#111931",
    borderQuantum: "rgba(56, 189, 248, 0.18)",
    cyan: "#38bdf8",
    emerald: "#34d399",
    amber: "#fbbf24",
    rose: "#fb7185",
  },
  surfaces: {
    space: "bg-[#050814] text-slate-100",
    panel: "rounded-2xl border border-sky-400/20 bg-[#0b1121] text-slate-100 shadow-lg",
    elevated:
      "rounded-2xl border border-sky-400/30 bg-[#0b1121]/95 text-slate-100 shadow-[0_0_24px_rgba(56,189,248,0.12)] backdrop-blur-sm",
    interactive:
      "rounded-xl border border-sky-400/20 bg-[#0b1121] text-slate-100 transition hover:border-sky-400/45 hover:bg-[#111931] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400",
  } satisfies Record<QuantumSurfaceVariant, string>,
  badges: {
    cyan: "border-sky-400/30 bg-sky-400/10 text-sky-300",
    emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    amber: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    rose: "border-rose-400/30 bg-rose-400/10 text-rose-300",
  } satisfies Record<QuantumAccent, string>,
} as const;

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getQuantumSurfaceClass(
  variant: QuantumSurfaceVariant = "panel",
  ...extra: ClassValue[]
): string {
  return cn(DARK_QUANTUM_TOKENS.surfaces[variant], ...extra);
}

export function getQuantumBadgeClass(
  accent: QuantumAccent = "cyan",
  ...extra: ClassValue[]
): string {
  return cn(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
    DARK_QUANTUM_TOKENS.badges[accent],
    ...extra
  );
}
