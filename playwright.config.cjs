const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.cjs",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:8100",
    browserName: "chromium",
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce"
  },
  webServer: {
    command: "python3 -m http.server 8100 --bind 127.0.0.1",
    url: "http://127.0.0.1:8100",
    reuseExistingServer: !process.env.CI,
    timeout: 30000
  }
});
