'use client';

import React from 'react';
import {
  useIndiaCelestial,
  HeroCelestialSky,
  HeroCelestialLens,
} from './HeroIndiaSunLayer';
import HeroCloudsLayer from './HeroCloudsLayer';
import HeroSkyLifeLayer from './HeroSkyLifeLayer';
import HeroMountainsLayer from './HeroMountainsLayer';
import HeroWaterLayer from './HeroWaterLayer';
import HeroMountainMistLayer from './HeroMountainMistLayer';
import HeroIntroReveal from './HeroIntroReveal';

/**
 * Single Full-Viewport (100vh) Dark-Cinematic Obsidian Hero:
 * - Live India (IST) Sun & Moon circular arc behind transparent-sky volcanic mountains
 * - Flowing sharp-orange clouds + random distant birds (day) / twinkling stars (night/twilight)
 * - Sun/Moon-tracked organic water reflection + interactive cursor hover water ripples
 * - Centered HeroIntroReveal with circular orange "Upside-Down World" hover lens
 * - Smooth-scrolls straight into 01. Crown -> 07. Root below
 */
export default function ObsidianScrollHero() {
  const { state: celestialState, setFastTick } = useIndiaCelestial();
  const isNight = Boolean(celestialState && !celestialState.sun.visible);

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero-stage"
      aria-label="Knotfolio Introduction"
      className="relative w-full h-[100svh] min-h-[580px] overflow-hidden bg-obsidian-bg flex items-center justify-center"
    >
      {/* PLANE 0A (Far Sky): Live India (IST) Sun & Moon Arc behind mountains */}
      <div className="absolute inset-0 pointer-events-none z-[4]">
        <HeroCelestialSky state={celestialState} />
      </div>

      {/* PLANE 0B (Sky): Flowing Clouds — Orange on Sun side, Moonlit Pearl on Moon side (morphs at Dawn/Dusk) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[68vh] pointer-events-none z-[6]"
      >
        <HeroCloudsLayer
          sunVisible={celestialState ? celestialState.sun.visible : true}
          sunXPercent={celestialState?.sun.xPercent ?? 50}
          moonVisible={celestialState ? celestialState.moon.visible : false}
          moonXPercent={celestialState?.moon.xPercent ?? 50}
        />
      </div>

      {/* PLANE 0C (Sky Life): Random distant birds by day & twinkling stars at night/twilight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[62vh] pointer-events-none z-[7]"
      >
        <HeroSkyLifeLayer
          showBirds={celestialState ? celestialState.sun.visible : true}
          showStars={celestialState ? celestialState.moon.visible : false}
        />
      </div>

      {/* PLANE 1 (Horizon): Pure Obsidian Monochrome Volcanic Mountains & Dark Water */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-10"
      >
        <HeroMountainsLayer />
      </div>

      {/* PLANE 2 (Water Basin): Strictly below shoreline — live sun/moon reflection + interactive hover ripples */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[28vh] pointer-events-none z-20"
      >
        <HeroWaterLayer
          lightXPercent={
            celestialState?.sun.visible
              ? celestialState.sun.xPercent
              : celestialState?.moon.visible
                ? celestialState.moon.xPercent
                : 50
          }
          isLunar={Boolean(
            celestialState && !celestialState.sun.visible && celestialState.moon.visible
          )}
        />
      </div>

      {/* PLANE 2B (Mountain Mist & Smoke): Low-lying valley mist subtly kissing bottom violet (below text z-40) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[34vh] pointer-events-none z-[25]"
      >
        <HeroMountainMistLayer
          sunVisible={celestialState ? celestialState.sun.visible : true}
          sunXPercent={celestialState?.sun.xPercent ?? 50}
          moonVisible={celestialState ? celestialState.moon.visible : false}
          moonXPercent={celestialState?.moon.xPercent ?? 50}
        />
      </div>

      {/* CENTERED HERO COPY (Upside-Down Circular Mask Reveal on Hover) -> links to Section 01 */}
      <HeroIntroReveal isNight={isNight} onExploreClick={() => scrollToTarget('crown')} />

      {/* FOREGROUND SUN/MOON CIRCULAR MASK REVEAL LENS (z-[46]) */}
      <HeroCelestialLens state={celestialState} onActiveChange={setFastTick} />

      {/* SUBTLE BOTTOM REFLECTION KISS INTO SECTION 01 (VIOLET #B85CFF) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 pointer-events-none z-30"
        style={{
          background:
            'radial-gradient(ellipse 68% 95% at 50% 100%, rgba(184, 92, 255, 0.10) 0%, rgba(184, 92, 255, 0.03) 48%, transparent 78%)',
        }}
      />
    </section>
  );
}
