'use client';

import React, { useEffect, useRef } from 'react';

export interface WormholeVortexProps {
  /** 'full' = enormous active wormhole on Page 04; 'receding' = shrinking portal at top of Page 05 */
  mode?: 'full' | 'receding';
  /** Active accent hex (#31D879 Green on Page 04, #FFD52A Yellow on Page 05) */
  color?: string;
}

interface SwallowedMote {
  angle: number;
  radius: number;
  maxRadius: number;
  angularVel: number;
  radialSpeed: number;
  size: number;
  isFishStreak: boolean;
  alpha: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return [49, 216, 121];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Reusable Surreal Gravitational Wormhole Vortex Canvas (z-[2], strictly behind content cards z-10).
 * - Renders a pitch-black event horizon, warped photon rings, counter-rotating logarithmic spiral
 *   energy arms, and curved debris/fish streaks physically spiraling inward & being swallowed.
 * - ~30fps throttle, DPR <= 1.5, auto-paused offscreen via IntersectionObserver, zero SVG blur filters.
 */
export default function WormholeVortex({
  mode = 'full',
  color = '#31D879',
}: WormholeVortexProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [r, g, b] = hexToRgb(color);
    const rgb = `${r}, ${g}, ${b}`;

    let rafId = 0;
    let isVisible = false;
    let w = 0;
    let h = 0;
    let lastRenderMs = 0;
    let lastSimMs = performance.now();

    const motes: SwallowedMote[] = [];

    const spawnMote = (initialScatter = false): SwallowedMote => {
      const maxR = Math.max(w, h) * (mode === 'receding' ? 0.34 : 0.44);
      const radius = initialScatter
        ? 34 + Math.random() * (maxR - 34)
        : mode === 'receding'
          ? 26 + Math.random() * 24 // eject outward from the top-center mouth
          : maxR * (0.72 + Math.random() * 0.28); // spiral inward toward bottom-center mouth
      return {
        angle: Math.random() * Math.PI * 2,
        radius,
        maxRadius: maxR,
        angularVel: (mode === 'receding' ? -1 : 1) * (0.4 + Math.random() * 0.7),
        radialSpeed: 24 + Math.random() * 38,
        size: 1.4 + Math.random() * 2.4,
        isFishStreak: Math.random() < 0.2,
        alpha: 0.32 + Math.random() * 0.48,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (motes.length === 0) {
        const count = mode === 'receding' ? 24 : w < 640 ? 42 : 68;
        for (let i = 0; i < count; i++) {
          motes.push(spawnMote(true));
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const renderFrame = (ms: number) => {
      const dt = Math.min(0.08, Math.max(0.001, (ms - lastSimMs) * 0.001));
      lastSimMs = ms;
      const t = ms * 0.001;

      ctx.clearRect(0, 0, w, h);

      // Connected back-to-back portal across the Page 04 (bottom-center) <-> Page 05 (top-center) seam!
      const cx = w * 0.5;
      const cy = mode === 'receding' ? 0 : h;
      const baseR = Math.min(w * 0.26, h * 0.24);
      const squashY = 0.44; // identical geometry on both sides so top & bottom mouths form ONE seamless vortex!

      // 1. Soft, understated outer gravitational aura (never competes with cards)
      const outerAura = ctx.createRadialGradient(cx, cy, baseR * 0.1, cx, cy, baseR * 1.75);
      outerAura.addColorStop(0, `rgba(${rgb}, 0.14)`);
      outerAura.addColorStop(0.42, `rgba(${rgb}, 0.055)`);
      outerAura.addColorStop(0.76, `rgba(${rgb}, 0.015)`);
      outerAura.addColorStop(1, 'rgba(8, 8, 8, 0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, squashY * 1.15);
      ctx.fillStyle = outerAura;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Surreal counter-rotating warped lensing rings & logarithmic spiral arms
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, squashY);

      const armCount = 5;
      for (let a = 0; a < armCount; a++) {
        const baseAngle = (a / armCount) * Math.PI * 2 + t * 0.48;
        ctx.beginPath();
        for (let step = 0; step <= 26; step++) {
          const frac = step / 26;
          const rad = baseR * (1.45 - frac * 1.14);
          const ang = baseAngle + frac * 3.0 + Math.sin(t * 1.2 + a) * 0.06;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(${rgb}, ${a % 2 === 0 ? '0.15' : '0.09'})`;
        ctx.lineWidth = a % 2 === 0 ? 1.8 : 1.0;
        ctx.stroke();
      }

      // Concentric warped accretion / photon rings (muted so cards stay effortless to read)
      const ringRadii = [1.28, 0.98, 0.74, 0.54, 0.38];
      ringRadii.forEach((mult, idx) => {
        const pulse = 1 + Math.sin(t * 1.6 - idx * 0.9) * 0.022;
        const rad = baseR * mult * pulse;
        ctx.save();
        ctx.rotate(t * (idx % 2 === 0 ? 0.3 : -0.38) + idx);
        ctx.strokeStyle =
          idx === 4
            ? 'rgba(243, 232, 213, 0.34)'
            : `rgba(${rgb}, ${(0.08 + idx * 0.05).toFixed(2)})`;
        ctx.lineWidth = idx === 4 ? 1.6 : 1.0;
        ctx.setLineDash(idx < 3 ? [rad * 0.45, rad * 0.3] : []);
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // 3. Swirling debris: sucked INWARD on Page 04 ('full'), spit OUTWARD on Page 05 ('receding')
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!prefersReducedMotion) {
          const closeness = 1 - Math.min(1, m.radius / Math.max(1, m.maxRadius));
          const speedBoost = 1 + closeness * closeness * 2.8;
          m.angle += m.angularVel * speedBoost * dt;

          if (mode === 'receding') {
            m.radius += m.radialSpeed * (0.65 + (1 - closeness) * 0.7) * dt;
            if (m.radius >= m.maxRadius) {
              motes[i] = spawnMote(false);
              continue;
            }
          } else {
            m.radius -= m.radialSpeed * speedBoost * dt;
            if (m.radius <= baseR * 0.24) {
              motes[i] = spawnMote(false);
              continue;
            }
          }
        }

        const normR = m.radius / Math.max(1, m.maxRadius);
        const fade = Math.min(1, (1 - normR) * 3.0) * Math.min(1, (m.radius - baseR * 0.24) / 24);
        const alpha = m.alpha * fade * 0.55;
        if (alpha <= 0.01) continue;

        const px = Math.cos(m.angle) * m.radius;
        const py = Math.sin(m.angle) * m.radius;
        const trailLen = m.isFishStreak ? 0.22 : 0.12;
        const tx = Math.cos(m.angle - trailLen) * (m.radius + 6);
        const ty = Math.sin(m.angle - trailLen) * (m.radius + 6);

        ctx.strokeStyle = m.isFishStreak
          ? `rgba(243, 232, 213, ${(alpha * 0.75).toFixed(3)})`
          : `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = m.isFishStreak ? m.size * 0.75 : m.size * 0.48;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();
      }

      // 4. Pitch-Black Event Horizon Core + Soft Luminous Photon Rim
      const horizonR = baseR * 0.34;
      const coreGrad = ctx.createRadialGradient(0, 0, horizonR * 0.35, 0, 0, horizonR * 1.25);
      coreGrad.addColorStop(0, 'rgba(3, 4, 4, 0.96)');
      coreGrad.addColorStop(0.68, 'rgba(4, 6, 5, 0.92)');
      coreGrad.addColorStop(0.84, `rgba(${rgb}, 0.42)`);
      coreGrad.addColorStop(0.92, 'rgba(243, 232, 213, 0.26)');
      coreGrad.addColorStop(1, 'rgba(8, 8, 8, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, horizonR * 1.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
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
  }, [mode, color]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block z-[2]"
    />
  );
}
