import { test, expect } from '../../src/fixtures/api.fixture.js';
import { VALID_BOOKINGS } from '../../src/data/bookings.js';
import { HTTP_STATUS } from '../../src/data/messages.js';

test.describe('Booking Filters @regression', () => {
  let bookingId: number;

  test.beforeEach(async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const body = await response.json();
    bookingId = body.bookingid;
  });

  test('should filter bookings by firstname', async ({ bookingApi }) => {
    const response = await bookingApi.filterBookings({
      firstname: VALID_BOOKINGS.standard.firstname,
    });

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    // The created booking should be in results
    const ids = body.map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(bookingId);
  });

  test('should filter bookings by lastname', async ({ bookingApi }) => {
    const response = await bookingApi.filterBookings({
      lastname: VALID_BOOKINGS.standard.lastname,
    });

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    const ids = body.map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(bookingId);
  });

  test('should filter bookings by checkin date', async ({ bookingApi }) => {
    const response = await bookingApi.filterBookings({
      checkin: '2025-01-01',
    });

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('should filter bookings by checkout date', async ({ bookingApi }) => {
    const response = await bookingApi.filterBookings({
      checkout: '2026-12-31',
    });

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('should return empty array for non-existent name', async ({ bookingApi }) => {
    const response = await bookingApi.filterBookings({
      firstname: 'NonExistentNameXYZ123',
    });

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(0);
  });

  test('should filter by multiple parameters', async ({ bookingApi }) => {
    const response = await bookingApi.filterBookings({
      firstname: VALID_BOOKINGS.standard.firstname,
      lastname: VALID_BOOKINGS.standard.lastname,
    });

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    const ids = body.map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(bookingId);
  });
});
