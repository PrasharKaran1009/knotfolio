'use client';

import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useActiveSectionTheme } from '@/hooks/useActiveSectionTheme';

/**
 * Minimal Top-Right "Scenery Mode" Toggle (Pages 01 -> 07):
 * - Toggles `html[data-scenery-mode="on"]` to smoothly fade out/in all section content
 *   so visitors can admire the full-screen underwater/space/volcano scenery & play with the diver.
 * - Syncs border & icon accent to the active section's 10% color.
 */
export default function SceneryModeToggle() {
  const { activeId, accentColor, accentGlow } = useActiveSectionTheme();
  const [hiddenContent, setHiddenContent] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.sceneryMode = hiddenContent ? 'on' : 'off';
  }, [hiddenContent]);

  // Keep Page 00 minimal; surface cleanly once inside Pages 01 -> 07
  if (!activeId) return null;

  return (
    <button
      type="button"
      onClick={() => setHiddenContent((v) => !v)}
      aria-pressed={hiddenContent}
      aria-label={hiddenContent ? 'Show portfolio content' : 'Hide content to view scenery'}
      title={hiddenContent ? 'Show content' : 'Hide content (Scenery view)'}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border bg-obsidian-bg/85 backdrop-blur-md text-[11px] font-mono transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
      style={{
        borderColor: hiddenContent ? accentColor : `color-mix(in srgb, ${accentColor} 40%, transparent)`,
        color: hiddenContent ? accentColor : '#F3E8D5',
        boxShadow: hiddenContent ? `0 0 18px -4px ${accentGlow}` : 'none',
      }}
    >
      {hiddenContent ? (
        <>
          <Eye className="w-3.5 h-3.5" style={{ color: accentColor }} />
          <span className="hidden sm:inline">Show Content</span>
        </>
      ) : (
        <>
          <EyeOff className="w-3.5 h-3.5" style={{ color: accentColor }} />
          <span className="hidden sm:inline">Scenery</span>
        </>
      )}
    </button>
  );
}
