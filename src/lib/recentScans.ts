import type { QuantumScanResult } from "@/lib/api";

export const RECENT_SCANS_STORAGE_KEY = "quasarpq.recentScans.v1";
export const MAX_RECENT_SCANS = 8;

export type ScanNetwork = "testnet" | "mainnet";

export type ScanRiskTier = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface RecentScanRecord {
  id: string;
  address: string;
  network: ScanNetwork;
  riskScore: number;
  riskTier: ScanRiskTier;
  scannedAt: string;
}

export interface RecentScansStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const NETWORKS: readonly ScanNetwork[] = ["testnet", "mainnet"];
const RISK_TIERS: readonly ScanRiskTier[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

export function getBrowserStorage(): RecentScansStorage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function createRecentScan(result: QuantumScanResult): RecentScanRecord {
  const address = result.address.trim();
  return {
    id: `${result.network}:${address}`,
    address,
    network: result.network,
    riskScore: result.riskScore,
    riskTier: result.riskTier,
    scannedAt: result.scannedAt,
  };
}

export function addRecentScan(
  existing: readonly RecentScanRecord[],
  scan: RecentScanRecord,
  limit: number = MAX_RECENT_SCANS
): RecentScanRecord[] {
  const cappedLimit = Math.max(0, Math.floor(limit));
  if (cappedLimit === 0) return [];
  const withoutDuplicate = existing.filter((item) => item.id !== scan.id);
  return [scan, ...withoutDuplicate].slice(0, cappedLimit);
}

export function removeRecentScan(
  existing: readonly RecentScanRecord[],
  id: string
): RecentScanRecord[] {
  return existing.filter((item) => item.id !== id);
}

function isRecentScanRecord(value: unknown): value is RecentScanRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    record.id.length > 0 &&
    typeof record.address === "string" &&
    record.address.trim().length > 0 &&
    typeof record.network === "string" &&
    NETWORKS.includes(record.network as ScanNetwork) &&
    typeof record.riskScore === "number" &&
    Number.isFinite(record.riskScore) &&
    record.riskScore >= 0 &&
    record.riskScore <= 100 &&
    typeof record.riskTier === "string" &&
    RISK_TIERS.includes(record.riskTier as ScanRiskTier) &&
    typeof record.scannedAt === "string" &&
    !Number.isNaN(Date.parse(record.scannedAt))
  );
}

export function normalizeRecentScans(
  value: unknown,
  limit: number = MAX_RECENT_SCANS
): RecentScanRecord[] {
  if (!Array.isArray(value)) return [];
  const cappedLimit = Math.max(0, Math.floor(limit));
  const seen = new Set<string>();
  const records: RecentScanRecord[] = [];
  for (const entry of value) {
    if (!isRecentScanRecord(entry)) continue;
    if (seen.has(entry.id)) continue;
    seen.add(entry.id);
    records.push(entry);
    if (records.length >= cappedLimit) break;
  }
  return records;
}

export function readRecentScans(
  storage: RecentScansStorage | null = getBrowserStorage()
): RecentScanRecord[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(RECENT_SCANS_STORAGE_KEY);
    if (!raw) return [];
    return normalizeRecentScans(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function writeRecentScans(
  records: readonly RecentScanRecord[],
  storage: RecentScansStorage | null = getBrowserStorage()
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(RECENT_SCANS_STORAGE_KEY, JSON.stringify(normalizeRecentScans(records)));
    return true;
  } catch {
    return false;
  }
}

export function shortenAddress(address: string, leading = 6, trailing = 4): string {
  const trimmed = address.trim();
  if (!trimmed) return "";
  if (trimmed.length <= leading + trailing + 1) return trimmed;
  return `${trimmed.slice(0, leading)}...${trimmed.slice(-trailing)}`;
}

export function formatScanTimestamp(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "Unknown time";
  return `${parsed.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  })} UTC`;
}
