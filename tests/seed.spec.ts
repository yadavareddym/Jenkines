import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Login Module', () => {
  test('Seed login page', async ({ page }) => {
    await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
    await expect(page).toHaveURL(/auth\/login/);
  });
});
