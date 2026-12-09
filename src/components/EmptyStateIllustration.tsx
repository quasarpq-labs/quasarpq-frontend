"use client";

export interface EmptyStateIllustrationProps {
  title: string;
  description: string;
  variant?: "scanner" | "vault";
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyStateIllustration({
  title,
  description,
  variant = "scanner",
  actionLabel,
  onAction,
}: EmptyStateIllustrationProps) {
  return (
    <section
      aria-label={title}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-sky-400/25 bg-slate-950/60 px-6 py-10 text-center"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 96 96"
        className="mb-4 h-20 w-20 text-sky-300"
        fill="none"
      >
        <circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <circle
          cx="48"
          cy="48"
          r="26"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {variant === "scanner" ? (
          <path
            d="M48 28L62 34V47C62 56.5 55.8 64.6 48 68C40.2 64.6 34 56.5 34 47V34L48 28Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        ) : (
          <rect
            x="34"
            y="34"
            width="28"
            height="28"
            rx="6"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        )}
        <circle cx="48" cy="48" r="4" fill="currentColor" />
      </svg>

      <h3 className="text-base font-semibold text-slate-100">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          {actionLabel}
        </button>
      )}
    </section>
  );
}
