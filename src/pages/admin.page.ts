import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class AdminPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Admin', exact: true });
  }
}
