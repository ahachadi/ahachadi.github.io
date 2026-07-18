import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import HomePage from "@/components/sections/HomePage";
import {
  buildLocalizedMetadata,
  buildWebsiteStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "ar",
  page: "home",
});

export default function ArabicHomePage() {
  return (
    <>
      <JsonLd data={buildWebsiteStructuredData("ar")} />
      <HomePage locale="ar" />
    </>
  );
}
