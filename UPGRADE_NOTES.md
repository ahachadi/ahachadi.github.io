# Recovery and migration notes

## Recovery context

This project was resumed after an interrupted Codex implementation. The recovery pass inspected the existing directory before editing it and continued from the most advanced usable state.

No Git repository metadata was present in `portfolio-overhaul`, so `git status`, `git diff`, and `git log` were unavailable for reconstructing the interrupted session. Recovery therefore relied on file timestamps, project structure, source inspection, build configuration, existing documentation, runtime behavior, and the separate source material available for portfolio claims. No destructive reset or wholesale regeneration was used.

## Work preserved

The interrupted project already contained a technically useful Next.js foundation. The recovery kept and extended:

- Next.js App Router and strict TypeScript structure
- typed portfolio content and generated case-study routes
- static-export and GitHub Pages configuration
- React Three Fiber, Drei, GSAP, and ScrollTrigger integration
- accessibility foundations, metadata routes, sitemap, manifest, and contact behavior
- Playwright, ESLint, and type-checking setup
- user-owned photographs, logos, channel artwork, and deployment facts
- the pre-Next.js site under `legacy-static/` as an archive only

Unrelated user files and owned source assets were left in place.

## Greenfield design migration

The recovered implementation still shared visible patterns with the legacy portfolio. Its design layer was replaced rather than polished in place. The production direction is now a warm editorial system built around paper, ink, serif display typography, architectural rules, and distinct product-color fields.

The current experience does not inherit the old portfolio’s hero, navigation composition, color palette, typography, cards, gradients, floating skill labels, section structure, animation style, spacing, project presentation, contact appearance, or mobile identity.

Major design changes include:

- DM Sans and Instrument Serif in place of the interrupted typography pair
- a content-led editorial masthead with no portrait-led hero
- FZAI promoted to the dominant, evidence-backed flagship chapter
- LiqaaGo presented as a bounded B2B development preview
- the consumer project presented without an invented name, logo, feature set, or release promise
- Liqaa reframed as supporting creative-engineering evidence
- capabilities, media/ventures, profile, and contact rebuilt as one coherent practice narrative
- the portrait moved into the profile section, where it supports biography rather than defining the hero

## Content verification boundaries

FZAI copy was reconciled with the available product source and documentation, and its current status is now labeled Live. The case study keeps implemented areas and remaining service/configuration limits visible so live availability is not presented as feature or production-readiness completion.

No standalone implementation source was available for LiqaaGo or Rooms. Their records therefore disclose only verified category and development status. They make no claims about users, workflows, screens, architecture, stack, AI behavior, business outcomes, partners, release dates, or unverified branding.

All public project content remains centralized in `data/portfolio.ts` so later verified changes do not require rewriting presentation components.

## Three.js and motion migration

The Three.js layer was rebuilt as a unified procedural ecosystem with distinct, truthful forms:

- a central intelligent core for the shared practice
- a layered, ported foundation for FZAI
- an ordered workflow network for LiqaaGo
- an organic human-facing form for Rooms
- a compact creative satellite for Liqaa

Scroll orchestration now publishes discrete product states and continuous section progress. GSAP timelines target hero assembly, FZAI evidence, LiqaaGo organization, the consumer transition, and contact resolution. They use native scrolling, responsive match-media handling, route-aware setup, and reversible cleanup without long pinned sections or scroll hijacking.

The renderer supports reduced geometry on mobile, capped DPR, reduced particle count, reduced-motion fallback, unsupported-WebGL fallback, lazy scene loading, visibility-based render-loop pausing, and an assistive-technology-hidden canvas. No downloaded 3D model, texture, HDRI, or motion asset was introduced.

## Production architecture

- `npm run dev` runs the local Next.js development server.
- `npm run build` creates the static `out/` artifact.
- `npm run preview` serves `out/` locally on `127.0.0.1:4174`; Playwright uses this static server rather than the development server.
- `output: "export"`, trailing slashes, and unoptimized image delivery keep routes compatible with GitHub Pages.
- `.github/workflows/deploy.yml` builds and deploys `out/` from `main` or a manual workflow run.
- ESLint, strict TypeScript, and Playwright provide automated validation.
- Metadata, structured data, sitemap, robots directives, manifest, icons, and the social preview are supplied from the App Router application.

## Completion checklist

The release should not be considered complete until the current working tree passes:

```bash
npm ci
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
npm run test:smoke
npm run test:visual
```

The exported site should also be inspected in a real browser at approximately 1440px, 1024px, 768px, 390px, and 360px. Check horizontal overflow, keyboard navigation, reduced motion, WebGL and fallback rendering, direct case-study reloads, missing assets, console errors, and GitHub Pages-style trailing-slash routes.

These notes describe the recovery and migration decisions. Current command output and browser evidence remain the authority for the final validation status.
