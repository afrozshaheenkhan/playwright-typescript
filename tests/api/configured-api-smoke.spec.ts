import { test, expect } from '@playwright/test';
import { environment } from '../../src/config/environment';
import { BaseApi } from '../../src/api/base.api';

test.describe('Configured application API smoke', () => {
  test('returns a successful response from the configured API path', async ({ playwright }) => {
    test.skip(
      !environment.apiBaseUrl || !environment.apiSmokePath,
      'Set API_BASE_URL and API_SMOKE_PATH after confirming a supported API endpoint.'
    );

    const request = await playwright.request.newContext();
    try {
      const api = new BaseApi(request, environment.apiBaseUrl);
      const response = await api.get(environment.apiSmokePath);
      expect(response.ok(), `API returned HTTP ${response.status()}`).toBeTruthy();
    } finally {
      await request.dispose();
    }
  });
});
