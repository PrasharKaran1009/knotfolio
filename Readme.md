# Knotfolio — Karan Prashar (Knot)

> **Engineering Systems with Purpose.**  
> Dark-cinematic personal engineering portfolio built around a **60–30–10 Obsidian Black (`#080808`) · Warm Ivory (`#F3E8D5`) · Dynamic 10% Accent** visual system.

---

## Overview

**Knotfolio** is a fast, static-first **Next.js 15 App Router** portfolio designed to feel unmistakably crafted while staying effortless for recruiters and hiring managers to scan:

1. **The Surface (`100svh` Obsidian Hero — Live Day / Night & Dual-Sky Dawn/Dusk)**:
   - Sky-masked monochrome volcanic mountain horizon (`44.8 KB` WebP) with a **live India Standard Time (`Asia/Kolkata`, UTC+05:30) 24-hour Sun & Moon arc** (including simultaneous Dawn `05:30–06:45` & Dusk `17:45–19:00` overlap) rising and setting behind the peaks.
   - **Automatic Page 1 Day/Night Theme**: Electric Orange (`#FF6A00`) by day (`05:30–19:00` IST) and **Moonlit Pearl (`#EAEFF5`)** at night (`19:00–05:30` IST) — automatically syncing the top-left `(K)` mark, right-side dot rail, cursor glow, hero accent, CTA button, and circular hover reveal lens.
   - **Circular Cursor Mask Reveal Lenses**: Hovering over the centered hero headline reveals Knot's alter-ego copy inside a circular portal (`#FF6A00` by day / `#EAEFF5` at night); approaching or tapping the live Sun or Moon opens a matching circular reveal showing live ticking time, day, date, phase, and timezone.
   - **Living Atmosphere**: Drifting sky clouds and lower-mountain mist/smoke that **morph spatially during Dawn & Dusk** (Moonlit Pearl on the Moon side → Electric Orange as they drift toward the Sun side) and subtly kiss Section 01 Violet at the bottom edge, paired with daytime distant flapping birds, an organic randomized night starfield, sun/moon-tracked water reflections, and interactive hover water ripples.
2. **Seamless 7-Section Vertical Descent (`01 → 07`) & Modular `content/` Punchcards**:
   - Zero hard borders between sections—each section's bottom ambient glow seamlessly reflects the **next section's 10% accent color**, while the top-left **`(K)`** badge, **right-side 7-dot rail** (mobile bottom bar on phones), and **smooth trailing cursor glow** morph color in real time as you scroll.
   - All portfolio data lives in modular JSON files under `content/` (`profile.json`, `skills.json`, `achievements.json`, `projects/*.json`, `experience/*.json`) — drop in a new JSON file and push to update the site automatically.

---

## Page-Wise Color System (`60–30–10`)

### Global Base (`90%` across every page)
| Role | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **60% Primary BG** | Obsidian Black | `#080808` | Main canvas background |
| **Card Surface** | Deep Charcoal / Elevated | `#101010` / `#181818` | Cards, panels & borders (`#303030`) |
| **30% Primary Ink** | Warm Ivory | `#F3E8D5` | Primary headings & readable body copy |
| **Secondary Ink** | Slate / Muted Grey | `#9CA3AF` / `#A6A6A6` | Subtitles, metadata & captions |

### Page-Wise `10%` Accent Palette
| Page / Section | Anchor | Theme / Mode | Accent Hexes | Content |
| :--- | :--- | :--- | :--- | :--- |
| **Page 1 · Hero (Day)** | `#hero-stage` | `05:30–19:00` IST | Electric Orange `#FF6A00` · Glow `#FF8A32` · Deep `#C94D0B` | Live Solar sky, orange clouds & mist, hover reveal lens, CTA → `#crown` |
| **Page 1 · Hero (Night)** | `#hero-stage` | `19:00–05:30` IST | Moonlit Pearl `#EAEFF5` · Milky Alabaster `#E2E6EB` · Lunar Mist `#C9D3DF` · Haze `#8FA0B5` | Live Lunar sky, organic starfield, silvery clouds/mist/water, Moonlit Pearl UI & hover lens |
| **Page 1 · Dawn / Dusk** | `#hero-stage` | `05:30–06:45` & `17:45–19:00` IST | Spatial blend `#EAEFF5` ↔ `#FF6A00` | Dual-sky clouds & mountain mist morph dynamically between Moon side and Sun side |
| **01 · Intro & Resume** | `#crown` | Violet | `#B85CFF` | Identity, 3 engineering tenets, Download PDF, inline `/resume.pdf` preview, Copy Email |
| **02 · Project Showcase** | `#thirdeye` | Indigo | `#625BFF` | 4 flagship cards (`3D-Eval-Engine`, `Prompt Shield`, `Emagine`, `KSquare`) with metrics & links |
| **03 · Project Docs** | `#throat` | Cyan | `#27B9FF` | Tabbed architecture deep-dives synced with Section 02 |
| **04 · Experience** | `#heart` | Green | `#31D879` | Appy Pie LLP AI Research Intern outcomes, metrics & stack |
| **05 · Achievements** | `#solar` | Yellow | `#FFD52A` | 5× Hackathon podium finishes, LOGICX Hardware Design 3rd place, LeetCode & open source |
| **06 · Foundations** | `#sacral` | Orange | `#FF8C24` | BPIT B.Tech ECE record + category-filtered skills & CS fundamentals inspector |
| **07 · Contact** | `#root` | Red | `#FF3030` | Availability status, copyable email/phone, GitHub/LinkedIn/LeetCode & `mailto:` composer |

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
├── content/                        # Modular JSON punchcards (profile, skills, achievements, projects/, experience/)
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
│   │   ├── RightDotRail.tsx        # Desktop right-edge 7-dot rail & mobile bottom pill nav
│   │   ├── hero/                   # ObsidianScrollHero, HeroIntroReveal, HeroIndiaSunLayer,
│   │   │                           # HeroCloudsLayer, HeroSkyLifeLayer, HeroMountainsLayer,
│   │   │                           # HeroWaterLayer, HeroMountainMistLayer
│   │   └── sections/               # ChakraSectionShell + PortfolioSectionBody (01 -> 07)
│   ├── config/site.ts              # Centralized site metadata & NEXT_PUBLIC_SITE_URL resolver
│   ├── hooks/                      # useActiveSectionTheme, useIndiaNight, useClipboard
│   ├── lib/content.ts              # Build-time loader for content/ JSON punchcards
│   └── types/                      # chakra.ts (7-section registry) & portfolio.ts (content schemas)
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
