"use client";

import { useState } from "react";
import { Atom, Shield, Wallet, Cpu } from "lucide-react";
import { QuantumScanner } from "@/components/QuantumScanner";
import { VaultStudio } from "@/components/VaultStudio";
import { connectStellarWallet } from "@/lib/wallet";

export default function HomePage() {
  const [tab, setTab] = useState<"scanner" | "vault">("scanner");
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletError, setWalletError] = useState<string | null>(null);

  async function handleConnect() {
    setWalletError(null);
    try {
      const addr = await connectStellarWallet();
      setWalletAddress(addr);
    } catch (err) {
      setWalletError(err instanceof Error ? err.message : "Wallet connection cancelled");
    }
  }

  return (
    <div className="mx-auto max-w-6xl overflow-x-hidden px-3 py-5 sm:px-6 sm:py-8">
      <header className="mb-6 flex flex-col gap-4 border-b border-sky-400/15 pb-5 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
            <Atom className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
              QuasarPQ
            </h1>
            <p className="text-xs leading-snug text-slate-400">
              Post-Quantum Smart Vaults &amp; Exposure Scanner on Stellar Soroban
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">
          <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            TESTNET
          </span>
          <button
            type="button"
            onClick={handleConnect}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20 sm:flex-none sm:px-4 sm:text-sm"
          >
            <Wallet className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {walletAddress
                ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
                : "Connect Stellar Wallet"}
            </span>
          </button>
        </div>
      </header>

      {walletError && (
        <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 sm:mb-6">
          {walletError}
        </div>
      )}

      <nav className="mb-6 grid grid-cols-2 gap-2 sm:flex">
        <button
          type="button"
          onClick={() => setTab("scanner")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition sm:justify-start sm:px-4 sm:text-sm ${
            tab === "scanner"
              ? "border border-sky-400/40 bg-sky-500/15 text-sky-200"
              : "border border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <Shield className="h-4 w-4 shrink-0" />
          <span className="truncate">Quantum Threat Scanner</span>
        </button>
        <button
          type="button"
          onClick={() => setTab("vault")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition sm:justify-start sm:px-4 sm:text-sm ${
            tab === "vault"
              ? "border border-sky-400/40 bg-sky-500/15 text-sky-200"
              : "border border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <Cpu className="h-4 w-4 shrink-0" />
          <span className="truncate">PQ Vault Studio</span>
        </button>
      </nav>

      <main className="min-w-0">
        {tab === "scanner" ? (
          <QuantumScanner connectedAddress={walletAddress} />
        ) : (
          <VaultStudio />
        )}
      </main>
    </div>
  );
}
