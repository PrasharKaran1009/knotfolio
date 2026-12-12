'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import {
  DEFAULT_TIMEZONE,
  formatTimeZoneSummary,
  searchTimeZones,
  setActiveTimeZone,
} from '@/lib/timezone';
import { useActiveTimeZone } from '@/hooks/useIndiaNight';

interface CelestialBody {
  visible: boolean;
  xPercent: number;
  yPercent: number;
  opacity: number;
}

export interface IndiaCelestialState {
  sun: CelestialBody;
  moon: CelestialBody;
  timeZone: string;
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

function computeCelestialState(now: Date, tz: string): IndiaCelestialState {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const h = hour + minute / 60;

  const timeShort = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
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

  const timezoneLabel = formatTimeZoneSummary(tz, now);

  // Sun window: 05:30 -> 19:00 local time
  const sunStart = 5.5;
  const sunEnd = 19.0;
  const sunVisible = h >= sunStart && h <= sunEnd;
  const sunArc = sunVisible
    ? computeArc((h - sunStart) / (sunEnd - sunStart))
    : { xPercent: 50, yPercent: 74, opacity: 0 };

  // Moon window: 17:45 -> 06:45 local time (overlaps Sun during Dawn 05:30–06:45 & Dusk 17:45–19:00)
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
    timeZone: tz,
    timeShort,
    timeFull,
    dayName,
    dateLabel,
    timezoneLabel,
    phaseLabel,
  };
}

export function useIndiaCelestial() {
  const { timeZone } = useActiveTimeZone();
  const [state, setState] = useState<IndiaCelestialState | null>(null);
  const [fastTick, setFastTick] = useState(false);

  useEffect(() => {
    const sync = () => setState(computeCelestialState(new Date(), timeZone));
    sync();
    const id = window.setInterval(sync, fastTick ? 1000 : 30_000);
    return () => window.clearInterval(id);
  }, [fastTick, timeZone]);

  return { state, setFastTick };
}

/**
 * Sky Layer (z-[4] — behind transparent-sky mountains):
 * Renders the live Sun and Moon along the active timezone's 24h circular arc (including dawn/dusk).
 */
