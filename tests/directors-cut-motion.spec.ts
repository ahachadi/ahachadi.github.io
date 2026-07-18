import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const shouldRecord = process.env.DIRECTORS_CUT_RECORD === "1";
const outputDirectory = path.resolve("docs/qa/directors-cut");

async function saveRecording(page: Page, fileName: string) {
  const video = page.video();
  if (!video) throw new Error("Playwright video recording is not enabled.");

  await fs.mkdir(outputDirectory, { recursive: true });
  await page.close();
  await video.saveAs(path.join(outputDirectory, fileName));
}

test.describe("Director's Cut motion evidence", () => {
  test.skip(
    !shouldRecord,
    "Set DIRECTORS_CUT_RECORD=1 or run npm run test:directors-cut-motion.",
  );
  test.setTimeout(60_000);
  test.use({ viewport: { width: 1440, height: 900 } });

  test("records the desktop scroll narrative", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator(".ecosystem-canvas")).toHaveAttribute(
      "data-scene-ready",
      "true",
      { timeout: 20_000 },
    );
    await page.waitForTimeout(700);

    for (const selector of [
      "#work",
      "#chapter-fzai",
      "#chapter-liqaoo",
      "#chapter-consumer-product",
      "#contact",
    ]) {
      await page.locator(selector).evaluate((element) => {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      await page.waitForTimeout(850);
    }

    await saveRecording(page, "desktop-scroll-narrative.webm");
  });

  test("records a flagship route transition", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/", { waitUntil: "networkidle" });
    const chapter = page.locator("#chapter-fzai");
    await chapter.evaluate((element) => {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    await page.waitForTimeout(900);
    await chapter
      .getByRole("link", { name: "View case study", exact: true })
      .click();
    await expect(page).toHaveURL(/\/work\/fzai\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "FZAI", exact: true }),
    ).toBeVisible();
    await page.waitForTimeout(1_100);

    await saveRecording(page, "fzai-route-transition.webm");
  });
});
