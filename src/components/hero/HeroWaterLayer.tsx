'use client';

import React, { useEffect, useRef } from 'react';

interface HeroWaterLayerProps {
  /** Live horizontal Sun or Moon position (0..100%) so water reflection tracks real sky light */
  lightXPercent?: number;
  /** True for lunar silver-ivory shimmer at night, false for solar warm orange */
  isLunar?: boolean;
}

interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Modular Plane 2 (Water Basin): Authentic organic water reflections & interactive hover ripples.
 * - Strictly confined below the mountain shoreline with a soft top mask (zero lines on mountains).
 * - Organic broken sun/moon ray glints track live solar/lunar X position naturally across flowing water.
 * - Moving the cursor across the water on Page 1 or Page 2 spawns expanding elliptical 3D water ripples.
 * - Auto-pauses offscreen via IntersectionObserver and respects prefers-reduced-motion.
 */
export default function HeroWaterLayer({
  lightXPercent = 50,
  isLunar = false,
}: HeroWaterLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lightRef = useRef({ xPercent: lightXPercent, isLunar });

  useEffect(() => {
    lightRef.current = { xPercent: lightXPercent, isLunar };
  }, [lightXPercent, isLunar]);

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

    const ripples: WaterRipple[] = [];
    let lastSpawn = 0;

    // Pre-seeded organic broken glint wavelets (no uniform scanline grid!)
    const glints = Array.from({ length: 42 }, (_, i) => ({
      depth: Math.pow((i + 0.5) / 42, 1.45),
      xJitter: ((i * 37) % 100) / 100 - 0.5, // -0.5..0.5
      phase: i * 1.37,
      speed: 0.9 + (i % 5) * 0.28,
      widthFactor: 0.55 + ((i * 19) % 100) / 100,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || Math.floor(window.innerHeight * 0.28);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Interactive hover ripples whenever cursor sweeps over the bottom water zone
    const onMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion || !isVisible) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top + 8 || e.clientY > rect.bottom) return;
      const now = performance.now();
      if (now - lastSpawn < 75) return;
      lastSpawn = now;

      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      const depthNorm = Math.max(0.15, localY / Math.max(1, rect.height));

      ripples.push({
        x: localX,
        y: localY,
        radius: 4,
        maxRadius: 48 + depthNorm * 95,
        alpha: 0.42,
      });
      if (ripples.length > 18) ripples.shift();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const renderFrame = (ms: number) => {
      const t = ms * 0.0014;
      ctx.clearRect(0, 0, w, h);

      const { xPercent, isLunar: lunar } = lightRef.current;
      // Blend live solar/lunar X slightly toward center valley reflection
      const reflectX = w * (0.5 * 0.45 + (xPercent / 100) * 0.55);

      const coreRgb = lunar ? '243, 232, 213' : '255, 168, 82';
      const midRgb = lunar ? '190, 200, 220' : '255, 106, 0';

      // 1. Authentic broken organic sun/moon ray reflection glints on flowing dark water
      for (const g of glints) {
        const y = g.depth * h * 0.88 + h * 0.08;
        const sway =
          Math.sin(t * g.speed + g.phase) * (8 + g.depth * 24) +
          Math.cos(t * 0.7 - g.depth * 6) * (4 + g.depth * 10);
        const spread = (14 + g.depth * 110) * g.xJitter;
        const cx = reflectX + spread + sway;
        const halfW = (18 + g.depth * 76) * g.widthFactor * (0.75 + 0.25 * Math.sin(t * 1.8 + g.phase));
        const bandH = 1.4 + g.depth * 3.8;

        const shimmer = 0.55 + 0.45 * Math.sin(t * 2.2 + g.phase * 1.5);
        const alpha = (0.26 - g.depth * 0.1) * shimmer;

        const grad = ctx.createRadialGradient(cx, y, 0, cx, y, halfW);
        grad.addColorStop(0, `rgba(${coreRgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${midRgb}, ${(alpha * 0.48).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${midRgb}, 0)`);

        ctx.save();
        ctx.translate(cx, y);
        ctx.scale(1, bandH / halfW);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, halfW, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Interactive Expanding Perspective Water Ripples on Cursor Hover
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 1.45;
        rp.alpha *= 0.962;

        if (rp.radius >= rp.maxRadius || rp.alpha <= 0.012) {
          ripples.splice(i, 1);
          continue;
        }

        const rx = rp.radius;
        const ry = rp.radius * 0.22; // Perspective-foreshortened ellipse on water plane

        // Outer ripple crest
        ctx.strokeStyle = `rgba(${coreRgb}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner trailing ring
        if (rx > 16) {
          ctx.strokeStyle = `rgba(${midRgb}, ${(rp.alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
          ctx.stroke();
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
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none mix-blend-screen"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 100%)',
      }}
    />
  );
}
