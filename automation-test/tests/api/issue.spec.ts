import { test, expect } from "@/src/fixtures/api-fixture.js";
import {
  TEST_USER_ID,
  MEMBER_ID,
  USER_UNACTIVE_ID,
} from "@/src/utils/constant.js";
import { schemaDoc, validateSchema } from "@/src/utils/validation.js";
import {
  ROLE,
  buildProject,
  buildMember,
} from "@/src/data-factory/project-data-factory.js";
import { buildUnknownUserId } from "@/src/data-factory/user-data-factory.js";
import {
  PAGE,
  TITLE_LEN,
  INVALID_TYPE,
  INVALID_TITLE,
  INVALID_PRIORITY,
  INVALID_STATUS,
  INVALID_PAGE_SIZE,
  FORBIDDEN_UPDATE,
  UNKNOWN_ISSUE_NUMBER,
  titlePadded,
  buildIssueRequiredOnly,
  buildTitleMin,
  buildTitleMax,
  buildPriority,
  buildTitle,
} from "@/src/data-factory/issue-data-factory.js";

let projectKey: string;

// Mỗi test dùng 1 project riêng: TEST_USER_ID là Admin, MEMBER_ID là Member
test.beforeEach(async ({ projectService }) => {
  const project = buildProject();
  projectKey = project.key;
  await projectService.createProjectSuccess(project, TEST_USER_ID);
  await projectService.addMemberSuccess(
    projectKey,
    buildMember(MEMBER_ID, ROLE.MEMBER),
    TEST_USER_ID,
  );
});

// Xóa project không xóa issue kèm theo, nên phải xóa issue trước
test.afterEach(async ({ projectService, issueService }) => {
  const { items } = await issueService.getIssuesSuccess(
    projectKey,
    TEST_USER_ID,
    { pageSize: String(PAGE.SIZE_MAX) },
  );
  for (const issue of items) {
    await issueService.deleteIssueSuccess(issue.key, TEST_USER_ID);
  }
  await projectService.client.deleteProject(projectKey, TEST_USER_ID);
});

test.describe("POST /projects/:key/issues - ISS-01", () => {
  test("TC_TT3_ISS-01_001 - Create issue with only required fields applies defaults", async ({
    request,
    issueService,
  }) => {
    const data = buildIssueRequiredOnly();

    const body = await issueService.createIssueSuccess(
      projectKey,
      data,
      MEMBER_ID,
    );

    await validateSchema({ request }, body, schemaDoc.components.schemas.Issue);
    expect(body).toMatchObject({
      ...data,
      key: `${projectKey}-1`,
      number: 1,
      status: "To Do",
      priority: "Medium",
      reporterId: MEMBER_ID,
      assigneeId: null,
      storyPoints: null,
      dueDate: null,
    });
    const stored = await issueService.getIssueByKeySuccess(body.key, MEMBER_ID);
    expect(stored).toEqual(body);
  });

  test("TC_TT3_ISS-01_003 - Type missing, null or not in allowed list is rejected", async ({
    issueService,
  }) => {
    const { title } = buildIssueRequiredOnly();
    const payloads = [
      { title },
      ...Object.values(INVALID_TYPE).map((type) => ({ type, title })),
    ];

    for (const data of payloads) {
      await issueService.createIssueBadRequest(projectKey, data, MEMBER_ID);
    }

    const list = await issueService.getIssuesSuccess(projectKey, MEMBER_ID);
    expect(list.total).toBe(0);
  });

  test("TC_TT3_ISS-01_006 - Title boundaries 3 and 200 are accepted, padded title is trimmed", async ({
    issueService,
  }) => {
    const padded = buildTitleMin();
    const cases = [
      { sent: buildTitleMin(), stored: undefined },
      { sent: buildTitleMax(), stored: undefined },
      { sent: titlePadded(padded), stored: padded },
    ];

    for (const { sent, stored } of cases) {
      const body = await issueService.createIssueSuccess(
        projectKey,
        { ...buildIssueRequiredOnly(), title: sent },
        MEMBER_ID,
      );
      expect(body.title).toBe(stored ?? sent);
    }
  });

  test(`TC_TT3_ISS-01_007 - Title of ${TITLE_LEN.min - 1} and ${TITLE_LEN.max + 1} characters is rejected`, async ({
    issueService,
  }) => {
    for (const title of Object.values(INVALID_TITLE)) {
      await issueService.createIssueBadRequest(
        projectKey,
        { ...buildIssueRequiredOnly(), title },
        MEMBER_ID,
      );
    }

    const list = await issueService.getIssuesSuccess(projectKey, MEMBER_ID);
    expect(list.total).toBe(0);
  });

  test("TC_TT3_ISS-01_008 - Invalid priority values are rejected", async ({
    issueService,
  }) => {
    for (const priority of Object.values(INVALID_PRIORITY)) {
      await issueService.createIssueBadRequest(
        projectKey,
        { ...buildIssueRequiredOnly(), priority },
        MEMBER_ID,
      );
    }

    const list = await issueService.getIssuesSuccess(projectKey, MEMBER_ID);
    expect(list.total).toBe(0);
  });

  test("TC_TT3_ISS-01_022 - Missing, unknown or inactive X-User-Id returns 401", async ({
    issueService,
  }) => {
    const data = buildIssueRequiredOnly();

    for (const userId of [null, buildUnknownUserId(), USER_UNACTIVE_ID]) {
      await issueService.createIssueUnauthorized(projectKey, data, userId);
    }

    const list = await issueService.getIssuesSuccess(projectKey, MEMBER_ID);
    expect(list.total).toBe(0);
  });
});

