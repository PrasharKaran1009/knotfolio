'use client';

import { useEffect, useState } from 'react';
import {
  DEFAULT_TIMEZONE,
  getActiveTimeZone,
  isNightInTimeZone,
  setActiveTimeZone,
  subscribeTimeZone,
  syncHeroModeAttribute,
} from '@/lib/timezone';

/**
 * Hydration-safe hook for the active hero timezone (defaults to India / Asia/Kolkata).
 */
export function useActiveTimeZone(): {
  timeZone: string;
  setTimeZone: (tz: string) => void;
} {
  const [timeZone, setTimeZoneState] = useState<string>(DEFAULT_TIMEZONE);

  useEffect(() => {
    const sync = () => setTimeZoneState(getActiveTimeZone());
    sync();
    return subscribeTimeZone(sync);
  }, []);

  return { timeZone, setTimeZone: setActiveTimeZone };
}

/**
 * Hydration-safe hook that tracks whether it is currently nighttime in the active timezone.
 * Also keeps html[data-hero-mode] synchronized for zero-flash CSS variables.
 */
export function useIsIndiaNight(): boolean {
  const { timeZone } = useActiveTimeZone();
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const sync = () => {
      const night = isNightInTimeZone(timeZone, new Date());
      setIsNight(night);
      syncHeroModeAttribute(timeZone);
    };
    sync();
    const id = window.setInterval(sync, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return isNight;
}
