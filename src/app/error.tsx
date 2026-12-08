'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Orbit } from 'lucide-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log diagnostic digest in client console without exposing stack traces in the UI
    if (error.digest) {
      console.error('Knotfolio route error digest:', error.digest);
    }
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md w-full p-8 rounded-2xl border border-chakra-root/30 bg-white/[0.025]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-chakra-root/40 bg-chakra-root/10 text-xs font-mono text-chakra-root mb-4">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Unexpected Runtime Error</span>
        </div>

        <h1 className="text-2xl font-display font-medium text-white mb-2">
          Something Went Out of Orbit
        </h1>

        <p className="text-sm font-sans text-cosmic-muted leading-relaxed mb-6">
          An unexpected client rendering error occurred. You can retry this view or return safely to the main page.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#040308] text-xs font-mono font-semibold hover:bg-white/90 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-cosmic-text hover:text-white transition-colors"
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>Return to Orbit</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
