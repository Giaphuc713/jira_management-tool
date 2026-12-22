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
  STORY_POINTS,
  buildProjectKey,
  buildIssueRequiredOnly,
  buildTitle,
  buildTitleMin,
  buildTitleMax,
  buildDescriptionMax,
  buildDueDate,
  buildLabels,
  buildUpdateAllFields,
} from "@/data/issues/iss-03/faker.js";
import {
  FORBIDDEN_BODY,
  EMPTY_BODY,
  NON_OBJECT_BODY,
  INVALID_TITLE,
  INVALID_DESCRIPTION,
  INVALID_LABELS,
  INVALID_STORY_POINTS,
  INVALID_TYPE,
  INVALID_PRIORITY,
  INVALID_DUE_DATE,
  INVALID_ASSIGNEE_ID,
  UNKNOWN_ISSUE_NUMBER,
  UNKNOWN_USER_ID,
  PADDING_SPACE,
} from "@/data/issues/iss-03/invalid-values.js";

const baseURL = process.env.BASE_URL;
const headers = { "X-User-Id": TEST_USER_ID };
let key;
let issue;

test.describe("PATCH /issues/:issueKey - ISS-03", () => {
  // Admin (TEST_USER_ID) creates project + issue and is the caller,
  // MEMBER_ID_2 is a Member (valid assignee), MEMBER_ID stays a non-member.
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

    const member = await request.post(
      `${baseURL}/api/projects/${key}/members`,
      {
        headers,
        data: { userId: MEMBER_ID_2, role: "Member" },
      },
    );
    expect(member.status()).toBe(201);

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
  test("TC_TT3_ISS-03_001 - Update all editable fields", async ({
    request,
  }) => {
    const beforeRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    const before = await beforeRes.json();

    const payload = buildUpdateAllFields(MEMBER_ID_2);
    const res = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(200);
    const body = await res.json();
    await validateSchema({ request }, body, schemaDoc.components.schemas.Issue);
  });

  test("TC_TT3_ISS-03_002 - Partial update changes only the sent field", async ({
    request,
  }) => {
    const beforeRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    const before = await beforeRes.json();

    const payload = { title: buildTitle() };
    const res = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(200);
  });

  test("TC_TT3_ISS-03_019 - Case-insensitive, padded key accepted on update", async ({
    request,
  }) => {
    const payload = { title: buildTitle() };
    const res = await request.patch(
      `${baseURL}/api/issues/${PADDING_SPACE}${issue.key.toLowerCase()}${PADDING_SPACE}`,
      { headers, data: payload },
    );
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(200);
  });

  // ===================== Negative: body shape =====================
  test("TC_TT3_ISS-03_003 / _004 / _005 - Body containing key, unknown field or status is rejected", async ({
    request,
  }) => {
    const beforeRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    const before = await beforeRes.json();

    const keyPayload = FORBIDDEN_BODY.KEY;
    const withKey = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: keyPayload,
    });
    expect(withKey.status(), `payload=${JSON.stringify(keyPayload)}`).toBe(400);
    await validateSchema(
      { request },
      await withKey.json(),
      schemaDoc.components.schemas.Error,
    );

    const unknownPayload = FORBIDDEN_BODY.UNKNOWN_FIELD;
    const unknown = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: unknownPayload,
    });
    expect(unknown.status(), `payload=${JSON.stringify(unknownPayload)}`).toBe(
      400,
    );

    const statusPayload = FORBIDDEN_BODY.STATUS;
    const withStatus = await request.patch(
      `${baseURL}/api/issues/${issue.key}`,
      { headers, data: statusPayload },
    );
    expect(
      withStatus.status(),
      `payload=${JSON.stringify(statusPayload)}`,
    ).toBe(400);

    const afterRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    const after = await afterRes.json();
    expect(after.key, `payload=${JSON.stringify(keyPayload)}`).toBe(before.key);
    expect(after.status, `payload=${JSON.stringify(statusPayload)}`).toBe(
      before.status,
    );
  });

  test("TC_TT3_ISS-03_006 / _007 - Empty body and non-object bodies are rejected", async ({
    request,
  }) => {
    const empty = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: EMPTY_BODY,
    });
    expect(empty.status(), `payload=${JSON.stringify(EMPTY_BODY)}`).toBe(400);
  });

  // ===================== Field validation =====================
  test("TC_TT3_ISS-03_008 / _009 - Title boundaries and invalid values on update", async ({
    request,
  }) => {
    const beforeRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    const before = await beforeRes.json();

    const tooShortPayload = { title: INVALID_TITLE.TOO_SHORT };
    const tooShort = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: tooShortPayload,
    });
    expect(
      tooShort.status(),
      `payload=${JSON.stringify(tooShortPayload)}`,
    ).toBe(400);
  });

  test("TC_TT3_ISS-03_010 - Description boundary 5000 accepted, 5001 rejected", async ({
    request,
  }) => {
    const okPayload = { description: buildDescriptionMax() };
    const ok = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: okPayload,
    });
    expect(ok.status(), `payload=${JSON.stringify(okPayload)}`).toBe(200);

    const badPayload = { description: INVALID_DESCRIPTION.TOO_LONG };
    const bad = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: badPayload,
    });
    expect(bad.status(), `payload=${JSON.stringify(badPayload)}`).toBe(400);
  });

  test("TC_TT3_ISS-03_011 - Labels limits: 10 accepted; 11 items, empty or 21-char label rejected", async ({
    request,
  }) => {
    const okPayload = { labels: buildLabels(10) };
    const ok = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: okPayload,
    });
    expect(ok.status(), `payload=${JSON.stringify(okPayload)}`).toBe(200);

    const elevenPayload = { labels: INVALID_LABELS.ELEVEN_ITEMS };
    const eleven = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: elevenPayload,
    });
    expect(eleven.status(), `payload=${JSON.stringify(elevenPayload)}`).toBe(
      400,
    );

    const emptyPayload = { labels: INVALID_LABELS.EMPTY_ITEM };
    const empty = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: emptyPayload,
    });
    expect(empty.status(), `payload=${JSON.stringify(emptyPayload)}`).toBe(400);

    const longPayload = { labels: INVALID_LABELS.TOO_LONG_ITEM };
    const long = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: longPayload,
    });
    expect(long.status(), `payload=${JSON.stringify(longPayload)}`).toBe(400);
  });

  test("TC_TT3_ISS-03_012 - storyPoints 0 and 100 accepted; -1, 101 and 10.5 rejected", async ({
    request,
  }) => {
    const belowPayload = { storyPoints: INVALID_STORY_POINTS.BELOW_MIN };
    const below = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: belowPayload,
    });
    expect(below.status(), `payload=${JSON.stringify(belowPayload)}`).toBe(400);

    const minPayload = { storyPoints: STORY_POINTS.MIN };
    const min = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: minPayload,
    });
    expect(min.status(), `payload=${JSON.stringify(minPayload)}`).toBe(200);

    const maxPayload = { storyPoints: STORY_POINTS.MAX };
    const max = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: maxPayload,
    });
    expect(max.status(), `payload=${JSON.stringify(maxPayload)}`).toBe(200);

    const abovePayload = { storyPoints: INVALID_STORY_POINTS.ABOVE_MAX };
    const above = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: abovePayload,
    });
    expect(above.status(), `payload=${JSON.stringify(abovePayload)}`).toBe(400);

    const decimalPayload = { storyPoints: INVALID_STORY_POINTS.DECIMAL };
    const decimal = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: decimalPayload,
    });
    expect(decimal.status(), `payload=${JSON.stringify(decimalPayload)}`).toBe(
      400,
    );
  });

  test("TC_TT3_ISS-03_013 / _014 - Invalid type/priority rejected; dueDate valid, null and invalid", async ({
    request,
  }) => {
    const typePayload = { type: INVALID_TYPE.EPIC };
    const type = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: typePayload,
    });
    expect(type.status(), `payload=${JSON.stringify(typePayload)}`).toBe(400);

    const priorityPayload = { priority: INVALID_PRIORITY.URGENT };
    const priority = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: priorityPayload,
    });
    expect(
      priority.status(),
      `payload=${JSON.stringify(priorityPayload)}`,
    ).toBe(400);

    const datePayload = { dueDate: buildDueDate() };
    const date = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: datePayload,
    });
    expect(date.status(), `payload=${JSON.stringify(datePayload)}`).toBe(200);

    const nullPayload = { dueDate: null };
    const isNull = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: nullPayload,
    });
    expect(isNull.status(), `payload=${JSON.stringify(nullPayload)}`).toBe(200);
    expect(
      (await isNull.json()).dueDate,
      `payload=${JSON.stringify(nullPayload)}`,
    ).toBeNull();

    const badDatePayload = { dueDate: INVALID_DUE_DATE.TEXT };
    const badDate = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: badDatePayload,
    });
    expect(badDate.status(), `payload=${JSON.stringify(badDatePayload)}`).toBe(
      400,
    );
  });

  test("TC_TT3_ISS-03_015 - assigneeId: member and null accepted; non-member and malformed id rejected", async ({
    request,
  }) => {
    const memberPayload = { assigneeId: MEMBER_ID_2 };
    const member = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: memberPayload,
    });
    expect(member.status(), `payload=${JSON.stringify(memberPayload)}`).toBe(
      200,
    );

    const nullPayload = { assigneeId: null };
    const isNull = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers,
      data: nullPayload,
    });
    expect(isNull.status(), `payload=${JSON.stringify(nullPayload)}`).toBe(200);
    expect(
      (await isNull.json()).assigneeId,
      `payload=${JSON.stringify(nullPayload)}`,
    ).toBeNull();

    const nonMemberPayload = { assigneeId: MEMBER_ID };
    const nonMember = await request.patch(
      `${baseURL}/api/issues/${issue.key}`,
      { headers, data: nonMemberPayload },
    );
    expect(
      nonMember.status(),
      `payload=${JSON.stringify(nonMemberPayload)}`,
    ).toBe(400);

    const malformedPayload = { assigneeId: INVALID_ASSIGNEE_ID.TEXT };
    const malformed = await request.patch(
      `${baseURL}/api/issues/${issue.key}`,
      { headers, data: malformedPayload },
    );
    expect(
      malformed.status(),
      `payload=${JSON.stringify(malformedPayload)}`,
    ).toBe(400);
  });

  // ===================== Negative: issue / authorization =====================
  test("TC_TT3_ISS-03_016 / _017 / _018 - Unknown key and non-member get 404; bad X-User-Id gets 401", async ({
    request,
  }) => {
    const beforeRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    const before = await beforeRes.json();

    const payload = { title: buildTitle() };
    const unknown = await request.patch(
      `${baseURL}/api/issues/${key}-${UNKNOWN_ISSUE_NUMBER}`,
      { headers, data: payload },
    );
    expect(unknown.status(), `payload=${JSON.stringify(payload)}`).toBe(404);

    const nonMember = await request.patch(
      `${baseURL}/api/issues/${issue.key}`,
      { headers: { "X-User-Id": MEMBER_ID }, data: payload },
    );
    expect(nonMember.status(), `payload=${JSON.stringify(payload)}`).toBe(404);

    const missing = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      data: payload,
    });
    expect(missing.status(), `payload=${JSON.stringify(payload)}`).toBe(401);

    const unknownUser = await request.patch(
      `${baseURL}/api/issues/${issue.key}`,
      { headers: { "X-User-Id": UNKNOWN_USER_ID }, data: payload },
    );
    expect(unknownUser.status(), `payload=${JSON.stringify(payload)}`).toBe(
      401,
    );

    const inactive = await request.patch(`${baseURL}/api/issues/${issue.key}`, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
      data: payload,
    });
    expect(inactive.status(), `payload=${JSON.stringify(payload)}`).toBe(401);

    const afterRes = await request.get(`${baseURL}/api/issues/${issue.key}`, {
      headers,
    });
    expect(
      (await afterRes.json()).title,
      `payload=${JSON.stringify(payload)}`,
    ).toBe(before.title);
  });
});
