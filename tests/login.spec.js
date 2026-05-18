const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { LoggedInPage } = require('../pages/LoggedInPage');
const { VALID_USER, INVALID_USERS, EXPECTED } = require('./fixtures/testData');

test.describe('Login Page - Functional Tests', () => {

  let loginPage;
  let loggedInPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    loggedInPage = new LoggedInPage(page);

    await loginPage.open();
  });

  test('TC-01 | Login berhasil dengan username dan password yang benar', async ({ page }) => {
    // Action: lakukan login dengan username dan password yang valid
    await loginPage.login(VALID_USER.username, VALID_USER.password);
    // Wait: tunggu hingga redirect ke halaman success
    await page.waitForURL(`**${EXPECTED.successUrl}`, { timeout: 10_000 });

    // Assert: URL berisi success URL yang diharapkan
    expect(page.url()).toContain(EXPECTED.successUrl);

    // Assert: heading dan pesan sukses ditampilkan
    const heading = await loggedInPage.getHeadingText();
    expect(heading).toBe(EXPECTED.successHeading);

    const successMsg = await loggedInPage.getSuccessMessage();
    expect(successMsg).toContain(EXPECTED.successMessageContains);
    // Assert: tombol logout terlihat setelah login berhasil
    expect(await loggedInPage.isLogoutButtonVisible()).toBe(true);
  });

  test('TC-02 | Login gagal dengan username yang tidak valid', async () => {
    // Action: lakukan login dengan username yang tidak valid
    const { username, password, expectedError } = INVALID_USERS.wrongUsername;
    await loginPage.login(username, password);
    // Assert: pesan error ditampilkan
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(expectedError);
    // Assert: pengguna tidak diredirect ke halaman success
    expect(loginPage.getCurrentUrl()).not.toContain(EXPECTED.successUrl);
  });

  test('TC-03 | Login gagal dengan password yang tidak valid', async () => {
    // Action: lakukan login dengan password yang tidak valid
    const { username, password, expectedError } = INVALID_USERS.wrongPassword;
    await loginPage.login(username, password);

    // Assert: pesan error ditampilkan
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(expectedError);
  });


  test('TC-04 | Field password harus bertipe "password" (karakter tersembunyi)', async () => {
    // Assert: input password memiliki attribute type "password" agar karakter tersembunyi
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });


  test('TC-05 | Pengguna dapat logout setelah berhasil login', async ({ page }) => {
    // Action: login dulu
    await loginPage.login(VALID_USER.username, VALID_USER.password);

    // Tunggu sampai masuk ke halaman success
    await page.waitForURL(`**${EXPECTED.successUrl}`, { timeout: 10_000 });

    // Action: klik tombol Log Out
    await loggedInPage.clickLogout();

    // ── CONDITION-BASED WAIT ──────────────────────────────────────────
    // Tunggu elemen username input muncul kembali sebagai indikator
    // bahwa halaman login sudah tampil. Lebih reliable daripada waitForURL
    // karena tidak bergantung pada pola URL yang bisa berbeda.
    await loginPage.usernameInput.waitFor({ state: 'visible', timeout: 10_000 });

    // Assert: form login tampil kembali setelah logout
    await expect(loginPage.usernameInput).toBeVisible();
  });

});
