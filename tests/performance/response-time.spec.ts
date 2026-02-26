import { test, expect } from '../../src/fixtures/api.fixture.js';
import { VALID_BOOKINGS } from '../../src/data/bookings.js';
import { VALID_CREDENTIALS } from '../../src/data/auth.js';
import { PERFORMANCE_THRESHOLDS } from '../../src/data/messages.js';
import { BaseApi } from '../../src/api/BaseApi.js';

test.describe('Performance - Response Times @regression', () => {
  test('should authenticate within acceptable time', async ({ authApi }) => {
    const { response, duration } = await BaseApi.getResponseTime(() =>
      authApi.createToken(VALID_CREDENTIALS),
    );

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(PERFORMANCE_THRESHOLDS.ACCEPTABLE);
  });

  test('should get all bookings within acceptable time', async ({ bookingApi }) => {
    const { response, duration } = await BaseApi.getResponseTime(() =>
      bookingApi.getAllBookings(),
    );

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(PERFORMANCE_THRESHOLDS.ACCEPTABLE);
  });

  test('should create a booking within acceptable time', async ({ bookingApi }) => {
    const { response, duration } = await BaseApi.getResponseTime(() =>
      bookingApi.createBooking(VALID_BOOKINGS.standard),
    );

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(PERFORMANCE_THRESHOLDS.ACCEPTABLE);
  });

  test('should get a single booking within fast threshold', async ({ bookingApi }) => {
    // Create a booking first
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.minimal);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const { response, duration } = await BaseApi.getResponseTime(() =>
      bookingApi.getBooking(bookingid),
    );

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(PERFORMANCE_THRESHOLDS.ACCEPTABLE);
  });
});
