import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import AboutPage from "@/components/sections/AboutPage";
import {
  buildLocalizedMetadata,
  buildProfilePageStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "ar",
  page: "about",
});

export default function ArabicAboutPage() {
  return (
    <>
      <JsonLd data={buildProfilePageStructuredData("ar")} />
      <AboutPage locale="ar" />
    </>
  );
}
