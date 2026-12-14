'use client';

import { useEffect, useState } from 'react';
import { CHAKRAS, ChakraConfig, ChakraId } from '@/types/chakra';
import { useIsIndiaNight } from '@/hooks/useIndiaNight';

const SURFACE_CSS_ACCENT = 'var(--hero-accent)';
const SURFACE_CSS_GLOW = 'var(--hero-glow)';
const SURFACE_DAY_HEX = '#FF6A00';
const SURFACE_NIGHT_HEX = '#EAEFF5'; // Moonlit Pearl

/**
 * Tracks which depth section (01 -> 07) is currently active in the viewport and returns
 * its 10% accent color. On Page 1 (Hero), uses pre-paint CSS variables (--hero-accent / --hero-glow)
 * so there is zero orange flash on first paint at night.
 */
export function useActiveSectionTheme(): {
  activeId: ChakraId | null;
  activeSection: ChakraConfig | null;
  accentColor: string;
  accentGlow: string;
  accentHex: string;
  isHeroNight: boolean;
} {
  const [activeId, setActiveId] = useState<ChakraId | null>(null);
  const isNight = useIsIndiaNight();

  useEffect(() => {
    const sections = CHAKRAS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;

      // Still on Page 00 (Hero)
      if (window.scrollY < vh * 0.55) {
        setActiveId((prev) => (prev !== null ? null : prev));
        return;
      }

      const probeY = vh * 0.48;
      let matched: ChakraId | null = null;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = sec.id as ChakraId;
          break;
        }
      }

      if (!matched) {
        // Fallback: pick section whose center is closest to probeY
        let bestDist = Infinity;
        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          const center = (rect.top + rect.bottom) * 0.5;
          const dist = Math.abs(center - probeY);
          if (dist < bestDist) {
            bestDist = dist;
            matched = sec.id as ChakraId;
          }
        }
      }

      setActiveId((prev) => (prev !== matched ? matched : prev));
    };

    const scheduleCheck = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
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

  const activeSection = activeId
    ? (CHAKRAS.find((c) => c.id === activeId) ?? null)
    : null;

  return {
    activeId,
    activeSection,
    accentColor: activeSection?.color ?? SURFACE_CSS_ACCENT,
    accentGlow: activeSection?.glowColor ?? SURFACE_CSS_GLOW,
    accentHex: activeSection?.color ?? (isNight ? SURFACE_NIGHT_HEX : SURFACE_DAY_HEX),
    isHeroNight: !activeSection && isNight,
  };
}
