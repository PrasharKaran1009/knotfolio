# Stage 7: Throat & Third Eye — Achievements & Resume

## 1. Goal & Deliverables
Implement two focused sections:
1. **Throat Chakra (`/achievements`)**: Themed in sky blue (`#37B7FF`). Highlighting hackathon wins, technical certifications, published papers, and recognitions without fluff.
2. **Third Eye Chakra (`/resume`)**: Themed in indigo (`#7B6CFF`). Featuring a clean, responsive embedded PDF previewer alongside a prominent, instant-download button.

## 2. Technical Requirements
- **Throat Chakra (Sky Blue `#37B7FF`)**:
  - Compact, high-signal list of hackathons, honors, and verified credentials.
  - Verification badges with direct external verification links.
  - Zero vanity padding (resisting long weak lists in favor of 3–5 powerful entries).
- **Third Eye Chakra (Indigo `#7B6CFF`)**:
  - Embedded PDF viewer container (`<object>` or `<iframe>` with fallback canvas).
  - Prominent "Download Resume (PDF)" button pointing to a single canonical file in `/public/resume.pdf`.
  - Accessible alternative text summary for non-visual user agents.

## 3. Verification Criteria
1. PDF viewer renders inline with correct aspect ratio on desktop viewports.
2. Direct download button triggers immediate file delivery with `Content-Disposition: attachment`.
3. Throat credentials have functional external verification links.
