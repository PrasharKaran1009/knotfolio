# Knotfolio — Karan Prashar (Knot)

> **Engineering Systems with Purpose.**  
> Dark-cinematic personal engineering portfolio built around a **60–30–10 Obsidian Black (`#080808`) · Warm Ivory (`#F3E8D5`) · Dynamic 10% Accent** visual system.

---

## Overview

**Knotfolio** is a fast, static-first **Next.js 15 App Router** portfolio designed to feel unmistakably crafted while staying effortless for recruiters and hiring managers to scan:

1. **The Surface (`100vh` Obsidian Hero)**:
   - Sky-masked monochrome volcanic mountain horizon (`44.8 KB` WebP) with a **live India Standard Time (`Asia/Kolkata`, UTC+05:30) 24-hour Sun & Moon arc** (including simultaneous Dawn & Dusk overlap) rising and setting behind the peaks.
   - **Circular Cursor Mask Reveal Lenses**: Hovering over the centered hero headline reveals Knot's alter-ego copy inside a circular Electric Orange (`#FF6A00`) portal; moving near the live Sun or Moon opens a matching circular reveal showing live ticking time, day, date, phase, and timezone.
   - **Living Atmosphere**: Drifting sharp-orange clouds, occasional distant flapping birds by day / twinkling stars by night, sun/moon-tracked organic water reflections, and interactive elliptical water ripples when sweeping your cursor across the water.
2. **Seamless 7-Section Vertical Descent (`01 → 07`)**:
   - Zero hard borders between sections—each section's bottom ambient glow seamlessly reflects the **next section's 10% accent color**, while the top-left **`(K)`** badge, **right-side 7-dot navigation rail**, and **smooth trailing cursor glow** morph their color in real time as you scroll:
   | # | Anchor | Accent Color | Content |
   | :--- | :--- | :--- | :--- |
   | **01** | `#crown` | Violet `#B85CFF` | **Introduction & Resume** — Identity, 3 engineering tenets, Download PDF, collapsible inline `/resume.pdf` preview, Copy Email |
   | **02** | `#thirdeye` | Indigo `#625BFF` | **Project Showcase** — 4 flagship cards (`3D-Eval-Engine`, `Prompt Shield`, `Emagine`, `KSquare`) with metrics, demos & GitHub links |
   | **03** | `#throat` | Cyan `#27B9FF` | **Project Documentation** — Tabbed architecture deep-dives synced with Section 02 |
   | **04** | `#heart` | Green `#31D879` | **Experience** — Appy Pie LLP AI Research Intern outcomes, metrics & stack |
   | **05** | `#solar` | Yellow `#FFD52A` | **Achievements** — 5× Hackathon podium finishes, LOGICX Hardware Design 3rd place, LeetCode & open source |
   | **06** | `#sacral` | Orange `#FF8C24` | **Foundations & Education** — BPIT B.Tech ECE record + category-filtered skills & CS fundamentals inspector |
   | **07** | `#root` | Red `#FF3030` | **Contact** — Availability status, copyable email/phone, GitHub/LinkedIn/LeetCode, and direct `mailto:` composer |

---

## Technology Stack

- **Framework**: Next.js `15.5.29` (App Router, Static Site Generation)
- **UI**: React `19.3`, TypeScript `5.9` (`strict: true`), Tailwind CSS `3.4`
- **Typography**: `Manrope` (`400–800`) + `JetBrains Mono` (`400–700`) via offline-safe runtime stylesheet
- **Animation & Canvas**: Native 2D Canvas (auto-paused offscreen via `IntersectionObserver`, DPR ≤ 1.5), CSS `@keyframes` (`prefers-reduced-motion` guarded), `lucide-react` (`optimizePackageImports`)
- **Linting & Testing**: ESLint 9 flat config (`eslint.config.mjs`) + Node.js built-in test runner (`node --test`, zero extra test dependencies)
- **Total `public/` Payload**: `179.8 KB` (`public/resume.pdf` `135 KB` + `public/assets/obsidian/mountains_new.webp` `44.8 KB`)
- **Backend / Database / Secrets**: None required (100% static-first frontend)

---

## Repository Structure

```text
├── blueprints/                     # KSquare v2.0.0 working memory, ADRs, roadmap & stage specs
├── docs/                           # Audit, architecture diagrams, design decisions & reports
├── public/
│   ├── resume.pdf                  # Official CV served inline & downloadable in Section 01
│   └── assets/obsidian/
│       └── mountains_new.webp      # Sky-masked volcanic mountain horizon (44.8 KB)
├── src/
│   ├── app/                        # Next.js App Router (layout, page, error, not-found, legacy redirect)
│   ├── components/
│   │   ├── BrandMark.tsx           # Fixed top-left (K) scroll-to-top synced to active accent
│   │   ├── CursorOrangeTrail.tsx   # Idle-sleeping theme-synced smooth cursor trail canvas
│   │   ├── RightDotRail.tsx        # Right-edge 7-dot navigation rail synced to active accent
│   │   ├── hero/                   # ObsidianScrollHero, HeroIntroReveal, HeroIndiaSunLayer,
│   │   │                           # HeroCloudsLayer, HeroSkyLifeLayer, HeroMountainsLayer, HeroWaterLayer
│   │   └── sections/               # ChakraSectionShell + PortfolioSectionBody (01 -> 07)
│   ├── config/site.ts              # Centralized site metadata & NEXT_PUBLIC_SITE_URL resolver
│   ├── data/portfolio.ts           # Canonical typed portfolio, project, skill & achievement records
│   ├── hooks/                      # useActiveSectionTheme, useClipboard
│   └── types/chakra.ts             # Canonical 7-section registry, anchors & accent hexes
├── tests/portfolio.test.mjs        # Automated integrity, asset budget & reduced-motion tests
├── eslint.config.mjs               # ESLint 9 flat config (next/core-web-vitals + typescript)
├── next.config.ts                  # optimizePackageImports & HTTP security headers
└── package.json
```

---

## Getting Started

### Prerequisites
- **Node.js** `20+` (verified on `v24.13.0`)
- **npm** `10+` (verified on `11.6.2`)

### Installation & Development
```bash
git clone https://github.com/PrasharKaran1009/Knotfolio.git
cd Knotfolio
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Verification & Production Build
```bash
npx tsc --noEmit      # Strict TypeScript check
npm run lint          # ESLint 9 flat config check (0 errors, 0 warnings)
npm test              # Automated integrity & asset budget tests (node --test)
npm run build         # Production Next.js build (stop npm run dev first)
npm run start         # Preview production build locally
```

---

## Deploying to Vercel

Knotfolio is a **100% static-first frontend** with zero backend services or databases—**Vercel alone is all you need** (no Render or separate backend server required):

1. Push your latest commit to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**, default `npm run build`).
3. *(Optional)* Add environment variable `NEXT_PUBLIC_SITE_URL` = `https://<your-project>.vercel.app` for canonical OpenGraph metadata.
4. Click **Deploy** — Vercel serves all static pages, `mountains_new.webp`, `/resume.pdf`, and HTTP security headers from `next.config.ts` globally on its edge network.
