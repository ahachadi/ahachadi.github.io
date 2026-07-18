# Design decisions

## Selected direction

The production redesign follows **The Living Blueprint**, selected after comparing three high-fidelity direction frames documented in `docs/ART_DIRECTION.md`. The portfolio visualizes Abdelaziz Hachadi's practice as the process of turning an unstable idea into an intelligent, structured, working product.

The archived portfolio and the rejected first-pass redesign contribute factual information, owned media, and useful engineering only. Their layout, hero, navigation, card systems, colors, typography, animation, spacing, project presentation, and mobile composition are not design sources for this direction.

The result is a dark editorial and technical identity with a single evolving spatial system. It is intended to feel personally authored, product-literate, and technically ambitious without becoming an FZAI corporate site, a dashboard, a terminal theme, or a generic developer portfolio.

## Information hierarchy

The homepage makes the person legible before the product catalog:

1. Abdelaziz Hachadi's monumental name establishes the global identity.
2. A direct positioning statement connects AI, computer science, creative engineering, interactive experience, product work, and implementation.
3. FZAI, LiqaaGo, and Rooms become substantial flagship chapters ordered by public certainty and product maturity.
4. Liqaa supplies public, visual creative-engineering proof without joining the flagship sequence.
5. Capabilities, ventures, media, about, and contact expand the multidisciplinary practice without repeating project-card composition.

Public facts continue to come from `data/portfolio.ts`. Confidential or undocumented work receives abstract state and explicit disclosure boundaries instead of invented screenshots, workflows, metrics, features, customers, outcomes, or branding.

## Color, material, and surfaces

The primary field is ink black (`#07090b`) and graphite (`#12161b`) with warm ivory (`#f1ede3`) typography. Spectral cyan (`#50d7ff`) marks intelligent-system activity; cobalt (`#3d62ff`) and ultraviolet (`#7862ff`) supply controlled depth; amber (`#e9a84c`) and coral (`#f06d45`) are reserved for human, entrepreneurial, and consumer-facing moments.

Color changes support the blueprint's transformation, but status and meaning remain present in text. Fine construction lines, restrained gradients, dark material depth, typography, and negative space carry the composition. Large glass cards, ambient neon borders, random blurred shapes, repeated pills, and excessive rounding are outside the identity.

Section rhythm intentionally changes: monumental name architecture, full-viewport spatial stages, dense technical evidence, asymmetric media, an editorial portrait spread, and a quiet contact resolution do not share one repeated wrapper or card template.

## Typography and layout

DM Sans is the body and interface face. Bodoni Moda supplies the expressive display voice in weights 400, 500, and 600 with normal and italic styles. Both are loaded through `next/font/google` with `display: swap` and the Latin subset, producing self-hosted hashed webfont files in the static build.

The two-line name composition acts as viewport architecture rather than a conventional centered heading. Fluid `clamp()` scales, authored line breaks, tight display leading, readable body measure, and a restrained system-monospace stack create three clear typographic levels. Meaningful content remains HTML even when it overlaps the decorative 3D layer.

Desktop flagship chapters use bounded CSS-sticky stages to retain spatial continuity for approximately one viewport at a time. ScrollTrigger does not pin or replace native scrolling. Tablet and mobile remove the sticky stage, preserve document order, and use independently tuned type, crop, density, and spacing rather than simply stacking desktop columns.

## Three.js intelligent blueprint

One procedural assembly carries the product story. The Director's Cut expands it into a layered world rather than replacing it with separate scenes. Its depth planes are:

- a distant shader-driven signal field;
- a world-space perspective blueprint grid;
- foreground instanced depth fragments on medium and high tiers;
- a generated construction envelope around the primary rig;
- curved data filaments with instanced traveling carriers;
- three instanced structural families: capsule ribs, rectangular plates, and octahedral nodes;
- a faceted physical inner core with partial orbiting rings;
- an original contour membrane shader using procedural noise, Fresnel response, signal bands, and controlled vertex displacement.

