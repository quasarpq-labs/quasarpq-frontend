# ErrorBoundary & Crash Recovery Guide

Usage and recovery patterns for React ErrorBoundaries in `quasarpq-frontend` App Router segments.

## Example

```tsx
'use client';

export default function SegmentError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert">
      <p>Something went wrong: {error.message}</p>
      <button type="button" onClick={reset}>Try again</button>
    </div>
  );
}
```
