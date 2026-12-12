# Contributor UI Architecture Guide

This guide documents the frontend architecture, Next.js App Router conventions, and component patterns used in `quasarpq-frontend`.

## Directory Structure

```text
src/
├── app/                # Next.js 15 App Router entrypoints, layouts, and global styles
│   ├── globals.css     # Tailwind CSS v4 imports and theme tokens
│   ├── layout.tsx      # Root layout (Server Component)
│   └── page.tsx        # Main landing / workspace page
├── components/         # Interactive feature components
│   ├── QuantumScanner.tsx
│   └── VaultStudio.tsx
└── lib/                # Client/shared utilities, API clients, and cryptography helpers
    ├── api.ts
    ├── wallet.ts
    └── wots.ts
```

## App Router & Component Conventions

1. **Server Components by Default:** Keep `src/app/layout.tsx` and route shells as Server Components. Add `'use client'` only at the boundary of interactive components that use React hooks, browser APIs, or wallet kits.
2. **Strict TypeScript:** Avoid `any`; define explicit prop interfaces and return types. Always verify changes with `npm run typecheck`.
3. **Styling:** Use Tailwind CSS v4 utility classes. Combine conditional classes with `clsx` and `tailwind-merge` rather than string concatenation.
4. **Domain Logic in `src/lib/`:** Keep API calls (`api.ts`), Stellar wallet integration (`wallet.ts`), and WOTS+ cryptography (`wots.ts`) out of UI components so components stay focused on presentation and state.

## Component & Doc Example

When adding a new reusable UI primitive, document its props and states clearly:

```tsx
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface StatusBadgeProps {
  label: string;
  variant?: 'neutral' | 'success' | 'warning';
  className?: string;
}

export function StatusBadge({
  label,
  variant = 'neutral',
  className,
}: StatusBadgeProps) {
  const styles = {
    neutral: 'bg-zinc-800 text-zinc-200 border-zinc-700',
    success: 'bg-emerald-950/60 text-emerald-300 border-emerald-700/50',
    warning: 'bg-amber-950/60 text-amber-300 border-amber-700/50',
  };

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
          styles[variant],
          className,
        ),
      )}
    >
      {label}
    </span>
  );
}
```

## Verification

Before opening a pull request, run:

```bash
npm run typecheck && npm run build
```
