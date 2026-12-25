import { expect } from "@playwright/test";
import { TEST_USER_ID } from "@/src/utils/constant.js";
import { ProjectApiClient } from "@/src/api/api-clients/project-api-client.js";

export class ProjectService {
  private createdKeys: string[] = [];

  constructor(public client: ProjectApiClient) {}

  // PRJ-01: POST /projects
  async createProjectSuccess(
    data: { key: string; name: string; description?: string },
    userId: string | null,
  ) {
    const res = await this.client.createProject(data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    return res;
  }

  async createProjectBadRequest(data: object, userId: string | null) {
    const res = await this.client.createProject(data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    return res;
  }

  async createProjectConflict(data: object, userId: string | null) {
    const res = await this.client.createProject(data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(409);
    return res;
  }

  async createProjectUnauthorized(data: object, userId: string | null) {
    const res = await this.client.createProject(data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(401);
    return res;
  }

  // PRJ-02: GET /projects
  async getProjectsSuccess(userId: string | null) {
    const res = await this.client.getProjects(userId);
    expect(res.status()).toBe(200);
    return res.json();
  }

  async getProjectsUnauthorized(userId: string | null) {
    const res = await this.client.getProjects(userId);
    expect(res.status()).toBe(401);
    return res;
  }

  // PRJ-03: GET /projects/:key
  async getProjectByKeySuccess(key: string, userId: string | null) {
    const res = await this.client.getProjectByKey(key, userId);
    expect(res.status()).toBe(200);
    return res.json();
  }

  async getProjectByKeyNotFound(key: string, userId: string | null) {
    const res = await this.client.getProjectByKey(key, userId);
    expect(res.status()).toBe(404);
    return res;
  }

  async getProjectByKeyUnauthorized(key: string, userId: string | null) {
    const res = await this.client.getProjectByKey(key, userId);
    expect(res.status()).toBe(401);
    return res;
  }

  // PRJ-04: POST /projects/:key/members
  async addMemberSuccess(key: string, data: object, userId: string | null) {
    const res = await this.client.addMember(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    return res.json();
  }

  async addMemberBadRequest(key: string, data: object, userId: string | null) {
    const res = await this.client.addMember(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    return res;
  }

  async addMemberConflict(key: string, data: object, userId: string | null) {
    const res = await this.client.addMember(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(409);
    return res;
  }

  async addMemberForbidden(key: string, data: object, userId: string | null) {
    const res = await this.client.addMember(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(403);
    return res;
  }

  async addMemberNotFound(key: string, data: object, userId: string | null) {
    const res = await this.client.addMember(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(404);
    return res;
  }

  async addMemberUnauthorized(
    key: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.addMember(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(401);
    return res;
  }

  // PRJ-05: DELETE /projects/:key/members/:memberId
  async removeMemberSuccess(
    key: string,
    memberId: string,
    userId: string | null,
  ) {
    const res = await this.client.removeMember(key, memberId, userId);
    expect(res.status()).toBe(204);
    return res;
  }

  async removeMemberForbidden(
    key: string,
    memberId: string,
    userId: string | null,
  ) {
    const res = await this.client.removeMember(key, memberId, userId);
    expect(res.status()).toBe(403);
    return res;
  }

  async removeMemberNotFound(
    key: string,
    memberId: string,
    userId: string | null,
  ) {
    const res = await this.client.removeMember(key, memberId, userId);
    expect(res.status()).toBe(404);
    return res;
  }

  async removeMemberUnauthorized(
    key: string,
    memberId: string,
    userId: string | null,
  ) {
    const res = await this.client.removeMember(key, memberId, userId);
    expect(res.status()).toBe(401);
    return res;
  }

  // PRJ-06: DELETE /projects/:key
  async deleteProjectSuccess(key: string, userId: string | null) {
    const res = await this.client.deleteProject(key, userId);
    expect(res.status()).toBe(204);
    return res;
  }

  async deleteProjectForbidden(key: string, userId: string | null) {
    const res = await this.client.deleteProject(key, userId);
    expect(res.status()).toBe(403);
    return res;
  }

  async deleteProjectNotFound(key: string, userId: string | null) {
    const res = await this.client.deleteProject(key, userId);
    expect(res.status()).toBe(404);
    return res;
  }

  async deleteProjectUnauthorized(key: string, userId: string | null) {
    const res = await this.client.deleteProject(key, userId);
    expect(res.status()).toBe(401);
    return res;
  }
}
