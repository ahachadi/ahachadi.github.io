import { Bodoni_Moda, DM_Sans } from "next/font/google";

const bodyFont = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const displayFont = Bodoni_Moda({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const latinFontClassName = `${bodyFont.variable} ${displayFont.variable}`;
