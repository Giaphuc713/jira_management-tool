import { APIRequestContext } from "@playwright/test";
import {
  POST_COMMENT_URL,
  GET_COMMENT_URL,
  PATCH_COMMENT_URL,
  DELETE_COMMENT_URL,
} from "@/src/api/api-endpoints/comment-api-endpoint.js";

export class CommentApiClient {
  constructor(private request: APIRequestContext) {}

  // CMT-01
  createComment(issueKey: string, data: object, userId: string | null) {
    return this.request.post(POST_COMMENT_URL(issueKey), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // CMT-02
  getComments(issueKey: string, userId: string | null) {
    return this.request.get(GET_COMMENT_URL(issueKey), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }

  // CMT-03
  updateComment(id: string, data: object, userId: string | null) {
    return this.request.patch(PATCH_COMMENT_URL(id), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
      data,
    });
  }

  // CMT-04
  deleteComment(id: string, userId: string | null) {
    return this.request.delete(DELETE_COMMENT_URL(id), {
      headers: userId ? { ["X-User-Id"]: userId } : {},
    });
  }
}
