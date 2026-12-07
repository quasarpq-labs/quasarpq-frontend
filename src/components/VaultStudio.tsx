"use client";

import { useState } from "react";
import { KeyRound, Download, Lock, Send, RefreshCw, CheckCircle2 } from "lucide-react";
import { sha256 } from "@noble/hashes/sha256";
import {
  buildMerkleTree,
  fromHex,
  getMerkleProof,
  randomBytes32,
  toHex,
  wotsSign,
  type MerkleTree,
} from "@/lib/wots";
import {
  confirmLeaf,
  fetchVault,
  registerVault,
  reserveLeaf,
  type VaultStatus,
} from "@/lib/api";

interface GeneratedKeyset {
  masterSeedHex: string;
  pubSeedHex: string;
  merkleRootHex: string;
  height: number;
  tree: MerkleTree;
}

export function VaultStudio() {
  const [height, setHeight] = useState<number>(3);
  const [mode, setMode] = useState<"pure_pq" | "hybrid">("pure_pq");
  const [ed25519Pubkey, setEd25519Pubkey] = useState("");
  const [keyset, setKeyset] = useState<GeneratedKeyset | null>(null);

  const [contractId, setContractId] = useState("");
  const [vault, setVault] = useState<VaultStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [messageText, setMessageText] = useState("Transfer 25 XLM to G... on Testnet");
  const [signedOutput, setSignedOutput] = useState<{
    leafIndex: number;
    generation: number;
    msgHashHex: string;
    wotsSigHex: string;
    proofHex: string[];
  } | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleGenerateKeys() {
    setErrorMsg(null);
    const masterSeed = randomBytes32();
    const pubSeed = randomBytes32();
    const tree = buildMerkleTree(masterSeed, pubSeed, height);
    setKeyset({
      masterSeedHex: toHex(masterSeed),
      pubSeedHex: toHex(pubSeed),
      merkleRootHex: toHex(tree.root),
      height,
      tree,
    });
    setSignedOutput(null);
    setStatusMsg(
      `Generated ${1 << height}-leaf Merkle WOTS+ tree locally. Private seed never leaves your browser.`
    );
  }

  function handleDownloadBackup() {
    if (!keyset) return;
    const blob = new Blob(
      [
        JSON.stringify(
          {
            protocol: "quasarpq-wots-v1",
            masterSeedHex: keyset.masterSeedHex,
            pubSeedHex: keyset.pubSeedHex,
            merkleRootHex: keyset.merkleRootHex,
            treeHeight: keyset.height,
          },
          null,
          2
        ),
      ],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quasarpq-keyset-${keyset.merkleRootHex.slice(0, 8)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleRegisterVault() {
    if (!keyset || busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      const registered = await registerVault({
        contractId: contractId.trim(),
        merkleRoot: keyset.merkleRootHex,
        pubSeed: keyset.pubSeedHex,
        treeHeight: keyset.height,
        mode,
        ed25519Pubkey: mode === "hybrid" ? ed25519Pubkey.trim() : null,
      });
      setVault(registered);
      setStatusMsg(`Registered vault ${registered.contractId} with atomic OTS leaf tracking.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to register vault");
    } finally {
      setBusy(false);
    }
  }

  async function handleRefreshVault() {
    if (busy || !contractId.trim()) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      const v = await fetchVault(contractId.trim());
      setVault(v);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Vault lookup failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleReserveAndSign() {
    if (!keyset || !vault || busy) return;
    if (
      keyset.merkleRootHex !== vault.merkleRoot ||
      keyset.pubSeedHex !== vault.pubSeed ||
      keyset.height !== vault.treeHeight
    ) {
      setErrorMsg(
        "Loaded keyset does not match the registered vault's Merkle root, public seed, or tree height."
      );
      return;
    }
    setErrorMsg(null);
    setBusy(true);
    try {
      const reservation = await reserveLeaf(vault.contractId);
      const msgHash = sha256(new TextEncoder().encode(messageText));
      const wotsSig = wotsSign(
        fromHex(keyset.masterSeedHex),
        fromHex(keyset.pubSeedHex),
        reservation.leafIndex,
        msgHash
      );
      const proof = getMerkleProof(keyset.tree, reservation.leafIndex);

      setSignedOutput({
        leafIndex: reservation.leafIndex,
        generation: reservation.generation,
        msgHashHex: toHex(msgHash),
        wotsSigHex: toHex(wotsSig),
        proofHex: proof.map(toHex),
      });
      const updated = await fetchVault(vault.contractId);
      setVault(updated);
      setStatusMsg(
        `Reserved OTS leaf #${reservation.leafIndex} and generated 2,144-byte WOTS+ signature.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Reserve & sign failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmLeaf() {
    if (!vault || !signedOutput || busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      const updated = await confirmLeaf(vault.contractId, {
        generation: signedOutput.generation,
        leafIndex: signedOutput.leafIndex,
        txHash: `testnet_sim_${signedOutput.msgHashHex.slice(0, 16)}`,
      });
      setVault(updated);
      setStatusMsg(
        `Leaf #${signedOutput.leafIndex} permanently marked confirmed — replay is now impossible.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Confirm failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-400/20 bg-[#0b1121]/90 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              1. Client-Side Merkle WOTS+ Keygen
            </h2>
            <p className="text-sm text-slate-400">
              Generate a quantum-resistant Winternitz OTS+ tree locally in your browser.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            >
              <option value={2}>Height 2 (4 OTS leaves)</option>
              <option value={3}>Height 3 (8 OTS leaves)</option>
              <option value={4}>Height 4 (16 OTS leaves)</option>
            </select>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as "pure_pq" | "hybrid")}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            >
              <option value="pure_pq">Pure PQ (WOTS+ only)</option>
              <option value="hybrid">Hybrid (Ed25519 + WOTS+)</option>
            </select>
            <button
              type="button"
              onClick={handleGenerateKeys}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              <KeyRound className="h-4 w-4" />
              Generate PQ Tree
            </button>
          </div>
        </div>

        {mode === "hybrid" && (
          <div className="mt-4">
            <label className="mb-1 block text-xs text-slate-400">
              Classical Ed25519 Co-Signer Pubkey (64-char hex)
            </label>
            <input
              type="text"
              value={ed25519Pubkey}
              onChange={(e) => setEd25519Pubkey(e.target.value)}
              placeholder="64-char hex Ed25519 public key"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-200"
            />
          </div>
        )}

        {keyset && (
          <div className="mt-5 space-y-3 rounded-xl border border-emerald-500/25 bg-slate-950/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Merkle Root (On-Chain Commitment)
              </span>
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-200 hover:border-sky-400"
              >
                <Download className="h-3.5 w-3.5" />
                Export Key JSON
              </button>
            </div>
            <div className="break-all font-mono text-xs text-sky-300">
              {keyset.merkleRootHex}
            </div>
            <div className="text-xs text-slate-400">
              Public Seed: <span className="font-mono text-slate-300">{keyset.pubSeedHex}</span>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-sky-400/20 bg-[#0b1121]/90 p-6">
        <h2 className="text-lg font-semibold text-slate-100">
          2. Soroban Vault Registration & Atomic OTS Signing
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Bind your Merkle root to a deployed Soroban <code className="font-mono">QuasarAccount</code>{" "}
          contract and sign payloads with atomic anti-reuse leaf reservation.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={contractId}
            onChange={(e) => setContractId(e.target.value)}
            placeholder="Soroban Contract ID (C...)"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 font-mono text-xs text-slate-100"
          />
          <button
            type="button"
            disabled={!keyset || busy}
            onClick={handleRegisterVault}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
          >
            <Lock className="h-4 w-4" />
            Register Vault
          </button>
          <button
            type="button"
            disabled={busy || !contractId.trim()}
            onClick={handleRefreshVault}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-slate-200 hover:border-sky-400 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Load
          </button>
        </div>

        {vault && (
          <div className="mt-5 space-y-4 rounded-xl border border-sky-500/20 bg-slate-950/70 p-4">
            <div className="grid gap-3 text-xs sm:grid-cols-4">
              <div>
                <div className="text-slate-400">Mode</div>
                <div className="font-mono font-semibold text-sky-300">{vault.mode}</div>
              </div>
              <div>
                <div className="text-slate-400">Generation</div>
                <div className="font-mono font-semibold text-slate-200">#{vault.generation}</div>
              </div>
              <div>
                <div className="text-slate-400">Remaining OTS Leaves</div>
                <div className="font-mono font-semibold text-emerald-300">
                  {vault.remainingLeaves} / {vault.totalLeaves}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Confirmed / Reserved</div>
                <div className="font-mono text-slate-200">
                  [{vault.confirmedLeaves.join(",") || "—"}] / [{vault.reservedLeaves.join(",") || "—"}]
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-800 pt-4 sm:flex-row">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100"
              />
              <button
                type="button"
                disabled={!keyset || busy}
                onClick={handleReserveAndSign}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                Reserve Leaf & Sign
              </button>
            </div>

            {signedOutput && (
              <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-sky-300">
                    Signed with OTS Leaf #{signedOutput.leafIndex} (Gen {signedOutput.generation})
                  </span>
                  <button
                    type="button"
                    onClick={handleConfirmLeaf}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1 text-sky-300 hover:bg-sky-500/30"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confirm Broadcast
                  </button>
                </div>
                <div className="text-slate-400">
                  Payload SHA-256: <span className="font-mono text-slate-200">{signedOutput.msgHashHex}</span>
                </div>
                <div className="text-slate-400">
                  WOTS+ Signature ({signedOutput.wotsSigHex.length / 2} bytes):{" "}
                  <span className="font-mono text-slate-300">
                    {signedOutput.wotsSigHex.slice(0, 64)}...
                  </span>
                </div>
                <div className="text-slate-400">
                  Merkle Proof Siblings: <span className="font-mono text-slate-200">{signedOutput.proofHex.length}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {statusMsg && (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  );
}
