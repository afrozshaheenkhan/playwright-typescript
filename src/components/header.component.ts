import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly userDropdown: Locator;
  readonly logoutItem: Locator;

  constructor(private readonly page: Page) {
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutItem = page.getByText('Logout', { exact: true });
  }

  async logout(): Promise<void> {
    await this.userDropdown.click();
    await this.logoutItem.click();
  }
}
