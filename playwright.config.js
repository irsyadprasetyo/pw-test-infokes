// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright Configuration
 * Docs: https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  // Directory tempat test spec berada
  testDir: './tests',

  // Timeout untuk setiap test (30 detik)
  timeout: 30_000,

  // Timeout untuk setiap expect/assertion (5 detik)
  expect: {
    timeout: 5_000,
  },

  // Jalankan test secara sekuensial (1 test sekaligus)
  fullyParallel: false,

  // Gagalkan build jika ada test.only yang tertinggal di CI
  forbidOnly: !!process.env.CI,

  // Retry test yang gagal sebanyak 1x di CI
  retries: process.env.CI ? 1 : 0,

  // 1 worker — test berjalan satu per satu (no concurrent)
  workers: 1,

  // Reporter output
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  // Shared settings untuk semua tests
  use: {
    // Base URL agar bisa menggunakan path relatif
    baseURL: 'https://practicetestautomation.com',

    // Ambil trace saat test gagal (berguna untuk debugging)
    trace: 'on-first-retry',

    // Screenshot saat test gagal
    screenshot: 'only-on-failure',

    // Video saat test gagal
    video: 'on-first-retry',

    // Headless mode (set false untuk melihat browser)
    headless: true,
  },

  // Konfigurasi browser yang digunakan
  // Hanya Chromium (Google Chrome) — install dengan: npx playwright install chromium
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
