import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  MAX_RECENT_SCANS,
  RECENT_SCANS_STORAGE_KEY,
  addRecentScan,
  createRecentScan,
  formatScanTimestamp,
  normalizeRecentScans,
  readRecentScans,
  removeRecentScan,
  shortenAddress,
  writeRecentScans,
} from "../src/lib/recentScans.ts";

const ADDRESS_A = "GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7";
const ADDRESS_B = "GBRPYHIL2CI3FNQ4BXLFMNDLFJUNPU2HY3ZMFSHONUCEOASW7QC7OX2H";

function makeRecord(overrides = {}) {
  return {
    id: `testnet:${ADDRESS_A}`,
    address: ADDRESS_A,
    network: "testnet",
    riskScore: 82,
    riskTier: "HIGH",
    scannedAt: "2026-12-10T05:12:00.000Z",
    ...overrides,
  };
}

function createStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    map,
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, value);
    },
  };
}

test("createRecentScan builds a network-scoped id and trims the address", () => {
  const record = createRecentScan({
    address: `  ${ADDRESS_A}  `,
    network: "testnet",
    riskScore: 82,
    riskTier: "HIGH",
    scannedAt: "2026-12-10T05:12:00.000Z",
  });
  assert.equal(record.id, `testnet:${ADDRESS_A}`);
  assert.equal(record.address, ADDRESS_A);
  assert.equal(record.riskScore, 82);
});

test("addRecentScan keeps newest first, de-duplicates, and caps the list", () => {
  const first = makeRecord();
  const second = makeRecord({
    id: `mainnet:${ADDRESS_B}`,
    address: ADDRESS_B,
    network: "mainnet",
    riskScore: 34,
    riskTier: "MEDIUM",
  });

  const withTwo = addRecentScan([first], second);
  assert.deepEqual(withTwo.map((item) => item.id), [second.id, first.id]);

  const reScanned = addRecentScan(withTwo, first);
  assert.deepEqual(reScanned.map((item) => item.id), [first.id, second.id]);
  assert.equal(reScanned.length, 2);

  assert.equal(addRecentScan(withTwo, first, 0).length, 0);
  assert.equal(MAX_RECENT_SCANS, 8);
});

test("addRecentScan never grows past the configured limit", () => {
  const records = [];
  for (let index = 0; index < MAX_RECENT_SCANS + 3; index += 1) {
    records.push(
      makeRecord({
        id: `testnet:addr-${index}`,
        address: `addr-${index}`,
      })
    );
  }
  const limited = addRecentScan([], records[0]);
  assert.equal(limited.length, 1);

  const filled = records.reduce((acc, record) => addRecentScan(acc, record), []);
  assert.equal(filled.length, MAX_RECENT_SCANS);
  assert.equal(filled[0].id, `testnet:addr-${MAX_RECENT_SCANS + 2}`);
});

test("removeRecentScan removes only the matching entry", () => {
  const first = makeRecord();
  const second = makeRecord({ id: `mainnet:${ADDRESS_B}`, address: ADDRESS_B, network: "mainnet" });
  assert.deepEqual(removeRecentScan([first, second], first.id), [second]);
  assert.deepEqual(removeRecentScan([first, second], "missing"), [first, second]);
});

test("normalizeRecentScans drops malformed, unknown, and duplicate entries", () => {
  const valid = makeRecord();
  const normalized = normalizeRecentScans([
    valid,
    { ...valid },
    { ...valid, id: "bad-network", network: "devnet" },
    { ...valid, id: "bad-score", riskScore: 140 },
    { ...valid, id: "bad-tier", riskTier: "SEVERE" },
    { ...valid, id: "bad-date", scannedAt: "not-a-date" },
    { id: "missing-address" },
    null,
    "nope",
  ]);
  assert.deepEqual(normalized, [valid]);
  assert.deepEqual(normalizeRecentScans("not-an-array"), []);
});

test("normalizeRecentScans caps the list and keeps the newest entries", () => {
  const records = Array.from({ length: 12 }, (_, index) =>
    makeRecord({ id: `testnet:entry-${index}`, address: `entry-${index}` })
  );
  const normalized = normalizeRecentScans(records, 3);
  assert.equal(normalized.length, 3);
  assert.deepEqual(
    normalized.map((item) => item.id),
    ["testnet:entry-0", "testnet:entry-1", "testnet:entry-2"]
  );
});

