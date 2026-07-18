# Abdelaziz Hachadi — Portfolio

A production-oriented, statically exported portfolio for Abdelaziz Hachadi’s work across AI, software engineering, product, entrepreneurship, and creative technology.

This is a greenfield redesign built around the selected **Living Blueprint** direction. It does not reproduce the structure or visual identity of either the archived portfolio or the rejected first-pass redesign. Abdelaziz Hachadi is the global identity; the work is organized as evidence of his practice and product maturity:

- FZAI is the flagship case study and broad technical foundation.
- LiqaaGo is presented truthfully as a B2B application in development.
- Rooms is presented as a consumer application in development while its undisclosed product details remain protected.
- Liqaa, capabilities, ventures, media, profile, and contact provide supporting proof without competing with the personal identity or flagship product chapters.

Public claims are sourced from the typed content model in `data/portfolio.ts`. Confidential or undocumented details are deliberately represented as boundaries, not filled with speculative marketing copy.

## Technology

- Next.js App Router and React
- Strict TypeScript
- Three.js with React Three Fiber and Drei
- GSAP and ScrollTrigger
- Responsive modern CSS and Lucide React icons
- ESLint flat configuration
- Playwright smoke coverage
- Static export with a GitHub Actions workflow for GitHub Pages deployment

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

Install the locked dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

The contact form uses the existing public Formspree form identifier. To use a different public destination locally, copy `.env.example` to `.env.local` and change `NEXT_PUBLIC_FORMSPREE_ID`. Never place private credentials in a `NEXT_PUBLIC_` variable.

## Validation

Run the production checks before deployment:

```bash
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
npm run check:export
npm run check:localized
npm run test:locales
npm run test:smoke
npm run test:runtime
npm run test:visual
```

`next typegen` creates the route declarations used by the standalone TypeScript check on a clean Next.js checkout. `npm run check:export` crawls the exported HTML, verifies routes, fragments, canonical URLs, required assets, lazy WebGL delivery, dotfile exclusion, and asset budgets. `npm run check:localized` inspects the static HTML for localized identity copy, titles, canonical URLs, reciprocal hreflang, JSON-LD, locale links, and forbidden development paths. `npm run test` builds the static export and then runs the full Playwright suite. `npm run test:locales` covers all 15 translated routes and language switching, `npm run test:smoke` covers the semantic portfolio and route contract, `npm run test:runtime` exercises the Director's Cut renderer lifecycle and quality policy, and `npm run test:visual` regenerates the 12 settled English, Arabic, and French full-page captures under `docs/qa/automated/`. Install Playwright’s Chromium binary once when it is not already available:

```bash
npx playwright install chromium
```

The browser suite checks every localized homepage, About page, and flagship case-study route; reciprocal locale navigation; Arabic RTL; responsive overflow; client navigation; mobile-menu keyboard behavior; reduced-motion and no-WebGL fallbacks; renderer lifecycle; missing assets; console/page errors; and native contact-form validation. It does not submit the external form.

Two opt-in motion-evidence recordings are available after the normal checks pass:

```bash
npm run test:directors-cut-motion
```

That command records the desktop state narrative and the homepage-to-FZAI route transition under `docs/qa/directors-cut/`. It is excluded from the normal suite because recording is slower and produces binary review artifacts.

The exact final install, lint, type-check, 21-page build, export budgets, 73-test browser suite, visual review, and external-link audit are recorded in `docs/VALIDATION.md`.

## Static export

`npm run build` writes the deployable site to `out/`. The Next.js configuration uses `output: "export"`, unoptimized image delivery, and trailing-slash routes so `/work/fzai/` resolves to `/work/fzai/index.html` on static hosting.

Preview the exact exported artifact with the project’s static server rather than `next start`:

```bash
npm run preview
```

Then open `http://127.0.0.1:4174`. The preview script serves `out/` with Python’s standard-library HTTP server, matching the files Playwright exercises.

