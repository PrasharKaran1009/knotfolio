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

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id as ChakraId);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScrollTop = () => {
      if (window.scrollY < window.innerHeight * 0.65) {
        setActiveId(null);
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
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
