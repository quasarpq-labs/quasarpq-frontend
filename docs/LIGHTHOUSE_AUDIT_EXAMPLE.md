# Lighthouse Performance Audit Guide & Component Example

Reproducible Lighthouse audit checklist and lazy-loading example for `quasarpq-frontend`.

| Category | Target Score | Key Metrics |
| :--- | :---: | :--- |
| Performance | >= 90 | LCP <= 2.5s, CLS <= 0.1, INP <= 200ms |
| Accessibility | >= 95 | Landmarks, ARIA labels, keyboard focus rings |
| Best Practices | >= 95 | HTTPS, CSP headers, zero console errors |
| SEO | >= 90 | Valid metadata, viewport, semantic headings |

```bash
npm run typecheck && npm run build
npx lighthouse http://localhost:3000 --only-categories=performance,accessibility --output=json
```
