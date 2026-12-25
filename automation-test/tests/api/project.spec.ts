import { test, expect } from "@/src/fixtures/api-fixture.js";
import { TEST_USER_ID, MEMBER_ID } from "@/src/utils/constant.js";
import { schemaDoc, validateSchema } from "@/src/utils/validation.js";
import {
  ROLE,
  INVALID_KEY,
  INVALID_NAME,
  INVALID_ROLE,
  buildProject,
  buildKeyMin,
  buildKeyMax,
  buildName,
  buildMember,
  keyAsLower,
} from "@/src/data-factory/project-data-factory.js";
import { buildUnknownUserId } from "@/src/data-factory/user-data-factory.js";

// Project tạo trong test được xóa sau mỗi test (PRJ-06)
const createdKeys: string[] = [];

test.afterEach(async ({ projectService }) => {
  for (const key of createdKeys.splice(0)) {
    await projectService.client.deleteProject(key, TEST_USER_ID);
  }
});

test.describe("POST /projects - PRJ-01", () => {
  test("TC_TT2_PRJ-01_001 - Create project with valid key, name and description", async ({
    request,
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);

    const res = await projectService.createProjectSuccess(data, TEST_USER_ID);
    const body = await res.json();

    await validateSchema(
      { request },
      body,
      schemaDoc.components.schemas.Project,
    );
  });

  test("TC_TT2_PRJ-01_002 - Key boundary: 2 letters (minimum) is accepted", async ({
    projectService,
  }) => {
    const data = { ...buildProject(), key: buildKeyMin() };

    const res = await projectService.createProjectSuccess(data, TEST_USER_ID);
    // chỉ dọn sau khi tạo thành công: key 2 ký tự có thể trùng project có sẵn
    createdKeys.push(data.key);

    expect((await res.json()).key).toBe(data.key);
  });

  test("TC_TT2_PRJ-01_003 - Key boundary: 10 letters (maximum) is accepted", async ({
    projectService,
  }) => {
    const data = { ...buildProject(), key: buildKeyMax() };
    createdKeys.push(data.key);

    const res = await projectService.createProjectSuccess(data, TEST_USER_ID);
  });

  test("TC_TT2_PRJ-01_004 - Key boundary: 1 letter (below minimum) is rejected", async ({
    projectService,
  }) => {
    const data = { ...buildProject(), key: INVALID_KEY.TOO_SHORT };

    await projectService.createProjectBadRequest(data, TEST_USER_ID);

    await projectService.getProjectByKeyNotFound(data.key, TEST_USER_ID);
  });

  test("TC_TT2_PRJ-01_005 - Key boundary: 11 letters (above maximum) is rejected", async ({
    projectService,
  }) => {
    const data = { ...buildProject(), key: INVALID_KEY.TOO_LONG };

    await projectService.createProjectBadRequest(data, TEST_USER_ID);

    await projectService.getProjectByKeyNotFound(data.key, TEST_USER_ID);
  });

  test("TC_TT2_PRJ-01_014 - Name boundary: 2 characters (below minimum) is rejected", async ({
    projectService,
  }) => {
    const data = { ...buildProject(), name: INVALID_NAME.TOO_SHORT };

    await projectService.createProjectBadRequest(data, TEST_USER_ID);

    await projectService.getProjectByKeyNotFound(data.key, TEST_USER_ID);
  });

  test("TC_TT2_PRJ-01_024 - Duplicate key in lower case is rejected", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);

    await projectService.createProjectConflict(
      { key: keyAsLower(data.key), name: buildName() },
      TEST_USER_ID,
    );
  });

  test("TC_TT2_PRJ-01_026 - Missing X-User-Id header returns 401", async ({
    projectService,
  }) => {
    const data = buildProject();

    await projectService.createProjectUnauthorized(data, null);

    await projectService.getProjectByKeyNotFound(data.key, TEST_USER_ID);
  });
});