## GitHub Pages deployment

The project targets the GitHub user site `ahachadi.github.io`, so routes and assets are served from `/` and no `basePath` is configured.

1. In the repository’s **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Push the intended changes to `main`, or start **Deploy portfolio to GitHub Pages** manually.
3. The workflow installs locked dependencies, generates route types, runs lint and type-checking, builds `out/`, validates routes and asset budgets with `npm run check:export`, smoke-tests that export in Chromium, uploads the artifact, and deploys it to Pages.

Local browser validation remains part of the release checklist even when CI has already built the export.

The workflow is the release authority for the public Pages artifact. A deployment is complete only after its `build` and `deploy` jobs pass and the localized routes are verified on the public origin.

## Content editing

Shared verified portfolio facts live in `data/portfolio.ts`; localized English, Arabic, and French display copy lives in `data/localization.ts`. The typed records contain:

- site metadata and contact/social destinations
- profile copy and portrait metadata
- project maturity, visibility, claims, limitations, links, and visuals
- capabilities
- ventures and media channels

Case-study routes are generated from the same records by the locale route groups under `app/(en)/`, `app/(ar)/`, and `app/(fr)/`. A visible record with a `caseStudySlug` participates in route generation and the sitemap without duplicating its facts in page components. See `docs/LOCALIZATION.md` and `docs/SEO.md` before changing translated routes or metadata.

To update Rooms later, change the single `consumer-product` record:

- update `name` and `shortName` together if the approved public identity changes
- update `status`, `visibility`, `confidential`, and `comingSoon` to the actual release stage
- add contributions, technologies, visuals, and links only when they are verified and safe to publish
- keep `visibility: "hidden"` when the project must be absent from navigation, route generation, and the sitemap

Apply the same evidence standard to FZAI and LiqaaGo. Do not introduce users, metrics, outcomes, partnerships, release promises, or implementation details that are not supported by source documentation.

Place new owned media under `public/images/`, include accurate intrinsic dimensions in the data record, optimize the source asset for static delivery, and update `THIRD_PARTY_ASSETS.md` before adding externally sourced creative material.

## Application structure

- `app/` — English, Arabic, and French route groups, metadata, sitemap, manifest, and the global design system
- `components/sections/` — reusable case-study presentation and the FZAI evidence map
- `components/three/` — procedural WebGL scene, adaptive loader, and captured scene-poster fallback
- `components/ui/` — navigation, contact behavior, and coordinated motion
- `data/portfolio.ts` — typed shared public facts
- `data/localization.ts` — typed localized routes, navigation, metadata copy, page copy, and status labels
- `hooks/` — client capability and preference hooks
- `tests/` — Playwright browser tests
- `docs/concepts/` — three internal high-fidelity art-direction frames
- `docs/qa/` — the three mandatory visual-refinement screenshot rounds
- `docs/qa/automated/` — 12 English, Arabic, and French breakpoint captures regenerated by the automated visual test
- `public/` — owned imagery, generated sharing/icon assets, and crawl files
- `legacy-static/` — archived pre-Next.js portfolio, excluded from the application

## Design, motion, and 3D

The Living Blueprint uses a matte graphite field, warm ivory typography, spectral cyan for intelligent-system states, restrained cobalt and ultraviolet depth, and controlled amber for human and entrepreneurial moments. Bodoni Moda provides the monumental display voice while DM Sans carries readable body and interface text. The page alternates full-viewport spatial composition, dense technical detail, project evidence, and quieter editorial passages instead of repeating a single container or card pattern.

The Three.js layer is one procedural intelligent blueprint core, not a collection of project scenes. Three instanced geometry families—capsule ribs, structural plates, and octahedral nodes—share deterministic layouts and interpolate through raw idea, personal system, FZAI architecture, LiqaaGo organization, a warmer Rooms shell, Liqaa, practice, media, About, and the resolved AH-inspired contact signature. Curved data filaments, traveling carriers, a perspective blueprint grid, a construction envelope, a distant signal field, foreground depth fragments, a faceted inner core, orbiting rings, and an original contour membrane shader turn the sculpture into a layered world. No project claim is available only in WebGL.

