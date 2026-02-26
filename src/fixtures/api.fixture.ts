import { test as base } from '@playwright/test';
import { AuthApi } from '../api/AuthApi.js';
import { BookingApi } from '../api/BookingApi.js';

type ApiFixtures = {
  authApi: AuthApi;
  bookingApi: BookingApi;
};

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
});

export { expect } from '@playwright/test';
