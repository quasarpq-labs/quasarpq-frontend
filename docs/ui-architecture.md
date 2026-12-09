# Contributor UI Architecture Guide & Component Examples

This guide documents the frontend architecture, design tokens, and reusable component patterns for **QuasarPQ** (`quasarpq-frontend`).

## Tech Stack & Directory Layout

- **Framework:** Next.js 15 App Router (`src/app/`) + React 19
- **Styling:** Tailwind CSS v4 (`src/app/globals.css`) with a dark-quantum palette (`slate-950` / `sky-400` / `emerald-400` / `amber-500`)
- **Icons:** `lucide-react`
- **Stellar & Post-Quantum Libs:** `@stellar/stellar-sdk`, `@creit.tech/stellar-wallets-kit`, `@noble/hashes`

```text
src/
├── app/
│   ├── globals.css          # Theme variables & base dark-quantum styling
│   ├── layout.tsx           # HTML shell, Inter & JetBrains Mono fonts
│   └── page.tsx             # Top-level tab shell (Scanner / PQ Vault Studio) & wallet state
├── components/
│   ├── QuantumScanner.tsx   # Stellar account quantum-exposure scanner
│   ├── VaultStudio.tsx      # Merkle WOTS+ post-quantum vault creation & signing flow
│   └── examples/
│       └── UiArchitectureExamples.tsx  # Type-checked Storybook-style usage stories
└── lib/
    ├── api.ts               # Horizon / backend API helpers
    ├── wallet.ts            # Stellar Wallets Kit connector
    └── wots.ts              # WOTS+ Merkle key & signature utilities
```

## Component Hierarchy & State Flow

1. `layout.tsx` loads `Inter` (`--font-sans`) and `JetBrains_Mono` (`--font-mono`) and applies the `dark` theme class.
2. `HomePage` (`src/app/page.tsx`) owns top-level client states: `tab` (`"scanner" | "vault"`) and `walletAddress` / `walletError`.
3. `QuantumScanner` accepts `connectedAddress: string | null` so users can scan their connected account or enter any Stellar public key.
4. `VaultStudio` encapsulates WOTS+ Merkle tree generation and Soroban vault workflows.

## Storybook-Style Usage Examples

See [`src/components/examples/UiArchitectureExamples.tsx`](../src/components/examples/UiArchitectureExamples.tsx) for type-checked story presets (`quantum-scanner-disconnected`, `quantum-scanner-connected`, and `vault-studio-default`).

## Verification Commands

```bash
npm run typecheck
npm run build
```
