# Trilingual SEO implementation

## Canonical host

The production origin is:

`https://ahachadi.github.io`

The custom domain `www.abdelazizhachadi.com` is not used because ownership and
DNS were not confirmed for this release. Canonicals, hreflang links, sitemap
URLs, robots, structured data, Open Graph metadata, and Twitter metadata must
all remain on the GitHub Pages origin until that verification is complete.

## Public identity

- English/French name: Abdelaziz Hachadi
- Arabic name: عبدالعزيز حشادي
- English title: AI Engineer & Entrepreneur
- Arabic title: مهندس ذكاء اصطناعي ورائد أعمال
- French title: Ingénieur en intelligence artificielle et entrepreneur
- Stable Person ID: `https://ahachadi.github.io/#person`
- Verified profiles only:
  - `https://github.com/ahachadi`
  - `https://www.linkedin.com/in/ahachadi`

`lib/seo.ts` is the SEO contract. It contains localized titles and
descriptions, canonical and social metadata construction, the single stable
Person entity, the WebSite entity, and localized ProfilePage builders.
`data/localization.ts` owns locale routes and language alternates.

## Indexed route matrix

| Content | English | Arabic | French |
| --- | --- | --- | --- |
| Home | `/` | `/ar/` | `/fr/` |
| About | `/about/` | `/ar/about/` | `/fr/about/` |
| FZAI | `/work/fzai/` | `/ar/work/fzai/` | `/fr/work/fzai/` |
| LiqaaGo | `/work/liqaoo/` | `/ar/work/liqaoo/` | `/fr/work/liqaoo/` |
| Rooms | `/work/consumer-product/` | `/ar/work/consumer-product/` | `/fr/work/consumer-product/` |

The two additional verified English case studies remain available at:

- `/work/liqaa/`
- `/work/boat-rockerz/`

They do not advertise Arabic or French alternates because equivalent localized
pages do not exist. Their `x-default` URL is the English page.

## Canonical and hreflang rules

Every translated page uses a self-referencing canonical. Its language
alternates are reciprocal and include:

- `en`
- `ar`
- `fr`
- `x-default` pointing to the English equivalent

English-only case studies expose only `en` and `x-default`; no nonexistent
translation is advertised. All URLs are absolute and retain the trailing slash
required by the static export.

Use the shared metadata helper in a route:

```ts
import { buildLocalizedMetadata } from "@/lib/seo";

export const metadata = buildLocalizedMetadata({
  locale: "fr",
  page: "about",
});
```

## Structured data

The homepage emits a graph containing:

- `Person`
- `WebSite`

Each About page emits:

- the same `Person` entity and `@id`
- the same `WebSite` entity and `@id`
- a locale-specific `ProfilePage`

The Person entity uses the verified portrait and only the verified GitHub and
LinkedIn profiles. It does not contain awards, clients, metrics, employers, or
product outcomes.

Use:

```ts
import {
  buildProfilePageStructuredData,
  buildWebsiteStructuredData,
  serializeJsonLd,
} from "@/lib/seo";
```

`serializeJsonLd` escapes `<` to keep JSON-LD safe inside an HTML script.
Localized structured-data descriptions must also remain visible in the
corresponding page copy.

## Social metadata

The localized Open Graph and Twitter images are:

- `/og/en.png`
- `/og/ar.png`
- `/og/fr.png`

Each image is 1200 × 630, uses the approved AH monogram, carries the localized
professional title, and references the confirmed GitHub Pages host. The SEO
helper always emits an absolute production URL for these images.

## Sitemap and robots

`app/sitemap.ts` generates 17 entries:

- five English/Arabic/French route groups (15 URLs)
- two English-only case studies

Localized entries include their alternate-language URL map. `public/robots.txt`
allows public crawling and points to:

`https://ahachadi.github.io/sitemap.xml`

Neither file should contain localhost, filesystem paths, private routes, or the
unverified custom domain.

## Editing localized SEO content

1. Edit route paths and locale availability in `data/localization.ts`.
2. Edit localized titles and descriptions in `localizedSeo` in `lib/seo.ts`.
3. Keep visible headings and biography copy consistent with the metadata.
4. Update all three social images if the identity or professional title changes.
5. Never add a hreflang target until the target route is complete and exported.
6. Never add a profile to `verifiedSameAs` without verifying that it is owned by
   Abdelaziz Hachadi and publicly accessible.

## Export verification

After a production build, inspect these files directly:

- `out/index.html`
- `out/ar/index.html`
- `out/fr/index.html`
- `out/about/index.html`
- `out/ar/about/index.html`
- `out/fr/about/index.html`

For each file confirm:

- `<html lang>` and `dir`
- localized `<title>` and meta description
- self-referencing canonical
- reciprocal `en`, `ar`, `fr`, and `x-default` alternates
- localized Open Graph and Twitter tags
- the localized visible name, professional title, navigation, and primary H1
- server-rendered JSON-LD

Also verify every URL in `out/sitemap.xml` resolves inside `out/`, and search
the export for:

- `localhost`
- `127.0.0.1`
- `/Users/`
- test screenshot paths
- `www.abdelazizhachadi.com`

## Google Search Console handoff

After the GitHub Pages deployment is public:

1. Add and verify the URL-prefix property
   `https://ahachadi.github.io/`.
2. Submit `https://ahachadi.github.io/sitemap.xml`.
3. Use URL Inspection and request indexing for:
   - `/`
   - `/ar/`
   - `/fr/`
   - `/about/`
   - `/ar/about/`
   - `/fr/about/`
   - every exported FZAI route
   - every exported LiqaaGo route
4. Inspect the rendered HTML and selected canonical for one page in each
   language.
5. Monitor Page Indexing, HTTPS, Core Web Vitals, and structured-data reports.
6. In Performance, filter queries by country and language where useful. Monitor
   the verified personal-name phrases, including:
   - Abdelaziz Hachadi
   - Abdelaziz Hachadi AI Engineer
   - عبدالعزيز حشادي
   - عبدالعزيز حشادي مهندس ذكاء اصطناعي
   - Abdelaziz Hachadi ingénieur IA
   - Abdelaziz Hachadi intelligence artificielle
   - Abdelaziz Hachadi entrepreneur
   - Abdelaziz Hachadi Three.js
7. Do not create a custom-domain Search Console property or change the canonical
   origin until domain ownership, DNS, GitHub Pages configuration, and HTTPS
   are all confirmed.
