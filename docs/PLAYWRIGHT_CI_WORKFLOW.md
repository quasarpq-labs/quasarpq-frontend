# Playwright CI Workflow Guide

Example GitHub Actions workflow and local commands for running Playwright E2E tests in `quasarpq-frontend`.

## Local Execution

```bash
npx playwright install --with-deps chromium
npm run build
npx playwright test
```

## GitHub Actions Snippet

```yaml
- name: Run Playwright tests
  run: npx playwright test --reporter=list
```
