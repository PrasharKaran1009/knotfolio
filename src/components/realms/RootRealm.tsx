'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { MapPin, GraduationCap, ArrowRight, ShieldCheck, Layers, Cpu } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { ChakraRealmProps } from '@/types/chakra';

const TENET_ICONS = [ShieldCheck, Layers, Cpu];

export default function RootRealm({ color, glowColor }: ChakraRealmProps) {
  return (
    <div className="space-y-8 text-left">
      {/* Identity Narrative Hero Card */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative p-7 sm:p-9 rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-xl overflow-hidden"
        style={{ boxShadow: `0 0 45px -18px ${glowColor}` }}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-cosmic-muted mb-5">
          <span
            className="px-3 py-1 rounded-full border bg-white/[0.03] font-semibold"
            style={{ borderColor: `${color}55`, color }}
          >
            {PROFILE.name} · aka {PROFILE.alias}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/[0.02]">
            <MapPin className="w-3.5 h-3.5" style={{ color }} />
            {PROFILE.location}
          </span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.02]">
            {PROFILE.headline}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-medium text-white leading-snug mb-4">
          The <span style={{ color }}>Knot</span> of Systems, Evaluation & Craft.
        </h2>

        <p className="text-sm sm:text-base font-sans text-cosmic-text/85 leading-relaxed max-w-3xl">
          {PROFILE.originStory}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/section/solar"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-medium text-[#040308] transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: color }}
          >
            <span>Explore 4 Project Pillars</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/section/thirdeye"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono border border-white/15 bg-white/[0.04] text-cosmic-text hover:bg-white/[0.09] transition-colors"
          >
            <span>Inspect Verified Resume</span>
          </Link>
        </div>
      </motion.section>

      {/* 3 Core Engineering Tenets */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-mono uppercase tracking-widest text-cosmic-muted">
            Three Core Engineering Tenets
          </h3>
          <span className="text-[11px] font-mono text-cosmic-muted/70">Foundation Principles</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROFILE.principles.map((tenet, idx) => {
            const Icon = TENET_ICONS[idx % TENET_ICONS.length];
            return (
              <motion.div
                key={tenet.number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.08 }}
                className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold" style={{ color }}>
                      {tenet.number}
                    </span>
                    <Icon className="w-4 h-4 opacity-70" style={{ color }} />
                  </div>
                  <h4 className="text-base font-display font-medium text-white mb-2">
                    {tenet.title}
                  </h4>
                  <p className="text-xs sm:text-sm font-sans text-cosmic-muted leading-relaxed">
                    {tenet.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Academic Foundation Card */}
      <section className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className="p-3 rounded-xl border border-white/10 bg-white/[0.03] shrink-0"
            style={{ color }}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cosmic-muted">
              Academic Grounding
            </span>
            <h4 className="text-base font-display font-medium text-white mt-0.5">
              {PROFILE.education.institution}
            </h4>
            <p className="text-xs sm:text-sm font-sans text-cosmic-muted mt-0.5">
              {PROFILE.education.degree}
            </p>
          </div>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1 shrink-0 font-mono text-xs">
          <span className="text-cosmic-text">{PROFILE.education.period}</span>
          <span
            className="px-2.5 py-0.5 rounded-full border text-[11px]"
            style={{ borderColor: `${color}55`, color }}
          >
            CGPA {PROFILE.education.cgpa}
          </span>
        </div>
      </section>
    </div>
  );
}