The three fragment families use deterministic seeded layouts rather than frame-randomized positions. The hero begins as scattered raw energy and assembles into a double-helix-like personal system. FZAI becomes a tall architectural array with emphasized central columns; LiqaaGo reorganizes into horizontal operational lanes; Rooms opens into a paired human-scale shell; Liqaa forms a crown-and-spire proof state; practice becomes a quadrant map; media stretches into spatial bands; About becomes a calmer paired form; and contact resolves the same fragments into an AH-inspired line signature.

Every layout also owns an authored pose. Camera position and target, field of view, camera roll, rig translation, rotation and scale, exposure, fog density, key intensity, rim intensity, material roughness, metalness, clearcoat, and emissive response interpolate from one normalized state signal. This makes lighting and camera choreography part of the narrative rather than independent decoration.

The layouts are deterministic targets, so forward, reverse, and rapid scrolling interpolate one coherent object rather than mounting unrelated scenes. No downloaded stock model, texture, HDRI, environment map, shader pack, material library, or baked animation is used. Drei's `Environment` and `Lightformer` create code-authored studio reflections only on tiers that can afford them. Factual content and all required actions remain semantic HTML outside the canvas.

## Motion strategy

GSAP and ScrollTrigger provide a coordinated narrative rather than a generic reveal layer:

- the graphite field establishes quickly, the core assembles, the two name lines reveal through masks, and the proposition and actions become available without a long intro
- leaving the hero shifts name, copy, actions, and the intelligent core into the Selected Work threshold
- FZAI, LiqaaGo, and B2C use distinct project-index, title, and media masks tied to each state
- capabilities enter as a directional system map, ventures as alternating ledger wipes, and media as asymmetric spatial crops
- the editorial about spread and contact finale slow the visual tempo and resolve the blueprint
- fine-pointer magnetic response is limited to explicitly marked controls and remains non-essential

`MotionController` publishes discrete ecosystem states and continuous chapter progress, direction, and normalized scroll velocity. While a flagship chapter is active, its own ScrollTrigger becomes the authoritative scene signal so the DOM mask, camera, sculpture, material, and lighting all reverse from the same progress value. Outside a flagship chapter, the nearest semantic ecosystem region supplies a bounded local signal; adjacent regions that share one state are treated as a continuous track.

The controller registers ScrollTrigger on the client, scopes work with `gsap.context`, uses `gsap.matchMedia` for desktop, mobile, fine-pointer, and reduced-motion variants, refreshes after fonts, loaded assets, body resize, viewport resize, and orientation changes, and reverts its media contexts, listeners, and triggers on cleanup.

Animations are reversible, interruptible, and tied to native scroll. On case-study routes, restrained construction-axis wipes replace the homepage choreography. With `prefers-reduced-motion: reduce`, motion transforms are cleared, content is immediately visible, and the static blueprint fallback replaces WebGL.

## Interaction and route continuity

The contextual cursor is a progressive enhancement for fine pointers at 768px and above. It can communicate link, magnetic-control, and project-inspection modes, but it is removed for reduced motion, coarse pointers, touch-first layouts, and smaller viewports. Native cursors are explicitly preserved for forms, text fields, selects, editable content, and any element opting out. Project visuals receive normalized `--interaction-x` and `--interaction-y` values for restrained depth response without making evidence unreadable or dependent on hover.

The circular inspection control and the `I` keyboard shortcut publish one shared scene-debug signal. Inspection mode slows energetic movement and slightly enlarges the rig; the shortcut ignores text-entry contexts and the button exposes `aria-pressed`, a descriptive label, and `aria-keyshortcuts`.

Same-origin route links use the browser View Transitions API when it is available and reduced motion is not requested. The fixed ecosystem layer and header retain named transition roles while the main document changes behind a short construction-axis veil. External links, downloads, same-document anchors, modified clicks, file paths, and opt-out links keep native browser behavior. Unsupported browsers and reduced-motion users receive ordinary Next.js navigation.

## Accessibility choices

- A skip link targets the single `main#main-content` landmark.
- Each route has one logical `h1` and a visible heading hierarchy.
- Navigation uses links for destinations and a real button for the mobile disclosure menu.
- The mobile menu announces its state, manages keyboard focus, closes with Escape or click-away, and returns focus to its trigger.
- Status, confidentiality, limitations, and representative-data boundaries are written in visible text rather than encoded only by color, hover, motion, or 3D state.
- Images use meaningful alternative text; the decorative ecosystem layer is hidden from assistive technology and removed from the tab order.
- Contact fields retain persistent labels, native constraints, autocomplete hints, a honeypot, disabled submitting state, and an announced result region.
- Focus remains distinct from hover, forced-colors styles preserve operability, and no essential content is hidden behind pointer interaction.

