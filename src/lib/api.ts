export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4000";

export interface QuantumScanResult {
  address: string;
  network: "testnet" | "mainnet";
  exists: boolean;
  riskScore: number;
  riskTier: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  publicKeyExposedOnLedger: boolean;
  xlmBalance: string;
  sequenceNumber: string | null;
  signersCount: number;
  hasMultisig: boolean;
  exposureFactors: string[];
  recommendations: string[];
  scannedAt: string;
}

export interface VaultStatus {
  contractId: string;
  merkleRoot: string;
  pubSeed: string;
  treeHeight: number;
  mode: "pure_pq" | "hybrid";
  ed25519Pubkey: string | null;
  generation: number;
  createdAt: string;
  totalLeaves: number;
  confirmedLeaves: number[];
  reservedLeaves: number[];
  remainingLeaves: number;
}

async function parseJsonSafe<T>(res: Response, fallbackError: string): Promise<T> {
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const errMsg =
      data && typeof data === "object" && "error" in data && typeof (data as { error: unknown }).error === "string"
        ? (data as { error: string }).error
        : `${fallbackError} (HTTP ${res.status})`;
    throw new Error(errMsg);
  }
  if (data === null || typeof data !== "object") {
    throw new Error("Unexpected empty response from server");
  }
  return data as T;
}

export async function scanAddress(
  address: string,
  network: "testnet" | "mainnet" = "testnet"
): Promise<QuantumScanResult> {
  const res = await fetch(
    `${BACKEND_URL}/api/scanner/${encodeURIComponent(address)}?network=${network}`
  );
  return parseJsonSafe<QuantumScanResult>(res, "Scan failed");
}

export async function registerVault(payload: {
  contractId: string;
  merkleRoot: string;
  pubSeed: string;
  treeHeight: number;
  mode: "pure_pq" | "hybrid";
  ed25519Pubkey?: string | null;
}): Promise<VaultStatus> {
  const res = await fetch(`${BACKEND_URL}/api/vaults`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJsonSafe<VaultStatus>(res, "Failed to register vault");
}

export async function fetchVault(contractId: string): Promise<VaultStatus> {
  const res = await fetch(
    `${BACKEND_URL}/api/vaults/${encodeURIComponent(contractId)}`
  );
  return parseJsonSafe<VaultStatus>(res, "Vault not found");
}

export async function reserveLeaf(contractId: string): Promise<{
  leafIndex: number;
  generation: number;
  totalLeaves: number;
  remainingAfter: number;
}> {
  const res = await fetch(
    `${BACKEND_URL}/api/vaults/${encodeURIComponent(contractId)}/reserve-leaf`,
    { method: "POST" }
  );
  return parseJsonSafe(res, "Failed to reserve OTS leaf");
}

export async function confirmLeaf(
  contractId: string,
  payload: {
    generation: number;
    leafIndex: number;
    txHash: string;
  }
): Promise<VaultStatus> {
  const res = await fetch(
    `${BACKEND_URL}/api/vaults/${encodeURIComponent(contractId)}/confirm-leaf`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
  return parseJsonSafe<VaultStatus>(res, "Failed to confirm OTS leaf");
}