test.describe("GET /issues/:issueKey - ISS-02", () => {
  test("TC_TT3_ISS-02_001 - Member gets an issue by exact key", async ({
    issueService,
  }) => {
    const data = buildIssueRequiredOnly();
    const created = await issueService.createIssueSuccess(
      projectKey,
      data,
      MEMBER_ID,
    );

    const body = await issueService.getIssueByKeySuccess(
      created.key,
      MEMBER_ID,
    );

    expect(body).toEqual(created);
  });

  test("TC_TT3_ISS-02_003 - Unknown key returns 404", async ({
    issueService,
  }) => {
    await issueService.getIssueByKeyNotFound(
      `${projectKey}-${UNKNOWN_ISSUE_NUMBER}`,
      MEMBER_ID,
    );
  });
});

test.describe("PATCH /issues/:issueKey - ISS-03", () => {
  test("TC_TT3_ISS-03_002 - Partial update changes only the sent field", async ({
    issueService,
  }) => {
    const before = await issueService.createIssueSuccess(
      projectKey,
      buildIssueRequiredOnly(),
      MEMBER_ID,
    );
    const title = buildTitle();

    const body = await issueService.updateIssueSuccess(
      before.key,
      { title },
      MEMBER_ID,
    );

    expect(body).toEqual({ ...before, title, updatedAt: body.updatedAt });
    expect(body.updatedAt).not.toBe(before.updatedAt);
  });

  test("TC_TT3_ISS-03_005 - Body containing status is rejected", async ({
    issueService,
  }) => {
    const { key } = await issueService.createIssueSuccess(
      projectKey,
      buildIssueRequiredOnly(),
      MEMBER_ID,
    );

    await issueService.updateIssueBadRequest(
      key,
      FORBIDDEN_UPDATE.STATUS,
      MEMBER_ID,
    );

    const stored = await issueService.getIssueByKeySuccess(key, MEMBER_ID);
    expect(stored.status).toBe("To Do");
  });
});

