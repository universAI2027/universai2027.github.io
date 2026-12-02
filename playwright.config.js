import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173/universAI2027/',
    // Use the installed Edge browser; no browser download is required on Windows.
    channel: process.platform === 'win32' ? 'msedge' : 'chromium',
    headless: true,
  },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort --base /universAI2027/',
    url: 'http://127.0.0.1:4173/universAI2027/',
    reuseExistingServer: false,
  },
});
