import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import HomePage from "@/components/sections/HomePage";
import {
  buildLocalizedMetadata,
  buildWebsiteStructuredData,
} from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "en",
  page: "home",
});

export default function EnglishHomePage() {
  return (
    <>
      <JsonLd data={buildWebsiteStructuredData("en")} />
      <HomePage locale="en" />
    </>
  );
}
