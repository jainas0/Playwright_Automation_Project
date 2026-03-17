import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined as any,
  reporter: [['html', { open: 'on-failure' }]],

  use: {
    //Trace Viewer: Detailed execution log for debugging failures
    // 'on-first-retry' is recommended to save resources on passing tests
    trace: 'on-first-retry',
    headless: false,
    navigationTimeout: 60000,
    launchOptions: {
      slowMo: 1000, 
    },
    // 3. Screenshots: Captured only when a test fails
      screenshot: 'only-on-failure',

    // 4. Video: Recorded and kept only for failed tests
      video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'automatetesting-platform',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: 'https://automatetesting-platform.com'
      },
      testMatch: '**/*.platform.spec.ts',
    },
/*    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
