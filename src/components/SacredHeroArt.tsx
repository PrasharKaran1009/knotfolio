'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import ChakraInteractiveOverlay from './ChakraInteractiveOverlay';
import CosmicNebulaBackdrop from './CosmicNebulaBackdrop';
import { ChakraConfig } from '@/types/chakra';

export default function SacredHeroArt() {
  const [selectedChakra, setSelectedChakra] = useState<ChakraConfig | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const geometryRef = useRef<HTMLImageElement>(null);
  const silhouetteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Lightweight GSAP Boot Fade-In (runs once on load)
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      tl.fromTo(
        geometryRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, delay: 0.1 }
      ).fromTo(
        silhouetteRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.0 },
        '-=0.7'
      );
    }, containerRef);

    // 2. Ultra-Light 2D Parallax via gsap.quickTo
    if (prefersReducedMotion || !parallaxRef.current) {
      return () => ctx.revert();
    }

    const xTo = gsap.quickTo(parallaxRef.current, 'x', { duration: 1.0, ease: 'power2.out' });
    const yTo = gsap.quickTo(parallaxRef.current, 'y', { duration: 1.0, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const normX = e.clientX / window.innerWidth - 0.5;
      const normY = e.clientY / window.innerHeight - 0.5;
      xTo(normX * -14);
      yTo(normY * -10);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-screen h-screen overflow-hidden flex items-center justify-center bg-[#040308] select-none"
    >
      {/* Layer 0: Pure CSS Drifting Deep-Space Nebula */}
      <CosmicNebulaBackdrop />

      {/* Full-Screen Viewport Cover Stage (3671x1541 aspect lock, zero black bars) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center shrink-0"
        style={{
          width: 'max(100vw, 238.222vh)',
          height: 'max(100vh, 41.978vw)',
          aspectRatio: '3671 / 1541',
        }}
      >
        {/* Lightweight 2D Parallax Layer */}
        <div
          ref={parallaxRef}
          className="relative w-full h-full flex items-center justify-center will-change-transform"
        >
          {/* Layer 1: Clean Sacred Geometry (1920x806 WebP) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={geometryRef}
            src="/assets/hero/opt/sacred_geometry.webp"
            alt="Sacred Geometry Celestial Coordinates"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
            draggable={false}
          />

          {/* Layer 2: Ethereal Mist Silhouette (840x630 WebP) */}
          <div
            ref={silhouetteRef}
            className="absolute left-1/2 -translate-x-1/2 top-[12.85%] pointer-events-none flex items-center justify-center z-10 transition-opacity duration-500"
            style={{
              width: '45.57%',
              opacity: selectedChakra ? 0.15 : 1,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.14) 0%, rgba(199, 125, 255, 0.06) 40%, transparent 68%)',
              }}
            />

            <div className="w-full flex items-center justify-center animate-silhouette-breathe">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero/opt/silhouette.webp"
                alt="Ethereal Mist Meditator"
                className="w-full h-auto object-contain select-none"
                draggable={false}
              />
            </div>
          </div>

          {/* Layer 3: 7 Lightweight Rotating Chakra Mandalas */}
          <ChakraInteractiveOverlay
            selectedChakraId={selectedChakra?.id ?? null}
            onSelectChakra={(chakra) => setSelectedChakra(chakra)}
          />
        </div>
      </div>
    </div>
  );
}
