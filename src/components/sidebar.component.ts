import type { Locator, Page } from '@playwright/test';

export class SidebarComponent {
  readonly adminLink: Locator;
  readonly pimLink: Locator;

  constructor(page: Page) {
    this.adminLink = page.getByRole('link', { name: 'Admin', exact: true });
    this.pimLink = page.getByRole('link', { name: 'PIM', exact: true });
  }

  async openAdmin(): Promise<void> {
    await this.adminLink.click();
  }

  async openPim(): Promise<void> {
    await this.pimLink.click();
  }
}
