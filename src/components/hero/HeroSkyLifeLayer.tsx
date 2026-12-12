'use client';

import React, { useEffect, useRef } from 'react';

interface HeroSkyLifeLayerProps {
  /** True when Sun is up (birds fly periodically across sky) */
  showBirds: boolean;
  /** True when Moon is up (night, dawn, dusk — twinkling stars appear) */
  showStars: boolean;
}

interface Bird {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
  opacity: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

/**
 * Modular Sky Atmosphere Layer (Page 1 & Page 2):
 * - Daytime / Dawn / Dusk: Occasional small flocks of distant silhouetted birds gliding across the sky.
 * - Night / Dawn / Dusk: Subtle twinkling stars across the upper obsidian sky.
 * Auto-pauses offscreen via IntersectionObserver and honors prefers-reduced-motion.
 */
export default function HeroSkyLifeLayer({ showBirds, showStars }: HeroSkyLifeLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let w = 0;
    let h = 0;

    // Organic, non-linear seeded PRNG (Mulberry32) so stars scatter naturally with zero grid/line patterns
    let seed = 0x5f3759df;
    const nextRand = () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const stars: Star[] = Array.from({ length: 68 }, () => ({
      x: 0.02 + nextRand() * 0.96,
      // Weight slightly higher in the upper sky while keeping random depth down to the ridge
      y: 0.03 + Math.pow(nextRand(), 1.18) * 0.72,
      r: nextRand() > 0.86 ? 1.55 : nextRand() > 0.5 ? 1.0 : 0.65,
      phase: nextRand() * Math.PI * 2,
      speed: 0.65 + nextRand() * 1.6,
    }));

    const birds: Bird[] = [];
    let nextFlockAt = 0;

    const spawnFlock = (nowMs: number) => {
      const fromLeft = Math.random() > 0.45;
      const count = 2 + Math.floor(Math.random() * 4); // 2 to 5 distant birds
      const baseY = h * (0.14 + Math.random() * 0.36);
      const speed = (0.45 + Math.random() * 0.45) * (fromLeft ? 1 : -1);

      for (let i = 0; i < count; i++) {
        birds.push({
          x: fromLeft ? -30 - i * (18 + Math.random() * 14) : w + 30 + i * (18 + Math.random() * 14),
          y: baseY + (Math.random() - 0.5) * 28,
          vx: speed * (0.9 + Math.random() * 0.2),
          vy: (Math.random() - 0.5) * 0.08,
          size: 3.5 + Math.random() * 3.0,
          wingPhase: Math.random() * Math.PI * 2,
          wingSpeed: 0.075 + Math.random() * 0.035,
          opacity: 0.48 + Math.random() * 0.32,
        });
      }
      // Next random flock in 7–15 seconds
      nextFlockAt = nowMs + 7000 + Math.random() * 8000;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || Math.floor(window.innerHeight * 0.62);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const renderFrame = (ms: number) => {
      const t = ms * 0.001;
      ctx.clearRect(0, 0, w, h);

      // 1. Night / Twilight Stars
      if (showStars) {
        for (const s of stars) {
          const twinkle = prefersReducedMotion
            ? 0.6
            : 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          ctx.fillStyle = `rgba(234, 239, 245, ${twinkle.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Random Distant Flapping Birds (Day / Dawn / Dusk)
      if (showBirds && !prefersReducedMotion) {
        if (nextFlockAt === 0) {
          // Spawn first subtle flock after 2.5s
          nextFlockAt = ms + 2500;
        } else if (ms >= nextFlockAt && birds.length < 8) {
          spawnFlock(ms);
        }

        for (let i = birds.length - 1; i >= 0; i--) {
          const b = birds[i];
          b.x += b.vx;
          b.y += b.vy + Math.sin(t * 1.4 + b.wingPhase) * 0.12;
          b.wingPhase += b.wingSpeed;

          const flap = Math.sin(b.wingPhase) * b.size * 0.65;
          ctx.strokeStyle = `rgba(255, 168, 102, ${b.opacity.toFixed(3)})`;
          ctx.lineWidth = 1.15;
          ctx.lineCap = 'round';

          ctx.beginPath();
          // Left wing arc
          ctx.moveTo(b.x - b.size, b.y - flap);
          ctx.quadraticCurveTo(b.x - b.size * 0.45, b.y - b.size * 0.45, b.x, b.y);
          // Right wing arc
          ctx.quadraticCurveTo(b.x + b.size * 0.45, b.y - b.size * 0.45, b.x + b.size, b.y - flap);
          ctx.stroke();

          if (b.x < -90 || b.x > w + 90) {
            birds.splice(i, 1);
          }
        }
      }
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      renderFrame(ms);
      rafId = window.requestAnimationFrame(loop);
    };

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisible = visible;
        if (visible && !prefersReducedMotion) {
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(loop);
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
  }, [showBirds, showStars]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none"
    />
  );
}
