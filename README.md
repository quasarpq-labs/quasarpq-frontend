# QuasarPQ Frontend

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-000000.svg)](https://nextjs.org/)
[![Stellar WalletKit](https://img.shields.io/badge/Stellar-Wallets%20Kit-38bdf8.svg)](https://stellarwalletskit.dev/)
[![Drips Wave](https://img.shields.io/badge/Drips-Wave%20Open%20Source-0ea5e9.svg)](https://drips.network/wave)

**Dark Quantum/Aerospace Web Application for Stellar Quantum-Exposure Scanning & Client-Side Merkle WOTS+ Smart Vaults.**

`quasarpq-frontend` is the user interface of the **QuasarPQ** ecosystem (`quasarpq-labs`). All WOTS+ private `masterSeed` generation and signing happen strictly client-side in the browser—never transmitted over the network.

---

## What It Does

`quasarpq-frontend` is the web interface for **QuasarPQ** (`quasarpq-labs`). It lets users connect any Stellar wallet (Freighter, xBull, Albedo), scan any `G...` address for quantum-computing risk, generate a Merkle WOTS+ post-quantum key tree **entirely in the browser**, back up their keys locally, and sign payloads with atomic anti-reuse leaf tracking.

## The Problem It Solves

Post-quantum cryptography is typically locked behind complex CLI tools and raw byte buffers, while classical Stellar wallets remain exposed to future Shor's algorithm attacks. `quasarpq-frontend` gives everyday Stellar users and developers an intuitive, zero-trust-backend UI where private WOTS+ seeds never leave the browser.

## Who It Is For

- **Everyday Stellar Holders** who want an instant quantum-exposure risk audit of their `G...` wallet and a clear migration path to a Soroban PQ Smart Vault.
- **Security-Conscious Builders & Treasuries** managing post-quantum Merkle keysets and Hybrid (Ed25519 + WOTS+) signing flows.
- **Drips Wave Open-Source Contributors** building Next.js, Tailwind, Stellar Wallets Kit, and WebCrypto UX features.

---

## Ecosystem Repositories

| Repository | Purpose | Stack |
| :--- | :--- | :--- |
| **[quasarpq-contracts](https://github.com/quasarpq-labs/quasarpq-contracts)** | Soroban `__check_auth` PQ Smart Vault & WOTS+ verifier | Rust, Soroban SDK 30, WASM |
| **[quasarpq-backend](https://github.com/quasarpq-labs/quasarpq-backend)** | Quantum-Exposure Scanner API, WOTS+ SDK & atomic leaf store | TypeScript, Hono, SQLite |
| **[quasarpq-frontend](https://github.com/quasarpq-labs/quasarpq-frontend)** | Dark Quantum/Aerospace Web UI & client-side keygen | Next.js 15, Tailwind, WalletKit |

---

## Features

- **Quantum Threat Scanner**: Inspect any Stellar `G...` address (or connected Freighter/xBull/Albedo wallet) on Testnet or Mainnet for Shor's algorithm risk, ledger signature exposure, and signer configuration.
- **Client-Side Merkle WOTS+ Studio**: Generate `2^H`-leaf Merkle trees in-browser using `crypto.getRandomValues` + `@noble/hashes/sha256`, export JSON backups, and bind to a Soroban `QuasarAccount` contract.
- **Atomic OTS Signing**: Coordinates with `quasarpq-backend` to reserve unused leaf indices and enforces strict keyset-to-vault root/seed/height matching before signing.

---

## Quickstart

### Prerequisites
- Node.js `22+`
- Running instance of `quasarpq-backend` on `http://localhost:4000` (or set `NEXT_PUBLIC_BACKEND_URL`)

### Install, Build & Run
```bash
npm install
npm run typecheck
npm run build
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## Contributing & Drips Wave

We welcome open-source contributors via **[Drips Wave](https://drips.network/wave)**!
- Browse open issues labeled `good first issue` or `ready-for-agent`.
- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a Pull Request.
- Review [SECURITY.md](./SECURITY.md) for responsible disclosure.

## License

MIT — see [LICENSE](./LICENSE).
