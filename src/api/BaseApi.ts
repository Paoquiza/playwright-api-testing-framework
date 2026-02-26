import { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  protected async get(endpoint: string, options?: { params?: Record<string, string> }) {
    return this.request.get(endpoint, {
      params: options?.params,
    });
  }

  protected async post(
    endpoint: string,
    data?: unknown,
    options?: { headers?: Record<string, string> },
  ) {
    return this.request.post(endpoint, {
      data,
      headers: options?.headers,
    });
  }

  protected async put(
    endpoint: string,
    data: unknown,
    options?: { headers?: Record<string, string> },
  ) {
    return this.request.put(endpoint, {
      data,
      headers: options?.headers,
    });
  }

  protected async patch(
    endpoint: string,
    data: unknown,
    options?: { headers?: Record<string, string> },
  ) {
    return this.request.patch(endpoint, {
      data,
      headers: options?.headers,
    });
  }

  protected async delete(endpoint: string, options?: { headers?: Record<string, string> }) {
    return this.request.delete(endpoint, {
      headers: options?.headers,
    });
  }

  static async getResponseTime(action: () => Promise<APIResponse>): Promise<{
    response: APIResponse;
    duration: number;
  }> {
    const start = Date.now();
    const response = await action();
    const duration = Date.now() - start;
    return { response, duration };
  }
}
