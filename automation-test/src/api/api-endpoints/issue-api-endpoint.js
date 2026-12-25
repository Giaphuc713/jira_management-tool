// Naming: METHOD_SCHEMA_URL

// ISS-01
export const POST_ISSUE_URL = (key) =>
  `/api/projects/${encodeURIComponent(key)}/issues`;

// ISS-02
export const GET_ISSUE_BY_KEY_URL = (issueKey) =>
  `/api/issues/${encodeURIComponent(issueKey)}`;

// ISS-03
export const PATCH_ISSUE_URL = (issueKey) =>
  `/api/issues/${encodeURIComponent(issueKey)}`;

// ISS-04
export const POST_ISSUE_TRANSITION_URL = (issueKey) =>
  `/api/issues/${encodeURIComponent(issueKey)}/transitions`;

// ISS-05
export const DELETE_ISSUE_URL = (issueKey) =>
  `/api/issues/${encodeURIComponent(issueKey)}`;

// ISS-06
export const GET_ISSUE_URL = (key) =>
  `/api/projects/${encodeURIComponent(key)}/issues`;
