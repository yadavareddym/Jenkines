import { test, expect } from './fixtures/ERPFixtures';
import { dashboardUrl, getQaCredentials, loginUrl } from './login/login.helpers';
import { loginTestData } from './test-data/loginTestData';

test.describe('OrangeHRM Login Module', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.launchUrl(loginUrl);
  });

  test('TC_LOGIN_001: username field is visible and usable', async ({ loginPage }) => {
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.username).toBeEditable();
  });

  test('TC_LOGIN_002: password field is visible and masked', async ({ loginPage }) => {
    await expect(loginPage.password).toBeVisible();
    await loginPage.enterPassword(loginTestData.maskingPassword);
    await loginPage.verifyPasswordMasked();
    await expect(loginPage.page.locator('body')).not.toContainText(loginTestData.maskingPassword);
  });

  test('TC_LOGIN_003: login button is visible and enabled', async ({ loginPage }) => {
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.loginButton).toBeEnabled();
    await expect(loginPage.loginButton).toHaveAccessibleName('LOGIN');
    await loginPage.clickLogin();
    await loginPage.verifyLoginFailure('Username cannot be empty');
  });

  test('TC_LOGIN_004: login page labels and controls are discoverable', async ({ loginPage }) => {
    await expect(loginPage.page.getByText('LOGIN Panel')).toBeVisible();
    await expect(loginPage.page.getByText('Username', { exact: true })).toBeVisible();
    await expect(loginPage.page.getByText('Password', { exact: true })).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.forgotPassword).toBeVisible();
  });

  test('TC_LOGIN_005: forgot-password link opens the reset page', async ({ loginPage }) => {
    await loginPage.forgotPassword.click();
    await expect(loginPage.page).toHaveURL(/auth\/requestPasswordResetCode/);
    await loginPage.page.goBack();
    await expect(loginPage.page).toHaveURL(/auth\/login/);
    await loginPage.verifyLoginPage();
  });

  test('TC_LOGIN_006: valid login succeeds', async ({ loginPage }) => {
    const credentials = getQaCredentials();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.verifyLoginSuccess();
  });

  test('TC_LOGIN_007: dashboard navigation is available after login', async ({ authenticatedPage }) => {
    await authenticatedPage.verifyDashboardNavigation();
  });

  test('TC_LOGIN_008: invalid username is rejected', async ({ loginPage }) => {
    const credentials = getQaCredentials();
    await loginPage.login(loginTestData.invalidUsername, credentials.password);
    await loginPage.verifyLoginFailure('Invalid credentials');
  });

  test('TC_LOGIN_009: invalid password is rejected', async ({ loginPage }) => {
    const credentials = getQaCredentials();
    await loginPage.login(credentials.username, loginTestData.invalidPassword);
    await loginPage.verifyLoginFailure('Invalid credentials');
  });

  test('TC_LOGIN_010: both fields empty', async ({ loginPage }) => {
    await loginPage.clickLogin();
    await loginPage.verifyLoginFailure('Username cannot be empty');
  });

  test('TC_LOGIN_011: empty username', async ({ loginPage }) => {
    await loginPage.enterUsername(loginTestData.emptyUsername);
    await loginPage.enterPassword(loginTestData.maskingPassword);
    await loginPage.clickLogin();
    await loginPage.verifyLoginFailure('Username cannot be empty');
  });

  test('TC_LOGIN_012: empty password', async ({ loginPage }) => {
    await loginPage.enterUsername(loginTestData.invalidUsername);
    await loginPage.enterPassword(loginTestData.emptyPassword);
    await loginPage.clickLogin();
    await loginPage.verifyLoginFailure('Password cannot be empty');
  });

  test('TC_LOGIN_013: invalid credential combinations are rejected', async ({ loginPage }) => {
    const credentials = getQaCredentials();
    const invalidCombinations = [
      { username: loginTestData.bothInvalidUsername, password: loginTestData.bothInvalidPassword },
      { username: loginTestData.invalidUsername, password: credentials.password },
    ];

    for (const { username, password } of invalidCombinations) {
      await loginPage.login(username, password);
      await loginPage.verifyLoginFailure('Invalid credentials');
      await loginPage.clearLoginFields();
    }
  });

  test('TC_LOGIN_014: Enter key submits login', async ({ loginPage }) => {
    const credentials = getQaCredentials();
    await loginPage.enterUsername(credentials.username);
    await loginPage.enterPassword(credentials.password);
    await loginPage.loginUsingEnterKey();
    await loginPage.verifyLoginSuccess();
  });

  test('TC_LOGIN_015: login controls follow keyboard Tab order', async ({ loginPage, page }) => {
    await page.keyboard.press('Tab');
    await expect(page.locator('#loginSuccessMessage')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(loginPage.username).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(loginPage.password).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(loginPage.loginButton).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(loginPage.forgotPassword).toBeFocused();
  });

  test('TC_LOGIN_016: representative credential equivalence partitions follow expected outcomes', async ({ loginPage }) => {
    const credentials = getQaCredentials();
    const invalidPartitions = [
      {
        username: loginTestData.invalidUsername,
        password: loginTestData.invalidPassword,
        message: 'Invalid credentials',
      },
      {
        username: loginTestData.bothInvalidUsername,
        password: loginTestData.bothInvalidPassword,
        message: 'Invalid credentials',
      },
      {
        username: loginTestData.emptyUsername,
        password: loginTestData.maskingPassword,
        message: 'Username cannot be empty',
      },
      {
        username: loginTestData.invalidUsername,
        password: loginTestData.emptyPassword,
        message: 'Password cannot be empty',
      },
      {
        username: credentials.username,
        password: loginTestData.invalidPassword,
        message: 'Invalid credentials',
      },
    ];

    for (const { username, password, message } of invalidPartitions) {
      await loginPage.login(username, password);
      await loginPage.verifyLoginFailure(message);
      await loginPage.clearLoginFields();
    }

    await loginPage.login(credentials.username, credentials.password);
    await loginPage.verifyLoginSuccess();
  });

  test('TC_LOGIN_017: password is not exposed as visible text', async ({ loginPage }) => {
    await loginPage.enterPassword(loginTestData.maskingPassword);
    await loginPage.verifyPasswordMasked();
    await expect(loginPage.page.locator('body')).not.toContainText(loginTestData.maskingPassword);
  });

  test('TC_LOGIN_020: direct dashboard access without authentication is denied', async ({ page }) => {
    // OrangeHRM serves /dashboard to a fresh unauthenticated context.
    // Re-enable this test after server-side dashboard authorization is fixed.
    test.fixme();
    await page.goto(dashboardUrl);
    await expect(page).not.toHaveURL(/\/dashboard(?:\/|$)/);
  });

  test('TC_LOGIN_018: logout clears authenticated session', async ({ authenticatedPage }) => {
    // OrangeHRM remains on /dashboard after direct navigation following logout.
    // Re-enable this test after the server invalidates the session.
    test.fixme();
    await authenticatedPage.clickLogout();
    await expect(authenticatedPage.page).toHaveURL(/auth\/login/);
    await authenticatedPage.page.goto(dashboardUrl);
    await expect(authenticatedPage.page).not.toHaveURL(/\/dashboard(?:\/|$)/);
  });

  test('TC_LOGIN_019: browser Back after logout does not restore dashboard', async ({ authenticatedPage }) => {
    // OrangeHRM restores the dashboard URL in browser history after logout.
    // Re-enable this test after the application blocks cached/Back navigation.
    test.fixme();
    await authenticatedPage.clickLogout();
    await authenticatedPage.page.goBack();
    await expect(authenticatedPage.page).not.toHaveURL(/\/dashboard(?:\/|$)/);
  });

  test('TC_LOGIN_021: boundary values remain blocked pending approved requirements', async () => {
    // Field-length limits are undocumented, so no boundary values are submitted.
    test.fixme();
  });
});
