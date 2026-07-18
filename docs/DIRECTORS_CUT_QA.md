# Director's Cut visual QA

QA date: 2026-07-17

This record supplements `docs/VISUAL_QA.md`. The earlier document covers the original Living Blueprint redesign; this one covers the advanced scene, motion, interaction, route-continuity, and renderer-resilience pass.

## Evidence structure

- `docs/qa/directors-cut/audit/` — accepted Living Blueprint V1 baseline evidence used by `DIRECTORS_CUT_AUDIT.md`;
- `docs/qa/directors-cut/round-1/` — first complete Director's Cut implementation review;
- `docs/qa/directors-cut/round-2/` — lighting, mobile, interaction, and evidence-map refinement review;
- `docs/qa/directors-cut/round-3/` — final 16-frame desktop, tablet, mobile, and fallback set with `capture-report.json`;
- `docs/qa/directors-cut/desktop-scroll-narrative.webm` — validated desktop scroll narrative;
- `docs/qa/directors-cut/fzai-route-transition.webm` — validated homepage-to-FZAI route transition.

Raw screenshot-backend checks, tiled source captures, crop experiments, and files explicitly named `debug` are not acceptance evidence. The final numbered files under `round-3/` are the delivery set.

## Baseline audit

The baseline review is recorded in `DIRECTORS_CUT_AUDIT.md`. Living Blueprint V1 already had the correct personal hierarchy, truthful content, editorial language, semantic fallbacks, and production architecture, but the sculpture still behaved more like a background than a memorable world.

The advanced pass therefore focused on:

- stronger frozen silhouettes rather than more generic particles;
- multiple depth planes and a visible spatial envelope;
- structural rather than color-only project transformations;
- authored camera, material, fog, and light poses;
- one normalized signal for scene and DOM transitions;
- deliberate mobile crops and quality tiers;
- dimensional project evidence and route continuity;
- interaction that remains progressive and keyboard-safe.

## Round 1 — advanced system assembled

Evidence: `docs/qa/directors-cut/round-1/`

Reviewed states and sizes:

- desktop hero, FZAI, LiqaaGo, Rooms, and contact at 1440px;
- mobile hero, FZAI, LiqaaGo, and Rooms at 390px.

What the first pass established:

- The hero object had become an assembled system with three fragment families, a contour membrane, curved filaments, architectural frames, signal points, inner mass, and orbiting rings.
- FZAI read as a tall architectural state rather than a recolored cluster.
- LiqaaGo read as an organized horizontal relationship lattice.
- Rooms opened into a warmer shell with a more human scale.
- Contact resolved toward a calm AH-inspired construction instead of another burst.
- The editorial hierarchy and verified project copy remained dominant and readable.

Problems found:

- The raw hero sculpture was too dark behind the monumental name in a frozen frame.
- The mobile sculpture was too faint and too small relative to the name and project evidence.
- A fine-pointer viewport override could leave the contextual cursor visible in a small-width screenshot.
- FZAI's route evidence remained a static ledger and did not yet provide an accessible interactive system view.

Changes made:

- Raised the raw-state color value, tone-mapping exposure, key and rim intensity, and emissive response while reducing plate darkening.
- Increased mobile membrane opacity, tightened mobile camera offset, and increased the intentional mobile rig scale.
- Required a fine pointer and a minimum 768px viewport before mounting the contextual cursor.
- Added the keyboard-operable `FzaiEvidenceMap` from verified contribution data.

## Round 2 — lighting and responsive correction

Evidence: `docs/qa/directors-cut/round-2/`

The desktop review covered hero, FZAI, LiqaaGo, Rooms, and contact at 1440px. Mobile recaptures at 390px were used to diagnose crop, scroll-settle, and cursor-media-query behavior; the final mobile acceptance frames were captured again in Round 3.

Findings and refinements:

- The brighter hero silhouette separated from the graphite field without becoming a glowing orb.
- FZAI's central columns, construction envelope, and cyan depth read as one monumental technical structure.
- LiqaaGo's cobalt field and lateral lanes communicated operational organization without fabricating a workflow diagram.
- Rooms retained warm amber depth and a paired shell while its disclosure boundary stayed legible.
- Contact ended with a quiet resolved signature around the form instead of increasing visual noise.
- Small-width cursor artifacts were eliminated by the final fine-pointer/min-width gate.
- Misframed mobile capture attempts were excluded and replaced rather than treated as design evidence.
- The project fields remained translucent enough to preserve spatial continuity while the HTML status, role, challenge, contribution, audience, and actions remained the primary evidence.

Round 2 led directly to the final cross-width, fallback, evidence-map, and runtime review.

## Round 3 — final optical and runtime pass

Evidence: `docs/qa/directors-cut/round-3/`

Final inventory:

