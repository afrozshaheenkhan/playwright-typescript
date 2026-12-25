import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { environment } from '../config/environment';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly dashboardHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByText('Invalid credentials', { exact: true });
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard', exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto(environment.loginPath);
    await this.waitForPageReady();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // Login is a shared action for both positive and negative scenarios.
    // Wait for either valid-login landing content or the invalid-credentials
    // feedback; do not assume every submission navigates to the dashboard.
    await Promise.race([
      this.dashboardHeading.waitFor({ state: 'visible' }),
      this.errorMessage.waitFor({ state: 'visible' })
    ]);
  }
}
