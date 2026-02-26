import { test, expect } from '../../src/fixtures/auth.fixture.js';
import { VALID_BOOKINGS, UPDATED_BOOKING, PARTIAL_UPDATE } from '../../src/data/bookings.js';
import { BookingWithIdSchema, BookingSchema } from '../../src/schemas/booking.schema.js';
import { HTTP_STATUS } from '../../src/data/messages.js';
import { expectSchemaValid } from '../../src/utils/assertions.js';

test.describe('Booking CRUD - Full Lifecycle @smoke', () => {
  test('should create a new booking', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(VALID_BOOKINGS.standard);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingWithIdSchema, body);
    expect(validated.bookingid).toBeGreaterThan(0);
    expect(validated.booking.firstname).toBe(VALID_BOOKINGS.standard.firstname);
    expect(validated.booking.lastname).toBe(VALID_BOOKINGS.standard.lastname);
  });

  test('should create a booking without additionalneeds', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(VALID_BOOKINGS.minimal);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingWithIdSchema, body);
    expect(validated.booking.firstname).toBe(VALID_BOOKINGS.minimal.firstname);
  });

  test('should get all booking IDs', async ({ bookingApi }) => {
    const response = await bookingApi.getAllBookings();

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('bookingid');
  });

  test('should get a specific booking by ID', async ({ bookingApi }) => {
    // Create a booking first
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const response = await bookingApi.getBooking(bookingid);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingSchema, body);
    expect(validated.firstname).toBe(VALID_BOOKINGS.standard.firstname);
    expect(validated.lastname).toBe(VALID_BOOKINGS.standard.lastname);
  });

  test('should update a booking (PUT)', async ({ bookingApi, token }) => {
    // Create a booking
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    // Update
    const response = await bookingApi.updateBooking(bookingid, UPDATED_BOOKING, token);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingSchema, body);
    expect(validated.firstname).toBe(UPDATED_BOOKING.firstname);
    expect(validated.lastname).toBe(UPDATED_BOOKING.lastname);
    expect(validated.totalprice).toBe(UPDATED_BOOKING.totalprice);
  });

  test('should partially update a booking (PATCH)', async ({ bookingApi, token }) => {
    // Create a booking
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    // Partial update
    const response = await bookingApi.partialUpdateBooking(bookingid, PARTIAL_UPDATE, token);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(body.firstname).toBe(PARTIAL_UPDATE.firstname);
    expect(body.lastname).toBe(PARTIAL_UPDATE.lastname);
    // Original fields should be preserved
    expect(body.totalprice).toBe(VALID_BOOKINGS.standard.totalprice);
  });

  test('should delete a booking', async ({ bookingApi, token }) => {
    // Create a booking
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    // Delete
    const deleteResponse = await bookingApi.deleteBooking(bookingid, token);
    expect(deleteResponse.status()).toBe(201);

    // Verify it's gone
    const getResponse = await bookingApi.getBooking(bookingid);
    expect(getResponse.status()).toBe(404);
  });

  test('should complete a full CRUD lifecycle', async ({ bookingApi, token }) => {
    // CREATE
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.luxury);
    expect(createResponse.status()).toBe(HTTP_STATUS.OK);
    const created = await createResponse.json();
    const bookingId = created.bookingid;

    // READ
    const getResponse = await bookingApi.getBooking(bookingId);
    expect(getResponse.status()).toBe(HTTP_STATUS.OK);
    const booking = await getResponse.json();
    expect(booking.firstname).toBe(VALID_BOOKINGS.luxury.firstname);

    // UPDATE
    const updateResponse = await bookingApi.updateBooking(bookingId, UPDATED_BOOKING, token);
    expect(updateResponse.status()).toBe(HTTP_STATUS.OK);
    const updated = await updateResponse.json();
    expect(updated.firstname).toBe(UPDATED_BOOKING.firstname);

    // PATCH
    const patchResponse = await bookingApi.partialUpdateBooking(
      bookingId,
      PARTIAL_UPDATE,
      token,
    );
    expect(patchResponse.status()).toBe(HTTP_STATUS.OK);

    // DELETE
    const deleteResponse = await bookingApi.deleteBooking(bookingId, token);
    expect(deleteResponse.status()).toBe(201);

    // VERIFY DELETED
    const verifyResponse = await bookingApi.getBooking(bookingId);
    expect(verifyResponse.status()).toBe(404);
  });

  test('should create booking with all optional fields', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(VALID_BOOKINGS.luxury);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(body.booking.additionalneeds).toBe(VALID_BOOKINGS.luxury.additionalneeds);
  });

  test('should preserve booking data after creation', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid, booking } = (await response.json()) as {
      bookingid: number;
      booking: Record<string, unknown>;
    };

    // Fetch the booking and compare
    const getResponse = await bookingApi.getBooking(bookingid);
    const fetched = await getResponse.json();

    expect(fetched.firstname).toBe(booking.firstname);
    expect(fetched.lastname).toBe(booking.lastname);
    expect(fetched.totalprice).toBe(booking.totalprice);
    expect(fetched.depositpaid).toBe(booking.depositpaid);
  });
});
