import { test, expect } from '../../src/fixtures/api.fixture.js';
import { INVALID_CREDENTIALS } from '../../src/data/auth.js';
import { HTTP_STATUS } from '../../src/data/messages.js';

test.describe('Auth - Negative Tests @regression', () => {
  test('should reject wrong username', async ({ authApi }) => {
    const response = await authApi.createToken(INVALID_CREDENTIALS.wrong_username);
    const body = await response.json();

    expect(response.status()).toBe(HTTP_STATUS.OK);
    expect(body.reason).toBe('Bad credentials');
  });

  test('should reject wrong password', async ({ authApi }) => {
    const response = await authApi.createToken(INVALID_CREDENTIALS.wrong_password);
    const body = await response.json();

    expect(response.status()).toBe(HTTP_STATUS.OK);
    expect(body.reason).toBe('Bad credentials');
  });

  test('should reject empty username', async ({ authApi }) => {
    const response = await authApi.createToken(INVALID_CREDENTIALS.empty_username);
    const body = await response.json();

    expect(response.status()).toBe(HTTP_STATUS.OK);
    expect(body.reason).toBe('Bad credentials');
  });

  test('should reject empty password', async ({ authApi }) => {
    const response = await authApi.createToken(INVALID_CREDENTIALS.empty_password);
    const body = await response.json();

    expect(response.status()).toBe(HTTP_STATUS.OK);
    expect(body.reason).toBe('Bad credentials');
  });

  test('should reject empty credentials', async ({ authApi }) => {
    const response = await authApi.createToken(INVALID_CREDENTIALS.empty_both);
    const body = await response.json();

    expect(response.status()).toBe(HTTP_STATUS.OK);
    expect(body.reason).toBe('Bad credentials');
  });
});
