'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Play, ExternalLink, Code2 } from 'lucide-react';

export default function ProjectDocPeek() {
  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-cosmic-bg/60 backdrop-blur-xl shadow-2xl max-w-[320px] pointer-events-auto transition-transform hover:scale-105 duration-300">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-display font-medium text-white">Project Documentation</h3>
          <p className="text-[11px] font-mono text-cosmic-muted">(inside Knotfolio)</p>
        </div>
        <Code2 className="w-3.5 h-3.5 text-chakra-throat opacity-80" />
      </div>

      {/* Mini Mockup Window */}
      <div className="p-3 rounded-xl border border-white/[0.06] bg-black/40 mb-3">
        {/* Mock Title & Bust */}
        <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/[0.06]">
          <span className="text-xs font-mono font-bold text-white">3D-Eval-Engine</span>
          <div className="w-5 h-5 rounded-full bg-chakra-throat/20 border border-chakra-throat/40 flex items-center justify-center text-[9px] text-chakra-throat">
            3D
          </div>
        </div>

        {/* Skeleton Document Lines */}
        <div className="space-y-1.5 py-1">
          <div className="h-1.5 w-full bg-white/20 rounded-full" />
          <div className="h-1.5 w-[85%] bg-white/15 rounded-full" />
          <div className="h-1.5 w-[65%] bg-white/10 rounded-full" />
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex items-center gap-2">
        <Link
          href="/section/solar"
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-[10px] font-mono text-cosmic-text transition-colors"
        >
          <Github className="w-3 h-3" />
          <span>GitHub</span>
        </Link>
        <Link
          href="/section/solar"
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border border-chakra-throat/30 bg-chakra-throat/10 hover:bg-chakra-throat/20 text-[10px] font-mono text-chakra-throat transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          <span>Live Demo</span>
        </Link>
        <Link
          href="/section/solar"
          className="flex items-center justify-center p-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-[10px] font-mono text-cosmic-muted transition-colors"
        >
          <Play className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
