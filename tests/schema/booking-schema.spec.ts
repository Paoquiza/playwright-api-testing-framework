import { test, expect } from '../../src/fixtures/api.fixture.js';
import { VALID_BOOKINGS } from '../../src/data/bookings.js';
import {
  BookingSchema,
  BookingWithIdSchema,
  BookingIdsListSchema,
} from '../../src/schemas/booking.schema.js';
import { AuthTokenSchema } from '../../src/schemas/auth.schema.js';
import { VALID_CREDENTIALS } from '../../src/data/auth.js';
import { expectSchemaValid, expectSchemaInvalid } from '../../src/utils/assertions.js';

test.describe('Schema Validation @regression', () => {
  test('should validate booking creation response schema', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const body = await response.json();

    expectSchemaValid(BookingWithIdSchema, body);
  });

  test('should validate single booking response schema', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(VALID_BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as { bookingid: number };

    const response = await bookingApi.getBooking(bookingid);
    const body = await response.json();

    expectSchemaValid(BookingSchema, body);
  });

  test('should validate booking IDs list schema', async ({ bookingApi }) => {
    const response = await bookingApi.getAllBookings();
    const body = await response.json();

    expectSchemaValid(BookingIdsListSchema, body);
  });

  test('should validate auth token response schema', async ({ authApi }) => {
    const response = await authApi.createToken(VALID_CREDENTIALS);
    const body = await response.json();

    expectSchemaValid(AuthTokenSchema, body);
  });

  test('should reject invalid booking schema (missing required fields)', async () => {
    const invalidBooking = {
      firstname: 'Test',
      // missing lastname, totalprice, depositpaid, bookingdates
    };

    expectSchemaInvalid(BookingSchema, invalidBooking);
  });
});
