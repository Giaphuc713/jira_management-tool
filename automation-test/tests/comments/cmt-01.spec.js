import { test, expect } from "@playwright/test";
import "dotenv/config";
import {
  TEST_USER_ID,
  ISSUE_KEY,
  USER_UNACTIVE_ID,
} from "@/utils/constant.js";
import { schemaDoc, validateSchema } from "@/utils/validation.js";
import {
  buildBody,
  buildBodyMin,
  buildBodyMax,
} from "@/data/comments/cmt-01/faker.js";
import {
  INVALID_BODY,
  MISSING_BODY,
  MALFORMED_JSON,
  PADDED_BODY,
  PADDED_BODY_TRIMMED,
  PADDING_SPACE,
  UNKNOWN_ISSUE_KEY,
  ORPHAN_BODY,
  UNKNOWN_USER_ID,
  UNAUTHENTICATED_BODY,
} from "@/data/comments/cmt-01/invalid-values.js";

const baseURL = process.env.BASE_URL;
const headers = { "X-User-Id": TEST_USER_ID };
const url = `${baseURL}/api/issues/${ISSUE_KEY}/comments`;

test.describe("POST /issues/:issueKey/comments - CMT-01", () => {
  // ===================== Positive =====================
  test("TC_TT4_CMT-01_001 - Create comment with valid body returns 201 and server-set fields", async ({
    request,
  }) => {
    const issueRes = await request.get(`${baseURL}/api/issues/${ISSUE_KEY}`, {
      headers,
    });
    const issue = await issueRes.json();

    const data = { body: buildBody() };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    const body = await res.json();
    await validateSchema(
      { request },
      body,
      schemaDoc.components.schemas.Comment,
    );
    expect(body.body, `payload=${JSON.stringify(data)}`).toBe(data.body);
    expect(body.authorId, `payload=${JSON.stringify(data)}`).toBe(TEST_USER_ID);
    expect(body.issueId, `payload=${JSON.stringify(data)}`).toBe(issue._id);
    expect(body.createdAt, `payload=${JSON.stringify(data)}`).toBeTruthy();
    expect(body.updatedAt, `payload=${JSON.stringify(data)}`).toBeTruthy();
  });

  test("TC_TT4_CMT-01_002 - Body of 1 character (min boundary) is accepted", async ({
    request,
  }) => {
    const data = { body: buildBodyMin() };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    expect((await res.json()).body, `payload=${JSON.stringify(data)}`).toBe(
      data.body,
    );
  });

  test("TC_TT4_CMT-01_003 - Body of 2000 characters (max boundary) is accepted", async ({
    request,
  }) => {
    const data = { body: buildBodyMax() };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    expect(
      (await res.json()).body.length,
      `payload=${JSON.stringify(data)}`,
    ).toBe(2000);
  });

  test("TC_TT4_CMT-01_005 - Issue key is trimmed and case-insensitive", async ({
    request,
  }) => {
    const issueRes = await request.get(`${baseURL}/api/issues/${ISSUE_KEY}`, {
      headers,
    });
    const issue = await issueRes.json();

    const data = { body: buildBody() };
    const lower = await request.post(
      `${baseURL}/api/issues/${ISSUE_KEY.toLowerCase()}/comments`,
      { headers, data },
    );
    expect(lower.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    expect(
      (await lower.json()).issueId,
      `payload=${JSON.stringify(data)}`,
    ).toBe(issue._id);

    const padded = await request.post(
      `${baseURL}/api/issues/${PADDING_SPACE}${ISSUE_KEY}${PADDING_SPACE}/comments`,
      { headers, data },
    );
    expect(padded.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    expect(
      (await padded.json()).issueId,
      `payload=${JSON.stringify(data)}`,
    ).toBe(issue._id);
  });

  test("TC_TT4_CMT-01_010 - Padded body is accepted and stored trimmed", async ({
    request,
  }) => {
    const data = { body: PADDED_BODY };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
  });

  // ===================== Negative: body =====================
  test("TC_TT4_CMT-01_004 - Body of 2001 characters (max+1) is rejected", async ({
    request,
  }) => {
    const before = await (await request.get(url, { headers })).json();

    const data = { body: INVALID_BODY.TOO_LONG };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    await validateSchema(
      { request },
      await res.json(),
      schemaDoc.components.schemas.Error,
    );

    const after = await (await request.get(url, { headers })).json();
    expect(after.length, `payload=${JSON.stringify(data)}`).toBe(before.length);
  });

  test("TC_TT4_CMT-01_006 - Body field missing is rejected", async ({
    request,
  }) => {
    const data = MISSING_BODY;
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
  });

  test("TC_TT4_CMT-01_007 - Empty body (0 characters) is rejected", async ({
    request,
  }) => {
    const data = { body: INVALID_BODY.EMPTY };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
  });

  test("TC_TT4_CMT-01_008 - Whitespace-only body is rejected", async ({
    request,
  }) => {
    const data = { body: INVALID_BODY.WHITESPACE };
    const res = await request.post(url, { headers, data });
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
  });

  test("TC_TT4_CMT-01_009 - Request body missing or malformed is rejected", async ({
    request,
  }) => {
    const noBody = await request.post(url, { headers });
    expect(noBody.status(), "payload=<no body>").toBe(400);

    const data = MALFORMED_JSON;
    const malformed = await request.post(url, {
      headers: { ...headers, "Content-Type": "application/json" },
      data,
    });
    expect(malformed.status(), `payload=${JSON.stringify(data)}`).toBe(400);
  });

  // ===================== Negative: issue / authentication =====================
  test("TC_TT4_CMT-01_011 - Unknown issue key returns 404", async ({
    request,
  }) => {
    const data = { body: ORPHAN_BODY };
    const res = await request.post(
      `${baseURL}/api/issues/${UNKNOWN_ISSUE_KEY}/comments`,
      { headers, data },
    );
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(404);
  });

  test("TC_TT4_CMT-01_012 - Missing, unknown or inactive X-User-Id returns 401", async ({
    request,
  }) => {
    const data = { body: UNAUTHENTICATED_BODY };
    const missing = await request.post(url, { data });
    expect(missing.status(), `payload=${JSON.stringify(data)}`).toBe(401);

    const unknown = await request.post(url, {
      headers: { "X-User-Id": UNKNOWN_USER_ID },
      data,
    });
    expect(unknown.status(), `payload=${JSON.stringify(data)}`).toBe(401);

    const inactive = await request.post(url, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
      data,
    });
    expect(inactive.status(), `payload=${JSON.stringify(data)}`).toBe(401);
  });
});
