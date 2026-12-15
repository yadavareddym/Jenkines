import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { getQaCredentials, loginUrl } from '../login/login.helpers';

interface ERPFixtures {
  loginPage: LoginPage;
  authenticatedPage: LoginPage;
}

export const test = base.extend<ERPFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const credentials = getQaCredentials();
    await loginPage.navigateToLogin(loginUrl);
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.verifyDashboardPage();
    await use(loginPage);
  },
});

export { expect };
