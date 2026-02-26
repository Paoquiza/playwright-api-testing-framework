import { test as apiTest } from './api.fixture.js';
import { VALID_CREDENTIALS } from '../data/auth.js';

type AuthFixtures = {
  token: string;
};

export const test = apiTest.extend<AuthFixtures>({
  token: async ({ authApi }, use) => {
    const token = await authApi.authenticate(VALID_CREDENTIALS);
    await use(token);
  },
});

export { expect } from '@playwright/test';
