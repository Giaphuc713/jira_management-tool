import { test, expect } from "@playwright/test";
import "dotenv/config";
import { TEST_USER_ID, MEMBER_ID, MEMBER_ID_2 } from "@/utilities/constant.js";
import { schemaDoc, validateSchema } from "@/utilities/validation.js";
import {
  buildProject,
  buildMember,
  buildMissingKey,
  keyAsLower,
  keyPadded,
  ROLE,
} from "@/data-test/projects/prj-04/faker.js";
import {
  INVALID_ROLE,
  INVALID_USER_ID,
} from "@/data-test/projects/prj-04/invalid-values.js";

const baseURL = process.env.BASE_URL;
const url = `${baseURL}/api/projects`;
const headers = { "X-User-Id": TEST_USER_ID };

// project created by beforeEach (caller TEST_USER_ID is Admin) -> removed in afterEach
let project;

test.describe("POST /projects/:key/members - PRJ-04", () => {
  test.beforeEach(async ({ request }) => {
    project = buildProject();
    const res = await request.post(url, { headers, data: project });
    expect(res.status(), `payload=${JSON.stringify(project)}`).toBe(201);
  });

  test.afterEach(async ({ request }) => {
    await request.delete(`${url}/${project.key}`, { headers });
  });

  // ===================== Positive =====================
  test("TC_TT2_PRJ-04_001 - Admin adds a new member with role Viewer", async ({
    request,
  }) => {
    const data = buildMember(MEMBER_ID_2, ROLE.VIEWER);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers,
      data,
    });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    const body = await res.json();
    await validateSchema(
      { request },
      body,
      schemaDoc.components.schemas.ProjectMember,
    );
    expect(body).toEqual(data);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    const added = detailBody.members.find((m) => m.userId._id === MEMBER_ID_2);
    expect(added.role).toBe(ROLE.VIEWER);
  });

  test("TC_TT2_PRJ-04_003 - Admin adds a new member with role Admin", async ({
    request,
  }) => {
    const data = buildMember(MEMBER_ID_2, ROLE.ADMIN);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers,
      data,
    });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    const body = await res.json();
    expect(body).toEqual(data);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    const added = detailBody.members.find((m) => m.userId._id === MEMBER_ID_2);
    expect(added.role).toBe(ROLE.ADMIN);
  });

  test("TC_TT2_PRJ-04_014 - Path key is case-insensitive and trimmed when adding a member", async ({
    request,
  }) => {
    const payload = buildMember(MEMBER_ID_2, ROLE.VIEWER);
    const res = await request.post(
      `${url}/${keyPadded(keyAsLower(project.key))}/members`,
      { headers, data: payload },
    );
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(201);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    const added = detailBody.members.find((m) => m.userId._id === MEMBER_ID_2);
    expect(added.role).toBe(ROLE.VIEWER);
  });

  // ===================== Negative: body validation =====================
  test("TC_TT2_PRJ-04_004 - Role outside the enum is rejected", async ({
    request,
  }) => {
    const payload = buildMember(MEMBER_ID_2, INVALID_ROLE.OUTSIDE_ENUM);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(400);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    expect(detailBody.members).toHaveLength(1);
  });

  test("TC_TT2_PRJ-04_005 - Empty-string role is rejected", async ({
    request,
  }) => {
    const payload = buildMember(MEMBER_ID_2, INVALID_ROLE.EMPTY);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(201);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    expect(detailBody.members).toHaveLength(1);
  });

  test("TC_TT2_PRJ-04_006 - Missing userId is rejected", async ({
    request,
  }) => {
    const payload = { role: ROLE.MEMBER };
    const res = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(400);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    expect(detailBody.members).toHaveLength(1);
  });

  test("TC_TT2_PRJ-04_007 - Malformed userId (not a valid ID) is rejected", async ({
    request,
  }) => {
    const payload = buildMember(INVALID_USER_ID.MALFORMED, ROLE.MEMBER);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(400);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    expect(detailBody.members).toHaveLength(1);
  });

  // ===================== Negative: state / permission =====================
  test("TC_TT2_PRJ-04_009 - Adding an existing member returns 409", async ({
    request,
  }) => {
    const firstPayload = buildMember(MEMBER_ID, ROLE.MEMBER);
    const first = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: firstPayload,
    });
    expect(first.status(), `payload=${JSON.stringify(firstPayload)}`).toBe(201);

    const dupPayload = buildMember(MEMBER_ID, ROLE.VIEWER);
    const dup = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: dupPayload,
    });
    expect(dup.status(), `payload=${JSON.stringify(dupPayload)}`).toBe(409);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    const existing = detailBody.members.filter(
      (m) => m.userId._id === MEMBER_ID,
    );
    expect(existing).toHaveLength(1);
    expect(existing[0].role).toBe(ROLE.MEMBER);
  });

  test("TC_TT2_PRJ-04_010 - Member caller cannot add members (403)", async ({
    request,
  }) => {
    const setupPayload = buildMember(MEMBER_ID, ROLE.MEMBER);
    const setup = await request.post(`${url}/${project.key}/members`, {
      headers,
      data: setupPayload,
    });
    expect(setup.status(), `payload=${JSON.stringify(setupPayload)}`).toBe(201);

    const payload = buildMember(MEMBER_ID_2, ROLE.MEMBER);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers: { "X-User-Id": MEMBER_ID },
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(403);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    expect(detailBody.members).toHaveLength(2);
  });

  test("TC_TT2_PRJ-04_012 - Caller who is not a member gets 404", async ({
    request,
  }) => {
    const payload = buildMember(MEMBER_ID_2, ROLE.MEMBER);
    const res = await request.post(`${url}/${project.key}/members`, {
      headers: { "X-User-Id": MEMBER_ID },
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(404);

    const detail = await request.get(`${url}/${project.key}`, { headers });
    const detailBody = await detail.json();
    expect(detailBody.members).toHaveLength(1);
  });

  test("TC_TT2_PRJ-04_013 - Non-existent project returns 404", async ({
    request,
  }) => {
    const payload = buildMember(MEMBER_ID_2, ROLE.MEMBER);
    const res = await request.post(`${url}/${buildMissingKey()}/members`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(404);
  });

  // ===================== Negative: authentication =====================
  test("TC_TT2_PRJ-04_015 - Missing X-User-Id returns 401", async ({
    request,
  }) => {
    const payload = buildMember(MEMBER_ID_2, ROLE.MEMBER);
    const res = await request.post(`${url}/${project.key}/members`, {
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(401);
  });
});