1. `01-hero-1440.jpg` — 1440 × 900, WebGL hero/raw idea.
2. `02-fzai-1440.jpg` — 1440 × 900, resolved FZAI state.
3. `03-liqaago-1440.jpg` — 1440 × 900, resolved LiqaaGo state.
4. `04-rooms-1440.jpg` — 1440 × 900, resolved Rooms/consumer state.
5. `05-contact-1440.jpg` — 1440 × 900, resolved contact state.
6. `06-fzai-evidence-map-1440.jpg` — 1440 × 900, interactive verified FZAI system view.
7. `07-hero-1024.jpg` — 1024 × 900 hero.
8. `08-hero-768.jpg` — 768 × 1024 hero.
9. `09-mobile-hero-390.jpg` — 390 × 844 hero.
10. `10-mobile-fzai-390.jpg` — 390 × 844 resolved FZAI state.
11. `11-mobile-liqaago-390.jpg` — 390 × 844 resolved LiqaaGo state.
12. `12-mobile-rooms-390.jpg` — 390 × 844 resolved Rooms state.
13. `13-mobile-contact-390.jpg` — 390 × 844 contact composition.
14. `14-mobile-hero-360.jpg` — 360 × 800 hero.
15. `15-reduced-motion-390.jpg` — 390 × 844 authored fallback under reduced motion.
16. `16-no-webgl-fallback-390.jpg` — 390 × 844 authored fallback with WebGL unavailable.

`capture-report.json` records each viewport, scroll position, ecosystem state, state progress, and renderer. The five desktop flagship/finale frames use WebGL; the reduced-motion and no-WebGL frames correctly report the fallback renderer. The report contains zero browser console errors.

Final review conclusions:

- The hero preserves immediate name/value comprehension while the brighter raw sculpture now reads as a deliberate assembled object.
- FZAI, LiqaaGo, and Rooms have distinct frozen silhouettes, color temperatures, scale, and network behavior while remaining states of one system.
- The contact composition resolves visually instead of ending with another effect-heavy crescendo.
- The FZAI evidence map adds interactive technical depth without inventing scale, outcomes, or undocumented architecture.
- The 1024px and 768px frames preserve the name/object relationship and usable navigation without desktop overflow.
- The 390px and 360px frames use normal document flow, complete project names, legible evidence, accessible actions, and no custom cursor.
- Reduced motion and no WebGL preserve the full semantic hero with the project-owned scene poster.
- The final route-transition and desktop-scroll recordings completed successfully.

## Runtime corrections verified in the final pass

- WebGL context loss now resolves terminally to the authored poster.
- Hidden tabs and offscreen narrative regions pause rendering and resume correctly.
- Desktop/mobile resize and orientation changes retain valid scene quality and avoid horizontal overflow.
- Rapid forward and reverse scrolling publishes bounded hero, flagship, supporting-work, and contact states.
- Route transitions preserve navigation and case-study entry while keeping a native fallback for unsupported or reduced-motion contexts.
- The capture run recorded zero console errors.

## Quality-tier review

- Low preserves the core silhouette, state changes, filaments, and fallback handoff without foreground fragments or environment lighting.
- Medium restores denser structure, more filaments, foreground depth, higher membrane detail, and code-authored environment lighting.
- High adds the full authored density, highest membrane detail, eight foreground fragments, antialiasing, and the 1.5 DPR ceiling.
- Mobile applies its additional geometry, environment, antialiasing, and DPR caps even when the selected desktop tier would be higher.
- Runtime hysteresis prevents immediate tier oscillation, and recovery never exceeds the capability-selected ceiling.

## Accessibility and interaction review

- The scene remains `aria-hidden`, unfocusable, and non-essential.
- The inspection control remains keyboard reachable and reports its pressed state when shown at 768px and above.
- The `I` shortcut ignores input, textarea, select, and editable-text focus.
- The contextual cursor preserves text/form cursors and does not mount for reduced motion, coarse pointer, or widths below 768px.
- FZAI evidence modules work through click, keyboard focus, and pointer entry, with selection exposed through `aria-pressed`.
- Route transitions fall back to ordinary navigation when unsupported or reduced motion is requested.
- Every project fact and case-study action remains available without hover, motion, or WebGL.

## Intentional tradeoffs

- LiqaaGo and Rooms remain abstract because verified mechanics and product screenshots are not public.
- Mobile reduces density, environment work, foreground depth, antialiasing, pointer response, and DPR to protect battery and frame time.
- The static poster captures the hero assembly rather than every later scene state; semantic project chapters communicate all required later-state meaning.
- No post-processing or audio layer was added. The result relies on geometry, materials, lighting, typography, and scroll choreography instead of bloom, chromatic aberration, or sound spectacle.

Exact build, export, browser-test, recording, link-audit, and deployment-status results are recorded in `docs/VALIDATION.md`.