`MotionController` owns the GSAP and ScrollTrigger lifecycle. It publishes discrete ecosystem states plus normalized progress, direction, and velocity; project chapters publish their exact reversible progress while active. The controller scopes effects with `gsap.context`, uses `gsap.matchMedia`, rebuilds on route changes, refreshes after fonts, assets, resize, and orientation changes, and cleans up on unmount. A concise masked hero entrance, project-specific title/media masks, capability-map motion, ledger wipes, media crops, the About spread, and the contact resolution share one motion grammar. The story retains native scrolling; desktop uses bounded CSS-sticky project stages, mobile uses normal document flow, and no ScrollTrigger pinning or scroll hijacking is used.

The camera rail, sculpture pose, field color, fog, exposure, surface profile, and authored key/rim/fill lighting interpolate from the same state signal. Pointer motion is intentionally subtle, and the optional inspection mode slows energetic motion so the construction can be examined. Fine-pointer devices also receive contextual cursor labels and normalized depth response on project visuals; forms and text-entry controls retain native cursors. Same-origin route changes use the browser View Transitions API when supported and when reduced motion is not requested.

Reduced-motion visitors receive immediately visible content and a real optimized poster captured from the authored blueprint scene. WebGL support is checked before the dynamic scene loads, the poster remains beneath the canvas until the first authored frame is ready, and context loss resolves back to that poster. Explicit low, medium, and high tiers govern instanced geometry, filament density, signal points, carriers, membrane detail, foreground depth, environment lighting, antialiasing, and DPR. Initial selection uses viewport, pointer, pixel density, touch, reduced motion, and available device-memory signals; sustained performance samples can downgrade or cautiously restore quality. Mobile applies additional caps and removes foreground and environment work. Rendering pauses when the narrative is outside the active region or the browser tab is hidden.

Development-only scene controls are available at `?scene-tuning=1`. The panel can select every narrative state, scrub normalized state progress, force a quality tier, and enable inspection helpers without changing production routes. On tablet and desktop, the circular inspection control—or the `I` keyboard shortcut outside text fields—toggles the calmer inspection response; the control is intentionally omitted below 768px.

See `docs/ART_DIRECTION.md` for the concept selection, `DESIGN_DECISIONS.md` for the design rationale, `docs/DIRECTORS_CUT_IMPLEMENTATION.md` for the advanced architecture, and `docs/DIRECTORS_CUT_QA.md` for the iterative visual review. The three generated direction frames under `docs/concepts/` are internal design artifacts and are not loaded by the production site.

## Accessibility and resilience

- Semantic landmarks, a skip link, and one logical `h1` per route
- Visible keyboard focus and a managed, Escape-closeable mobile navigation
- Persistent form labels, native validation, status announcements, and a honeypot
- Textual maturity, confidentiality, limitations, and representative-data labels
- Meaningful image alternative text and hidden decorative rendering layers
- Reduced-motion, unsupported-WebGL, forced-colors, and responsive fallbacks

The portfolio remains readable and navigable when JavaScript motion or WebGL is unavailable.

## Third-party and owned assets

DM Sans, Bodoni Moda, and Lucide React are documented with their licenses in `THIRD_PARTY_ASSETS.md`. The Three.js ecosystem is procedural; no third-party 3D models, HDRIs, textures, stock imagery, motion templates, shader packs, or device mockups were added.

The photographs, channel artwork, project captures, and brand marks under `public/images/` are user-provided or user-owned materials recovered from the workspace. Keep their provenance separate from any future third-party downloads.

## Legacy archive

The previous HTML/CSS/JavaScript portfolio is preserved under `legacy-static/` as a factual and deployment archive only. It is not a design source, build input, test target, or deployment artifact for the new site.
