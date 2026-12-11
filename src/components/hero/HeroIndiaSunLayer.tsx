'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CelestialBody {
  visible: boolean;
  xPercent: number;
  yPercent: number;
  opacity: number;
}

export interface IndiaCelestialState {
  sun: CelestialBody;
  moon: CelestialBody;
  timeShort: string;
  timeFull: string;
  dayName: string;
  dateLabel: string;
  timezoneLabel: string;
  phaseLabel: string;
}

function computeArc(progress: number): { xPercent: number; yPercent: number; opacity: number } {
  const clamped = Math.max(0, Math.min(1, progress));
  const theta = Math.PI * (1 - clamped); // pi (left horizon) -> pi/2 (zenith) -> 0 (right horizon)
  const xPercent = 50 + Math.cos(theta) * 38; // 12% -> 50% -> 88%
  const yPercent = 64 - Math.sin(theta) * 46; // 64% -> 18% -> 64%
  const edgeFade = Math.min(1, clamped * 9, (1 - clamped) * 9);
  return { xPercent, yPercent, opacity: Math.max(0.15, edgeFade) };
}

function computeIndiaCelestialState(now: Date): IndiaCelestialState {
  const tz = 'Asia/Kolkata';

  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const h = hour + minute / 60;

  const timeShort = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} IST`;
  const timeFull = new Intl.DateTimeFormat('en-IN', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  const dayName = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'long',
  }).format(now);

  const dateLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  const timezoneLabel = 'IST · Asia/Kolkata (UTC+05:30)';

  // Sun window: 05:30 -> 19:00 IST
  const sunStart = 5.5;
  const sunEnd = 19.0;
  const sunVisible = h >= sunStart && h <= sunEnd;
  const sunArc = sunVisible
    ? computeArc((h - sunStart) / (sunEnd - sunStart))
    : { xPercent: 50, yPercent: 74, opacity: 0 };

  // Moon window: 17:45 -> 06:45 IST (overlaps Sun during Dawn 05:30–06:45 & Dusk 17:45–19:00)
  const moonStart = 17.75;
  const moonEnd = 6.75;
  const moonVisible = h >= moonStart || h <= moonEnd;
  let moonProgress = 0;
  if (moonVisible) {
    const elapsed = h >= moonStart ? h - moonStart : 24 - moonStart + h;
    moonProgress = elapsed / (24 - moonStart + moonEnd);
  }
  const moonArc = moonVisible
    ? computeArc(moonProgress)
    : { xPercent: 50, yPercent: 74, opacity: 0 };

  let phaseLabel = 'DAYLIGHT';
  if (sunVisible && moonVisible) {
    phaseLabel = h < 12 ? 'DAWN · DUAL SKY' : 'DUSK · DUAL SKY';
  } else if (sunVisible) {
    if (h < 10.5) phaseLabel = 'MORNING';
    else if (h < 14.0) phaseLabel = 'SOLAR NOON';
    else phaseLabel = 'AFTERNOON';
  } else {
    phaseLabel = 'LUNAR NIGHT';
  }

  return {
    sun: { visible: sunVisible, ...sunArc },
    moon: { visible: moonVisible, ...moonArc },
    timeShort,
    timeFull,
    dayName,
    dateLabel,
    timezoneLabel,
    phaseLabel,
  };
}

export function useIndiaCelestial() {
  const [state, setState] = useState<IndiaCelestialState | null>(null);
  const [fastTick, setFastTick] = useState(false);

  useEffect(() => {
    const sync = () => setState(computeIndiaCelestialState(new Date()));
    sync();
    const id = window.setInterval(sync, fastTick ? 1000 : 30_000);
    return () => window.clearInterval(id);
  }, [fastTick]);

  return { state, setFastTick };
}

/**
 * Sky Layer (z-[4] — behind transparent-sky mountains):
 * Renders the live Sun and Moon along India's real-time 24h circular arc (including dawn/dusk).
 */
export function HeroCelestialSky({ state }: { state: IndiaCelestialState | null }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-25"
        fill="none"
      >
        <path
          d="M 120 384 A 380 276 0 0 1 880 384"
          stroke="#FF6A00"
          strokeWidth="0.9"
          strokeDasharray="3 9"
          strokeOpacity="0.42"
        />
      </svg>

      {state?.sun.visible && (
        <>
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000"
            style={{
              left: `${state.sun.xPercent.toFixed(2)}%`,
              top: `${state.sun.yPercent.toFixed(2)}%`,
              opacity: state.sun.opacity,
              width: '320px',
              height: '320px',
              background:
                'radial-gradient(circle, rgba(255, 133, 27, 0.36) 0%, rgba(255, 106, 0, 0.14) 38%, rgba(201, 68, 0, 0.03) 65%, transparent 78%)',
            }}
          />
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000 w-[48px] h-[48px] sm:w-[66px] sm:h-[66px]"
            style={{
              left: `${state.sun.xPercent.toFixed(2)}%`,
              top: `${state.sun.yPercent.toFixed(2)}%`,
              opacity: state.sun.opacity,
              background:
                'radial-gradient(circle at 46% 42%, #FFF0D4 0%, #FFB14A 38%, #FF6A00 78%, #D94E00 100%)',
              boxShadow:
                '0 0 28px rgba(255, 106, 0, 0.72), 0 0 64px rgba(255, 106, 0, 0.35)',
            }}
          />
        </>
      )}

      {state?.moon.visible && (
        <>
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000"
            style={{
              left: `${state.moon.xPercent.toFixed(2)}%`,
              top: `${state.moon.yPercent.toFixed(2)}%`,
              opacity: state.moon.opacity,
              width: '240px',
              height: '240px',
              background:
                'radial-gradient(circle, rgba(243, 232, 213, 0.22) 0%, rgba(185, 195, 220, 0.08) 42%, transparent 74%)',
            }}
          />
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000 w-[40px] h-[40px] sm:w-[54px] sm:h-[54px]"
            style={{
              left: `${state.moon.xPercent.toFixed(2)}%`,
              top: `${state.moon.yPercent.toFixed(2)}%`,
              opacity: state.moon.opacity,
              background:
                'radial-gradient(circle at 36% 36%, #FFFDF8 0%, #F3E8D5 48%, #C4BEB4 82%, #7D7A75 100%)',
              boxShadow:
                '0 0 22px rgba(243, 232, 213, 0.48), 0 0 48px rgba(243, 232, 213, 0.2)',
            }}
          />
        </>
      )}
    </div>
  );
}

interface CelestialLensZoneProps {
  kind: 'sun' | 'moon';
  body: CelestialBody;
  state: IndiaCelestialState;
  onActiveChange: (active: boolean) => void;
}

/**
 * Circular clip-path mask reveal frame positioned right around the Sun or Moon
 * (same signature reveal language as HeroIntroReveal). Invisible until cursor approaches
 * the frame around the Sun/Moon, then smoothly opens a circular reveal showing live time/date/TZ.
 */
function CelestialLensZone({ kind, body, state, onActiveChange }: CelestialLensZoneProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [maskPos, setMaskPos] = useState({ x: 140, y: 110 });
  const [isInside, setIsInside] = useState(false);

  const isMoon = kind === 'moon';

  const updateMask = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMaskPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const clampedLeft = Math.max(24, Math.min(76, body.xPercent));

  return (
    <div
      ref={frameRef}
      onMouseEnter={(e) => {
        updateMask(e);
        setIsInside(true);
        onActiveChange(true);
      }}
      onMouseMove={updateMask}
      onMouseLeave={() => {
        setIsInside(false);
        onActiveChange(false);
      }}
      onClick={() => {
        setMaskPos({ x: 105, y: 76 });
        setIsInside((prev) => {
          const next = !prev;
          onActiveChange(next);
          return next;
        });
      }}
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-[210px] h-[152px] rounded-2xl flex items-end justify-center p-3"
      style={{
        left: `${clampedLeft.toFixed(2)}%`,
        top: `${(body.yPercent + 4).toFixed(2)}%`,
      }}
    >
      {/* Compact Circular Mask Reveal Layer (opens like the HeroIntroReveal orange circle!) */}
      <div
        aria-hidden={!isInside}
        className={`pointer-events-none absolute inset-0 rounded-2xl p-3.5 flex flex-col justify-end select-none ${
          isMoon ? 'bg-ivory text-obsidian-bg' : 'bg-accent text-obsidian-bg'
        }`}
        style={{
          clipPath: `circle(${isInside ? 115 : 0}px at ${maskPos.x}px ${maskPos.y}px)`,
          transition: 'clip-path 0.16s ease-out',
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[9px] font-mono font-semibold uppercase tracking-wider text-obsidian-bg/75">
          <span>{isMoon ? 'Lunar' : 'Solar'}</span>
          <span>{state.phaseLabel}</span>
        </div>

        <p className="mt-0.5 font-display font-extrabold text-[19px] leading-tight text-obsidian-bg tracking-tight">
          {state.timeFull}
        </p>

        <p className="text-[11px] font-sans font-semibold text-obsidian-bg/85 mt-0.5">
          {state.dayName} · {state.dateLabel}
        </p>

        <div className="mt-1.5 pt-1.5 border-t border-obsidian-bg/20 flex items-center gap-1 text-[9px] font-mono font-medium text-obsidian-bg/80">
          <span className="w-1.5 h-1.5 rounded-full bg-obsidian-bg shrink-0" />
          <span className="truncate">{state.timezoneLabel}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Foreground Lens Overlay (z-[46] — always cleanly ABOVE hero text on both Page 1 & Page 2).
 */
export function HeroCelestialLens({
  state,
  onActiveChange,
}: {
  state: IndiaCelestialState | null;
  onActiveChange: (active: boolean) => void;
}) {
  if (!state) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[46] overflow-hidden">
      {state.sun.visible && (
        <CelestialLensZone
          kind="sun"
          body={state.sun}
          state={state}
          onActiveChange={onActiveChange}
        />
      )}
      {state.moon.visible && (
        <CelestialLensZone
          kind="moon"
          body={state.moon}
          state={state}
          onActiveChange={onActiveChange}
        />
      )}
    </div>
  );
}
