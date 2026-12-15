# Knotfolio — Karan Prashar (Knot)

> **Engineering Systems with Purpose.**  
> Dark-cinematic personal engineering portfolio built around a **60–30–10 Obsidian Black (`#080808`) · Warm Ivory (`#F3E8D5`) · Dynamic 10% Accent** visual system and a continuous **Page 00 → Page 07** interactive expedition.

---

## Overview

**Knotfolio** is a fast, static-first **Next.js 15 App Router** portfolio designed to feel unmistakably crafted while staying effortless for recruiters and hiring managers to scan on both desktop and mobile:

1. **Page 00 — The Surface (`100svh` Obsidian Mountain Lake Hero)**:
   - Monochrome volcanic mountain lake & wooden dock horizon (`Isolated Mountain Lake Dock Scene.svg`) with a **live 24-hour Sun & Moon arc** defaulting to India Standard Time (`Asia/Kolkata`, UTC+05:30) and searchable across all browser-supported global IANA timezones (`Intl.supportedValuesOf('timeZone')`, resetting to IST on refresh).
   - **Zero-Flash Day/Night Theme**: Electric Orange (`#FF6A00`) by day (`05:30–19:00`) and **Moonlit Pearl (`#EAEFF5`)** at night (`19:00–05:30`), synced pre-paint across the `(K)` mark, right-side dot rail, cursor trail, clouds, mist, dock smoke, water reflections, and circular hover reveal lenses.
   - **Dock Diver & Plunge Handoff**: A 2.5D chibi explorer sits humming on the dock edge and leaps off in a parabolic arc with a splash ripple as you scroll into Page 01.
2. **Pages 01 → 07 — Continuous Interactive Expedition & Modular `content/` Punchcards**:
   - One persistent interactive chibi diver (`GlobalJourneyDiver`) connects every section without disappearing — drag or toss it aside anywhere, or use each page's downward-arrow button to trigger its scripted depth transition.
   - Zero hard borders between sections: mirrored top/bottom ambient glows blend each section's 10% accent seamlessly into the next, while the `(K)` emblem, 7-dot navigation rail, and trailing cursor glow morph in real time.
   - All portfolio data lives in modular JSON files under `content/` (`profile.json`, `skills.json`, `achievements.json`, `projects/*.json`, `experience/*.json`) — drop in a new JSON file and push to update the portfolio automatically.

---

## Expedition Progression & Page-Wise Color System (`60–30–10`)

### Global Base (`90%` across every page)
| Role | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **60% Primary BG** | Obsidian Black | `#080808` | Main canvas background |
| **Card Surface** | Deep Charcoal / Elevated | `#101010` / `#181818` | Cards, panels & borders (`#303030`) |
| **30% Primary Ink** | Warm Ivory | `#F3E8D5` | Primary headings & readable body copy |
| **Secondary Ink** | Slate / Muted Grey | `#9CA3AF` / `#A6A6A6` | Subtitles, metadata & captions |

### Page-Wise `10%` Accent Palette & Diver Choreography
| Page / Section | Anchor | World & Environment | Accent Hex | Diver Behaviour | Content |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **00 · Surface Hero** | `#hero-stage` | Mountain Lake & Wooden Dock (Live Solar/Lunar sky, clouds, mist, birds/stars, water ripples) | `#FF6A00` (Day) · `#EAEFF5` (Night) | Sits humming on dock → parabolic leap & splash into Page 01 | Hero intro, circular alter-ego reveal lens, global timezone search |
| **01 · Intro & Resume** | `#intro` | Surface Water (Angled sun rays, ripples, shaded shallow fish, glowing side flora) | Violet `#B85CFF` | Free swim & horizontal glide, cursor look, drag & throw | Identity, 3 engineering tenets, Download PDF, inline `/resume.pdf` preview, Copy Email |
| **02 · Foundations** | `#foundations` | Midwater (Dimmer sun rays, jellyfish, koi, rays, denser side flora) | Indigo `#625BFF` | Calm midwater hover & inspection, thruster descent on scroll | BPIT B.Tech ECE record + category-filtered skills & CS fundamentals inspector |
| **03 · Experience** | `#experience` | Deepwater Abyss (Zero sunlight, squid, octopus, anglerfish drifting toward distant green glow) | Cyan `#27B9FF` | Curious downward tilt drifting gently toward the green portal glow | Appy Pie LLP AI Research Intern outcomes, metrics & stack |
| **04 · Project Showcase** | `#projects` | The Wormhole (Connected bottom-center vortex pulling debris & marine life inward) | Green `#31D879` | Panics in place (`!`/`!!`, 100% Green thrusters) wherever placed → cinematic suction into vortex | 4 flagship cards (`3D-Eval-Engine`, `Prompt Shield`, `Emagine`, `KSquare`) with metrics & links |
| **05 · Project Docs** | `#docs` | Outer Space Emergence (Connected top-center exit mouth, stars, tumbling asteroids, zero-G droplets) | Yellow `#FFD52A` | Ejected supine/horizontal (`-92°`), unconscious zero-G drift → wakes with `?`/`??` + Yellow thrusters | Tabbed architecture deep-dives synced with Section 04 |
| **06 · Achievements** | `#achievements` | Planet Approach (Starfield + complete distant rocky sphere with Orange rim-light & twin towers) | Orange `#FF8C24` | Horizontal space cruise (`~82°`) steadily approaching the distant planet | 5× Hackathon podium finishes, LOGICX Hardware Design 3rd place, LeetCode & open source |
| **07 · Contact** | `#contact` | Volcanic World (Supervolcano, twin ruined towers, magma fissures, rising smoke & embers) | Red `#FF3030` | Controlled Red retro-thruster descent → lands & stands firmly on the rocky surface | Availability status, copyable email/phone, GitHub/LinkedIn/LeetCode & `mailto:` composer |

