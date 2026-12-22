import { test, expect } from "@playwright/test";
import "dotenv/config";
import {
  TEST_USER_ID,
  MEMBER_ID,
  USER_UNACTIVE_ID,
} from "@/utils/constant.js";
import { schemaDoc, validateSchema } from "@/utils/validation.js";
import {
  buildProjectKey,
  buildType,
  buildTitle,
  buildTitleMin,
  buildTitleMax,
  buildDescriptionMax,
  buildIssueRequiredOnly,
} from "@/data/issues/iss-01/faker.js";
import {
  INVALID_TYPE,
  INVALID_TITLE,
  PADDED_TITLE,
  INVALID_PRIORITY,
  INVALID_DESCRIPTION,
  INVALID_STORY_POINTS,
  UNKNOWN_PROJECT_KEY,
  UNKNOWN_USER_ID,
} from "@/data/issues/iss-01/invalid-values.js";

const baseURL = process.env.BASE_URL;
const headers = { "X-User-Id": TEST_USER_ID };
let key;

test.describe("POST /projects/:key/issues - ISS-01", () => {
  test.beforeAll(async ({ request }) => {
    key = buildProjectKey();
    const response = await request.post(`${baseURL}/api/projects`, {
      headers,
      data: {
        key,
        name: "PROJECT_TEST_ISSUE",
        description: "PROJECT_TEST_ISSUE",
      },
    });
    expect(response.status()).toBe(201);
  });

  test.afterAll(async ({ request }) => {
    const response = await request.delete(`${baseURL}/api/projects/${key}`, {
      headers,
    });
    expect(response.status()).toBe(204);
  });

  // ===================== Positive =====================
  test("TC_TT3_ISS-01_001 - Create issue with only required fields applies defaults", async ({
    request,
  }) => {
    const payload = buildIssueRequiredOnly();
    const res = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(201);
    const body = await res.json();
    await validateSchema({ request }, body, schemaDoc.components.schemas.Issue);
    expect(body.key).toBe(`${key}-${body.number}`);
    expect(body.type).toBe(payload.type);
    expect(body.title).toBe(payload.title);
    expect(body.status).toBe("To Do");
    expect(body.priority).toBe("Medium");
    expect(body.reporterId).toBe(TEST_USER_ID);
    expect(body.assigneeId).toBeNull();
    expect(body.storyPoints).toBeNull();
    expect(body.dueDate).toBeNull();
  });

  test("TC_TT3_ISS-01_002 - Number is highest + 1 and key is unique for consecutive creates", async ({
    request,
  }) => {
    const payload = { type: buildType(), title: buildTitle() };
    const first = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: payload,
    });
    expect(first.status(), `payload=${JSON.stringify(payload)}`).toBe(201);
    const firstBody = await first.json();

    const second = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: payload,
    });
    expect(second.status(), `payload=${JSON.stringify(payload)}`).toBe(201);
    const secondBody = await second.json();

    expect(secondBody.number).toBe(firstBody.number + 1);
    expect(secondBody.key).not.toBe(firstBody.key);
  });

  test("TC_TT3_ISS-01_006 - Title boundaries 3 and 200 characters are accepted; padded title is trimmed", async ({
    request,
  }) => {
    const minPayload = { type: buildType(), title: buildTitleMin() };
    const min = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: minPayload,
    });
    expect(min.status(), `payload=${JSON.stringify(minPayload)}`).toBe(201);

    const maxPayload = { type: buildType(), title: buildTitleMax() };
    const max = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: maxPayload,
    });
    expect(max.status(), `payload=${JSON.stringify(maxPayload)}`).toBe(201);
    expect((await max.json()).title).toBe(maxPayload.title);

    const paddedPayload = { type: buildType(), title: PADDED_TITLE };
    const padded = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: paddedPayload,
    });
    expect(padded.status(), `payload=${JSON.stringify(paddedPayload)}`).toBe(
      201,
    );
    expect((await padded.json()).title).toBe("abc");
  });

  test("TC_TT3_ISS-01_009 - Description boundary 5000 accepted, 5001 rejected", async ({
    request,
  }) => {
    const okPayload = {
      type: buildType(),
      title: buildTitle(),
      description: buildDescriptionMax(),
    };
    const ok = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: okPayload,
    });
    expect(ok.status()).toBe(201);
    expect((await ok.json()).description).toBe(okPayload.description);

    const badPayload = {
      type: buildType(),
      title: buildTitle(),
      description: INVALID_DESCRIPTION.TOO_LONG,
    };
    const bad = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: badPayload,
    });
    expect(bad.status()).toBe(400);
  });

  // ===================== Negative: type / title =====================
  test("TC_TT3_ISS-01_003 - Type missing, null or not in allowed list is rejected", async ({
    request,
  }) => {
    const title = buildTitle();
    const missing = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers, data: { title } },
    );
    expect(missing.status()).toBe(400);

    const isNull = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { title, type: INVALID_TYPE.NULL },
    });
    expect(isNull.status()).toBe(400);

    const epic = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { title, type: INVALID_TYPE.EPIC },
    });
    expect(epic.status()).toBe(400);
    await validateSchema(
      { request },
      await epic.json(),
      schemaDoc.components.schemas.Error,
    );

    const number = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { title, type: INVALID_TYPE.NUMBER },
    });
    expect(number.status()).toBe(400);
  });

  test("TC_TT3_ISS-01_004 - Title missing, null, non-string or empty is rejected", async ({
    request,
  }) => {
    const type = buildType();
    const missing = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers, data: { type } },
    );
    expect(missing.status()).toBe(400);

    const isNull = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title: INVALID_TITLE.NULL },
    });
    expect(isNull.status()).toBe(400);

    const number = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title: INVALID_TITLE.NUMBER },
    });
    expect(number.status()).toBe(400);

    const empty = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title: INVALID_TITLE.EMPTY },
    });
    expect(empty.status()).toBe(400);
  });

  test("TC_TT3_ISS-01_007 - Title boundaries 2 and 201 characters are rejected", async ({
    request,
  }) => {
    const type = buildType();
    const tooShort = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers, data: { type, title: INVALID_TITLE.TOO_SHORT } },
    );
    expect(tooShort.status()).toBe(400);

    const tooLong = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers, data: { type, title: INVALID_TITLE.TOO_LONG } },
    );
    expect(tooLong.status()).toBe(400);
  });

  // ===================== Negative: other fields =====================
  test("TC_TT3_ISS-01_008 - Invalid priority values are rejected", async ({
    request,
  }) => {
    const type = buildType();
    const title = buildTitle();
    const urgent = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title, priority: INVALID_PRIORITY.URGENT },
    });
    expect(urgent.status()).toBe(400);

    const empty = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title, priority: INVALID_PRIORITY.EMPTY },
    });
    expect(empty.status()).toBe(400);

    const number = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title, priority: INVALID_PRIORITY.NUMBER },
    });
    expect(number.status()).toBe(400);
  });

  test("TC_TT3_ISS-01_014 - storyPoints -1 and 101 are rejected", async ({
    request,
  }) => {
    const type = buildType();
    const title = buildTitle();
    const below = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title, storyPoints: INVALID_STORY_POINTS.BELOW_MIN },
    });
    expect(below.status()).toBe(400);

    const above = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: { type, title, storyPoints: INVALID_STORY_POINTS.ABOVE_MAX },
    });
    expect(above.status()).toBe(400);
  });

  // ===================== Negative: project / authorization =====================
  test("TC_TT3_ISS-01_020 - Unknown project returns 404", async ({
    request,
  }) => {
    const payload = buildIssueRequiredOnly();
    const res = await request.post(
      `${baseURL}/api/projects/${UNKNOWN_PROJECT_KEY}/issues`,
      { headers, data: payload },
    );
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(404);
  });

  test("TC_TT3_ISS-01_021 - Non-member caller gets 403", async ({
    request,
  }) => {
    const payload = buildIssueRequiredOnly();
    const res = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers: { "X-User-Id": MEMBER_ID },
      data: payload,
    });
    expect(res.status(), `payload=${JSON.stringify(payload)}`).toBe(403);
  });

  test("TC_TT3_ISS-01_022 - Missing, unknown or inactive X-User-Id returns 401", async ({
    request,
  }) => {
    const payload = buildIssueRequiredOnly();
    const missing = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { data: payload },
    );
    expect(missing.status()).toBe(401);

    const unknown = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers: { "X-User-Id": UNKNOWN_USER_ID }, data: payload },
    );
    expect(unknown.status()).toBe(401);

    const inactive = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers: { "X-User-Id": USER_UNACTIVE_ID }, data: payload },
    );
    expect(inactive.status()).toBe(401);
  });
});
