# Architecture Deep-Dive: Knotfolio

*(Synced on 2026-12-08 per KSquare Rule 8 to match actual verified working codebase. For the proposed v3.0 Dark-Cinematic Obsidian Single-Page Scroll redesign, see `blueprints/decisions/ADR-003-obsidian-single-page-scroll-architecture.md`.)*

## 1. Active Verified Architecture (v2.0 Baseline on Disk)
- **Global App Shell (`src/app/layout.tsx`)**: Server layout loading Google Fonts via `<link>` (`DD-06`), mounting pure-CSS `StarfieldBackdrop`, minimal `SiteHeader` (`AudioToggle` 432Hz Web Audio synthesizer), and `RightChakraTabs` (1-click shortcut rail).
- **Hero Stage (`/` → `SacredHeroArt.tsx`)**: Full-bleed `3671 × 1541` viewport `cover` container (`max(100vw, 238.222vh)` × `max(100vh, 41.978vw)`), pure-CSS drifting `CosmicNebulaBackdrop`, `gsap.quickTo` 2D parallax, right-sized WebP layers (`public/assets/hero/opt/`, `918.4 KB`), and `ChakraInteractiveOverlay` (7 rotating mandalas with unmount-safe 850ms spin-dive routing).
- **SSG Chakra Realms (`/section/[chakra]`)**: Server route with `generateStaticParams()`, `generateMetadata()`, and `notFound()` (HTTP 404 via `not-found.tsx`), rendering `SectionRealmView.tsx` → 7 modular components in `src/components/realms/*`.

---

## 2. Proposed v3.0 Dark-Cinematic Scroll Target (`ADR-003` — Pending Approval)
- **60–30–10 Color Hierarchy**: `#080808` Obsidian Black (`60%`), `#F3E8D5` Warm Ivory in `Manrope` + `JetBrains Mono` (`30%`), `#FF7A1A` Electric Orange primary UI accent (`10%`), and 7 chakra colors (`#B85CFF`, `#625BFF`, `#27B9FF`, `#31D879`, `#FFD52A`, `#FF8C24`, `#FF3030`) scoped strictly to spinal nodes and subtle section light washes.
- **5-Plane Depth Stage (Screen 1 → Screen 2 Sticky Scroll Scrub)**:
  1. *Plane 1 (Far)*: Crisp vector 8-petal wireframe lotus + orange astrolabe compass ring.
  2. *Plane 2 (Mid-Far)*: Isolated distant obsidian volcanic mountain peaks WebP (slow parallax).
  3. *Plane 3 (Focal)*: Isolated rim-lit meditating figure on pedestal WebP + 7 vertical spinal chakra buttons.
  4. *Plane 4 (Base)*: Animated warm horizontal water-ripple reflection bands beneath pedestal.
  5. *Plane 5 (Foreground)*: Lightweight 2D `<canvas>` multi-strand flowing orange contour ribbons (paused automatically via `IntersectionObserver` once scrolled past Screen 2).
- **Reappointed Recruiter-First Section Flow (`#crown` → `#root`)**:
  `01. Crown` (Intro & Resume) → `02. Third Eye` (Project Showcase) → `03. Throat` (Project Documentation) → `04. Heart` (Experience) → `05. Solar Plexus` (Achievements) → `06. Sacral` (Foundations & Education) → `07. Root` (Contact), tracked by the Right 7-Dot Nav Rail and `(K)` scroll-to-top emblem.
