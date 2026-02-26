export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201, // Note: Restful-Booker returns 200 for create
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const RESPONSE_MESSAGES = {
  CREATED: 'Created',
  NOT_FOUND: 'Not Found',
  BAD_CREDENTIALS: 'Bad credentials',
} as const;

export const PERFORMANCE_THRESHOLDS = {
  FAST: 2000,
  ACCEPTABLE: 5000,
} as const;
