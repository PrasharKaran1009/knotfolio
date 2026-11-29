'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';

export default function ProjectCarouselPeek() {
  return (
    <div className="relative pointer-events-auto select-none">
      {/* Label and note */}
      <div className="flex items-center gap-2 mb-2 text-right justify-end">
        <span className="text-[11px] font-mono text-chakra-solar/90 font-medium">
          Dynamic Project Carousel
        </span>
        <span className="text-[10px] font-mono text-cosmic-muted hidden sm:inline">
          (not 4 fixed pillars)
        </span>
      </div>

      {/* 3D Stack of Cards */}
      <Link href="/section/solar" className="group block relative w-[240px] sm:w-[270px] h-[155px]">
        {/* Background Card 3 */}
        <div
          className="absolute inset-0 rounded-2xl border border-white/[0.05] bg-cosmic-bg/40 backdrop-blur-sm transition-transform duration-500 group-hover:scale-105"
          style={{
            transform: 'perspective(800px) rotateY(-18deg) rotateX(8deg) translateZ(-40px) translateX(24px)',
            opacity: 0.35,
          }}
        />

        {/* Background Card 2 */}
        <div
          className="absolute inset-0 rounded-2xl border border-white/[0.08] bg-cosmic-bg/60 backdrop-blur-md transition-transform duration-500 group-hover:scale-105"
          style={{
            transform: 'perspective(800px) rotateY(-14deg) rotateX(6deg) translateZ(-20px) translateX(12px)',
            opacity: 0.6,
          }}
        />

        {/* Front Card: 3D-Eval-Engine */}
        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 rounded-2xl border border-chakra-solar/30 bg-cosmic-bg/80 backdrop-blur-xl p-4 shadow-2xl flex flex-col justify-between"
          style={{
            transform: 'perspective(800px) rotateY(-10deg) rotateX(4deg)',
            boxShadow: '0 0 30px -5px rgba(255, 210, 63, 0.25)',
          }}
        >
          {/* Card Header & Avatar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* Glowing 3D Bust / Avatar representation */}
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-chakra-solar/30 via-chakra-root/30 to-chakra-crown/40 border border-chakra-solar/40 flex items-center justify-center shadow-inner">
                <Layers className="w-4 h-4 text-chakra-solar" />
              </div>
              <div>
                <h4 className="text-sm font-display font-medium text-white group-hover:text-chakra-solar transition-colors">
                  3D-Eval-Engine
                </h4>
                <p className="text-[10px] font-mono text-cosmic-muted">Active Leaderboard</p>
              </div>
            </div>
          </div>

          {/* Technology Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[9px] font-mono text-chakra-solar">
              AI Evaluation
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[9px] font-mono text-chakra-throat">
              3D
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[9px] font-mono text-chakra-crown">
              MCDA
            </span>
          </div>

          {/* Footer Callout */}
          <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[10px] font-mono text-cosmic-muted">
            <span>Explore Pillars</span>
            <span className="text-chakra-solar group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}
