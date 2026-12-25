// Naming: METHOD_SCHEMA_URL

// CMT-01
export const POST_COMMENT_URL = (issueKey) =>
  `/api/issues/${encodeURIComponent(issueKey)}/comments`;

// CMT-02
export const GET_COMMENT_URL = (issueKey) =>
  `/api/issues/${encodeURIComponent(issueKey)}/comments`;

// CMT-03
export const PATCH_COMMENT_URL = (id) =>
  `/api/comments/${encodeURIComponent(id)}`;

// CMT-04
export const DELETE_COMMENT_URL = (id) =>
  `/api/comments/${encodeURIComponent(id)}`;
