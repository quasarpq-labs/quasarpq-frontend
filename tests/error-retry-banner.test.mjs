import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("ErrorRetryBanner exposes accessible alert, retry, and dismiss controls", () => {
  const src = fs.readFileSync("src/components/ErrorRetryBanner.tsx", "utf8");
  assert.match(src, /export function ErrorRetryBanner/);
  assert.match(src, /role="alert"/);
  assert.match(src, /aria-live="assertive"/);
  assert.match(src, /onRetry/);
  assert.match(src, /onDismiss/);
  assert.match(src, /aria-label="Dismiss error banner"/);
});

test("HomePage wires ErrorRetryBanner for wallet connection failures", () => {
  const page = fs.readFileSync("src/app/page.tsx", "utf8");
  assert.match(page, /import \{ ErrorRetryBanner \} from "@\/components\/ErrorRetryBanner"/);
  assert.match(page, /<ErrorRetryBanner/);
  assert.match(page, /onRetry=\{handleConnect\}/);
  assert.match(page, /onDismiss=\{\(\) => setWalletError\(null\)\}/);
});
