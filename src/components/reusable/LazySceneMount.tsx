'use client';

import React, { useEffect, useRef, useState } from 'react';

interface LazySceneMountProps {
  children: React.ReactNode;
}

/**
 * Mounts heavy canvas/SVG depth scenes only when within 1 viewport of the screen
 * (`rootMargin: '100% 0px'`). Prevents all 7 depth scenes from allocating GPU canvas
 * backing memory simultaneously on initial page load.
 */
export default function LazySceneMount({ children }: LazySceneMountProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setMounted(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: '100% 0px 100% 0px', threshold: 0 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      {mounted ? children : null}
    </div>
  );
}
