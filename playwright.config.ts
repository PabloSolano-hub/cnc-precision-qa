import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const isEvidenceMode = process.env.EVIDENCE_MODE === 'true';

export default defineConfig({
  testDir: '.',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  timeout: 30_000,

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    screenshot: isEvidenceMode ? 'on' : 'only-on-failure',
    video: isEvidenceMode ? 'on' : 'retain-on-failure',
    trace: isEvidenceMode ? 'on' : 'retain-on-failure',
    actionTimeout: 15_000,
  },

  projects: [
    {
      name: 'e2e',
      use: { ...devices['Desktop Chrome'] },
      testMatch: 'e2e/specs/**/*.spec.ts',
      testIgnore: 'e2e/specs/auth/**',
    },
    {
      name: 'e2e-auth',
      use: { ...devices['Desktop Chrome'] },
      testMatch: 'e2e/specs/auth/**/*.spec.ts',
    },
    {
      name: 'api',
      use: {
        baseURL: process.env.API_URL || 'http://localhost:8080',
      },
      testMatch: 'api-tests/**/*.api.spec.ts',
    },
  ],
});
