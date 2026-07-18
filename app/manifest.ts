import type { MetadataRoute } from "next";
import { localizedSeo } from "@/data/localization";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abdelaziz Hachadi — AI Engineer & Entrepreneur",
    short_name: "Abdelaziz Hachadi",
    description: localizedSeo.en.home.description,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07090b",
    theme_color: "#07090b",
    icons: [
      {
        src: "/icons/Ah.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
