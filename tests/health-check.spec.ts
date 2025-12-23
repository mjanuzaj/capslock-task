import { test, expect } from '@playwright/test';

test.describe('Health Check Tests', () => {
  test('Health Check Test - Website should be up and running', async ({ page }) => {
    const response = await page.goto('');

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Caps Lock | QA test task/);
  });
});