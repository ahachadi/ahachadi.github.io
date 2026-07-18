import { expect, test, type Page } from "@playwright/test";
import { caseStudyProjects, profile } from "../data/portfolio";

type RuntimeIssues = {
  consoleErrors: string[];
  consoleWarnings: string[];
  failedRequests: string[];
  failedResponses: string[];
  pageErrors: string[];
};

function monitorRuntime(page: Page): RuntimeIssues {
  const issues: RuntimeIssues = {
    consoleErrors: [],
    consoleWarnings: [],
    failedRequests: [],
    failedResponses: [],
    pageErrors: [],
  };

  page.on("console", (message) => {
    if (message.type() === "error") issues.consoleErrors.push(message.text());
    if (message.type() === "warning") {
      const text = message.text();
      const isHeadlessGpuDiagnostic =
        text.includes("GL Driver Message") &&
        text.includes("GPU stall due to ReadPixels");

      if (!isHeadlessGpuDiagnostic) issues.consoleWarnings.push(text);
    }
  });
  page.on("pageerror", (error) => issues.pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    // A reload can intentionally cancel speculative Next.js prefetches. Those
    // are not missing assets or user-visible network failures.
    if (request.failure()?.errorText === "net::ERR_ABORTED") return;

    issues.failedRequests.push(
      `${request.method()} ${request.url()} (${request.failure()?.errorText ?? "unknown error"})`,
    );
  });
  page.on("response", (response) => {
    if (response.status() < 400) return;

    const resourceType = response.request().resourceType();
    if (["document", "font", "image", "script", "stylesheet"].includes(resourceType)) {
      issues.failedResponses.push(`${response.status()} ${response.url()}`);
    }
  });

  return issues;
}

function expectNoRuntimeIssues(issues: RuntimeIssues) {
  expect(issues.pageErrors, "uncaught page errors").toEqual([]);
  expect(issues.consoleErrors, "browser console errors").toEqual([]);
  expect(issues.consoleWarnings, "browser console warnings").toEqual([]);
  expect(issues.failedRequests, "failed network requests").toEqual([]);
  expect(issues.failedResponses, "missing documents or assets").toEqual([]);
}

test.describe("static route smoke coverage", () => {
  test("home establishes Abdelaziz Hachadi as the primary identity", async ({
    page,
  }) => {
    const issues = monitorRuntime(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto("/", { waitUntil: "load" });

    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Primary navigation" }),
    ).toBeVisible();
    await expect(page.getByRole("main")).toHaveAttribute("id", "main-content");
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "ABDELAZIZ HACHADI",
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.locator("body")).toContainText(profile.name);
    await expect(page.locator("[data-blueprint-hero]")).toContainText(
      "I design and build intelligent products, AI systems, immersive interfaces, and software that turn ambitious ideas into working experiences.",
    );

    const profiles = page.getByLabel("Professional profiles");
    await expect(
      profiles.getByRole("link", { name: "GitHub", exact: true }),
    ).toHaveAttribute("href", "https://github.com/ahachadi");
    await expect(
      profiles.getByRole("link", { name: "LinkedIn", exact: true }),
    ).toHaveAttribute("href", "https://www.linkedin.com/in/ahachadi");
    await page.waitForTimeout(250);
    expectNoRuntimeIssues(issues);
  });

  test("primary navigation maps to the Living Blueprint sections", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const navigation = page.getByRole("navigation", {
      name: "Primary navigation",
    });

    await expect(
      navigation.getByRole("link", { name: "Projects", exact: true }),
    ).toHaveAttribute("href", "#work");
    await expect(
      navigation.getByRole("link", { name: "Expertise", exact: true }),
    ).toHaveAttribute("href", "#capabilities");
    await expect(
      navigation.getByRole("link", {
        name: "Ventures & media",
        exact: true,
      }),
    ).toHaveAttribute("href", "#ventures");
    await expect(
      navigation.getByRole("link", { name: "About", exact: true }),
    ).toHaveAttribute("href", "#about");
    await expect(
      page.getByRole("link", { name: "Start a conversation", exact: true }).first(),
    ).toHaveAttribute("href", "#contact");
  });

  test("flagship chapters preserve truthful names, statuses, and case-study links", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    for (const projectId of ["fzai", "liqaoo", "consumer-product"] as const) {
      const project = caseStudyProjects.find(
        (candidate) => candidate.id === projectId,
      );
      expect(project).toBeDefined();

      const ecosystemState =
        projectId === "consumer-product" ? "consumer" : projectId;
      const chapter = page.locator(
        `[data-project-chapter][data-ecosystem="${ecosystemState}"]`,
      );
      const publicName = project?.temporaryPublicName ?? project?.name;

      await expect(chapter).toBeVisible();
      await expect(
        chapter.getByRole("heading", {
          level: 3,
          name: publicName,
          exact: true,
        }),
      ).toBeVisible();
      await expect(chapter).toContainText(project?.status ?? "");
      await expect(
        chapter.getByRole("link", { name: "View case study", exact: true }),
      ).toHaveAttribute("href", `/work/${project?.caseStudySlug}/`);
    }
  });

  for (const project of caseStudyProjects) {
    test(`${project.name} has a directly navigable case-study route`, async ({
      page,
    }) => {
      const issues = monitorRuntime(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      const route = `/work/${project.caseStudySlug}/`;
      const response = await page.goto(route, {
        waitUntil: "load",
      });

      expect(response?.ok()).toBeTruthy();
      await expect(page.getByRole("main")).toHaveAttribute("id", "main-content");
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: project.name,
          exact: true,
        }),
      ).toBeVisible();
      await expect(page.getByText("Case study", { exact: true })).toBeVisible();

      await page.reload({ waitUntil: "load" });
      await expect(page.locator("main#main-content")).toBeVisible();
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: project.name,
          exact: true,
        }),
      ).toBeVisible();
      await page.waitForTimeout(250);
      expectNoRuntimeIssues(issues);
    });
  }
});

