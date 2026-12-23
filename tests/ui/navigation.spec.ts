import { test, expect } from '../../src/fixtures/base.fixture';
import { environment } from '../../src/config/environment';

test.describe('OrangeHRM | Main navigation', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(environment.username, environment.password);
  });

  test('@regression should navigate to Admin', async ({ dashboardPage, adminPage, page }) => {
    await dashboardPage.sidebar.openAdmin();
    await expect(adminPage.heading).toBeVisible();
    await expect(page).toHaveURL(/\/admin\/viewAdminModule/);
  });

  test('@regression should navigate to PIM', async ({ dashboardPage, pimPage, page }) => {
    await dashboardPage.sidebar.openPim();
    await expect(pimPage.heading).toBeVisible();
    await expect(page).toHaveURL(/\/pim\/viewPimModule/);
  });
});
