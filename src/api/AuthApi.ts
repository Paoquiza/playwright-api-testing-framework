import { BaseApi } from './BaseApi.js';

export class AuthApi extends BaseApi {
  async createToken(credentials: { username: string; password: string }) {
    return this.post('/auth', credentials);
  }

  async authenticate(credentials: { username: string; password: string }): Promise<string> {
    const response = await this.createToken(credentials);
    const body = await response.json();
    return body.token;
  }
}
