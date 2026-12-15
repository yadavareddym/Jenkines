import { test, expect } from './fixtures/ERPFixtures';
import { Logout } from './pages/Logout';

test.describe('Logout', () => {
  test('Logout returns the user to the login page', async ({ authenticatedPage }) => {
    const logout = new Logout(authenticatedPage.page);

    // 1. Start with an authenticated user on the OrangeHRM dashboard using the existing authenticated test setup.
    await authenticatedPage.verifyDashboardPage();
    await expect(authenticatedPage.page.getByRole('link', { name: /^Welcome / })).toBeVisible();

    // 2. Open the welcome menu and select Logout.
    await logout.logout();
    await expect(authenticatedPage.page).toHaveURL(/auth\/login/);

    // 3. Check the login form after logout.
    await logout.verifyLoginForm();
    await expect(authenticatedPage.page).not.toHaveURL(/\/dashboard(?:\/|$)/);
  });
});
