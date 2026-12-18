import { defineConfig } from '@playwright/test';

const port = 4397;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: 'tests',
  // Avoid Firefox timeouts under concurrent browser startup on Windows.
  workers: process.platform === 'win32' ? 3 : undefined,
  use: { baseURL },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        channel: process.platform === 'win32' ? 'msedge' : 'chromium',
      },
    },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
