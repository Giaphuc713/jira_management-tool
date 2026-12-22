# Test Cases - TT-2 - PRJ-01 - File 004

## TC_TT2_PRJ-01_016 - Name boundary: 100 characters (maximum) is accepted

- **Test Case ID:** TC_TT2_PRJ-01_016
- **Title:** Name boundary: 100 characters (maximum) is accepted
- **Source Rule / AC:** R3 / AC1
- **Technique:** BVA
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "<KEY_5>", "name": "<100 x 'N'>"}`
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member). Full 100-character name stored.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_017 - Name boundary: 101 characters (above maximum) is rejected

- **Test Case ID:** TC_TT2_PRJ-01_017
- **Title:** Name boundary: 101 characters (above maximum) is rejected
- **Source Rule / AC:** R3, R9 / AC2
- **Technique:** BVA / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "<KEY_5>", "name": "<101 x 'N'>"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_018 - Whitespace-only name is rejected

- **Test Case ID:** TC_TT2_PRJ-01_018
- **Title:** Whitespace-only name is rejected
- **Source Rule / AC:** R3, R9 / AC2
- **Technique:** EP (whitespace)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "<KEY_5>", "name": "     "}` (A7: rejection implied by trimmed 3-100 rule)
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_019 - Name padded with spaces is trimmed

- **Test Case ID:** TC_TT2_PRJ-01_019
- **Title:** Name padded with spaces is trimmed
- **Source Rule / AC:** R3 / AC1
- **Technique:** EP (padded-trim)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "<KEY_5>", "name": "   Web App   "}`
- **Expected Result:** Status `201`; response and read-back `name` = `Web App`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_020 - Description boundary: 1000 characters (maximum) is accepted

- **Test Case ID:** TC_TT2_PRJ-01_020
- **Title:** Description boundary: 1000 characters (maximum) is accepted
- **Source Rule / AC:** R4 / AC1
- **Technique:** BVA
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "<KEY_5>", "name": "Desc Max", "description": "<1000 x 'D'>"}`
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member). 1000-character description stored.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-01_016 | R3 | AC1 |
| TC_TT2_PRJ-01_017 | R3, R9 | AC2 |
| TC_TT2_PRJ-01_018 | R3, R9 | AC2 |
| TC_TT2_PRJ-01_019 | R3 | AC1 |
| TC_TT2_PRJ-01_020 | R4 | AC1 |
