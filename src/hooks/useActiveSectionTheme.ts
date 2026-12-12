'use client';

import { useEffect, useState } from 'react';
import { CHAKRAS, ChakraConfig, ChakraId } from '@/types/chakra';
import { useIsIndiaNight } from '@/hooks/useIndiaNight';

const SURFACE_DAY_ACCENT = '#FF6A00';
const SURFACE_DAY_GLOW = 'rgba(255, 106, 0, 0.45)';
const SURFACE_NIGHT_ACCENT = '#EAEFF5'; // Moonlit Pearl
const SURFACE_NIGHT_GLOW = 'rgba(201, 211, 223, 0.45)'; // Lunar Mist

/**
 * Tracks which depth section (01 -> 07) is currently active in the viewport and returns
 * its 10% accent color. On Page 1 (Hero), automatically switches between Electric Orange
 * (#FF6A00) by day and Moonlit Pearl (#EAEFF5) at night (IST).
 */
export function useActiveSectionTheme(): {
  activeId: ChakraId | null;
  activeSection: ChakraConfig | null;
  accentColor: string;
  accentGlow: string;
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

  const surfaceAccent = isNight ? SURFACE_NIGHT_ACCENT : SURFACE_DAY_ACCENT;
  const surfaceGlow = isNight ? SURFACE_NIGHT_GLOW : SURFACE_DAY_GLOW;

  return {
    activeId,
    activeSection,
    accentColor: activeSection?.color ?? surfaceAccent,
    accentGlow: activeSection?.glowColor ?? surfaceGlow,
    isHeroNight: !activeSection && isNight,
  };
}
