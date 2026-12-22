# Test Cases - TT-2 - PRJ-06 - File 001

## TC_TT2_PRJ-06_001 - Admin deletes the project

- **Test Case ID:** TC_TT2_PRJ-06_001
- **Title:** Admin deletes the project
- **Source Rule / AC:** R15 / AC17
- **Technique:** Positive
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`.
  2. Verify status and that the body is empty.
- **Test Data:** Path `/projects/<KEY>`
- **Expected Result:** Status `204` with empty body.
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_002 - Deleted project is no longer retrievable or listed

- **Test Case ID:** TC_TT2_PRJ-06_002
- **Title:** Deleted project is no longer retrievable or listed
- **Source Rule / AC:** R10, R11, R15 / AC17
- **Technique:** State transition
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`. Expect `204`.
  2. Send `GET /projects/<KEY>` as <ADMIN_USER_ID>.
  3. Verify the status.
  4. Send `GET /projects` as <ADMIN_USER_ID> and verify `<KEY>` is absent.
- **Test Data:** Path `/projects/<KEY>`
- **Expected Result:** `GET /projects/<KEY>` returns `404`; list does not contain `<KEY>`. (Issues/comments and key reuse not asserted - Q2, M7.)
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_003 - Member caller cannot delete the project (403)

- **Test Case ID:** TC_TT2_PRJ-06_003
- **Title:** Member caller cannot delete the project (403)
- **Source Rule / AC:** R15 / AC17
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <MEMBER_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID> and verify the project still exists.
- **Test Data:** Caller `<MEMBER_USER_ID>`
- **Expected Result:** Status `403`; project still retrievable (`200`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_004 - Viewer caller cannot delete the project (403)

- **Test Case ID:** TC_TT2_PRJ-06_004
- **Title:** Viewer caller cannot delete the project (403)
- **Source Rule / AC:** R15 / AC17
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <VIEWER_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID> and verify the project still exists.
- **Test Data:** Caller `<VIEWER_USER_ID>`
- **Expected Result:** Status `403`; project still retrievable (`200`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_005 - Caller who is not a member gets 404

- **Test Case ID:** TC_TT2_PRJ-06_005
- **Title:** Caller who is not a member gets 404
- **Source Rule / AC:** R15 / AC17
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <OUTSIDER_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID> and verify the project still exists.
- **Test Data:** Caller `<OUTSIDER_USER_ID>`
- **Expected Result:** Status `404`; project still exists.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-06_001 | R15 | AC17 |
| TC_TT2_PRJ-06_002 | R10, R11, R15 | AC17 |
| TC_TT2_PRJ-06_003 | R15 | AC17 |
| TC_TT2_PRJ-06_004 | R15 | AC17 |
| TC_TT2_PRJ-06_005 | R15 | AC17 |
