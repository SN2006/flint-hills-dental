import { defineConfig } from "@playwright/test";

const origin = "http://127.0.0.1:4322";

export default defineConfig({
  testDir: "./tests/mock",
  outputDir: "test-results/mock",
  reporter: "list",
  use: {
    baseURL: origin,
    browserName: "chromium",
    launchOptions: { chromiumSandbox: true },
    trace: "off",
    screenshot: "off",
    video: "off",
  },
  webServer: {
    command: "node scripts/start-appointment-mock.mjs",
    env: {
      PORT: "4322",
      APPOINTMENT_MOCK_RECIPIENT: "synthetic-recipient@example.test",
    },
    url: origin,
    reuseExistingServer: false,
  },
});
