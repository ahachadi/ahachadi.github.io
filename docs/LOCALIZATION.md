# Localization content guide

The portfolio’s English, Arabic, and French public copy is centralized in
`data/localization.ts`. Page components should consume this module rather than
embedding locale-specific strings.

## Supported locales

- `en` — English, left-to-right, default route namespace
- `ar` — Arabic, right-to-left, `/ar/`
- `fr` — French, left-to-right, `/fr/`

Use `getLocaleContent(locale)` for navigation, homepage, About, contact, footer,
case-study UI, and metadata copy. Use `getLocalizedProject(project, locale)` for
the localized FZAI, LiqaaGo, and Rooms facts. The function intentionally rejects
projects without a complete localized flagship record rather than silently
falling back to English.

## Route helpers

- `localeRoot(locale)` returns the locale homepage.
- `localizePath(path, locale)` adds or replaces the locale prefix.
- `localeFromPath(path)` resolves the active locale.
- `switchLocalePath(path, locale)` preserves an equivalent localized page and
  falls back to the target locale homepage when no equivalent is registered.
- `getCanonicalUrl(locale, page)` returns an absolute self-canonical URL.
- `getLanguageAlternates(page)` returns reciprocal `en`, `ar`, `fr`, and
  `x-default` URLs.

The registered page keys are `home`, `about`, `workFzai`, `workLiqaoo`, and
`workConsumerProduct`. Add a page to every locale before adding it to this
registry; hreflang must never point to a missing route.

## Editing copy safely

1. Preserve product names (`FZAI`, `LiqaaGo`, `Rooms`) and technology names.
2. Update all three locale entries when adding a required field. TypeScript will
   reject incomplete locale objects.
3. Keep Arabic idiomatic and genuinely RTL; do not insert English UI text except
   established product and technology names.
4. Keep French idiomatic and review accents, apostrophes, agreement, and line
   length rather than translating English word for word.
5. Keep product status and claims aligned with `data/portfolio.ts`. Do not add
   metrics, clients, outcomes, release dates, or functionality without verified
   source evidence.
6. When a project is not ready for localized publication, omit the route and its
   hreflang target instead of publishing thin placeholder content.

The production hostname is `https://ahachadi.github.io`. Change `SITE_URL` only
after ownership and DNS for a replacement domain have been confirmed.
