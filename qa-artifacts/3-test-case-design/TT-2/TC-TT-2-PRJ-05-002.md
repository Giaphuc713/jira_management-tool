# Test Cases - TT-2 - PRJ-05 - File 002

## TC_TT2_PRJ-05_006 - Caller who is not a member gets 404

- **Test Case ID:** TC_TT2_PRJ-05_006
- **Title:** Caller who is not a member gets 404
- **Source Rule / AC:** R14 / AC16
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <OUTSIDER_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<MEMBER_USER_ID>`.
  2. Verify the HTTP status and response body.
  3. Verify <MEMBER_USER_ID> is still a member.
- **Test Data:** Caller `<OUTSIDER_USER_ID>`
- **Expected Result:** Status `404`; target remains a member.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_007 - Non-existent project returns 404

- **Test Case ID:** TC_TT2_PRJ-05_007
- **Title:** Non-existent project returns 404
- **Source Rule / AC:** R14 / AC16
- **Technique:** EP (not found)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). No project with key `<MISSING_KEY>` exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<MISSING_KEY>/members/<MEMBER_USER_ID>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Path `/projects/<MISSING_KEY>/members/<MEMBER_USER_ID>`
- **Expected Result:** Status `404`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_008 - Path key is case-insensitive and trimmed when removing a member

- **Test Case ID:** TC_TT2_PRJ-05_008
- **Title:** Path key is case-insensitive and trimmed when removing a member
- **Source Rule / AC:** R7, R14 / AC15
- **Technique:** EP (case, padded-trim)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/%20<key_lower>%20/members/<MEMBER_USER_ID>`.
  2. Verify the HTTP status and response body.
  3. Verify via `GET /projects/<KEY>` that the member is gone.
- **Test Data:** Path `/projects/%20<key_lower>%20/members/<MEMBER_USER_ID>`
- **Expected Result:** Status `204`; member removed.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_009 - Missing X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-05_009
- **Title:** Missing X-User-Id returns 401
- **Source Rule / AC:** R14, R16 / AC16
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Do not send `X-User-Id`.
  2. Send `DELETE <BASE_URL>/projects/<KEY>/members/<MEMBER_USER_ID>`.
  3. Verify the HTTP status and response body.
- **Test Data:** No header
- **Expected Result:** Status `401`; member remains.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_010 - Unknown X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-05_010
- **Title:** Unknown X-User-Id returns 401
- **Source Rule / AC:** R14, R16 / AC16
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <UNKNOWN_USER_ID> matches no user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <UNKNOWN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<MEMBER_USER_ID>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<UNKNOWN_USER_ID>`
- **Expected Result:** Status `401`; member remains.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-05_006 | R14 | AC16 |
| TC_TT2_PRJ-05_007 | R14 | AC16 |
| TC_TT2_PRJ-05_008 | R7, R14 | AC15 |
| TC_TT2_PRJ-05_009 | R14, R16 | AC16 |
| TC_TT2_PRJ-05_010 | R14, R16 | AC16 |
