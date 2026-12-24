import type { Locator, Page } from '@playwright/test';

export class SidebarComponent {
  readonly adminLink: Locator;
  readonly pimLink: Locator;

  constructor(private readonly page: Page) {
    this.adminLink = page.getByRole('link', { name: 'Admin', exact: true });
    this.pimLink = page.getByRole('link', { name: 'PIM', exact: true });
  }

  async openAdmin(): Promise<void> {
    await Promise.all([
      this.page.waitForURL(/\/web\/index\.php\/admin\/viewSystemUsers(?:\?.*)?$/),
      this.adminLink.click()
    ]);
  }

  async openPim(): Promise<void> {
    await Promise.all([
      this.page.waitForURL(/\/web\/index\.php\/pim\/viewEmployeeList(?:\?.*)?$/),
      this.pimLink.click()
    ]);
  }
}
