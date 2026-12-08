'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { ChakraConfig } from '@/types/chakra';
import { Orbit, FileText, Github } from 'lucide-react';
import { motion } from 'motion/react';
import RootRealm from '@/components/realms/RootRealm';
import SacralRealm from '@/components/realms/SacralRealm';
import SolarRealm from '@/components/realms/SolarRealm';
import HeartRealm from '@/components/realms/HeartRealm';
import ThroatRealm from '@/components/realms/ThroatRealm';
import ThirdEyeRealm from '@/components/realms/ThirdEyeRealm';
import CrownRealm from '@/components/realms/CrownRealm';
import { PROFILE } from '@/data/portfolio';

interface Props {
  chakra: ChakraConfig;
}

export default function SectionRealmView({ chakra }: Props) {
  const renderRealmContent = () => {
    const props = { color: chakra.color, glowColor: chakra.glowColor };
    switch (chakra.id) {
      case 'root':
        return <RootRealm {...props} />;
      case 'sacral':
        return <SacralRealm {...props} />;
      case 'solar':
        return (
          <Suspense
            fallback={
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] text-xs font-mono text-cosmic-muted">
                Loading Project Pillars...
              </div>
            }
          >
            <SolarRealm {...props} />
          </Suspense>
        );
      case 'heart':
        return <HeartRealm {...props} />;
      case 'throat':
        return <ThroatRealm {...props} />;
      case 'thirdeye':
        return <ThirdEyeRealm {...props} />;
      case 'crown':
        return <CrownRealm {...props} />;
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center px-5 sm:px-8 md:pr-36 pt-28 pb-24 md:pb-20 overflow-x-hidden"
      style={
        {
          '--current-chakra': chakra.color,
          '--current-glow': chakra.glowColor,
        } as React.CSSProperties
      }
    >
      {/* Zero-Blur Radial Atmospheric Glow in Chakra Color */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(ellipse 65% 48% at 50% 18%, ${chakra.color}24 0%, ${chakra.color}0a 40%, transparent 72%)`,
        }}
      />

      {/* Main Content Container */}
      <motion.div
        key={chakra.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        className="relative z-10 max-w-5xl w-full"
      >
        {/* Realm Header with Optimized Mandala Emblem */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-4 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${chakra.color}55 0%, transparent 70%)`,
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={chakra.asset}
              alt={`${chakra.name} Mandala`}
              width={80}
              height={80}
              className="relative w-full h-full object-contain animate-chakra-cw"
              style={{ '--spin-duration': '48s' } as React.CSSProperties}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.04] mb-4">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: chakra.color }}
            />
            <span
              className="text-xs font-mono font-bold uppercase tracking-wider"
              style={{ color: chakra.color }}
            >
              {chakra.name} Chakra
            </span>
            <span className="text-[10px] text-cosmic-muted font-mono">
              · {chakra.sanskrit}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-cosmic-text tracking-tight mb-3">
            {chakra.sectionTitle}
          </h1>

          <p className="text-xs sm:text-sm md:text-base font-mono text-cosmic-muted max-w-2xl">
            {chakra.tagline}
          </p>
        </div>

        {/* Active Chakra Realm Content */}
        <div className="mb-12">{renderRealmContent()}</div>

        {/* Persistent Realm Footer Actions */}
        <footer className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono font-medium text-[#040308] bg-white hover:bg-white/90 transition-all shadow-lg hover:scale-[1.03] active:scale-95"
          >
            <Orbit className="w-4 h-4 text-[#040308]" />
            <span>Return to Orbit</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {chakra.id !== 'thirdeye' && (
              <Link
                href="/section/thirdeye"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-mono text-cosmic-text transition-all"
              >
                <FileText className="w-4 h-4 text-chakra-thirdeye" />
                <span>View Resume</span>
              </Link>
            )}

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-mono text-cosmic-muted hover:text-cosmic-text transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub (@{PROFILE.handle})</span>
            </a>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
