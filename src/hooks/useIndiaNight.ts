'use client';

import { useEffect, useState } from 'react';

/**
 * Pure helper matching HeroIndiaSunLayer's solar window (05:30 -> 19:00 IST).
 * Returns true during India nighttime (19:00 -> 05:30 IST).
 */
export function isIndiaNightNow(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const h = hour + minute / 60;

  return h < 5.5 || h >= 19.0;
}

/**
 * Hydration-safe hook that tracks whether it is currently nighttime in India (IST).
 * Defaults to false during SSR, then syncs on mount and every 30s.
 */
export function useIsIndiaNight(): boolean {
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const sync = () => setIsNight(isIndiaNightNow(new Date()));
    sync();
    const id = window.setInterval(sync, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return isNight;
}