test("client navigation reaches and leaves a statically exported case study", async ({
  page,
}) => {
  // Client routing is the behavior under test. Reduced motion removes
  // scroll-scrubbed transforms from Playwright's actionability calculation.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page
    .locator('[data-ecosystem="fzai"]')
    .getByRole("link", { name: "View case study", exact: true })
    .click();
  await expect(page).toHaveURL(/\/work\/fzai\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "FZAI", exact: true }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Case study navigation" })
    .getByRole("link", { name: "Back to selected work" })
    .click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Three products. Three states of becoming.",
      exact: true,
    }),
  ).toBeVisible();
});

const responsiveViewports = [
  { width: 1440, height: 1000 },
  { width: 1024, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
];

for (const viewport of responsiveViewports) {
  test(`home has no horizontal overflow at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      return Math.max(root.scrollWidth, document.body.scrollWidth) - root.clientWidth;
    });
    expect(overflow, `horizontal overflow at ${viewport.width}px`).toBeLessThanOrEqual(2);
  });
}

test("reduced motion keeps the hero readable and uses the static ecosystem", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.locator('.ecosystem-canvas[data-ecosystem-renderer="fallback"]'),
  ).toHaveCount(1);
});

test("no-WebGL mode keeps the complete hero and blueprint fallback", async ({
  page,
}) => {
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

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "ABDELAZIZ HACHADI",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.locator('.ecosystem-canvas[data-ecosystem-renderer="fallback"]'),
  ).toHaveCount(1);
  const poster = page.locator("img.ecosystem-fallback__poster");
  await expect(poster).toBeVisible();
  await expect(poster).toHaveJSProperty("complete", true);
  await expect
    .poll(() =>
      poster.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
});

test("mobile menu supports keyboard navigation and Escape-to-close", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const openMenu = page.getByRole("button", { name: "Open menu" });
  // The fallback marker is client-rendered, so it is also a deterministic
  // hydration boundary before exercising the React-managed disclosure state.
  await expect(
    page.locator('.ecosystem-canvas[data-ecosystem-renderer="fallback"]'),
  ).toHaveCount(1);
  await openMenu.focus();
  await page.keyboard.press("Enter");

  const closeMenu = page.getByRole("button", { name: "Close menu" });
  await expect(closeMenu).toHaveAttribute("aria-expanded", "true");
  const workLink = page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Projects", exact: true });

  // Both accepted disclosure-menu patterns are supported: focus may move to
  // the first item, or remain on the trigger so Tab enters the menu.
  if (!(await workLink.evaluate((link) => link === document.activeElement))) {
    await expect(closeMenu).toBeFocused();
    await page.keyboard.press("Tab");
  }
  await expect(workLink).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(openMenu).toHaveAttribute("aria-expanded", "false");
  await expect(openMenu).toBeFocused();
});

test("contact form exposes native validation without an external submission", async ({
  page,
}) => {
  const externalPosts: string[] = [];

  page.on("request", (request) => {
    if (request.method() === "POST") externalPosts.push(request.url());
  });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact", { waitUntil: "domcontentloaded" });

  const form = page.locator("form.contact-form");
  await expect(form).toBeVisible();
  // Trigger native validation without Playwright waiting on a scroll-linked
  // transform to settle around the contact section.
  const validation = await form.evaluate((element: HTMLFormElement) => {
    element.requestSubmit();
    const name = element.elements.namedItem("name") as HTMLInputElement;

    return {
      focused: document.activeElement === name,
      valueMissing: name.validity.valueMissing,
    };
  });

  expect(validation).toEqual({ focused: true, valueMissing: true });
  expect(externalPosts).toEqual([]);
});
