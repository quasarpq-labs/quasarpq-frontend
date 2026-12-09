# Next.js Metadata & OpenGraph Tags Guide

Reference configuration for `src/app/layout.tsx` OpenGraph and Twitter social cards in `quasarpq-frontend`.

```ts
export const metadata = {
  title: 'QuasarPQ | Post-Quantum Stellar Vault',
  openGraph: {
    title: 'QuasarPQ',
    description: 'Post-quantum WOTS+ signatures for Stellar Soroban.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};
```
