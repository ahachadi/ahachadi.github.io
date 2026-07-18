import { Noto_Sans_Arabic } from "next/font/google";

const arabicFont = Noto_Sans_Arabic({
  subsets: ["arabic"],
  display: "swap",
  preload: false,
  variable: "--font-arabic",
});

export const arabicFontClassName = arabicFont.variable;
