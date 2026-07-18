import "@/app/globals.css";
import "@/app/blueprint.css";

import LocalizedRoot from "@/components/layout/LocalizedRoot";
import { latinFontClassName } from "@/lib/fonts";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function FrenchRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <LocalizedRoot fontClassName={latinFontClassName} locale="fr">
      {children}
    </LocalizedRoot>
  );
}
