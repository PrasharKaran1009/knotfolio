# Project Roadmap & Stage Triggers: Knotfolio v2.0

Knotfolio is broken into 9 sequential, isolated stages. Each stage has its own formal verification criteria and must be signed off before advancing to the next, preventing AI code generation degradation.

---

## Stage 0: Foundations & Architecture Engine (Current)
**Scale Target**: Local developer environment & baseline design system
**Stage Exit Criteria**: Next.js App Router scaffolded; Tailwind CSS configured with OKLCH Chakra tokens; Fast Lane header and footer rendered; Web Audio tone controller stub operational.
- [ ] Task 0.1: Initialize Next.js with TypeScript and Tailwind CSS.
- [ ] Task 0.2: Configure OKLCH Chakra theme variables and typography tokens (`Fraunces`, `Space Grotesk`, `JetBrains Mono`).
- [ ] Task 0.3: Build persistent Fast Lane header (Resume, Projects, Contact, GitHub) and footer.
- [ ] Task 0.4: Implement Web Audio chakra drone/tone controller with persistent Mute/Unmute toggle.

---

## Stage 1: The Cosmic Hero & Seven Suns
**Stage Exit Criteria**: Central meditating silhouette SVG and sacred geometry backdrop rendered; 7 suns revolving in stable 60s orbit; figure hover triggers spring alignment along spine; hit-area buffer prevents flicker.
- [ ] Task 1.1: Construct parametric SVG meditating figure and low-opacity sacred geometry background.
- [ ] Task 1.2: Implement 2D Canvas lightweight starfield with zero CPU lock.
- [ ] Task 1.3: Build the orbital physics state machine in Motion (`IDLE_ORBIT` $\leftrightarrow$ `ALIGN_SPINE`).
- [ ] Task 1.4: Implement the invisible hit-area boundary and 600ms exit-delay buffer.

---

## Stage 2: The Spin-Expand-Iris Transition Engine
**Stage Exit Criteria**: Clicking any chakra sun accelerates rotation (0-600ms), expands radial disc (600-1100ms), and executes an iris circle clip-path reveal into target section (1100-1400ms); Escape key skips transition; reduced-motion provides crossfade.
- [ ] Task 2.1: Implement GSAP/Motion timeline for spin and radial expansion.
- [ ] Task 2.2: Implement View Transitions API circular `clip-path` with coordinate origin matching sun position.
- [ ] Task 2.3: Build Motion fallback for unsupported browsers.
- [ ] Task 2.4: Implement returning-visitor 600ms fast-path and keyboard `Escape` interrupt.

---

## Stage 3: Root Chakra — Identity & Introduction
**Stage Exit Criteria**: Root route (`/intro` or `/about`) active with crimson accent (`#FF3B4E`); portrait-free typography layout; 3 core engineering principles; vertical Chakra Rail navigation active on left edge.
- [ ] Task 3.1: Build Root section page with OKLCH crimson glow and high-contrast typography.
- [ ] Task 3.2: Implement the "Knot aka Karan / The Knot of Skills" identity narrative and 3 principles strip.
- [ ] Task 3.3: Build persistent Chakra Rail navigation component.

---

## Stage 4: Sacral Chakra — Skills Constellation
**Stage Exit Criteria**: Sacral route (`/skills`) active with amber-orange accent (`#FF8A3D`); interactive domain constellation (Frontend, Backend, AI/ML, Systems); hover links technologies to related projects.
- [ ] Task 4.1: Build Sacral section layout with amber-orange glowing aura.
- [ ] Task 4.2: Implement interactive SVG/Canvas radial constellation of skills.
- [ ] Task 4.3: Implement hover state lighting up technology clusters and linked projects.

---

## Stage 5: Solar Plexus — The Project Pillar Carousel & MDX Engine
**Stage Exit Criteria**: Solar route (`/projects`) active with gold accent (`#FFD23F`); Embla Carousel with custom glowing 3D pillars, momentum swipe, wheel gestures, and keyboard navigation; At-a-Glance block and MDX deep documentation viewer for project pages (`/projects/[slug]`).
- [ ] Task 5.1: Build Zod schema validator and typed project registry loader.
- [ ] Task 5.2: Implement Embla-powered ProjectCarousel with 3D scale and depth perspective.
- [ ] Task 5.3: Build Project Page template with "At a Glance" summary block and MDX renderer.
- [ ] Task 5.4: Seed initial 4 projects (Prompt Shield, Emagine, 3D Model Evaluation Leaderboard, GOTGIT).

---

## Stage 6: Heart Chakra — Experience Timeline
**Stage Exit Criteria**: Heart route (`/experience`) active with emerald accent (`#2EE59D`); outcome-oriented vertical timeline; results-first milestone cards with high-contrast metadata chips.
- [ ] Task 6.1: Build Heart section layout with emerald ambient glow.
- [ ] Task 6.2: Implement vertical experience timeline with glowing spinal connector.
- [ ] Task 6.3: Format outcome-based bullet points (focus on metrics and engineering impact).

---

## Stage 7: Throat & Third Eye — Achievements & Resume
**Stage Exit Criteria**: Throat (`/achievements`) active with sky-blue accent (`#37B7FF`) for recognitions/hackathons; Third Eye (`/resume`) active with indigo accent (`#7B6CFF`) featuring responsive inline PDF viewer and instant download button.
- [ ] Task 7.1: Build Throat section credential and recognition cards.
- [ ] Task 7.2: Build Third Eye section with embedded PDF preview container.
- [ ] Task 7.3: Implement canonical PDF download link and fallback viewer.

---

## Stage 8: Crown Chakra & Global Polish
**Stage Exit Criteria**: Crown route (`/contact`) active with violet accent (`#C77DFF`); one-click copy email button; subtle film-grain overlay; full WCAG 2.2 accessibility pass; Lighthouse performance audit >= 95.
- [ ] Task 8.1: Build Crown contact section with one-click email copy toast and social links.
- [ ] Task 8.2: Implement global CSS film-grain texture overlay.
- [ ] Task 8.3: Conduct WCAG accessibility audit, keyboard tab order, and focus rings.
- [ ] Task 8.4: OpenGraph card generation and Vercel deployment readiness check.
