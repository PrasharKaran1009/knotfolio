# Knotfolio — Karan Prashar (Knot)

> **A universe of ideas, expressed through technology.**  
> Creative & systems engineering portfolio showcasing AI evaluation pipelines, backend systems, privacy tooling, and agentic engineering frameworks.

---

## Overview

**Knotfolio** solves a common portfolio trade-off: memorable visual experiences often slow down hiring managers who just want to inspect projects and a resume in 30 seconds, while plain template sites fail to demonstrate engineering craft.

Knotfolio combines two complementary ways to navigate:
1. **The Cosmic Hero (`/`)**: A full-bleed deep-space stage with a centered ethereal mist silhouette and **7 rotating interactive chakra mandalas**. Clicking any chakra triggers a forward spin-dive transition into its dedicated realm.
2. **The Right-Side Vertical Shortcut Bar**: Always pinned to the right edge on desktop (and a slim bottom bar on mobile), giving instant 1-click access to **Orbit** and all **7 realms** with zero animation delay.

---

## Key Features

- **CPU-Safe, No-GPU Friendly Hero**: Runs smoothly at 60fps even on machines without dedicated GPUs using pure CSS `@keyframes`, multi-plane drifting CSS radial-gradient space clouds, `gsap.quickTo` 2D parallax, and right-sized WebP assets (`0.90 MB` total active hero payload).
- **7 Statically Pre-Rendered (SSG) Chakra Realms**:
  | Chakra | Sanskrit | Route | Content |
  | :--- | :--- | :--- | :--- |
  | **Crown** | *Sahasrara* | `/section/crown` | Availability beacon, copyable email/phone, GitHub/LinkedIn/LeetCode links, direct `mailto:` composer |
  | **Third Eye** | *Ajna* | `/section/thirdeye` | Inline PDF resume viewer (`/resume.pdf`), one-click Download PDF, Open Full Tab, and credentials summary |
  | **Throat** | *Vishuddha* | `/section/throat` | 5× Hackathon podium wall (Feb–Apr 2026), LOGICX Hardware Design 3rd place, LeetCode & open-source links |
  | **Heart** | *Anahata* | `/section/heart` | Outcome-driven experience timeline (**Appy Pie LLP** AI Research Intern) & B.Tech ECE education |
  | **Solar Plexus** | *Manipura* | `/section/solar` | **4 Flagship Project Pillars**: `3D-Eval-Engine`, `Prompt Shield`, `Emagine`, and `KSquare` |
  | **Sacral** | *Svadhisthana* | `/section/sacral` | Interactive **Skills Constellation** — filter by domain and click any skill to jump directly to proof-of-work projects |
  | **Root** | *Muladhara* | `/section/root` | Origin story (*The Knot of Skills*), 3 engineering tenets, and academic foundation |
- **432Hz Ambient Soundscape**: Native browser Web Audio API harmonic drone (`216Hz` + `432Hz`) with explicit unsupported/blocked fallback feedback.
- **Production Hardening**: Baseline HTTP security headers (`next.config.ts`), explicit `notFound()` + branded `404` & React Error Boundary pages, keyboard `Enter`/`Space`/`Escape` navigation, and `prefers-reduced-motion` support.

---

## Architecture Diagram

![Knotfolio System Architecture](./docs/architecture.svg)

*Source Mermaid definition: [`docs/architecture.mmd`](./docs/architecture.mmd) · Detailed architecture walkthrough: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).*

**Summary**: Knotfolio is a static-first **Next.js 15 App Router** frontend with zero backend APIs or database dependencies. `src/app/layout.tsx` mounts the persistent chrome (`StarfieldBackdrop`, `SiteHeader`, `RightChakraTabs`). The `/` hero renders a layered full-bleed cover stage powered by optimized WebP assets and the canonical `CHAKRAS` registry in `src/types/chakra.ts`. All 7 `/section/[chakra]` routes are statically pre-rendered at build time (`generateStaticParams`) and read verified portfolio records from `src/data/portfolio.ts`.

---

## Technology Stack

