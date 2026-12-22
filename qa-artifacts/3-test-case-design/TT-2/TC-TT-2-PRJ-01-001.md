# Test Cases - TT-2 - PRJ-01 - File 001

## TC_TT2_PRJ-01_001 - Create project with valid key, name and description

- **Test Case ID:** TC_TT2_PRJ-01_001
- **Title:** Create project with valid key, name and description
- **Source Rule / AC:** R1-R4, R8 / AC1
- **Technique:** Positive
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "<KEY_5>", "name": "Web App", "description": "Main web project"}` (KEY_5 = 5 random uppercase letters)
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_002 - Key boundary: 2 letters (minimum) is accepted

- **Test Case ID:** TC_TT2_PRJ-01_002
- **Title:** Key boundary: 2 letters (minimum) is accepted
- **Source Rule / AC:** R1 / AC1
- **Technique:** BVA
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "QA", "name": "Key Min"}` (use a free 2-letter key)
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_003 - Key boundary: 10 letters (maximum) is accepted

- **Test Case ID:** TC_TT2_PRJ-01_003
- **Title:** Key boundary: 10 letters (maximum) is accepted
- **Source Rule / AC:** R1 / AC1
- **Technique:** BVA
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "ABCDEFGHIJ", "name": "Key Max"}`
- **Expected Result:** Status `201`; body has `key` upper-cased, `name`, `nextIssueNumber` = 1, `members` = [{`userId` = <ADMIN_USER_ID>, `role` = `Admin`}] (only member).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_004 - Key boundary: 1 letter (below minimum) is rejected

- **Test Case ID:** TC_TT2_PRJ-01_004
- **Title:** Key boundary: 1 letter (below minimum) is rejected
- **Source Rule / AC:** R1, R9 / AC2
- **Technique:** BVA / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "A", "name": "Key Short"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_005 - Key boundary: 11 letters (above maximum) is rejected

- **Test Case ID:** TC_TT2_PRJ-01_005
- **Title:** Key boundary: 11 letters (above maximum) is rejected
- **Source Rule / AC:** R1, R9 / AC2
- **Technique:** BVA / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "ABCDEFGHIJK", "name": "Key Long"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-01_001 | R1-R4, R8 | AC1 |
| TC_TT2_PRJ-01_002 | R1 | AC1 |
| TC_TT2_PRJ-01_003 | R1 | AC1 |
| TC_TT2_PRJ-01_004 | R1, R9 | AC2 |
| TC_TT2_PRJ-01_005 | R1, R9 | AC2 |
