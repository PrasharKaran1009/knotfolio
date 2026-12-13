'use client';

import React, { useEffect, useRef } from 'react';

interface HeroDockDiverLayerProps {
  /** True during night mode */
  isNight?: boolean;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  age: number;
  life: number;
  peakAlpha: number;
  isDarkSmoke: boolean;
}

/**
 * Page 00 Dock Atmosphere Layer (z-[26]):
 * Continuous flowing & dissipating mist/smoke curling around the bottom-left dock & shoreline,
 * dynamically switching between Day (Electric Orange + obsidian smoke) and Night (Moonlit Pearl + obsidian smoke).
 */
export default function HeroDockDiverLayer({
  isNight = false,
}: HeroDockDiverLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isNightRef = useRef(isNight);

  useEffect(() => {
    isNightRef.current = isNight;
  }, [isNight]);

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

    const puffs: SmokePuff[] = [];

    const spawnPuff = (seedProgress = 0): SmokePuff => {
      const isNarrow = w < 360;
      const originX = w * (0.08 + Math.random() * 0.68);
      const originY = h * (0.48 + Math.random() * 0.36);
      const life = 4.2 + Math.random() * 3.8;
      const scale = isNarrow ? 0.72 : 1;
      return {
        x: originX + seedProgress * 26,
        y: originY - seedProgress * 12,
        vx: (5.5 + Math.random() * 6.5) * scale,
        vy: (-2.2 - Math.random() * 3.0) * scale,
        radius: (14 + Math.random() * 14) * scale,
        maxRadius: (44 + Math.random() * 36) * scale,
        age: seedProgress * life,
        life,
        peakAlpha: 0.14 + Math.random() * 0.10,
        isDarkSmoke: Math.random() < 0.34,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || Math.floor(window.innerWidth * 0.38);
      h = canvas.clientHeight || Math.floor(window.innerHeight * 0.34);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (puffs.length === 0) {
        for (let i = 0; i < 16; i++) {
          puffs.push(spawnPuff(i / 16));
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastMs = performance.now();

    const renderFrame = (ms: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ms - lastMs) * 0.001));
      lastMs = ms;

      const night = isNightRef.current;
      const glowRgb = night ? '201, 211, 223' : '255, 118, 28';
      const softRgb = night ? '143, 160, 181' : '195, 76, 12';

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        if (!prefersReducedMotion) {
          p.age += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt + Math.sin(ms * 0.0012 + i) * 0.12;

          if (p.age >= p.life || p.x > w + p.maxRadius) {
            puffs[i] = spawnPuff(0);
            continue;
          }
        }

        const progress = p.age / p.life;
        // Smooth bell curve: fade in gently, peak mid-drift, dissipate cleanly to 0
        const alpha = Math.sin(progress * Math.PI) * p.peakAlpha;
        if (alpha <= 0.003) continue;

        const r = p.radius + (p.maxRadius - p.radius) * progress;
        const grad = ctx.createRadialGradient(p.x, p.y, r * 0.06, p.x, p.y, r);

        if (p.isDarkSmoke) {
          grad.addColorStop(0, `rgba(10, 10, 12, ${(alpha * 1.45).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(${softRgb}, ${(alpha * 0.28).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        } else {
          grad.addColorStop(0, `rgba(${glowRgb}, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.48, `rgba(${softRgb}, ${(alpha * 0.42).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(1.35, 0.62); // Low-lying horizontal water mist shape
        ctx.translate(-p.x, -p.y);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      renderFrame(ms);
      rafId = window.requestAnimationFrame(loop);
    };

    if (prefersReducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisible = visible;
        if (visible && !prefersReducedMotion) {
          lastMs = performance.now();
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
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[26] overflow-hidden select-none">
      {/* Continuous Flowing & Dissipating Bridge Mist/Smoke */}
      <canvas
        ref={canvasRef}
        className="absolute left-0 bottom-0 w-[92%] sm:w-[40%] h-[28vh] sm:h-[32vh] block"
        style={{
          maskImage:
            'radial-gradient(ellipse 88% 85% at 45% 62%, black 20%, rgba(0,0,0,0.65) 55%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 85% at 45% 62%, black 20%, rgba(0,0,0,0.65) 55%, transparent 92%)',
        }}
      />
    </div>
  );
}
