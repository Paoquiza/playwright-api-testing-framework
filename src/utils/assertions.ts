import { expect } from '@playwright/test';
import { ZodSchema, ZodError } from 'zod';

export function validateSchema<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const error = result.error as ZodError;
    const issues = error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error(`Schema validation failed:\n${issues}`);
  }
  return result.data;
}

export function expectSchemaValid<T>(schema: ZodSchema<T>, data: unknown): T {
  try {
    return validateSchema(schema, data);
  } catch (error) {
    expect(false, (error as Error).message).toBe(true);
    throw error; // unreachable but needed for TS
  }
}

export function expectSchemaInvalid(schema: ZodSchema, data: unknown): void {
  const result = schema.safeParse(data);
  expect(result.success, 'Expected schema validation to fail').toBe(false);
}
