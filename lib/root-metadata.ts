import type { Metadata, Viewport } from "next";

import { SITE_ORIGIN } from "@/lib/seo";

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: "Abdelaziz Hachadi",
  authors: [{ name: "Abdelaziz Hachadi", url: `${SITE_ORIGIN}/about/` }],
  creator: "Abdelaziz Hachadi",
  publisher: "Abdelaziz Hachadi",
  category: "technology",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/Ah.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const rootViewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#05090e",
  width: "device-width",
  initialScale: 1,
};
