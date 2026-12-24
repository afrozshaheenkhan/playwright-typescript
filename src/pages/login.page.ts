import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { environment } from '../config/environment';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByText('Invalid credentials', { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto(environment.loginPath);
    await this.waitForPageReady();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    // Synchronize with the post-authentication route so the next UI action
    // cannot overlap the still-running /auth/validate navigation.
    await Promise.all([
      this.page.waitForURL(/\/web\/index\.php\/dashboard\/index(?:\?.*)?$/),
      this.loginButton.click()
    ]);
    await this.page.getByRole('heading', { name: 'Dashboard', exact: true }).waitFor({ state: 'visible' });
  }
}
