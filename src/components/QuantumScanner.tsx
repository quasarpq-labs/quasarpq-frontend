"use client";

import { useEffect, useState } from "react";
import { ShieldAlert, ShieldCheck, Search, Sparkles, AlertTriangle, History } from "lucide-react";
import { scanAddress, type QuantumScanResult } from "@/lib/api";
import { RecentScansDrawer } from "@/components/RecentScansDrawer";
import {
  addRecentScan,
  createRecentScan,
  readRecentScans,
  removeRecentScan,
  writeRecentScans,
  type RecentScanRecord,
} from "@/lib/recentScans";

interface Props {
  connectedAddress: string | null;
}

const SAMPLE_TESTNET = "GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7";

export function QuantumScanner({ connectedAddress }: Props) {
  const [address, setAddress] = useState("");
  const [network, setNetwork] = useState<"testnet" | "mainnet">("testnet");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QuantumScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<RecentScanRecord[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyReady, setHistoryReady] = useState(false);

  useEffect(() => {
    setRecentScans(readRecentScans());
    setHistoryReady(true);
  }, []);

  useEffect(() => {
    if (!historyReady) return;
    writeRecentScans(recentScans);
  }, [recentScans, historyReady]);

  async function runScan(target?: string, net: "testnet" | "mainnet" = network) {
    const addr = (target ?? address).trim();
    if (!addr) return;
    setAddress(addr);
    setNetwork(net);
    setLoading(true);
    setError(null);
    try {
      const data = await scanAddress(addr, net);
      setResult(data);
      setRecentScans((prev) => addRecentScan(prev, createRecentScan(data)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scan failed");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  const tierColors: Record<QuantumScanResult["riskTier"], string> = {
    LOW: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    MEDIUM: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    HIGH: "border-orange-500/40 bg-orange-500/10 text-orange-300",
    CRITICAL: "border-rose-500/40 bg-rose-500/10 text-rose-300",
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-400/20 bg-[#0b1121]/90 p-6 shadow-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              Stellar Quantum-Exposure Scanner
            </h2>
            <p className="text-sm text-slate-400">
              Analyze any Stellar <code className="font-mono text-sky-300">G...</code> address
              for Shor&apos;s algorithm exposure and ledger signature history.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              aria-haspopup="dialog"
              aria-label={`Open recent scans (${recentScans.length} saved)`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-400/25 bg-sky-500/10 px-3 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              Recent scans
              <span className="rounded-full border border-sky-400/30 bg-slate-950/60 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                {recentScans.length}
              </span>
            </button>
            <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 p-1 text-xs">
              {(["testnet", "mainnet"] as const).map((net) => (
                <button
                  key={net}
                  type="button"
                  onClick={() => setNetwork(net)}
                  className={`rounded-md px-3 py-1 font-medium uppercase tracking-wider transition ${
                    network === net
                      ? "bg-sky-500/20 text-sky-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {net}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runScan();
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Paste Stellar G... public address"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 font-mono text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !address.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-50"
          >
            <Search className="h-4 w-4" />
            {loading ? "Scanning..." : "Scan Address"}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {connectedAddress && (
            <button
              type="button"
              onClick={() => runScan(connectedAddress)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 hover:bg-emerald-500/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Scan Connected Wallet
            </button>
          )}
          <button
            type="button"
            onClick={() => runScan(SAMPLE_TESTNET)}
            className="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-slate-300 hover:border-sky-500/40"
          >
            Try Sample Testnet Account
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-sky-400/20 bg-[#0b1121]/90 p-6">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Quantum Risk Score
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-mono text-5xl font-bold text-slate-100">
                {result.riskScore}
              </span>
              <span className="text-sm text-slate-400">/ 100</span>
            </div>
            <div
              className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${tierColors[result.riskTier]}`}
            >
              {result.riskTier === "LOW" ? (
                <ShieldCheck className="h-3.5 w-3.5" />
              ) : (
                <ShieldAlert className="h-3.5 w-3.5" />
              )}
              {result.riskTier} EXPOSURE
            </div>
            <dl className="mt-6 space-y-2 border-t border-slate-800 pt-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-400">On-Ledger</dt>
                <dd className="font-mono text-slate-200">{result.exists ? "Funded" : "Unfunded"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">XLM Balance</dt>
                <dd className="font-mono text-slate-200">{result.xlmBalance} XLM</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Sig Exposed</dt>
                <dd className="font-mono text-slate-200">
                  {result.publicKeyExposedOnLedger ? "Yes" : "No"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Signers</dt>
                <dd className="font-mono text-slate-200">{result.signersCount}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4 rounded-2xl border border-sky-400/20 bg-[#0b1121]/90 p-6 md:col-span-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                Exposure Analysis
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {result.exposureFactors.map((f, idx) => (
                  <li key={idx} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Recommended Mitigations
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {result.recommendations.map((r, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3"
                  >
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <RecentScansDrawer
        open={historyOpen}
        scans={recentScans}
        isScanning={loading}
        onClose={() => setHistoryOpen(false)}
        onSelect={(scan) => {
          setHistoryOpen(false);
          void runScan(scan.address, scan.network);
        }}
        onRemove={(id) => setRecentScans((prev) => removeRecentScan(prev, id))}
        onClear={() => setRecentScans([])}
      />
    </div>
  );
}
