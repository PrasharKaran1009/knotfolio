'use client';

import { useEffect, useRef, useState } from 'react';
import type { DiverState } from './DiverCharacter';

export interface DiverPhysicsConfig {
  /** Velocity damping per frame (e.g. 0.95 underwater, 0.995 outer space) */
  damping?: number;
  /** Constant vertical drift/gravity (positive = downward pull/gravity, negative = buoyancy) */
  gravity?: number;
  /** Allow pointer drag & throw */
  draggable?: boolean;
  /** Default diver state when not grabbed/thrown */
  baseState?: DiverState;
  /** Initial normalized anchor (0..1 of container) */
  initialX?: number;
  initialY?: number;
}

/**
 * Lightweight plain-JS requestAnimationFrame movement & drag/throw physics hook for DiverCharacter.
 * Applies position strictly via `transform: translate3d(...)` for 60fps mobile performance.
 */
export function useDiverEngine(
  containerRef: React.RefObject<HTMLElement | null>,
  {
    damping = 0.95,
    gravity = 0,
    draggable = true,
    baseState = 'idle',
    initialX = 0.82,
    initialY = 0.55,
  }: DiverPhysicsConfig = {}
) {
  const diverWrapRef = useRef<HTMLDivElement | null>(null);
  const [interactionState, setInteractionState] = useState<'none' | 'grabbed' | 'thrown'>('none');
  const [lookX, setLookX] = useState(0);
  const [facing, setFacing] = useState<1 | -1>(1);

  const physicsRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    initialized: false,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const syncBounds = () => {
      const box = containerRef.current?.getBoundingClientRect();
      if (!box) return null;
      if (!physicsRef.current.initialized) {
        physicsRef.current.x = box.width * initialX;
        physicsRef.current.y = box.height * initialY;
        physicsRef.current.initialized = true;
      }
      return box;
    };

    const tick = () => {
      const box = syncBounds();
      const wrap = diverWrapRef.current;
      const p = physicsRef.current;

      if (box && wrap) {
        if (!p.dragging && !prefersReducedMotion) {
          p.vy += gravity;
          p.vx *= damping;
          p.vy *= damping;
          p.x += p.vx;
          p.y += p.vy;

          const pad = 56;
          if (p.x < pad) {
            p.x = pad;
            p.vx = Math.abs(p.vx) * 0.55;
          } else if (p.x > box.width - pad) {
            p.x = box.width - pad;
            p.vx = -Math.abs(p.vx) * 0.55;
          }

          if (p.y < pad) {
            p.y = pad;
            p.vy = Math.abs(p.vy) * 0.55;
          } else if (p.y > box.height - pad) {
            p.y = box.height - pad;
            p.vy = -Math.abs(p.vy) * 0.55;
          }

          if (Math.hypot(p.vx, p.vy) < 0.35 && interactionState === 'thrown') {
            setInteractionState('none');
          }
        }

        wrap.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate3d(-50%, -50%, 0)`;
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    syncBounds();
    tick();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef, damping, gravity, initialX, initialY, interactionState]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    physicsRef.current.dragging = true;
    physicsRef.current.lastPointerX = e.clientX;
    physicsRef.current.lastPointerY = e.clientY;
    physicsRef.current.vx = 0;
    physicsRef.current.vy = 0;
    setInteractionState('grabbed');
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = containerRef.current?.getBoundingClientRect();
    if (!box) return;
    const p = physicsRef.current;

    if (p.dragging) {
      const dx = e.clientX - p.lastPointerX;
      const dy = e.clientY - p.lastPointerY;
      p.x += dx;
      p.y += dy;
      p.vx = dx * 0.85;
      p.vy = dy * 0.85;
      p.lastPointerX = e.clientX;
      p.lastPointerY = e.clientY;
      if (Math.abs(dx) > 1) setFacing(dx > 0 ? 1 : -1);
    } else {
      const relX = (e.clientX - box.left - p.x) / Math.max(120, box.width * 0.35);
      setLookX(Math.max(-1, Math.min(1, relX)));
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!physicsRef.current.dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    physicsRef.current.dragging = false;
    const speed = Math.hypot(physicsRef.current.vx, physicsRef.current.vy);
    setInteractionState(speed > 2.2 ? 'thrown' : 'none');
  };

  const activeState: DiverState =
    interactionState === 'grabbed'
      ? 'grabbed'
      : interactionState === 'thrown'
        ? 'thrown'
        : baseState;

  return {
    diverWrapRef,
    activeState,
    lookX,
    facing,
    pointerHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}
