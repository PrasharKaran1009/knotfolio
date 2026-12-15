'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { DepthPageId } from '@/config/theme';

interface SectionNextButtonProps {
  fromId: DepthPageId;
  toId: DepthPageId;
  toLabel: string;
  color: string;
}

/**
 * Minimal downward-arrow button placed cleanly at the bottom-center of Pages 01 -> 06.
 * Dispatches `knotfolio:advance-section` so GlobalJourneyDiver plays its signature
 * transition (thruster dive, wormhole suction, space wake-up) while descending smoothly.
 */
export default function SectionNextButton({
  fromId,
  toId,
  toLabel,
  color,
}: SectionNextButtonProps) {
  const handleNext = () => {
    window.dispatchEvent(
      new CustomEvent('knotfolio:advance-section', {
        detail: { fromId, toId },
      })
    );
  };

  return (
    <button
      type="button"
      onClick={handleNext}
      aria-label={`Descend to ${toLabel}`}
      title={`Continue to ${toLabel}`}
      className="group absolute left-1/2 -translate-x-1/2 bottom-24 md:bottom-4 z-20 inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 rounded-full border bg-obsidian-bg/85 backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
      style={{
        borderColor: `${color}55`,
        color,
        boxShadow: `0 0 18px -6px ${color}80`,
      }}
    >
      <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
    </button>
  );
}
