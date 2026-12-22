# Test Cases - TT-2 - PRJ-03 - File 002

## TC_TT2_PRJ-03_006 - Caller who is not a member gets 404

- **Test Case ID:** TC_TT2_PRJ-03_006
- **Title:** Caller who is not a member gets 404
- **Source Rule / AC:** R11 / AC10
- **Technique:** Decision Table (role)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <OUTSIDER_USER_ID>`; send `GET <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<OUTSIDER_USER_ID>`
- **Expected Result:** Status `404` (same as non-existent project); no project data returned.
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_007 - Missing X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-03_007
- **Title:** Missing X-User-Id returns 401
- **Source Rule / AC:** R11, R16 / AC10
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists.
- **Steps to reproduce:**
  1. Do not send `X-User-Id`.
  2. Send `GET <BASE_URL>/projects/<KEY>`.
  3. Verify the HTTP status and response body.
- **Test Data:** No header
- **Expected Result:** Status `401`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_008 - Unknown X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-03_008
- **Title:** Unknown X-User-Id returns 401
- **Source Rule / AC:** R11, R16 / AC10
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <UNKNOWN_USER_ID> matches no user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <UNKNOWN_USER_ID>`; send `GET <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<UNKNOWN_USER_ID>`
- **Expected Result:** Status `401`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-03_009 - Inactive user returns 401

- **Test Case ID:** TC_TT2_PRJ-03_009
- **Title:** Inactive user returns 401
- **Source Rule / AC:** R11, R16 / AC10
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <INACTIVE_USER_ID> has isActive = false.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <INACTIVE_USER_ID>`; send `GET <BASE_URL>/projects/<KEY>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<INACTIVE_USER_ID>`
- **Expected Result:** Status `401`.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-03_006 | R11 | AC10 |
| TC_TT2_PRJ-03_007 | R11, R16 | AC10 |
| TC_TT2_PRJ-03_008 | R11, R16 | AC10 |
| TC_TT2_PRJ-03_009 | R11, R16 | AC10 |
