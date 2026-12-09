"use client";

export interface SkeletonBlockProps {
  className?: string;
}

export function SkeletonBlock({ className = "h-4 w-full" }: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-slate-800/80 ${className}`}
    />
  );
}

export interface LoadingSkeletonProps {
  variant?: "scanner" | "vault";
  label?: string;
}

export function LoadingSkeleton({
  variant = "scanner",
  label = "Loading quantum workspace data...",
}: LoadingSkeletonProps) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={label}
      className="rounded-2xl border border-sky-400/15 bg-slate-950/70 p-6"
    >
      <span className="sr-only">{label}</span>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-3.5 w-72 max-w-full" />
        </div>
        <SkeletonBlock className="h-8 w-24 rounded-full" />
      </div>

      {variant === "scanner" ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <SkeletonBlock className="h-20 w-full rounded-xl" />
            <SkeletonBlock className="h-20 w-full rounded-xl" />
            <SkeletonBlock className="h-20 w-full rounded-xl" />
          </div>
          <SkeletonBlock className="h-32 w-full rounded-xl" />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <SkeletonBlock className="h-44 w-full rounded-xl" />
          <SkeletonBlock className="h-44 w-full rounded-xl" />
        </div>
      )}
    </section>
  );
}
