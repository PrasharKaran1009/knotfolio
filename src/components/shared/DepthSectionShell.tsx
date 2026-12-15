import React from 'react';
import { DepthPageConfig, DepthPageId } from '@/config/theme';
import type { PortfolioContent } from '@/types/portfolio';
import LazyDepthScene from './LazyDepthScene';
import PortfolioSectionBody from './PortfolioSectionBody';
import SectionNextButton from './SectionNextButton';

interface DepthSectionShellProps {
  page: DepthPageConfig;
  nextColor?: string;
  nextId?: DepthPageId;
  nextLabel?: string;
  content: PortfolioContent;
}

/**
 * Seamless Obsidian Section Shell (Pages 01 -> 07):
 * - Lazy-mounts each page's canvas/SVG scene via LazySceneMount so offscreen pages
 *   do not allocate GPU VRAM simultaneously.
 * - Mirrored top/bottom ambient glows blend each 10% accent seamlessly into the next.
 * - Desktop (`lg:`) fits cleanly within 100svh; phones & desktop-on-phone scroll naturally.
 */
export default function DepthSectionShell({
  page,
  nextColor,
  nextId,
  nextLabel,
  content,
}: DepthSectionShellProps) {
  return (
    <section
      id={page.id}
      aria-labelledby={`${page.id}-heading`}
      className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] w-full bg-obsidian-bg flex items-center pt-16 pb-36 md:py-10 md:pb-16 lg:py-9 lg:pb-14 px-4 sm:px-8 lg:px-14 md:pr-20 overflow-hidden scroll-mt-0 snap-start snap-always"
      style={{ '--section-accent': page.color } as React.CSSProperties}
    >
      {/* Code-Split & Lazy-Mounted Depth Scenes (Pages 01 -> 07: strictly behind cards z-10) */}
      <LazyDepthScene pageId={page.id} color={page.color} />

      {/* Seamless Top Ambient Glow (mirrored with previous section's bottom glow) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[38vh] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 72% 92% at 50% 0%, ${page.color}20 0%, ${page.color}08 46%, transparent 78%)`,
        }}
      />

      {/* Seamless Bottom Reflection Bleed into Next Section's Accent Color */}
      {nextColor && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[38vh] pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 72% 92% at 50% 100%, ${nextColor}20 0%, ${nextColor}08 46%, transparent 78%)`,
          }}
        />
      )}

      <div className="section-content-layer relative z-10 w-full max-w-[1200px] mx-auto flex flex-col lg:max-h-full transition-opacity duration-300">
        {/* Clean Numbered Section Pill */}
        <div className="flex flex-wrap items-center gap-3 mb-2.5 shrink-0">
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border bg-[#0c0c0f]/80 backdrop-blur-md text-xs font-mono font-medium uppercase tracking-widest"
            style={{
              borderColor: `${page.color}55`,
              color: page.textAccent,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: page.color,
                boxShadow: `0 0 10px ${page.glowColor}`,
              }}
            />
            <span>
              {page.index} · {page.shortLabel}
            </span>
          </span>
        </div>

        {/* Section Heading & Subtitle */}
        <h2
          id={`${page.id}-heading`}
          className="font-display font-bold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.12] tracking-tight text-ivory max-w-3xl shrink-0"
        >
          {page.sectionTitle}
        </h2>

        <p className="mt-1.5 mb-4 sm:mb-5 text-[14px] sm:text-[15px] leading-[1.5] text-ink-secondary max-w-2xl shrink-0">
          {page.tagline}
        </p>

        {/* Real Portfolio & Resume Content loaded from content/ punchcards */}
        <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto section-scroll lg:pr-1">
          <PortfolioSectionBody
            sectionId={page.id}
            color={page.color}
            textAccent={page.textAccent}
            glowColor={page.glowColor}
            content={content}
          />
        </div>
      </div>

      {/* Minimal Down-Arrow Navigation Button to Next Depth (Pages 01 -> 06) */}
      {nextId && nextLabel && (
        <SectionNextButton
          fromId={page.id}
          toId={nextId}
          toLabel={nextLabel}
          color={page.color}
        />
      )}
    </section>
  );
}
