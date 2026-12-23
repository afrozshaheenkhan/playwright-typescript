import { test, expect } from '../../src/fixtures/base.fixture';
import { getRequiredCredentials, hasTestCredentials } from '../../src/config/environment';

test.describe('OrangeHRM | Dashboard', () => {
  test.beforeEach(async ({ loginPage }) => {
    test.skip(!hasTestCredentials(), 'Set TEST_USERNAME and TEST_PASSWORD in .env or GitHub Actions secrets.');
    const credentials = getRequiredCredentials();
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
  });

  test('@smoke should display the dashboard after authentication', async ({ dashboardPage }) => {
    await expect(dashboardPage.heading).toBeVisible();
  });

  test('@regression should log out successfully', async ({ dashboardPage, page }) => {
    await dashboardPage.header.logout();
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByPlaceholder('Username')).toBeVisible();
  });
});
