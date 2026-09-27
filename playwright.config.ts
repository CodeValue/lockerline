import { defineConfig } from "@playwright/test";

// PW_CHANNEL=msedge or PW_CHANNEL=chrome uses an installed browser instead of the bundled Chromium.
const channel = process.env.PW_CHANNEL;
const port = Number(process.env.PW_PORT ?? 4300);

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  reporter: "list",
  use: { baseURL: `http://127.0.0.1:${port}`, ...(channel ? { channel } : {}) },
  webServer: {
    command: `node tools/dev.ts --fresh --quiet --port=${port} --data=data/e2e`,
    url: `http://127.0.0.1:${port}/healthz`,
    reuseExistingServer: false,
  },
});
