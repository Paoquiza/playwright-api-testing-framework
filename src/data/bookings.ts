import { Booking } from '../schemas/booking.schema.js';

export const VALID_BOOKINGS: Record<string, Booking> = {
  standard: {
    firstname: 'James',
    lastname: 'Brown',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-06-01',
      checkout: '2025-06-10',
    },
    additionalneeds: 'Breakfast',
  },
  minimal: {
    firstname: 'Jane',
    lastname: 'Doe',
    totalprice: 100,
    depositpaid: false,
    bookingdates: {
      checkin: '2025-07-01',
      checkout: '2025-07-05',
    },
  },
  luxury: {
    firstname: 'Robert',
    lastname: 'Smith',
    totalprice: 500,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-08-15',
      checkout: '2025-08-25',
    },
    additionalneeds: 'Lunch, Dinner, Spa',
  },
};

export const UPDATED_BOOKING: Booking = {
  firstname: 'Updated',
  lastname: 'Guest',
  totalprice: 250,
  depositpaid: true,
  bookingdates: {
    checkin: '2025-09-01',
    checkout: '2025-09-10',
  },
  additionalneeds: 'Late checkout',
};

export const PARTIAL_UPDATE = {
  firstname: 'PartiallyUpdated',
  lastname: 'Name',
};

export const INVALID_BOOKINGS = {
  missing_firstname: {
    lastname: 'Brown',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2025-06-01', checkout: '2025-06-10' },
  },
  missing_dates: {
    firstname: 'James',
    lastname: 'Brown',
    totalprice: 150,
    depositpaid: true,
  },
  empty_body: {},
};

export const DATA_VARIANTS: Record<string, Booking> = {
  special_characters: {
    firstname: "María José",
    lastname: "O'Brien-García",
    totalprice: 200,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-10-01',
      checkout: '2025-10-05',
    },
    additionalneeds: 'Café & croissant',
  },
  long_names: {
    firstname: 'Alexandrinatheodelinda',
    lastname: 'Bartholomewchristopherson',
    totalprice: 300,
    depositpaid: false,
    bookingdates: {
      checkin: '2025-11-01',
      checkout: '2025-11-15',
    },
  },
  zero_price: {
    firstname: 'Free',
    lastname: 'Stay',
    totalprice: 0,
    depositpaid: false,
    bookingdates: {
      checkin: '2025-12-01',
      checkout: '2025-12-02',
    },
  },
  high_price: {
    firstname: 'Premium',
    lastname: 'Guest',
    totalprice: 999999,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-12-20',
      checkout: '2025-12-31',
    },
    additionalneeds: 'Presidential suite, private chef, helicopter transfer',
  },
  same_day: {
    firstname: 'Quick',
    lastname: 'Visit',
    totalprice: 50,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-06-15',
      checkout: '2025-06-15',
    },
  },
  far_future: {
    firstname: 'Future',
    lastname: 'Traveler',
    totalprice: 175,
    depositpaid: false,
    bookingdates: {
      checkin: '2030-01-01',
      checkout: '2030-01-10',
    },
  },
};
