'use client';

import React, { useEffect, useRef } from 'react';
import { hexToRgb } from '@/config/theme';
import { useActiveSectionTheme } from '@/hooks/useActiveSectionTheme';

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

/**
 * Theme-synced, non-flashy trailing cursor glow.
 * - Smoothly morphs color to match the active section's 10% accent (Orange -> Violet -> Indigo -> ... -> Red).
 * - Draws a smooth tapered spline wake when moving fast (zero stepped bead circles) and sleeps at 0% CPU at rest.
 */
export default function CursorOrangeTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { accentHex } = useActiveSectionTheme();
  const targetRgbRef = useRef<[number, number, number]>(hexToRgb(accentHex));
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetRgbRef.current = hexToRgb(accentHex);
    wakeRef.current?.();
  }, [accentHex]);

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
    const initialBootRgb: [number, number, number] =
      document.documentElement.dataset.heroMode === 'night'
        ? [234, 239, 245]
        : [...targetRgbRef.current];
    const curRgb: [number, number, number] = [...initialBootRgb];
    targetRgbRef.current = [...initialBootRgb];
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

      // Smoothly lerp RGB toward active section accent
      const tr = targetRgbRef.current;
      curRgb[0] += (tr[0] - curRgb[0]) * 0.1;
      curRgb[1] += (tr[1] - curRgb[1]) * 0.1;
      curRgb[2] += (tr[2] - curRgb[2]) * 0.1;
      const colorDiff =
        Math.abs(tr[0] - curRgb[0]) +
        Math.abs(tr[1] - curRgb[1]) +
        Math.abs(tr[2] - curRgb[2]);

      const r = Math.round(curRgb[0]);
      const g = Math.round(curRgb[1]);
      const b = Math.round(curRgb[2]);

      const dx = target.x - head.x;
      const dy = target.y - head.y;
      const dist = Math.hypot(dx, dy);

      head.x += dx * 0.18;
      head.y += dy * 0.18;

      if (dist > 0.7) {
        trail.push({ x: head.x, y: head.y, life: 1.0 });
        if (trail.length > 24) trail.shift();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.06;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      // Smooth continuous tapered ribbon (single path with linear fade — zero bead circles)
      if (trail.length > 2) {
        const tail = trail[0];
        const tip = trail[trail.length - 1];
        const grad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.11)`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.24)`);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length - 1; i++) {
          const midX = (trail[i].x + trail[i + 1].x) * 0.5;
          const midY = (trail[i].y + trail[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(trail[i].x, trail[i].y, midX, midY);
        }
        ctx.lineTo(tip.x, tip.y);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Two stacked translucent strokes replace expensive ctx.filter = 'blur(6px)' (~10x faster on iGPUs)
        const baseWidth = Math.min(20, 8 + dist * 0.16);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = baseWidth * 2.1;
        ctx.stroke();

        ctx.globalAlpha = 0.85;
        ctx.lineWidth = baseWidth * 0.85;
        ctx.stroke();
        ctx.restore();
      }

      // Faint radial ambient cursor aura at lagged head
      if (hasMoved) {
        const radius = Math.min(72, 46 + dist * 0.16);
        const aura = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, radius);
        aura.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.17)`);
        aura.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.06)`);
        aura.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(head.x, head.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (dist < 0.35 && trail.length === 0 && colorDiff < 1.5) {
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
    wakeRef.current = wake;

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
      wakeRef.current = null;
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
