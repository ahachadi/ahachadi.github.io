import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/seo/JsonLd";
import CaseStudyPage from "@/components/sections/CaseStudyPage";
import {
  getLocalizedProject,
  type LocalizedPageKey,
} from "@/data/localization";
import {
  caseStudyProjects,
  getProjectBySlug,
} from "@/data/portfolio";
import {
  SITE_ORIGIN,
  buildCaseStudyStructuredData,
  buildLocalizedMetadata,
} from "@/lib/seo";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

const flagshipPageKeys: Record<string, LocalizedPageKey> = {
  fzai: "workFzai",
  liqaoo: "workLiqaoo",
  "consumer-product": "workConsumerProduct",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({
    slug: project.caseStudySlug,
  }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case study not found",
      robots: { index: false, follow: false },
    };
  }

  const pageKey = flagshipPageKeys[slug];
  if (pageKey) {
    return buildLocalizedMetadata({
      locale: "en",
      page: pageKey,
    });
  }

  const canonical = `${SITE_ORIGIN}/work/${project.caseStudySlug}/`;
  const title = `${project.name} case study | Abdelaziz Hachadi`;

  return {
    title: { absolute: title },
    description: project.seoDescription,
    alternates: {
      canonical,
      languages: { en: canonical, "x-default": canonical },
    },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "Abdelaziz Hachadi",
      title,
      description: project.seoDescription,
      images: project.visuals[0]
        ? [
            {
              url: `${SITE_ORIGIN}${project.visuals[0].src}`,
              width: project.visuals[0].width,
              height: project.visuals[0].height,
              alt: project.visuals[0].alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: project.visuals[0] ? "summary_large_image" : "summary",
      title,
      description: project.seoDescription,
      images: project.visuals[0]
        ? [`${SITE_ORIGIN}${project.visuals[0].src}`]
        : undefined,
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const pageKey = flagshipPageKeys[slug];
  const localized = pageKey
    ? getLocalizedProject(project, "en")
    : undefined;
  const structuredData = pageKey
    ? buildCaseStudyStructuredData({
        locale: "en",
        page: pageKey,
        name: localized?.name ?? project.name,
        description: localized?.seoDescription ?? project.seoDescription,
      })
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        url: `${SITE_ORIGIN}/work/${project.caseStudySlug}/`,
        name: `${project.name} case study`,
        description: project.seoDescription,
        inLanguage: "en",
      };

  return (
    <>
      <JsonLd data={structuredData} />
      <CaseStudyPage project={project} locale="en" />
    </>
  );
}
