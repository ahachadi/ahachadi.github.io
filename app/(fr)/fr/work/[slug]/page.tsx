import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/seo/JsonLd";
import CaseStudyPage from "@/components/sections/CaseStudyPage";
import {
  getLocalizedProject,
  type LocalizedPageKey,
} from "@/data/localization";
import { getProjectBySlug } from "@/data/portfolio";
import {
  buildCaseStudyStructuredData,
  buildLocalizedMetadata,
} from "@/lib/seo";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

const flagshipPageKeys = {
  fzai: "workFzai",
  liqaoo: "workLiqaoo",
  "consumer-product": "workConsumerProduct",
} as const satisfies Record<string, LocalizedPageKey>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(flagshipPageKeys).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = flagshipPageKeys[slug as keyof typeof flagshipPageKeys];

  if (!page) {
    return {
      title: "Étude de cas introuvable",
      robots: { index: false, follow: false },
    };
  }

  return buildLocalizedMetadata({ locale: "fr", page });
}

export default async function FrenchWorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const page = flagshipPageKeys[slug as keyof typeof flagshipPageKeys];
  const project = getProjectBySlug(slug);
  const localized = project
    ? getLocalizedProject(project, "fr")
    : undefined;

  if (!page || !project || !localized) notFound();

  return (
    <>
      <JsonLd
        data={buildCaseStudyStructuredData({
          locale: "fr",
          page,
          name: localized.name,
          description: localized.seoDescription,
        })}
      />
      <CaseStudyPage project={project} locale="fr" />
    </>
  );
}
