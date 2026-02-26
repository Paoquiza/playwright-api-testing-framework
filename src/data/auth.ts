export const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'password123',
};

export const INVALID_CREDENTIALS = {
  wrong_username: { username: 'wronguser', password: 'password123' },
  wrong_password: { username: 'admin', password: 'wrongpassword' },
  empty_username: { username: '', password: 'password123' },
  empty_password: { username: 'admin', password: '' },
  empty_both: { username: '', password: '' },
};
