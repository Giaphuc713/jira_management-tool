# Test Cases - TT-2 - PRJ-01 - File 003

## TC_TT2_PRJ-01_011 - Missing key is rejected

- **Test Case ID:** TC_TT2_PRJ-01_011
- **Title:** Missing key is rejected
- **Source Rule / AC:** R1, R9 / AC2
- **Technique:** EP (missing)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"name": "No Key"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_012 - Null key is rejected

- **Test Case ID:** TC_TT2_PRJ-01_012
- **Title:** Null key is rejected
- **Source Rule / AC:** R1, R9 / AC2
- **Technique:** EP (null)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": null, "name": "Null Key"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_013 - Missing name is rejected

- **Test Case ID:** TC_TT2_PRJ-01_013
- **Title:** Missing name is rejected
- **Source Rule / AC:** R3, R9 / AC2
- **Technique:** EP (missing)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "<KEY_5>"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_014 - Name boundary: 2 characters (below minimum) is rejected

- **Test Case ID:** TC_TT2_PRJ-01_014
- **Title:** Name boundary: 2 characters (below minimum) is rejected
- **Source Rule / AC:** R3, R9 / AC2
- **Technique:** BVA / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "<KEY_5>", "name": "ab"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_015 - Name boundary: 3 characters (minimum) is accepted

- **Test Case ID:** TC_TT2_PRJ-01_015
- **Title:** Name boundary: 3 characters (minimum) is accepted
- **Source Rule / AC:** R3 / AC1
- **Technique:** BVA
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "<KEY_5>", "name": "abc"}`
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member). `name` = `abc`.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-01_011 | R1, R9 | AC2 |
| TC_TT2_PRJ-01_012 | R1, R9 | AC2 |
| TC_TT2_PRJ-01_013 | R3, R9 | AC2 |
| TC_TT2_PRJ-01_014 | R3, R9 | AC2 |
| TC_TT2_PRJ-01_015 | R3 | AC1 |
