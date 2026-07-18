export const locales = ["en", "ar", "fr"] as const;

export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  fr: "Français",
};

export const translatedCaseStudySlugs = [
  "fzai",
  "liqaoo",
  "consumer-product",
] as const;

export function localeRoot(locale: Locale): string {
  if (locale === "en") return "/";
  return `/${locale}/`;
}

export function localeFromPathname(pathname: string): Locale {
  if (pathname === "/ar" || pathname.startsWith("/ar/")) return "ar";
  if (pathname === "/fr" || pathname.startsWith("/fr/")) return "fr";
  return "en";
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped = normalized.replace(/^\/(?:ar|fr)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

function isTranslatedCaseStudy(pathname: string): boolean {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  if (!match) return true;
  return translatedCaseStudySlugs.includes(
    match[1] as (typeof translatedCaseStudySlugs)[number],
  );
}

export function localizedPath(pathname: string, locale: Locale): string {
  const basePath = stripLocalePrefix(pathname);

  if (locale !== "en" && !isTranslatedCaseStudy(basePath)) {
    return localeRoot(locale);
  }

  if (locale === "en") return basePath;
  if (basePath === "/") return localeRoot(locale);
  return `/${locale}${basePath}`;
}

export function localizedSectionHref(
  locale: Locale,
  sectionId: string,
  onLocaleHome: boolean,
): string {
  return onLocaleHome
    ? `#${sectionId}`
    : `${localeRoot(locale)}#${sectionId}`;
}

export function absoluteLocaleUrl(
  siteUrl: string,
  pathname: string,
  locale: Locale,
): string {
  return new URL(localizedPath(pathname, locale), `${siteUrl}/`).toString();
}
