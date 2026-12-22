# Test Cases - TT-2 - PRJ-04 - File 003

## TC_TT2_PRJ-04_011 - Viewer caller cannot add members (403)

- **Test Case ID:** TC_TT2_PRJ-04_011
- **Title:** Viewer caller cannot add members (403)
- **Source Rule / AC:** R13 / AC14
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <VIEWER_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Verify the member list of the project is unchanged (as <ADMIN_USER_ID>).
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `403`; <NEW_USER_ID> is not added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_012 - Caller who is not a member gets 404 (Q1 open: confirm 404 vs 403)

- **Test Case ID:** TC_TT2_PRJ-04_012
- **Title:** Caller who is not a member gets 404 (Q1 open: confirm 404 vs 403)
- **Source Rule / AC:** R13 / AC14
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <OUTSIDER_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Verify the member list of the project is unchanged (as <ADMIN_USER_ID>).
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `404` as defined in the story/R13; <NEW_USER_ID> is not added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_013 - Non-existent project returns 404

- **Test Case ID:** TC_TT2_PRJ-04_013
- **Title:** Non-existent project returns 404
- **Source Rule / AC:** R13 / AC14
- **Technique:** EP (not found)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). No project with key `<MISSING_KEY>` exists. <NEW_USER_ID> is an active user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<MISSING_KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `404`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_014 - Path key is case-insensitive and trimmed when adding a member

- **Test Case ID:** TC_TT2_PRJ-04_014
- **Title:** Path key is case-insensitive and trimmed when adding a member
- **Source Rule / AC:** R7, R12 / AC11
- **Technique:** EP (case, padded-trim)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/%20<key_lower>%20/members` with body `{"userId": "<NEW_USER_ID>", "role": "Viewer"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify the new member.
- **Test Data:** Path `/projects/%20<key_lower>%20/members`
- **Expected Result:** Status `201`; member added to project `<KEY>`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_015 - Missing X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-04_015
- **Title:** Missing X-User-Id returns 401
- **Source Rule / AC:** R13, R16 / AC14
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Do not send `X-User-Id`.
  2. Send `POST <BASE_URL>/projects/<KEY>/members` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `401`; no member added.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-04_011 | R13 | AC14 |
| TC_TT2_PRJ-04_012 | R13 | AC14 |
| TC_TT2_PRJ-04_013 | R13 | AC14 |
| TC_TT2_PRJ-04_014 | R7, R12 | AC11 |
| TC_TT2_PRJ-04_015 | R13, R16 | AC14 |
