'use client';

import React, { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

/**
 * Subtle, non-flashy trailing orange cursor glow.
 * - Moves smoothly with slight spring lag behind the cursor.
 * - On fast mouse sweeps, draws a soft fading warm-orange ribbon along the exact path
 *   and gracefully catches up & fades when stationary.
 * - Sleeps its rAF loop completely when idle (0% CPU at rest) and disables on touch/reduced-motion.
 */
export default function CursorOrangeTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = 0;
    let active = false;
    let hasMoved = false;

    const target = { x: -200, y: -200 };
    const head = { x: -200, y: -200 };
    const trail: TrailPoint[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      // Smooth spring catch-up toward real pointer
      const dx = target.x - head.x;
      const dy = target.y - head.y;
      const dist = Math.hypot(dx, dy);

      head.x += dx * 0.16;
      head.y += dy * 0.16;

      if (dist > 0.6) {
        trail.push({ x: head.x, y: head.y, life: 1.0 });
        if (trail.length > 26) trail.shift();
      }

      // Decay trail points smoothly
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.055;
        if (trail[i].life <= 0) {
          trail.splice(i, 1);
        }
      }

      // Draw faint soft path trail when cursor moves fast enough to leave a wake
      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const ratio = i / trail.length;
          const alpha = p1.life * ratio * 0.18;
          if (alpha <= 0.004) continue;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(255, 122, 26, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 10 + ratio * 22;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
      }

      // Draw faint radial ambient cursor aura at lagged head
      if (hasMoved) {
        const radius = Math.min(72, 46 + dist * 0.18);
        const aura = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, radius);
        aura.addColorStop(0, 'rgba(255, 138, 50, 0.16)');
        aura.addColorStop(0.45, 'rgba(255, 122, 26, 0.06)');
        aura.addColorStop(1, 'rgba(255, 122, 26, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(head.x, head.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sleep loop automatically once caught up and trail faded
      if (dist < 0.35 && trail.length === 0) {
        active = false;
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        head.x = e.clientX;
        head.y = e.clientY;
        hasMoved = true;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      wake();
    };

    const onMouseLeave = () => {
      hasMoved = false;
      wake();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
    />
  );
}
