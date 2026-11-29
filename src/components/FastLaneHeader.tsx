'use client';

import React from 'react';
import Link from 'next/link';
import { Github, FileText, ArrowUpRight } from 'lucide-react';
import AudioToggle from './AudioToggle';

export default function FastLaneHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-5 border-b border-white/[0.06] bg-cosmic-bg/40 backdrop-blur-md">
      {/* Brand Identity */}
      <div className="flex items-center gap-3">
        <Link href="/" className="group flex items-center gap-2">
          <span className="font-display text-xl font-medium tracking-wide text-cosmic-text group-hover:text-white transition-colors">
            Knotfolio
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-white/[0.08] text-cosmic-muted border border-white/[0.08]">
            Karan
          </span>
        </Link>
      </div>

      {/* The Fast Lane Actions */}
      <div className="flex items-center gap-4">
        {/* Navigation Shortcuts for Reviewers */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-mono text-cosmic-muted">
          <Link
            href="/section/solar"
            className="hover:text-chakra-solar transition-colors py-1"
          >
            Projects
          </Link>
          <Link
            href="/section/sacral"
            className="hover:text-chakra-sacral transition-colors py-1"
          >
            Skills
          </Link>
          <Link
            href="/section/heart"
            className="hover:text-chakra-heart transition-colors py-1"
          >
            Experience
          </Link>
          <Link
            href="/section/crown"
            className="hover:text-chakra-crown transition-colors py-1"
          >
            Contact
          </Link>
        </nav>

        <div className="h-4 w-[1px] bg-white/10 hidden md:block" />

        {/* Audio Controller */}
        <AudioToggle />

        {/* Resume Button */}
        <Link
          href="/section/thirdeye"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-xs font-mono text-cosmic-text hover:text-white transition-all shadow-sm"
        >
          <FileText className="w-3.5 h-3.5 text-chakra-thirdeye" />
          <span>Resume</span>
        </Link>

        {/* GitHub Direct Link */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.08] text-xs font-mono text-cosmic-muted hover:text-cosmic-text transition-all"
        >
          <Github className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">GitHub</span>
          <ArrowUpRight className="w-3 h-3 opacity-60" />
        </a>
      </div>
    </header>
  );
}
