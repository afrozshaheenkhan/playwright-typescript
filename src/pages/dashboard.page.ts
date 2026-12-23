import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '../components/header.component';
import { SidebarComponent } from '../components/sidebar.component';

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly header: HeaderComponent;
  readonly sidebar: SidebarComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.header = new HeaderComponent(page);
    this.sidebar = new SidebarComponent(page);
  }
}
