'use client';

import { useEffect, useState } from 'react';

// True while the referenced element is near the viewport. Used to pause
// WebGL render loops for canvases that are off-screen.
export function useInView(ref, rootMargin = '150px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
