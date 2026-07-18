import { expect, test, type Page } from "@playwright/test";
import { caseStudyProjects } from "../data/portfolio";
import {
  adaptSceneQuality,
  createAdaptiveQualityState,
  selectInitialSceneQuality,
} from "../components/three/sceneQuality";

test.describe.configure({ timeout: 75_000 });

const sceneSelector = ".ecosystem-canvas";

type RuntimeIssues = {
  consoleErrors: string[];
  failedAssets: string[];
  pageErrors: string[];
};

function monitorRuntime(page: Page): RuntimeIssues {
  const issues: RuntimeIssues = {
    consoleErrors: [],
    failedAssets: [],
    pageErrors: [],
  };

  page.on("console", (message) => {
    if (message.type() === "error") issues.consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => issues.pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.failure()?.errorText === "net::ERR_ABORTED") return;
    issues.failedAssets.push(
      `${request.method()} ${request.url()} (${request.failure()?.errorText ?? "unknown"})`,
    );
  });
  page.on("response", (response) => {
    if (response.status() < 400) return;
    if (
      ["document", "font", "image", "script", "stylesheet"].includes(
        response.request().resourceType(),
      )
    ) {
      issues.failedAssets.push(`${response.status()} ${response.url()}`);
    }
  });

  return issues;
}

function expectNoRuntimeIssues(issues: RuntimeIssues) {
  expect(issues.pageErrors, "uncaught page errors").toEqual([]);
  expect(issues.consoleErrors, "browser console errors").toEqual([]);
  expect(issues.failedAssets, "failed documents or assets").toEqual([]);
}

async function expectPosterLoaded(page: Page) {
  const poster = page.locator("img.ecosystem-fallback__poster");
  await expect(poster).toBeVisible();
  await expect
    .poll(() =>
      poster.evaluate((image: HTMLImageElement) => ({
        complete: image.complete,
        source: new URL(image.currentSrc || image.src).pathname,
      })),
    )
    .toEqual({
      complete: true,
      source: "/images/portfolio/blueprint-fallback.jpg",
    });
  await expect
    .poll(() =>
      poster.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect
    .poll(() =>
      poster.evaluate((image: HTMLImageElement) => image.naturalHeight),
    )
    .toBeGreaterThan(0);
}

async function expectWebGLReady(page: Page) {
  const scene = page.locator(sceneSelector);
  await expect(scene).toHaveAttribute("data-ecosystem-renderer", "webgl", {
    timeout: 35_000,
  });
  await expect(scene).toHaveAttribute("data-scene-ready", "true");
  await expect(scene).toHaveAttribute(
    "data-scene-quality",
    /^(low|medium|high)$/,
  );
  await expect(scene.locator("canvas")).toHaveCount(1);
  return scene;
}

async function canvasMetrics(page: Page) {
  return page.locator(`${sceneSelector} canvas`).evaluate((element) => {
    const canvas = element as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    return {
      backingHeight: canvas.height,
      backingWidth: canvas.width,
      cssHeight: rect.height,
      cssWidth: rect.width,
      dprX: canvas.width / Math.max(rect.width, 1),
      dprY: canvas.height / Math.max(rect.height, 1),
    };
  });
}

test("desktop WebGL settles with observable quality and bounded DPR", async ({
  page,
}) => {
  const issues = monitorRuntime(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = await expectWebGLReady(page);

  await expect(scene).toHaveAttribute("data-page-visible", "true");
  await expect(scene).toHaveAttribute("data-render-active", "true");
  const metrics = await canvasMetrics(page);
  expect(metrics.cssWidth).toBeGreaterThan(500);
  expect(metrics.cssHeight).toBeGreaterThan(500);
  expect(metrics.backingWidth).toBeGreaterThan(0);
  expect(metrics.backingHeight).toBeGreaterThan(0);
  expect(metrics.dprX).toBeGreaterThanOrEqual(0.95);
  expect(metrics.dprY).toBeGreaterThanOrEqual(0.95);
  expect(metrics.dprX).toBeLessThanOrEqual(1.55);
  expect(metrics.dprY).toBeLessThanOrEqual(1.55);
  expectNoRuntimeIssues(issues);
});

test("a lost WebGL context resolves to the authored fallback", async ({
  page,
}) => {
  const issues = monitorRuntime(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = await expectWebGLReady(page);

  await scene.locator("canvas").evaluate((canvas) => {
    const event = new Event("webglcontextlost", { cancelable: true });
    canvas.dispatchEvent(event);
  });

  // Three.js may prevent the browser's default context-loss handling. The
  // product contract is the authored fallback state, independent of that
  // renderer-level implementation detail.
  await expect(scene).toHaveAttribute("data-ecosystem-renderer", "fallback");
  await expect(scene).toHaveAttribute("data-scene-ready", "false");
  await expect(scene.locator("canvas")).toHaveCount(0);
  await expectPosterLoaded(page);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "ABDELAZIZ HACHADI",
      exact: true,
    }),
  ).toBeVisible();
  expectNoRuntimeIssues(issues);
});

