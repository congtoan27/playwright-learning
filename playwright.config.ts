import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const edge = existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe');

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 12_000 },
  workers: 1,
  retries: 0,
  forbidOnly: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    testIdAttribute: 'data-test',
    browserName: 'chromium',
    channel: edge ? 'msedge' : undefined,
    locale: 'en-US',
    viewport: { width: 1366, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
