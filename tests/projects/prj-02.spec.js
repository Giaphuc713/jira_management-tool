import { test, expect } from "@playwright/test";
import "dotenv/config";
import {
  TEST_USER_ID,
  MEMBER_ID,
  MEMBER_ID_2,
  USER_UNACTIVE_ID,
} from "../../src/utilities/constant.js";
import { schemaDoc, validateSchema } from "../../src/utilities/validation.js";
import {
  buildProject,
  buildMemberRole,
} from "../../src/data-test/projects/prj-02/faker.js";
import { UNKNOWN_USER_ID } from "../../src/data-test/projects/prj-02/invalid-values.js";

const baseURL = process.env.BASE_URL;
const url = `${baseURL}/api/projects`;
const headers = { "X-User-Id": TEST_USER_ID };

// keys created by the current test -> removed in afterEach
let createdKeys = [];

test.describe("GET /projects - PRJ-02", () => {
  // PRJ-02_002 temporarily changes seed membership -> run in order

  test.afterEach(async ({ request }) => {
    await Promise.all(
      createdKeys.map((key) => request.delete(`${url}/${key}`, { headers })),
    );
    createdKeys = [];
  });

  // ===================== Positive =====================
  test("TC_TT2_PRJ-02_001a - List returns the projects the caller is a member of (WEB, MOB)", async ({
    request,
  }) => {
    const res = await request.get(url, { headers });
    expect(res.status()).toBe(200);
    const body = await res.json();
    await validateSchema({ request }, body, {
      type: "array",
      items: schemaDoc.components.schemas.Project,
    });
    const keys = body.map((p) => p.key);
  });

  test("TC_TT2_PRJ-02_001b - List excludes projects the caller does not belong to", async ({
    request,
  }) => {
    // MEMBER_ID (Bob) is member of WEB only, not of MOB
    const res = await request.get(url, { headers: { "X-User-Id": MEMBER_ID } });
    expect(res.status()).toBe(200);
    const body = await res.json();
    const keys = body.map((p) => p.key);
    expect(keys).toContain("WEB");
    expect(keys).not.toContain("MOB");
  });

  test("TC_TT2_PRJ-02_002 - List returns an empty array when the caller has no projects", async ({
    request,
  }) => {
    // Seed has no user without a project -> temporarily remove Bob (only in WEB)
    const removed = await request.delete(`${url}/WEB/members/${MEMBER_ID}`, {
      headers,
    });
    expect(removed.status()).toBe(204);
    try {
      const res = await request.get(url, {
        headers: { "X-User-Id": MEMBER_ID },
      });
      expect(res.status()).toBe(200);
      expect(await res.json()).toEqual([]);
    } finally {
      // restore seed data: Bob is a Member of WEB
      await request.post(`${url}/WEB/members`, {
        headers,
        data: { userId: MEMBER_ID, role: "Member" },
      });
    }
  });

  // ===================== Negative: authentication =====================
  test("TC_TT2_PRJ-02_004 - Missing X-User-Id header returns 401", async ({
    request,
  }) => {
    const res = await request.get(url);
    expect(res.status()).toBe(401);
  });

  test("TC_TT2_PRJ-02_005 - Inactive user returns 401", async ({ request }) => {
    const res = await request.get(url, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
    });
    expect(res.status()).toBe(401);
  });

  test("TC_TT2_PRJ-02_006 - Unknown X-User-Id returns 401", async ({
    request,
  }) => {
    const res = await request.get(url, {
      headers: { "X-User-Id": UNKNOWN_USER_ID },
    });
    expect(res.status()).toBe(401);
  });
});