test("unsupported WebGL loads a real fallback poster and complete content", async ({
  page,
}) => {
  const issues = monitorRuntime(page);
  await page.addInitScript(() => {
    const originalGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(
      this: HTMLCanvasElement,
      contextId: string,
      ...args: unknown[]
    ) {
      if (contextId === "webgl" || contextId === "webgl2") return null;
      return Reflect.apply(originalGetContext, this, [contextId, ...args]);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const scene = page.locator(sceneSelector);
  await expect(scene).toHaveAttribute("data-ecosystem-renderer", "fallback");
  await expect(scene).toHaveAttribute("data-scene-ready", "false");
  await expect(scene.locator("canvas")).toHaveCount(0);
  await expectPosterLoaded(page);
  await expect(page.locator("[data-project-chapter]")).toHaveCount(3);
  await expect(page.locator("form.contact-form")).toHaveCount(1);
  expectNoRuntimeIssues(issues);
});

test("JavaScript-disabled static export retains identity, work, and contact", async ({
  baseURL,
  browser,
}) => {
  expect(baseURL).toBeTruthy();
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  await page.goto(new URL("/", baseURL).toString(), { waitUntil: "load" });

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "ABDELAZIZ HACHADI",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Primary navigation" }),
  ).toBeVisible();
  await expect(page.locator("[data-project-chapter]")).toHaveCount(3);
  await expect(
    page.getByRole("navigation", { name: "Flagship project index" }).getByRole("link"),
  ).toHaveCount(3);
  await expect(page.locator("form.contact-form")).toHaveCount(1);
  await expectPosterLoaded(page);

  const overflow = await page.evaluate(
    () =>
      Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
      - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(2);
  await context.close();
});

test("reduced-motion preference can replace and restore the WebGL scene", async ({
  page,
}) => {
  const issues = monitorRuntime(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = await expectWebGLReady(page);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(scene).toHaveAttribute("data-ecosystem-renderer", "fallback");
  await expect(scene).toHaveAttribute("data-scene-ready", "false");
  await expect(scene.locator("canvas")).toHaveCount(0);
  await expectPosterLoaded(page);

  for (const selector of [
    "[data-name-line]",
    "[data-project-chapter]",
    "[data-capability-node]",
    "[data-media-panel]",
    "[data-about-piece]",
    "[data-contact-piece]",
  ]) {
    await expect(page.locator(selector).first()).toBeVisible();
  }

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expectWebGLReady(page);
  expectNoRuntimeIssues(issues);
});

test("hidden tabs and offscreen narrative regions pause rendering reversibly", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = await expectWebGLReady(page);
  await expect(scene).toHaveAttribute("data-page-visible", "true");
  await expect(scene).toHaveAttribute("data-render-active", "true");

  // Headless Chromium deliberately keeps every page visible even when another
  // tab is brought to the front. Drive the platform visibility signal
  // directly so this still verifies the real visibilitychange subscription
  // and its reversible render-state response.
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => "hidden",
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(scene).toHaveAttribute("data-page-visible", "false");
  await expect(scene).toHaveAttribute("data-render-active", "false");

  await page.evaluate(() => {
    Reflect.deleteProperty(document, "visibilityState");
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(scene).toHaveAttribute("data-page-visible", "true");
  await expect(scene).toHaveAttribute("data-render-active", "true");

  // The homepage is intentionally one continuous ecosystem narrative, so
  // there is no authored scroll position where every observed chapter is
  // naturally outside the observer root. Move the narrative surfaces outside
  // the viewport while preserving layout to exercise the real
  // IntersectionObserver pause path.
  await page.evaluate(() => {
    const style = document.createElement("style");
    style.dataset.runtimeOffscreenNarrative = "true";
    style.textContent = `
      [data-ecosystem], [data-ecosystem-state] {
        transform: translate3d(0, -200000px, 0) !important;
      }
    `;
    document.head.append(style);
  });
  await expect(scene).toHaveAttribute("data-render-active", "false");

  await page.evaluate(() => {
    document
      .querySelector("style[data-runtime-offscreen-narrative]")
      ?.remove();
  });
  await page.locator("#home").evaluate((element) => {
    element.scrollIntoView({ block: "center" });
  });
  await expect(scene).toHaveAttribute("data-render-active", "true");
});

test("live desktop/mobile resizing keeps quality valid and canvas within DPR caps", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = await expectWebGLReady(page);
  await expect(scene).toHaveAttribute("data-scene-quality", /^(low|medium|high)$/);
  const qualityRank = { high: 2, low: 0, medium: 1 } as const;
  const desktopQuality = (await scene.getAttribute(
    "data-scene-quality",
  )) as keyof typeof qualityRank;

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(scene).toHaveAttribute("data-scene-quality", /^(low|medium)$/);
  await expect(scene).toHaveAttribute("data-scene-ready", "true");
  const mobileQuality = (await scene.getAttribute(
    "data-scene-quality",
  )) as keyof typeof qualityRank;
  expect(qualityRank[mobileQuality]).toBeLessThanOrEqual(
    qualityRank[desktopQuality],
  );
  let metrics = await canvasMetrics(page);
  expect(metrics.dprX).toBeLessThanOrEqual(1.2);
  expect(metrics.dprY).toBeLessThanOrEqual(1.2);
  let overflow = await page.evaluate(
    () =>
      Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
      - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(2);

  await page.setViewportSize({ width: 844, height: 390 });
  await page.evaluate(() => window.dispatchEvent(new Event("orientationchange")));
  await expect(scene).toHaveAttribute("data-scene-quality", /^(low|medium|high)$/);
  metrics = await canvasMetrics(page);
  expect(metrics.dprX).toBeLessThanOrEqual(1.55);
  expect(metrics.dprY).toBeLessThanOrEqual(1.55);

  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(scene).toHaveAttribute("data-scene-quality", /^(low|medium|high)$/);
  overflow = await page.evaluate(
    () =>
      Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
      - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(2);
});

test("rapid forward and reverse scrolling publishes every project state", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expectWebGLReady(page);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
  });

  const html = page.locator("html");
  const sequence = [
    { selector: "#home", state: "hero" },
    { selector: "#chapter-fzai", state: "fzai" },
    { selector: "#chapter-liqaoo", state: "liqaoo" },
    { selector: "#chapter-consumer-product", state: "consumer" },
    { selector: ".supporting-proof", state: "liqaa" },
    { selector: "#contact", state: "contact" },
  ] as const;

  const visit = async ({ selector, state }: (typeof sequence)[number]) => {
    const section = page.locator(selector);
    await expect
      .poll(
        async () => {
          await section.evaluate((element) => {
            // Centering uses the browser's current, post-ScrollTrigger
            // geometry. Retrying also absorbs late lazy-image layout updates
            // while deliberately jumping across the long document.
            element.scrollIntoView({ behavior: "auto", block: "center" });
          });
          await page.evaluate(
            () =>
              new Promise<void>((resolve) =>
                requestAnimationFrame(() =>
                  requestAnimationFrame(() => resolve()),
                ),
              ),
          );
          return html.getAttribute("data-ecosystem-state");
        },
        { timeout: 15_000 },
      )
      .toBe(state);
    const progress = Number.parseFloat(
      (await html.getAttribute("data-ecosystem-progress")) ?? "NaN",
    );
    expect(Number.isFinite(progress)).toBe(true);
    expect(progress).toBeGreaterThanOrEqual(0);
    expect(progress).toBeLessThanOrEqual(1);
  };

  for (const chapter of sequence) await visit(chapter);
  for (const chapter of [...sequence].reverse()) await visit(chapter);
});

test("flagship index anchors resolve to complete project chapters", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const projectIndex = page.getByRole("navigation", {
    name: "Flagship project index",
  });

  for (const projectId of ["fzai", "liqaoo", "consumer-product"] as const) {
    const project = caseStudyProjects.find(
      (candidate) => candidate.id === projectId,
    );
    if (!project) throw new Error(`Missing flagship project ${projectId}`);

    const indexLink = projectIndex.locator(
      `a[href="#chapter-${project.id}"]`,
    );
    await expect(indexLink).toHaveCount(1);
    await expect(indexLink).toContainText(project.name);
    await expect(indexLink).toContainText(project.status);
    await indexLink.click();
    await expect(page).toHaveURL(
      new RegExp(`#chapter-${project.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
    );

    const chapter = page.locator(`#chapter-${project.id}`);
    await expect(chapter).toBeInViewport({ ratio: 0.05 });
    for (const label of ["Challenge", "Contribution", "Audience"]) {
      await expect(chapter.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(
      chapter.getByRole("link", { name: "View case study", exact: true }),
    ).toHaveAttribute("href", `/work/${project.caseStudySlug}/`);
  }
});

for (const projectId of ["liqaoo", "consumer-product"] as const) {
  const project = caseStudyProjects.find((candidate) => candidate.id === projectId);
  if (!project) throw new Error(`Missing confidential project ${projectId}`);

  test(`${project.name} route preserves its public disclosure boundary`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/work/${project.caseStudySlug}/`, {
      waitUntil: "domcontentloaded",
    });

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: project.name,
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.getByText("Limited public preview", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Public scope", exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Coming soon", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 3,
        name: "Boundaries and limitations",
        exact: true,
      }),
    ).toBeVisible();
  });
}

test.describe("scene quality policy", () => {
  test("selects conservative mobile and reduced-motion tiers", () => {
    expect(
      selectInitialSceneQuality({
        coarsePointer: false,
        deviceMemory: 8,
        devicePixelRatio: 1,
        height: 1000,
        reducedMotion: false,
        touchPoints: 0,
        width: 1440,
      }),
    ).toBe("high");
    expect(
      selectInitialSceneQuality({
        coarsePointer: true,
        deviceMemory: 4,
        devicePixelRatio: 3,
        height: 844,
        reducedMotion: false,
        touchPoints: 5,
        width: 390,
      }),
    ).toBe("low");
    expect(
      selectInitialSceneQuality({
        coarsePointer: false,
        deviceMemory: 8,
        devicePixelRatio: 1,
        height: 1284,
        reducedMotion: false,
        touchPoints: 0,
        width: 1098,
      }),
    ).toBe("medium");
    expect(
      selectInitialSceneQuality({
        coarsePointer: false,
        deviceMemory: 8,
        devicePixelRatio: 2,
        height: 1000,
        reducedMotion: false,
        touchPoints: 0,
        width: 1440,
      }),
    ).toBe("medium");
    expect(
      selectInitialSceneQuality({
        coarsePointer: false,
        deviceMemory: 8,
        devicePixelRatio: 1,
        height: 1000,
        reducedMotion: true,
        touchPoints: 0,
        width: 1440,
      }),
    ).toBe("low");
  });

  test("adapts only after sustained samples and respects its ceiling", () => {
    let declining = createAdaptiveQualityState("high", 0);
    for (let index = 0; index < 3; index += 1) {
      declining = adaptSceneQuality(
        declining,
        0.2,
        9_000 + index,
        "high",
      );
    }
    expect(declining.quality).toBe("medium");

    let recovering = createAdaptiveQualityState("low", 0);
    for (let index = 0; index < 10; index += 1) {
      recovering = adaptSceneQuality(
        recovering,
        0.95,
        9_000 + index,
        "medium",
      );
    }
    expect(recovering.quality).toBe("medium");

    for (let index = 0; index < 12; index += 1) {
      recovering = adaptSceneQuality(
        recovering,
        0.99,
        18_000 + index,
        "medium",
      );
    }
    expect(recovering.quality).toBe("medium");
  });
});
