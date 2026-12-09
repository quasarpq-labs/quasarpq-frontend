# CSP & Security Headers Guide (`next.config`)

Recommended HTTP security headers for `quasarpq-frontend` Next.js App Router deployments.

## Recommended Headers

| Header | Value | Purpose |
| :--- | :--- | :--- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; connect-src 'self' https://soroban-testnet.stellar.org` | Restrict script & RPC origins |
| `X-Frame-Options` | `DENY` | Prevent clickjacking |
| `X-Content-Type-Options` | `nosniff` | Prevent MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limit cross-origin referrer leakage |
