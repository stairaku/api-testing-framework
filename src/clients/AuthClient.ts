import { APIRequestContext, APIResponse } from '@playwright/test';

export class AuthClient {
  constructor(private request: APIRequestContext) {}

  async login(username: string, password: string): Promise<APIResponse> {
    return await this.request.post('/auth/login', {
      data: {
        username,
        password,
      },
    });
  }
}