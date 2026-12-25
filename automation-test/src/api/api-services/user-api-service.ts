import { expect } from "@playwright/test";
import { UserApiClient } from "@/src/api/api-clients/user-api-client.js";

export class UserService {
  constructor(public client: UserApiClient) {}

  // SYS-01: GET /health
  async getHealthSuccess(userId: string | null) {
    const res = await this.client.getHealth(userId);
    expect(res.status()).toBe(200);
    return res.json();
  }

  // USR-01, USR-02: GET /users
  async getUsersSuccess(userId: string | null) {
    const res = await this.client.getUsers(userId);
    expect(res.status(), `X-User-Id=${userId}`).toBe(200);
    return res.json();
  }

  async getUsersUnauthorized(userId: string | null) {
    const res = await this.client.getUsers(userId);
    expect(res.status(), `X-User-Id=${userId}`).toBe(401);
    return res.json();
  }
}
