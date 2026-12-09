export interface QuantumMetadataTheme {
  surface: string;
  border: string;
  badge: string;
  titleText: string;
  metaText: string;
  accentGlow: string;
}

export const DARK_QUANTUM_METADATA_THEME: QuantumMetadataTheme = {
  surface: "bg-slate-950/95 backdrop-blur-md",
  border: "border border-cyan-500/30 hover:border-cyan-400/60 transition-colors",
  badge: "rounded-full border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-mono text-indigo-200",
  titleText: "text-base font-semibold tracking-tight text-slate-50",
  metaText: "text-xs leading-relaxed text-slate-300",
  accentGlow: "shadow-[0_0_24px_-8px_rgba(34,211,238,0.35)]",
};

export function composeQuantumCardClasses(extra?: string): string {
  return [
    "rounded-xl p-5",
    DARK_QUANTUM_METADATA_THEME.surface,
    DARK_QUANTUM_METADATA_THEME.border,
    DARK_QUANTUM_METADATA_THEME.accentGlow,
    extra ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}
