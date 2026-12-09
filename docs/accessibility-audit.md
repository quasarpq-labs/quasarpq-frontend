# ARIA & Keyboard Navigation Audit

This document tracks the WCAG 2.1 AA ARIA and keyboard accessibility standards for `quasarpq-frontend`.

## Implemented Controls

- **Skip Link:** Keyboard-focusable `Skip to main content` link targeting `#main-content`.
- **WAI-ARIA Tablist (`src/app/page.tsx`):**
  - `role="tablist"` with `aria-label="QuasarPQ workspaces"`
  - `role="tab"` with `aria-selected`, `aria-controls`, and roving `tabIndex` (`0` for active, `-1` for inactive)
  - Keyboard navigation supporting `ArrowLeft`, `ArrowRight`, `Home`, and `End` with automatic focus transfer
  - `role="tabpanel"` linked via `aria-labelledby`
- **Live Error Announcements:** Wallet connection errors render with `role="alert"` and `aria-live="assertive"`.
- **Decorative Icons:** Lucide icons inside labeled buttons carry `aria-hidden="true"`.
- **Focus Visibility:** All interactive buttons use `focus-visible:ring-2 focus-visible:ring-sky-400`.
