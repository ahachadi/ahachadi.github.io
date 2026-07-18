# Third-party asset register

No third-party stock imagery, 3D models, glTF/GLB files, textures, materials, HDRIs, environment maps, audio, video, device mockups, or motion templates were downloaded for this redesign.

The external creative resources used by the interface are two open-source typefaces and the open-source Lucide icon set. Their licenses permit commercial use subject to the notices described below.

## DM Sans

- **Asset:** DM Sans typeface
- **Source:** Google Fonts
- **Specimen:** <https://fonts.google.com/specimen/DM+Sans>
- **Source repository:** <https://github.com/google/fonts/tree/main/ofl/dmsans>
- **License:** SIL Open Font License 1.1 (commercial use permitted under the OFL terms)
- **License text:** <https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt>
- **Attribution/redistribution:** No visible in-product attribution is required; retain the copyright and OFL notice when redistributing the font software
- **Date verified:** 2026-07-17
- **Use:** Body copy, navigation, interface labels, controls, and compact technical text
- **Delivery:** Requested with the Latin subset through `next/font/google`; Next.js creates hashed self-hosted webfont files in the static build
- **Modification:** Build-time subsetting and webfont packaging only; no glyph or design modification

## Bodoni Moda

- **Asset:** Bodoni Moda typeface, normal and italic
- **Source:** Google Fonts
- **Specimen:** <https://fonts.google.com/specimen/Bodoni+Moda>
- **Source repository:** <https://github.com/google/fonts/tree/main/ofl/bodonimoda>
- **License:** SIL Open Font License 1.1 (commercial use permitted under the OFL terms)
- **License text:** <https://github.com/google/fonts/blob/main/ofl/bodonimoda/OFL.txt>
- **Attribution/redistribution:** No visible in-product attribution is required; retain the copyright and OFL notice when redistributing the font software
- **Date verified:** 2026-07-17
- **Use:** Monumental personal-name composition, editorial display headings, and restrained italic display accents
- **Delivery:** Requested at weights 400, 500, and 600 in normal and italic styles with the Latin subset through `next/font/google`; Next.js creates hashed self-hosted webfont files in the static build
- **Modification:** Build-time subsetting and webfont packaging only; no glyph or design modification

## Lucide React

- **Asset:** Lucide icon set, consumed through the `lucide-react` package
- **Project site:** <https://lucide.dev>
- **Source repository:** <https://github.com/lucide-icons/lucide>
- **Package:** <https://www.npmjs.com/package/lucide-react>
- **Primary license:** ISC License (commercial use, modification, and distribution permitted with the copyright and permission notice retained)
- **License text:** <https://github.com/lucide-icons/lucide/blob/main/LICENSE>
- **Derived work notice:** The Lucide distribution identifies some icons as Feather-derived and includes the Feather MIT notice in the same license file; both licenses permit commercial use with their notices retained
- **Date verified:** 2026-07-16
- **Use:** Small functional and directional interface symbols such as arrows, status, scan, lock, play, and loading indicators
- **Delivery:** Tree-shaken React components bundled with the application; no external icon request at runtime
- **Modification:** Styling through inherited color and CSS sizing only; no source icon files were manually altered

## Procedural Three.js visuals

The Living Blueprint ecosystem is generated entirely in application code with Three.js, React Three Fiber, and Drei. The Director's Cut consists of three instanced geometry families, deterministic procedural layouts, generated curved filaments and construction frames, instanced data carriers, a generated perspective grid, a shader-driven distant signal field, optional foreground depth fragments, code-authored lighting, a faceted inner core, and an original contour membrane shader.

No external 3D or shader assets were introduced for either the original Living Blueprint pass or the Director's Cut: no downloaded GLB/glTF model, texture, HDRI, environment map, shader pack, material library, baked animation, or stock mesh is included. Drei `Lightformer` elements are declarative code and do not load an HDRI or texture. The procedural scene source lives under `components/three/`.

No music, ambient soundscape, interaction sound, licensed audio sample, or video asset was added. The Director's Cut is intentionally silent, so there is no autoplay, consent, mute preference, or audio license to document.

Three.js, React Three Fiber, Drei, GSAP, React, Next.js, and other npm packages are implementation dependencies rather than standalone creative assets. Their licenses remain governed by their installed package distributions and lockfile versions.

## User-provided and project-owned assets

The following media was recovered from the user’s workspace and is treated as user-provided or user-owned material rather than a third-party download:

- `public/images/portfolio/` — Abdelaziz Hachadi’s production portrait and portfolio/product marks. The runtime portrait is a 1200px, quality-optimized JPEG; its original source is preserved outside the static export at `docs/source-assets/abdelaziz-original.webp`.
- `public/images/liqaa/` — Liqaa Alqawafil captures and group marks
- `public/images/channels/` — Zizo Health, Zizo Saffah, and Zizo Tales channel artwork

The files under `public/icons/` are project-owned generated interface assets. They do not incorporate a downloaded stock image, model, texture, or mockup.

`public/images/portfolio/blueprint-fallback.jpg` is a project-owned browser capture of the procedural Three.js scene authored in this repository. It is used as the reduced-motion, loading, context-loss, and no-WebGL poster. It contains no downloaded model, texture, HDRI, or stock artwork.

The QA stills and opt-in Playwright motion recordings under `docs/qa/directors-cut/` are repository-authored review artifacts. They capture the local production interface and procedural scene; they are not runtime assets and contain no additional third-party creative material.

## Internal concept frames

The following high-fidelity direction frames were generated with OpenAI image generation on 2026-07-17 as part of the redesign concept process:

- `docs/concepts/living-blueprint.png`
- `docs/concepts/operating-manual.png`
- `docs/concepts/human-signal.png`

They were generated from text prompts and the portfolio's verified positioning, without downloaded source artwork, stock media, product screenshots, 3D models, textures, or mockups. They are internal design artifacts used to compare art directions; they are not project evidence, production UI, or runtime assets, and the deployed application does not request them. Any synthetic interface detail visible in a frame is excluded from public product claims.

### Open Graph social card

- **Asset:** `public/og.png`
- **Origin:** Project-owned 1185 × 622 browser capture of the final Living Blueprint hero
- **Creation date:** 2026-07-17
- **Source material:** Production HTML/CSS typography and the repository-authored procedural Three.js scene
- **Use:** Open Graph and Twitter metadata
- **Third-party artwork:** None; no downloaded model, texture, stock image, or mockup is present

When adding any external creative asset later, record its creator, source URL, direct license URL, commercial-use terms, access date, modifications, and final repository location here before committing it.
