'use client';

import React, { useEffect, useRef } from 'react';

interface Page06PlanetSceneProps {
  /** Section 06 Orange accent hex (#FF8C24) */
  color: string;
}

interface SpaceStar {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
}

/**
 * Page 06 — Planet Approach (Sacral · Achievements · Orange #FF8C24):
 * - Deep-space starfield + an understated barren rocky planet silhouette emerging gracefully
 *   in the lower-right horizon with warm Orange rim-lighting, subtle craters, and two tiny
 *   distant civilization towers hinting at Page 07's volcanic world.
 * - Strictly BEHIND content cards (z-[1..2]), lightweight & never overpowers reading.
 */
export default function Page06PlanetScene({ color }: Page06PlanetSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = false;
    let w = 0;
    let h = 0;
    let lastRenderMs = 0;

    const stars: SpaceStar[] = [];
    let seed = 0x62b4a13;
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const init = () => {
      stars.length = 0;
      const count = w < 640 ? 40 : 72;
      for (let i = 0; i < count; i++) {
        stars.push({
          x: rand() * w,
          y: rand() * h,
          r: 0.6 + rand() * 1.3,
          alpha: 0.14 + rand() * 0.42,
          phase: rand() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stars.length === 0) init();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const renderFrame = (ms: number) => {
      const t = ms * 0.001;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const tw = 0.7 + 0.3 * Math.sin(t * 0.9 + s.phase);
        ctx.fillStyle = `rgba(243, 232, 213, ${(s.alpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      if (ms - lastRenderMs >= 45) {
        lastRenderMs = ms;
        renderFrame(ms);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          if (prefersReducedMotion) {
            renderFrame(performance.now());
          } else {
            cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(loop);
          }
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full block z-[1]"
      />

      {/* Complete, Unclipped Distant Rocky Planet Sphere floating in Deep Space (slowly approaching) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="pointer-events-none absolute right-4 sm:right-12 lg:right-20 top-[52%] w-[150px] sm:w-[205px] lg:w-[240px] h-auto z-[2] opacity-85 animate-planet-approach"
      >
        <defs>
          <radialGradient id="planet-body-grad" cx="26%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#231D19" />
            <stop offset="46%" stopColor="#120F0E" />
            <stop offset="100%" stopColor="#070708" />
          </radialGradient>
          <radialGradient id="planet-rim-glow" cx="50%" cy="50%" r="50%">
            <stop offset="68%" stopColor={color} stopOpacity="0" />
            <stop offset="88%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft spherical atmospheric rim halo */}
        <circle cx="180" cy="180" r="168" fill="url(#planet-rim-glow)" />

        {/* Complete barren rocky sphere — zero clipped edges */}
        <circle
          cx="180"
          cy="180"
          r="128"
          fill="url(#planet-body-grad)"
          stroke={color}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Subtle sunlit crescent rim highlight on upper-left edge facing the diver */}
        <path
          d="M 88 92 A 128 128 0 0 1 258 80"
          fill="none"
          stroke={color}
          strokeOpacity="0.55"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Subtle rocky craters */}
        <ellipse
          cx="142"
          cy="138"
          rx="18"
          ry="10"
          transform="rotate(-18 142 138)"
          fill="#0A0909"
          stroke={color}
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <ellipse
          cx="216"
          cy="214"
          rx="22"
          ry="12"
          transform="rotate(14 216 214)"
          fill="#0A0909"
          stroke={color}
          strokeOpacity="0.16"
          strokeWidth="0.9"
        />
        <ellipse
          cx="126"
          cy="218"
          rx="11"
          ry="6"
          transform="rotate(-26 126 218)"
          fill="#0A0909"
          stroke={color}
          strokeOpacity="0.16"
          strokeWidth="0.9"
        />

        {/* Tiny distant twin towers & volcanic silhouette on the upper horizon ridge */}
        <g opacity="0.72">
          <rect x="156" y="42" width="3.5" height="12" fill="#171412" stroke={color} strokeOpacity="0.52" strokeWidth="0.6" />
          <rect x="196" y="41" width="3.5" height="13" fill="#171412" stroke={color} strokeOpacity="0.52" strokeWidth="0.6" />
          <circle cx="157.8" cy="44" r="1.1" fill={color} opacity="0.9" />
          <circle cx="197.8" cy="43" r="1.1" fill={color} opacity="0.9" />
          <path d="M168 53 L176 42 L182 42 L190 53 Z" fill="#120E0D" stroke={color} strokeOpacity="0.38" strokeWidth="0.6" />
        </g>
      </svg>
    </div>
  );
}
