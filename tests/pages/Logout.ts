import { expect, type Locator, type Page } from '@playwright/test';

export class Logout {
  readonly welcomeMenu: Locator;
  readonly logoutLink: Locator;
  readonly username: Locator;
  readonly password: Locator;

  constructor(readonly page: Page) {
    this.welcomeMenu = page.getByRole('link', { name: /^Welcome / });
    this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
    this.username = page.locator('#txtUsername');
    this.password = page.locator('#txtPassword');
  }

  async logout(): Promise<void> {
    await this.welcomeMenu.click();
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
    await this.page.waitForURL(/auth\/login/);
  }

  async verifyLoginForm(): Promise<void> {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
  }
}
