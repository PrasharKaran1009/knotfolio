'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Zap, FileText, FolderGit2, Github, Mail, ChevronDown } from 'lucide-react';
import AudioToggle from './AudioToggle';

export default function TwoLanesHeader() {
  const [fastLaneOpen, setFastLaneOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-start justify-between px-6 sm:px-10 py-6 pointer-events-auto">
      {/* Top-Left Brand Block */}
      <div className="select-none">
        <Link href="/" className="group block">
          <h1 className="text-2xl sm:text-3xl font-display font-medium tracking-tight text-white group-hover:text-chakra-crown transition-colors">
            Knotfolio
          </h1>
          <p className="text-xs sm:text-sm font-sans text-cosmic-muted mt-0.5 max-w-xs">
            A universe of ideas, expressed through technology.
          </p>
        </Link>
      </div>

      {/* Top-Right: Two Navigation Lanes */}
      <div className="flex flex-col items-end gap-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-cosmic-muted/80">
          Two Navigation Lanes
        </span>

        <div className="flex items-center gap-3">
          {/* Audio controller */}
          <AudioToggle />

          {/* Lane 1: Experience (Immersive) */}
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-chakra-crown/50 bg-chakra-crown/15 text-xs font-mono text-white shadow-[0_0_15px_rgba(199,125,255,0.35)] transition-all hover:bg-chakra-crown/25"
          >
            <Sparkles className="w-3.5 h-3.5 text-chakra-crown animate-pulse" />
            <span>Experience</span>
            <span className="text-[10px] opacity-60 hidden sm:inline">(immersive)</span>
          </Link>

          {/* Lane 2: Fast Lane Dropdown */}
          <div className="relative">
            <button
              onClick={() => setFastLaneOpen(!fastLaneOpen)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-chakra-solar/40 bg-chakra-solar/10 text-xs font-mono text-chakra-solar shadow-[0_0_15px_rgba(255,210,63,0.25)] transition-all hover:bg-chakra-solar/20"
            >
              <Zap className="w-3.5 h-3.5 text-chakra-solar fill-chakra-solar" />
              <span>Fast Lane</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${fastLaneOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Fast Lane Popover Menu */}
            {fastLaneOpen && (
              <div
                className="absolute right-0 mt-2 w-48 py-2 rounded-2xl border border-white/10 bg-cosmic-bg/90 backdrop-blur-xl shadow-2xl z-50 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseLeave={() => setFastLaneOpen(false)}
              >
                <Link
                  href="/section/thirdeye"
                  onClick={() => setFastLaneOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-mono text-cosmic-text hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-chakra-thirdeye" />
                  <span>Resume (PDF)</span>
                </Link>

                <Link
                  href="/section/solar"
                  onClick={() => setFastLaneOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-mono text-cosmic-text hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-chakra-solar" />
                  <span>Projects</span>
                </Link>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setFastLaneOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-mono text-cosmic-text hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-cosmic-muted" />
                  <span>GitHub</span>
                </a>

                <Link
                  href="/section/crown"
                  onClick={() => setFastLaneOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-mono text-cosmic-text hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-chakra-crown" />
                  <span>Direct Email</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
