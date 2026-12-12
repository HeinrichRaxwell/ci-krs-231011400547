const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './e2e',
  workers: 1, // data KRS disimpan di memori server, jadi skenario dijalankan berurutan
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3100',
    trace: 'retain-on-failure',      // rekaman langkah demi langkah bila test gagal
    screenshot: 'only-on-failure',
  },
  // Playwright menyalakan server sendiri bila belum berjalan
  // Port 3100, bukan 3000: port 3000 dipakai WhatsApp bridge Hermes di laptop ini
  webServer: {
    command: 'node src/server.js',
    url: 'http://localhost:3100/health',
    reuseExistingServer: true,
    env: { PORT: '3100' },
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
