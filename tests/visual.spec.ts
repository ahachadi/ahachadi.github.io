import { expect, test, type Page } from "@playwright/test";
import path from "node:path";
import {
  localeConfig,
  localizedRoutes,
  type Locale,
} from "../data/localization";

const captureSizes = [
  { width: 1440, height: 1000 },
  { width: 1024, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
] as const;

async function settlePage(
  page: Page,
) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = Math.max(560, Math.floor(window.innerHeight * 0.8));

    for (let position = 0; position < document.body.scrollHeight; position += step) {
      window.scrollTo(0, position);
      await new Promise<void>((resolve) =>
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => resolve()),
        ),
      );
    }

    await Promise.all(
      [...document.images].map((image) => {
        if (image.complete && image.naturalWidth > 0) return Promise.resolve();
        return new Promise<void>((resolve) => {
          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        });
      }),
    );

    window.scrollTo(0, 0);
  });
}

async function expectVisualHealth(
  page: Page,
  locale: Locale,
) {
  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.locator("html")).toHaveAttribute(
    "dir",
    localeConfig[locale].direction,
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const audit = await page.evaluate(() => ({
    failedImages: [...document.images].filter(
      (image) => !image.complete || image.naturalWidth === 0,
    ).length,
    overflow:
      Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
      document.documentElement.clientWidth,
  }));

  expect(audit.failedImages).toBe(0);
  expect(audit.overflow).toBeLessThanOrEqual(2);
}

for (const viewport of captureSizes) {
  test(`capture settled English full page at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(localizedRoutes.en.home, { waitUntil: "networkidle" });
    await settlePage(page);
    await expectVisualHealth(page, "en");
    await page.screenshot({
      animations: "disabled",
      fullPage: true,
      path: path.resolve(
        `docs/qa/automated/home-${viewport.width}x${viewport.height}.png`,
      ),
    });
  });
}

for (const locale of ["ar", "fr"] as const) {
  const sizes =
    locale === "fr"
      ? captureSizes
      : [
          { width: 1440, height: 1000 },
          { width: 390, height: 844 },
        ];

  for (const viewport of sizes) {
    test(`capture settled ${locale} full page at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(localizedRoutes[locale].home, {
        waitUntil: "networkidle",
      });
      await settlePage(page);
      await expectVisualHealth(page, locale);
      await page.screenshot({
        animations: "disabled",
        fullPage: true,
        path: path.resolve(
          `docs/qa/automated/${locale}-home-${viewport.width}x${viewport.height}.png`,
        ),
      });
    });
  }
}
