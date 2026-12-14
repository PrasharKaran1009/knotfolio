'use client';

import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

export type DiverState =
  | 'idle'
  | 'sit'
  | 'swim'
  | 'thrust'
  | 'look'
  | 'panic'
  | 'grabbed'
  | 'thrown'
  | 'tumble'
  | 'unconscious'
  | 'wake'
  | 'land';

export interface DiverCharacterProps {
  /** Behavioral animation state (12 supported states) */
  state?: DiverState;
  /** Active page 10% accent hex (drives thruster plasma, visor sheen, HUD eyes & telemetry LEDs) */
  accentColor?: string;
  /** Horizontal head/visor turn (-1 = far left, 0 = center, 1 = far right) for 2.5D parallax */
  lookX?: number;
  /** Thruster flame power override (0..1). Defaults per state when omitted. */
  thrustPower?: number;
  /** Facing direction: 1 = right, -1 = left */
  facing?: 1 | -1;
  /** Rendered pixel width (height scales proportionally at 220:260) */
  size?: number;
  /** Renders a subtle elliptical ground/deck contact shadow underneath (great for sit/land) */
  showShadow?: boolean;
  /** Optional extra CSS class */
  className?: string;
}

const DEFAULT_THRUST_BY_STATE: Record<DiverState, number> = {
  idle: 0,
  sit: 0,
  swim: 0.22,
  thrust: 0.88,
  look: 0.12,
  panic: 1.0,
  grabbed: 0.16,
  thrown: 0.32,
  tumble: 0.45,
  unconscious: 0,
  wake: 0.58,
  land: 0.72,
};

/**
 * High-Craft 2.5D Chibi Tactical Diver (Layered SVG + GSAP).
 * - Multi-stop spherical helmet & armor shading (#F3E8D5 warm ivory + #14151A obsidian joints).
 * - Twin oxygen cylinders, braided air hose, chest life-support console, weighted boots & fins.
 * - Fake-3D head/visor turn with counter-shifting oxygen pack parallax.
 * - Dynamic accent-colored plasma thruster flames & expressive HUD visor eyes (zero SVG blur filters).
 */
