import { request, APIRequestContext } from '@playwright/test';

export const MOCK_API_URL = 'http://localhost:3001';

export async function createApiContext(): Promise<APIRequestContext> {
  return await request.newContext({
    baseURL: MOCK_API_URL,
    extraHTTPHeaders: {
      'Content-Type': 'application/json'
    }
  });
}