test.describe("POST /issues/:issueKey/transitions - ISS-04", () => {
  test("TC_TT3_ISS-04_003 - In Review to Done sets resolvedAt", async ({
    issueService,
  }) => {
    const { key } = await issueService.createIssueSuccess(
      projectKey,
      buildIssueRequiredOnly(),
      MEMBER_ID,
    );
    for (const to of ["In Progress", "In Review"]) {
      await issueService.transitionIssueSuccess(key, { to }, MEMBER_ID);
    }

    const body = await issueService.transitionIssueSuccess(
      key,
      { to: "Done" },
      MEMBER_ID,
    );

    expect(body.status).toBe("Done");
    expect(body.resolvedAt).not.toBeNull();
    const stored = await issueService.getIssueByKeySuccess(key, MEMBER_ID);
    expect(stored).toEqual(body);
  });

  test("TC_TT3_ISS-04_005 - Skipping a step is rejected", async ({
    issueService,
  }) => {
    const cases = [
      { from: "To Do", to: "In Review" },
      { from: "To Do", to: "Done" },
      { from: "In Progress", to: "Done" },
    ];

    for (const { from, to } of cases) {
      const { key } = await issueService.createIssueSuccess(
        projectKey,
        buildIssueRequiredOnly(),
        MEMBER_ID,
      );
      if (from === "In Progress") {
        await issueService.transitionIssueSuccess(
          key,
          { to: from },
          MEMBER_ID,
        );
      }

      await issueService.transitionIssueUnprocessable(key, { to }, MEMBER_ID);

      const stored = await issueService.getIssueByKeySuccess(key, MEMBER_ID);
      expect(stored.status, `${from} -> ${to}`).toBe(from);
    }
  });
});

test.describe("DELETE /issues/:issueKey - ISS-05", () => {
  test("TC_TT3_ISS-05_001 - Admin deletes an issue", async ({
    issueService,
  }) => {
    const { key } = await issueService.createIssueSuccess(
      projectKey,
      buildIssueRequiredOnly(),
      MEMBER_ID,
    );

    const res = await issueService.deleteIssueSuccess(key, TEST_USER_ID);

    expect(await res.text()).toBe("");
    await issueService.getIssueByKeyNotFound(key, MEMBER_ID);
    const list = await issueService.getIssuesSuccess(projectKey, MEMBER_ID);
    expect(list.items.map((i: { key: string }) => i.key)).not.toContain(key);
  });

  test("TC_TT3_ISS-05_003 - Member cannot delete", async ({
    issueService,
  }) => {
    const { key } = await issueService.createIssueSuccess(
      projectKey,
      buildIssueRequiredOnly(),
      MEMBER_ID,
    );

    await issueService.deleteIssueForbidden(key, MEMBER_ID);

    await issueService.getIssueByKeySuccess(key, MEMBER_ID);
  });
});

test.describe("GET /projects/:key/issues - ISS-06", () => {
  test("TC_TT3_ISS-06_001 - List without parameters returns defaults, newest first", async ({
    request,
    issueService,
  }) => {
    const total = 25;
    const keys: string[] = [];
    // tạo tuần tự: number của issue = max + 1
    for (let i = 0; i < total; i++) {
      const issue = await issueService.createIssueSuccess(
        projectKey,
        { ...buildIssueRequiredOnly(), priority: buildPriority() },
        MEMBER_ID,
      );
      keys.push(issue.key);
    }

    const body = await issueService.getIssuesSuccess(projectKey, MEMBER_ID);

    const { IssueList, Issue } = schemaDoc.components.schemas;
    // thay $ref bằng schema Issue để ajv resolve được
    await validateSchema({ request }, body, {
      ...IssueList,
      properties: {
        ...IssueList.properties,
        items: { type: "array", items: Issue },
      },
    });
    expect(body).toMatchObject({ total, page: 1, pageSize: PAGE.DEFAULT_SIZE });
    expect(body.items.map((i: { key: string }) => i.key)).toEqual(
      keys.reverse().slice(0, PAGE.DEFAULT_SIZE),
    );
  });

  test("TC_TT3_ISS-06_014 - pageSize above 100 is rejected", async ({
    issueService,
  }) => {
    await issueService.getIssuesBadRequest(projectKey, MEMBER_ID, {
      pageSize: String(INVALID_PAGE_SIZE.ABOVE_MAX),
    });
  });

  test("TC_TT3_ISS-06_016 - Invalid status, priority and type filter values are rejected", async ({
    issueService,
  }) => {
    const filters = [
      { status: INVALID_STATUS.BLOCKED },
      { priority: INVALID_PRIORITY.URGENT },
      { type: INVALID_TYPE.EPIC },
    ];

    for (const params of filters) {
      await issueService.getIssuesBadRequest(projectKey, MEMBER_ID, params);
    }
  });
});