- **Framework**: Next.js `15.5.29` (App Router, Static Site Generation)
- **UI**: React `19.3`, TypeScript `5.9` (`strict: true`), Tailwind CSS `3.4`
- **Motion & Interaction**: `motion/react` `12.43`, `gsap` `3.15`, CSS `@keyframes`
- **Icons**: `lucide-react` (`0.468`, barrel-optimized via `experimental.optimizePackageImports`)
- **Audio**: Native Browser Web Audio API
- **Testing**: Node.js built-in test runner (`node --test`, zero extra dependencies)

---

## Repository Structure

```text
├── docs/                           # Audit, architecture, diagrams, design decisions & reports
│   ├── ARCHITECTURE.md
│   ├── DESIGN_DECISIONS.md
│   ├── DEVELOPMENT_LOG.md
│   ├── FINAL_ENGINEERING_REPORT.md
│   ├── PROJECT_AUDIT.md
│   ├── ROADMAP.md
│   ├── architecture.mmd
│   └── architecture.svg
├── public/
│   ├── resume.pdf                  # Served inline on /section/thirdeye
│   └── assests/hero/opt/           # Active optimized WebP assets (0.90 MB total)
├── src/
│   ├── app/                        # Next.js App Router pages, layout, 404 & error boundaries
│   ├── components/                 # Hero stage, backdrops, header, right shortcut tabs & 7 realms/
│   ├── config/site.ts              # Centralized site metadata & URL resolver
│   ├── data/portfolio.ts           # Canonical typed portfolio, project & skill records
│   ├── hooks/useClipboard.ts       # Reusable clipboard copy hook with error fallback
│   └── types/chakra.ts             # Single canonical CHAKRAS registry & lookup helpers
├── tests/portfolio.test.mjs        # Automated integrity & asset verification tests
├── .env.example                    # Optional public URL configuration (zero secrets required)
├── next.config.ts                  # Package import optimization & HTTP security headers
└── package.json
```

---

## Getting Started

### Prerequisites
- **Node.js** `20+` (verified on `v24.13.0`)
- **npm** `10+` (verified on `11.6.2`)

### Installation
```bash
git clone https://github.com/PrasharKaran1009/Knotfolio.git
cd Knotfolio
npm install
```

### Environment Configuration
No secrets, API keys, or databases are required. To set a canonical production URL for OpenGraph metadata, copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Verification, Type Checking & Production Build
```bash
npm test              # Runs automated integrity, route & asset tests (node --test)
npx tsc --noEmit      # Strict TypeScript check
npm run build         # Production Next.js build (SSG for / and all 7 /section/* routes)
npm run start         # Serve production build locally
```

---

## Deployment

Knotfolio is ready for static/Node deployment on **Vercel**:
1. Import the repository in Vercel.
2. Optionally set `NEXT_PUBLIC_SITE_URL` to your deployed origin (e.g., `https://knotfolio.vercel.app`).
3. Build command: `npm run build` (default).

---

## Known Limitations & Future Improvements

- **ESLint CLI**: `npm run lint` currently invokes deprecated `next lint` without an ESLint config file; migrating to `eslint.config.mjs` is tracked in [`docs/ROADMAP.md`](./docs/ROADMAP.md).
- **Raw Source PNGs & Duplicate Resume**: 14 unused unoptimized PNGs (~36.1 MB) remain under `public/assests/hero/` alongside `opt/` WebPs (`0.90 MB`), and root `My_resume.pdf` duplicates `public/resume.pdf`; both should be moved outside `public/` / cleaned up before public production deployment.
- **Directory Typo**: `public/assests/` retains its existing path to avoid disrupting tracked binary files until a coordinated rename.
- **Unused Dependencies**: `clsx` and `tailwind-merge` remain in `package.json` pending manual cleanup.

See [`docs/PROJECT_AUDIT.md`](./docs/PROJECT_AUDIT.md) and [`docs/FINAL_ENGINEERING_REPORT.md`](./docs/FINAL_ENGINEERING_REPORT.md) for the complete engineering assessment.
