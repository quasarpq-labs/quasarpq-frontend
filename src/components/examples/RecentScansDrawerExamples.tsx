"use client";

import { useState } from "react";
import { History, MousePointerClick } from "lucide-react";
import { RecentScansDrawer } from "@/components/RecentScansDrawer";
import { shortenAddress, type RecentScanRecord } from "@/lib/recentScans";

export const RECENT_SCANS_EXAMPLE_DATA: RecentScanRecord[] = [
  {
    id: "testnet:GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7",
    address: "GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7",
    network: "testnet",
    riskScore: 82,
    riskTier: "HIGH",
    scannedAt: "2026-12-10T05:12:00.000Z",
  },
  {
    id: "mainnet:GBRPYHIL2CI3FNQ4BXLFMNDLFJUNPU2HY3ZMFSHONUCEOASW7QC7OX2H",
    address: "GBRPYHIL2CI3FNQ4BXLFMNDLFJUNPU2HY3ZMFSHONUCEOASW7QC7OX2H",
    network: "mainnet",
    riskScore: 34,
    riskTier: "MEDIUM",
    scannedAt: "2026-12-09T18:42:00.000Z",
  },
  {
    id: "testnet:GCEZWKCA5VLDNRLN3RPRJMRZOX3Z6G5CHCGSNFHEYVXM3XOJMDS674JZ",
    address: "GCEZWKCA5VLDNRLN3RPRJMRZOX3Z6G5CHCGSNFHEYVXM3XOJMDS674JZ",
    network: "testnet",
    riskScore: 12,
    riskTier: "LOW",
    scannedAt: "2026-12-08T09:05:00.000Z",
  },
];

export function RecentScansDrawerExample() {
  const [scans, setScans] = useState<RecentScanRecord[]>(RECENT_SCANS_EXAMPLE_DATA);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);

  function handleSelect(scan: RecentScanRecord) {
    setSelectedAddress(scan.address);
    setOverlayOpen(false);
  }

  return (
    <section
      aria-labelledby="recent-scans-example-heading"
      className="space-y-5 rounded-2xl border border-sky-400/20 bg-[#050814] p-6 text-slate-100 shadow-xl"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
          <History className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="recent-scans-example-heading" className="text-lg font-semibold text-white">
            Recent scans history drawer
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">
            Storybook-style examples for the local scan history drawer. The same component
            renders as a modal overlay in the scanner and as an inline panel in docs.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-800 bg-[#0b1121] p-3">
          <p className="mb-3 px-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Inline preview
          </p>
          <RecentScansDrawer
            variant="inline"
            open
            scans={scans}
            onClose={() => undefined}
            onSelect={handleSelect}
            onRemove={(id) => setScans((prev) => prev.filter((scan) => scan.id !== id))}
            onClear={() => setScans([])}
          />
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0b1121] p-5">
          <div className="space-y-3 text-sm leading-relaxed text-slate-300">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              Overlay variant
            </h3>
            <p>
              In the scanner, the drawer slides over the page, traps keyboard focus, closes on
              <kbd className="mx-1 rounded border border-slate-700 bg-slate-950 px-1.5 py-0.5 font-mono text-[11px] text-slate-200">
                Escape
              </kbd>
              and returns focus to the trigger.
            </p>
            <ul className="list-inside list-disc space-y-1 text-xs text-slate-400">
              <li>Arrow through saved scans with Tab and Shift+Tab</li>
              <li>Enter or Space re-scans the selected address</li>
              <li>Remove individual entries or clear the whole history</li>
            </ul>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <MousePointerClick className="h-4 w-4" aria-hidden="true" />
              Open overlay example
            </button>
            <p role="status" className="min-h-[20px] font-mono text-xs text-emerald-300">
              {selectedAddress
                ? `Re-scan requested for ${shortenAddress(selectedAddress, 8, 6)}`
                : "No scan selected yet."}
            </p>
          </div>
        </div>
      </div>

      <RecentScansDrawer
        open={overlayOpen}
        scans={scans}
        onClose={() => setOverlayOpen(false)}
        onSelect={handleSelect}
        onRemove={(id) => setScans((prev) => prev.filter((scan) => scan.id !== id))}
        onClear={() => setScans([])}
      />
    </section>
  );
}

export default RecentScansDrawerExample;
