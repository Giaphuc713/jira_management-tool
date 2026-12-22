# Test Cases - TT-2 - PRJ-03 - File 001

## TC_TT2_PRJ-03_001 - Admin gets project with populated members

- **Test Case ID:** TC_TT2_PRJ-03_001
- **Title:** Admin gets project with populated members
- **Source Rule / AC:** R11 / AC9
- **Technique:** Positive
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <MEMBER_USER_ID> and <VIEWER_USER_ID> were added as members.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `GET <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
  3. Check each item of `members` for `displayName` and `email`.
  4. Check `key`, `name`, `nextIssueNumber`.
- **Test Data:** Key `<KEY>` (upper case)
- **Expected Result:** Status `200`; every member has non-empty `displayName` and `email` and its `role`; project fields match creation data. (Extra user fields: K8 observation only.)
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_002 - Key in lower case is resolved (case-insensitive)

- **Test Case ID:** TC_TT2_PRJ-03_002
- **Title:** Key in lower case is resolved (case-insensitive)
- **Source Rule / AC:** R7, R11 / AC9
- **Technique:** EP (case)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `GET <BASE_URL>/projects/<key_lower>`.
  2. Verify the HTTP status and response body.
  3. Compare with the response for the upper-case key.
- **Test Data:** Path `/projects/<key_lower>`
- **Expected Result:** Status `200`; same project as for the upper-case key; `key` in body is upper case.
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_003 - Key with surrounding spaces is trimmed

- **Test Case ID:** TC_TT2_PRJ-03_003
- **Title:** Key with surrounding spaces is trimmed
- **Source Rule / AC:** R7, R11 / AC9
- **Technique:** EP (padded-trim)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `GET <BASE_URL>/projects/%20<KEY>%20`.
  2. Verify the HTTP status and response body.
- **Test Data:** Path `/projects/%20<KEY>%20`
- **Expected Result:** Status `200`; same project as for the exact key.
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_004 - Member and Viewer can read the project (role x operation)

- **Test Case ID:** TC_TT2_PRJ-03_004
- **Title:** Member and Viewer can read the project (role x operation)
- **Source Rule / AC:** R11 / AC9
- **Technique:** Decision Table (role)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <MEMBER_USER_ID>`; send `GET <BASE_URL>/projects/<KEY>`.
  2. Verify status.
  3. Set header `X-User-Id: <VIEWER_USER_ID>`; send `GET <BASE_URL>/projects/<KEY>`.
  4. Verify status and body.
- **Test Data:** Callers `<MEMBER_USER_ID>`, `<VIEWER_USER_ID>`
- **Expected Result:** Both calls return `200` with the project and populated members.
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_005 - Non-existent project returns 404

- **Test Case ID:** TC_TT2_PRJ-03_005
- **Title:** Non-existent project returns 404
- **Source Rule / AC:** R11 / AC10
- **Technique:** EP (not found)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). No project with key `<MISSING_KEY>` exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `GET <BASE_URL>/projects/<MISSING_KEY>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Path `/projects/<MISSING_KEY>`
- **Expected Result:** Status `404`.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-03_001 | R11 | AC9 |
| TC_TT2_PRJ-03_002 | R7, R11 | AC9 |
| TC_TT2_PRJ-03_003 | R7, R11 | AC9 |
| TC_TT2_PRJ-03_004 | R11 | AC9 |
| TC_TT2_PRJ-03_005 | R11 | AC10 |
