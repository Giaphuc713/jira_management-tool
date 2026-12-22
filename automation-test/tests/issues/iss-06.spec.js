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
  FILTER,
  SORT,
  PAGE,
  EXPECTED,
  buildProjectKey,
  buildSeedIssues,
} from "@/data/issues/iss-06/faker.js";
import {
  INVALID_STATUS,
  INVALID_PRIORITY,
  INVALID_TYPE,
  INVALID_SORT,
  INVALID_PAGE_SIZE,
  LABEL_NOT_USED,
  UNKNOWN_PROJECT_KEY,
  UNKNOWN_USER_ID,
} from "@/data/issues/iss-06/invalid-values.js";

const baseURL = process.env.BASE_URL;
const headers = { "X-User-Id": TEST_USER_ID };
const issueListSchema = {
  ...schemaDoc.components.schemas.IssueList,
  components: { schemas: schemaDoc.components.schemas },
};
let key;
let seed;
let newest;

test.describe("GET /projects/:key/issues - ISS-06", () => {
  // Admin (TEST_USER_ID) creates the project and 5 issues, MEMBER_ID_2 is a
  // Member (assignee), MEMBER_ID stays a non-member.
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

    const member = await request.post(`${baseURL}/api/projects/${key}/members`, {
      headers,
      data: { userId: MEMBER_ID_2, role: "Member" },
    });
    expect(member.status()).toBe(201);

    seed = buildSeedIssues(MEMBER_ID_2);
    const bugHigh = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: seed.bugHigh,
    });
    expect(bugHigh.status(), `payload=${JSON.stringify(seed.bugHigh)}`).toBe(201);
    const taskHigh = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: seed.taskHigh,
    });
    expect(taskHigh.status(), `payload=${JSON.stringify(seed.taskHigh)}`).toBe(201);
    const storyMedium = await request.post(
      `${baseURL}/api/projects/${key}/issues`,
      { headers, data: seed.storyMedium },
    );
    expect(storyMedium.status(), `payload=${JSON.stringify(seed.storyMedium)}`).toBe(201);
    const taskLow = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: seed.taskLow,
    });
    expect(taskLow.status(), `payload=${JSON.stringify(seed.taskLow)}`).toBe(201);
    const bugMedium = await request.post(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      data: seed.bugMedium,
    });
    expect(bugMedium.status(), `payload=${JSON.stringify(seed.bugMedium)}`).toBe(201);
    newest = await bugMedium.json();

    const toInProgress = { to: FILTER.STATUS };
    const bugHighBody = await bugHigh.json();
    const t1 = await request.post(
      `${baseURL}/api/issues/${bugHighBody.key}/transitions`,
      { headers, data: toInProgress },
    );
    expect(t1.status(), `payload=${JSON.stringify(toInProgress)}`).toBe(200);
    const taskLowBody = await taskLow.json();
    const t2 = await request.post(
      `${baseURL}/api/issues/${taskLowBody.key}/transitions`,
      { headers, data: toInProgress },
    );
    expect(t2.status(), `payload=${JSON.stringify(toInProgress)}`).toBe(200);
  });

  test.afterAll(async ({ request }) => {
    const response = await request.delete(`${baseURL}/api/projects/${key}`, {
      headers,
    });
    expect(response.status()).toBe(204);
  });

  // ===================== Positive: default & filters =====================
  test("TC_TT3_ISS-06_001 - List without parameters returns defaults, newest first", async ({
    request,
  }) => {
    const res = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    await validateSchema({ request }, body, issueListSchema);
    expect(body.page, `seed=${JSON.stringify(seed)}`).toBe(1);
    expect(body.pageSize, `seed=${JSON.stringify(seed)}`).toBe(PAGE.DEFAULT_SIZE);
    expect(body.total, `seed=${JSON.stringify(seed)}`).toBe(EXPECTED.TOTAL);
    expect(body.items.length, `seed=${JSON.stringify(seed)}`).toBe(EXPECTED.TOTAL);
    expect(body.items[0].key, `seed=${JSON.stringify(seed)}`).toBe(newest.key);
  });

  test("TC_TT3_ISS-06_002 / _003 / _004 - Filter by status, priority and type", async ({
    request,
  }) => {
    const byStatus = { status: FILTER.STATUS };
    const status = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: byStatus,
    });
    expect(status.status(), `payload=${JSON.stringify(byStatus)}`).toBe(200);
    const statusBody = await status.json();
    expect(
      statusBody.items.every((i) => i.status === FILTER.STATUS),
      `payload=${JSON.stringify(byStatus)}`,
    ).toBe(true);
    expect(statusBody.total, `payload=${JSON.stringify(byStatus)}`).toBe(
      EXPECTED.IN_PROGRESS,
    );

    const byPriority = { priority: FILTER.PRIORITY };
    const priority = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: byPriority,
    });
    expect(priority.status(), `payload=${JSON.stringify(byPriority)}`).toBe(200);
    const priorityBody = await priority.json();
    expect(
      priorityBody.items.every((i) => i.priority === FILTER.PRIORITY),
      `payload=${JSON.stringify(byPriority)}`,
    ).toBe(true);
    expect(priorityBody.total, `payload=${JSON.stringify(byPriority)}`).toBe(
      EXPECTED.HIGH,
    );

    const byType = { type: FILTER.TYPE };
    const type = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: byType,
    });
    expect(type.status(), `payload=${JSON.stringify(byType)}`).toBe(200);
    const typeBody = await type.json();
    expect(
      typeBody.items.every((i) => i.type === FILTER.TYPE),
      `payload=${JSON.stringify(byType)}`,
    ).toBe(true);
    expect(typeBody.total, `payload=${JSON.stringify(byType)}`).toBe(EXPECTED.BUG);
  });

  test("TC_TT3_ISS-06_005 - Filter by assigneeId", async ({ request }) => {
    const query = { assigneeId: MEMBER_ID_2 };
    const res = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: query,
    });
    expect(res.status(), `payload=${JSON.stringify(query)}`).toBe(200);
    const body = await res.json();
    expect(
      body.items.every((i) => i.assigneeId === MEMBER_ID_2),
      `payload=${JSON.stringify(query)}`,
    ).toBe(true);
    expect(body.total, `payload=${JSON.stringify(query)}`).toBe(EXPECTED.ASSIGNEE);
  });

  test("TC_TT3_ISS-06_006 - Filter by label", async ({ request }) => {
    const query = { label: FILTER.LABEL };
    const res = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: query,
    });
    expect(res.status(), `payload=${JSON.stringify(query)}`).toBe(200);
    const body = await res.json();
    expect(
      body.items.every((i) => i.labels.includes(FILTER.LABEL)),
      `payload=${JSON.stringify(query)}`,
    ).toBe(true);
    expect(body.total, `payload=${JSON.stringify(query)}`).toBe(
      EXPECTED.LABEL_BACKEND,
    );
  });

  test("TC_TT3_ISS-06_007 - Combined filters satisfy all given conditions", async ({
    request,
  }) => {
    const first = { status: FILTER.STATUS_TODO, priority: FILTER.PRIORITY_MEDIUM };
    const resFirst = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: first,
    });
    expect(resFirst.status(), `payload=${JSON.stringify(first)}`).toBe(200);
    const firstBody = await resFirst.json();
    expect(
      firstBody.items.every(
        (i) =>
          i.status === FILTER.STATUS_TODO &&
          i.priority === FILTER.PRIORITY_MEDIUM,
      ),
      `payload=${JSON.stringify(first)}`,
    ).toBe(true);
    expect(firstBody.total, `payload=${JSON.stringify(first)}`).toBe(
      EXPECTED.TODO_MEDIUM,
    );

    const second = {
      type: FILTER.TYPE_TASK,
      assigneeId: MEMBER_ID_2,
      priority: FILTER.PRIORITY,
    };
    const resSecond = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: second,
    });
    expect(resSecond.status(), `payload=${JSON.stringify(second)}`).toBe(200);
    const secondBody = await resSecond.json();
    expect(
      secondBody.items.every(
        (i) =>
          i.type === FILTER.TYPE_TASK &&
          i.assigneeId === MEMBER_ID_2 &&
          i.priority === FILTER.PRIORITY,
      ),
      `payload=${JSON.stringify(second)}`,
    ).toBe(true);
    expect(secondBody.total, `payload=${JSON.stringify(second)}`).toBe(
      EXPECTED.TASK_ASSIGNEE_HIGH,
    );
  });

  test("TC_TT3_ISS-06_008 - Filter matching nothing returns empty page", async ({
    request,
  }) => {
    const query = { label: LABEL_NOT_USED };
    const res = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: query,
    });
    expect(res.status(), `payload=${JSON.stringify(query)}`).toBe(200);
    const body = await res.json();
    expect(body.items, `payload=${JSON.stringify(query)}`).toEqual([]);
    expect(body.total, `payload=${JSON.stringify(query)}`).toBe(0);
  });

  // ===================== Positive: sort & pagination =====================
  test("TC_TT3_ISS-06_009 / _010 / _011 - Sort by createdAt, priority and dueDate", async ({
    request,
  }) => {
    const byCreatedAt = { sort: SORT.CREATED_AT };
    const createdAt = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: byCreatedAt,
    });
    expect(createdAt.status(), `payload=${JSON.stringify(byCreatedAt)}`).toBe(200);
    const createdAtDates = (await createdAt.json()).items.map((i) => i.createdAt);
    expect(
      [
        [...createdAtDates].sort(),
        [...createdAtDates].sort().reverse(),
      ],
      `payload=${JSON.stringify(byCreatedAt)}`,
    ).toContainEqual(createdAtDates);

    const byPriority = { sort: SORT.PRIORITY };
    const priority = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: byPriority,
    });
    expect(priority.status(), `payload=${JSON.stringify(byPriority)}`).toBe(200);
    const priorities = (await priority.json()).items.map((i) => i.priority);
    const groups = priorities.filter((p, idx) => p !== priorities[idx - 1]);
    expect(new Set(groups).size, `payload=${JSON.stringify(byPriority)}`).toBe(
      groups.length,
    );

    const byDueDate = { sort: SORT.DUE_DATE };
    const dueDate = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: byDueDate,
    });
    expect(dueDate.status(), `payload=${JSON.stringify(byDueDate)}`).toBe(200);
    const dueDates = (await dueDate.json()).items
      .map((i) => i.dueDate)
      .filter((d) => d !== null);
    expect(
      [[...dueDates].sort(), [...dueDates].sort().reverse()],
      `payload=${JSON.stringify(byDueDate)}`,
    ).toContainEqual(dueDates);
  });

  test("TC_TT3_ISS-06_012 / _013 - Pagination slices, total stays constant, pageSize boundaries", async ({
    request,
  }) => {
    const pageTwo = { page: PAGE.SECOND, pageSize: PAGE.SIZE };
    const second = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: pageTwo,
    });
    expect(second.status(), `payload=${JSON.stringify(pageTwo)}`).toBe(200);
    const secondBody = await second.json();
    expect(secondBody.items.length, `payload=${JSON.stringify(pageTwo)}`).toBe(
      PAGE.SIZE,
    );
    expect(secondBody.total, `payload=${JSON.stringify(pageTwo)}`).toBe(
      EXPECTED.TOTAL,
    );
    expect(secondBody.page, `payload=${JSON.stringify(pageTwo)}`).toBe(PAGE.SECOND);
    expect(secondBody.pageSize, `payload=${JSON.stringify(pageTwo)}`).toBe(
      PAGE.SIZE,
    );

    const pageThree = { page: PAGE.THIRD, pageSize: PAGE.SIZE };
    const third = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: pageThree,
    });
    expect(third.status(), `payload=${JSON.stringify(pageThree)}`).toBe(200);
    const thirdBody = await third.json();
    expect(thirdBody.items.length, `payload=${JSON.stringify(pageThree)}`).toBe(
      EXPECTED.TOTAL - PAGE.SIZE * 2,
    );
    expect(thirdBody.total, `payload=${JSON.stringify(pageThree)}`).toBe(
      EXPECTED.TOTAL,
    );
    expect(
      secondBody.items.map((i) => i.key),
      `payload=${JSON.stringify(pageThree)}`,
    ).not.toContain(thirdBody.items[0].key);

    const sizeMin = { pageSize: PAGE.SIZE_MIN };
    const min = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: sizeMin,
    });
    expect(min.status(), `payload=${JSON.stringify(sizeMin)}`).toBe(200);
    const minBody = await min.json();
    expect(minBody.items.length, `payload=${JSON.stringify(sizeMin)}`).toBe(1);
    expect(minBody.pageSize, `payload=${JSON.stringify(sizeMin)}`).toBe(
      PAGE.SIZE_MIN,
    );

    const sizeMax = { pageSize: PAGE.SIZE_MAX };
    const max = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: sizeMax,
    });
    expect(max.status(), `payload=${JSON.stringify(sizeMax)}`).toBe(200);
    const maxBody = await max.json();
    expect(maxBody.items.length, `payload=${JSON.stringify(sizeMax)}`).toBe(
      EXPECTED.TOTAL,
    );
    expect(maxBody.pageSize, `payload=${JSON.stringify(sizeMax)}`).toBe(
      PAGE.SIZE_MAX,
    );
  });

  // ===================== Negative: query params =====================
  test("TC_TT3_ISS-06_014 / _015 - pageSize above 100 and invalid sort are rejected", async ({
    request,
  }) => {
    const bigPage = { pageSize: INVALID_PAGE_SIZE.ABOVE_MAX };
    const pageSize = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: bigPage,
    });
    expect(pageSize.status(), `payload=${JSON.stringify(bigPage)}`).toBe(400);

    const badSort = { sort: INVALID_SORT.TITLE };
    const sort = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: badSort,
    });
    expect(sort.status(), `payload=${JSON.stringify(badSort)}`).toBe(400);
  });

  test("TC_TT3_ISS-06_016 - Invalid status, priority and type filter values are rejected", async ({
    request,
  }) => {
    const badStatus = { status: INVALID_STATUS.BLOCKED };
    const status = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: badStatus,
    });
    expect(status.status(), `payload=${JSON.stringify(badStatus)}`).toBe(400);

    const badPriority = { priority: INVALID_PRIORITY.URGENT };
    const priority = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: badPriority,
    });
    expect(priority.status(), `payload=${JSON.stringify(badPriority)}`).toBe(400);

    const badType = { type: INVALID_TYPE.EPIC };
    const type = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers,
      params: badType,
    });
    expect(type.status(), `payload=${JSON.stringify(badType)}`).toBe(400);
  });

  // ===================== Negative: project / authorization =====================
  test("TC_TT3_ISS-06_018 / _019 / _020 - Unknown project, non-member and invalid X-User-Id", async ({
    request,
  }) => {
    const unknown = await request.get(
      `${baseURL}/api/projects/${UNKNOWN_PROJECT_KEY}/issues`,
      { headers },
    );
    expect(unknown.status(), `key=${UNKNOWN_PROJECT_KEY}`).toBe(404);

    const nonMember = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers: { "X-User-Id": MEMBER_ID },
    });
    expect(nonMember.status(), `userId=${MEMBER_ID}`).toBe(404);

    const missing = await request.get(`${baseURL}/api/projects/${key}/issues`);
    expect(missing.status(), "X-User-Id missing").toBe(401);

    const unknownUser = await request.get(
      `${baseURL}/api/projects/${key}/issues`,
      { headers: { "X-User-Id": UNKNOWN_USER_ID } },
    );
    expect(unknownUser.status(), `userId=${UNKNOWN_USER_ID}`).toBe(401);

    const inactive = await request.get(`${baseURL}/api/projects/${key}/issues`, {
      headers: { "X-User-Id": USER_UNACTIVE_ID },
    });
    expect(inactive.status(), `userId=${USER_UNACTIVE_ID}`).toBe(401);
  });
});
