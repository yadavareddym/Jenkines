import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly forgotPassword: Locator;

  constructor(readonly page: Page) {
    this.username = page.locator('#txtUsername');
    this.password = page.locator('#txtPassword');
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });
    this.forgotPassword = page.getByRole('link', { name: 'Forgot your password?' });
  }

  async launchUrl(loginUrl: string): Promise<void> {
    await this.navigateToLogin(loginUrl);
  }

  async navigateToLogin(loginUrl: string): Promise<void> {
    await this.page.goto(loginUrl);
  }

  async enterUsername(username: string): Promise<void> {
    await this.username.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.password.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async loginUsingEnterKey(): Promise<void> {
    await this.password.press('Enter');
  }

  async getAlertMessage(): Promise<string> {
    const message = this.page.locator('#spanMessage');
    await expect(message).toBeVisible();
    return (await message.textContent())?.trim() ?? '';
  }

  async clearLoginFields(): Promise<void> {
    await this.username.clear();
    await this.password.clear();
  }

  async verifyLoginPage(): Promise<void> {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async verifyLoginSuccess(): Promise<void> {
    await this.verifyDashboardPage();
  }

  async verifyLoginFailure(message: string): Promise<void> {
    await this.verifyLoginError(message);
  }

  async verifyDashboardPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard(?:\/|$)/);
    await expect(this.page.getByText(/Welcome /)).toBeVisible();
  }

  async clickLogout(): Promise<void> {
    await this.page.getByRole('link', { name: /^Welcome / }).click();
    const logoutLink = this.page.getByRole('link', { name: 'Logout', exact: true });
    await logoutLink.waitFor({ state: 'visible' });
    await logoutLink.click();
    await this.page.waitForURL(/auth\/login/);
    await this.page.context().clearCookies();
    await this.page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  }

  async verifyLoginError(message: string): Promise<void> {
    await expect(this.page.locator('#spanMessage')).toContainText(message);
  }

  async verifyDashboardNavigation(): Promise<void> {
    for (const name of ['Dashboard', 'Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info', 'Performance', 'Directory', 'Maintenance', 'Buzz']) {
      await expect(this.page.getByRole('link', { name, exact: true }).first()).toBeVisible();
    }
  }

  async verifyPasswordMasked(): Promise<void> {
    await expect(this.password).toHaveAttribute('type', 'password');
  }

  async verifyLoginOptions(): Promise<void> {
    await expect(this.forgotPassword).toBeVisible();
  }
}
