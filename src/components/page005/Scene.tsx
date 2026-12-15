'use client';

import React, { useEffect, useRef } from 'react';
import { hexToRgbString } from '@/config/theme';
import { WormholeVortex } from '@/components/reusable';

interface Page05SpaceSceneProps {
  /** Section 05 Yellow accent hex (#FFD52A) */
  color: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tinted: boolean;
}

interface Asteroid {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  rotSpeed: number;
  verts: number[];
  alpha: number;
}

interface WaterDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * Page 05 — Emergence in Outer Space (Solar Plexus · Project Docs · Yellow #FFD52A):
 * - Quiet, minimal deep-space backdrop for distraction-free technical reading.
 * - Sparse twinkling stars, slow-tumbling shaded rocky asteroids, and a few zero-G water
 *   droplets drifting away from the receding wormhole exit portal in the upper-right.
 * - Strictly BEHIND content cards (z-[1..2]), ~30fps, DPR <= 1.5, offscreen-paused.
 */
export default function Page05SpaceScene({ color }: Page05SpaceSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rgb = hexToRgbString(color, '255, 213, 42');
    let rafId = 0;
    let isVisible = false;
    let w = 0;
    let h = 0;
    let lastRenderMs = 0;
    let lastSimMs = performance.now();

    const stars: Star[] = [];
    const asteroids: Asteroid[] = [];
    const droplets: WaterDroplet[] = [];

    let seed = 0x51a7e29;
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const init = () => {
      stars.length = 0;
      asteroids.length = 0;
      droplets.length = 0;

      const starCount = w < 640 ? 48 : 88;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: rand() * w,
          y: rand() * h,
          r: 0.6 + rand() * 1.4,
          baseAlpha: 0.16 + rand() * 0.48,
          phase: rand() * Math.PI * 2,
          speed: 0.5 + rand() * 1.3,
          tinted: rand() < 0.28,
        });
      }

      const astCount = w < 640 ? 4 : 7;
      for (let i = 0; i < astCount; i++) {
        const numVerts = 7 + Math.floor(rand() * 3);
        const verts: number[] = [];
        for (let v = 0; v < numVerts; v++) {
          verts.push(0.72 + rand() * 0.42);
        }
        // Keep asteroids along outer perimeter so they never crowd reading cards
        const side = i % 2 === 0 ? rand() * 0.22 : 0.78 + rand() * 0.22;
        asteroids.push({
          x: side * w,
          y: (0.12 + rand() * 0.78) * h,
          vx: (rand() - 0.5) * 7,
          vy: (rand() - 0.5) * 4,
          r: 8 + rand() * 14,
          rot: rand() * Math.PI * 2,
          rotSpeed: (rand() - 0.5) * 0.35,
          verts,
          alpha: 0.24 + rand() * 0.2,
        });
      }

      const dropCount = w < 640 ? 8 : 14;
      for (let i = 0; i < dropCount; i++) {
        droplets.push({
          x: w * (0.36 + rand() * 0.28),
          y: h * (0.02 + rand() * 0.26),
          vx: (rand() - 0.5) * 16,
          vy: 6 + rand() * 12,
          r: 1.4 + rand() * 2.1,
          alpha: 0.18 + rand() * 0.22,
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
      const dt = Math.min(0.08, Math.max(0.001, (ms - lastSimMs) * 0.001));
      lastSimMs = ms;
      const t = ms * 0.001;

      ctx.clearRect(0, 0, w, h);

      // 1. Calm deep-space stars (subtle ivory & warm yellow tint)
      for (const s of stars) {
        const twinkle = 0.65 + 0.35 * Math.sin(t * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.tinted
          ? `rgba(${rgb}, ${alpha.toFixed(3)})`
          : `rgba(243, 232, 213, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Slow-drifting zero-G water droplets ejected outward from the top-center wormhole mouth
      for (const d of droplets) {
        if (!prefersReducedMotion) {
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          if (d.x < -20 || d.x > w + 20 || d.y > h * 0.72) {
            d.x = w * (0.44 + Math.random() * 0.12);
            d.y = h * (0.01 + Math.random() * 0.04);
          }
        }
        ctx.strokeStyle = `rgba(243, 232, 213, ${d.alpha.toFixed(3)})`;
        ctx.fillStyle = `rgba(${rgb}, ${(d.alpha * 0.25).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // 3. Tumbling shaded rocky asteroids with faint yellow rim-light
      for (const a of asteroids) {
        if (!prefersReducedMotion) {
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          a.rot += a.rotSpeed * dt;
          if (a.x < -a.r * 2) a.x = w + a.r * 2;
          if (a.x > w + a.r * 2) a.x = -a.r * 2;
          if (a.y < -a.r * 2) a.y = h + a.r * 2;
          if (a.y > h + a.r * 2) a.y = -a.r * 2;
        }

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);

        const grad = ctx.createLinearGradient(-a.r, -a.r, a.r, a.r);
        grad.addColorStop(0, `rgba(${rgb}, ${(a.alpha * 0.42).toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(34, 34, 38, ${(a.alpha * 1.4).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(10, 10, 12, 0.72)');

        ctx.fillStyle = grad;
        ctx.strokeStyle = `rgba(${rgb}, ${(a.alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        const len = a.verts.length;
        for (let i = 0; i < len; i++) {
          const ang = (i / len) * Math.PI * 2;
          const rad = a.r * a.verts[i];
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Tiny crater dimple
        ctx.strokeStyle = `rgba(243, 232, 213, ${(a.alpha * 0.25).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(a.r * 0.18, -a.r * 0.14, a.r * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      if (ms - lastRenderMs >= 32) {
        lastRenderMs = ms;
        renderFrame(ms);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          lastSimMs = performance.now();
          if (prefersReducedMotion) {
            renderFrame(lastSimMs);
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
  }, [color]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full block z-[1]"
      />
      {/* Connected Exit Mouth of the Wormhole — locked directly under Page 04's bottom-center sucking mouth */}
      <WormholeVortex mode="receding" color={color} />
    </div>
  );
}
