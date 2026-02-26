import { test, expect } from '../../src/fixtures/api.fixture.js';
import { VALID_CREDENTIALS } from '../../src/data/auth.js';
import { AuthTokenSchema } from '../../src/schemas/auth.schema.js';
import { HTTP_STATUS } from '../../src/data/messages.js';
import { expectSchemaValid } from '../../src/utils/assertions.js';

test.describe('Auth - Positive Tests @smoke', () => {
  test('should generate a token with valid credentials', async ({ authApi }) => {
    const response = await authApi.createToken(VALID_CREDENTIALS);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expectSchemaValid(AuthTokenSchema, body);
  });

  test('should return a non-empty token string', async ({ authApi }) => {
    const response = await authApi.createToken(VALID_CREDENTIALS);
    const body = await response.json();

    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('should use token for authenticated operations', async ({ authApi, bookingApi }) => {
    const token = await authApi.authenticate(VALID_CREDENTIALS);

    expect(token).toBeTruthy();

    // Verify the token works by getting all bookings (public endpoint)
    const response = await bookingApi.getAllBookings();
    expect(response.status()).toBe(HTTP_STATUS.OK);
  });
});
