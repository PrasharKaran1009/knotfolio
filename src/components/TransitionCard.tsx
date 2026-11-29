'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function TransitionCard() {
  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-cosmic-bg/60 backdrop-blur-xl shadow-2xl max-w-[280px] pointer-events-auto transition-transform hover:scale-105 duration-300">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-display font-medium text-white">Transition</h3>
          <p className="text-[11px] font-mono text-cosmic-muted">Spin → Expand → Iris</p>
        </div>
        <Sparkles className="w-3.5 h-3.5 text-chakra-crown animate-pulse" />
      </div>

      {/* 3 Step Visual Sequence */}
      <div className="flex items-center justify-between gap-2 pt-1">
        {/* Step 1: Spin */}
        <div className="flex flex-col items-center gap-1.5">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="w-10 h-10 rounded-full border border-chakra-crown/50 flex items-center justify-center bg-chakra-crown/10 shadow-[0_0_10px_rgba(199,125,255,0.4)]"
          >
            <div className="w-4 h-4 rounded-full border-t-2 border-r-2 border-chakra-crown" />
          </motion.div>
          <span className="text-[9px] font-mono text-cosmic-muted uppercase">1. Spin</span>
        </div>

        {/* Arrow */}
        <div className="text-white/20 text-xs">→</div>

        {/* Step 2: Expand */}
        <div className="flex flex-col items-center gap-1.5">
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 rounded-full border border-chakra-root/60 flex items-center justify-center bg-gradient-to-r from-chakra-root to-chakra-solar shadow-[0_0_14px_rgba(255,59,78,0.6)]"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_6px_#fff]" />
          </motion.div>
          <span className="text-[9px] font-mono text-cosmic-muted uppercase">2. Expand</span>
        </div>

        {/* Arrow */}
        <div className="text-white/20 text-xs">→</div>

        {/* Step 3: Iris Reveal */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="relative w-10 h-10 rounded-full border border-chakra-throat/50 overflow-hidden bg-cosmic-bg shadow-[0_0_10px_rgba(55,183,255,0.4)] flex items-center justify-center">
            {/* Iris Aperture Circle */}
            <motion.div
              animate={{ scale: [0.3, 1, 0.3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full rounded-full bg-gradient-to-br from-chakra-throat via-chakra-crown to-transparent opacity-80"
            />
          </div>
          <span className="text-[9px] font-mono text-cosmic-muted uppercase">3. Iris</span>
        </div>
      </div>
    </div>
  );
}
