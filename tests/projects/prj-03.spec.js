import { test, expect } from "@playwright/test";
import "dotenv/config";
import {
  TEST_USER_ID,
  MEMBER_ID,
  MEMBER_ID_2,
  USER_UNACTIVE_ID,
} from "@/utilities/constant.js";
import { schemaDoc, validateSchema } from "@/utilities/validation.js";
import {
  buildProject,
  buildMissingKey,
  keyAsLower,
  keyPadded,
} from "@/data-test/projects/prj-03/faker.js";
import { UNKNOWN_USER_ID } from "@/data-test/projects/prj-03/invalid-values.js";

const baseURL = process.env.BASE_URL;
const url = `${baseURL}/api/projects`;
const headers = { "X-User-Id": TEST_USER_ID };

// project created by beforeEach (caller TEST_USER_ID is Admin) -> removed in afterEach
let project;

test.describe("GET /projects/:key - PRJ-03", () => {
  test.beforeEach(async ({ request }) => {
    project = buildProject();
    const res = await request.post(url, { headers, data: project });
    expect(res.status(), `payload=${JSON.stringify(project)}`).toBe(201);
  });

  test.afterEach(async ({ request }) => {
    await request.delete(`${url}/${project.key}`, { headers });
  });

  // ===================== Positive =====================
  test("TC_TT2_PRJ-03_001 - Admin gets project with populated members", async ({
    request,
  }) => {
    await request.post(`${url}/${project.key}/members`, {
      headers,
      data: { userId: MEMBER_ID, role: "Member" },
    });
    await request.post(`${url}/${project.key}/members`, {
      headers,
      data: { userId: MEMBER_ID_2, role: "Viewer" },
    });
    const res = await request.get(`${url}/${project.key}`, { headers });
    expect(res.status()).toBe(200);
    const body = await res.json();
    await validateSchema(
      { request },
      body,
      schemaDoc.components.schemas.ProjectDetail,
    );

    expect(body.members).toHaveLength(3);
  });

  test("TC_TT2_PRJ-03_002 - Key in lower case is resolved (case-insensitive)", async ({
    request,
  }) => {
    const res = await request.get(`${url}/${keyAsLower(project.key)}`, {
      headers,
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.key).toBe(project.key);
  });

  test("TC_TT2_PRJ-03_003 - Key with surrounding spaces is trimmed", async ({
    request,
  }) => {
    const res = await request.get(`${url}/${keyPadded(project.key)}`, {
      headers,
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.key).toBe(project.key);
  });

  test("TC_TT2_PRJ-03_004 - Member and Viewer can read the project (role x operation)", async ({
    request,
  }) => {
    await request.post(`${url}/${project.key}/members`, {
      headers,
      data: { userId: MEMBER_ID, role: "Member" },
    });
    await request.post(`${url}/${project.key}/members`, {
      headers,
      data: { userId: MEMBER_ID_2, role: "Viewer" },
    });
    const asMember = await request.get(`${url}/${project.key}`, {
      headers: { "X-User-Id": MEMBER_ID },
    });
    expect(asMember.status()).toBe(200);
    const asViewer = await request.get(`${url}/${project.key}`, {
      headers: { "X-User-Id": MEMBER_ID_2 },
    });
    expect(asViewer.status()).toBe(200);
    const body = await asViewer.json();
    await validateSchema(
      { request },
      body,
      schemaDoc.components.schemas.ProjectDetail,
    );
  });

  // ===================== Negative: not found / not a member =====================
  test("TC_TT2_PRJ-03_005 - Non-existent project returns 404", async ({
    request,
  }) => {
    const res = await request.get(`${url}/${buildMissingKey()}`, { headers });
    expect(res.status()).toBe(404);
    const body = await res.json();
    await validateSchema({ request }, body, schemaDoc.components.schemas.Error);
  });

  test("TC_TT2_PRJ-03_006 - Caller who is not a member gets 404", async ({
    request,
  }) => {
    const res = await request.get(`${url}/${project.key}`, {
      headers: { "X-User-Id": MEMBER_ID },
    });
    expect(res.status()).toBe(404);
    const body = await res.json();
    await validateSchema({ request }, body, schemaDoc.components.schemas.Error);
  });

  // ===================== Negative: authentication =====================
  test("TC_TT2_PRJ-03_007 - Missing X-User-Id returns 401", async ({
    request,
  }) => {
    const res = await request.get(`${url}/${project.key}`);
    expect(res.status()).toBe(401);
  });

  test("TC_TT2_PRJ-03_008 - Unknown X-User-Id returns 401", async ({
    request,
  }) => {
    const res = await request.get(`${url}/${project.key}`, {
      headers: { "X-User-Id": UNKNOWN_USER_ID },
    });
    expect(res.status()).toBe(401);
  });

  test("TC_TT2_PRJ-03_009 - Inactive user returns 401", async ({ request }) => {
    const res = await request.get(`${url}/${project.key}`, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
    });
    expect(res.status()).toBe(401);
  });
});
