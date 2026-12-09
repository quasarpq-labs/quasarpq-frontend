# Bundle Size Optimization — Storybook & Doc Examples

This guide documents practical Next.js 15 App Router patterns for keeping `quasarpq-frontend` First Load JS fast while supporting Stellar SDK and WOTS+ post-quantum signing flows.

## Interactive Example Component

Import `BundleOptimizationExample` from `src/components/BundleOptimizationExample.tsx` in documentation pages or Storybook stories:

```tsx
import { BundleOptimizationExample } from "@/components/BundleOptimizationExample";

export default function BundleOptimizationStory() {
  return <BundleOptimizationExample />;
}
```

## Recommended Patterns

1. **Dynamic client components (`next/dynamic`)**: Lazy-load heavy interactive panels (`VaultStudio`, `QuantumScanner`) when not immediately visible above the fold.
2. **Named ES imports for icons**: Import individual icons from `lucide-react` instead of namespace imports so tree-shaking removes unused SVGs.
3. **On-demand crypto modules**: Dynamically `import("@/lib/wots")` and `@stellar/stellar-sdk` inside user-triggered handlers rather than top-level route bundles.

## Verification

Run the production build and inspect the Next.js route table:

```bash
npm run typecheck && npm run build
```