test("readRecentScans handles valid, missing, malformed, and unavailable storage", () => {
  const record = makeRecord();
  const valid = createStorage({ [RECENT_SCANS_STORAGE_KEY]: JSON.stringify([record]) });
  assert.deepEqual(readRecentScans(valid), [record]);

  assert.deepEqual(readRecentScans(createStorage()), []);
  assert.deepEqual(
    readRecentScans(createStorage({ [RECENT_SCANS_STORAGE_KEY]: "{not json" })),
    []
  );
  assert.deepEqual(readRecentScans(null), []);
});

test("writeRecentScans stores normalized JSON and fails safely", () => {
  const storage = createStorage();
  assert.equal(writeRecentScans([makeRecord(), { bad: true }], storage), true);
  const stored = JSON.parse(storage.map.get(RECENT_SCANS_STORAGE_KEY));
  assert.equal(stored.length, 1);
  assert.deepEqual(stored[0], makeRecord());

  const failing = {
    getItem() {
      return null;
    },
    setItem() {
      throw new Error("quota exceeded");
    },
  };
  assert.equal(writeRecentScans([makeRecord()], failing), false);
  assert.equal(writeRecentScans([makeRecord()], null), false);
});

test("shortenAddress and formatScanTimestamp are deterministic", () => {
  assert.equal(shortenAddress(ADDRESS_A, 8, 6), "GAAZI4TC...OCCWN7");
  assert.equal(shortenAddress("GABC", 8, 6), "GABC");
  assert.equal(shortenAddress("   "), "");
  assert.equal(formatScanTimestamp("2026-12-10T05:12:00.000Z"), "Dec 10, 05:12 UTC");
  assert.equal(formatScanTimestamp("not-a-date"), "Unknown time");
});

const componentSource = fs.readFileSync(
  path.resolve("src/components/RecentScansDrawer.tsx"),
  "utf8"
);
const exampleSource = fs.readFileSync(
  path.resolve("src/components/examples/RecentScansDrawerExamples.tsx"),
  "utf8"
);
const docSource = fs.readFileSync(path.resolve("docs/recent-scans-history.md"), "utf8");
const scannerSource = fs.readFileSync(path.resolve("src/components/QuantumScanner.tsx"), "utf8");

test("drawer exposes dialog semantics and labelled title and description", () => {
  assert.ok(componentSource.includes('role="dialog"'));
  assert.ok(componentSource.includes("aria-modal="));
  assert.ok(componentSource.includes("aria-labelledby={titleId}"));
  assert.ok(componentSource.includes("aria-describedby={descriptionId}"));
});

test("drawer handles Escape, traps Tab, restores focus, and locks scroll", () => {
  assert.ok(componentSource.includes('event.key === "Escape"'));
  assert.ok(componentSource.includes('event.key !== "Tab"'));
  assert.ok(componentSource.includes('document.addEventListener("keydown"'));
  assert.ok(componentSource.includes("previouslyFocused?.focus?.()"));
  assert.ok(componentSource.includes('document.body.style.overflow = "hidden"'));
});

test("drawer controls are labelled and meet the 44px touch target", () => {
  assert.ok(componentSource.includes('aria-label="Close recent scans"'));
  assert.ok(componentSource.includes("Re-scan"));
  assert.ok(componentSource.includes("Remove "));
  assert.ok(componentSource.includes("min-h-[44px]"));
  assert.ok(componentSource.includes("h-11 w-11"));
  assert.ok(componentSource.includes("focus-visible:outline"));
});

test("example exports sample data and both drawer variants", () => {
  assert.ok(exampleSource.includes("export const RECENT_SCANS_EXAMPLE_DATA"));
  assert.ok(exampleSource.includes("export function RecentScansDrawerExample("));
  assert.ok(exampleSource.includes('variant="inline"'));
  assert.ok(exampleSource.includes("Open overlay example"));
  assert.ok(exampleSource.includes('aria-haspopup="dialog"'));
});

test("scanner loads, records, and persists recent scans", () => {
  assert.ok(scannerSource.includes("readRecentScans()"));
  assert.ok(scannerSource.includes("addRecentScan(prev, createRecentScan(data))"));
  assert.ok(scannerSource.includes("writeRecentScans(recentScans)"));
  assert.ok(scannerSource.includes("RecentScansDrawer"));
});

test("docs describe the storage contract, accessibility, and verification", () => {
  assert.ok(docSource.includes("RecentScansDrawerExample"));
  assert.ok(docSource.includes("quasarpq.recentScans.v1"));
  assert.ok(docSource.includes("role=\"dialog\""));
  assert.ok(docSource.includes("Escape"));
  assert.ok(docSource.includes("npm run typecheck && npm run build"));
});
