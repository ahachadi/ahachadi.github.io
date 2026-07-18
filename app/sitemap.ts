import type { MetadataRoute } from "next";
import {
  getCanonicalUrl,
  getLanguageAlternates,
  locales,
} from "@/data/localization";
import { caseStudyProjects } from "@/data/portfolio";
import {
  SITE_ORIGIN,
  type SeoPageKey,
} from "@/lib/seo";

export const dynamic = "force-static";

const localizedPages: readonly SeoPageKey[] = [
  "home",
  "about",
  "workFzai",
  "workLiqaoo",
  "workConsumerProduct",
];

const localizedProjectSlugs = new Set([
  "fzai",
  "liqaoo",
  "consumer-product",
]);

function pagePriority(page: SeoPageKey): number {
  if (page === "home") {
    return 1;
  }

  if (page === "about") {
    return 0.9;
  }

  return 0.8;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedPages.flatMap((page) =>
      locales.map((locale) => ({
        url: getCanonicalUrl(locale, page),
        changeFrequency: "monthly" as const,
        priority: pagePriority(page),
        alternates: {
          languages: getLanguageAlternates(page),
        },
      })),
    ),
    ...caseStudyProjects
      .filter(
        (project) =>
          !localizedProjectSlugs.has(project.caseStudySlug),
      )
      .map((project) => {
        const url = `${SITE_ORIGIN}/work/${project.caseStudySlug}/`;

        return {
          url,
          changeFrequency: "monthly" as const,
          priority: project.featured ? 0.8 : 0.6,
          alternates: {
            languages: {
              en: url,
              "x-default": url,
            },
          },
        };
      }),
  ];
}
