# Test Cases - TT-2 - PRJ-06 - File 002

## TC_TT2_PRJ-06_006 - Non-existent project returns 404

- **Test Case ID:** TC_TT2_PRJ-06_006
- **Title:** Non-existent project returns 404
- **Source Rule / AC:** R15 / AC17
- **Technique:** EP (not found)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). No project with key `<MISSING_KEY>` exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<MISSING_KEY>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Path `/projects/<MISSING_KEY>`
- **Expected Result:** Status `404`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_007 - Deleting an already deleted project returns 404

- **Test Case ID:** TC_TT2_PRJ-06_007
- **Title:** Deleting an already deleted project returns 404
- **Source Rule / AC:** R15 / AC17
- **Technique:** State transition / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`. Expect `204`.
  2. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`. (second time).
  3. Verify the HTTP status and response body.
- **Test Data:** Path `/projects/<KEY>`
- **Expected Result:** First call `204`; second call `404`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_008 - Path key is case-insensitive and trimmed when deleting

- **Test Case ID:** TC_TT2_PRJ-06_008
- **Title:** Path key is case-insensitive and trimmed when deleting
- **Source Rule / AC:** R7, R15 / AC17
- **Technique:** EP (case, padded-trim)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/%20<key_lower>%20`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify `404`.
- **Test Data:** Path `/projects/%20<key_lower>%20`
- **Expected Result:** Status `204`; project deleted.
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_009 - Missing X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-06_009
- **Title:** Missing X-User-Id returns 401
- **Source Rule / AC:** R15, R16 / AC17
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Do not send `X-User-Id`.
  2. Send `DELETE <BASE_URL>/projects/<KEY>`.
  3. Verify the HTTP status and response body.
- **Test Data:** No header
- **Expected Result:** Status `401`; project remains.
- **Actual Result:** Not executed

## TC_TT2_PRJ-06_010 - Unknown X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-06_010
- **Title:** Unknown X-User-Id returns 401
- **Source Rule / AC:** R15, R16 / AC17
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <UNKNOWN_USER_ID> matches no user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <UNKNOWN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<UNKNOWN_USER_ID>`
- **Expected Result:** Status `401`; project remains.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-06_006 | R15 | AC17 |
| TC_TT2_PRJ-06_007 | R15 | AC17 |
| TC_TT2_PRJ-06_008 | R7, R15 | AC17 |
| TC_TT2_PRJ-06_009 | R15, R16 | AC17 |
| TC_TT2_PRJ-06_010 | R15, R16 | AC17 |
