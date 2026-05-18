/**
 * BASE PAGE
 * =========
 * Abstract class yang menjadi fondasi semua Page Object.
 * Berisi method-method umum yang diwarisi oleh semua page.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright Page instance
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigasi ke URL tertentu
   * @param {string} path - Path relatif terhadap baseURL
   */
  async navigateTo(path) {
    await this.page.goto(path);
  }

  /**
   * Tunggu hingga halaman sepenuhnya termuat (network idle)
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Ambil judul halaman saat ini
   * @returns {Promise<string>}
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Ambil URL halaman saat ini
   * @returns {string}
   */
  getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
