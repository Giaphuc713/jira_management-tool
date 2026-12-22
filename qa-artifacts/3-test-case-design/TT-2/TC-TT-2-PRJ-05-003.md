# Test Cases - TT-2 - PRJ-05 - File 003

## TC_TT2_PRJ-05_011 - Inactive caller returns 401

- **Test Case ID:** TC_TT2_PRJ-05_011
- **Title:** Inactive caller returns 401
- **Source Rule / AC:** R14, R16 / AC16
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <INACTIVE_USER_ID> has isActive = false.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <INACTIVE_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<MEMBER_USER_ID>`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<INACTIVE_USER_ID>`
- **Expected Result:** Status `401`; member remains.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-05_011 | R14, R16 | AC16 |
