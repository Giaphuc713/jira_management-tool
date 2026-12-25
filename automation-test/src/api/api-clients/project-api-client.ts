import { APIRequestContext } from "@playwright/test";
import {
  POST_PROJECT_URL,
  GET_PROJECT_URL,
  GET_PROJECT_BY_KEY_URL,
  POST_PROJECT_MEMBER_URL,
  DELETE_PROJECT_MEMBER_URL,
  DELETE_PROJECT_URL,
} from "@/src/api/api-endpoints/project-api-endpoint.js";

export class ProjectApiClient {
  constructor(private request: APIRequestContext) {}

  // PRJ-01
  createProject(data: object, userId: string | null) {
    return this.request.post(POST_PROJECT_URL, {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // PRJ-02
  getProjects(userId: string | null) {
    return this.request.get(GET_PROJECT_URL, {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // PRJ-03
  getProjectByKey(key: string, userId: string | null) {
    return this.request.get(GET_PROJECT_BY_KEY_URL(key), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // PRJ-04
  addMember(key: string, data: object, userId: string | null) {
    return this.request.post(POST_PROJECT_MEMBER_URL(key), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // PRJ-05
  removeMember(key: string, memberId: string, userId: string | null) {
    return this.request.delete(DELETE_PROJECT_MEMBER_URL(key, memberId), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // PRJ-06
  deleteProject(key: string, userId: string | null) {
    return this.request.delete(DELETE_PROJECT_URL(key), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }
}
