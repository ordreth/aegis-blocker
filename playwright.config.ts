import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  timeout: 60_000,
  workers: 1, // one persistent browser profile at a time
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
});
