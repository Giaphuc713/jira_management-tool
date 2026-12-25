import { test as base, expect, type APIRequestContext } from "@playwright/test";
import { ProjectApiClient } from "@/src/api/api-clients/project-api-client.js";
import { ProjectService } from "@/src/api/api-services/project-api-service.js";
import { UserApiClient } from "@/src/api/api-clients/user-api-client.js";
import { UserService } from "@/src/api/api-services/user-api-service.js";
import { IssueApiClient } from "@/src/api/api-clients/issue-api-client";
import { IssueService } from "@/src/api/api-services/issue-api-service";
import { CommentApiClient } from "@/src/api/api-clients/comment-api-client";
import { CommentService } from "@/src/api/api-services/comment-api-service";
export const test = base.extend<{
  projectService: ProjectService;
  userService: UserService;
  issueService: IssueService;
  commentService: CommentService;
}>({
  projectService: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new ProjectService(new ProjectApiClient(request)));
  },
  userService: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new UserService(new UserApiClient(request)));
  },
  issueService: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new IssueService(new IssueApiClient(request)));
  },
  commentService: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new CommentService(new CommentApiClient(request)));
  },
});

export { expect };
