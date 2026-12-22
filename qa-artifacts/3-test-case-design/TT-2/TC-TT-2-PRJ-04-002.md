# Test Cases - TT-2 - PRJ-04 - File 002

## TC_TT2_PRJ-04_006 - Missing userId is rejected

- **Test Case ID:** TC_TT2_PRJ-04_006
- **Title:** Missing userId is rejected
- **Source Rule / AC:** R5, R13 / AC12
- **Technique:** EP / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify the member list is unchanged.
- **Test Data:** `{"role": "Member"}`
- **Expected Result:** Status `400`; no member is added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_007 - Malformed userId (not a valid ID) is rejected

- **Test Case ID:** TC_TT2_PRJ-04_007
- **Title:** Malformed userId (not a valid ID) is rejected
- **Source Rule / AC:** R5, R13 / AC12
- **Technique:** EP / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "not-an-id", "role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify the member list is unchanged.
- **Test Data:** `{"userId": "not-an-id", "role": "Member"}`
- **Expected Result:** Status `400`; no member is added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_008 - Null userId is rejected

- **Test Case ID:** TC_TT2_PRJ-04_008
- **Title:** Null userId is rejected
- **Source Rule / AC:** R5, R13 / AC12
- **Technique:** EP (null) / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": null, "role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify the member list is unchanged.
- **Test Data:** `{"userId": null, "role": "Member"}`
- **Expected Result:** Status `400`; no member is added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_009 - Adding an existing member returns 409

- **Test Case ID:** TC_TT2_PRJ-04_009
- **Title:** Adding an existing member returns 409
- **Source Rule / AC:** R13 / AC13
- **Technique:** Negative / State
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<MEMBER_USER_ID>", "role": "Viewer"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify <MEMBER_USER_ID> still appears once with role `Member`.
- **Test Data:** `{"userId": "<MEMBER_USER_ID>", "role": "Viewer"}`
- **Expected Result:** Status `409`; role of the existing member is unchanged; no duplicate entry.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_010 - Member caller cannot add members (403)

- **Test Case ID:** TC_TT2_PRJ-04_010
- **Title:** Member caller cannot add members (403)
- **Source Rule / AC:** R13 / AC14
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <MEMBER_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Verify the member list of the project is unchanged (as <ADMIN_USER_ID>).
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `403`; <NEW_USER_ID> is not added.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-04_006 | R5, R13 | AC12 |
| TC_TT2_PRJ-04_007 | R5, R13 | AC12 |
| TC_TT2_PRJ-04_008 | R5, R13 | AC12 |
| TC_TT2_PRJ-04_009 | R13 | AC13 |
| TC_TT2_PRJ-04_010 | R13 | AC14 |
