# Test Cases - TT-2 - PRJ-01 - File 005

## TC_TT2_PRJ-01_021 - Description boundary: 1001 characters (above maximum) is rejected

- **Test Case ID:** TC_TT2_PRJ-01_021
- **Title:** Description boundary: 1001 characters (above maximum) is rejected
- **Source Rule / AC:** R4, R9 / AC2
- **Technique:** BVA / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "<KEY_5>", "name": "Desc Over", "description": "<1001 x 'D'>"}` (non-whitespace characters, avoids A6)
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_022 - Description is optional

- **Test Case ID:** TC_TT2_PRJ-01_022
- **Title:** Description is optional
- **Source Rule / AC:** R4 / AC1
- **Technique:** EP (omitted)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "<KEY_5>", "name": "No Desc"}`
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member). (Value of `description` when omitted is not asserted - Q9.)
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_023 - Malformed JSON body is rejected

- **Test Case ID:** TC_TT2_PRJ-01_023
- **Title:** Malformed JSON body is rejected
- **Source Rule / AC:** R9 / AC3
- **Technique:** Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the raw body from Test Data.
  3. Verify the HTTP status and body.
- **Test Data:** Raw body: `{"key": "ABC", "name": "Bad JSON"` (missing closing brace)
- **Expected Result:** Status `400`; no project `ABC` is created; no `500`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_024 - Duplicate key in lower case is rejected

- **Test Case ID:** TC_TT2_PRJ-01_024
- **Title:** Duplicate key in lower case is rejected
- **Source Rule / AC:** R2, R9 / AC4
- **Technique:** EP / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. Project `<KEY_UPPER>` (e.g. `WEBDUP`) already exists, created by `<ADMIN_USER_ID>`.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the status is `409`.
  4. Send `GET <BASE_URL>/projects` and verify only one project with this key exists.
- **Test Data:** `{"key": "webdup", "name": "Duplicate"}`
- **Expected Result:** Status `409`; existing project unchanged; only one `WEBDUP` in the list.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_025 - Duplicate key in mixed case and padded form is rejected

- **Test Case ID:** TC_TT2_PRJ-01_025
- **Title:** Duplicate key in mixed case and padded form is rejected
- **Source Rule / AC:** R2, R9 / AC4
- **Technique:** EP (case, padded-trim) / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. Project `WEBDUP` already exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`.
  2. Send `POST <BASE_URL>/projects` with key `Webdup`.
  3. Verify the status is `409`.
  4. Send `POST <BASE_URL>/projects` with key `  WEBDUP  `.
  5. Verify the status is `409`.
- **Test Data:** `{"key": "Webdup", "name": "Dup Mixed"}` and `{"key": "  WEBDUP  ", "name": "Dup Padded"}`
- **Expected Result:** Both requests return `409`; no second project is created.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-01_021 | R4, R9 | AC2 |
| TC_TT2_PRJ-01_022 | R4 | AC1 |
| TC_TT2_PRJ-01_023 | R9 | AC3 |
| TC_TT2_PRJ-01_024 | R2, R9 | AC4 |
| TC_TT2_PRJ-01_025 | R2, R9 | AC4 |
