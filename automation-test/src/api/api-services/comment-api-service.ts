import { expect } from "@playwright/test";
import { CommentApiClient } from "@/src/api/api-clients/comment-api-client.js";

export class CommentService {
  private createdComments: { id: string; userId: string | null }[] = [];

  constructor(public client: CommentApiClient) {}

  // CMT-01: POST /issues/:issueKey/comments
  async createCommentSuccess(
    issueKey: string,
    data: { body: string },
    userId: string | null,
  ) {
    const res = await this.client.createComment(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(201);
    const comment = await res.json();
    this.createdComments.push({ id: comment._id, userId });
    return comment;
  }

  async createCommentBadRequest(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.createComment(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(400);
    return res;
  }

  async createCommentNotFound(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.createComment(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(404);
    return res;
  }

  async createCommentUnauthorized(
    issueKey: string,
    data: object,
    userId: string | null,
  ) {
    const res = await this.client.createComment(issueKey, data, userId);
    expect(res.status(), `payload=${JSON.stringify(data)}`).toBe(401);
    return res;
  }

  // CMT-02: GET /issues/:issueKey/comments - để verify sau khi tạo (TC 004, 010, 012)
  async getCommentsSuccess(issueKey: string, userId: string | null) {
    const res = await this.client.getComments(issueKey, userId);
    expect(res.status()).toBe(200);
    return res.json();
  }
}
