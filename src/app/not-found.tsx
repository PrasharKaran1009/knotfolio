import React from 'react';
import Link from 'next/link';
import { Orbit, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md w-full p-8 rounded-2xl border border-white/10 bg-white/[0.025]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-chakra-crown/40 bg-chakra-crown/10 text-xs font-mono text-chakra-crown mb-4">
          <Compass className="w-3.5 h-3.5" />
          <span>404 · Uncharted Orbit</span>
        </div>

        <h1 className="text-3xl font-display font-medium text-white mb-2">
          Realm Not Found
        </h1>

        <p className="text-sm font-sans text-cosmic-muted leading-relaxed mb-6">
          That coordinate does not exist in Knotfolio. Return to the main cosmic orbit or jump straight into Projects or Resume.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#040308] text-xs font-mono font-semibold hover:bg-white/90 transition-colors"
          >
            <Orbit className="w-4 h-4" />
            <span>Return to Orbit</span>
          </Link>
          <Link
            href="/section/solar"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-cosmic-text hover:text-white transition-colors"
          >
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
