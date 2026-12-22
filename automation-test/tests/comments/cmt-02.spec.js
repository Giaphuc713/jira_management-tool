import { test, expect } from "@playwright/test";
import "dotenv/config";
import { TEST_USER_ID, USER_UNACTIVE_ID } from "@/utils/constant.js";
import { schemaDoc, validateSchema } from "@/utils/validation.js";
import {
  buildProjectKey,
  buildIssueRequiredOnly,
  buildBody,
} from "@/data/comments/cmt-02/faker.js";
import {
  UNKNOWN_ISSUE_KEY,
  PADDING_SPACE,
  UNKNOWN_USER_ID,
} from "@/data/comments/cmt-02/invalid-values.js";

const baseURL = process.env.BASE_URL;
const headers = { "X-User-Id": TEST_USER_ID };
let projectKey;
let issueWithComments;
let issueNoComments;
let bodies;

test.describe("GET /issues/:issueKey/comments - CMT-02", () => {
  // Admin (TEST_USER_ID) creates a project with 2 issues:
  // one with comments C1, C2, C3 (in order) and one without comments.
  test.beforeAll(async ({ request }) => {
    projectKey = buildProjectKey();
    const project = await request.post(`${baseURL}/api/projects`, {
      headers,
      data: {
        key: projectKey,
        name: "PROJECT_TEST_COMMENT",
        description: "PROJECT_TEST_COMMENT",
      },
    });
    expect(project.status()).toBe(201);

    const issueA = await request.post(
      `${baseURL}/api/projects/${projectKey}/issues`,
      { headers, data: buildIssueRequiredOnly() },
    );
    expect(issueA.status()).toBe(201);
    issueWithComments = await issueA.json();

    const issueB = await request.post(
      `${baseURL}/api/projects/${projectKey}/issues`,
      { headers, data: buildIssueRequiredOnly() },
    );
    expect(issueB.status()).toBe(201);
    issueNoComments = await issueB.json();

    bodies = [buildBody(), buildBody(), buildBody()];
    const c1 = await request.post(
      `${baseURL}/api/issues/${issueWithComments.key}/comments`,
      { headers, data: { body: bodies[0] } },
    );
    expect(c1.status()).toBe(201);
    await new Promise((resolve) => setTimeout(resolve, 50));
    const c2 = await request.post(
      `${baseURL}/api/issues/${issueWithComments.key}/comments`,
      { headers, data: { body: bodies[1] } },
    );
    expect(c2.status()).toBe(201);
    await new Promise((resolve) => setTimeout(resolve, 50));
    const c3 = await request.post(
      `${baseURL}/api/issues/${issueWithComments.key}/comments`,
      { headers, data: { body: bodies[2] } },
    );
    expect(c3.status()).toBe(201);
  });

  test.afterAll(async ({ request }) => {
    const response = await request.delete(
      `${baseURL}/api/projects/${projectKey}`,
      { headers },
    );
    expect(response.status()).toBe(204);
  });

  // ===================== Positive =====================
  test("TC_TT4_CMT-02_001 - List returns comments oldest first", async ({
    request,
  }) => {
    const res = await request.get(
      `${baseURL}/api/issues/${issueWithComments.key}/comments`,
      { headers },
    );
    const payload = `payload=${JSON.stringify({ issueKey: issueWithComments.key, bodies })}`;
    expect(res.status(), payload).toBe(200);
    const comments = await res.json();
    expect(comments.length, payload).toBe(3);
    await validateSchema(
      { request },
      comments[0],
      schemaDoc.components.schemas.Comment,
    );
    expect(
      comments.map((c) => c.body),
      payload,
    ).toEqual(bodies);
    expect(Date.parse(comments[0].createdAt), payload).toBeLessThan(
      Date.parse(comments[1].createdAt),
    );
    expect(Date.parse(comments[1].createdAt), payload).toBeLessThan(
      Date.parse(comments[2].createdAt),
    );
  });

  test("TC_TT4_CMT-02_002 - Issue without comments returns empty array", async ({
    request,
  }) => {
    const res = await request.get(
      `${baseURL}/api/issues/${issueNoComments.key}/comments`,
      { headers },
    );
    const payload = `payload=${JSON.stringify({ issueKey: issueNoComments.key })}`;
    expect(res.status(), payload).toBe(200);
    expect(await res.json(), payload).toEqual([]);
  });

  test("TC_TT4_CMT-02_004 - Issue key is trimmed and case-insensitive", async ({
    request,
  }) => {
    const key = issueWithComments.key;
    const exact = await request.get(`${baseURL}/api/issues/${key}/comments`, {
      headers,
    });
    const payload = `payload=${JSON.stringify({ key })}`;
    expect(exact.status(), payload).toBe(200);
    const expected = await exact.json();

    const lower = await request.get(
      `${baseURL}/api/issues/${key.toLowerCase()}/comments`,
      { headers },
    );
    expect(lower.status(), payload).toBe(200);
    expect(await lower.json(), payload).toEqual(expected);

    const padded = await request.get(
      `${baseURL}/api/issues/${PADDING_SPACE}${key}${PADDING_SPACE}/comments`,
      { headers },
    );
    expect(padded.status(), payload).toBe(200);
    expect(await padded.json(), payload).toEqual(expected);
  });

  // ===================== Negative =====================
  test("TC_TT4_CMT-02_003 - Unknown issue key returns 404", async ({
    request,
  }) => {
    const res = await request.get(
      `${baseURL}/api/issues/${UNKNOWN_ISSUE_KEY}/comments`,
      { headers },
    );
    const payload = `payload=${JSON.stringify({ issueKey: UNKNOWN_ISSUE_KEY })}`;
    expect(res.status(), payload).toBe(404);
    await validateSchema(
      { request },
      await res.json(),
      schemaDoc.components.schemas.Error,
    );
  });

  test("TC_TT4_CMT-02_005 - Missing, unknown or inactive X-User-Id returns 401", async ({
    request,
  }) => {
    const url = `${baseURL}/api/issues/${issueWithComments.key}/comments`;

    const missing = await request.get(url);
    expect(missing.status(), "payload=<no X-User-Id>").toBe(401);
    await validateSchema(
      { request },
      await missing.json(),
      schemaDoc.components.schemas.Error,
    );

    const unknown = await request.get(url, {
      headers: { "X-User-Id": UNKNOWN_USER_ID },
    });
    expect(
      unknown.status(),
      `payload=${JSON.stringify({ "X-User-Id": UNKNOWN_USER_ID })}`,
    ).toBe(401);

    const inactive = await request.get(url, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
    });
    expect(
      inactive.status(),
      `payload=${JSON.stringify({ "X-User-Id": USER_UNACTIVE_ID })}`,
    ).toBe(401);
  });
});
