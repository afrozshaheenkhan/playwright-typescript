import { test, expect } from '../../src/fixtures/base.fixture';
import { environment } from '../../src/config/environment';

test.describe('OrangeHRM | Login', () => {
  test(' @smoke should log in with valid demo credentials', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(environment.username, environment.password);

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  });

  test('@regression should show an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('invalid-user', 'invalid-password');

    await expect(loginPage.errorMessage).toBeVisible();
  });
});
