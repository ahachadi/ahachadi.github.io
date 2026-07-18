# Production validation

Validation date: 2026-07-18

## Release command results

The trilingual GitHub Pages release passed the required local checks:

- `npm ci --prefer-offline --no-audit` — passed against the locked dependency graph.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; Next.js generated 21 static pages.
- `npm run check:export` — passed.
- `npm run check:localized` — passed for all 15 translated routes.
- `npm test` — passed with 71 tests passing and the two opt-in motion-recording tests skipped as designed.
- `npm run test:visual` — passed and regenerated 12 settled full-page captures.

The static build uses `output: "export"`, unoptimized static images, and
trailing-slash routes. The deployable artifact is `out/`.

## Static export verification

The export validator reported:

- 17 public sitemap routes;
- 20 exported HTML files crawled;
- 5.68 MiB total export size;
- 1.00 MiB raw / 369.7 KiB gzip initial referenced assets;
- 129.6 KiB exported CSS;
- one lazy WebGL chunk.

The validator checks canonical URLs, trailing-slash route links, local `href`
and `src` targets, fragment targets, duplicate IDs, required icons and crawl
files, the fallback poster, dotfile exclusion, raster limits, initial payload
budgets, total export budget, CSS budget, WebGL chunk budgets, and that the
WebGL renderer is not referenced from the initial document head.

The localized validator directly inspects the static HTML for:

- `lang` and `dir`;
- visible localized identity and professional title;
- unique page title and self-referencing canonical;
- reciprocal `en`, `ar`, `fr`, and `x-default` alternates;
- server-rendered JSON-LD using the stable Person entity;
- real language-switch links to each equivalent page;
- internal-route existence;
- absence of localhost, IP preview hosts, and local filesystem paths.

## Automated browser coverage

The 73-test Playwright catalog includes:

- direct access to all 15 English, Arabic, and French localized routes;
- localized document semantics, identity copy, metadata, canonicals, hreflang,
  Open Graph metadata, Twitter metadata, and JSON-LD;
- equivalent-page preservation when switching languages;
- keyboard and mobile access to the English, العربية, and Français links;
- genuine Arabic RTL document and computed layout behavior;
- homepage identity, landmarks, positioning, social links, and truthful
  flagship content;
- direct navigation and reloads for every public case-study route;
- desktop WebGL readiness, adaptive quality, and bounded DPR;
- terminal WebGL-context-loss fallback to the authored poster;
- unsupported WebGL and reduced-motion fallbacks with complete semantic copy;
- JavaScript-disabled identity, work, navigation, and contact content;
- hidden-tab and offscreen rendering pause with reversible return;
- live resizing, orientation change, responsive overflow, and valid quality
  tiers;
- rapid forward and reverse scrolling through hero, FZAI, LiqaaGo, Rooms,
  Liqaa, and contact states;
- mobile-menu focus and Escape behavior;
- native contact-form validation without external submission;
- failed resources, console errors, page errors, and missing static assets.

The two Director’s Cut video tests are intentionally skipped during normal
validation because they rewrite large binary evidence files. They remain
available through `npm run test:directors-cut-motion`.

## Visual review

The automated final set under `docs/qa/automated/` contains:

- English at 1440 × 1000, 1024 × 900, 768 × 1024, 390 × 844, and 360 × 800;
- Arabic at 1440 × 1000 and 390 × 844;
- French at 1440 × 1000, 1024 × 900, 768 × 1024, 390 × 844, and 360 × 800.

Each capture test waits for fonts and images, traverses the full document to
settle lazy assets, returns to the hero, verifies the locale direction, checks
for broken images, and rejects horizontal overflow.

An additional manual Chromium review covered:

- English desktop and mobile;
- Arabic desktop and mobile, including mirrored navigation and compositions;
- French at all five required widths;
- French and Arabic About pages;
- French and Arabic FZAI routes;
- the mobile language selector.

No layout-breaking overflow, missing content, or failed images were found.
Mobile language targets were increased to a 44-pixel minimum height, and the
French FZAI phrasing received a final idiomatic editorial pass.

## Metadata and route readiness

The final sitemap contains the five translated route groups:

- home;
- About;
- FZAI;
- LiqaaGo;
- Rooms.

It also contains the two verified English-only supporting case studies. The
English-only pages do not advertise nonexistent Arabic or French alternates.

The production canonical origin is `https://ahachadi.github.io`. The custom
domain is intentionally excluded because ownership and DNS were not confirmed.
See `docs/SEO.md` for the canonical contract and Search Console handoff.

## External-link audit

Working responses were confirmed for the verified GitHub profile, FZAI,
Liqaa, the public project repository/site links, and the three YouTube
channels.

Known automated-checker responses:

- LinkedIn returns anti-bot status `999`; the URL remains the verified profile
  URL in the central data file.
- A direct `GET` to the Formspree endpoint returns `405`, which is expected
  because the portfolio form uses `POST`.

Deployment is performed only from the repository workflow after the branch,
diff, and repository destination have been verified.
