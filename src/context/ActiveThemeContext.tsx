'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEPTH_PAGES, DepthPageConfig, DepthPageId, PALETTE } from '@/config/theme';
import { useIsIndiaNight } from '@/hooks/useIndiaNight';

export interface ActiveThemeValue {
  activeId: DepthPageId | null;
  activeSection: DepthPageConfig | null;
  accentColor: string;
  accentGlow: string;
  accentHex: string;
  isHeroNight: boolean;
}

const DEFAULT_VALUE: ActiveThemeValue = {
  activeId: null,
  activeSection: null,
  accentColor: PALETTE.heroCssAccent,
  accentGlow: PALETTE.heroCssGlow,
  accentHex: PALETTE.heroDay,
  isHeroNight: false,
};

const ActiveThemeContext = createContext<ActiveThemeValue>(DEFAULT_VALUE);

/**
 * Single shared scroll + day/night theme provider.
 * Replaces 5 duplicate scroll listeners & 30s timers across BrandMark, RightDotRail,
 * CursorOrangeTrail, GlobalJourneyDiver, and SceneryModeToggle.
 */
export function ActiveThemeProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<DepthPageId | null>(null);
  const isNight = useIsIndiaNight();

  useEffect(() => {
    const sections = DEPTH_PAGES.map((p) => document.getElementById(p.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;

      if (window.scrollY < vh * 0.55) {
        setActiveId((prev) => (prev !== null ? null : prev));
        return;
      }

      const probeY = vh * 0.48;
      let matched: DepthPageId | null = null;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = sec.id as DepthPageId;
          break;
        }
      }

      if (!matched) {
        let bestDist = Infinity;
        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          const center = (rect.top + rect.bottom) * 0.5;
          const dist = Math.abs(center - probeY);
          if (dist < bestDist) {
            bestDist = dist;
            matched = sec.id as DepthPageId;
          }
        }
      }

      setActiveId((prev) => (prev !== matched ? matched : prev));
    };

    const scheduleCheck = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  const value = useMemo<ActiveThemeValue>(() => {
    const activeSection = activeId
      ? (DEPTH_PAGES.find((p) => p.id === activeId) ?? null)
      : null;

    return {
      activeId,
      activeSection,
      accentColor: activeSection?.color ?? PALETTE.heroCssAccent,
      accentGlow: activeSection?.glowColor ?? PALETTE.heroCssGlow,
      accentHex: activeSection?.color ?? (isNight ? PALETTE.heroNight : PALETTE.heroDay),
      isHeroNight: !activeSection && isNight,
    };
  }, [activeId, isNight]);

  return <ActiveThemeContext.Provider value={value}>{children}</ActiveThemeContext.Provider>;
}

export function useActiveThemeContext(): ActiveThemeValue {
  return useContext(ActiveThemeContext);
}
