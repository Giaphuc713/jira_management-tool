import { test, expect } from "@playwright/test";
import "dotenv/config";
import { TEST_USER_ID, USER_UNACTIVE_ID } from "@/utils/constant.js";
import { schemaDoc, validateSchema } from "@/utils/validation.js";
import { buildUnknownUserId } from "@/data/users/usr-01/faker.js";
import { NO_HEADERS } from "@/data/users/usr-01/invalid-values.js";

const baseURL = process.env.BASE_URL;
const usersUrl = `${baseURL}/api/users`;
const projectsUrl = `${baseURL}/api/projects`;

test.describe("X-User-Id caller identification - USR-01", () => {
  // ===================== GET /users =====================
  test("TC_TT1_USR-01_001 - Active user passes caller check on GET /users", async ({
    request,
  }) => {
    const headers = { "X-User-Id": TEST_USER_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(200);
  });

  test("TC_TT1_USR-01_002 - Missing X-User-Id is rejected on GET /users", async ({
    request,
  }) => {
    const headers = NO_HEADERS;
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
  });

  test("TC_TT1_USR-01_003 - Unknown X-User-Id is rejected on GET /users", async ({
    request,
  }) => {
    const headers = { "X-User-Id": buildUnknownUserId() };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
  });

  test("TC_TT1_USR-01_004 - Inactive user's X-User-Id is rejected on GET /users", async ({
    request,
  }) => {
    const headers = { "X-User-Id": USER_UNACTIVE_ID };
    const res = await request.get(usersUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
  });

  test("TC_TT1_USR-01_005 - 401 body follows the Error schema", async ({
    request,
  }) => {
    const missingHeaders = NO_HEADERS;
    const missing = await request.get(usersUrl, { headers: missingHeaders });
    expect(missing.status(), `payload=${JSON.stringify(missingHeaders)}`).toBe(
      401,
    );
    await validateSchema(
      { request },
      await missing.json(),
      schemaDoc.components.schemas.Error,
    );

    const unknownHeaders = { "X-User-Id": buildUnknownUserId() };
    const unknown = await request.get(usersUrl, { headers: unknownHeaders });
    expect(unknown.status(), `payload=${JSON.stringify(unknownHeaders)}`).toBe(
      401,
    );
    await validateSchema(
      { request },
      await unknown.json(),
      schemaDoc.components.schemas.Error,
    );

    const inactiveHeaders = { "X-User-Id": USER_UNACTIVE_ID };
    const inactive = await request.get(usersUrl, { headers: inactiveHeaders });
    expect(
      inactive.status(),
      `payload=${JSON.stringify(inactiveHeaders)}`,
    ).toBe(401);
    await validateSchema(
      { request },
      await inactive.json(),
      schemaDoc.components.schemas.Error,
    );
  });

  // ===================== GET /projects =====================
  test("TC_TT1_USR-01_006 - Active user passes caller check on GET /projects", async ({
    request,
  }) => {
    const headers = { "X-User-Id": TEST_USER_ID };
    const res = await request.get(projectsUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(200);
  });

  test("TC_TT1_USR-01_007 - Missing X-User-Id rejected on GET /projects", async ({
    request,
  }) => {
    const headers = NO_HEADERS;
    const res = await request.get(projectsUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
  });

  test("TC_TT1_USR-01_008 - Unknown X-User-Id rejected on GET /projects", async ({
    request,
  }) => {
    const headers = { "X-User-Id": buildUnknownUserId() };
    const res = await request.get(projectsUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
  });

  test("TC_TT1_USR-01_009 - Inactive user's X-User-Id rejected on GET /projects", async ({
    request,
  }) => {
    const headers = { "X-User-Id": USER_UNACTIVE_ID };
    const res = await request.get(projectsUrl, { headers });
    expect(res.status(), `payload=${JSON.stringify(headers)}`).toBe(401);
  });
});
