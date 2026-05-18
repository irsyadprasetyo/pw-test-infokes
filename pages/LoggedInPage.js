const { BasePage } = require('./BasePage');

/**
 * LOGGED-IN PAGE OBJECT (Success Page)
 * =====================================
 * Merepresentasikan halaman yang muncul setelah login berhasil.
 * URL: https://practicetestautomation.com/logged-in-successfully/
 *
 * Halaman ini memiliki:
 * - Heading "Logged In Successfully"
 * - Teks konfirmasi
 * - Tombol "Log out"
 */
class LoggedInPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // ── LOCATORS ──────────────────────────────────────────────────

    /** Heading utama halaman success */
    this.pageHeading = page.locator('h1');

    /** Paragraf teks konfirmasi sukses */
    this.successMessage = page.locator('.post-content p').first();

    /** Tombol Log out */
    this.logoutButton = page.getByRole('link', { name: /log out/i });
  }

  // ── GETTERS ───────────────────────────────────────────────────────

  /**
   * Tunggu heading muncul lalu ambil teksnya.
   * Condition-based wait: menunggu elemen visible sebelum membaca.
   * @returns {Promise<string>}
   */
  async getHeadingText() {
    await this.pageHeading.waitFor({ state: 'visible' });
    return await this.pageHeading.innerText();
  }

  /**
   * Tunggu pesan sukses muncul lalu ambil teksnya
   * @returns {Promise<string>}
   */
  async getSuccessMessage() {
    await this.successMessage.waitFor({ state: 'visible' });
    return await this.successMessage.innerText();
  }

  /**
   * Cek apakah tombol Log Out terlihat di halaman
   * @returns {Promise<boolean>}
   */
  async isLogoutButtonVisible() {
    return await this.logoutButton.isVisible();
  }

  // ── ACTIONS ───────────────────────────────────────────────────────

  /**
   * Klik tombol Log Out
   */
  async clickLogout() {
    await this.logoutButton.click();
  }
}

module.exports = { LoggedInPage };
