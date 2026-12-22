# Test Cases - TT-2 - PRJ-04 - File 004

## TC_TT2_PRJ-04_016 - Unknown X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-04_016
- **Title:** Unknown X-User-Id returns 401
- **Source Rule / AC:** R13, R16 / AC14
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member. <UNKNOWN_USER_ID> matches no user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <UNKNOWN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `401`; no member added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_017 - Inactive caller returns 401

- **Test Case ID:** TC_TT2_PRJ-04_017
- **Title:** Inactive caller returns 401
- **Source Rule / AC:** R13, R16 / AC14
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member. <INACTIVE_USER_ID> has isActive = false.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <INACTIVE_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `401`; no member added.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-04_016 | R13, R16 | AC14 |
| TC_TT2_PRJ-04_017 | R13, R16 | AC14 |
