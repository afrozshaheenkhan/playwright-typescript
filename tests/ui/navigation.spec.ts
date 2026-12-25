import { test, expect } from '../../src/fixtures/base.fixture';
import { getRequiredCredentials, hasTestCredentials } from '../../src/config/environment';

test.describe('OrangeHRM | Main navigation', () => {
  test.beforeEach(async ({ loginPage }) => {
    test.skip(!hasTestCredentials(), 'Set TEST_USERNAME and TEST_PASSWORD in .env or GitHub Actions secrets.');
    const credentials = getRequiredCredentials();
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
  });

  test('@regression should navigate to Admin', async ({ dashboardPage, adminPage, page }) => {
    await dashboardPage.sidebar.openAdmin();
    await expect(adminPage.heading).toBeVisible();
    // OrangeHRM routes Admin navigation to the System Users listing.
    await expect(page).toHaveURL(/\/web\/index\.php\/admin\/viewSystemUsers(?:\?.*)?$/);
  });

  test('@regression should navigate to PIM', async ({ dashboardPage, pimPage, page }) => {
    await dashboardPage.sidebar.openPim();
    await expect(pimPage.heading).toBeVisible();
    // OrangeHRM routes PIM navigation to the Employee List.
    await expect(page).toHaveURL(/\/web\/index\.php\/pim\/viewEmployeeList(?:\?.*)?$/);
  });
});
