# Visual QA — Living Blueprint

QA date: 2026-07-17

This document records the original Living Blueprint production pass. The later advanced Three.js, motion, interaction, and route-continuity review is recorded separately in `docs/DIRECTORS_CUT_QA.md` so the baseline and Director's Cut evidence are not conflated.

The redesign was inspected in the in-app browser over three implementation rounds. Screenshots are stored under `docs/qa/`; automated reduced-motion full-page captures are under `docs/qa/automated/`.

## Required viewport set

Each refinement round covered:

- 1440 × 1000
- 1024 × 900
- 768 × 900 (the automated capture uses 768 × 1024 for additional vertical coverage)
- 390 × 844
- 360 × 800

## Round 1 — composition rebuilt

Evidence: `docs/qa/round-1/`

Problems found:

- The mobile menu label/glyph inherited old generic header rules.
- The name clipped at 390px and 360px.
- The 1024px composition retained too much desktop chrome.
- Selected Work still felt like a separate rectangular band.
- The fixed ecosystem scene disappeared behind opaque project chapters.
- Capabilities repeated a conventional equal-card grid.

Changes made:

- Rebuilt responsive type scales and breakpoint-specific header behavior.
- Connected the hero threshold directly to the Selected Work prologue.
- Made project fields materially translucent so scene states remain spatially present without reducing copy contrast.
- Recast capabilities as an asymmetric system map and ventures as an editorial ledger.
- Added deliberate tablet and mobile compositions rather than stacking desktop columns unchanged.

## Round 2 — hierarchy and narrative corrected

Evidence: `docs/qa/round-2/`

Problems found:

- Project evidence could compete with the moving object.
- Capability-node reveals completed too late for comfortable reading.
- The initial media motion kept some panel content cropped for too much of the mobile section.
- Same-page navigation could stop short after long smooth-scroll distances.
- The static fallback did not yet use real authored scene imagery.

Changes made:

- Increased project evidence-surface opacity while preserving the state color beneath it.
- Changed capability motion to bounded per-node reveals.
- Added explicit section navigation with reduced-motion handling and menu-unlock timing.
- Added adaptive DPR, WebGL context-loss handling, hidden/offscreen pausing, and mobile geometry reduction.
- Captured the procedural scene as an optimized real fallback poster.

## Round 3 — optical and interaction polish

Evidence: `docs/qa/round-3/`

Final inspection included the five hero sizes plus desktop and mobile captures of FZAI, LiqaaGo, Rooms, capabilities, media, About, contact, the contact form, footer, case-study entry, and the open mobile menu.

Problems found and corrected:

- The mobile overlay was only as tall as the filtered header's containing block; it now fills the remaining viewport and keeps the page inert behind it.
- Generic global menu selectors rotated the Close label and frame; blueprint-specific rules now isolate the glyph animation.
- Mobile media titles were clipped mid-scrub; mobile motion now resolves in a shorter bounded range.
- Contact-field placeholders were below the intended contrast level; labels and placeholders were raised.
- The Open Graph image still represented an earlier direction; it now uses the final Living Blueprint hero capture.
- Fallback provenance and project-owned render status were added to `THIRD_PARTY_ASSETS.md`.

## Final observations

- Desktop: the name is immediately dominant, the object remains secondary but spatially integrated, and every primary action is available without an intro delay.
- Tablet: navigation intentionally switches to the composed overlay and the name/object relationship remains unclipped.
- Mobile: no desktop pinning is used; project evidence remains in document flow, project names are complete, the first flagship is visible in the first viewport, and media/form content is readable.
- Reduced motion and no WebGL retain the same semantic content and use the real scene poster.
- Rapid forward/backward scroll remains reversible because every scrub is bounded and cleaned through `gsap.context()` and `matchMedia()`.

## Remaining tradeoffs

- LiqaaGo and Rooms intentionally use abstract evidence states because their mechanics are not public. No fabricated UI is substituted.
- The mobile scene uses fewer fragments, connections, no pointer response, and a lower DPR to protect battery and frame time.
- The fallback poster shows the hero assembly state; the semantic project chapters still communicate every later state when WebGL is unavailable.
