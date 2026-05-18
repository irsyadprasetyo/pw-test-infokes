# pw-test-infokes — UI Automation Test

Automation UI test menggunakan **Playwright** + **JavaScript** dengan pattern **Page Object Model (POM)** untuk website [Practice Test Login](https://practicetestautomation.com/practice-test-login/).

---

## 📁 Struktur Proyek

```
pw-test-infokes/
├── pages/                    ← Page Object Models
│   ├── BasePage.js           ← Abstract base class (shared methods)
│   ├── LoginPage.js          ← POM untuk halaman login
│   └── LoggedInPage.js       ← POM untuk halaman setelah login berhasil
│
├── tests/
│   ├── fixtures/
│   │   └── testData.js       ← Test data values
│   └── login.spec.js         ← Test cases
│
├── playwright.config.js      ← Konfigurasi Playwright
└── package.json
```

---

## ✅ Prerequisites

| Requirement | Version |
|-------------|------------------|
| Node.js | >= 18.x |
| npm | >= 9.x |
| Google Chrome | latest (via Playwright) |

---

## 🚀 Setup & Menjalankan Test

### 1. Install dependencies
```bash
npm install
```

### 2. Install Chrome browser (Chromium via Playwright)
```bash
npx playwright install chromium
```

> ⚠️ **Catatan:** Jalankan perintah di atas untuk mendownload browser Chrome yang dikelola oleh Playwright.
> Jangan gunakan `npx playwright install` tanpa argumen — perintah tersebut akan mendownload semua browser (Chrome, Firefox, WebKit) yang tidak diperlukan.

### 3. Jalankan semua test
```bash
npm test
```

### 4. Jalankan dengan browser terlihat (headed mode)
```bash
npm run test:headed
```

### 5. Buka Playwright UI (interactive mode)
```bash
npm run test:ui
```

### 6. Lihat HTML Report
```bash
npm run test:report
```

