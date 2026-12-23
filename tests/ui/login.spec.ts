import { test, expect } from '../../src/fixtures/base.fixture';
import { environment, getRequiredCredentials, hasTestCredentials } from '../../src/config/environment';

test.describe('OrangeHRM | Login', () => {
  test('@smoke should log in with configured demo credentials', async ({ loginPage, page }) => {
    test.skip(!hasTestCredentials(), 'Set TEST_USERNAME and TEST_PASSWORD in .env or GitHub Actions secrets.');
    const credentials = getRequiredCredentials();

    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  });

  test('@regression should show an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('invalid-user-for-automation', 'invalid-password');

    await expect(loginPage.errorMessage).toBeVisible();
  });
});
