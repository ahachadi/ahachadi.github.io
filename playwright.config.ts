import { defineConfig, devices } from "@playwright/test";

// Exercise the same static export that GitHub Pages receives, on a port kept
// separate from the developer's Next.js server and manual preview server.
const port = 4174;
const externalBaseUrl = process.env.PLAYWRIGHT_BASE_URL;
const recordDirectorsCut = process.env.DIRECTORS_CUT_RECORD === "1";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  // One browser at a time keeps the WebGL smoke run deterministic and light.
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: externalBaseUrl ?? `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: recordDirectorsCut
      ? { mode: "on", size: { width: 1440, height: 900 } }
      : "off",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: externalBaseUrl
    ? undefined
    : {
        command: "npm run preview",
        url: `http://127.0.0.1:${port}`,
        reuseExistingServer: !process.env.CI,
        stdout: "ignore",
        stderr: "ignore",
        timeout: 30_000,
      },
});
