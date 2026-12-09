"use client";

import { useState } from "react";
import { Atom, Shield, Wallet, Cpu } from "lucide-react";
import { ErrorRetryBanner } from "@/components/ErrorRetryBanner";
import { QuantumScanner } from "@/components/QuantumScanner";
import { VaultStudio } from "@/components/VaultStudio";
import { connectStellarWallet } from "@/lib/wallet";

export default function HomePage() {
  const [tab, setTab] = useState<"scanner" | "vault">("scanner");
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletError, setWalletError] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);

  async function handleConnect() {
    setWalletError(null);
    setConnecting(true);
    try {
      const addr = await connectStellarWallet();
      setWalletAddress(addr);
    } catch (err) {
      setWalletError(err instanceof Error ? err.message : "Wallet connection cancelled");
    } finally {
      setConnecting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sky-400/15 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
            <Atom className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-100">
              QuasarPQ
            </h1>
            <p className="text-xs text-slate-400">
              Post-Quantum Smart Vaults &amp; Exposure Scanner on Stellar Soroban
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            TESTNET
          </span>
          <button
            type="button"
            onClick={handleConnect}
            disabled={connecting}
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500/20 disabled:opacity-60"
          >
            <Wallet className="h-4 w-4" />
            {walletAddress
              ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
              : "Connect Stellar Wallet"}
          </button>
        </div>
      </header>

      {walletError && (
        <ErrorRetryBanner
          title="Wallet connection error"
          message={walletError}
          onRetry={handleConnect}
          onDismiss={() => setWalletError(null)}
          retryLabel="Retry connection"
          isRetrying={connecting}
        />
      )}

      <nav className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => setTab("scanner")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            tab === "scanner"
              ? "border border-sky-400/40 bg-sky-500/15 text-sky-200"
              : "border border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <Shield className="h-4 w-4" />
          Quantum Threat Scanner
        </button>
        <button
          type="button"
          onClick={() => setTab("vault")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            tab === "vault"
              ? "border border-sky-400/40 bg-sky-500/15 text-sky-200"
              : "border border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <Cpu className="h-4 w-4" />
          PQ Vault Studio
        </button>
      </nav>

      <main>
        {tab === "scanner" ? (
          <QuantumScanner connectedAddress={walletAddress} />
        ) : (
          <VaultStudio />
        )}
      </main>
    </div>
  );
}
