import { expect } from "@playwright/test";
import { TEST_USER_ID } from "@/src/utils/constant.js";
import { IssueApiClient } from "@/src/api/api-clients/issue-api-client.js";

export class IssueService {
  private createdKeys: string[] = [];

  constructor(public client: IssueApiClient) {}

  // ISS-01: POST /projects/:key/issues
  async createIssueSuccess(key: string, data: object, userId: string | null) {
    const res = await this.client.createIssue(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    const issue = await res.json();
    this.createdKeys.push(issue.key);
    return issue;
  }

  async createIssueBadRequest(
    key: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.createIssue(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    return res;
  }

  async createIssueUnauthorized(
    key: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.createIssue(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(401);
    return res;
  }

  async createIssueForbidden(key: string, data: object, userId: string | null) {
    const res = await this.client.createIssue(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(403);
    return res;
  }

  async createIssueNotFound(key: string, data: object, userId: string | null) {
    const res = await this.client.createIssue(key, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(404);
    return res;
  }

  // ISS-02: GET /issues/:issueKey
  async getIssueByKeySuccess(issueKey: string, userId: string | null) {
    const res = await this.client.getIssueByKey(issueKey, userId);
    expect(res.status()).toBe(200);
    return res.json();
  }

  async getIssueByKeyUnauthorized(issueKey: string, userId: string | null) {
    const res = await this.client.getIssueByKey(issueKey, userId);
    expect(res.status()).toBe(401);
    return res;
  }

  async getIssueByKeyNotFound(issueKey: string, userId: string | null) {
    const res = await this.client.getIssueByKey(issueKey, userId);
    expect(res.status()).toBe(404);
    return res;
  }

  // ISS-03: PATCH /issues/:issueKey
  async updateIssueSuccess(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.updateIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(200);
    return res.json();
  }

  async updateIssueBadRequest(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.updateIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    return res;
  }

  async updateIssueUnauthorized(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.updateIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(401);
    return res;
  }

  async updateIssueNotFound(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.updateIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(404);
    return res;
  }

  // ISS-04: POST /issues/:issueKey/transitions
  async transitionIssueSuccess(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.transitionIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(200);
    return res.json();
  }

  async transitionIssueBadRequest(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.transitionIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    return res;
  }

  async transitionIssueUnauthorized(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.transitionIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(401);
    return res;
  }

  async transitionIssueNotFound(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.transitionIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(404);
    return res;
  }

  async transitionIssueUnprocessable(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.transitionIssue(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(422);
    return res;
  }

  // ISS-05: DELETE /issues/:issueKey
  async deleteIssueSuccess(issueKey: string, userId: string | null) {
    const res = await this.client.deleteIssue(issueKey, userId);
    expect(res.status()).toBe(204);
    return res;
  }

  async deleteIssueUnauthorized(issueKey: string, userId: string | null) {
    const res = await this.client.deleteIssue(issueKey, userId);
    expect(res.status()).toBe(401);
    return res;
  }

  async deleteIssueForbidden(issueKey: string, userId: string | null) {
    const res = await this.client.deleteIssue(issueKey, userId);
    expect(res.status()).toBe(403);
    return res;
  }

  async deleteIssueNotFound(issueKey: string, userId: string | null) {
    const res = await this.client.deleteIssue(issueKey, userId);
    expect(res.status()).toBe(404);
    return res;
  }

  // ISS-06: GET /projects/:key/issues
  async getIssuesSuccess(
    key: string,
    userId: string | null,
    params?: Record<string, string>,
  ) {
    const res = await this.client.getIssues(key, userId, params);
    expect(res.status(), `params=${JSON.stringify(params)}`).toBe(200);
    return res.json();
  }

  async getIssuesBadRequest(
    key: string,
    userId: string | null,
    params?: Record<string, string>,
  ) {
    const res = await this.client.getIssues(key, userId, params);
    expect(res.status(), `params=${JSON.stringify(params)}`).toBe(400);
    return res;
  }

  async getIssuesUnauthorized(key: string, userId: string | null) {
    const res = await this.client.getIssues(key, userId);
    expect(res.status()).toBe(401);
    return res;
  }

  async getIssuesNotFound(key: string, userId: string | null) {
    const res = await this.client.getIssues(key, userId);
    expect(res.status()).toBe(404);
    return res;
  }
}
