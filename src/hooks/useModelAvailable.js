'use client';

import { useEffect, useState } from 'react';

// Checks whether a GLB file actually exists in /public before we try to load
// it, so a missing asset falls back to the procedural model instead of erroring.
export function useModelAvailable(url) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!url) return undefined;
    let cancelled = false;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setAvailable(res.ok && !type.includes('text/html'));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return available;
}
