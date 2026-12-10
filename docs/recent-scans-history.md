# Recent Scans Local History Drawer - Storybook & Doc Example

This guide documents the **Recent scans** history drawer for the Quantum Threat Scanner and provides Storybook-style examples. History is stored only in the browser via `localStorage`; addresses and risk summaries never leave the device.

## Files

| File | Purpose |
| :--- | :--- |
| `src/components/RecentScansDrawer.tsx` | Accessible drawer and inline panel component |
| `src/lib/recentScans.ts` | Storage key, record model, validation, and pure helpers |
| `src/components/examples/RecentScansDrawerExamples.tsx` | Type-checked Storybook-style examples with sample data |
| `tests/recent-scans-history.test.mjs` | Unit and contract tests (`node --test`) |

## Storybook Usage

This repository does not currently ship a Storybook runtime. Following the existing documentation convention, examples live as type-checked components and can be imported by a story or docs page:

```tsx
import {
  RecentScansDrawerExample,
  RECENT_SCANS_EXAMPLE_DATA,
} from "@/components/examples/RecentScansDrawerExamples";

export default function RecentScansStory() {
  return <RecentScansDrawerExample />;
}
```

The example renders the drawer twice: once with `variant="inline"` as a bounded documentation preview, and once with the default overlay behavior behind a trigger button.

## Data Model

Each saved scan is a `RecentScanRecord`:

```ts
interface RecentScanRecord {
  id: string;              // "<network>:<address>"
  address: string;         // Stellar G... address
  network: "testnet" | "mainnet";
  riskScore: number;       // 0 - 100
  riskTier: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  scannedAt: string;       // ISO timestamp from the scanner API
}
```

Storage rules:

- Key: `quasarpq.recentScans.v1`
- Maximum entries: `MAX_RECENT_SCANS` (8)
- A repeat scan of the same address and network moves the entry to the top instead of duplicating it.
- Invalid, unknown, or duplicated entries are dropped by `normalizeRecentScans()` on read and write.
- `readRecentScans()` and `writeRecentScans()` never throw: unavailable storage, privacy mode, quota errors, and malformed JSON all fall back to an empty list or `false`.

## Component API

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `open` | `boolean` | required | Controls visibility; the overlay unmounts when closed |
| `scans` | `readonly RecentScanRecord[]` | required | Newest-first history entries |
| `onClose` | `() => void` | required | Called by Escape, the backdrop, and the close button |
| `onSelect` | `(scan) => void` | required | Triggered by the entry button to re-run a scan |
| `onRemove` | `(id: string) => void` | required | Removes one entry |
| `onClear` | `() => void` | required | Clears the whole history |
| `isScanning` | `boolean` | `false` | Disables entry buttons while a scan is running |
| `variant` | `"overlay" \| "inline"` | `"overlay"` | Inline renders a bounded panel without a backdrop or focus trap |

## Accessibility

- `role="dialog"` with `aria-labelledby` and `aria-describedby` wired to the title and privacy note.
- `aria-modal="true"` for the overlay variant; the backdrop is `aria-hidden`.
- `Escape` closes the overlay, and focus returns to the element that opened it.
- Tab and Shift+Tab are trapped inside the open overlay.
- Every icon-only control has an `aria-label` that includes the full address and action.
- Entry buttons expose network, risk score, tier, and scan time in their accessible name.
- Interactive controls use a minimum 44px touch target and a visible `focus-visible` outline.

## Scanner Integration

`QuantumScanner` loads history on mount, appends a record after each successful scan, and persists changes through the pure helper functions:

```tsx
const [recentScans, setRecentScans] = useState<RecentScanRecord[]>([]);

useEffect(() => {
  setRecentScans(readRecentScans());
}, []);

// After a successful scan:
setRecentScans((prev) => addRecentScan(prev, createRecentScan(result)));
```

## Verification

```bash
npm run typecheck && npm run build
node --test tests/recent-scans-history.test.mjs
```
