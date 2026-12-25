import type { APIRequestContext } from "@playwright/test";
import {
  GET_HEALTH_URL,
  GET_USER_URL,
} from "@/src/api/api-endpoints/user-api-endpoint.js";

export class UserApiClient {
  constructor(private request: APIRequestContext) {}

  // SYS-01
  getHealth(userId: string | null) {
    return this.request.get(GET_HEALTH_URL, {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // USR-02
  getUsers(userId: string | null) {
    return this.request.get(GET_USER_URL, {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }
}
