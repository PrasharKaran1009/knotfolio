import React from 'react';
import { DEPTH_PAGES } from '@/config/theme';
import { loadPortfolioContent } from '@/lib/content';
import BrandMark from '@/components/shared/BrandMark';
import SceneryModeToggle from '@/components/shared/SceneryModeToggle';
import RightDotRail from '@/components/shared/RightDotRail';
import GlobalJourneyDiver from '@/components/shared/GlobalJourneyDiver';
import ObsidianScrollHero from '@/components/page000/ObsidianScrollHero';
import DepthSectionShell from '@/components/shared/DepthSectionShell';

export default function HomePage() {
  const content = loadPortfolioContent();

  return (
    <div className="relative w-full bg-obsidian-bg text-ivory">
      {/* Persistent Top-Left (K) Brand Emblem — smooth-scrolls to top */}
      <BrandMark />

      {/* Persistent Top-Right Scenery Mode Toggle (Pages 01 -> 07) */}
      <SceneryModeToggle />

      {/* Persistent Right-Edge Vertical 7-Dot Rail (Desktop) & Bottom Bar (Mobile) */}
      <RightDotRail />

      {/* Single Persistent Viewport Diver across Pages 01 -> 07 */}
      <GlobalJourneyDiver />

      {/* Page 00 — Full-Viewport Surface Mountain Lake Hero (100svh) */}
      <ObsidianScrollHero />

      {/* Pages 01 -> 07 Continuous Vertical Descent fed by content/ JSON punchcards */}
      {DEPTH_PAGES.map((page, idx) => (
        <DepthSectionShell
          key={page.id}
          page={page}
          nextColor={DEPTH_PAGES[idx + 1]?.color}
          nextId={DEPTH_PAGES[idx + 1]?.id}
          nextLabel={DEPTH_PAGES[idx + 1]?.sectionTitle}
          content={content}
        />
      ))}
    </div>
  );
}
