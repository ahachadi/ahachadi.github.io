import type { Metadata } from "next";
import {
  getCanonicalUrl,
  getLanguageAlternates,
  localeConfig,
  localizedSeo,
  locales,
  type LocalizedPageKey,
  type Locale,
} from "@/data/localization";

export const SITE_ORIGIN = "https://ahachadi.github.io" as const;
export const PERSON_ID = `${SITE_ORIGIN}/#person` as const;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website` as const;

export const verifiedSameAs = [
  "https://github.com/ahachadi",
  "https://www.linkedin.com/in/ahachadi",
] as const;

export type SeoPageKey = LocalizedPageKey;

const professionalTitles: Record<Locale, string> = {
  en: "AI Engineer & Entrepreneur",
  ar: "مهندس ذكاء اصطناعي ورائد أعمال",
  fr: "Ingénieur en intelligence artificielle et entrepreneur",
};

const socialImagePaths: Record<Locale, string> = {
  en: "/og/en.png",
  ar: "/og/ar.png",
  fr: "/og/fr.png",
};

export function absoluteUrl(pathname = "/"): string {
  return new URL(pathname, `${SITE_ORIGIN}/`).toString();
}

export function getSeoEntry(
  locale: Locale,
  page: SeoPageKey,
) {
  return localizedSeo[locale][page];
}

export function getSocialImageUrl(locale: Locale): string {
  return absoluteUrl(socialImagePaths[locale]);
}

export function buildLocalizedMetadata({
  locale,
  page,
  title,
  description,
}: {
  locale: Locale;
  page: SeoPageKey;
  title?: string;
  description?: string;
}): Metadata {
  const defaults = getSeoEntry(locale, page);
  const resolvedTitle = title ?? defaults.title;
  const resolvedDescription = description ?? defaults.description;
  const resolvedOpenGraphTitle =
    title ?? defaults.openGraphTitle;
  const resolvedOpenGraphDescription =
    description ?? defaults.openGraphDescription;
  const canonical = getCanonicalUrl(locale, page);
  const languageAlternates = getLanguageAlternates(page);
  const socialImage = getSocialImageUrl(locale);

  return {
    title: { absolute: resolvedTitle },
    description: resolvedDescription,
    alternates: {
      canonical,
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "Abdelaziz Hachadi",
      title: resolvedOpenGraphTitle,
      description: resolvedOpenGraphDescription,
      locale: localeConfig[locale].openGraphLocale,
      alternateLocale: locales
        .filter((candidate) => candidate !== locale)
        .map(
          (candidate) =>
            localeConfig[candidate].openGraphLocale,
        ),
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: localizedSeo[locale].home.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOpenGraphTitle,
      description: resolvedOpenGraphDescription,
      images: [
        {
          url: socialImage,
          alt: localizedSeo[locale].home.openGraphImageAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildPersonEntity(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Abdelaziz Hachadi",
    alternateName: [
      "عبدالعزيز حشادي",
      "AHachadi",
      "ahachadi",
    ],
    jobTitle: "AI Engineer and Entrepreneur",
    description:
      "Abdelaziz Hachadi is an AI engineer and entrepreneur working across intelligent products, software engineering, and interactive digital experiences.",
    url: `${SITE_ORIGIN}/`,
    image: absoluteUrl("/images/portfolio/abdelaziz.jpg"),
    sameAs: [...verifiedSameAs],
  };
}

function buildWebsiteEntity(locale: Locale): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_ORIGIN}/`,
    name: "Abdelaziz Hachadi",
    alternateName: "عبدالعزيز حشادي",
    description: localizedSeo[locale].home.description,
    inLanguage: ["en", "ar", "fr"],
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

export function buildWebsiteStructuredData(
  locale: Locale,
): Record<string, unknown> {
  const canonical = getCanonicalUrl(locale, "home");
  const home = localizedSeo[locale].home;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      buildWebsiteEntity(locale),
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: home.title,
        description: home.description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

export function buildProfilePageStructuredData(
  locale: Locale,
): Record<string, unknown> {
  const canonical = getCanonicalUrl(locale, "about");
  const about = localizedSeo[locale].about;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      buildWebsiteEntity(locale),
      {
        "@type": "ProfilePage",
        "@id": `${canonical}#profile-page`,
        url: canonical,
        name: about.title,
        headline: professionalTitles[locale],
        description: about.description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/images/portfolio/abdelaziz.jpg"),
          width: 1200,
          height: 1200,
          caption:
            locale === "ar"
              ? "صورة عبدالعزيز حشادي"
              : "Portrait of Abdelaziz Hachadi",
        },
      },
    ],
  };
}

export function buildCaseStudyStructuredData({
  locale,
  page,
  name,
  description,
}: {
  locale: Locale;
  page: SeoPageKey;
  name: string;
  description: string;
}): Record<string, unknown> {
  const canonical = getCanonicalUrl(locale, page);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      buildWebsiteEntity(locale),
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name,
        description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "CreativeWork",
          name,
          description,
          creator: { "@id": PERSON_ID },
          inLanguage: locale,
        },
      },
    ],
  };
}

export function serializeJsonLd(
  value: Record<string, unknown>,
): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
