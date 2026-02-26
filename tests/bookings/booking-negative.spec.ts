import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { VALID_BOOKINGS, UPDATED_BOOKING } from '../../src/data/bookings.js';
import { HTTP_STATUS } from '../../src/data/messages.js';

test.describe('Booking - Negative Tests @regression', () => {
  test('should return 404 for non-existent booking ID', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(999999999);

    expect(response.status()).toBe(HTTP_STATUS.NOT_FOUND);
  });

  test('should fail to update without authentication', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    // Try to update without token (empty string)
    const response = await bookingApi.updateBooking(bookingid, UPDATED_BOOKING, '');

    expect(response.status()).toBe(403);
  });

  test('should fail to delete without authentication', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const response = await bookingApi.deleteBooking(bookingid, '');

    expect(response.status()).toBe(403);
  });

  test('should fail to patch without authentication', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const response = await bookingApi.partialUpdateBooking(
      bookingid,
      { firstname: 'Hacker' },
      '',
    );

    expect(response.status()).toBe(403);
  });

  test('should fail to update with invalid token', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const response = await bookingApi.updateBooking(bookingid, UPDATED_BOOKING, 'invalidtoken123');

    expect(response.status()).toBe(403);
  });

  test('should fail to delete with invalid token', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const response = await bookingApi.deleteBooking(bookingid, 'invalidtoken123');

    expect(response.status()).toBe(403);
  });

  test('should fail to update a deleted booking', async ({ bookingApi, token }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    // Delete it
    await bookingApi.deleteBooking(bookingid, token);

    // Try to update
    const response = await bookingApi.updateBooking(bookingid, UPDATED_BOOKING, token);

    expect(response.status()).toBe(405);
  });

  test('should fail to delete an already deleted booking', async ({ bookingApi, token }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    // Delete once
    await bookingApi.deleteBooking(bookingid, token);

    // Try to delete again
    const response = await bookingApi.deleteBooking(bookingid, token);

    expect(response.status()).toBe(405);
  });
});