test.describe("GET /projects/:key - PRJ-03", () => {
  test("TC_TT2_PRJ-03_001 - Admin gets project with populated members", async ({
    request,
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);

    const body = await projectService.getProjectByKeySuccess(
      data.key,
      TEST_USER_ID,
    );

    await validateSchema(
      { request },
      body,
      schemaDoc.components.schemas.ProjectDetail,
    );
    expect(body).toMatchObject({ key: data.key, name: data.name });
    expect(body.members).toHaveLength(1);
    expect(body.members[0].role).toBe(ROLE.ADMIN);
    expect(body.members[0].userId._id).toBe(TEST_USER_ID);
    expect(body.members[0].userId.displayName).toBeTruthy();
    expect(body.members[0].userId.email).toBeTruthy();
  });

  test("TC_TT2_PRJ-03_006 - Caller who is not a member gets 404", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);

    await projectService.getProjectByKeyNotFound(data.key, MEMBER_ID);
  });
});

test.describe("POST /projects/:key/members - PRJ-04", () => {
  test("TC_TT2_PRJ-04_001 - Admin adds a new member with role Viewer", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);
    const member = buildMember(MEMBER_ID, ROLE.VIEWER);

    const body = await projectService.addMemberSuccess(
      data.key,
      member,
      TEST_USER_ID,
    );

    expect(body).toEqual(member);
    const stored = await projectService.getProjectByKeySuccess(
      data.key,
      TEST_USER_ID,
    );
    expect(stored.members).toContainEqual(
      expect.objectContaining({
        userId: expect.objectContaining({ _id: MEMBER_ID }),
        role: ROLE.VIEWER,
      }),
    );
  });

  test("TC_TT2_PRJ-04_004 - Role outside the enum is rejected", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);

    await projectService.addMemberBadRequest(
      data.key,
      { userId: MEMBER_ID, role: INVALID_ROLE.OUTSIDE_ENUM },
      TEST_USER_ID,
    );

    const stored = await projectService.getProjectByKeySuccess(
      data.key,
      TEST_USER_ID,
    );
    expect(stored.members).toHaveLength(1);
  });

  test("TC_TT2_PRJ-04_009 - Adding an existing member returns 409", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);
    await projectService.addMemberSuccess(
      data.key,
      buildMember(MEMBER_ID, ROLE.MEMBER),
      TEST_USER_ID,
    );

    await projectService.addMemberConflict(
      data.key,
      buildMember(MEMBER_ID, ROLE.VIEWER),
      TEST_USER_ID,
    );

    const stored = await projectService.getProjectByKeySuccess(
      data.key,
      TEST_USER_ID,
    );
    expect(stored.members).toHaveLength(2);
    expect(stored.members[1].role).toBe(ROLE.MEMBER);
  });

  test("TC_TT2_PRJ-04_010 - Member caller cannot add members (403)", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);
    await projectService.addMemberSuccess(
      data.key,
      buildMember(MEMBER_ID, ROLE.MEMBER),
      TEST_USER_ID,
    );

    // userId không tồn tại cũng được: quyền bị kiểm tra trước
    await projectService.addMemberForbidden(
      data.key,
      buildMember(buildUnknownUserId(), ROLE.MEMBER),
      MEMBER_ID,
    );

    const stored = await projectService.getProjectByKeySuccess(
      data.key,
      TEST_USER_ID,
    );
    expect(stored.members).toHaveLength(2);
  });
});

test.describe("DELETE /projects/:key/members/:userId - PRJ-05", () => {
  test("TC_TT2_PRJ-05_001 - Admin removes a member", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);
    await projectService.addMemberSuccess(
      data.key,
      buildMember(MEMBER_ID, ROLE.MEMBER),
      TEST_USER_ID,
    );

    const res = await projectService.removeMemberSuccess(
      data.key,
      MEMBER_ID,
      TEST_USER_ID,
    );

    expect(await res.text()).toBe("");
    const stored = await projectService.getProjectByKeySuccess(
      data.key,
      TEST_USER_ID,
    );
    expect(stored.members).toHaveLength(1);
    expect(stored.members[0].userId._id).toBe(TEST_USER_ID);
  });
});

test.describe("DELETE /projects/:key - PRJ-06", () => {
  test("TC_TT2_PRJ-06_002 - Deleted project is no longer retrievable or listed", async ({
    projectService,
  }) => {
    const data = buildProject();
    createdKeys.push(data.key);
    await projectService.createProjectSuccess(data, TEST_USER_ID);

    await projectService.deleteProjectSuccess(data.key, TEST_USER_ID);

    await projectService.getProjectByKeyNotFound(data.key, TEST_USER_ID);
    const projects = await projectService.getProjectsSuccess(TEST_USER_ID);
    expect(projects.map((p: { key: string }) => p.key)).not.toContain(data.key);
  });
});