export function HeroCelestialSky({ state }: { state: IndiaCelestialState | null }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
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
              width: '170px',
              height: '170px',
              background:
                'radial-gradient(circle, rgba(234, 239, 245, 0.14) 0%, rgba(201, 211, 223, 0.05) 36%, transparent 66%)',
            }}
          />
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000 w-[40px] h-[40px] sm:w-[54px] sm:h-[54px]"
            style={{
              left: `${state.moon.xPercent.toFixed(2)}%`,
              top: `${state.moon.yPercent.toFixed(2)}%`,
              opacity: state.moon.opacity,
              background:
                'radial-gradient(circle at 38% 36%, #F7FAFD 0%, #EAEFF5 42%, #E2E6EB 70%, #C9D3DF 88%, #8FA0B5 100%)',
              boxShadow:
                '0 0 14px rgba(234, 239, 245, 0.28), 0 0 30px rgba(201, 211, 223, 0.12)',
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
 * Circular clip-path mask reveal frame positioned right around the Sun or Moon.
 * Clicking the timezone footer opens a compact inline search right inside the frame
 * (zero background clutter) so visitors can switch to any city/country timezone.
 */
function CelestialLensZone({ kind, body, state, onActiveChange }: CelestialLensZoneProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [maskPos, setMaskPos] = useState({ x: 112, y: 80 });
  const [isInside, setIsInside] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const isMoon = kind === 'moon';
  const isRevealed = isInside || isSearchOpen;

  const matches = useMemo(() => searchTimeZones(query, 3), [query]);

  // Close inline search if clicking outside the frame or pressing Escape
  useEffect(() => {
    if (!isSearchOpen) return;

    const handleOutside = (e: MouseEvent) => {
      if (frameRef.current && !frameRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
        setQuery('');
        setIsInside(false);
        onActiveChange(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isSearchOpen, onActiveChange]);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isSearchOpen]);

  const updateMask = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isSearchOpen) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMaskPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleSelectZone = (iana: string) => {
    setActiveTimeZone(iana);
    setQuery('');
    setIsSearchOpen(false);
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
        if (isSearchOpen) return;
        setIsInside(false);
        onActiveChange(false);
      }}
      onClick={() => {
        if (isSearchOpen) return;
        setMaskPos({ x: 116, y: 82 });
        setIsInside((prev) => {
          const next = !prev;
          onActiveChange(next);
          return next;
        });
      }}
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-[232px] min-h-[158px] rounded-2xl flex items-end justify-center p-3"
      style={{
        left: `${clampedLeft.toFixed(2)}%`,
        top: `${(body.yPercent + 4).toFixed(2)}%`,
      }}
    >
      {/* Compact Circular Mask Reveal Layer (opens fully when searching timezone) */}
      <div
        aria-hidden={!isRevealed}
        className={`absolute inset-0 rounded-2xl p-3.5 flex flex-col justify-end select-none ${
          isRevealed ? 'pointer-events-auto' : 'pointer-events-none'
        } ${isMoon ? 'bg-[#EAEFF5] text-obsidian-bg' : 'bg-accent text-obsidian-bg'}`}
        style={{
          clipPath: isSearchOpen
            ? 'circle(240px at 50% 50%)'
            : `circle(${isInside ? 128 : 0}px at ${maskPos.x}px ${maskPos.y}px)`,
          transition: 'clip-path 0.16s ease-out',
        }}
      >
        {isSearchOpen ? (
          <div
            className="flex flex-col gap-2 w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-obsidian-bg">
              <span>Switch Location</span>
              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  setQuery('');
                }}
                aria-label="Close timezone search"
                className="p-0.5 rounded text-obsidian-bg hover:bg-obsidian-bg/15 transition-colors"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>

            <div className="relative flex items-center">
              <Search className="w-3 h-3 absolute left-2.5 text-obsidian-bg pointer-events-none stroke-[2.4]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && matches.length > 0) {
                    e.preventDefault();
                    handleSelectZone(matches[0].iana);
                  }
                }}
                placeholder="City or country..."
                aria-label="Search city or country timezone"
                className="w-full pl-7 pr-2.5 py-1.5 rounded-lg bg-obsidian-bg/10 border border-obsidian-bg/50 text-[11px] font-mono font-semibold text-obsidian-bg placeholder:text-obsidian-bg/75 focus:outline-none focus:border-obsidian-bg"
              />
            </div>

            {query.trim().length > 0 ? (
              <div className="flex flex-col gap-0.5">
                {matches.length > 0 ? (
                  matches.map((opt) => (
                    <button
                      key={opt.iana}
                      type="button"
                      onClick={() => handleSelectZone(opt.iana)}
                      className="w-full flex items-center justify-between gap-2 text-left px-2 py-1 rounded-md text-[10px] font-mono font-semibold text-obsidian-bg hover:bg-obsidian-bg hover:text-ivory transition-colors"
                    >
                      <span className="truncate">{opt.label}</span>
                      {opt.offset && (
                        <span className="text-[9px] opacity-75 shrink-0">{opt.offset}</span>
                      )}
                    </button>
                  ))
                ) : (
                  <p className="text-[10px] font-mono font-semibold text-obsidian-bg px-1 py-0.5">
                    No matching timezone
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-semibold text-obsidian-bg">
                <span>e.g. Tokyo, London, NY</span>
                {state.timeZone !== DEFAULT_TIMEZONE && (
                  <button
                    type="button"
                    onClick={() => handleSelectZone(DEFAULT_TIMEZONE)}
                    className="underline font-bold text-obsidian-bg hover:opacity-75 shrink-0"
                  >
                    India
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <>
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

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsSearchOpen(true);
                onActiveChange(true);
              }}
              aria-label="Change timezone"
              title="Click to search another city or timezone"
              className="mt-1.5 pt-1.5 w-full border-t border-obsidian-bg/20 flex items-center justify-between gap-1.5 text-[9px] font-mono font-medium text-obsidian-bg/85 hover:text-obsidian-bg transition-colors text-left"
            >
              <span className="flex items-center gap-1 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-obsidian-bg shrink-0" />
                <span className="truncate">{state.timezoneLabel}</span>
              </span>
              <ChevronDown className="w-3 h-3 shrink-0 opacity-75" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Foreground Lens Overlay (z-[46] — always cleanly ABOVE hero text).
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
