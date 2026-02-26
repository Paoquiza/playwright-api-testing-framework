import { test, expect } from '../../src/fixtures/api.fixture.js';
import { DATA_VARIANTS } from '../../src/data/bookings.js';
import { BookingWithIdSchema } from '../../src/schemas/booking.schema.js';
import { HTTP_STATUS } from '../../src/data/messages.js';
import { expectSchemaValid } from '../../src/utils/assertions.js';

test.describe('Booking - Data Variants @regression', () => {
  test('should handle special characters in names', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(DATA_VARIANTS.special_characters);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingWithIdSchema, body);
    expect(validated.booking.firstname).toBe(DATA_VARIANTS.special_characters.firstname);
    expect(validated.booking.lastname).toBe(DATA_VARIANTS.special_characters.lastname);
  });

  test('should handle long names', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(DATA_VARIANTS.long_names);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingWithIdSchema, body);
    expect(validated.booking.firstname).toBe(DATA_VARIANTS.long_names.firstname);
  });

  test('should handle zero price', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(DATA_VARIANTS.zero_price);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(body.booking.totalprice).toBe(0);
  });

  test('should handle very high price', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(DATA_VARIANTS.high_price);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(body.booking.totalprice).toBe(DATA_VARIANTS.high_price.totalprice);
  });

  test('should handle same-day checkin/checkout', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(DATA_VARIANTS.same_day);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    expect(body.booking.bookingdates.checkin).toBe(DATA_VARIANTS.same_day.bookingdates.checkin);
    expect(body.booking.bookingdates.checkout).toBe(DATA_VARIANTS.same_day.bookingdates.checkout);
  });

  test('should handle far future dates', async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(DATA_VARIANTS.far_future);

    expect(response.status()).toBe(HTTP_STATUS.OK);
    const body = await response.json();
    const validated = expectSchemaValid(BookingWithIdSchema, body);
    expect(validated.booking.firstname).toBe(DATA_VARIANTS.far_future.firstname);
  });
});
