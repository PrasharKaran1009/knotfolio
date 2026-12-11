'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';
import {
  useIndiaCelestial,
  HeroCelestialSky,
  HeroCelestialLens,
} from './HeroIndiaSunLayer';
import HeroCloudsLayer from './HeroCloudsLayer';
import HeroSkyLifeLayer from './HeroSkyLifeLayer';
import HeroMountainsLayer from './HeroMountainsLayer';
import HeroWaterLayer from './HeroWaterLayer';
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
      className="relative w-full h-screen overflow-hidden bg-obsidian-bg flex items-center justify-center"
    >
      {/* PLANE 0A (Far Sky): Live India (IST) Sun & Moon Arc behind mountains */}
      <div className="absolute inset-0 pointer-events-none z-[4]">
        <HeroCelestialSky state={celestialState} />
      </div>

      {/* PLANE 0B (Sky): Flowing Sharp-Orange Clouds drifting over the volcanic peaks */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[68vh] pointer-events-none z-[6]"
      >
        <HeroCloudsLayer />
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

      {/* CENTERED HERO COPY (Upside-Down Circular Orange Mask Reveal on Hover) */}
      <HeroIntroReveal onExploreClick={() => scrollToTarget('thirdeye')} />

      {/* FOREGROUND SUN/MOON CIRCULAR MASK REVEAL LENS (z-[46]) */}
      <HeroCelestialLens state={celestialState} onActiveChange={setFastTick} />

      {/* BOTTOM-CENTER (↓) SCROLL CUE PILL INTO 01. CROWN */}
      <button
        type="button"
        onClick={() => scrollToTarget('crown')}
        aria-label="Scroll down to 01. Crown — Introduction and Resume"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 w-8 h-12 rounded-full border-[1.5px] border-accent/75 bg-obsidian-bg/65 hover:bg-accent/15 text-accent flex items-center justify-center transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,106,0,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowDown className="w-3.5 h-3.5 animate-scroll-bob" />
      </button>
    </section>
  );
}