---

## Technology Stack

- **Framework**: Next.js `15.5.29` (App Router, Static Site Generation)
- **UI**: React `19.3`, TypeScript `5.9` (`strict: true`), Tailwind CSS `3.4`
- **Animation & Canvas**: GSAP `3.12.5` (layered SVG diver choreography), Native 2D Canvas (~30fps throttled, DPR ≤ 1.5, auto-paused offscreen via `IntersectionObserver`), pure CSS `@keyframes` (`prefers-reduced-motion` guarded), `lucide-react` (`optimizePackageImports`)
- **Typography**: `Manrope` (`400–800`) + `JetBrains Mono` (`400–700`) via offline-safe runtime stylesheet
- **Linting & Testing**: ESLint 9 flat config (`eslint.config.mjs`) + Node.js built-in test runner (`node --test`)
- **Total `public/` Payload**: `~824 KB` (`public/resume.pdf` `138 KB` + `public/assets/obsidian/Isolated Mountain Lake Dock Scene.svg` `686 KB`)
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
│       └── Isolated Mountain Lake Dock Scene.svg
├── src/
│   ├── app/                        # Next.js App Router (layout with pre-paint theme & scroll reset, page, error, not-found)
│   ├── components/
│   │   ├── page000/                # Page 00 — Mountain Lake Surface Hero & Dock Diver
│   │   ├── page001/                # Page 01 — Surface Water Scene
│   │   ├── page002/                # Page 02 — Midwater Scene
│   │   ├── page003/                # Page 03 — Deepwater Abyss Scene
│   │   ├── page004/                # Page 04 — The Wormhole Scene
│   │   ├── page005/                # Page 05 — Outer Space Emergence Scene
│   │   ├── page006/                # Page 06 — Rocky Planet Approach Scene
│   │   ├── page007/                # Page 07 — Volcanic World Scene
│   │   ├── reusable/               # DiverCharacter, LazySceneMount, MarineLifeLayer,
│   │   │                           # SunRaysLayer, GlowingFloraLayer, WaterRipplesLayer, WormholeVortex
│   │   └── shared/                 # BrandMark, SceneryModeToggle, RightDotRail, CursorOrangeTrail,
│   │                               # GlobalJourneyDiver, DepthSectionShell, SectionNextButton, PortfolioSectionBody
│   ├── config/                     # site.ts & theme.ts (centralized palette, geometry & DEPTH_PAGES)
│   ├── context/                    # ActiveThemeContext.tsx (single shared scroll + night-mode provider)
│   ├── hooks/                      # useActiveSectionTheme, useIndiaNight, useClipboard
│   ├── lib/                        # content.ts (JSON punchcards) & timezone.ts (global IANA search)
│   └── types/                      # portfolio.ts (content schemas)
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

Knotfolio is a **100% static-first frontend** with zero backend services or databases—**Vercel alone is all you need**:

1. Push your latest commit to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**, default `npm run build`).
3. *(Optional)* Add environment variable `NEXT_PUBLIC_SITE_URL` = `https://<your-project>.vercel.app` for canonical OpenGraph metadata.
4. Click **Deploy** — Vercel serves all static pages, `/resume.pdf`, and HTTP security headers from `next.config.ts` globally on its edge network.
