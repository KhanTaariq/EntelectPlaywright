
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
dotenv.config();


/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  //Reporter
  reporter:
  [
    ['list'],
    ['html'],
    ['monocart-reporter', { outputFile: 'monocart-report/index.html' }]
  ],

  //Global settings
  use:
  {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  
  projects: 
  [
    {
      name: 'sauceDemo-chromium',
      use: 
      {
        ...devices['Desktop Chrome'],
        baseURL: process.env.SAUCE_DEMO_URL,
      },
      testMatch: /tests\/ui\/.*\.spec\.js/,
    },
    {
      name: 'restfulBooker-chromium',
      use: 
      {
        ...devices['Desktop Chrome'],
        baseURL: process.env.RESTFUL_BOOKER_URL,
      },
      testMatch: /tests\/api\/.*\.spec\.js/,
    },
    {
      name: 'databaseSql-chromium',
      use:
      {
        ...devices['Desktop Chrome'],
        
      },
      testMatch: /tests\/sql\/.*\.spec\.js/,
    },
    {
      name: 'sauceDemo-firefox',
      use: 
      {
        ...devices['Desktop Firefox'],
        baseURL: 'https://www.saucedemo.com/',
      },
      testMatch: /tests\/ui\/.*\.spec\.js/,
    },
    {
      name: 'restfulBooker-firefox',
      use: 
      {
        ...devices['Desktop Firefox'],
        baseURL: 'https://restful-booker.herokuapp.com/',
      },
      testMatch: /tests\/api\/.*\.spec\.js/,
    },
  ],
});

