import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import AboutPage from "@/components/sections/AboutPage";
import {
  buildLocalizedMetadata,
  buildProfilePageStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "en",
  page: "about",
});

export default function EnglishAboutPage() {
  return (
    <>
      <JsonLd data={buildProfilePageStructuredData("en")} />
      <AboutPage locale="en" />
    </>
  );
}
