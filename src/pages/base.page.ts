import type { Page } from '@playwright/test';

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  async waitForPageReady(): Promise<void> {
    await this.page.locator('body').waitFor({ state: 'visible' });
  }

  currentUrl(): string {
    return this.page.url();
  }
}
