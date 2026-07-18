import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.DIRECTORS_CUT_BASE_URL ?? "http://127.0.0.1:4174";
const round = process.env.DIRECTORS_CUT_ROUND ?? "round-3";
const outputDir = path.resolve("docs/qa/directors-cut", round);

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--enable-webgl", "--ignore-gpu-blocklist", "--use-angle=swiftshader"],
});

const report = {
  baseUrl,
  consoleErrors: [],
  files: [],
  round,
  states: [],
};

function attachConsoleAudit(page, label) {
  page.on("console", (message) => {
    if (message.type() === "error") {
      report.consoleErrors.push({ label, text: message.text() });
    }
  });
  page.on("pageerror", (error) => {
    report.consoleErrors.push({ label, text: error.message });
  });
}

async function settle(page, expectedState) {
  await page.waitForTimeout(900);
  await page.evaluate(() => document.fonts.ready);
  await page
    .waitForFunction(() => {
      const renderer = document
        .querySelector("[data-ecosystem-renderer]")
        ?.getAttribute("data-ecosystem-renderer");
      return renderer === "webgl" || renderer === "fallback";
    }, undefined, { timeout: 20_000 })
    .catch(() => undefined);
  if (expectedState) {
    await page.waitForFunction(
      (state) => document.documentElement.dataset.ecosystemState === state,
      expectedState,
      { timeout: 8_000 },
    ).catch(() => undefined);
  }
  await page.waitForTimeout(1_250);
}

async function save(page, file, options = {}) {
  const destination = path.join(outputDir, file);
  await page.screenshot({
    animations: "allow",
    caret: "hide",
    fullPage: false,
    path: destination,
    quality: 91,
    type: "jpeg",
    ...options,
  });
  report.files.push(file);
  report.states.push({
    file,
    ...(await page.evaluate(() => ({
      height: innerHeight,
      progress: document.documentElement.dataset.ecosystemProgress ?? null,
      quality:
        document
          .querySelector("[data-scene-quality]")
          ?.getAttribute("data-scene-quality") ?? null,
      renderer:
        document.querySelector("[data-ecosystem-renderer]")?.getAttribute("data-ecosystem-renderer") ?? null,
      state: document.documentElement.dataset.ecosystemState ?? null,
      width: innerWidth,
      y: Math.round(scrollY),
    }))),
  });
}

async function openHome(page, viewport, suffix = "") {
  await page.setViewportSize(viewport);
  await page.goto(`${baseUrl}/${suffix}`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => {
    history.scrollRestoration = "manual";
  });
  await page.addStyleTag({
    content: "html{scroll-behavior:auto!important} body{scroll-behavior:auto!important}",
  });
  await page.evaluate(() => scrollTo(0, 0));
  await settle(page, "hero");
}

async function scrollToChapter(page, selector, expectedState, ratio = 0.42) {
  for (let pass = 0; pass < 3; pass += 1) {
    if (pass === 0) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(220);
    }
    const target = await page.evaluate(
      ({ chapterRatio, chapterSelector }) => {
        const element = document.querySelector(chapterSelector);
        if (!element) throw new Error(`Missing QA selector: ${chapterSelector}`);
        const rect = element.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        const travel = Math.max(0, rect.height - window.innerHeight);
        return absoluteTop + travel * chapterRatio;
      },
      { chapterRatio: ratio, chapterSelector: selector },
    );
    await page.evaluate((y) => scrollTo(0, y), target);
    await page.waitForTimeout(620);
  }
  await settle(page, expectedState);
}

const context = await browser.newContext({
  colorScheme: "dark",
  deviceScaleFactor: 1,
  reducedMotion: "no-preference",
});
const page = await context.newPage();
attachConsoleAudit(page, "standard");

await openHome(page, { width: 1440, height: 900 }, `?qa=${round}-1440`);
await scrollToChapter(page, "#chapter-fzai", "fzai", 0.2);
await page.evaluate(() => scrollTo(0, 0));
await settle(page, "hero");
await save(page, "01-hero-1440.jpg");

await scrollToChapter(page, "#chapter-fzai", "fzai", 0.48);
await save(page, "02-fzai-1440.jpg");

