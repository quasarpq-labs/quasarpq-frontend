"use client";

import { useEffect, useId, useRef } from "react";
import { History, Trash2, X } from "lucide-react";
import {
  MAX_RECENT_SCANS,
  formatScanTimestamp,
  shortenAddress,
  type RecentScanRecord,
  type ScanRiskTier,
} from "@/lib/recentScans";

const RISK_TIER_CLASSES: Record<ScanRiskTier, string> = {
  LOW: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  MEDIUM: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  HIGH: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  CRITICAL: "border-rose-500/40 bg-rose-500/10 text-rose-300",
};

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400";

export interface RecentScansDrawerProps {
  open: boolean;
  scans: readonly RecentScanRecord[];
  onClose: () => void;
  onSelect: (scan: RecentScanRecord) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  isScanning?: boolean;
  variant?: "overlay" | "inline";
}

export function RecentScansDrawer({
  open,
  scans,
  onClose,
  onSelect,
  onRemove,
  onClear,
  isScanning = false,
  variant = "overlay",
}: RecentScansDrawerProps) {
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;
  const panelRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || variant !== "overlay") return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    previousFocusRef.current = previouslyFocused;
    closeButtonRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, variant]);

  if (!open) return null;

  const panelClasses =
    variant === "overlay"
      ? "relative flex h-full w-full max-w-md flex-col border-l border-sky-400/20 bg-[#0b1121] shadow-2xl"
      : "flex w-full flex-col overflow-hidden rounded-2xl border border-sky-400/20 bg-[#0b1121]/95 shadow-xl";

  const panel = (
    <section
      ref={panelRef}
      role="dialog"
      aria-modal={variant === "overlay" ? true : undefined}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={panelClasses}
    >
      <header className="flex items-start justify-between gap-3 border-b border-slate-800 px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
            <History className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id={titleId} className="text-base font-semibold text-slate-100">
              Recent scans
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs leading-relaxed text-slate-400">
              Stored only in this browser. Nothing is uploaded.
            </p>
          </div>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close recent scans"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 text-slate-400 transition hover:border-sky-400/40 hover:text-sky-200 ${FOCUS_RING}`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex items-center justify-between gap-3 border-b border-slate-800/70 px-5 py-3">
        <span className="font-mono text-xs text-slate-400" aria-live="polite">
          {scans.length} of {MAX_RECENT_SCANS} saved
        </span>
        <button
          type="button"
          onClick={onClear}
          disabled={scans.length === 0}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-800 px-3 text-xs font-medium text-slate-300 transition hover:border-rose-500/40 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_RING}`}
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear all
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3">
        {scans.length === 0 ? (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-800 px-6 py-10 text-center">
            <History className="h-8 w-8 text-slate-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-slate-300">No recent scans yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Scans you run on this device will appear here.
              </p>
            </div>
          </div>
        ) : (
          <ul className="space-y-2" aria-label="Recent scan history">
            {scans.map((scan) => (
              <li
                key={scan.id}
                className="flex items-stretch gap-2 rounded-xl border border-slate-800 bg-[#050814]/80 p-2 transition hover:border-sky-400/30"
              >
                <button
                  type="button"
                  onClick={() => onSelect(scan)}
                  disabled={isScanning}
                  aria-label={`Re-scan ${scan.address} on ${scan.network}, risk ${scan.riskScore} of 100 (${scan.riskTier}), scanned ${formatScanTimestamp(scan.scannedAt)}`}
                  className={`flex min-h-[44px] flex-1 flex-col items-start gap-1.5 rounded-lg px-3 py-2 text-left transition hover:bg-sky-500/5 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-sm text-slate-100">
                      {shortenAddress(scan.address, 8, 6)}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${RISK_TIER_CLASSES[scan.riskTier]}`}
                    >
                      {scan.riskTier}
                    </span>
                  </span>
                  <span className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
                    <span className="rounded border border-slate-700 px-1.5 py-0.5 font-mono uppercase tracking-wider">
                      {scan.network}
                    </span>
                    <span>Risk {scan.riskScore}/100</span>
                    <time dateTime={scan.scannedAt}>{formatScanTimestamp(scan.scannedAt)}</time>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(scan.id)}
                  aria-label={`Remove ${scan.address} from recent scans`}
                  className={`flex w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-300 ${FOCUS_RING}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="border-t border-slate-800 px-5 py-3 text-[11px] leading-relaxed text-slate-500">
        History stays in localStorage on this device. Clearing it does not affect the ledger.
      </footer>
    </section>
  );

  if (variant === "inline") return panel;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />
      {panel}
    </div>
  );
}

export default RecentScansDrawer;
