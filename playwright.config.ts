import { defineConfig } from "@playwright/test";

// Tests run against the production build: `npm run build && npm test`.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 20_000,
  use: { baseURL: "http://localhost:4300", viewport: { width: 1440, height: 900 } },
  webServer: { command: "npx next start -p 4300", url: "http://localhost:4300", reuseExistingServer: false },
});
