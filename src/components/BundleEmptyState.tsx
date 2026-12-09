"use client";

export interface BundleEmptyStateProps {
  title?: string;
  description?: string;
  onRunAudit?: () => void;
}

export function BundleEmptyState({
  title = "No bundle metrics captured yet",
  description = "Run a production Next.js build to inspect first-load JavaScript chunk weights and tree-shaking savings.",
  onRunAudit,
}: BundleEmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-sky-400/25 bg-[#0b1121]/70 px-6 py-10 text-center"
    >
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
        className="mb-4 text-sky-300"
      >
        <circle cx="44" cy="44" r="36" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="44" cy="44" r="22" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="33" y="33" width="22" height="22" rx="5" fill="#050814" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M39 44h10M44 39v10" stroke="#38bdf8" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-400">{description}</p>
      {onRunAudit && (
        <button
          type="button"
          onClick={onRunAudit}
          className="mt-4 inline-flex items-center rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/25"
        >
          Analyze Bundle
        </button>
      )}
    </div>
  );
}
