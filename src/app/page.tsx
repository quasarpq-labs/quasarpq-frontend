"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Atom, Shield, Wallet, Cpu } from "lucide-react";
import { QuantumScanner } from "@/components/QuantumScanner";
import { VaultStudio } from "@/components/VaultStudio";
import { connectStellarWallet } from "@/lib/wallet";

const TABS = [
  { id: "scanner", label: "Quantum Threat Scanner" },
  { id: "vault", label: "PQ Vault Studio" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function HomePage() {
  const [tab, setTab] = useState<TabId>("scanner");
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletError, setWalletError] = useState<string | null>(null);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    scanner: null,
    vault: null,
  });

  async function handleConnect() {
    setWalletError(null);
    try {
      const addr = await connectStellarWallet();
      setWalletAddress(addr);
    } catch (err) {
      setWalletError(err instanceof Error ? err.message : "Wallet connection cancelled");
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = TABS[nextIndex].id;
      setTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sky-400/15 pb-6">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300"
          >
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
          <span
            aria-label="Active Stellar network: Testnet"
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300"
          >
            TESTNET
          </span>
          <button
            type="button"
            onClick={handleConnect}
            aria-label={
              walletAddress
                ? `Connected Stellar wallet ${walletAddress}`
                : "Connect Stellar Wallet"
            }
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <Wallet aria-hidden="true" className="h-4 w-4" />
            {walletAddress
              ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
              : "Connect Stellar Wallet"}
          </button>
        </div>
      </header>

      {walletError && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-200"
        >
          {walletError}
        </div>
      )}

      <nav aria-label="Workspace views" className="mb-6">
        <div role="tablist" aria-label="QuasarPQ workspaces" className="flex gap-2">
          <button
            ref={(el) => {
              tabRefs.current.scanner = el;
            }}
            id="tab-scanner"
            type="button"
            role="tab"
            aria-selected={tab === "scanner"}
            aria-controls="panel-scanner"
            tabIndex={tab === "scanner" ? 0 : -1}
            onClick={() => setTab("scanner")}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              tab === "scanner"
                ? "border border-sky-400/40 bg-sky-500/15 text-sky-200"
                : "border border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Shield aria-hidden="true" className="h-4 w-4" />
            Quantum Threat Scanner
          </button>
          <button
            ref={(el) => {
              tabRefs.current.vault = el;
            }}
            id="tab-vault"
            type="button"
            role="tab"
            aria-selected={tab === "vault"}
            aria-controls="panel-vault"
            tabIndex={tab === "vault" ? 0 : -1}
            onClick={() => setTab("vault")}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              tab === "vault"
                ? "border border-sky-400/40 bg-sky-500/15 text-sky-200"
                : "border border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Cpu aria-hidden="true" className="h-4 w-4" />
            PQ Vault Studio
          </button>
        </div>
      </nav>

      <main id="main-content" tabIndex={-1}>
        <section
          id={tab === "scanner" ? "panel-scanner" : "panel-vault"}
          role="tabpanel"
          aria-labelledby={tab === "scanner" ? "tab-scanner" : "tab-vault"}
        >
          {tab === "scanner" ? (
            <QuantumScanner connectedAddress={walletAddress} />
          ) : (
            <VaultStudio />
          )}
        </section>
      </main>
    </div>
  );
}
