import { test, expect } from "@/src/fixtures/api-fixture.js";
import { TEST_USER_ID } from "@/src/utils/constant.js";
import { schemaDoc, validateSchema } from "@/src/utils/validation.js";
import {
  buildUnknownUserId,
  SEEDED_USERS_COUNT,
} from "@/src/data-factory/user-data-factory.js";

test.describe("GET /health - SYS-01", () => {
  test("TC_TT1_SYS-01_001 - Health check without X-User-Id returns 200 ok", async ({
    userService,
  }) => {
    const body = await userService.getHealthSuccess(null);
    expect(body).toEqual({ status: "ok" });
  });

  test("TC_TT1_SYS-01_002 - Health check with active X-User-Id returns 200 ok", async ({
    userService,
  }) => {
    const body = await userService.getHealthSuccess(TEST_USER_ID);
    expect(body).toEqual({ status: "ok" });
  });

  test("TC_TT1_SYS-01_003 - Health check ignores an unknown X-User-Id", async ({
    userService,
  }) => {
    const body = await userService.getHealthSuccess(buildUnknownUserId());
    expect(body).toEqual({ status: "ok" });
  });

  // Pending Q1: inactive userId chưa có trong data-factory
  test.fixme("TC_TT1_SYS-01_004 - Health check ignores an inactive user's X-User-Id", async () => {});
});

test.describe("X-User-Id caller identification - USR-01", () => {
  // USR-01_002/003/004 trùng request với USR-02_005/006/007 => gộp ở describe USR-02
  test("TC_TT1_USR-01_001 - Active user passes caller check on GET /users", async ({
    userService,
  }) => {
    await userService.getUsersSuccess(TEST_USER_ID);
  });

  // Pending Q1: bước inactive user chưa được cover
  test("TC_TT1_USR-01_005 - 401 body follows the Error schema", async ({
    request,
    userService,
  }) => {
    for (const userId of [null, buildUnknownUserId()]) {
      const body = await userService.getUsersUnauthorized(userId);
      await validateSchema(
        { request },
        body,
        schemaDoc.components.schemas.Error,
      );
    }
  });

  test("TC_TT1_USR-01_006 - Active user passes caller check on GET /projects", async ({
    projectService,
  }) => {
    await projectService.getProjectsSuccess(TEST_USER_ID);
  });

  test("TC_TT1_USR-01_007 - Missing X-User-Id is rejected on GET /projects", async ({
    projectService,
  }) => {
    await projectService.getProjectsUnauthorized(null);
  });

  test("TC_TT1_USR-01_008 - Unknown X-User-Id is rejected on GET /projects", async ({
    projectService,
  }) => {
    await projectService.getProjectsUnauthorized(buildUnknownUserId());
  });

  // Pending Q1
  test.fixme("TC_TT1_USR-01_009 - Inactive user's X-User-Id is rejected on GET /projects", async () => {});
});

test.describe("GET /users - USR-02", () => {
  test("TC_TT1_USR-02_001 - Active caller receives the array of users", async ({
    userService,
  }) => {
    const body = await userService.getUsersSuccess(TEST_USER_ID);
    expect(Array.isArray(body)).toBe(true);
    expect(body).toHaveLength(SEEDED_USERS_COUNT);
  });

  test("TC_TT1_USR-02_002 - email is lowercase, trimmed and unique", async ({
    userService,
  }) => {
    const body = await userService.getUsersSuccess(TEST_USER_ID);
    expect(body.length).toBeGreaterThan(0);
    for (const { email } of body) {
      expect(email).toBeTruthy();
      expect(email).toBe(email.trim().toLowerCase());
    }
    const emails = body.map((u: { email: string }) => u.email);
    expect(new Set(emails).size, `emails=${emails}`).toBe(emails.length);
  });

  test("TC_TT1_USR-02_003 - displayName length within 1-50 and trimmed", async ({
    userService,
  }) => {
    const body = await userService.getUsersSuccess(TEST_USER_ID);
    expect(body.length).toBeGreaterThan(0);
    for (const { displayName } of body) {
      expect(displayName.length).toBeGreaterThanOrEqual(1);
      expect(displayName.length).toBeLessThanOrEqual(50);
      expect(displayName).toBe(displayName.trim());
    }
  });

  test("TC_TT1_USR-02_004 - isActive is boolean and timestamps are present", async ({
    userService,
  }) => {
    const body = await userService.getUsersSuccess(TEST_USER_ID);
    expect(body.length).toBeGreaterThan(0);
    for (const { isActive, createdAt, updatedAt } of body) {
      expect(typeof isActive).toBe("boolean");
      expect(Date.parse(createdAt), `createdAt=${createdAt}`).not.toBeNaN();
      expect(Date.parse(updatedAt), `updatedAt=${updatedAt}`).not.toBeNaN();
    }
  });

  test("TC_TT1_USR-02_005 (USR-01_002) - Missing X-User-Id on GET /users returns 401", async ({
    userService,
  }) => {
    const body = await userService.getUsersUnauthorized(null);
    expect(body).toHaveProperty("error");
  });

  test("TC_TT1_USR-02_006 (USR-01_003) - Unknown X-User-Id on GET /users returns 401", async ({
    userService,
  }) => {
    const body = await userService.getUsersUnauthorized(buildUnknownUserId());
    expect(body).toHaveProperty("error");
  });

  // Pending Q1
  test.fixme("TC_TT1_USR-02_007 (USR-01_004) - Inactive user on GET /users returns 401", async () => {});
});
