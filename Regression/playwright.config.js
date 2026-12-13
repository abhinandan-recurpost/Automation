const { existsSync } = require('node:fs');
const { join } = require('node:path');
const { loadEnvFile } = require('node:process');
const { defineConfig, devices } = require('@playwright/test');

const envFile = join(__dirname, '.env');
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://appdev1.recurpost.com',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
