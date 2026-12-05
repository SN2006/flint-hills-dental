import { defineConfig } from "@playwright/test";

const origin = "http://127.0.0.1:4321";

export default defineConfig({
  testDir: "./tests",
  testIgnore: "**/mock/**",
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: origin,
    browserName: "chromium",
    launchOptions: { chromiumSandbox: true },
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4321",
    url: origin,
    reuseExistingServer: false,
  },
});
