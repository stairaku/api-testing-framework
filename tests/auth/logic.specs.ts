import { test, expect } from '@playwright/test';
import { AuthClient } from '../../src/clients/AuthClient';

test.describe('Auth API', () => {
  test('should login with valid credentials', async ({ request }) => {
    const authClient = new AuthClient(request);

    const response = await authClient.login('mor_2314', '83r5^_');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });
});