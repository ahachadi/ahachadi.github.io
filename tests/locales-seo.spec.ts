import { expect, test, type Page } from "@playwright/test";
import {
  SITE_URL,
  localeConfig,
  locales,
  localizedRoutes,
  localizedSeo,
  type Locale,
  type LocalizedPageKey,
} from "../data/localization";

const pageKeys = [
  "home",
  "about",
  "workFzai",
  "workLiqaoo",
  "workConsumerProduct",
] as const satisfies readonly LocalizedPageKey[];

const mobileMenuLabels: Record<Locale, string> = {
  en: "Open menu",
  ar: "فتح القائمة",
  fr: "Ouvrir le menu",
};

type BrowserIssues = {
  consoleErrors: string[];
  hydrationWarnings: string[];
  pageErrors: string[];
};

function monitorBrowserIssues(page: Page): BrowserIssues {
  const issues: BrowserIssues = {
    consoleErrors: [],
    hydrationWarnings: [],
    pageErrors: [],
  };

  page.on("console", (message) => {
    const text = message.text();
    if (message.type() === "error") issues.consoleErrors.push(text);
    if (
      message.type() === "warning"
      && /hydration|hydrating|did not match|server rendered/i.test(text)
    ) {
      issues.hydrationWarnings.push(text);
    }
  });
  page.on("pageerror", (error) => issues.pageErrors.push(error.message));

  return issues;
}

function expectNoBrowserIssues(issues: BrowserIssues) {
  expect(issues.pageErrors, "uncaught page errors").toEqual([]);
  expect(issues.consoleErrors, "browser console errors").toEqual([]);
  expect(issues.hydrationWarnings, "React hydration warnings").toEqual([]);
}

function canonicalUrl(locale: Locale, pageKey: LocalizedPageKey) {
  return `${SITE_URL}${localizedRoutes[locale][pageKey]}`;
}

function languageLink(page: Page, locale: Locale) {
  return page.locator(
    `.language-switcher a[hreflang="${locale}"]`,
  );
}

async function tabTo(page: Page, target: ReturnType<Page["locator"]>) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    await page.keyboard.press("Tab");
    if (
      await target.evaluate(
        (element) => element === document.activeElement,
      )
    ) {
      return;
    }
  }
}

async function expectLocalizedMetadata(
  page: Page,
  locale: Locale,
  pageKey: LocalizedPageKey,
) {
  await expect(page).toHaveTitle(localizedSeo[locale][pageKey].title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    localizedSeo[locale][pageKey].description,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    canonicalUrl(locale, pageKey),
  );

  for (const alternateLocale of locales) {
    await expect(
      page.locator(
        `link[rel="alternate"][hreflang="${alternateLocale}"]`,
      ),
    ).toHaveAttribute(
      "href",
      canonicalUrl(alternateLocale, pageKey),
    );
  }
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", canonicalUrl("en", pageKey));

  const jsonLd = page.locator('script[type="application/ld+json"]');
  await expect(jsonLd.first()).toBeAttached();
  const structuredData = await jsonLd.allTextContents();
  for (const value of structuredData) {
    expect(() => JSON.parse(value)).not.toThrow();
  }
  expect(structuredData.join(" ")).toContain(canonicalUrl(locale, pageKey));
}

test.describe("trilingual static routes", () => {
  for (const locale of locales) {
    for (const pageKey of pageKeys) {
      const route = localizedRoutes[locale][pageKey];

      test(`${route} is directly accessible with localized document semantics`, async ({
        page,
      }) => {
        const issues = monitorBrowserIssues(page);
        await page.emulateMedia({ reducedMotion: "reduce" });
        const response = await page.goto(route, { waitUntil: "load" });

        expect(response?.ok()).toBeTruthy();
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("html")).toHaveAttribute(
          "dir",
          localeConfig[locale].direction,
        );
        await expect(page.getByRole("main")).toBeVisible();
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await expectLocalizedMetadata(page, locale, pageKey);
        await page.waitForTimeout(100);
        expectNoBrowserIssues(issues);
      });
    }
  }
});

test.describe("language switcher", () => {
  for (const locale of locales) {
    test(`${locale} exposes links to every equivalent homepage`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(localizedRoutes[locale].home);

      for (const targetLocale of locales) {
        const link = languageLink(page, targetLocale);
        await expect(link).toHaveCount(1);
        await expect(link).toHaveAttribute(
          "href",
          localizedRoutes[targetLocale].home,
        );
        await expect(link).toHaveAttribute("lang", targetLocale);
        await expect(link).toHaveAttribute(
          "dir",
          localeConfig[targetLocale].direction,
        );
        if (targetLocale === locale) {
          await expect(link).toHaveAttribute("aria-current", "page");
        }
      }
    });
  }

  for (const pageKey of pageKeys) {
    test(`${pageKey} locale changes preserve the equivalent page`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(localizedRoutes.ar[pageKey]);
      await languageLink(page, "fr").click();
      await expect(page).toHaveURL(
        new RegExp(`${localizedRoutes.fr[pageKey].replace(/\//g, "\\/")}$`),
      );
      await expect(page.locator("html")).toHaveAttribute("lang", "fr");

      await languageLink(page, "en").click();
      await expect(page).toHaveURL(
        new RegExp(`${localizedRoutes.en[pageKey].replace(/\//g, "\\/")}$`),
      );
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });
  }

  test("a language link can be reached and activated from the keyboard", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(localizedRoutes.fr.workFzai);
    const arabicLink = languageLink(page, "ar");

    await tabTo(page, arabicLink);
    await expect(arabicLink).toBeFocused();
    await Promise.all([
      page.waitForURL(/\/ar\/work\/fzai\/$/, { timeout: 20_000 }),
      page.keyboard.press("Enter"),
    ]);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });
});

test("Arabic layout is RTL in document attributes and computed styles", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(localizedRoutes.ar.about);

  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("body")).toHaveCSS("direction", "rtl");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth + 2),
  );
});

for (const locale of locales) {
  test(`${locale} mobile menu exposes the locale selector`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(localizedRoutes[locale].about);

    const openToggle = page.getByRole("button", {
      name: mobileMenuLabels[locale],
    });
    await openToggle.click();
    await expect(page.locator("button.menu-toggle")).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    const switcher = page.locator(".language-switcher");
    await expect(switcher).toBeVisible();
    await expect(switcher.locator("a")).toHaveCount(locales.length);
    await expect(languageLink(page, locale)).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
}
