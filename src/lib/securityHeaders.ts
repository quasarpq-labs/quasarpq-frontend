export const REQUIRED_SECURITY_HEADERS = [
  'content-security-policy',
  'x-frame-options',
  'x-content-type-options',
  'referrer-policy',
] as const;

export function auditSecurityHeaders(headers: Record<string, string | undefined>) {
  const normalized = Object.fromEntries(
    Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])
  );
  const missing = REQUIRED_SECURITY_HEADERS.filter((h) => !normalized[h]);
  return { passed: missing.length === 0, missing };
}
