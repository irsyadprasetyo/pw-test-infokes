/**
 * TEST DATA / FIXTURES
 * =====================
 * Semua data yang digunakan dalam test dikumpulkan di sini.
 * Memisahkan data dari logic test agar mudah di-maintain.
 * Jika credential berubah, cukup update file ini saja.
 */

const VALID_USER = {
  username: 'student',
  password: 'Password123',
};

const INVALID_USERS = {
  wrongUsername: {
    username: 'incorrectUser',
    password: 'Password123',
    expectedError: 'Your username is invalid!',
  },
  wrongPassword: {
    username: 'student',
    password: 'wrongPassword',
    expectedError: 'Your password is invalid!',
  },
  emptyCredentials: {
    username: '',
    password: '',
    // Form validation mencegah submit jika kosong
  },
};

const EXPECTED = {
  loginPageTitle: 'Test Login | Practice Test Automation',
  successHeading: 'Logged In Successfully',
  successUrl: '/logged-in-successfully/',
  successMessageContains: 'Congratulations',
};

module.exports = { VALID_USER, INVALID_USERS, EXPECTED };
