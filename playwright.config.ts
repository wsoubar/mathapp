import { defineConfig, devices } from '@playwright/test';
const pages = process.env.GITHUB_PAGES === 'true';
export default defineConfig({ testDir: './tests/e2e', use: { baseURL: `http://127.0.0.1:3000/${pages ? 'mathapp/' : ''}`, ...devices['Desktop Chrome'], launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : undefined }, webServer: { command: pages ? 'node scripts/serve-static.mjs' : 'npm run start', url: `http://127.0.0.1:3000/${pages ? 'mathapp/' : ''}`, reuseExistingServer: !process.env.CI, timeout: 30_000 } });