export default function DiverCharacter({
  state = 'idle',
  accentColor = '#FF6A00',
  lookX = 0,
  thrustPower,
  facing = 1,
  size = 148,
  showShadow = false,
  className = '',
}: DiverCharacterProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<SVGSVGElement | null>(null);
  const bodyGroupRef = useRef<SVGGElement | null>(null);
  const packGroupRef = useRef<SVGGElement | null>(null);
  const helmetGroupRef = useRef<SVGGElement | null>(null);
  const visorGroupRef = useRef<SVGGElement | null>(null);
  const leftArmRef = useRef<SVGGElement | null>(null);
  const rightArmRef = useRef<SVGGElement | null>(null);
  const leftLegRef = useRef<SVGGElement | null>(null);
  const rightLegRef = useRef<SVGGElement | null>(null);
  const flameLeftRef = useRef<SVGGElement | null>(null);
  const flameRightRef = useRef<SVGGElement | null>(null);
  const thrustAuraRef = useRef<SVGEllipseElement | null>(null);

  const effectiveThrust = Math.max(
    0,
    Math.min(1, thrustPower ?? DEFAULT_THRUST_BY_STATE[state])
  );
  const clampedLook = Math.max(-1, Math.min(1, lookX));

  // 2.5D Fake-3D Visor Turn + Counter-Shifting Oxygen Tank Parallax
  useEffect(() => {
    const visor = visorGroupRef.current;
    const pack = packGroupRef.current;
    if (!visor) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const visorShiftX = clampedLook * 10.5;
    const visorScaleX = 1 - Math.abs(clampedLook) * 0.15;
    const packShiftX = -clampedLook * 4.5;

    if (prefersReducedMotion) {
      gsap.set(visor, { x: visorShiftX, scaleX: visorScaleX, transformOrigin: '50% 50%' });
      if (pack) gsap.set(pack, { x: packShiftX });
      return;
    }

    gsap.to(visor, {
      x: visorShiftX,
      scaleX: visorScaleX,
      duration: 0.28,
      ease: 'power2.out',
      transformOrigin: '50% 50%',
    });
    if (pack) {
      gsap.to(pack, { x: packShiftX, duration: 0.28, ease: 'power2.out' });
    }
  }, [clampedLook]);

  // 12-State GSAP Behavioral Choreography (compositor-only transform & opacity)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const body = bodyGroupRef.current;
      const helmet = helmetGroupRef.current;
      const lArm = leftArmRef.current;
      const rArm = rightArmRef.current;
      const lLeg = leftLegRef.current;
      const rLeg = rightLegRef.current;
      const fL = flameLeftRef.current;
      const fR = flameRightRef.current;
      const aura = thrustAuraRef.current;

      if (!body || !helmet || !lArm || !rArm || !lLeg || !rLeg) return;

      gsap.killTweensOf([body, helmet, lArm, rArm, lLeg, rLeg, fL, fR, aura]);
      gsap.set([body, helmet, lArm, rArm, lLeg, rLeg], { clearProps: 'transform' });

      // Twin Thruster Plasma Flames + Back-Glow Aura
      if (fL && fR) {
        if (effectiveThrust <= 0.02) {
          gsap.set([fL, fR], { scaleY: 0, opacity: 0, transformOrigin: '50% 0%' });
          if (aura) gsap.set(aura, { opacity: 0 });
        } else if (prefersReducedMotion) {
          gsap.set([fL, fR], {
            scaleY: 0.52 + effectiveThrust * 0.8,
            scaleX: 0.8 + effectiveThrust * 0.35,
            opacity: 0.88,
            transformOrigin: '50% 0%',
          });
          if (aura) gsap.set(aura, { opacity: effectiveThrust * 0.45 });
        } else {
          gsap.set([fL, fR], {
            scaleY: 0.58 + effectiveThrust * 0.88,
            scaleX: 0.88 + effectiveThrust * 0.36,
            opacity: 0.86 + effectiveThrust * 0.14,
            transformOrigin: '50% 0%',
          });
          gsap.to([fL, fR], {
            scaleY: 0.48 + effectiveThrust * 1.12,
            opacity: 0.72 + effectiveThrust * 0.28,
            duration: state === 'panic' ? 0.065 : 0.13,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: '50% 0%',
          });
          if (aura) {
            gsap.fromTo(
              aura,
              { opacity: effectiveThrust * 0.32 },
              {
                opacity: effectiveThrust * 0.56,
                duration: state === 'panic' ? 0.08 : 0.18,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              }
            );
          }
        }
      }

      if (prefersReducedMotion) return;

      switch (state) {
        case 'idle': {
          gsap.to(body, { y: -4.5, duration: 1.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(lLeg, { rotation: 8, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          gsap.to(rLeg, { rotation: -8, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          gsap.to(lArm, { rotation: 6, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '78% 16%' });
          gsap.to(rArm, { rotation: -6, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '22% 16%' });
          break;
        }
        case 'sit': {
          // Relaxed seated perch on a dock edge — rhythmic humming nod & swinging fins
          gsap.to(body, { y: -1.5, duration: 1.65, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(helmet, { rotation: 5.5, duration: 1.25, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 86%' });
          gsap.fromTo(
            lLeg,
            { rotation: -26, y: -4 },
            { rotation: -44, y: -4, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' }
          );
          gsap.fromTo(
            rLeg,
            { rotation: -42, y: -4 },
            { rotation: -22, y: -4, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' }
          );
          gsap.set(lArm, { rotation: 14, transformOrigin: '78% 16%' });
          gsap.set(rArm, { rotation: -16, transformOrigin: '22% 16%' });
          break;
        }
        case 'swim': {
          gsap.to(body, { rotation: 11, y: -6, duration: 1.35, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
          gsap.to(lArm, { rotation: -26, duration: 0.82, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '78% 16%' });
          gsap.to(rArm, { rotation: 24, duration: 0.82, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '22% 16%' });
          gsap.to(lLeg, { rotation: 24, duration: 0.52, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          gsap.to(rLeg, { rotation: -24, duration: 0.52, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          break;
        }
        case 'thrust': {
          gsap.to(body, { rotation: -13, y: -3, duration: 0.35, ease: 'power2.out', transformOrigin: '50% 50%' });
          gsap.to(helmet, { rotation: 4, duration: 0.58, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 86%' });
          gsap.to([lArm, rArm], { rotation: 16, duration: 0.42, ease: 'power2.out', transformOrigin: '50% 16%' });
          gsap.to([lLeg, rLeg], { rotation: 14, duration: 0.42, ease: 'power2.out', transformOrigin: '50% 8%' });
          break;
        }
        case 'look': {
          gsap.to(body, { y: -3.5, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(helmet, { rotation: 10, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 86%' });
          break;
        }
        case 'panic': {
          gsap.to(body, { x: 2.8, y: -3.5, rotation: -7, duration: 0.085, repeat: -1, yoyo: true, ease: 'none', transformOrigin: '50% 50%' });
          gsap.to(lArm, { rotation: -62, duration: 0.15, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '78% 16%' });
          gsap.to(rArm, { rotation: 62, duration: 0.15, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '22% 16%' });
          gsap.to(lLeg, { rotation: 32, duration: 0.12, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          gsap.to(rLeg, { rotation: -32, duration: 0.12, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          break;
        }
        case 'grabbed': {
          gsap.to(body, { rotation: -8, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 28%' });
          gsap.to([lLeg, rLeg], { rotation: 20, duration: 0.34, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 8%' });
          gsap.to(lArm, { rotation: -38, duration: 0.25, ease: 'power2.out', transformOrigin: '78% 16%' });
          gsap.to(rArm, { rotation: 38, duration: 0.25, ease: 'power2.out', transformOrigin: '22% 16%' });
          break;
        }
        case 'thrown': {
          gsap.to(body, { rotation: 19, duration: 0.28, ease: 'power2.out', transformOrigin: '50% 50%' });
          gsap.to([lArm, rArm], { rotation: -45, duration: 0.28, ease: 'power2.out', transformOrigin: '50% 16%' });
          break;
        }
        case 'tumble': {
          gsap.to(body, { rotation: 360, duration: 1.0, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
          gsap.to([lArm, rArm], { rotation: -36, duration: 0.38, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 16%' });
          break;
        }
        case 'unconscious': {
          gsap.to(body, { rotation: 15, y: 7, duration: 3.3, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
          gsap.to(helmet, { rotation: 13, duration: 2.9, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 86%' });
          gsap.set(lArm, { rotation: 20, transformOrigin: '78% 16%' });
          gsap.set(rArm, { rotation: -20, transformOrigin: '22% 16%' });
          gsap.set(lLeg, { rotation: -9, transformOrigin: '50% 8%' });
          gsap.set(rLeg, { rotation: 11, transformOrigin: '50% 8%' });
          break;
        }
        case 'wake': {
          gsap.fromTo(body, { rotation: 15 }, { rotation: 0, y: -4, duration: 0.9, ease: 'back.out(1.4)', transformOrigin: '50% 50%' });
          gsap.fromTo(helmet, { rotation: 13 }, { rotation: 0, duration: 0.8, ease: 'power2.out', transformOrigin: '50% 86%' });
          break;
        }
        case 'land': {
          gsap.to(body, { y: 4, rotation: 0, duration: 0.45, ease: 'power2.out', transformOrigin: '50% 50%' });
          gsap.set(lLeg, { rotation: 4, transformOrigin: '50% 8%' });
          gsap.set(rLeg, { rotation: -4, transformOrigin: '50% 8%' });
          gsap.set(lArm, { rotation: 10, transformOrigin: '78% 16%' });
          gsap.set(rArm, { rotation: -10, transformOrigin: '22% 16%' });
          break;
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [state, effectiveThrust]);

  const height = Math.round((size * 260) / 220);

  return (
    <svg
      ref={rootRef}
      width={size}
      height={height}
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Chibi diver character (${state})`}
      className={`select-none overflow-visible ${className}`}
      style={{
        transform: facing === -1 ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        {/* Spherical 2.5D Helmet Shell Shading */}
        <radialGradient id={`helmet-dome-${uid}`} cx="36%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="44%" stopColor="#F3E8D5" />
          <stop offset="80%" stopColor="#B8AFA0" />
          <stop offset="100%" stopColor="#6D665C" />
        </radialGradient>

        {/* Sculpted Ivory Suit Armor Shading */}
        <linearGradient id={`suit-armor-${uid}`} x1="18%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#FAF3E6" />
          <stop offset="52%" stopColor="#E5DAC8" />
          <stop offset="100%" stopColor="#9C9385" />
        </linearGradient>

        {/* Metallic Twin Oxygen Cylinders */}
        <linearGradient id={`tank-metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#17191E" />
          <stop offset="38%" stopColor="#3B404C" />
          <stop offset="72%" stopColor="#23262E" />
          <stop offset="100%" stopColor="#0E0F13" />
        </linearGradient>

        {/* Deep Recessed Obsidian Visor Glass */}
        <radialGradient id={`visor-glass-${uid}`} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#1B202C" />
          <stop offset="58%" stopColor="#0B0D13" />
          <stop offset="100%" stopColor="#050608" />
        </radialGradient>

        {/* Accent Ambient Reflection on Visor */}
        <linearGradient id={`visor-sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.38" />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0" />
        </linearGradient>

        {/* Dynamic Accent-Tinted Thruster Plasma Cone */}
        <radialGradient id={`plasma-cone-${uid}`} cx="50%" cy="14%" r="86%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.98" />
          <stop offset="28%" stopColor={accentColor} stopOpacity="0.94" />
          <stop offset="68%" stopColor={accentColor} stopOpacity="0.34" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>

        {/* Soft Thruster Ambient Back-Glow */}
        <radialGradient id={`thrust-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.55" />
          <stop offset="55%" stopColor={accentColor} stopOpacity="0.14" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>

        {/* Optional Ground / Dock Contact Shadow */}
        <radialGradient id={`contact-shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Optional Perspective Ground / Deck Contact Shadow */}
      {showShadow && (
        <ellipse
          cx="110"
          cy={state === 'sit' ? 210 : 244}
          rx="44"
          ry="9"
          fill={`url(#contact-shadow-${uid})`}
        />
      )}

      <g ref={bodyGroupRef}>
        {/* Ambient Thruster Glow Halo (behind body) */}
        <ellipse
          ref={thrustAuraRef}
          cx="110"
          cy="184"
          rx="62"
          ry="34"
          fill={`url(#thrust-aura-${uid})`}
          opacity="0"
        />

        {/* LAYER 1: BACK PACK — Twin Oxygen Cylinders + Vectored Thrusters */}
        <g ref={packGroupRef}>
          {/* Left & Right Oxygen Tanks peeking behind shoulders */}
          <rect x="65" y="96" width="24" height="66" rx="11" fill={`url(#tank-metal-${uid})`} stroke="#4C5261" strokeWidth="1.5" />
          <rect x="131" y="96" width="24" height="66" rx="11" fill={`url(#tank-metal-${uid})`} stroke="#4C5261" strokeWidth="1.5" />
          {/* Tank Straps & Top Valve Manifold */}
          <rect x="65" y="114" width="24" height="5" rx="2" fill="#121317" />
          <rect x="131" y="114" width="24" height="5" rx="2" fill="#121317" />
          <rect x="74" y="88" width="72" height="10" rx="5" fill="#1E2027" stroke="#454B58" strokeWidth="1.4" />
          <circle cx="77" cy="93" r="2.2" fill={accentColor} />
          <circle cx="143" cy="93" r="2.2" fill={accentColor} />

          {/* Vectored Twin Thruster Bells */}
          <path d="M62 150 L78 150 L74 176 L54 176 Z" fill="#1B1D24" stroke="#4E5463" strokeWidth="1.6" />
          <path d="M142 150 L158 150 L166 176 L146 176 Z" fill="#1B1D24" stroke="#4E5463" strokeWidth="1.6" />
          <line x1="56" y1="173" x2="73" y2="173" stroke={accentColor} strokeWidth="1.6" strokeOpacity="0.8" />
          <line x1="147" y1="173" x2="164" y2="173" stroke={accentColor} strokeWidth="1.6" strokeOpacity="0.8" />

          {/* Left Plasma Flame (outer translate wrapper isolated from GSAP scaleY) */}
          <g transform="translate(64, 176)">
            <g ref={flameLeftRef}>
              <ellipse cx="0" cy="24" rx="14" ry="30" fill={`url(#plasma-cone-${uid})`} />
              <ellipse cx="0" cy="12" rx="5.5" ry="15" fill="#FFFDF8" opacity="0.96" />
            </g>
          </g>

          {/* Right Plasma Flame (outer translate wrapper isolated from GSAP scaleY) */}
          <g transform="translate(156, 176)">
            <g ref={flameRightRef}>
              <ellipse cx="0" cy="24" rx="14" ry="30" fill={`url(#plasma-cone-${uid})`} />
              <ellipse cx="0" cy="12" rx="5.5" ry="15" fill="#FFFDF8" opacity="0.96" />
            </g>
          </g>
        </g>

        {/* LAYER 2: ARTICULATED LEGS, KNEE PADS, BOOTS & HYDRODYNAMIC FINS */}
        <g ref={leftLegRef}>
          <rect x="83" y="172" width="21" height="38" rx="10" fill="#15161B" stroke="#363A45" strokeWidth="1.8" />
          {/* Left Ivory Knee Armor */}
          <rect x="82" y="185" width="23" height="13" rx="6" fill={`url(#suit-armor-${uid})`} stroke="#9C9385" strokeWidth="1.3" />
          {/* Left Boot Cuff */}
          <rect x="82" y="203" width="23" height="12" rx="5" fill="#23262F" stroke="#4B505E" strokeWidth="1.4" />
          {/* Left Split Swim Fin */}
          <path d="M82 213 L105 213 L111 238 Q94 244 76 237 Z" fill="#1E2028" stroke="#484E5C" strokeWidth="1.6" />
          <path d="M93 216 L93 237" stroke={accentColor} strokeWidth="1.4" strokeOpacity="0.72" strokeLinecap="round" />
        </g>

        <g ref={rightLegRef}>
          <rect x="116" y="172" width="21" height="38" rx="10" fill="#15161B" stroke="#363A45" strokeWidth="1.8" />
          {/* Right Ivory Knee Armor */}
          <rect x="115" y="185" width="23" height="13" rx="6" fill={`url(#suit-armor-${uid})`} stroke="#9C9385" strokeWidth="1.3" />
          {/* Right Boot Cuff */}
          <rect x="115" y="203" width="23" height="12" rx="5" fill="#23262F" stroke="#4B505E" strokeWidth="1.4" />
          {/* Right Split Swim Fin */}
          <path d="M115 213 L138 213 L144 237 Q126 244 109 238 Z" fill="#1E2028" stroke="#484E5C" strokeWidth="1.6" />
          <path d="M127 216 L127 237" stroke={accentColor} strokeWidth="1.4" strokeOpacity="0.72" strokeLinecap="round" />
        </g>

        {/* LAYER 3: ARTICULATED ARMS, SHOULDER PAULDRONS & GLOVES */}
        <g ref={leftArmRef}>
          {/* Shoulder Pauldron */}
          <ellipse cx="67" cy="126" rx="13" ry="12" fill={`url(#suit-armor-${uid})`} stroke="#9F978A" strokeWidth="1.5" />
          {/* Forearm Sleeve */}
          <rect x="53" y="124" width="21" height="40" rx="10.5" fill="#171920" stroke="#393E4A" strokeWidth="1.8" />
          {/* Wrist Cuff & Gloved Hand */}
          <rect x="52" y="152" width="23" height="7" rx="3.5" fill="#2D313B" />
          <circle cx="63.5" cy="166" r="10" fill={`url(#suit-armor-${uid})`} stroke="#A69E91" strokeWidth="1.5" />
        </g>

        <g ref={rightArmRef}>
          <ellipse cx="153" cy="126" rx="13" ry="12" fill={`url(#suit-armor-${uid})`} stroke="#9F978A" strokeWidth="1.5" />
          <rect x="146" y="124" width="21" height="40" rx="10.5" fill="#171920" stroke="#393E4A" strokeWidth="1.8" />
          <rect x="145" y="152" width="23" height="7" rx="3.5" fill="#2D313B" />
          <circle cx="156.5" cy="166" r="10" fill={`url(#suit-armor-${uid})`} stroke="#A69E91" strokeWidth="1.5" />
        </g>

        {/* LAYER 4: PRESSURIZED SUIT TORSO, BREATHING HOSE & LIFE-SUPPORT CONSOLE */}
        <g id="suit-torso">
          {/* Sculpted Chest Armor */}
          <rect
            x="73"
            y="112"
            width="74"
            height="68"
            rx="24"
            fill={`url(#suit-armor-${uid})`}
            stroke="#ABA294"
            strokeWidth="2"
          />
          {/* Subtle Shoulder Harness Straps */}
          <path d="M84 114 L87 156" stroke="#242730" strokeWidth="5" strokeLinecap="round" opacity="0.88" />
          <path d="M136 114 L133 156" stroke="#242730" strokeWidth="5" strokeLinecap="round" opacity="0.88" />

          {/* Corrugated Air Hose looping from regulator to right tank */}
          <path
            d="M124 138 Q144 140 144 114"
            stroke="#262A34"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M124 138 Q144 140 144 114"
            stroke="#505666"
            strokeWidth="1.6"
            strokeDasharray="2.5 3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Tactical Utility Belt & Side Pouches */}
          <rect x="75" y="156" width="70" height="13" rx="6" fill="#16181E" stroke="#383D48" strokeWidth="1.5" />
          <rect x="102" y="155" width="16" height="15" rx="4" fill="#2D313C" stroke="#5A6070" strokeWidth="1.2" />
          <rect x="106" y="160" width="8" height="5" rx="1.5" fill={accentColor} opacity="0.85" />
          <rect x="81" y="157" width="12" height="11" rx="3" fill="#242730" />
          <rect x="127" y="157" width="12" height="11" rx="3" fill="#242730" />

          {/* Chest Life-Support Console */}
          <rect x="92" y="126" width="36" height="24" rx="8" fill="#12141A" stroke="#424756" strokeWidth="1.6" />
          <circle cx="104" cy="138" r="5.5" fill="#08090C" stroke={accentColor} strokeWidth="1.8" />
          <circle cx="104" cy="138" r="2.2" fill={accentColor} />
          <rect x="114" y="133" width="9" height="3" rx="1.5" fill={accentColor} opacity="0.85" />
          <rect x="114" y="139" width="6" height="3" rx="1.5" fill="#F3E8D5" opacity="0.55" />
        </g>

        {/* LAYER 5: OVERSIZED 2.5D CHIBI HELMET (~38% HEIGHT) */}
        <g ref={helmetGroupRef}>
          {/* Anodized Neck Lock-Ring */}
          <rect x="78" y="102" width="64" height="14" rx="7" fill="#1D2028" stroke="#484E5E" strokeWidth="1.6" />
          <circle cx="88" cy="109" r="1.6" fill="#7D8596" />
          <circle cx="110" cy="109" r="1.6" fill="#7D8596" />
          <circle cx="132" cy="109" r="1.6" fill="#7D8596" />

          {/* Side Comms Ear-Pods */}
          <rect x="49" y="54" width="13" height="29" rx="6.5" fill="#1E2129" stroke="#4B5160" strokeWidth="1.6" />
          <rect x="158" y="54" width="13" height="29" rx="6.5" fill="#1E2129" stroke="#4B5160" strokeWidth="1.6" />
          <circle cx="53.5" cy="68.5" r="2.6" fill={accentColor} />
          <circle cx="166.5" cy="68.5" r="2.6" fill={accentColor} />

          {/* Top Micro Headlamp Pod */}
          <rect x="99" y="14" width="22" height="10" rx="5" fill="#1E2129" stroke="#4B5160" strokeWidth="1.5" />
          <rect x="104" y="17" width="12" height="3.5" rx="1.75" fill={accentColor} />

          {/* Main Spherical Helmet Dome */}
          <ellipse
            cx="110"
            cy="64"
            rx="53"
            ry="46"
            fill={`url(#helmet-dome-${uid})`}
            stroke="#ABA294"
            strokeWidth="2.4"
          />
          {/* Subtle Crown Seam Line */}
          <path d="M84 22 Q110 27 136 22" stroke="#9B9284" strokeWidth="1.4" opacity="0.55" fill="none" />

          {/* Fake-3D Shifting Recessed Visor + Expressive HUD Eyes */}
          <g ref={visorGroupRef}>
            {/* Recessed Visor Bezel */}
            <rect
              x="67"
              y="38"
              width="86"
              height="53"
              rx="25"
              fill={`url(#visor-glass-${uid})`}
              stroke="#313643"
              strokeWidth="2.6"
            />
            {/* Ambient Accent Glass Sheen */}
            <rect
              x="70"
              y="41"
              width="80"
              height="47"
              rx="22"
              fill={`url(#visor-sheen-${uid})`}
            />

            {/* Expressive Sleek Visor Eyes */}
            {state === 'sit' ? (
              <g stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.92">
                <path d="M89 65 Q95 58 101 65" />
                <path d="M119 65 Q125 58 131 65" />
              </g>
            ) : state === 'unconscious' ? (
              <g stroke="#F3E8D5" strokeWidth="2.4" strokeLinecap="round" opacity="0.38">
                <line x1="89" y1="65" x2="101" y2="65" />
                <line x1="119" y1="65" x2="131" y2="65" />
              </g>
            ) : state === 'panic' ? (
              <g>
                <ellipse cx="95" cy="64" rx="5.5" ry="7.5" fill={accentColor} />
                <ellipse cx="125" cy="64" rx="5.5" ry="7.5" fill={accentColor} />
                <circle cx="95" cy="64" r="2.2" fill="#FFFDF8" />
                <circle cx="125" cy="64" r="2.2" fill="#FFFDF8" />
              </g>
            ) : (
              <g>
                <rect x="91" y="59" width="8" height="11" rx="4" fill={accentColor} opacity="0.92" />
                <rect x="121" y="59" width="8" height="11" rx="4" fill={accentColor} opacity="0.92" />
                <circle cx="94" cy="62" r="1.8" fill="#FFFDF8" opacity="0.9" />
                <circle cx="124" cy="62" r="1.8" fill="#FFFDF8" opacity="0.9" />
              </g>
            )}

            {/* Crisp Dual Glass Specular Reflections */}
            <path
              d="M80 49 Q96 42 122 45"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.52"
            />
            <circle cx="132" cy="48" r="2.2" fill="#FFFFFF" opacity="0.52" />
            <path
              d="M84 82 Q110 86 136 81"
              stroke={accentColor}
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.32"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
