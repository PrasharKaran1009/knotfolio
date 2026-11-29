# Architecture Deep-Dive: Knotfolio v2.0

## 1. End-to-End User Experience & Interaction Model
Knotfolio operates on two deliberate interaction axes:

### Axis 1: The Cosmic Journey (Experience Lane)
1. **Initial Paint**: Viewport renders within 2.0s with zero blocking spinners. Meditating vector silhouette is centered with a 6-second breathing scale/opacity aura.
2. **Orbital State**: 7 Sun particles revolve on an elliptical orbit path around the silhouette at ~55 seconds per revolution with asynchronous phase offsets.
3. **Hover Engagement**: When the cursor enters the generous hit-area buffer enclosing the figure, orbit pauses. The 7 suns spring to their chakra spine positions (Crown to Root) via physics springs (`stiffness: 300, damping: 25`).
4. **Sun Focus**: Hovering a specific sun elevates its glow, slightly scales its geometry, and renders a mono-spaced preview label.
5. **Selection & Iris Reveal**:
   - Accelerating spin (0–600ms).
   - Radial expansion filling the screen with the chakra's hue (600–1100ms).
   - Browser View Transitions API opens a circular `clip-path: circle(0% at [x]px [y]px)` to `circle(150% at [x]px [y]px)` revealing the target section.

### Axis 2: The Fast Lane (Hiring Manager / Reviewer Access)
1. **Fixed Header**: Instant direct access to Resume (PDF), Projects, Contact, and GitHub.
2. **Keyboard Traversal**: Direct `Tab` order traversing suns in spinal order; `Enter` selects; `Escape` immediately interrupts and skips transitions.
3. **Semantic Deep Links**: All sections exist at real canonical URLs (`/projects`, `/resume`, `/skills`, `/about`, `/contact`).

---

## 2. Color Science & Dynamic OKLCH Theming
To ensure glows remain vibrant on dark backgrounds without causing eye strain or washed-out banding, Knotfolio defines its palette in **OKLCH**:

```css
:root {
  --bg-cosmic: oklch(0.12 0.02 280);      /* #07060F deep indigo-black */
  --text-primary: oklch(0.96 0.01 280);   /* #F2EFFA soft white */
  --text-secondary: oklch(0.70 0.03 280); /* #A39FB8 muted lavender */
  --surface-border: oklch(1 0 0 / 0.08);  /* 8% white hairline */
}

/* Section Chakra Injection */
[data-chakra="root"] {
  --chakra-hue: 25;       /* crimson */
  --chakra-glow: oklch(0.65 0.25 var(--chakra-hue));
  --chakra-tint: oklch(0.85 0.12 var(--chakra-hue));
}

[data-chakra="solar-plexus"] {
  --chakra-hue: 90;       /* gold */
  --chakra-glow: oklch(0.82 0.20 var(--chakra-hue));
  --chakra-tint: oklch(0.92 0.10 var(--chakra-hue));
}
```
All components bind to `--chakra-glow` and `--chakra-tint`, allowing sections to retheme automatically without duplicate CSS classes.

---

## 3. Hit-Area Buffer & Reliability Mechanics
The most common failure in hover-align interactions is "cursor-drop flicker": when the suns move away from the cursor while interpolating towards the spine.
Knotfolio solves this via a **Dual-Zone Hit Buffer**:
1. An invisible SVG polygon wraps both the figure's bounding box and the full vertical column traversed by the suns.
2. An exit-delay timer (600ms) prevents state reset if the user's cursor briefly leaves the hit area while tracking towards a sun.
3. Once a sun is hovered, the alignment state is locked until either a click occurs or the cursor exits the outer bounding zone.

---

## 4. Content Architecture & Zod Registry Pipeline
Projects are defined strictly in `content/projects/<slug>/`:
```
content/
└── projects/
    ├── prompt-shield/
    │   ├── project.json
    │   └── documentation.mdx
    └── gotgit/
        ├── project.json
        └── documentation.mdx
```

### Build-Time Zod Schema
```typescript
import { z } from 'zod';

export const ProjectSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  tagline: z.string(),
  order: z.number(),
  accent: z.string().optional(),
  role: z.string(),
  year: z.string(),
  status: z.enum(['Completed', 'Active', 'Beta']),
  highlights: z.array(z.string()).length(3),
  technologies: z.array(z.string()),
  links: z.object({
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    demo: z.string().url().optional(),
  }),
  featured: z.boolean().default(true),
});

export type Project = z.infer<typeof ProjectSchema>;
```
If any project is missing a highlight or link, the Next.js build fails immediately with a descriptive error rather than generating a broken production page.
