import { test, expect } from "@playwright/test";
import "dotenv/config";
import { TEST_USER_ID, USER_UNACTIVE_ID } from "@/utils/constant.js";
import { schemaDoc, validateSchema } from "@/utils/validation.js";
import {
  buildUnknownUserId,
  SEEDED_USERS_COUNT,
} from "@/data/users/usr-02/faker.js";
import { NO_HEADERS } from "@/data/users/usr-02/invalid-values.js";

const baseURL = process.env.BASE_URL;
const usersUrl = `${baseURL}/api/users`;

test.describe("GET /users - USR-02", () => {
  test("TC_TT1_USR-02_001 - Active caller receives the array of users", async ({
    request,
  }) => {
    const headers = { "X-User-Id": TEST_USER_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body), `payload=${JSON.stringify(headers)}`).toBe(
      true,
    );
    expect(body.length, `payload=${JSON.stringify(headers)}`).toBe(
      SEEDED_USERS_COUNT,
    );
  });

  test("TC_TT1_USR-02_002 - email is lowercase, trimmed and unique", async ({
    request,
  }) => {
    const headers = { "X-User-Id": TEST_USER_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(200);
    const body = await res.json();
    const emails = body.map((u) => u.email);
    expect(
      emails.every(
        (e) =>
          typeof e === "string" && e !== "" && e === e.trim().toLowerCase(),
      ),
      `payload=${JSON.stringify(headers)} emails=${JSON.stringify(emails)}`,
    ).toBe(true);
    expect(
      new Set(emails).size,
      `payload=${JSON.stringify(headers)} emails=${JSON.stringify(emails)}`,
    ).toBe(emails.length);
  });

  test("TC_TT1_USR-02_003 - displayName length within 1-50 and trimmed", async ({
    request,
  }) => {
    const headers = { "X-User-Id": TEST_USER_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(200);
    const body = await res.json();
    const names = body.map((u) => u.displayName);
    expect(
      names.every(
        (n) =>
          typeof n === "string" &&
          n.length >= 1 &&
          n.length <= 50 &&
          n === n.trim(),
      ),
      `payload=${JSON.stringify(headers)} displayNames=${JSON.stringify(names)}`,
    ).toBe(true);
  });

  test("TC_TT1_USR-02_004 - isActive is boolean and timestamps are present", async ({
    request,
  }) => {
    const headers = { "X-User-Id": TEST_USER_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(200);
    const body = await res.json();
    expect(
      body.every((u) => typeof u.isActive === "boolean"),
      `payload=${JSON.stringify(headers)} body=${JSON.stringify(body)}`,
    ).toBe(true);
    expect(
      body.every(
        (u) =>
          !Number.isNaN(Date.parse(u.createdAt)) &&
          !Number.isNaN(Date.parse(u.updatedAt)),
      ),
      `payload=${JSON.stringify(headers)} body=${JSON.stringify(body)}`,
    ).toBe(true);
  });

  test("TC_TT1_USR-02_005 - Missing X-User-Id on GET /users returns 401", async ({
    request,
  }) => {
    const headers = NO_HEADERS;
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
    await validateSchema(
      { request },
      await res.json(),
      schemaDoc.components.schemas.Error,
    );
  });

  test("TC_TT1_USR-02_006 - Unknown X-User-Id on GET /users returns 401", async ({
    request,
  }) => {
    const headers = { "X-User-Id": buildUnknownUserId() };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
    await validateSchema(
      { request },
      await res.json(),
      schemaDoc.components.schemas.Error,
    );
  });

  test("TC_TT1_USR-02_007 - Inactive user on GET /users returns 401", async ({
    request,
  }) => {
    const headers = { "X-User-Id": USER_UNACTIVE_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
    await validateSchema(
      { request },
      await res.json(),
      schemaDoc.components.schemas.Error,
    );
  });
});