## Performance and fallback strategy

Content routes are statically generated server components. Client JavaScript is limited to navigation state, contact enhancement, motion coordination, and the progressive 3D layer.

WebGL capability is checked before the dynamic scene loads. Reduced-motion, unsupported-WebGL, loading, and WebGL-context-loss states receive a composed static Living Blueprint poster that conveys the architectural metaphor without simulating product UI. The poster stays beneath the transparent canvas until the renderer has produced its first authored frame, then CSS performs the readiness crossfade. A context-loss event is terminal for that session and intentionally returns to the stable poster instead of attempting an unpredictable restoration loop.

Quality is structural, not just a DPR switch:

- **Low:** 28 ribs, 12 plates, 12 nodes, 18 filament pairs, four carriers, 28 field points, no foreground fragments, no code-authored environment, membrane detail 1, and a 1.0 desktop DPR ceiling.
- **Medium:** 48 ribs, 22 plates, 20 nodes, 34 filament pairs, eight carriers, 58 field points, four foreground fragments, code-authored environment lighting, membrane detail 2, and a 1.28 desktop DPR ceiling.
- **High:** 72 ribs, 34 plates, 30 nodes, 52 filament pairs, twelve carriers, 96 field points, eight foreground fragments, code-authored environment lighting, membrane detail 3, antialiasing, and a 1.5 desktop DPR ceiling.

Mobile then caps those selected values at 40 ribs, 18 plates, 18 nodes, 28 filament pairs, six carriers, 46 field points, and zero foreground fragments. It disables environment lighting and antialiasing, caps DPR at 1.1, widens the field of view, recenters lateral camera motion, and reduces pointer response. This is an intentional mobile composition rather than a desktop scene merely rendered smaller.

Initial tier selection considers reduced motion, available device memory, viewport area, shortest side, touch/coarse-pointer signals, and device pixel ratio. Runtime performance samples use a wide neutral band, an eight-second change cooldown, faster sustained downgrade, and slower sustained recovery; automatic recovery never exceeds the capability-selected ceiling. A development-only override can force a tier for inspection without affecting production.

An `IntersectionObserver` tracks narrative visibility, page visibility pauses hidden tabs, and React Three Fiber switches to a non-running frame loop while inactive. The canvas uses a high-performance preference, transparent clear color, ACES filmic tone mapping, sRGB output, and no external GPU payload.

Owned images have declared intrinsic dimensions and responsive `sizes` where applicable to reduce layout shift. Next image optimization remains disabled because GitHub Pages has no image server, so source media under `public/` must be optimized before commit. Fonts are bundled into the static export, and the only intentional runtime network write is a contact-form submission.

## Content and disclosure architecture

`data/portfolio.ts` separates maturity (`status`) from publication (`visibility`) and confidentiality. A project can therefore be in development while exposing only a narrow public preview, or be removed from generated routes and the sitemap without component rewrites.

The same typed records feed homepage chapters, case studies, metadata, route generation, and the sitemap. FZAI remains a flagship project rather than the site's brand. LiqaaGo and Rooms can reveal more later through the source of truth; their current visual states communicate category, maturity, and disclosure boundaries without suggesting undocumented mechanics.

## Design artifacts and asset provenance

The three direction frames in `docs/concepts/` are OpenAI-generated internal design artifacts used for art-direction comparison. They are not runtime assets, product evidence, or production UI. The application does not request them, and any synthetic interface detail in those frames is excluded from public claims.

The Director's Cut introduces no external 3D, shader, texture, HDRI, sound, or motion-template assets. The decision not to add ambient audio is deliberate: the current narrative is complete without a consent or mute-state burden, and no meaningful verified sound asset was needed. Typeface, icon, concept-frame, owned-media, fallback-poster, and Open Graph provenance are recorded in `THIRD_PARTY_ASSETS.md`.