await scrollToChapter(page, "#chapter-liqaoo", "liqaoo", 0.48);
await save(page, "03-liqaago-1440.jpg");

await scrollToChapter(page, "#chapter-consumer-product", "consumer", 0.48);
await save(page, "04-rooms-1440.jpg");

await scrollToChapter(page, "#contact", "contact", 0.18);
await save(page, "05-contact-1440.jpg");

await page.goto(`${baseUrl}/work/fzai/`, { waitUntil: "domcontentloaded" });
await page.locator(".case-study-evidence-map").waitFor({ state: "visible" });
await page.evaluate(() => {
  history.scrollRestoration = "manual";
});
await scrollToChapter(page, ".case-study-evidence-map", "fzai", 0);
await save(page, "06-fzai-evidence-map-1440.jpg");

await page.close();

const tabletPage = await context.newPage();
attachConsoleAudit(tabletPage, "tablet");
await openHome(tabletPage, { width: 1024, height: 900 }, `?qa=${round}-1024`);
await save(tabletPage, "07-hero-1024.jpg");
await tabletPage.close();

const narrowTabletPage = await context.newPage();
attachConsoleAudit(narrowTabletPage, "narrow-tablet");
await openHome(narrowTabletPage, { width: 768, height: 1024 }, `?qa=${round}-768`);
await save(narrowTabletPage, "08-hero-768.jpg");
await narrowTabletPage.close();

const mobilePage = await context.newPage();
attachConsoleAudit(mobilePage, "mobile-390");
await openHome(mobilePage, { width: 390, height: 844 }, `?qa=${round}-390`);
await save(mobilePage, "09-mobile-hero-390.jpg");

await scrollToChapter(mobilePage, "#chapter-fzai", "fzai", 0.05);
await save(mobilePage, "10-mobile-fzai-390.jpg");

await scrollToChapter(mobilePage, "#chapter-liqaoo", "liqaoo", 0.05);
await save(mobilePage, "11-mobile-liqaago-390.jpg");

await scrollToChapter(mobilePage, "#chapter-consumer-product", "consumer", 0.05);
await save(mobilePage, "12-mobile-rooms-390.jpg");

await scrollToChapter(mobilePage, "#contact", "contact", 0.12);
await save(mobilePage, "13-mobile-contact-390.jpg");
await mobilePage.close();

const compactPage = await context.newPage();
attachConsoleAudit(compactPage, "mobile-360");
await openHome(compactPage, { width: 360, height: 800 }, `?qa=${round}-360`);
await save(compactPage, "14-mobile-hero-360.jpg");
await compactPage.close();

await context.close();

const reducedContext = await browser.newContext({
  colorScheme: "dark",
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
  viewport: { width: 390, height: 844 },
});
const reducedPage = await reducedContext.newPage();
attachConsoleAudit(reducedPage, "reduced-motion");
await reducedPage.goto(`${baseUrl}/?qa=${round}-reduced-motion`, { waitUntil: "domcontentloaded" });
await settle(reducedPage, "hero");
await save(reducedPage, "15-reduced-motion-390.jpg");
await reducedContext.close();

const fallbackContext = await browser.newContext({
  colorScheme: "dark",
  deviceScaleFactor: 1,
  reducedMotion: "no-preference",
  viewport: { width: 390, height: 844 },
});
await fallbackContext.addInitScript(() => {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
    if (typeof type === "string" && type.toLowerCase().startsWith("webgl")) return null;
    return original.call(this, type, ...args);
  };
});
const fallbackPage = await fallbackContext.newPage();
attachConsoleAudit(fallbackPage, "no-webgl");
await fallbackPage.goto(`${baseUrl}/?qa=${round}-no-webgl`, { waitUntil: "domcontentloaded" });
await settle(fallbackPage, "hero");
await save(fallbackPage, "16-no-webgl-fallback-390.jpg");
await fallbackContext.close();

await browser.close();

await writeFile(
  path.join(outputDir, "capture-report.json"),
  `${JSON.stringify(report, null, 2)}\n`,
  "utf8",
);

if (report.consoleErrors.length > 0) {
  process.stderr.write(`${JSON.stringify(report.consoleErrors, null, 2)}\n`);
  process.exitCode = 1;
}
