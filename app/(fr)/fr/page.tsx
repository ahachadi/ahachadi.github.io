import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import HomePage from "@/components/sections/HomePage";
import {
  buildLocalizedMetadata,
  buildWebsiteStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "fr",
  page: "home",
});

export default function FrenchHomePage() {
  return (
    <>
      <JsonLd data={buildWebsiteStructuredData("fr")} />
      <HomePage locale="fr" />
    </>
  );
}
