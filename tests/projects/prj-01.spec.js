import { test, expect } from "@playwright/test";
import "dotenv/config";
import {
  TEST_USER_ID,
  USER_UNACTIVE_ID,
} from "../../src/utilities/constant.js";
import { schemaDoc, validateSchema } from "../../src/utilities/validation.js";
import {
  buildKey,
  buildKeyMin,
  buildKeyMax,
  buildName,
  buildNameMin,
  buildNameMax,
  buildDescriptionMax,
  buildProject,
  keyAsLower,
  keyMixedCase,
  keyPadded,
} from "../../src/data-test/projects/prj-01/faker.js";
import {
  INVALID_KEY,
  INVALID_NAME,
  INVALID_DESCRIPTION,
  MALFORMED_JSON_BODY,
  UNKNOWN_USER_ID,
} from "../../src/data-test/projects/prj-01/invalid-values.js";

const baseURL = process.env.BASE_URL;
const url = `${baseURL}/api/projects`;
const headers = { "X-User-Id": TEST_USER_ID };

// keys created by the current test -> removed in afterEach
let createdKeys = [];

test.describe("POST /projects - PRJ-01", () => {
  test.afterEach(async ({ request }) => {
    await Promise.all(
      createdKeys.map((key) => request.delete(`${url}/${key}`, { headers })),
    );
    createdKeys = [];
  });

  // ===================== Positive =====================
  test("TC_TT2_PRJ-01_001 - Create project with valid key, name and description", async ({
    request,
  }) => {
    const data = buildProject();
    await validateSchema(
      { request },
      data,
      schemaDoc.components.schemas.ProjectCreate,
    );
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_002 - Key boundary: 2 letters (minimum) is accepted", async ({
    request,
  }) => {
    const data = {
      key: buildKeyMin(),
      name: buildName(),
    };
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_003 - Key boundary: 10 letters (maximum) is accepted", async ({
    request,
  }) => {
    const data = {
      key: buildKeyMax(),
      name: buildName(),
    };
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_006 - Lower-case key is normalised to upper case", async ({
    request,
  }) => {
    const key = buildKey();
    const name = buildName();
    createdKeys.push(key);
    const res = await request.post(url, {
      headers,
      data: { key: keyAsLower(key), name },
    });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_007 - Key padded with spaces is trimmed", async ({
    request,
  }) => {
    const key = buildKey();
    const name = buildName();
    createdKeys.push(key);
    const res = await request.post(url, {
      headers,
      data: { key: keyPadded(key), name },
    });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_015 - Name boundary: 3 characters (minimum) is accepted", async ({
    request,
  }) => {
    const data = {
      key: buildKey(),
      name: buildNameMin(),
    };
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_016 - Name boundary: 100 characters (maximum) is accepted", async ({
    request,
  }) => {
    const data = {
      key: buildKey(),
      name: buildNameMax(),
    };
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_019 - Name padded with spaces is trimmed", async ({
    request,
  }) => {
    const key = buildKey();
    const name = buildName();
    createdKeys.push(key);
    const res = await request.post(url, {
      headers,
      data: { key, name: `   ${name}   ` },
    });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_020 - Description boundary: 1000 characters (maximum) is accepted", async ({
    request,
  }) => {
    const data = {
      key: buildKey(),
      name: buildName(),
      description: buildDescriptionMax(),
    };
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  test("TC_TT2_PRJ-01_022 - Description is optional", async ({ request }) => {
    const data = {
      key: buildKey(),
      name: buildName(),
    };
    createdKeys.push(data.key);
    const res = await request.post(url, { headers, data });
    expect(res.status()).toBe(201);
  });

  // ===================== Negative: key =====================
  test("TC_TT2_PRJ-01_004 - Key boundary: 1 letter (below minimum) is rejected", async ({
    request,
  }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.TOO_SHORT,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_005 - Key boundary: 11 letters (above maximum) is rejected", async ({
    request,
  }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.TOO_LONG,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_008a - Key containing digits is rejected", async ({
    request,
  }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.WITH_DIGITS,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_008b - Key containing hyphen is rejected", async ({
    request,
  }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.WITH_HYPHEN,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_009 - Empty-string key is rejected", async ({
    request,
  }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.EMPTY,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_010 - Whitespace-only key is rejected", async ({
    request,
  }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.WHITESPACE,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_012 - Null key is rejected", async ({ request }) => {
    const res = await request.post(url, {
      headers,
      data: {
        key: INVALID_KEY.NULL,
        name: buildName(),
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_011 - Missing key is rejected", async ({ request }) => {
    const res = await request.post(url, {
      headers,
      data: { name: buildName() },
    });
    expect(res.status()).toBe(400);
  });

  // ===================== Negative: name =====================
  test("TC_TT2_PRJ-01_013 - Missing name is rejected", async ({ request }) => {
    const key = buildKey();
    const res = await request.post(url, { headers, data: { key } });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_014 - Name boundary: 2 characters (below minimum) is rejected", async ({
    request,
  }) => {
    const key = buildKey();
    const res = await request.post(url, {
      headers,
      data: { key, name: INVALID_NAME.TOO_SHORT },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_017 - Name boundary: 101 characters (above maximum) is rejected", async ({
    request,
  }) => {
    const key = buildKey();
    const res = await request.post(url, {
      headers,
      data: { key, name: INVALID_NAME.TOO_LONG },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_018 - Whitespace-only name is rejected", async ({
    request,
  }) => {
    const key = buildKey();
    const res = await request.post(url, {
      headers,
      data: { key, name: INVALID_NAME.WHITESPACE },
    });
    expect(res.status()).toBe(400);
  });

  // ===================== Negative: description =====================
  test("TC_TT2_PRJ-01_021 - Description boundary: 1001 characters (above maximum) is rejected", async ({
    request,
  }) => {
    const key = buildKey();
    const res = await request.post(url, {
      headers,
      data: {
        key,
        name: buildName(),
        description: INVALID_DESCRIPTION.TOO_LONG,
      },
    });
    expect(res.status()).toBe(400);
  });

  test("TC_TT2_PRJ-01_024 - Duplicate key in lower case is rejected", async ({
    request,
  }) => {
    const key = buildKey();
    const name = buildName();
    createdKeys.push(key);
    const first = await request.post(url, { headers, data: { key, name } });
    expect(first.status()).toBe(201);

    const dup = await request.post(url, {
      headers,
      data: {
        key: keyAsLower(key),
        name: buildName(),
      },
    });
    expect(dup.status()).toBe(409);
  });

  // ===================== Negative: authentication =====================
  test("TC_TT2_PRJ-01_026 - Missing X-User-Id header returns 401", async ({
    request,
  }) => {
    const data = {
      key: buildKey(),
      name: buildName(),
    };
    const res = await request.post(url, { data });
    expect(res.status()).toBe(401);
  });

  test("TC_TT2_PRJ-01_027 - Unknown X-User-Id returns 401", async ({
    request,
  }) => {
    const data = {
      key: buildKey(),
      name: buildName(),
    };
    const res = await request.post(url, {
      headers: { "X-User-Id": UNKNOWN_USER_ID },
      data,
    });
    expect(res.status()).toBe(401);
  });

  test("TC_TT2_PRJ-01_028 - Inactive user returns 401", async ({ request }) => {
    const data = {
      key: buildKey(),
      name: buildName(),
    };
    const res = await request.post(url, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
      data,
    });
    expect(res.status()).toBe(401);
  });
});
