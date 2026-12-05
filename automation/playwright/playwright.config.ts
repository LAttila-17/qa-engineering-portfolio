import { defineConfig, devices } from '@playwright/test';
import path from 'path';

// See https://playwright.dev/docs/test-configuration
export default defineConfig({
  testDir: './tests',

  // One worker: the API and end-to-end tests share the mock API's in-memory
  // data, and the end-to-end test resets it, so parallel runs break each other.
  fullyParallel: false,
  workers: 1,

  // Fail the CI run if a test.only was left in the code.
  forbidOnly: !!process.env.CI,

  // Retry on CI only, and record a trace on the first retry.
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',

  use: {
    // The UI tests run against the public demo shop.
    baseURL: 'https://www.saucedemo.com/',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], browserName: 'chromium' },
    },
  ],

  // Start the mock API for the API and end-to-end tests.
  webServer: {
    command: 'npm run start',
    cwd: path.resolve(__dirname, '../../mock-api'),
    url: 'http://localhost:3001/health',
    reuseExistingServer: false,
  },
});
