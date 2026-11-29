'use client';

import React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { CHAKRAS, ChakraConfig } from '@/types/chakra';
import { ArrowLeft, Sparkles, Orbit, FileText, Github } from 'lucide-react';
import { motion } from 'motion/react';

export default function ChakraSectionPage() {
  const params = useParams();
  const router = useRouter();
  const chakraParam = params.chakra as string;

  const currentChakra: ChakraConfig =
    CHAKRAS.find((c) => c.id === chakraParam) || CHAKRAS[0];

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
      style={
        {
          '--current-chakra': currentChakra.color,
          '--current-glow': currentChakra.glowColor,
        } as React.CSSProperties
      }
    >
      {/* Persistent Left Chakra Rail */}
      <aside className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-4 py-5 px-2 rounded-full border border-white/[0.08] bg-cosmic-bg/60 backdrop-blur-md">
        <span className="text-[9px] font-mono uppercase tracking-widest text-cosmic-muted rotate-180 [writing-mode:vertical-lr]">
          Spine
        </span>
        <div className="w-px h-6 bg-white/10" />
        {CHAKRAS.map((chakra) => {
          const isActive = chakra.id === currentChakra.id;
          return (
            <Link
              key={chakra.id}
              href={chakra.route}
              className="group relative flex items-center justify-center p-1"
              title={`${chakra.name} (${chakra.sanskrit})`}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  isActive ? 'scale-125 shadow-lg' : 'opacity-40 group-hover:opacity-100 group-hover:scale-110'
                }`}
                style={{
                  backgroundColor: chakra.color,
                  boxShadow: isActive ? `0 0 14px ${chakra.color}` : 'none',
                }}
              />
              <span className="absolute left-full ml-3 px-2 py-0.5 rounded bg-cosmic-bg border border-white/10 text-[10px] font-mono text-cosmic-text opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {chakra.name}
              </span>
            </Link>
          );
        })}
      </aside>

      {/* Atmospheric Background Radial Glow in Chakra Color */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, ${currentChakra.glowColor} 0%, transparent 65%)`,
          filter: 'blur(70px)',
          opacity: 0.28,
        }}
      />

      {/* Hero Container with Motion Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl w-full text-center"
      >
        {/* Chakra Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md mb-6">
          <div
            className="w-2.5 h-2.5 rounded-full animate-ping"
            style={{ backgroundColor: currentChakra.color }}
          />
          <span
            className="text-xs font-mono font-bold uppercase tracking-wider"
            style={{ color: currentChakra.color }}
          >
            {currentChakra.name} Chakra
          </span>
          <span className="text-[10px] text-cosmic-muted font-mono">
            · {currentChakra.sanskrit}
          </span>
        </div>

        {/* Section Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-cosmic-text tracking-tight mb-4">
          {currentChakra.sectionTitle}
        </h1>

        <p className="text-sm md:text-base font-mono text-cosmic-muted mb-10 max-w-md mx-auto">
          {currentChakra.tagline}
        </p>

        {/* The User's Requested Legendary Statement */}
        <div
          className="relative p-8 sm:p-10 rounded-2xl border backdrop-blur-xl shadow-2xl mb-10 overflow-hidden"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderColor: 'rgba(255, 255, 255, 0.08)',
            boxShadow: `0 0 40px -10px ${currentChakra.glowColor}`,
          }}
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-24 h-24 text-white" />
          </div>

          <div className="relative z-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cosmic-muted">
              Engineering Transmission
            </span>

            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-display font-medium text-white leading-snug">
              It will be{' '}
              <span
                className="font-bold underline decoration-wavy decoration-2"
                style={{ color: currentChakra.color }}
              >
                LEGEN
              </span>
              ... wait for it...{' '}
              <span
                className="font-bold tracking-wider"
                style={{
                  color: currentChakra.color,
                  textShadow: `0 0 20px ${currentChakra.color}`,
                }}
              >
                DARY!
              </span>
            </h2>

            <p className="mt-4 text-sm font-sans text-cosmic-muted max-w-lg mx-auto leading-relaxed">
              So what? This chakra realm is actively being woven into the cosmos. 
              The architectural blueprint is locked, the foundations are established, 
              and every stage will be constructed with deliberate, zero-slop craftsmanship.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Return to Orbit Button */}
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-mono font-medium text-cosmic-bg bg-white hover:bg-white/90 transition-all shadow-lg hover:shadow-white/20 hover:scale-105 active:scale-95"
          >
            <Orbit className="w-4 h-4 text-cosmic-bg animate-spin [animation-duration:8s]" />
            <span>Return to Orbit</span>
          </button>

          {/* Direct Resume Link */}
          <Link
            href="/section/thirdeye"
            className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-mono text-cosmic-text transition-all"
          >
            <FileText className="w-4 h-4 text-chakra-thirdeye" />
            <span>View Resume</span>
          </Link>

          {/* GitHub Link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-mono text-cosmic-muted hover:text-cosmic-text transition-all"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
