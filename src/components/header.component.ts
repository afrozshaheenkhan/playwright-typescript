import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly userDropdown: Locator;
  readonly logoutItem: Locator;

  constructor(private readonly page: Page) {
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutItem = page.getByRole('menuitem', { name: 'Logout', exact: true });
  }

  async logout(): Promise<void> {
    await this.userDropdown.click();
    await this.logoutItem.waitFor({ state: 'visible' });

    // Start observing the login route before clicking to avoid racing the
    // logout redirect and the menu's closing animation.
    await Promise.all([
      this.page.waitForURL(/\/web\/index\.php\/auth\/login(?:\?.*)?$/),
      this.logoutItem.click()
    ]);
    await this.page.getByPlaceholder('Username').waitFor({ state: 'visible' });
  }
}
