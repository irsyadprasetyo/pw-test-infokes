const { BasePage } = require('./BasePage');

/**
 * LOGIN PAGE OBJECT
 * =================
 * Merepresentasikan halaman login di:
 * https://practicetestautomation.com/practice-test-login/
 *
 * Tanggung jawab class ini:
 * - Mendefinisikan semua locator elemen di halaman login
 * - Menyediakan action methods (klik, isi form, dsb)
 * - TIDAK mengandung assertion — assertion ada di test file
 */
class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // ── LOCATORS ──────────────────────────────────────────────────
    // Semua selector dikumpulkan di constructor agar mudah di-maintain.
    // Jika UI berubah, cukup update di satu tempat.

    /** Input field username */
    this.usernameInput = page.locator('#username');

    /** Input field password */
    this.passwordInput = page.locator('#password');

    /** Tombol submit login */
    this.submitButton = page.locator('#submit');

    /** Pesan error yang muncul saat login gagal */
    this.errorMessage = page.locator('#error');
  }

  // ── NAVIGATION ────────────────────────────────────────────────────

  /**
   * Buka halaman login
   */
  async open() {
    await this.navigateTo('/practice-test-login/');
    await this.waitForPageLoad();
  }

  // ── ACTIONS ───────────────────────────────────────────────────────

  /**
   * Isi field username
   * @param {string} username
   */
  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Isi field password
   * @param {string} password
   */
  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Klik tombol Submit
   */
  async clickSubmit() {
    await this.submitButton.click();
  }

  /**
   * High-level method: lakukan login secara lengkap
   * Menggabungkan fillUsername + fillPassword + clickSubmit
   *
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickSubmit();
  }

  // ── GETTERS (untuk assertion di test file) ────────────────────────

  /**
   * Ambil teks pesan error yang tampil
   * Menunggu elemen muncul terlebih dahulu (condition-based wait)
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    // Tunggu elemen error VISIBLE sebelum mengambil teksnya
    await this.errorMessage.waitFor({ state: 'visible' });
    return await this.errorMessage.innerText();
  }

  /**
   * Cek apakah pesan error sedang tampil
   * @returns {Promise<boolean>}
   */
  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }
}

module.exports = { LoginPage };
