import { APIRequestContext } from "@playwright/test";
import {
  POST_ISSUE_URL,
  GET_ISSUE_BY_KEY_URL,
  PATCH_ISSUE_URL,
  POST_ISSUE_TRANSITION_URL,
  DELETE_ISSUE_URL,
  GET_ISSUE_URL,
} from "@/src/api/api-endpoints/issue-api-endpoint.js";

export class IssueApiClient {
  constructor(private request: APIRequestContext) {}

  // ISS-01
  createIssue(key: string, data: object, userId: string | null) {
    return this.request.post(POST_ISSUE_URL(key), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // ISS-02
  getIssueByKey(issueKey: string, userId: string | null) {
    return this.request.get(GET_ISSUE_BY_KEY_URL(issueKey), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // ISS-03
  updateIssue(issueKey: string, data: object, userId: string | null) {
    return this.request.patch(PATCH_ISSUE_URL(issueKey), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // ISS-04
  transitionIssue(issueKey: string, data: object, userId: string | null) {
    return this.request.post(POST_ISSUE_TRANSITION_URL(issueKey), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // ISS-05
  deleteIssue(issueKey: string, userId: string | null) {
    return this.request.delete(DELETE_ISSUE_URL(issueKey), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // ISS-06
  getIssues(
    key: string,
    userId: string | null,
    params?: Record<string, string>,
  ) {
    return this.request.get(GET_ISSUE_URL(key), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      params,
    });
  }
}
