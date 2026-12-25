// Naming: METHOD_SCHEMA_URL

// PRJ-01
export const POST_PROJECT_URL = "/api/projects";

// PRJ-02
export const GET_PROJECT_URL = "/api/projects";

// PRJ-03
export const GET_PROJECT_BY_KEY_URL = (key) =>
  `/api/projects/${encodeURIComponent(key)}`;

// PRJ-04
export const POST_PROJECT_MEMBER_URL = (key) =>
  `/api/projects/${encodeURIComponent(key)}/members`;

// PRJ-05
export const DELETE_PROJECT_MEMBER_URL = (key, userId) =>
  `/api/projects/${encodeURIComponent(key)}/members/${encodeURIComponent(userId)}`;

// PRJ-06
export const DELETE_PROJECT_URL = (key) =>
  `/api/projects/${encodeURIComponent(key)}`;
