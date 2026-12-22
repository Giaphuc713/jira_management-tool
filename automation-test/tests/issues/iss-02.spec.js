import { test, expect } from "@playwright/test";
import "dotenv/config";
import {
  TEST_USER_ID,
  MEMBER_ID,
  MEMBER_ID_2,
  USER_UNACTIVE_ID,
} from "@/utils/constant.js";
import { schemaDoc, validateSchema } from "@/utils/validation.js";
import {
  buildProjectKey,
  buildIssueRequiredOnly,
} from "@/data/issues/iss-02/faker.js";
import {
  UNKNOWN_ISSUE_NUMBER,
  PADDING_SPACE,
  UNKNOWN_USER_ID,
  MALFORMED_KEY,
} from "@/data/issues/iss-02/invalid-values.js";

const baseURL = process.env.BASE_URL;
const headers = { "X-User-Id": TEST_USER_ID };
let key;
let issue;

test.describe("GET /issues/:issueKey - ISS-02", () => {
  // Admin (TEST_USER_ID) creates project + issue, MEMBER_ID_2 is Viewer,
  // MEMBER_ID stays a non-member (same convention as iss-01).
  test.beforeAll(async ({ request }) => {
    key = buildProjectKey();
    const project = await request.post(`${baseURL}/api/projects`, {
      headers,
      data: {
        key,
        name: "PROJECT_TEST_ISSUE",
        description: "PROJECT_TEST_ISSUE",
      },
    });
    expect(project.status()).toBe(201);

    const viewer = await request.post(`${baseURL}/api/projects/${key}/members`, {
      headers,
      data: { userId: MEMBER_ID_2, role: "Viewer" },
    });
    expect(viewer.status()).toBe(201);

    const created = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers, data: buildIssueRequiredOnly() },
    );
    expect(created.status()).toBe(201);
    issue = await created.json();
  });

  test.afterAll(async ({ request }) => {
    const response = await request.delete(`${baseURL}/api/projects/${key}`, {
      headers,
    });
    expect(response.status()).toBe(204);
  });

  // ===================== Positive =====================
  test("TC_TT3_ISS-02_001 - Member gets an issue by exact key", async ({
    request,
  }) => {
    const res = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    await validateSchema({ request }, body, schemaDoc.components.schemas.Issue);
    expect(body.key).toBe(`${key}-1`);
    expect(body.number).toBe(1);
    expect(body.title).toBe(issue.title);
    expect(body.type).toBe(issue.type);
    expect(body.status).toBe("To Do");
    expect(body.priority).toBe("Medium");
    expect(body.reporterId).toBe(TEST_USER_ID);
  });

  test("TC_TT3_ISS-02_002 - Key is case-insensitive and trimmed", async ({
    request,
  }) => {
    const exact = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    expect(exact.status()).toBe(200);
    const exactBody = await exact.json();

    const lower = await request.get(
      `${baseURL}/api/issues/${issue.key.toLowerCase()}`,
      { headers },
    );
    expect(lower.status()).toBe(200);
    expect(await lower.json()).toEqual(exactBody);

    const mixed = await request.get(
      `${baseURL}/api/issues/${issue.key[0].toLowerCase()}${issue.key.slice(1)}`,
      { headers },
    );
    expect(mixed.status()).toBe(200);
    expect(await mixed.json()).toEqual(exactBody);

    const padded = await request.get(
      `${baseURL}/api/issues/${PADDING_SPACE}${issue.key}${PADDING_SPACE}`,
      { headers },
    );
    expect(padded.status()).toBe(200);
    expect(await padded.json()).toEqual(exactBody);
  });

  // ===================== Negative: key =====================
  test("TC_TT3_ISS-02_003 - Unknown key returns 404", async ({ request }) => {
    const res = await request.get(
      `${baseURL}/api/issues/${key}-${UNKNOWN_ISSUE_NUMBER}`,
      { headers },
    );
    expect(res.status()).toBe(404);
    await validateSchema(
      { request },
      await res.json(),
      schemaDoc.components.schemas.Error,
    );
  });

  test("TC_TT3_ISS-02_004 - Access by role/membership (member/viewer 200, non-member 404)", async ({
    request,
  }) => {
    const member = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    expect(member.status()).toBe(200);

    const viewer = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers: { "X-User-Id": MEMBER_ID_2 },
    });
    expect(viewer.status()).toBe(200);

    const nonMember = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers: { "X-User-Id": MEMBER_ID },
    });
    expect(nonMember.status()).toBe(404);
    const nonMemberBody = await nonMember.json();

    const nonMemberUnknown = await request.get(
      `${baseURL}/api/issues/${key}-${UNKNOWN_ISSUE_NUMBER}`,
      { headers: { "X-User-Id": MEMBER_ID } },
    );
    expect(nonMemberUnknown.status()).toBe(404);
    // same response, no existence leak
    expect(await nonMemberUnknown.json()).toEqual(nonMemberBody);
  });

  test("TC_TT3_ISS-02_005 - Missing, unknown or inactive X-User-Id returns 401", async ({
    request,
  }) => {
    const missing = await request.get(`${baseURL}/api/issues/${issue.key}`);
    expect(missing.status()).toBe(401);

    const unknown = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers: { "X-User-Id": UNKNOWN_USER_ID },
    });
    expect(unknown.status()).toBe(401);

    const inactive = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
    });
    expect(inactive.status()).toBe(401);
  });

  test("TC_TT3_ISS-02_006 - Malformed issue key does not cause a server error (observation)", async ({
    request,
  }) => {
    // No expected status defined (Q16): only a 5xx is a defect.
    const zero = await request.get(
      `${baseURL}/api/issues/${MALFORMED_KEY.ZERO}`,
      { headers },
    );
    console.log(`ISS-02_006 ${MALFORMED_KEY.ZERO} -> ${zero.status()}`);
    expect(zero.status()).toBeLessThan(500);

    const text = await request.get(
      `${baseURL}/api/issues/${MALFORMED_KEY.TEXT}`,
      { headers },
    );
    console.log(`ISS-02_006 ${MALFORMED_KEY.TEXT} -> ${text.status()}`);
    expect(text.status()).toBeLessThan(500);

    const huge = await request.get(
      `${baseURL}/api/issues/${MALFORMED_KEY.HUGE_NUMBER}`,
      { headers },
    );
    console.log(`ISS-02_006 ${MALFORMED_KEY.HUGE_NUMBER} -> ${huge.status()}`);
    expect(huge.status()).toBeLessThan(500);
  });
});
