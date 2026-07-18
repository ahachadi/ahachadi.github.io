import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import AboutPage from "@/components/sections/AboutPage";
import {
  buildLocalizedMetadata,
  buildProfilePageStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "fr",
  page: "about",
});

export default function FrenchAboutPage() {
  return (
    <>
      <JsonLd data={buildProfilePageStructuredData("fr")} />
      <AboutPage locale="fr" />
    </>
  );
}
